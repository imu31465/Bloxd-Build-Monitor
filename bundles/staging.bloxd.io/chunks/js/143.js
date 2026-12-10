/*! For license information please see b4ruis.143.e0013476.chunk.js.LICENSE.txt */
export const id = 143;
export const ids = [143];
export const modules = {
  8346: function(ff, tf, If) {
    var bf;
    ! function() {
      var ef, Lf = 1e9,
        nf = {
          precision: 20,
          rounding: 4,
          toExpNeg: -7,
          toExpPos: 21,
          LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
        },
        Ef = !0,
        af = "[DecimalError] ",
        df = af + "Invalid argument: ",
        sf = af + "Exponent out of range: ",
        Df = Math.floor,
        zf = Math.pow,
        uf = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
        Xf = 1e7,
        of = 9007199254740991,
        Cf = Df(1286742750677284.5),
        wf = {};

      function Uf(ff, tf) {
        var If, bf, ef, Lf, nf, af, df, sf, Df = ff.constructor,
          zf = Df.precision;
        if (!ff.s || !tf.s) return tf.s || (tf = new Df(ff)), Ef ? Yf(tf, zf) : tf;
        if (df = ff.d, sf = tf.d, nf = ff.e, ef = tf.e, df = df.slice(), Lf = nf - ef) {
          for (Lf < 0 ? (bf = df, Lf = -Lf, af = sf.length) : (bf = sf, ef = nf, af = df.length), Lf > (af = (nf = Math.ceil(zf / 7)) > af ? nf + 1 : af + 1) && (Lf = af, bf.length = 1), bf.reverse(); Lf--;) bf.push(0);
          bf.reverse()
        }
        for ((af = df.length) - (Lf = sf.length) < 0 && (Lf = af, bf = sf, sf = df, df = bf), If = 0; Lf;) If = (df[--Lf] = df[Lf] + sf[Lf] + If) / Xf | 0, df[Lf] %= Xf;
        for (If && (df.unshift(If), ++ef), af = df.length; 0 == df[--af];) df.pop();
        return tf.d = df, tf.e = ef, Ef ? Yf(tf, zf) : tf
      }

      function Jf(ff, tf, If) {
        if (ff !== ~~ff || ff < tf || ff > If) throw Error(df + ff)
      }

      function rf(ff) {
        var tf, If, bf, ef = ff.length - 1,
          Lf = "",
          nf = ff[0];
        if (ef > 0) {
          for (Lf += nf, tf = 1; tf < ef; tf++)(If = 7 - (bf = ff[tf] + "").length) && (Lf += lf(If)), Lf += bf;
          (If = 7 - (bf = (nf = ff[tf]) + "").length) && (Lf += lf(If))
        } else if (0 === nf) return "0";
        for (; nf % 10 === 0;) nf /= 10;
        return Lf + nf
      }
      wf.absoluteValue = wf.abs = function() {
        var ff = new this.constructor(this);
        return ff.s && (ff.s = 1), ff
      }, wf.comparedTo = wf.cmp = function(ff) {
        var tf, If, bf, ef, Lf = this;
        if (ff = new Lf.constructor(ff), Lf.s !== ff.s) return Lf.s || -ff.s;
        if (Lf.e !== ff.e) return Lf.e > ff.e ^ Lf.s < 0 ? 1 : -1;
        for (tf = 0, If = (bf = Lf.d.length) < (ef = ff.d.length) ? bf : ef; tf < If; ++tf)
          if (Lf.d[tf] !== ff.d[tf]) return Lf.d[tf] > ff.d[tf] ^ Lf.s < 0 ? 1 : -1;
        return bf === ef ? 0 : bf > ef ^ Lf.s < 0 ? 1 : -1
      }, wf.decimalPlaces = wf.dp = function() {
        var ff = this,
          tf = ff.d.length - 1,
          If = 7 * (tf - ff.e);
        if (tf = ff.d[tf])
          for (; tf % 10 == 0; tf /= 10) If--;
        return If < 0 ? 0 : If
      }, wf.dividedBy = wf.div = function(ff) {
        return Tf(this, new this.constructor(ff))
      }, wf.dividedToIntegerBy = wf.idiv = function(ff) {
        var tf = this.constructor;
        return Yf(Tf(this, new tf(ff), 0, 1), tf.precision)
      }, wf.equals = wf.eq = function(ff) {
        return !this.cmp(ff)
      }, wf.exponent = function() {
        return kf(this)
      }, wf.greaterThan = wf.gt = function(ff) {
        return this.cmp(ff) > 0
      }, wf.greaterThanOrEqualTo = wf.gte = function(ff) {
        return this.cmp(ff) >= 0
      }, wf.isInteger = wf.isint = function() {
        return this.e > this.d.length - 2
      }, wf.isNegative = wf.isneg = function() {
        return this.s < 0
      }, wf.isPositive = wf.ispos = function() {
        return this.s > 0
      }, wf.isZero = function() {
        return 0 === this.s
      }, wf.lessThan = wf.lt = function(ff) {
        return this.cmp(ff) < 0
      }, wf.lessThanOrEqualTo = wf.lte = function(ff) {
        return this.cmp(ff) < 1
      }, wf.logarithm = wf.log = function(ff) {
        var tf, If = this,
          bf = If.constructor,
          Lf = bf.precision,
          nf = Lf + 5;
        if (void 0 === ff) ff = new bf(10);
        else if ((ff = new bf(ff)).s < 1 || ff.eq(ef)) throw Error(af + "NaN");
        if (If.s < 1) throw Error(af + (If.s ? "NaN" : "-Infinity"));
        return If.eq(ef) ? new bf(0) : (Ef = !1, tf = Tf(Bf(If, nf), Bf(ff, nf), nf), Ef = !0, Yf(tf, Lf))
      }, wf.minus = wf.sub = function(ff) {
        var tf = this;
        return ff = new tf.constructor(ff), tf.s == ff.s ? Af(tf, ff) : Uf(tf, (ff.s = -ff.s, ff))
      }, wf.modulo = wf.mod = function(ff) {
        var tf, If = this,
          bf = If.constructor,
          ef = bf.precision;
        if (!(ff = new bf(ff)).s) throw Error(af + "NaN");
        return If.s ? (Ef = !1, tf = Tf(If, ff, 0, 1).times(ff), Ef = !0, If.minus(tf)) : Yf(new bf(If), ef)
      }, wf.naturalExponential = wf.exp = function() {
        return Of(this)
      }, wf.naturalLogarithm = wf.ln = function() {
        return Bf(this)
      }, wf.negated = wf.neg = function() {
        var ff = new this.constructor(this);
        return ff.s = -ff.s || 0, ff
      }, wf.plus = wf.add = function(ff) {
        var tf = this;
        return ff = new tf.constructor(ff), tf.s == ff.s ? Uf(tf, ff) : Af(tf, (ff.s = -ff.s, ff))
      }, wf.precision = wf.sd = function(ff) {
        var tf, If, bf, ef = this;
        if (void 0 !== ff && ff !== !!ff && 1 !== ff && 0 !== ff) throw Error(df + ff);
        if (tf = kf(ef) + 1, If = 7 * (bf = ef.d.length - 1) + 1, bf = ef.d[bf]) {
          for (; bf % 10 == 0; bf /= 10) If--;
          for (bf = ef.d[0]; bf >= 10; bf /= 10) If++
        }
        return ff && tf > If ? tf : If
      }, wf.squareRoot = wf.sqrt = function() {
        var ff, tf, If, bf, ef, Lf, nf, df = this,
          sf = df.constructor;
        if (df.s < 1) {
          if (!df.s) return new sf(0);
          throw Error(af + "NaN")
        }
        for (ff = kf(df), Ef = !1, 0 == (ef = Math.sqrt(+df)) || ef == 1 / 0 ? (((tf = rf(df.d)).length + ff) % 2 == 0 && (tf += "0"), ef = Math.sqrt(tf), ff = Df((ff + 1) / 2) - (ff < 0 || ff % 2), bf = new sf(tf = ef == 1 / 0 ? "1e" + ff : (tf = ef.toExponential()).slice(0, tf.indexOf("e") + 1) + ff)) : bf = new sf(ef.toString()), ef = nf = (If = sf.precision) + 3;;)
          if (bf = (Lf = bf).plus(Tf(df, Lf, nf + 2)).times(.5), rf(Lf.d).slice(0, nf) === (tf = rf(bf.d)).slice(0, nf)) {
            if (tf = tf.slice(nf - 3, nf + 1), ef == nf && "4999" == tf) {
              if (Yf(Lf, If + 1, 0), Lf.times(Lf).eq(df)) {
                bf = Lf;
                break
              }
            } else if ("9999" != tf) break;
            nf += 4
          } return Ef = !0, Yf(bf, If)
      }, wf.times = wf.mul = function(ff) {
        var tf, If, bf, ef, Lf, nf, af, df, sf, Df = this,
          zf = Df.constructor,
          uf = Df.d,
          of = (ff = new zf(ff)).d;
        if (!Df.s || !ff.s) return new zf(0);
        for (ff.s *= Df.s, If = Df.e + ff.e, (df = uf.length) < (sf = of.length) && (Lf = uf, uf = of, of = Lf, nf = df, df = sf, sf = nf), Lf = [], bf = nf = df + sf; bf--;) Lf.push(0);
        for (bf = sf; --bf >= 0;) {
          for (tf = 0, ef = df + bf; ef > bf;) af = Lf[ef] + of [bf] * uf[ef - bf - 1] + tf, Lf[ef--] = af % Xf | 0, tf = af / Xf | 0;
          Lf[ef] = (Lf[ef] + tf) % Xf | 0
        }
        for (; !Lf[--nf];) Lf.pop();
        return tf ? ++If : Lf.shift(), ff.d = Lf, ff.e = If, Ef ? Yf(ff, zf.precision) : ff
      }, wf.toDecimalPlaces = wf.todp = function(ff, tf) {
        var If = this,
          bf = If.constructor;
        return If = new bf(If), void 0 === ff ? If : (Jf(ff, 0, Lf), void 0 === tf ? tf = bf.rounding : Jf(tf, 0, 8), Yf(If, ff + kf(If) + 1, tf))
      }, wf.toExponential = function(ff, tf) {
        var If, bf = this,
          ef = bf.constructor;
        return void 0 === ff ? If = Sf(bf, !0) : (Jf(ff, 0, Lf), void 0 === tf ? tf = ef.rounding : Jf(tf, 0, 8), If = Sf(bf = Yf(new ef(bf), ff + 1, tf), !0, ff + 1)), If
      }, wf.toFixed = function(ff, tf) {
        var If, bf, ef = this,
          nf = ef.constructor;
        return void 0 === ff ? Sf(ef) : (Jf(ff, 0, Lf), void 0 === tf ? tf = nf.rounding : Jf(tf, 0, 8), If = Sf((bf = Yf(new nf(ef), ff + kf(ef) + 1, tf)).abs(), !1, ff + kf(bf) + 1), ef.isneg() && !ef.isZero() ? "-" + If : If)
      }, wf.toInteger = wf.toint = function() {
        var ff = this,
          tf = ff.constructor;
        return Yf(new tf(ff), kf(ff) + 1, tf.rounding)
      }, wf.toNumber = function() {
        return +this
      }, wf.toPower = wf.pow = function(ff) {
        var tf, If, bf, Lf, nf, df, sf = this,
          zf = sf.constructor,
          uf = +(ff = new zf(ff));
        if (!ff.s) return new zf(ef);
        if (!(sf = new zf(sf)).s) {
          if (ff.s < 1) throw Error(af + "Infinity");
          return sf
        }
        if (sf.eq(ef)) return sf;
        if (bf = zf.precision, ff.eq(ef)) return Yf(sf, bf);
        if (df = (tf = ff.e) >= (If = ff.d.length - 1), nf = sf.s, df) {
          if ((If = uf < 0 ? -uf : uf) <= of) {
            for (Lf = new zf(ef), tf = Math.ceil(bf / 7 + 4), Ef = !1; If % 2 && Vf((Lf = Lf.times(sf)).d, tf), 0 !== (If = Df(If / 2));) Vf((sf = sf.times(sf)).d, tf);
            return Ef = !0, ff.s < 0 ? new zf(ef).div(Lf) : Yf(Lf, bf)
          }
        } else if (nf < 0) throw Error(af + "NaN");
        return nf = nf < 0 && 1 & ff.d[Math.max(tf, If)] ? -1 : 1, sf.s = 1, Ef = !1, Lf = ff.times(Bf(sf, bf + 12)), Ef = !0, (Lf = Of(Lf)).s = nf, Lf
      }, wf.toPrecision = function(ff, tf) {
        var If, bf, ef = this,
          nf = ef.constructor;
        return void 0 === ff ? bf = Sf(ef, (If = kf(ef)) <= nf.toExpNeg || If >= nf.toExpPos) : (Jf(ff, 1, Lf), void 0 === tf ? tf = nf.rounding : Jf(tf, 0, 8), bf = Sf(ef = Yf(new nf(ef), ff, tf), ff <= (If = kf(ef)) || If <= nf.toExpNeg, ff)), bf
      }, wf.toSignificantDigits = wf.tosd = function(ff, tf) {
        var If = this.constructor;
        return void 0 === ff ? (ff = If.precision, tf = If.rounding) : (Jf(ff, 1, Lf), void 0 === tf ? tf = If.rounding : Jf(tf, 0, 8)), Yf(new If(this), ff, tf)
      }, wf.toString = wf.valueOf = wf.val = wf.toJSON = function() {
        var ff = this,
          tf = kf(ff),
          If = ff.constructor;
        return Sf(ff, tf <= If.toExpNeg || tf >= If.toExpPos)
      };
      var Tf = function() {
        function ff(ff, tf) {
          var If, bf = 0,
            ef = ff.length;
          for (ff = ff.slice(); ef--;) If = ff[ef] * tf + bf, ff[ef] = If % Xf | 0, bf = If / Xf | 0;
          return bf && ff.unshift(bf), ff
        }

        function tf(ff, tf, If, bf) {
          var ef, Lf;
          if (If != bf) Lf = If > bf ? 1 : -1;
          else
            for (ef = Lf = 0; ef < If; ef++)
              if (ff[ef] != tf[ef]) {
                Lf = ff[ef] > tf[ef] ? 1 : -1;
                break
              } return Lf
        }

        function If(ff, tf, If) {
          for (var bf = 0; If--;) ff[If] -= bf, bf = ff[If] < tf[If] ? 1 : 0, ff[If] = bf * Xf + ff[If] - tf[If];
          for (; !ff[0] && ff.length > 1;) ff.shift()
        }
        return function(bf, ef, Lf, nf) {
          var Ef, df, sf, Df, zf, uf, of, Cf, wf, Uf, Jf, rf, Tf, Of, Kf, lf, Bf, Qf, Af = bf.constructor,
            Sf = bf.s == ef.s ? 1 : -1,
            Vf = bf.d,
            jf = ef.d;
          if (!bf.s) return new Af(bf);
          if (!ef.s) throw Error(af + "Division by zero");
          for (df = bf.e - ef.e, Bf = jf.length, Kf = Vf.length, Cf = (of = new Af(Sf)).d = [], sf = 0; jf[sf] == (Vf[sf] || 0);) ++sf;
          if (jf[sf] > (Vf[sf] || 0) && --df, (rf = null == Lf ? Lf = Af.precision : nf ? Lf + (kf(bf) - kf(ef)) + 1 : Lf) < 0) return new Af(0);
          if (rf = rf / 7 + 2 | 0, sf = 0, 1 == Bf)
            for (Df = 0, jf = jf[0], rf++;
              (sf < Kf || Df) && rf--; sf++) Tf = Df * Xf + (Vf[sf] || 0), Cf[sf] = Tf / jf | 0, Df = Tf % jf | 0;
          else {
            for ((Df = Xf / (jf[0] + 1) | 0) > 1 && (jf = ff(jf, Df), Vf = ff(Vf, Df), Bf = jf.length, Kf = Vf.length), Of = Bf, Uf = (wf = Vf.slice(0, Bf)).length; Uf < Bf;) wf[Uf++] = 0;
            (Qf = jf.slice()).unshift(0), lf = jf[0], jf[1] >= Xf / 2 && ++lf;
            do {
              Df = 0, (Ef = tf(jf, wf, Bf, Uf)) < 0 ? (Jf = wf[0], Bf != Uf && (Jf = Jf * Xf + (wf[1] || 0)), (Df = Jf / lf | 0) > 1 ? (Df >= Xf && (Df = Xf - 1), 1 == (Ef = tf(zf = ff(jf, Df), wf, uf = zf.length, Uf = wf.length)) && (Df--, If(zf, Bf < uf ? Qf : jf, uf))) : (0 == Df && (Ef = Df = 1), zf = jf.slice()), (uf = zf.length) < Uf && zf.unshift(0), If(wf, zf, Uf), -1 == Ef && (Ef = tf(jf, wf, Bf, Uf = wf.length)) < 1 && (Df++, If(wf, Bf < Uf ? Qf : jf, Uf)), Uf = wf.length) : 0 === Ef && (Df++, wf = [0]), Cf[sf++] = Df, Ef && wf[0] ? wf[Uf++] = Vf[Of] || 0 : (wf = [Vf[Of]], Uf = 1)
            } while ((Of++ < Kf || void 0 !== wf[0]) && rf--)
          }
          return Cf[0] || Cf.shift(), of.e = df, Yf(of, nf ? Lf + kf(of) + 1 : Lf)
        }
      }();

      function Of(ff, tf) {
        var If, bf, Lf, nf, af, df = 0,
          Df = 0,
          uf = ff.constructor,
          Xf = uf.precision;
        if (kf(ff) > 16) throw Error(sf + kf(ff));
        if (!ff.s) return new uf(ef);
        for (null == tf ? (Ef = !1, af = Xf) : af = tf, nf = new uf(.03125); ff.abs().gte(.1);) ff = ff.times(nf), Df += 5;
        for (af += Math.log(zf(2, Df)) / Math.LN10 * 2 + 5 | 0, If = bf = Lf = new uf(ef), uf.precision = af;;) {
          if (bf = Yf(bf.times(ff), af), If = If.times(++df), rf((nf = Lf.plus(Tf(bf, If, af))).d).slice(0, af) === rf(Lf.d).slice(0, af)) {
            for (; Df--;) Lf = Yf(Lf.times(Lf), af);
            return uf.precision = Xf, null == tf ? (Ef = !0, Yf(Lf, Xf)) : Lf
          }
          Lf = nf
        }
      }

      function kf(ff) {
        for (var tf = 7 * ff.e, If = ff.d[0]; If >= 10; If /= 10) tf++;
        return tf
      }

      function Kf(ff, tf, If) {
        if (tf > ff.LN10.sd()) throw Ef = !0, If && (ff.precision = If), Error(af + "LN10 precision limit exceeded");
        return Yf(new ff(ff.LN10), tf)
      }

      function lf(ff) {
        for (var tf = ""; ff--;) tf += "0";
        return tf
      }

      function Bf(ff, tf) {
        var If, bf, Lf, nf, df, sf, Df, zf, uf, Xf = 1,
          of = ff,
          Cf = of.d,
          wf = of.constructor,
          Uf = wf.precision;
        if (of.s < 1) throw Error(af + (of.s ? "NaN" : "-Infinity"));
        if (of.eq(ef)) return new wf(0);
        if (null == tf ? (Ef = !1, zf = Uf) : zf = tf, of.eq(10)) return null == tf && (Ef = !0), Kf(wf, zf);
        if (zf += 10, wf.precision = zf, bf = (If = rf(Cf)).charAt(0), nf = kf(of), !(Math.abs(nf) < 15e14)) return Df = Kf(wf, zf + 2, Uf).times(nf + ""), of = Bf(new wf(bf + "." + If.slice(1)), zf - 10).plus(Df), wf.precision = Uf, null == tf ? (Ef = !0, Yf(of, Uf)) : of;
        for (; bf < 7 && 1 != bf || 1 == bf && If.charAt(1) > 3;) bf = (If = rf((of = of.times(ff)).d)).charAt(0), Xf++;
        for (nf = kf(of), bf > 1 ? (of = new wf("0." + If), nf++) : of = new wf(bf + "." + If.slice(1)), sf = df = of = Tf(of.minus(ef), of.plus(ef), zf), uf = Yf(of.times(of), zf), Lf = 3;;) {
          if (df = Yf(df.times(uf), zf), rf((Df = sf.plus(Tf(df, new wf(Lf), zf))).d).slice(0, zf) === rf(sf.d).slice(0, zf)) return sf = sf.times(2), 0 !== nf && (sf = sf.plus(Kf(wf, zf + 2, Uf).times(nf + ""))), sf = Tf(sf, new wf(Xf), zf), wf.precision = Uf, null == tf ? (Ef = !0, Yf(sf, Uf)) : sf;
          sf = Df, Lf += 2
        }
      }

      function Qf(ff, tf) {
        var If, bf, ef;
        for ((If = tf.indexOf(".")) > -1 && (tf = tf.replace(".", "")), (bf = tf.search(/e/i)) > 0 ? (If < 0 && (If = bf), If += +tf.slice(bf + 1), tf = tf.substring(0, bf)) : If < 0 && (If = tf.length), bf = 0; 48 === tf.charCodeAt(bf);) ++bf;
        for (ef = tf.length; 48 === tf.charCodeAt(ef - 1);) --ef;
        if (tf = tf.slice(bf, ef)) {
          if (ef -= bf, If = If - bf - 1, ff.e = Df(If / 7), ff.d = [], bf = (If + 1) % 7, If < 0 && (bf += 7), bf < ef) {
            for (bf && ff.d.push(+tf.slice(0, bf)), ef -= 7; bf < ef;) ff.d.push(+tf.slice(bf, bf += 7));
            bf = 7 - (tf = tf.slice(bf)).length
          } else bf -= ef;
          for (; bf--;) tf += "0";
          if (ff.d.push(+tf), Ef && (ff.e > Cf || ff.e < -Cf)) throw Error(sf + If)
        } else ff.s = 0, ff.e = 0, ff.d = [0];
        return ff
      }

      function Yf(ff, tf, If) {
        var bf, ef, Lf, nf, af, df, uf, of, wf = ff.d;
        for (nf = 1, Lf = wf[0]; Lf >= 10; Lf /= 10) nf++;
        if ((bf = tf - nf) < 0) bf += 7, ef = tf, uf = wf[of = 0];
        else {
          if ((of = Math.ceil((bf + 1) / 7)) >= (Lf = wf.length)) return ff;
          for (uf = Lf = wf[of], nf = 1; Lf >= 10; Lf /= 10) nf++;
          ef = (bf %= 7) - 7 + nf
        }
        if (void 0 !== If && (af = uf / (Lf = zf(10, nf - ef - 1)) % 10 | 0, df = tf < 0 || void 0 !== wf[of + 1] || uf % Lf, df = If < 4 ? (af || df) && (0 == If || If == (ff.s < 0 ? 3 : 2)) : af > 5 || 5 == af && (4 == If || df || 6 == If && (bf > 0 ? ef > 0 ? uf / zf(10, nf - ef) : 0 : wf[of - 1]) % 10 & 1 || If == (ff.s < 0 ? 8 : 7))), tf < 1 || !wf[0]) return df ? (Lf = kf(ff), wf.length = 1, tf = tf - Lf - 1, wf[0] = zf(10, (7 - tf % 7) % 7), ff.e = Df(-tf / 7) || 0) : (wf.length = 1, wf[0] = ff.e = ff.s = 0), ff;
        if (0 == bf ? (wf.length = of, Lf = 1, of --) : (wf.length = of + 1, Lf = zf(10, 7 - bf), wf[of] = ef > 0 ? (uf / zf(10, nf - ef) % zf(10, ef) | 0) * Lf : 0), df)
          for (;;) {
            if (0 == of) {
              (wf[0] += Lf) == Xf && (wf[0] = 1, ++ff.e);
              break
            }
            if (wf[of] += Lf, wf[of] != Xf) break;
            wf[of --] = 0, Lf = 1
          }
        for (bf = wf.length; 0 === wf[--bf];) wf.pop();
        if (Ef && (ff.e > Cf || ff.e < -Cf)) throw Error(sf + kf(ff));
        return ff
      }

      function Af(ff, tf) {
        var If, bf, ef, Lf, nf, af, df, sf, Df, zf, uf = ff.constructor,
          of = uf.precision;
        if (!ff.s || !tf.s) return tf.s ? tf.s = -tf.s : tf = new uf(ff), Ef ? Yf(tf, of) : tf;
        if (df = ff.d, zf = tf.d, bf = tf.e, sf = ff.e, df = df.slice(), nf = sf - bf) {
          for ((Df = nf < 0) ? (If = df, nf = -nf, af = zf.length) : (If = zf, bf = sf, af = df.length), nf > (ef = Math.max(Math.ceil(of / 7), af) + 2) && (nf = ef, If.length = 1), If.reverse(), ef = nf; ef--;) If.push(0);
          If.reverse()
        } else {
          for ((Df = (ef = df.length) < (af = zf.length)) && (af = ef), ef = 0; ef < af; ef++)
            if (df[ef] != zf[ef]) {
              Df = df[ef] < zf[ef];
              break
            } nf = 0
        }
        for (Df && (If = df, df = zf, zf = If, tf.s = -tf.s), af = df.length, ef = zf.length - af; ef > 0; --ef) df[af++] = 0;
        for (ef = zf.length; ef > nf;) {
          if (df[--ef] < zf[ef]) {
            for (Lf = ef; Lf && 0 === df[--Lf];) df[Lf] = Xf - 1;
            --df[Lf], df[ef] += Xf
          }
          df[ef] -= zf[ef]
        }
        for (; 0 === df[--af];) df.pop();
        for (; 0 === df[0]; df.shift()) --bf;
        return df[0] ? (tf.d = df, tf.e = bf, Ef ? Yf(tf, of) : tf) : new uf(0)
      }

      function Sf(ff, tf, If) {
        var bf, ef = kf(ff),
          Lf = rf(ff.d),
          nf = Lf.length;
        return tf ? (If && (bf = If - nf) > 0 ? Lf = Lf.charAt(0) + "." + Lf.slice(1) + lf(bf) : nf > 1 && (Lf = Lf.charAt(0) + "." + Lf.slice(1)), Lf = Lf + (ef < 0 ? "e" : "e+") + ef) : ef < 0 ? (Lf = "0." + lf(-ef - 1) + Lf, If && (bf = If - nf) > 0 && (Lf += lf(bf))) : ef >= nf ? (Lf += lf(ef + 1 - nf), If && (bf = If - ef - 1) > 0 && (Lf = Lf + "." + lf(bf))) : ((bf = ef + 1) < nf && (Lf = Lf.slice(0, bf) + "." + Lf.slice(bf)), If && (bf = If - nf) > 0 && (ef + 1 === nf && (Lf += "."), Lf += lf(bf))), ff.s < 0 ? "-" + Lf : Lf
      }

      function Vf(ff, tf) {
        if (ff.length > tf) return ff.length = tf, !0
      }

      function jf(ff) {
        if (!ff || "object" !== typeof ff) throw Error(af + "Object expected");
        var tf, If, bf, ef = ["precision", 1, Lf, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
        for (tf = 0; tf < ef.length; tf += 3)
          if (void 0 !== (bf = ff[If = ef[tf]])) {
            if (!(Df(bf) === bf && bf >= ef[tf + 1] && bf <= ef[tf + 2])) throw Error(df + If + ": " + bf);
            this[If] = bf
          } if (void 0 !== (bf = ff[If = "LN10"])) {
          if (bf != Math.LN10) throw Error(df + If + ": " + bf);
          this[If] = new this(bf)
        }
        return this
      }
      nf = function ff(tf) {
        var If, bf, ef;

        function Lf(ff) {
          var tf = this;
          if (!(tf instanceof Lf)) return new Lf(ff);
          if (tf.constructor = Lf, ff instanceof Lf) return tf.s = ff.s, tf.e = ff.e, void(tf.d = (ff = ff.d) ? ff.slice() : ff);
          if ("number" === typeof ff) {
            if (0 * ff !== 0) throw Error(df + ff);
            if (ff > 0) tf.s = 1;
            else {
              if (!(ff < 0)) return tf.s = 0, tf.e = 0, void(tf.d = [0]);
              ff = -ff, tf.s = -1
            }
            return ff === ~~ff && ff < 1e7 ? (tf.e = 0, void(tf.d = [ff])) : Qf(tf, ff.toString())
          }
          if ("string" !== typeof ff) throw Error(df + ff);
          if (45 === ff.charCodeAt(0) ? (ff = ff.slice(1), tf.s = -1) : tf.s = 1, !uf.test(ff)) throw Error(df + ff);
          Qf(tf, ff)
        }
        if (Lf.prototype = wf, Lf.ROUND_UP = 0, Lf.ROUND_DOWN = 1, Lf.ROUND_CEIL = 2, Lf.ROUND_FLOOR = 3, Lf.ROUND_HALF_UP = 4, Lf.ROUND_HALF_DOWN = 5, Lf.ROUND_HALF_EVEN = 6, Lf.ROUND_HALF_CEIL = 7, Lf.ROUND_HALF_FLOOR = 8, Lf.clone = ff, Lf.config = Lf.set = jf, void 0 === tf && (tf = {}), tf)
          for (ef = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], If = 0; If < ef.length;) tf.hasOwnProperty(bf = ef[If++]) || (tf[bf] = this[bf]);
        return Lf.config(tf), Lf
      }(nf), nf.default = nf.Decimal = nf, ef = new nf(1), void 0 === (bf = function() {
        return nf
      }.call(tf, If, tf, ff)) || (ff.exports = bf)
    }()
  },
  7933: (ff, tf, If) => {
    var bf = If(7407)(If(7256), "DataView");
    ff.exports = bf
  },
  7385: (ff, tf, If) => {
    var bf = If(7390),
      ef = If(7453),
      Lf = If(7460),
      nf = If(7468),
      Ef = If(7477);

    function af(ff) {
      var tf = -1,
        If = null == ff ? 0 : ff.length;
      for (this.clear(); ++tf < If;) {
        var bf = ff[tf];
        this.set(bf[0], bf[1])
      }
    }
    af.prototype.clear = bf, af.prototype.delete = ef, af.prototype.get = Lf, af.prototype.has = nf, af.prototype.set = Ef, ff.exports = af
  },
  7480: (ff, tf, If) => {
    var bf = If(7489),
      ef = If(7491),
      Lf = If(7500),
      nf = If(7505),
      Ef = If(7507);

    function af(ff) {
      var tf = -1,
        If = null == ff ? 0 : ff.length;
      for (this.clear(); ++tf < If;) {
        var bf = ff[tf];
        this.set(bf[0], bf[1])
      }
    }
    af.prototype.clear = bf, af.prototype.delete = ef, af.prototype.get = Lf, af.prototype.has = nf, af.prototype.set = Ef, ff.exports = af
  },
  7509: (ff, tf, If) => {
    var bf = If(7407)(If(7256), "Map");
    ff.exports = bf
  },
  7377: (ff, tf, If) => {
    var bf = If(7381),
      ef = If(7515),
      Lf = If(7524),
      nf = If(7527),
      Ef = If(7533);

    function af(ff) {
      var tf = -1,
        If = null == ff ? 0 : ff.length;
      for (this.clear(); ++tf < If;) {
        var bf = ff[tf];
        this.set(bf[0], bf[1])
      }
    }
    af.prototype.clear = bf, af.prototype.delete = ef, af.prototype.get = Lf, af.prototype.has = nf, af.prototype.set = Ef, ff.exports = af
  },
  7936: (ff, tf, If) => {
    var bf = If(7407)(If(7256), "Promise");
    ff.exports = bf
  },
  7942: (ff, tf, If) => {
    var bf = If(7407)(If(7256), "Set");
    ff.exports = bf
  },
  7762: (ff, tf, If) => {
    var bf = If(7377),
      ef = If(7764),
      Lf = If(7769);

    function nf(ff) {
      var tf = -1,
        If = null == ff ? 0 : ff.length;
      for (this.__data__ = new bf; ++tf < If;) this.add(ff[tf])
    }
    nf.prototype.add = nf.prototype.push = ef, nf.prototype.has = Lf, ff.exports = nf
  },
  7715: (ff, tf, If) => {
    var bf = If(7480),
      ef = If(7721),
      Lf = If(7725),
      nf = If(7731),
      Ef = If(7737),
      af = If(7741);

    function df(ff) {
      var tf = this.__data__ = new bf(ff);
      this.size = tf.size
    }
    df.prototype.clear = ef, df.prototype.delete = Lf, df.prototype.get = nf, df.prototype.has = Ef, df.prototype.set = af, ff.exports = df
  },
  7294: (ff, tf, If) => {
    var bf = If(7256).Symbol;
    ff.exports = bf
  },
  7795: (ff, tf, If) => {
    var bf = If(7256).Uint8Array;
    ff.exports = bf
  },
  7945: (ff, tf, If) => {
    var bf = If(7407)(If(7256), "WeakMap");
    ff.exports = bf
  },
  8081: ff => {
    ff.exports = function(ff, tf, If) {
      switch (If.length) {
        case 0:
          return ff.call(tf);
        case 1:
          return ff.call(tf, If[0]);
        case 2:
          return ff.call(tf, If[0], If[1]);
        case 3:
          return ff.call(tf, If[0], If[1], If[2])
      }
      return ff.apply(tf, If)
    }
  },
  8394: ff => {
    ff.exports = function(ff, tf) {
      for (var If = -1, bf = null == ff ? 0 : ff.length; ++If < bf;)
        if (!tf(ff[If], If, ff)) return !1;
      return !0
    }
  },
  7833: ff => {
    ff.exports = function(ff, tf) {
      for (var If = -1, bf = null == ff ? 0 : ff.length, ef = 0, Lf = []; ++If < bf;) {
        var nf = ff[If];
        tf(nf, If, ff) && (Lf[ef++] = nf)
      }
      return Lf
    }
  },
  8147: (ff, tf, If) => {
    var bf = If(8149);
    ff.exports = function(ff, tf) {
      return !!(null == ff ? 0 : ff.length) && bf(ff, tf, 0) > -1
    }
  },
  8170: ff => {
    ff.exports = function(ff, tf, If) {
      for (var bf = -1, ef = null == ff ? 0 : ff.length; ++bf < ef;)
        if (If(tf, ff[bf])) return !0;
      return !1
    }
  },
  7855: (ff, tf, If) => {
    var bf = If(7861),
      ef = If(7683),
      Lf = If(7329),
      nf = If(7870),
      Ef = If(7657),
      af = If(7883),
      df = Object.prototype.hasOwnProperty;
    ff.exports = function(ff, tf) {
      var If = Lf(ff),
        sf = !If && ef(ff),
        Df = !If && !sf && nf(ff),
        zf = !If && !sf && !Df && af(ff),
        uf = If || sf || Df || zf,
        Xf = uf ? bf(ff.length, String) : [],
        of = Xf.length;
      for (var Cf in ff) !tf && !df.call(ff, Cf) || uf && ("length" == Cf || Df && ("offset" == Cf || "parent" == Cf) || zf && ("buffer" == Cf || "byteLength" == Cf || "byteOffset" == Cf) || Ef(Cf, of)) || Xf.push(Cf);
      return Xf
    }
  },
  7552: ff => {
    ff.exports = function(ff, tf) {
      for (var If = -1, bf = null == ff ? 0 : ff.length, ef = Array(bf); ++If < bf;) ef[If] = tf(ff[If], If, ff);
      return ef
    }
  },
  7671: ff => {
    ff.exports = function(ff, tf) {
      for (var If = -1, bf = tf.length, ef = ff.length; ++If < bf;) ff[ef + If] = tf[If];
      return ff
    }
  },
  7775: ff => {
    ff.exports = function(ff, tf) {
      for (var If = -1, bf = null == ff ? 0 : ff.length; ++If < bf;)
        if (tf(ff[If], If, ff)) return !0;
      return !1
    }
  },
  8228: ff => {
    ff.exports = function(ff) {
      return ff.split("")
    }
  },
  7494: (ff, tf, If) => {
    var bf = If(7497);
    ff.exports = function(ff, tf) {
      for (var If = ff.length; If--;)
        if (bf(ff[If][0], tf)) return If;
      return -1
    }
  },
  8383: (ff, tf, If) => {
    var bf = If(8102);
    ff.exports = function(ff, tf, If) {
      "__proto__" == tf && bf ? bf(ff, tf, {
        configurable: !0,
        enumerable: !0,
        value: If,
        writable: !0
      }) : ff[tf] = If
    }
  },
  8030: (ff, tf, If) => {
    var bf = If(8035),
      ef = If(8052)(bf);
    ff.exports = ef
  },
  8399: (ff, tf, If) => {
    var bf = If(8030);
    ff.exports = function(ff, tf) {
      var If = !0;
      return bf(ff, (function(ff, bf, ef) {
        return If = !!tf(ff, bf, ef)
      })), If
    }
  },
  8303: (ff, tf, If) => {
    var bf = If(7281);
    ff.exports = function(ff, tf, If) {
      for (var ef = -1, Lf = ff.length; ++ef < Lf;) {
        var nf = ff[ef],
          Ef = tf(nf);
        if (null != Ef && (void 0 === af ? Ef === Ef && !bf(Ef) : If(Ef, af))) var af = Ef,
          df = nf
      }
      return df
    }
  },
  8157: ff => {
    ff.exports = function(ff, tf, If, bf) {
      for (var ef = ff.length, Lf = If + (bf ? 1 : -1); bf ? Lf-- : ++Lf < ef;)
        if (tf(ff[Lf], Lf, ff)) return Lf;
      return -1
    }
  },
  7667: (ff, tf, If) => {
    var bf = If(7671),
      ef = If(7674);
    ff.exports = function ff(tf, If, Lf, nf, Ef) {
      var af = -1,
        df = tf.length;
      for (Lf || (Lf = ef), Ef || (Ef = []); ++af < df;) {
        var sf = tf[af];
        If > 0 && Lf(sf) ? If > 1 ? ff(sf, If - 1, Lf, nf, Ef) : bf(Ef, sf) : nf || (Ef[Ef.length] = sf)
      }
      return Ef
    }
  },
  8044: (ff, tf, If) => {
    var bf = If(8049)();
    ff.exports = bf
  },
  8035: (ff, tf, If) => {
    var bf = If(8044),
      ef = If(7847);
    ff.exports = function(ff, tf) {
      return ff && bf(ff, tf, ef)
    }
  },
  7344: (ff, tf, If) => {
    var bf = If(7348),
      ef = If(7555);
    ff.exports = function(ff, tf) {
      for (var If = 0, Lf = (tf = bf(tf, ff)).length; null != ff && If < Lf;) ff = ff[ef(tf[If++])];
      return If && If == Lf ? ff : void 0
    }
  },
  7818: (ff, tf, If) => {
    var bf = If(7671),
      ef = If(7329);
    ff.exports = function(ff, tf, If) {
      var Lf = tf(ff);
      return ef(ff) ? Lf : bf(Lf, If(ff))
    }
  },
  7286: (ff, tf, If) => {
    var bf = If(7294),
      ef = If(7298),
      Lf = If(7306),
      nf = bf ? bf.toStringTag : void 0;
    ff.exports = function(ff) {
      return null == ff ? void 0 === ff ? "[object Undefined]" : "[object Null]" : nf && nf in Object(ff) ? ef(ff) : Lf(ff)
    }
  },
  8312: ff => {
    ff.exports = function(ff, tf) {
      return ff > tf
    }
  },
  7990: ff => {
    ff.exports = function(ff, tf) {
      return null != ff && tf in Object(ff)
    }
  },
  8149: (ff, tf, If) => {
    var bf = If(8157),
      ef = If(8162),
      Lf = If(8168);
    ff.exports = function(ff, tf, If) {
      return tf === tf ? Lf(ff, tf, If) : bf(ff, ef, If)
    }
  },
  7692: (ff, tf, If) => {
    var bf = If(7286),
      ef = If(7308);
    ff.exports = function(ff) {
      return ef(ff) && "[object Arguments]" == bf(ff)
    }
  },
  7746: (ff, tf, If) => {
    var bf = If(7755),
      ef = If(7308);
    ff.exports = function ff(tf, If, Lf, nf, Ef) {
      return tf === If || (null == tf || null == If || !ef(tf) && !ef(If) ? tf !== tf && If !== If : bf(tf, If, Lf, nf, ff, Ef))
    }
  },
  7755: (ff, tf, If) => {
    var bf = If(7715),
      ef = If(7760),
      Lf = If(7788),
      nf = If(7811),
      Ef = If(7924),
      af = If(7329),
      df = If(7870),
      sf = If(7883),
      Df = "[object Arguments]",
      zf = "[object Array]",
      uf = "[object Object]",
      Xf = Object.prototype.hasOwnProperty;
    ff.exports = function(ff, tf, If, of, Cf, wf) {
      var Uf = af(ff),
        Jf = af(tf),
        rf = Uf ? zf : Ef(ff),
        Tf = Jf ? zf : Ef(tf),
        Of = (rf = rf == Df ? uf : rf) == uf,
        kf = (Tf = Tf == Df ? uf : Tf) == uf,
        Kf = rf == Tf;
      if (Kf && df(ff)) {
        if (!df(tf)) return !1;
        Uf = !0, Of = !1
      }
      if (Kf && !Of) return wf || (wf = new bf), Uf || sf(ff) ? ef(ff, tf, If, of, Cf, wf) : Lf(ff, tf, rf, If, of, Cf, wf);
      if (!(1 & If)) {
        var lf = Of && Xf.call(ff, "__wrapped__"),
          Bf = kf && Xf.call(tf, "__wrapped__");
        if (lf || Bf) {
          var Qf = lf ? ff.value() : ff,
            Yf = Bf ? tf.value() : tf;
          return wf || (wf = new bf), Cf(Qf, Yf, If, of, wf)
        }
      }
      return !!Kf && (wf || (wf = new bf), nf(ff, tf, If, of, Cf, wf))
    }
  },
  7711: (ff, tf, If) => {
    var bf = If(7715),
      ef = If(7746);
    ff.exports = function(ff, tf, If, Lf) {
      var nf = If.length,
        Ef = nf,
        af = !Lf;
      if (null == ff) return !Ef;
      for (ff = Object(ff); nf--;) {
        var df = If[nf];
        if (af && df[2] ? df[1] !== ff[df[0]] : !(df[0] in ff)) return !1
      }
      for (; ++nf < Ef;) {
        var sf = (df = If[nf])[0],
          Df = ff[sf],
          zf = df[1];
        if (af && df[2]) {
          if (void 0 === Df && !(sf in ff)) return !1
        } else {
          var uf = new bf;
          if (Lf) var Xf = Lf(Df, zf, sf, ff, tf, uf);
          if (!(void 0 === Xf ? ef(zf, Df, 3, Lf, uf) : Xf)) return !1
        }
      }
      return !0
    }
  },
  8162: ff => {
    ff.exports = function(ff) {
      return ff !== ff
    }
  },
  7413: (ff, tf, If) => {
    var bf = If(7419),
      ef = If(7427),
      Lf = If(7239),
      nf = If(7436),
      Ef = /^\[object .+?Constructor\]$/,
      af = Function.prototype,
      df = Object.prototype,
      sf = af.toString,
      Df = df.hasOwnProperty,
      zf = RegExp("^" + sf.call(Df).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
    ff.exports = function(ff) {
      return !(!Lf(ff) || ef(ff)) && (bf(ff) ? zf : Ef).test(nf(ff))
    }
  },
  7891: (ff, tf, If) => {
    var bf = If(7286),
      ef = If(7653),
      Lf = If(7308),
      nf = {};
    nf["[object Float32Array]"] = nf["[object Float64Array]"] = nf["[object Int8Array]"] = nf["[object Int16Array]"] = nf["[object Int32Array]"] = nf["[object Uint8Array]"] = nf["[object Uint8ClampedArray]"] = nf["[object Uint16Array]"] = nf["[object Uint32Array]"] = !0, nf["[object Arguments]"] = nf["[object Array]"] = nf["[object ArrayBuffer]"] = nf["[object Boolean]"] = nf["[object DataView]"] = nf["[object Date]"] = nf["[object Error]"] = nf["[object Function]"] = nf["[object Map]"] = nf["[object Number]"] = nf["[object Object]"] = nf["[object RegExp]"] = nf["[object Set]"] = nf["[object String]"] = nf["[object WeakMap]"] = !1, ff.exports = function(ff) {
      return Lf(ff) && ef(ff.length) && !!nf[bf(ff)]
    }
  },
  7702: (ff, tf, If) => {
    var bf = If(7706),
      ef = If(7974),
      Lf = If(8001),
      nf = If(7329),
      Ef = If(8007);
    ff.exports = function(ff) {
      return "function" == typeof ff ? ff : null == ff ? Lf : "object" == typeof ff ? nf(ff) ? ef(ff[0], ff[1]) : bf(ff) : Ef(ff)
    }
  },
  7907: (ff, tf, If) => {
    var bf = If(7913),
      ef = If(7915),
      Lf = Object.prototype.hasOwnProperty;
    ff.exports = function(ff) {
      if (!bf(ff)) return ef(ff);
      var tf = [];
      for (var If in Object(ff)) Lf.call(ff, If) && "constructor" != If && tf.push(If);
      return tf
    }
  },
  8323: ff => {
    ff.exports = function(ff, tf) {
      return ff < tf
    }
  },
  8022: (ff, tf, If) => {
    var bf = If(8030),
      ef = If(7650);
    ff.exports = function(ff, tf) {
      var If = -1,
        Lf = ef(ff) ? Array(ff.length) : [];
      return bf(ff, (function(ff, bf, ef) {
        Lf[++If] = tf(ff, bf, ef)
      })), Lf
    }
  },
  7706: (ff, tf, If) => {
    var bf = If(7711),
      ef = If(7953),
      Lf = If(7968);
    ff.exports = function(ff) {
      var tf = ef(ff);
      return 1 == tf.length && tf[0][2] ? Lf(tf[0][0], tf[0][1]) : function(If) {
        return If === ff || bf(If, ff, tf)
      }
    }
  },
  7974: (ff, tf, If) => {
    var bf = If(7746),
      ef = If(7341),
      Lf = If(7982),
      nf = If(7354),
      Ef = If(7961),
      af = If(7968),
      df = If(7555);
    ff.exports = function(ff, tf) {
      return nf(ff) && Ef(tf) ? af(df(ff), tf) : function(If) {
        var nf = ef(If, ff);
        return void 0 === nf && nf === tf ? Lf(If, ff) : bf(tf, nf, 3)
      }
    }
  },
  7694: (ff, tf, If) => {
    var bf = If(7552),
      ef = If(7344),
      Lf = If(7702),
      nf = If(8022),
      Ef = If(8054),
      af = If(7895),
      df = If(8060),
      sf = If(8001),
      Df = If(7329);
    ff.exports = function(ff, tf, If) {
      tf = tf.length ? bf(tf, (function(ff) {
        return Df(ff) ? function(tf) {
          return ef(tf, 1 === ff.length ? ff[0] : ff)
        } : ff
      })) : [sf];
      var zf = -1;
      tf = bf(tf, af(Lf));
      var uf = nf(ff, (function(ff, If, ef) {
        return {
          criteria: bf(tf, (function(tf) {
            return tf(ff)
          })),
          index: ++zf,
          value: ff
        }
      }));
      return Ef(uf, (function(ff, tf) {
        return df(ff, tf, If)
      }))
    }
  },
  8009: ff => {
    ff.exports = function(ff) {
      return function(tf) {
        return null == tf ? void 0 : tf[ff]
      }
    }
  },
  8014: (ff, tf, If) => {
    var bf = If(7344);
    ff.exports = function(ff) {
      return function(tf) {
        return bf(tf, ff)
      }
    }
  },
  7632: ff => {
    var tf = Math.ceil,
      If = Math.max;
    ff.exports = function(ff, bf, ef, Lf) {
      for (var nf = -1, Ef = If(tf((bf - ff) / (ef || 1)), 0), af = Array(Ef); Ef--;) af[Lf ? Ef : ++nf] = ff, ff += ef;
      return af
    }
  },
  8072: (ff, tf, If) => {
    var bf = If(8001),
      ef = If(8078),
      Lf = If(8084);
    ff.exports = function(ff, tf) {
      return Lf(ef(ff, tf, bf), ff + "")
    }
  },
  8093: (ff, tf, If) => {
    var bf = If(8100),
      ef = If(8102),
      Lf = If(8001),
      nf = ef ? function(ff, tf) {
        return ef(ff, "toString", {
          configurable: !0,
          enumerable: !1,
          value: bf(tf),
          writable: !0
        })
      } : Lf;
    ff.exports = nf
  },
  8215: ff => {
    ff.exports = function(ff, tf, If) {
      var bf = -1,
        ef = ff.length;
      tf < 0 && (tf = -tf > ef ? 0 : ef + tf), (If = If > ef ? ef : If) < 0 && (If += ef), ef = tf > If ? 0 : If - tf >>> 0, tf >>>= 0;
      for (var Lf = Array(ef); ++bf < ef;) Lf[bf] = ff[bf + tf];
      return Lf
    }
  },
  8464: (ff, tf, If) => {
    var bf = If(8030);
    ff.exports = function(ff, tf) {
      var If;
      return bf(ff, (function(ff, bf, ef) {
        return !(If = tf(ff, bf, ef))
      })), !!If
    }
  },
  8054: ff => {
    ff.exports = function(ff, tf) {
      var If = ff.length;
      for (ff.sort(tf); If--;) ff[If] = ff[If].value;
      return ff
    }
  },
  7861: ff => {
    ff.exports = function(ff, tf) {
      for (var If = -1, bf = Array(ff); ++If < ff;) bf[If] = tf(If);
      return bf
    }
  },
  7548: (ff, tf, If) => {
    var bf = If(7294),
      ef = If(7552),
      Lf = If(7329),
      nf = If(7281),
      Ef = bf ? bf.prototype : void 0,
      af = Ef ? Ef.toString : void 0;
    ff.exports = function ff(tf) {
      if ("string" == typeof tf) return tf;
      if (Lf(tf)) return ef(tf, ff) + "";
      if (nf(tf)) return af ? af.call(tf) : "";
      var If = tf + "";
      return "0" == If && 1 / tf == -1 / 0 ? "-0" : If
    }
  },
  7271: (ff, tf, If) => {
    var bf = If(7275),
      ef = /^\s+/;
    ff.exports = function(ff) {
      return ff ? ff.slice(0, bf(ff) + 1).replace(ef, "") : ff
    }
  },
  7895: ff => {
    ff.exports = function(ff) {
      return function(tf) {
        return ff(tf)
      }
    }
  },
  8145: (ff, tf, If) => {
    var bf = If(7762),
      ef = If(8147),
      Lf = If(8170),
      nf = If(7783),
      Ef = If(8174),
      af = If(7809);
    ff.exports = function(ff, tf, If) {
      var df = -1,
        sf = ef,
        Df = ff.length,
        zf = !0,
        uf = [],
        Xf = uf;
      if (If) zf = !1, sf = Lf;
      else if (Df >= 200) {
        var of = tf ? null : Ef(ff);
        if (of) return af(of);
        zf = !1, sf = nf, Xf = new bf
      } else Xf = tf ? [] : uf;
      ff: for (; ++df < Df;) {
        var Cf = ff[df],
          wf = tf ? tf(Cf) : Cf;
        if (Cf = If || 0 !== Cf ? Cf : 0, zf && wf === wf) {
          for (var Uf = Xf.length; Uf--;)
            if (Xf[Uf] === wf) continue ff;
          tf && Xf.push(wf), uf.push(Cf)
        } else sf(Xf, wf, If) || (Xf !== uf && Xf.push(wf), uf.push(Cf))
      }
      return uf
    }
  },
  7783: ff => {
    ff.exports = function(ff, tf) {
      return ff.has(tf)
    }
  },
  7348: (ff, tf, If) => {
    var bf = If(7329),
      ef = If(7354),
      Lf = If(7359),
      nf = If(7542);
    ff.exports = function(ff, tf) {
      return bf(ff) ? ff : ef(ff, tf) ? [ff] : Lf(nf(ff))
    }
  },
  8209: (ff, tf, If) => {
    var bf = If(8215);
    ff.exports = function(ff, tf, If) {
      var ef = ff.length;
      return If = void 0 === If ? ef : If, !tf && If >= ef ? ff : bf(ff, tf, If)
    }
  },
  8067: (ff, tf, If) => {
    var bf = If(7281);
    ff.exports = function(ff, tf) {
      if (ff !== tf) {
        var If = void 0 !== ff,
          ef = null === ff,
          Lf = ff === ff,
          nf = bf(ff),
          Ef = void 0 !== tf,
          af = null === tf,
          df = tf === tf,
          sf = bf(tf);
        if (!af && !sf && !nf && ff > tf || nf && Ef && df && !af && !sf || ef && Ef && df || !If && df || !Lf) return 1;
        if (!ef && !nf && !sf && ff < tf || sf && If && Lf && !ef && !nf || af && If && Lf || !Ef && Lf || !df) return -1
      }
      return 0
    }
  },
  8060: (ff, tf, If) => {
    var bf = If(8067);
    ff.exports = function(ff, tf, If) {
      for (var ef = -1, Lf = ff.criteria, nf = tf.criteria, Ef = Lf.length, af = If.length; ++ef < Ef;) {
        var df = bf(Lf[ef], nf[ef]);
        if (df) return ef >= af ? df : df * ("desc" == If[ef] ? -1 : 1)
      }
      return ff.index - tf.index
    }
  },
  7432: (ff, tf, If) => {
    var bf = If(7256)["__core-js_shared__"];
    ff.exports = bf
  },
  8052: (ff, tf, If) => {
    var bf = If(7650);
    ff.exports = function(ff, tf) {
      return function(If, ef) {
        if (null == If) return If;
        if (!bf(If)) return ff(If, ef);
        for (var Lf = If.length, nf = tf ? Lf : -1, Ef = Object(If);
          (tf ? nf-- : ++nf < Lf) && !1 !== ef(Ef[nf], nf, Ef););
        return If
      }
    }
  },
  8049: ff => {
    ff.exports = function(ff) {
      return function(tf, If, bf) {
        for (var ef = -1, Lf = Object(tf), nf = bf(tf), Ef = nf.length; Ef--;) {
          var af = nf[ff ? Ef : ++ef];
          if (!1 === If(Lf[af], af, Lf)) break
        }
        return tf
      }
    }
  },
  8206: (ff, tf, If) => {
    var bf = If(8209),
      ef = If(8219),
      Lf = If(8223),
      nf = If(7542);
    ff.exports = function(ff) {
      return function(tf) {
        tf = nf(tf);
        var If = ef(tf) ? Lf(tf) : void 0,
          Ef = If ? If[0] : tf.charAt(0),
          af = If ? bf(If, 1).join("") : tf.slice(1);
        return Ef[ff]() + af
      }
    }
  },
  8477: (ff, tf, If) => {
    var bf = If(7702),
      ef = If(7650),
      Lf = If(7847);
    ff.exports = function(ff) {
      return function(tf, If, nf) {
        var Ef = Object(tf);
        if (!ef(tf)) {
          var af = bf(If, 3);
          tf = Lf(tf), If = function(ff) {
            return af(Ef[ff], ff, Ef)
          }
        }
        var df = ff(tf, If, nf);
        return df > -1 ? Ef[af ? tf[df] : df] : void 0
      }
    }
  },
  7624: (ff, tf, If) => {
    var bf = If(7632),
      ef = If(7641),
      Lf = If(7660);
    ff.exports = function(ff) {
      return function(tf, If, nf) {
        return nf && "number" != typeof nf && ef(tf, If, nf) && (If = nf = void 0), tf = Lf(tf), void 0 === If ? (If = tf, tf = 0) : If = Lf(If), nf = void 0 === nf ? tf < If ? 1 : -1 : Lf(nf), bf(tf, If, nf, ff)
      }
    }
  },
  8174: (ff, tf, If) => {
    var bf = If(7942),
      ef = If(8182),
      Lf = If(7809),
      nf = bf && 1 / Lf(new bf([, -0]))[1] == 1 / 0 ? function(ff) {
        return new bf(ff)
      } : ef;
    ff.exports = nf
  },
  8102: (ff, tf, If) => {
    var bf = If(7407),
      ef = function() {
        try {
          var ff = bf(Object, "defineProperty");
          return ff({}, "", {}), ff
        } catch (tf) {}
      }();
    ff.exports = ef
  },
  7760: (ff, tf, If) => {
    var bf = If(7762),
      ef = If(7775),
      Lf = If(7783);
    ff.exports = function(ff, tf, If, nf, Ef, af) {
      var df = 1 & If,
        sf = ff.length,
        Df = tf.length;
      if (sf != Df && !(df && Df > sf)) return !1;
      var zf = af.get(ff),
        uf = af.get(tf);
      if (zf && uf) return zf == tf && uf == ff;
      var Xf = -1,
        of = !0,
        Cf = 2 & If ? new bf : void 0;
      for (af.set(ff, tf), af.set(tf, ff); ++Xf < sf;) {
        var wf = ff[Xf],
          Uf = tf[Xf];
        if (nf) var Jf = df ? nf(Uf, wf, Xf, tf, ff, af) : nf(wf, Uf, Xf, ff, tf, af);
        if (void 0 !== Jf) {
          if (Jf) continue;
          of = !1;
          break
        }
        if (Cf) {
          if (!ef(tf, (function(ff, tf) {
              if (!Lf(Cf, tf) && (wf === ff || Ef(wf, ff, If, nf, af))) return Cf.push(tf)
            }))) {
            of = !1;
            break
          }
        } else if (wf !== Uf && !Ef(wf, Uf, If, nf, af)) {
          of = !1;
          break
        }
      }
      return af.delete(ff), af.delete(tf), of
    }
  },
  7788: (ff, tf, If) => {
    var bf = If(7294),
      ef = If(7795),
      Lf = If(7497),
      nf = If(7760),
      Ef = If(7803),
      af = If(7809),
      df = bf ? bf.prototype : void 0,
      sf = df ? df.valueOf : void 0;
    ff.exports = function(ff, tf, If, bf, df, Df, zf) {
      switch (If) {
        case "[object DataView]":
          if (ff.byteLength != tf.byteLength || ff.byteOffset != tf.byteOffset) return !1;
          ff = ff.buffer, tf = tf.buffer;
        case "[object ArrayBuffer]":
          return !(ff.byteLength != tf.byteLength || !Df(new ef(ff), new ef(tf)));
        case "[object Boolean]":
        case "[object Date]":
        case "[object Number]":
          return Lf(+ff, +tf);
        case "[object Error]":
          return ff.name == tf.name && ff.message == tf.message;
        case "[object RegExp]":
        case "[object String]":
          return ff == tf + "";
        case "[object Map]":
          var uf = Ef;
        case "[object Set]":
          var Xf = 1 & bf;
          if (uf || (uf = af), ff.size != tf.size && !Xf) return !1;
          var of = zf.get(ff);
          if (of) return of == tf;
          bf |= 2, zf.set(ff, tf);
          var Cf = nf(uf(ff), uf(tf), bf, df, Df, zf);
          return zf.delete(ff), Cf;
        case "[object Symbol]":
          if (sf) return sf.call(ff) == sf.call(tf)
      }
      return !1
    }
  },
  7811: (ff, tf, If) => {
    var bf = If(7816),
      ef = Object.prototype.hasOwnProperty;
    ff.exports = function(ff, tf, If, Lf, nf, Ef) {
      var af = 1 & If,
        df = bf(ff),
        sf = df.length;
      if (sf != bf(tf).length && !af) return !1;
      for (var Df = sf; Df--;) {
        var zf = df[Df];
        if (!(af ? zf in tf : ef.call(tf, zf))) return !1
      }
      var uf = Ef.get(ff),
        Xf = Ef.get(tf);
      if (uf && Xf) return uf == tf && Xf == ff;
      var of = !0;
      Ef.set(ff, tf), Ef.set(tf, ff);
      for (var Cf = af; ++Df < sf;) {
        var wf = ff[zf = df[Df]],
          Uf = tf[zf];
        if (Lf) var Jf = af ? Lf(Uf, wf, zf, tf, ff, Ef) : Lf(wf, Uf, zf, ff, tf, Ef);
        if (!(void 0 === Jf ? wf === Uf || nf(wf, Uf, If, Lf, Ef) : Jf)) {
          of = !1;
          break
        }
        Cf || (Cf = "constructor" == zf)
      }
      if (of && !Cf) {
        var rf = ff.constructor,
          Tf = tf.constructor;
        rf == Tf || !("constructor" in ff) || !("constructor" in tf) || "function" == typeof rf && rf instanceof rf && "function" == typeof Tf && Tf instanceof Tf || (of = !1)
      }
      return Ef.delete(ff), Ef.delete(tf), of
    }
  },
  7262: (ff, tf, If) => {
    var bf = "object" == typeof If.g && If.g && If.g.Object === Object && If.g;
    ff.exports = bf
  },
  7816: (ff, tf, If) => {
    var bf = If(7818),
      ef = If(7824),
      Lf = If(7847);
    ff.exports = function(ff) {
      return bf(ff, Lf, ef)
    }
  },
  7518: (ff, tf, If) => {
    var bf = If(7522);
    ff.exports = function(ff, tf) {
      var If = ff.__data__;
      return bf(tf) ? If["string" == typeof tf ? "string" : "hash"] : If.map
    }
  },
  7953: (ff, tf, If) => {
    var bf = If(7961),
      ef = If(7847);
    ff.exports = function(ff) {
      for (var tf = ef(ff), If = tf.length; If--;) {
        var Lf = tf[If],
          nf = ff[Lf];
        tf[If] = [Lf, nf, bf(nf)]
      }
      return tf
    }
  },
  7407: (ff, tf, If) => {
    var bf = If(7413),
      ef = If(7444);
    ff.exports = function(ff, tf) {
      var If = ef(ff, tf);
      return bf(If) ? If : void 0
    }
  },
  8439: (ff, tf, If) => {
    var bf = If(7921)(Object.getPrototypeOf, Object);
    ff.exports = bf
  },
  7298: (ff, tf, If) => {
    var bf = If(7294),
      ef = Object.prototype,
      Lf = ef.hasOwnProperty,
      nf = ef.toString,
      Ef = bf ? bf.toStringTag : void 0;
    ff.exports = function(ff) {
      var tf = Lf.call(ff, Ef),
        If = ff[Ef];
      try {
        ff[Ef] = void 0;
        var bf = !0
      } catch (af) {}
      var ef = nf.call(ff);
      return bf && (tf ? ff[Ef] = If : delete ff[Ef]), ef
    }
  },
  7824: (ff, tf, If) => {
    var bf = If(7833),
      ef = If(7841),
      Lf = Object.prototype.propertyIsEnumerable,
      nf = Object.getOwnPropertySymbols,
      Ef = nf ? function(ff) {
        return null == ff ? [] : (ff = Object(ff), bf(nf(ff), (function(tf) {
          return Lf.call(ff, tf)
        })))
      } : ef;
    ff.exports = Ef
  },
  7924: (ff, tf, If) => {
    var bf = If(7933),
      ef = If(7509),
      Lf = If(7936),
      nf = If(7942),
      Ef = If(7945),
      af = If(7286),
      df = If(7436),
      sf = "[object Map]",
      Df = "[object Promise]",
      zf = "[object Set]",
      uf = "[object WeakMap]",
      Xf = "[object DataView]",
      of = df(bf),
      Cf = df(ef),
      wf = df(Lf),
      Uf = df(nf),
      Jf = df(Ef),
      rf = af;
    (bf && rf(new bf(new ArrayBuffer(1))) != Xf || ef && rf(new ef) != sf || Lf && rf(Lf.resolve()) != Df || nf && rf(new nf) != zf || Ef && rf(new Ef) != uf) && (rf = function(ff) {
      var tf = af(ff),
        If = "[object Object]" == tf ? ff.constructor : void 0,
        bf = If ? df(If) : "";
      if (bf) switch (bf) {
        case of:
          return Xf;
        case Cf:
          return sf;
        case wf:
          return Df;
        case Uf:
          return zf;
        case Jf:
          return uf
      }
      return tf
    }), ff.exports = rf
  },
  7444: ff => {
    ff.exports = function(ff, tf) {
      return null == ff ? void 0 : ff[tf]
    }
  },
  7997: (ff, tf, If) => {
    var bf = If(7348),
      ef = If(7683),
      Lf = If(7329),
      nf = If(7657),
      Ef = If(7653),
      af = If(7555);
    ff.exports = function(ff, tf, If) {
      for (var df = -1, sf = (tf = bf(tf, ff)).length, Df = !1; ++df < sf;) {
        var zf = af(tf[df]);
        if (!(Df = null != ff && If(ff, zf))) break;
        ff = ff[zf]
      }
      return Df || ++df != sf ? Df : !!(sf = null == ff ? 0 : ff.length) && Ef(sf) && nf(zf, sf) && (Lf(ff) || ef(ff))
    }
  },
  8219: ff => {
    var tf = RegExp("[\\u200d\\ud800-\\udfff\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff\\ufe0e\\ufe0f]");
    ff.exports = function(ff) {
      return tf.test(ff)
    }
  },
  7390: (ff, tf, If) => {
    var bf = If(7399);
    ff.exports = function() {
      this.__data__ = bf ? bf(null) : {}, this.size = 0
    }
  },
  7453: ff => {
    ff.exports = function(ff) {
      var tf = this.has(ff) && delete this.__data__[ff];
      return this.size -= tf ? 1 : 0, tf
    }
  },
  7460: (ff, tf, If) => {
    var bf = If(7399),
      ef = Object.prototype.hasOwnProperty;
    ff.exports = function(ff) {
      var tf = this.__data__;
      if (bf) {
        var If = tf[ff];
        return "__lodash_hash_undefined__" === If ? void 0 : If
      }
      return ef.call(tf, ff) ? tf[ff] : void 0
    }
  },
  7468: (ff, tf, If) => {
    var bf = If(7399),
      ef = Object.prototype.hasOwnProperty;
    ff.exports = function(ff) {
      var tf = this.__data__;
      return bf ? void 0 !== tf[ff] : ef.call(tf, ff)
    }
  },
  7477: (ff, tf, If) => {
    var bf = If(7399);
    ff.exports = function(ff, tf) {
      var If = this.__data__;
      return this.size += this.has(ff) ? 0 : 1, If[ff] = bf && void 0 === tf ? "__lodash_hash_undefined__" : tf, this
    }
  },
  7674: (ff, tf, If) => {
    var bf = If(7294),
      ef = If(7683),
      Lf = If(7329),
      nf = bf ? bf.isConcatSpreadable : void 0;
    ff.exports = function(ff) {
      return Lf(ff) || ef(ff) || !!(nf && ff && ff[nf])
    }
  },
  7657: ff => {
    var tf = /^(?:0|[1-9]\d*)$/;
    ff.exports = function(ff, If) {
      var bf = typeof ff;
      return !!(If = null == If ? 9007199254740991 : If) && ("number" == bf || "symbol" != bf && tf.test(ff)) && ff > -1 && ff % 1 == 0 && ff < If
    }
  },
  7641: (ff, tf, If) => {
    var bf = If(7497),
      ef = If(7650),
      Lf = If(7657),
      nf = If(7239);
    ff.exports = function(ff, tf, If) {
      if (!nf(If)) return !1;
      var Ef = typeof tf;
      return !!("number" == Ef ? ef(If) && Lf(tf, If.length) : "string" == Ef && tf in If) && bf(If[tf], ff)
    }
  },
  7354: (ff, tf, If) => {
    var bf = If(7329),
      ef = If(7281),
      Lf = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
      nf = /^\w*$/;
    ff.exports = function(ff, tf) {
      if (bf(ff)) return !1;
      var If = typeof ff;
      return !("number" != If && "symbol" != If && "boolean" != If && null != ff && !ef(ff)) || (nf.test(ff) || !Lf.test(ff) || null != tf && ff in Object(tf))
    }
  },
  7522: ff => {
    ff.exports = function(ff) {
      var tf = typeof ff;
      return "string" == tf || "number" == tf || "symbol" == tf || "boolean" == tf ? "__proto__" !== ff : null === ff
    }
  },
  7427: (ff, tf, If) => {
    var bf = If(7432),
      ef = function() {
        var ff = /[^.]+$/.exec(bf && bf.keys && bf.keys.IE_PROTO || "");
        return ff ? "Symbol(src)_1." + ff : ""
      }();
    ff.exports = function(ff) {
      return !!ef && ef in ff
    }
  },
  7913: ff => {
    var tf = Object.prototype;
    ff.exports = function(ff) {
      var If = ff && ff.constructor;
      return ff === ("function" == typeof If && If.prototype || tf)
    }
  },
  7961: (ff, tf, If) => {
    var bf = If(7239);
    ff.exports = function(ff) {
      return ff === ff && !bf(ff)
    }
  },
  7489: ff => {
    ff.exports = function() {
      this.__data__ = [], this.size = 0
    }
  },
  7491: (ff, tf, If) => {
    var bf = If(7494),
      ef = Array.prototype.splice;
    ff.exports = function(ff) {
      var tf = this.__data__,
        If = bf(tf, ff);
      return !(If < 0) && (If == tf.length - 1 ? tf.pop() : ef.call(tf, If, 1), --this.size, !0)
    }
  },
  7500: (ff, tf, If) => {
    var bf = If(7494);
    ff.exports = function(ff) {
      var tf = this.__data__,
        If = bf(tf, ff);
      return If < 0 ? void 0 : tf[If][1]
    }
  },
  7505: (ff, tf, If) => {
    var bf = If(7494);
    ff.exports = function(ff) {
      return bf(this.__data__, ff) > -1
    }
  },
  7507: (ff, tf, If) => {
    var bf = If(7494);
    ff.exports = function(ff, tf) {
      var If = this.__data__,
        ef = bf(If, ff);
      return ef < 0 ? (++this.size, If.push([ff, tf])) : If[ef][1] = tf, this
    }
  },
  7381: (ff, tf, If) => {
    var bf = If(7385),
      ef = If(7480),
      Lf = If(7509);
    ff.exports = function() {
      this.size = 0, this.__data__ = {
        hash: new bf,
        map: new(Lf || ef),
        string: new bf
      }
    }
  },
  7515: (ff, tf, If) => {
    var bf = If(7518);
    ff.exports = function(ff) {
      var tf = bf(this, ff).delete(ff);
      return this.size -= tf ? 1 : 0, tf
    }
  },
  7524: (ff, tf, If) => {
    var bf = If(7518);
    ff.exports = function(ff) {
      return bf(this, ff).get(ff)
    }
  },
  7527: (ff, tf, If) => {
    var bf = If(7518);
    ff.exports = function(ff) {
      return bf(this, ff).has(ff)
    }
  },
  7533: (ff, tf, If) => {
    var bf = If(7518);
    ff.exports = function(ff, tf) {
      var If = bf(this, ff),
        ef = If.size;
      return If.set(ff, tf), this.size += If.size == ef ? 0 : 1, this
    }
  },
  7803: ff => {
    ff.exports = function(ff) {
      var tf = -1,
        If = Array(ff.size);
      return ff.forEach((function(ff, bf) {
        If[++tf] = [bf, ff]
      })), If
    }
  },
  7968: ff => {
    ff.exports = function(ff, tf) {
      return function(If) {
        return null != If && (If[ff] === tf && (void 0 !== tf || ff in Object(If)))
      }
    }
  },
  7366: (ff, tf, If) => {
    var bf = If(7371);
    ff.exports = function(ff) {
      var tf = bf(ff, (function(ff) {
          return 500 === If.size && If.clear(), ff
        })),
        If = tf.cache;
      return tf
    }
  },
  7399: (ff, tf, If) => {
    var bf = If(7407)(Object, "create");
    ff.exports = bf
  },
  7915: (ff, tf, If) => {
    var bf = If(7921)(Object.keys, Object);
    ff.exports = bf
  },
  7904: (ff, tf, If) => {
    ff = If.nmd(ff);
    var bf = If(7262),
      ef = tf && !tf.nodeType && tf,
      Lf = ef && ff && !ff.nodeType && ff,
      nf = Lf && Lf.exports === ef && bf.process,
      Ef = function() {
        try {
          var ff = Lf && Lf.require && Lf.require("util").types;
          return ff || nf && nf.binding && nf.binding("util")
        } catch (tf) {}
      }();
    ff.exports = Ef
  },
  7306: ff => {
    var tf = Object.prototype.toString;
    ff.exports = function(ff) {
      return tf.call(ff)
    }
  },
  7921: ff => {
    ff.exports = function(ff, tf) {
      return function(If) {
        return ff(tf(If))
      }
    }
  },
  8078: (ff, tf, If) => {
    var bf = If(8081),
      ef = Math.max;
    ff.exports = function(ff, tf, If) {
      return tf = ef(void 0 === tf ? ff.length - 1 : tf, 0),
        function() {
          for (var Lf = arguments, nf = -1, Ef = ef(Lf.length - tf, 0), af = Array(Ef); ++nf < Ef;) af[nf] = Lf[tf + nf];
          nf = -1;
          for (var df = Array(tf + 1); ++nf < tf;) df[nf] = Lf[nf];
          return df[tf] = If(af), bf(ff, this, df)
        }
    }
  },
  7256: (ff, tf, If) => {
    var bf = If(7262),
      ef = "object" == typeof self && self && self.Object === Object && self,
      Lf = bf || ef || Function("return this")();
    ff.exports = Lf
  },
  7764: ff => {
    ff.exports = function(ff) {
      return this.__data__.set(ff, "__lodash_hash_undefined__"), this
    }
  },
  7769: ff => {
    ff.exports = function(ff) {
      return this.__data__.has(ff)
    }
  },
  7809: ff => {
    ff.exports = function(ff) {
      var tf = -1,
        If = Array(ff.size);
      return ff.forEach((function(ff) {
        If[++tf] = ff
      })), If
    }
  },
  8084: (ff, tf, If) => {
    var bf = If(8093),
      ef = If(8107)(bf);
    ff.exports = ef
  },
  8107: ff => {
    var tf = Date.now;
    ff.exports = function(ff) {
      var If = 0,
        bf = 0;
      return function() {
        var ef = tf(),
          Lf = 16 - (ef - bf);
        if (bf = ef, Lf > 0) {
          if (++If >= 800) return arguments[0]
        } else If = 0;
        return ff.apply(void 0, arguments)
      }
    }
  },
  7721: (ff, tf, If) => {
    var bf = If(7480);
    ff.exports = function() {
      this.__data__ = new bf, this.size = 0
    }
  },
  7725: ff => {
    ff.exports = function(ff) {
      var tf = this.__data__,
        If = tf.delete(ff);
      return this.size = tf.size, If
    }
  },
  7731: ff => {
    ff.exports = function(ff) {
      return this.__data__.get(ff)
    }
  },
  7737: ff => {
    ff.exports = function(ff) {
      return this.__data__.has(ff)
    }
  },
  7741: (ff, tf, If) => {
    var bf = If(7480),
      ef = If(7509),
      Lf = If(7377);
    ff.exports = function(ff, tf) {
      var If = this.__data__;
      if (If instanceof bf) {
        var nf = If.__data__;
        if (!ef || nf.length < 199) return nf.push([ff, tf]), this.size = ++If.size, this;
        If = this.__data__ = new Lf(nf)
      }
      return If.set(ff, tf), this.size = If.size, this
    }
  },
  8168: ff => {
    ff.exports = function(ff, tf, If) {
      for (var bf = If - 1, ef = ff.length; ++bf < ef;)
        if (ff[bf] === tf) return bf;
      return -1
    }
  },
  8223: (ff, tf, If) => {
    var bf = If(8228),
      ef = If(8219),
      Lf = If(8232);
    ff.exports = function(ff) {
      return ef(ff) ? Lf(ff) : bf(ff)
    }
  },
  7359: (ff, tf, If) => {
    var bf = If(7366),
      ef = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
      Lf = /\\(\\)?/g,
      nf = bf((function(ff) {
        var tf = [];
        return 46 === ff.charCodeAt(0) && tf.push(""), ff.replace(ef, (function(ff, If, bf, ef) {
          tf.push(bf ? ef.replace(Lf, "$1") : If || ff)
        })), tf
      }));
    ff.exports = nf
  },
  7555: (ff, tf, If) => {
    var bf = If(7281);
    ff.exports = function(ff) {
      if ("string" == typeof ff || bf(ff)) return ff;
      var tf = ff + "";
      return "0" == tf && 1 / ff == -1 / 0 ? "-0" : tf
    }
  },
  7436: ff => {
    var tf = Function.prototype.toString;
    ff.exports = function(ff) {
      if (null != ff) {
        try {
          return tf.call(ff)
        } catch (If) {}
        try {
          return ff + ""
        } catch (If) {}
      }
      return ""
    }
  },
  7275: ff => {
    var tf = /\s/;
    ff.exports = function(ff) {
      for (var If = ff.length; If-- && tf.test(ff.charAt(If)););
      return If
    }
  },
  8232: ff => {
    var tf = "\\ud800-\\udfff",
      If = "[" + tf + "]",
      bf = "[\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff]",
      ef = "\\ud83c[\\udffb-\\udfff]",
      Lf = "[^" + tf + "]",
      nf = "(?:\\ud83c[\\udde6-\\uddff]){2}",
      Ef = "[\\ud800-\\udbff][\\udc00-\\udfff]",
      af = "(?:" + bf + "|" + ef + ")" + "?",
      df = "[\\ufe0e\\ufe0f]?",
      sf = df + af + ("(?:\\u200d(?:" + [Lf, nf, Ef].join("|") + ")" + df + af + ")*"),
      Df = "(?:" + [Lf + bf + "?", bf, nf, Ef, If].join("|") + ")",
      zf = RegExp(ef + "(?=" + ef + ")|" + Df + sf, "g");
    ff.exports = function(ff) {
      return ff.match(zf) || []
    }
  },
  8100: ff => {
    ff.exports = function(ff) {
      return function() {
        return ff
      }
    }
  },
  7237: (ff, tf, If) => {
    var bf = If(7239),
      ef = If(7248),
      Lf = If(7264),
      nf = Math.max,
      Ef = Math.min;
    ff.exports = function(ff, tf, If) {
      var af, df, sf, Df, zf, uf, Xf = 0,
        of = !1,
        Cf = !1,
        wf = !0;
      if ("function" != typeof ff) throw new TypeError("Expected a function");

      function Uf(tf) {
        var If = af,
          bf = df;
        return af = df = void 0, Xf = tf, Df = ff.apply(bf, If)
      }

      function Jf(ff) {
        var If = ff - uf;
        return void 0 === uf || If >= tf || If < 0 || Cf && ff - Xf >= sf
      }

      function rf() {
        var ff = ef();
        if (Jf(ff)) return Tf(ff);
        zf = setTimeout(rf, function(ff) {
          var If = tf - (ff - uf);
          return Cf ? Ef(If, sf - (ff - Xf)) : If
        }(ff))
      }

      function Tf(ff) {
        return zf = void 0, wf && af ? Uf(ff) : (af = df = void 0, Df)
      }

      function Of() {
        var ff = ef(),
          If = Jf(ff);
        if (af = arguments, df = this, uf = ff, If) {
          if (void 0 === zf) return function(ff) {
            return Xf = ff, zf = setTimeout(rf, tf), of ? Uf(ff) : Df
          }(uf);
          if (Cf) return clearTimeout(zf), zf = setTimeout(rf, tf), Uf(uf)
        }
        return void 0 === zf && (zf = setTimeout(rf, tf)), Df
      }
      return tf = Lf(tf) || 0, bf(If) && (of = !!If.leading, sf = (Cf = "maxWait" in If) ? nf(Lf(If.maxWait) || 0, tf) : sf, wf = "trailing" in If ? !!If.trailing : wf), Of.cancel = function() {
        void 0 !== zf && clearTimeout(zf), Xf = 0, af = uf = df = zf = void 0
      }, Of.flush = function() {
        return void 0 === zf ? Df : Tf(ef())
      }, Of
    }
  },
  7497: ff => {
    ff.exports = function(ff, tf) {
      return ff === tf || ff !== ff && tf !== tf
    }
  },
  8389: (ff, tf, If) => {
    var bf = If(8394),
      ef = If(8399),
      Lf = If(7702),
      nf = If(7329),
      Ef = If(7641);
    ff.exports = function(ff, tf, If) {
      var af = nf(ff) ? bf : ef;
      return If && Ef(ff, tf, If) && (tf = void 0), af(ff, Lf(tf, 3))
    }
  },
  8475: (ff, tf, If) => {
    var bf = If(8477)(If(8480));
    ff.exports = bf
  },
  8480: (ff, tf, If) => {
    var bf = If(8157),
      ef = If(7702),
      Lf = If(8486),
      nf = Math.max;
    ff.exports = function(ff, tf, If) {
      var Ef = null == ff ? 0 : ff.length;
      if (!Ef) return -1;
      var af = null == If ? 0 : Lf(If);
      return af < 0 && (af = nf(Ef + af, 0)), bf(ff, ef(tf, 3), af)
    }
  },
  8329: (ff, tf, If) => {
    var bf = If(7667),
      ef = If(8334);
    ff.exports = function(ff, tf) {
      return bf(ef(ff, tf), 1)
    }
  },
  7341: (ff, tf, If) => {
    var bf = If(7344);
    ff.exports = function(ff, tf, If) {
      var ef = null == ff ? void 0 : bf(ff, tf);
      return void 0 === ef ? If : ef
    }
  },
  7982: (ff, tf, If) => {
    var bf = If(7990),
      ef = If(7997);
    ff.exports = function(ff, tf) {
      return null != ff && ef(ff, tf, bf)
    }
  },
  8001: ff => {
    ff.exports = function(ff) {
      return ff
    }
  },
  7683: (ff, tf, If) => {
    var bf = If(7692),
      ef = If(7308),
      Lf = Object.prototype,
      nf = Lf.hasOwnProperty,
      Ef = Lf.propertyIsEnumerable,
      af = bf(function() {
        return arguments
      }()) ? bf : function(ff) {
        return ef(ff) && nf.call(ff, "callee") && !Ef.call(ff, "callee")
      };
    ff.exports = af
  },
  7329: ff => {
    var tf = Array.isArray;
    ff.exports = tf
  },
  7650: (ff, tf, If) => {
    var bf = If(7419),
      ef = If(7653);
    ff.exports = function(ff) {
      return null != ff && ef(ff.length) && !bf(ff)
    }
  },
  8442: (ff, tf, If) => {
    var bf = If(7286),
      ef = If(7308);
    ff.exports = function(ff) {
      return !0 === ff || !1 === ff || ef(ff) && "[object Boolean]" == bf(ff)
    }
  },
  7870: (ff, tf, If) => {
    ff = If.nmd(ff);
    var bf = If(7256),
      ef = If(7876),
      Lf = tf && !tf.nodeType && tf,
      nf = Lf && ff && !ff.nodeType && ff,
      Ef = nf && nf.exports === Lf ? bf.ks : void 0,
      af = (Ef ? Ef.isBuffer : void 0) || ef;
    ff.exports = af
  },
  8341: (ff, tf, If) => {
    var bf = If(7746);
    ff.exports = function(ff, tf) {
      return bf(ff, tf)
    }
  },
  7419: (ff, tf, If) => {
    var bf = If(7286),
      ef = If(7239);
    ff.exports = function(ff) {
      if (!ef(ff)) return !1;
      var tf = bf(ff);
      return "[object Function]" == tf || "[object GeneratorFunction]" == tf || "[object AsyncFunction]" == tf || "[object Proxy]" == tf
    }
  },
  7653: ff => {
    ff.exports = function(ff) {
      return "number" == typeof ff && ff > -1 && ff % 1 == 0 && ff <= 9007199254740991
    }
  },
  7332: (ff, tf, If) => {
    var bf = If(7336);
    ff.exports = function(ff) {
      return bf(ff) && ff != +ff
    }
  },
  7564: ff => {
    ff.exports = function(ff) {
      return null == ff
    }
  },
  7336: (ff, tf, If) => {
    var bf = If(7286),
      ef = If(7308);
    ff.exports = function(ff) {
      return "number" == typeof ff || ef(ff) && "[object Number]" == bf(ff)
    }
  },
  7239: ff => {
    ff.exports = function(ff) {
      var tf = typeof ff;
      return null != ff && ("object" == tf || "function" == tf)
    }
  },
  7308: ff => {
    ff.exports = function(ff) {
      return null != ff && "object" == typeof ff
    }
  },
  8434: (ff, tf, If) => {
    var bf = If(7286),
      ef = If(8439),
      Lf = If(7308),
      nf = Function.prototype,
      Ef = Object.prototype,
      af = nf.toString,
      df = Ef.hasOwnProperty,
      sf = af.call(Object);
    ff.exports = function(ff) {
      if (!Lf(ff) || "[object Object]" != bf(ff)) return !1;
      var tf = ef(ff);
      if (null === tf) return !0;
      var If = df.call(tf, "constructor") && tf.constructor;
      return "function" == typeof If && If instanceof If && af.call(If) == sf
    }
  },
  7320: (ff, tf, If) => {
    var bf = If(7286),
      ef = If(7329),
      Lf = If(7308);
    ff.exports = function(ff) {
      return "string" == typeof ff || !ef(ff) && Lf(ff) && "[object String]" == bf(ff)
    }
  },
  7281: (ff, tf, If) => {
    var bf = If(7286),
      ef = If(7308);
    ff.exports = function(ff) {
      return "symbol" == typeof ff || ef(ff) && "[object Symbol]" == bf(ff)
    }
  },
  7883: (ff, tf, If) => {
    var bf = If(7891),
      ef = If(7895),
      Lf = If(7904),
      nf = Lf && Lf.isTypedArray,
      Ef = nf ? ef(nf) : bf;
    ff.exports = Ef
  },
  7847: (ff, tf, If) => {
    var bf = If(7855),
      ef = If(7907),
      Lf = If(7650);
    ff.exports = function(ff) {
      return Lf(ff) ? bf(ff) : ef(ff)
    }
  },
  8420: ff => {
    ff.exports = function(ff) {
      var tf = null == ff ? 0 : ff.length;
      return tf ? ff[tf - 1] : void 0
    }
  },
  8334: (ff, tf, If) => {
    var bf = If(7552),
      ef = If(7702),
      Lf = If(8022),
      nf = If(7329);
    ff.exports = function(ff, tf) {
      return (nf(ff) ? bf : Lf)(ff, ef(tf, 3))
    }
  },
  8379: (ff, tf, If) => {
    var bf = If(8383),
      ef = If(8035),
      Lf = If(7702);
    ff.exports = function(ff, tf) {
      var If = {};
      return tf = Lf(tf, 3), ef(ff, (function(ff, ef, Lf) {
        bf(If, ef, tf(ff, ef, Lf))
      })), If
    }
  },
  8296: (ff, tf, If) => {
    var bf = If(8303),
      ef = If(8312),
      Lf = If(8001);
    ff.exports = function(ff) {
      return ff && ff.length ? bf(ff, Lf, ef) : void 0
    }
  },
  7371: (ff, tf, If) => {
    var bf = If(7377);

    function ef(ff, tf) {
      if ("function" != typeof ff || null != tf && "function" != typeof tf) throw new TypeError("Expected a function");
      var If = function() {
        var bf = arguments,
          ef = tf ? tf.apply(this, bf) : bf[0],
          Lf = If.cache;
        if (Lf.has(ef)) return Lf.get(ef);
        var nf = ff.apply(this, bf);
        return If.cache = Lf.set(ef, nf) || Lf, nf
      };
      return If.cache = new(ef.Cache || bf), If
    }
    ef.Cache = bf, ff.exports = ef
  },
  8315: (ff, tf, If) => {
    var bf = If(8303),
      ef = If(8323),
      Lf = If(8001);
    ff.exports = function(ff) {
      return ff && ff.length ? bf(ff, Lf, ef) : void 0
    }
  },
  8182: ff => {
    ff.exports = function() {}
  },
  7248: (ff, tf, If) => {
    var bf = If(7256);
    ff.exports = function() {
      return bf.Date.now()
    }
  },
  8007: (ff, tf, If) => {
    var bf = If(8009),
      ef = If(8014),
      Lf = If(7354),
      nf = If(7555);
    ff.exports = function(ff) {
      return Lf(ff) ? bf(nf(ff)) : ef(ff)
    }
  },
  7621: (ff, tf, If) => {
    var bf = If(7624)();
    ff.exports = bf
  },
  8457: (ff, tf, If) => {
    var bf = If(7775),
      ef = If(7702),
      Lf = If(8464),
      nf = If(7329),
      Ef = If(7641);
    ff.exports = function(ff, tf, If) {
      var af = nf(ff) ? bf : Lf;
      return If && Ef(ff, tf, If) && (tf = void 0), af(ff, ef(tf, 3))
    }
  },
  7662: (ff, tf, If) => {
    var bf = If(7667),
      ef = If(7694),
      Lf = If(8072),
      nf = If(7641),
      Ef = Lf((function(ff, tf) {
        if (null == ff) return [];
        var If = tf.length;
        return If > 1 && nf(ff, tf[0], tf[1]) ? tf = [] : If > 2 && nf(tf[0], tf[1], tf[2]) && (tf = [tf[0]]), ef(ff, bf(tf, 1), [])
      }));
    ff.exports = Ef
  },
  7841: ff => {
    ff.exports = function() {
      return []
    }
  },
  7876: ff => {
    ff.exports = function() {
      return !1
    }
  },
  7230: (ff, tf, If) => {
    var bf = If(7237),
      ef = If(7239);
    ff.exports = function(ff, tf, If) {
      var Lf = !0,
        nf = !0;
      if ("function" != typeof ff) throw new TypeError("Expected a function");
      return ef(If) && (Lf = "leading" in If ? !!If.leading : Lf, nf = "trailing" in If ? !!If.trailing : nf), bf(ff, tf, {
        leading: Lf,
        maxWait: tf,
        trailing: nf
      })
    }
  },
  7660: (ff, tf, If) => {
    var bf = If(7264),
      ef = 1 / 0;
    ff.exports = function(ff) {
      return ff ? (ff = bf(ff)) === ef || ff === -1 / 0 ? 17976931348623157e292 * (ff < 0 ? -1 : 1) : ff === ff ? ff : 0 : 0 === ff ? ff : 0
    }
  },
  8486: (ff, tf, If) => {
    var bf = If(7660);
    ff.exports = function(ff) {
      var tf = bf(ff),
        If = tf % 1;
      return tf === tf ? If ? tf - If : tf : 0
    }
  },
  7264: (ff, tf, If) => {
    var bf = If(7271),
      ef = If(7239),
      Lf = If(7281),
      nf = /^[-+]0x[0-9a-f]+$/i,
      Ef = /^0b[01]+$/i,
      af = /^0o[0-7]+$/i,
      df = parseInt;
    ff.exports = function(ff) {
      if ("number" == typeof ff) return ff;
      if (Lf(ff)) return NaN;
      if (ef(ff)) {
        var tf = "function" == typeof ff.valueOf ? ff.valueOf() : ff;
        ff = ef(tf) ? tf + "" : tf
      }
      if ("string" != typeof ff) return 0 === ff ? ff : +ff;
      ff = bf(ff);
      var If = Ef.test(ff);
      return If || af.test(ff) ? df(ff.slice(2), If ? 2 : 8) : nf.test(ff) ? NaN : +ff
    }
  },
  7542: (ff, tf, If) => {
    var bf = If(7548);
    ff.exports = function(ff) {
      return null == ff ? "" : bf(ff)
    }
  },
  8138: (ff, tf, If) => {
    var bf = If(7702),
      ef = If(8145);
    ff.exports = function(ff, tf) {
      return ff && ff.length ? ef(ff, bf(tf, 2)) : []
    }
  },
  8199: (ff, tf, If) => {
    var bf = If(8206)("toUpperCase");
    ff.exports = bf
  },
  7148: (ff, tf, If) => {
    var bf = If(7154);

    function ef() {}

    function Lf() {}
    Lf.resetWarningCache = ef, ff.exports = function() {
      function ff(ff, tf, If, ef, Lf, nf) {
        if (nf !== bf) {
          var Ef = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw Ef.name = "Invariant Violation", Ef
        }
      }

      function tf() {
        return ff
      }
      ff.isRequired = ff;
      var If = {
        array: ff,
        bigint: ff,
        bool: ff,
        func: ff,
        number: ff,
        object: ff,
        string: ff,
        symbol: ff,
        any: ff,
        arrayOf: tf,
        element: ff,
        elementType: ff,
        instanceOf: tf,
        node: ff,
        objectOf: tf,
        oneOf: tf,
        oneOfType: tf,
        shape: tf,
        exact: tf,
        checkPropTypes: Lf,
        resetWarningCache: ef
      };
      return If.PropTypes = If, If
    }
  },
  7143: (ff, tf, If) => {
    ff.exports = If(7148)()
  },
  7154: ff => {
    ff.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  8264: (ff, tf, If) => {
    If.d(tf, {
      d: () => ht
    });
    var bf = If(77),
      ef = If(7143),
      Lf = If.n(ef);
    const {
      getOwnPropertyNames: nf,
      getOwnPropertySymbols: Ef
    } = Object, {
      hasOwnProperty: af
    } = Object.prototype;

    function df(ff, tf) {
      return function(If, bf, ef) {
        return ff(If, bf, ef) && tf(If, bf, ef)
      }
    }

    function sf(ff) {
      return function(tf, If, bf) {
        if (!tf || !If || "object" !== typeof tf || "object" !== typeof If) return ff(tf, If, bf);
        const {
          cache: ef
        } = bf, Lf = ef.get(tf), nf = ef.get(If);
        if (Lf && nf) return Lf === If && nf === tf;
        ef.set(tf, If), ef.set(If, tf);
        const Ef = ff(tf, If, bf);
        return ef.delete(tf), ef.delete(If), Ef
      }
    }

    function Df(ff) {
      return nf(ff).concat(Ef(ff))
    }
    const zf = Object.hasOwn || ((ff, tf) => af.call(ff, tf));

    function uf(ff, tf) {
      return ff === tf || !ff && !tf && ff !== ff && tf !== tf
    }
    const {
      getOwnPropertyDescriptor: Xf,
      keys: of
    } = Object;

    function Cf(ff, tf) {
      return ff.byteLength === tf.byteLength && Af(new Uint8Array(ff), new Uint8Array(tf))
    }

    function wf(ff, tf, If) {
      let bf = ff.length;
      if (tf.length !== bf) return !1;
      for (; bf-- > 0;)
        if (!If.equals(ff[bf], tf[bf], bf, bf, ff, tf, If)) return !1;
      return !0
    }

    function Uf(ff, tf) {
      return ff.byteLength === tf.byteLength && Af(new Uint8Array(ff.buffer, ff.byteOffset, ff.byteLength), new Uint8Array(tf.buffer, tf.byteOffset, tf.byteLength))
    }

    function Jf(ff, tf) {
      return uf(ff.getTime(), tf.getTime())
    }

    function rf(ff, tf) {
      return ff.name === tf.name && ff.message === tf.message && ff.cause === tf.cause && ff.stack === tf.stack
    }

    function Tf(ff, tf) {
      return ff === tf
    }

    function Of(ff, tf, If) {
      const bf = ff.size;
      if (bf !== tf.size) return !1;
      if (!bf) return !0;
      const ef = new Array(bf),
        Lf = ff.entries();
      let nf, Ef, af = 0;
      for (;
        (nf = Lf.next()) && !nf.done;) {
        const bf = tf.entries();
        let Lf = !1,
          df = 0;
        for (;
          (Ef = bf.next()) && !Ef.done;) {
          if (ef[df]) {
            df++;
            continue
          }
          const bf = nf.value,
            sf = Ef.value;
          if (If.equals(bf[0], sf[0], af, df, ff, tf, If) && If.equals(bf[1], sf[1], bf[0], sf[0], ff, tf, If)) {
            Lf = ef[df] = !0;
            break
          }
          df++
        }
        if (!Lf) return !1;
        af++
      }
      return !0
    }
    const kf = uf;

    function Kf(ff, tf, If) {
      const bf = of(ff);
      let ef = bf.length;
      if (of(tf).length !== ef) return !1;
      for (; ef-- > 0;)
        if (!Vf(ff, tf, If, bf[ef])) return !1;
      return !0
    }

    function lf(ff, tf, If) {
      const bf = Df(ff);
      let ef, Lf, nf, Ef = bf.length;
      if (Df(tf).length !== Ef) return !1;
      for (; Ef-- > 0;) {
        if (ef = bf[Ef], !Vf(ff, tf, If, ef)) return !1;
        if (Lf = Xf(ff, ef), nf = Xf(tf, ef), (Lf || nf) && (!Lf || !nf || Lf.configurable !== nf.configurable || Lf.enumerable !== nf.enumerable || Lf.writable !== nf.writable)) return !1
      }
      return !0
    }

    function Bf(ff, tf) {
      return uf(ff.valueOf(), tf.valueOf())
    }

    function Qf(ff, tf) {
      return ff.source === tf.source && ff.flags === tf.flags
    }

    function Yf(ff, tf, If) {
      const bf = ff.size;
      if (bf !== tf.size) return !1;
      if (!bf) return !0;
      const ef = new Array(bf),
        Lf = ff.values();
      let nf, Ef;
      for (;
        (nf = Lf.next()) && !nf.done;) {
        const bf = tf.values();
        let Lf = !1,
          af = 0;
        for (;
          (Ef = bf.next()) && !Ef.done;) {
          if (!ef[af] && If.equals(nf.value, Ef.value, nf.value, Ef.value, ff, tf, If)) {
            Lf = ef[af] = !0;
            break
          }
          af++
        }
        if (!Lf) return !1
      }
      return !0
    }

    function Af(ff, tf) {
      let If = ff.byteLength;
      if (tf.byteLength !== If || ff.byteOffset !== tf.byteOffset) return !1;
      for (; If-- > 0;)
        if (ff[If] !== tf[If]) return !1;
      return !0
    }

    function Sf(ff, tf) {
      return ff.hostname === tf.hostname && ff.pathname === tf.pathname && ff.protocol === tf.protocol && ff.port === tf.port && ff.hash === tf.hash && ff.username === tf.username && ff.password === tf.password
    }

    function Vf(ff, tf, If, bf) {
      return !("_owner" !== bf && "__o" !== bf && "__v" !== bf || !ff.$$typeof && !tf.$$typeof) || zf(tf, bf) && If.equals(ff[bf], tf[bf], bf, bf, ff, tf, If)
    }
    const jf = {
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
      Rf = Object.prototype.toString;

    function Pf(ff) {
      let {
        areArrayBuffersEqual: tf,
        areArraysEqual: If,
        areDataViewsEqual: bf,
        areDatesEqual: ef,
        areErrorsEqual: Lf,
        areFunctionsEqual: nf,
        areMapsEqual: Ef,
        areNumbersEqual: af,
        areObjectsEqual: df,
        arePrimitiveWrappersEqual: sf,
        areRegExpsEqual: Df,
        areSetsEqual: zf,
        areTypedArraysEqual: uf,
        areUrlsEqual: Xf,
        unknownTagComparators: of
      } = ff;
      return function(ff, Cf, wf) {
        if (ff === Cf) return !0;
        if (null == ff || null == Cf) return !1;
        const Uf = typeof ff;
        if (Uf !== typeof Cf) return !1;
        if ("object" !== Uf) return "number" === Uf ? af(ff, Cf, wf) : "function" === Uf && nf(ff, Cf, wf);
        const Jf = ff.constructor;
        if (Jf !== Cf.constructor) return !1;
        if (Jf === Object) return df(ff, Cf, wf);
        if (Array.isArray(ff)) return If(ff, Cf, wf);
        if (Jf === Date) return ef(ff, Cf, wf);
        if (Jf === RegExp) return Df(ff, Cf, wf);
        if (Jf === Map) return Ef(ff, Cf, wf);
        if (Jf === Set) return zf(ff, Cf, wf);
        const rf = Rf.call(ff);
        if ("[object Date]" === rf) return ef(ff, Cf, wf);
        if ("[object RegExp]" === rf) return Df(ff, Cf, wf);
        if ("[object Map]" === rf) return Ef(ff, Cf, wf);
        if ("[object Set]" === rf) return zf(ff, Cf, wf);
        if ("[object Object]" === rf) return "function" !== typeof ff.then && "function" !== typeof Cf.then && df(ff, Cf, wf);
        if ("[object URL]" === rf) return Xf(ff, Cf, wf);
        if ("[object Error]" === rf) return Lf(ff, Cf, wf);
        if ("[object Arguments]" === rf) return df(ff, Cf, wf);
        if (jf[rf]) return uf(ff, Cf, wf);
        if ("[object ArrayBuffer]" === rf) return tf(ff, Cf, wf);
        if ("[object DataView]" === rf) return bf(ff, Cf, wf);
        if ("[object Boolean]" === rf || "[object Number]" === rf || "[object String]" === rf) return sf(ff, Cf, wf);
        if (of) {
          let tf = of [rf];
          if (!tf) {
            const If = null != (Tf = ff) ? Tf[Symbol.toStringTag] : void 0;
            If && (tf = of [If])
          }
          if (tf) return tf(ff, Cf, wf)
        }
        var Tf;
        return !1
      }
    }
    const yf = mf();
    mf({
      strict: !0
    }), mf({
      circular: !0
    }), mf({
      circular: !0,
      strict: !0
    }), mf({
      createInternalComparator: () => uf
    }), mf({
      strict: !0,
      createInternalComparator: () => uf
    }), mf({
      circular: !0,
      createInternalComparator: () => uf
    }), mf({
      circular: !0,
      createInternalComparator: () => uf,
      strict: !0
    });

    function mf() {
      let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        circular: tf = !1,
        createInternalComparator: If,
        createState: bf,
        strict: ef = !1
      } = ff, Lf = function(ff) {
        let {
          circular: tf,
          createCustomConfig: If,
          strict: bf
        } = ff, ef = {
          areArrayBuffersEqual: Cf,
          areArraysEqual: bf ? lf : wf,
          areDataViewsEqual: Uf,
          areDatesEqual: Jf,
          areErrorsEqual: rf,
          areFunctionsEqual: Tf,
          areMapsEqual: bf ? df(Of, lf) : Of,
          areNumbersEqual: kf,
          areObjectsEqual: bf ? lf : Kf,
          arePrimitiveWrappersEqual: Bf,
          areRegExpsEqual: Qf,
          areSetsEqual: bf ? df(Yf, lf) : Yf,
          areTypedArraysEqual: bf ? df(Af, lf) : Af,
          areUrlsEqual: Sf,
          unknownTagComparators: void 0
        };
        if (If && (ef = Object.assign({}, ef, If(ef))), tf) {
          const ff = sf(ef.areArraysEqual),
            tf = sf(ef.areMapsEqual),
            If = sf(ef.areObjectsEqual),
            bf = sf(ef.areSetsEqual);
          ef = Object.assign({}, ef, {
            areArraysEqual: ff,
            areMapsEqual: tf,
            areObjectsEqual: If,
            areSetsEqual: bf
          })
        }
        return ef
      }(ff), nf = Pf(Lf);
      var Ef;
      return function(ff) {
        let {
          circular: tf,
          comparator: If,
          createState: bf,
          equals: ef,
          strict: Lf
        } = ff;
        if (bf) return function(ff, nf) {
          const {
            cache: Ef = (tf ? new WeakMap : void 0),
            meta: af
          } = bf();
          return If(ff, nf, {
            cache: Ef,
            equals: ef,
            meta: af,
            strict: Lf
          })
        };
        if (tf) return function(ff, tf) {
          return If(ff, tf, {
            cache: new WeakMap,
            equals: ef,
            meta: void 0,
            strict: Lf
          })
        };
        const nf = {
          cache: void 0,
          equals: ef,
          meta: void 0,
          strict: Lf
        };
        return function(ff, tf) {
          return If(ff, tf, nf)
        }
      }({
        circular: tf,
        comparator: nf,
        createState: bf,
        equals: If ? If(nf) : (Ef = nf, function(ff, tf, If, bf, ef, Lf, nf) {
          return Ef(ff, tf, nf)
        }),
        strict: ef
      })
    }

    function hf(ff) {
      var tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        If = -1;
      requestAnimationFrame((function bf(ef) {
        If < 0 && (If = ef), ef - If > tf ? (ff(ef), If = -1) : function(ff) {
          "undefined" !== typeof requestAnimationFrame && requestAnimationFrame(ff)
        }(bf)
      }))
    }

    function vf(ff) {
      return vf = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ff) {
        return typeof ff
      } : function(ff) {
        return ff && "function" == typeof Symbol && ff.constructor === Symbol && ff !== Symbol.prototype ? "symbol" : typeof ff
      }, vf(ff)
    }

    function Nf(ff) {
      return function(ff) {
        if (Array.isArray(ff)) return ff
      }(ff) || function(ff) {
        if ("undefined" !== typeof Symbol && null != ff[Symbol.iterator] || null != ff["@@iterator"]) return Array.from(ff)
      }(ff) || function(ff, tf) {
        if (!ff) return;
        if ("string" === typeof ff) return Gf(ff, tf);
        var If = Object.prototype.toString.call(ff).slice(8, -1);
        "Object" === If && ff.constructor && (If = ff.constructor.name);
        if ("Map" === If || "Set" === If) return Array.from(ff);
        if ("Arguments" === If || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(If)) return Gf(ff, tf)
      }(ff) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Gf(ff, tf) {
      (null == tf || tf > ff.length) && (tf = ff.length);
      for (var If = 0, bf = new Array(tf); If < tf; If++) bf[If] = ff[If];
      return bf
    }

    function Zf() {
      var ff = function() {
          return null
        },
        tf = !1,
        If = function If(bf) {
          if (!tf) {
            if (Array.isArray(bf)) {
              if (!bf.length) return;
              var ef = Nf(bf),
                Lf = ef[0],
                nf = ef.slice(1);
              return "number" === typeof Lf ? void hf(If.bind(null, nf), Lf) : (If(Lf), void hf(If.bind(null, nf)))
            }
            "object" === vf(bf) && ff(bf), "function" === typeof bf && bf()
          }
        };
      return {
        stop: function() {
          tf = !0
        },
        start: function(ff) {
          tf = !1, If(ff)
        },
        subscribe: function(tf) {
          return ff = tf,
            function() {
              ff = function() {
                return null
              }
            }
        }
      }
    }

    function xf(ff) {
      return xf = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ff) {
        return typeof ff
      } : function(ff) {
        return ff && "function" == typeof Symbol && ff.constructor === Symbol && ff !== Symbol.prototype ? "symbol" : typeof ff
      }, xf(ff)
    }

    function Mf(ff, tf) {
      var If = Object.keys(ff);
      if (Object.getOwnPropertySymbols) {
        var bf = Object.getOwnPropertySymbols(ff);
        tf && (bf = bf.filter((function(tf) {
          return Object.getOwnPropertyDescriptor(ff, tf).enumerable
        }))), If.push.apply(If, bf)
      }
      return If
    }

    function Wf(ff) {
      for (var tf = 1; tf < arguments.length; tf++) {
        var If = null != arguments[tf] ? arguments[tf] : {};
        tf % 2 ? Mf(Object(If), !0).forEach((function(tf) {
          qf(ff, tf, If[tf])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ff, Object.getOwnPropertyDescriptors(If)) : Mf(Object(If)).forEach((function(tf) {
          Object.defineProperty(ff, tf, Object.getOwnPropertyDescriptor(If, tf))
        }))
      }
      return ff
    }

    function qf(ff, tf, If) {
      return (tf = function(ff) {
        var tf = function(ff, tf) {
          if ("object" !== xf(ff) || null === ff) return ff;
          var If = ff[Symbol.toPrimitive];
          if (void 0 !== If) {
            var bf = If.call(ff, tf || "default");
            if ("object" !== xf(bf)) return bf;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === tf ? String : Number)(ff)
        }(ff, "string");
        return "symbol" === xf(tf) ? tf : String(tf)
      }(tf)) in ff ? Object.defineProperty(ff, tf, {
        value: If,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ff[tf] = If, ff
    }
    var gf = function(ff) {
        return ff
      },
      pf = function(ff, tf) {
        return Object.keys(tf).reduce((function(If, bf) {
          return Wf(Wf({}, If), {}, qf({}, bf, ff(bf, tf[bf])))
        }), {})
      },
      Ff = function(ff, tf, If) {
        return ff.map((function(ff) {
          return "".concat((bf = ff, bf.replace(/([A-Z])/g, (function(ff) {
            return "-".concat(ff.toLowerCase())
          }))), " ").concat(tf, "ms ").concat(If);
          var bf
        })).join(",")
      };

    function Hf(ff, tf) {
      return function(ff) {
        if (Array.isArray(ff)) return ff
      }(ff) || function(ff, tf) {
        var If = null == ff ? null : "undefined" != typeof Symbol && ff[Symbol.iterator] || ff["@@iterator"];
        if (null != If) {
          var bf, ef, Lf, nf, Ef = [],
            af = !0,
            df = !1;
          try {
            if (Lf = (If = If.call(ff)).next, 0 === tf) {
              if (Object(If) !== If) return;
              af = !1
            } else
              for (; !(af = (bf = Lf.call(If)).done) && (Ef.push(bf.value), Ef.length !== tf); af = !0);
          } catch (ff) {
            df = !0, ef = ff
          } finally {
            try {
              if (!af && null != If.return && (nf = If.return(), Object(nf) !== nf)) return
            } finally {
              if (df) throw ef
            }
          }
          return Ef
        }
      }(ff, tf) || tt(ff, tf) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function ft(ff) {
      return function(ff) {
        if (Array.isArray(ff)) return It(ff)
      }(ff) || function(ff) {
        if ("undefined" !== typeof Symbol && null != ff[Symbol.iterator] || null != ff["@@iterator"]) return Array.from(ff)
      }(ff) || tt(ff) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function tt(ff, tf) {
      if (ff) {
        if ("string" === typeof ff) return It(ff, tf);
        var If = Object.prototype.toString.call(ff).slice(8, -1);
        return "Object" === If && ff.constructor && (If = ff.constructor.name), "Map" === If || "Set" === If ? Array.from(ff) : "Arguments" === If || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(If) ? It(ff, tf) : void 0
      }
    }

    function It(ff, tf) {
      (null == tf || tf > ff.length) && (tf = ff.length);
      for (var If = 0, bf = new Array(tf); If < tf; If++) bf[If] = ff[If];
      return bf
    }
    var bt = 1e-4,
      et = function(ff, tf) {
        return [0, 3 * ff, 3 * tf - 6 * ff, 3 * ff - 3 * tf + 1]
      },
      Lt = function(ff, tf) {
        return ff.map((function(ff, If) {
          return ff * Math.pow(tf, If)
        })).reduce((function(ff, tf) {
          return ff + tf
        }))
      },
      nt = function(ff, tf) {
        return function(If) {
          var bf = et(ff, tf);
          return Lt(bf, If)
        }
      },
      Et = function() {
        for (var ff = arguments.length, tf = new Array(ff), If = 0; If < ff; If++) tf[If] = arguments[If];
        var bf = tf[0],
          ef = tf[1],
          Lf = tf[2],
          nf = tf[3];
        if (1 === tf.length) switch (tf[0]) {
          case "linear":
            bf = 0, ef = 0, Lf = 1, nf = 1;
            break;
          case "ease":
            bf = .25, ef = .1, Lf = .25, nf = 1;
            break;
          case "ease-in":
            bf = .42, ef = 0, Lf = 1, nf = 1;
            break;
          case "ease-out":
            bf = .42, ef = 0, Lf = .58, nf = 1;
            break;
          case "ease-in-out":
            bf = 0, ef = 0, Lf = .58, nf = 1;
            break;
          default:
            var Ef = tf[0].split("(");
            if ("cubic-bezier" === Ef[0] && 4 === Ef[1].split(")")[0].split(",").length) {
              var af = Hf(Ef[1].split(")")[0].split(",").map((function(ff) {
                return parseFloat(ff)
              })), 4);
              bf = af[0], ef = af[1], Lf = af[2], nf = af[3]
            }
        } [bf, Lf, ef, nf].every((function(ff) {
          return "number" === typeof ff && ff >= 0 && ff <= 1
        }));
        var df, sf, Df = nt(bf, Lf),
          zf = nt(ef, nf),
          uf = (df = bf, sf = Lf, function(ff) {
            var tf = et(df, sf),
              If = [].concat(ft(tf.map((function(ff, tf) {
                return ff * tf
              })).slice(1)), [0]);
            return Lt(If, ff)
          }),
          Xf = function(ff) {
            for (var tf, If = ff > 1 ? 1 : ff, bf = If, ef = 0; ef < 8; ++ef) {
              var Lf = Df(bf) - If,
                nf = uf(bf);
              if (Math.abs(Lf - If) < bt || nf < bt) return zf(bf);
              bf = (tf = bf - Lf / nf) > 1 ? 1 : tf < 0 ? 0 : tf
            }
            return zf(bf)
          };
        return Xf.isStepper = !1, Xf
      },
      dt = function() {
        for (var ff = arguments.length, tf = new Array(ff), If = 0; If < ff; If++) tf[If] = arguments[If];
        var bf = tf[0];
        if ("string" === typeof bf) switch (bf) {
          case "ease":
          case "ease-in-out":
          case "ease-out":
          case "ease-in":
          case "linear":
            return Et(bf);
          case "spring":
            return function() {
              var ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                tf = ff.stiff,
                If = void 0 === tf ? 100 : tf,
                bf = ff.damping,
                ef = void 0 === bf ? 8 : bf,
                Lf = ff.dt,
                nf = void 0 === Lf ? 17 : Lf,
                Ef = function(ff, tf, bf) {
                  var Lf = bf + (-(ff - tf) * If - bf * ef) * nf / 1e3,
                    Ef = bf * nf / 1e3 + ff;
                  return Math.abs(Ef - tf) < bt && Math.abs(Lf) < bt ? [tf, 0] : [Ef, Lf]
                };
              return Ef.isStepper = !0, Ef.dt = nf, Ef
            }();
          default:
            if ("cubic-bezier" === bf.split("(")[0]) return Et(bf)
        }
        return "function" === typeof bf ? bf : null
      };

    function ct(ff) {
      return ct = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ff) {
        return typeof ff
      } : function(ff) {
        return ff && "function" == typeof Symbol && ff.constructor === Symbol && ff !== Symbol.prototype ? "symbol" : typeof ff
      }, ct(ff)
    }

    function st(ff) {
      return function(ff) {
        if (Array.isArray(ff)) return Ct(ff)
      }(ff) || function(ff) {
        if ("undefined" !== typeof Symbol && null != ff[Symbol.iterator] || null != ff["@@iterator"]) return Array.from(ff)
      }(ff) || ot(ff) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Dt(ff, tf) {
      var If = Object.keys(ff);
      if (Object.getOwnPropertySymbols) {
        var bf = Object.getOwnPropertySymbols(ff);
        tf && (bf = bf.filter((function(tf) {
          return Object.getOwnPropertyDescriptor(ff, tf).enumerable
        }))), If.push.apply(If, bf)
      }
      return If
    }

    function zt(ff) {
      for (var tf = 1; tf < arguments.length; tf++) {
        var If = null != arguments[tf] ? arguments[tf] : {};
        tf % 2 ? Dt(Object(If), !0).forEach((function(tf) {
          ut(ff, tf, If[tf])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ff, Object.getOwnPropertyDescriptors(If)) : Dt(Object(If)).forEach((function(tf) {
          Object.defineProperty(ff, tf, Object.getOwnPropertyDescriptor(If, tf))
        }))
      }
      return ff
    }

    function ut(ff, tf, If) {
      return (tf = function(ff) {
        var tf = function(ff, tf) {
          if ("object" !== ct(ff) || null === ff) return ff;
          var If = ff[Symbol.toPrimitive];
          if (void 0 !== If) {
            var bf = If.call(ff, tf || "default");
            if ("object" !== ct(bf)) return bf;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === tf ? String : Number)(ff)
        }(ff, "string");
        return "symbol" === ct(tf) ? tf : String(tf)
      }(tf)) in ff ? Object.defineProperty(ff, tf, {
        value: If,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ff[tf] = If, ff
    }

    function Xt(ff, tf) {
      return function(ff) {
        if (Array.isArray(ff)) return ff
      }(ff) || function(ff, tf) {
        var If = null == ff ? null : "undefined" != typeof Symbol && ff[Symbol.iterator] || ff["@@iterator"];
        if (null != If) {
          var bf, ef, Lf, nf, Ef = [],
            af = !0,
            df = !1;
          try {
            if (Lf = (If = If.call(ff)).next, 0 === tf) {
              if (Object(If) !== If) return;
              af = !1
            } else
              for (; !(af = (bf = Lf.call(If)).done) && (Ef.push(bf.value), Ef.length !== tf); af = !0);
          } catch (ff) {
            df = !0, ef = ff
          } finally {
            try {
              if (!af && null != If.return && (nf = If.return(), Object(nf) !== nf)) return
            } finally {
              if (df) throw ef
            }
          }
          return Ef
        }
      }(ff, tf) || ot(ff, tf) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function ot(ff, tf) {
      if (ff) {
        if ("string" === typeof ff) return Ct(ff, tf);
        var If = Object.prototype.toString.call(ff).slice(8, -1);
        return "Object" === If && ff.constructor && (If = ff.constructor.name), "Map" === If || "Set" === If ? Array.from(ff) : "Arguments" === If || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(If) ? Ct(ff, tf) : void 0
      }
    }

    function Ct(ff, tf) {
      (null == tf || tf > ff.length) && (tf = ff.length);
      for (var If = 0, bf = new Array(tf); If < tf; If++) bf[If] = ff[If];
      return bf
    }
    var wt = function(ff, tf, If) {
        return ff + (tf - ff) * If
      },
      Ut = function(ff) {
        return ff.from !== ff.to
      },
      Jt = function ff(tf, If, bf) {
        var ef = pf((function(ff, If) {
          if (Ut(If)) {
            var bf = Xt(tf(If.from, If.to, If.uo), 2),
              ef = bf[0],
              Lf = bf[1];
            return zt(zt({}, If), {}, {
              from: ef,
              uo: Lf
            })
          }
          return If
        }), If);
        return bf < 1 ? pf((function(ff, tf) {
          return Ut(tf) ? zt(zt({}, tf), {}, {
            uo: wt(tf.uo, ef[ff].uo, bf),
            from: wt(tf.from, ef[ff].from, bf)
          }) : tf
        }), If) : ff(tf, ef, bf - 1)
      };
    const rt = function(ff, tf, If, bf, ef) {
      var Lf, nf, Ef, af, df = (Lf = ff, nf = tf, [Object.keys(Lf), Object.keys(nf)].reduce((function(ff, tf) {
          return ff.filter((function(ff) {
            return tf.includes(ff)
          }))
        }))),
        sf = df.reduce((function(If, bf) {
          return zt(zt({}, If), {}, ut({}, bf, [ff[bf], tf[bf]]))
        }), {}),
        Df = df.reduce((function(If, bf) {
          return zt(zt({}, If), {}, ut({}, bf, {
            from: ff[bf],
            uo: 0,
            to: tf[bf]
          }))
        }), {}),
        zf = -1,
        uf = function() {
          return null
        };
      return uf = If.isStepper ? function(bf) {
          Ef || (Ef = bf);
          var Lf = (bf - Ef) / If.dt;
          Df = Jt(If, Df, Lf), ef(zt(zt(zt({}, ff), tf), pf((function(ff, tf) {
            return tf.from
          }), Df))), Ef = bf, Object.values(Df).filter(Ut).length && (zf = requestAnimationFrame(uf))
        } : function(Lf) {
          af || (af = Lf);
          var nf = (Lf - af) / bf,
            Ef = pf((function(ff, tf) {
              return wt.apply(void 0, st(tf).concat([If(nf)]))
            }), sf);
          if (ef(zt(zt(zt({}, ff), tf), Ef)), nf < 1) zf = requestAnimationFrame(uf);
          else {
            var df = pf((function(ff, tf) {
              return wt.apply(void 0, st(tf).concat([If(1)]))
            }), sf);
            ef(zt(zt(zt({}, ff), tf), df))
          }
        },
        function() {
          return requestAnimationFrame(uf),
            function() {
              cancelAnimationFrame(zf)
            }
        }
    };

    function Tt(ff) {
      return Tt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ff) {
        return typeof ff
      } : function(ff) {
        return ff && "function" == typeof Symbol && ff.constructor === Symbol && ff !== Symbol.prototype ? "symbol" : typeof ff
      }, Tt(ff)
    }
    var Ot = ["children", "xs", "duration", "attributeName", "easing", "isActive", "steps", "from", "to", "canBegin", "onAnimationEnd", "shouldReAnimate", "onAnimationReStart"];

    function kt(ff, tf) {
      if (null == ff) return {};
      var If, bf, ef = function(ff, tf) {
        if (null == ff) return {};
        var If, bf, ef = {},
          Lf = Object.keys(ff);
        for (bf = 0; bf < Lf.length; bf++) If = Lf[bf], tf.indexOf(If) >= 0 || (ef[If] = ff[If]);
        return ef
      }(ff, tf);
      if (Object.getOwnPropertySymbols) {
        var Lf = Object.getOwnPropertySymbols(ff);
        for (bf = 0; bf < Lf.length; bf++) If = Lf[bf], tf.indexOf(If) >= 0 || Object.prototype.propertyIsEnumerable.call(ff, If) && (ef[If] = ff[If])
      }
      return ef
    }

    function Kt(ff) {
      return function(ff) {
        if (Array.isArray(ff)) return lt(ff)
      }(ff) || function(ff) {
        if ("undefined" !== typeof Symbol && null != ff[Symbol.iterator] || null != ff["@@iterator"]) return Array.from(ff)
      }(ff) || function(ff, tf) {
        if (!ff) return;
        if ("string" === typeof ff) return lt(ff, tf);
        var If = Object.prototype.toString.call(ff).slice(8, -1);
        "Object" === If && ff.constructor && (If = ff.constructor.name);
        if ("Map" === If || "Set" === If) return Array.from(ff);
        if ("Arguments" === If || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(If)) return lt(ff, tf)
      }(ff) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function lt(ff, tf) {
      (null == tf || tf > ff.length) && (tf = ff.length);
      for (var If = 0, bf = new Array(tf); If < tf; If++) bf[If] = ff[If];
      return bf
    }

    function Bt(ff, tf) {
      var If = Object.keys(ff);
      if (Object.getOwnPropertySymbols) {
        var bf = Object.getOwnPropertySymbols(ff);
        tf && (bf = bf.filter((function(tf) {
          return Object.getOwnPropertyDescriptor(ff, tf).enumerable
        }))), If.push.apply(If, bf)
      }
      return If
    }

    function Qt(ff) {
      for (var tf = 1; tf < arguments.length; tf++) {
        var If = null != arguments[tf] ? arguments[tf] : {};
        tf % 2 ? Bt(Object(If), !0).forEach((function(tf) {
          Yt(ff, tf, If[tf])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ff, Object.getOwnPropertyDescriptors(If)) : Bt(Object(If)).forEach((function(tf) {
          Object.defineProperty(ff, tf, Object.getOwnPropertyDescriptor(If, tf))
        }))
      }
      return ff
    }

    function Yt(ff, tf, If) {
      return (tf = St(tf)) in ff ? Object.defineProperty(ff, tf, {
        value: If,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ff[tf] = If, ff
    }

    function At(ff, tf) {
      for (var If = 0; If < tf.length; If++) {
        var bf = tf[If];
        bf.enumerable = bf.enumerable || !1, bf.configurable = !0, "value" in bf && (bf.writable = !0), Object.defineProperty(ff, St(bf.key), bf)
      }
    }

    function St(ff) {
      var tf = function(ff, tf) {
        if ("object" !== Tt(ff) || null === ff) return ff;
        var If = ff[Symbol.toPrimitive];
        if (void 0 !== If) {
          var bf = If.call(ff, tf || "default");
          if ("object" !== Tt(bf)) return bf;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === tf ? String : Number)(ff)
      }(ff, "string");
      return "symbol" === Tt(tf) ? tf : String(tf)
    }

    function Vt(ff, tf) {
      return Vt = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ff, tf) {
        return ff.__proto__ = tf, ff
      }, Vt(ff, tf)
    }

    function jt(ff) {
      var tf = function() {
        if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" === typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
        } catch (ff) {
          return !1
        }
      }();
      return function() {
        var If, bf = yt(ff);
        if (tf) {
          var ef = yt(this).constructor;
          If = Reflect.construct(bf, arguments, ef)
        } else If = bf.apply(this, arguments);
        return Rt(this, If)
      }
    }

    function Rt(ff, tf) {
      if (tf && ("object" === Tt(tf) || "function" === typeof tf)) return tf;
      if (void 0 !== tf) throw new TypeError("Derived constructors may only return object or undefined");
      return Pt(ff)
    }

    function Pt(ff) {
      if (void 0 === ff) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return ff
    }

    function yt(ff) {
      return yt = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ff) {
        return ff.__proto__ || Object.getPrototypeOf(ff)
      }, yt(ff)
    }
    var mt = function(ff) {
      ! function(ff, tf) {
        if ("function" !== typeof tf && null !== tf) throw new TypeError("Super expression must either be null or a function");
        ff.prototype = Object.create(tf && tf.prototype, {
          constructor: {
            value: ff,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ff, "prototype", {
          writable: !1
        }), tf && Vt(ff, tf)
      }(nf, ff);
      var tf, If, ef, Lf = jt(nf);

      function nf(ff, tf) {
        var If;
        ! function(ff, tf) {
          if (!(ff instanceof tf)) throw new TypeError("Cannot call a class as a function")
        }(this, nf);
        var bf = (If = Lf.call(this, ff, tf)).props,
          ef = bf.isActive,
          Ef = bf.attributeName,
          af = bf.from,
          df = bf.to,
          sf = bf.steps,
          Df = bf.children,
          zf = bf.duration;
        if (If.handleStyleChange = If.handleStyleChange.bind(Pt(If)), If.changeStyle = If.changeStyle.bind(Pt(If)), !ef || zf <= 0) return If.state = {
          style: {}
        }, "function" === typeof Df && (If.state = {
          style: df
        }), Rt(If);
        if (sf && sf.length) If.state = {
          style: sf[0].style
        };
        else if (af) {
          if ("function" === typeof Df) return If.state = {
            style: af
          }, Rt(If);
          If.state = {
            style: Ef ? Yt({}, Ef, af) : af
          }
        } else If.state = {
          style: {}
        };
        return If
      }
      return tf = nf, (If = [{
        key: "componentDidMount",
        value: function() {
          var ff = this.props,
            tf = ff.isActive,
            If = ff.canBegin;
          this.mounted = !0, tf && If && this.runAnimation(this.props)
        }
      }, {
        key: "componentDidUpdate",
        value: function(ff) {
          var tf = this.props,
            If = tf.isActive,
            bf = tf.canBegin,
            ef = tf.attributeName,
            Lf = tf.shouldReAnimate,
            nf = tf.to,
            Ef = tf.from,
            af = this.state.style;
          if (bf)
            if (If) {
              if (!(yf(ff.to, nf) && ff.canBegin && ff.isActive)) {
                var df = !ff.canBegin || !ff.isActive;
                this.manager && this.manager.stop(), this.stopJSAnimation && this.stopJSAnimation();
                var sf = df || Lf ? Ef : ff.to;
                if (this.state && af) {
                  var Df = {
                    style: ef ? Yt({}, ef, sf) : sf
                  };
                  (ef && af[ef] !== sf || !ef && af !== sf) && this.setState(Df)
                }
                this.runAnimation(Qt(Qt({}, this.props), {}, {
                  from: sf,
                  xs: 0
                }))
              }
            } else {
              var zf = {
                style: ef ? Yt({}, ef, nf) : nf
              };
              this.state && af && (ef && af[ef] !== nf || !ef && af !== nf) && this.setState(zf)
            }
        }
      }, {
        key: "componentWillUnmount",
        value: function() {
          this.mounted = !1;
          var ff = this.props.onAnimationEnd;
          this.unSubscribe && this.unSubscribe(), this.manager && (this.manager.stop(), this.manager = null), this.stopJSAnimation && this.stopJSAnimation(), ff && ff()
        }
      }, {
        key: "handleStyleChange",
        value: function(ff) {
          this.changeStyle(ff)
        }
      }, {
        key: "changeStyle",
        value: function(ff) {
          this.mounted && this.setState({
            style: ff
          })
        }
      }, {
        key: "runJSAnimation",
        value: function(ff) {
          var tf = this,
            If = ff.from,
            bf = ff.to,
            ef = ff.duration,
            Lf = ff.easing,
            nf = ff.xs,
            Ef = ff.onAnimationEnd,
            af = ff.onAnimationStart,
            df = rt(If, bf, dt(Lf), ef, this.changeStyle);
          this.manager.start([af, nf, function() {
            tf.stopJSAnimation = df()
          }, ef, Ef])
        }
      }, {
        key: "runStepAnimation",
        value: function(ff) {
          var tf = this,
            If = ff.steps,
            bf = ff.xs,
            ef = ff.onAnimationStart,
            Lf = If[0],
            nf = Lf.style,
            Ef = Lf.duration,
            af = void 0 === Ef ? 0 : Ef;
          return this.manager.start([ef].concat(Kt(If.reduce((function(ff, bf, ef) {
            if (0 === ef) return ff;
            var Lf = bf.duration,
              nf = bf.easing,
              Ef = void 0 === nf ? "ease" : nf,
              af = bf.style,
              df = bf.properties,
              sf = bf.onAnimationEnd,
              Df = ef > 0 ? If[ef - 1] : bf,
              zf = df || Object.keys(af);
            if ("function" === typeof Ef || "spring" === Ef) return [].concat(Kt(ff), [tf.runJSAnimation.bind(tf, {
              from: Df.style,
              to: af,
              duration: Lf,
              easing: Ef
            }), Lf]);
            var uf = Ff(zf, Lf, Ef),
              Xf = Qt(Qt(Qt({}, Df.style), af), {}, {
                transition: uf
              });
            return [].concat(Kt(ff), [Xf, Lf, sf]).filter(gf)
          }), [nf, Math.max(af, bf)])), [ff.onAnimationEnd]))
        }
      }, {
        key: "runAnimation",
        value: function(ff) {
          this.manager || (this.manager = Zf());
          var tf = ff.xs,
            If = ff.duration,
            bf = ff.attributeName,
            ef = ff.to,
            Lf = ff.easing,
            nf = ff.onAnimationStart,
            Ef = ff.onAnimationEnd,
            af = ff.steps,
            df = ff.children,
            sf = this.manager;
          if (this.unSubscribe = sf.subscribe(this.handleStyleChange), "function" !== typeof Lf && "function" !== typeof df && "spring" !== Lf)
            if (af.length > 1) this.runStepAnimation(ff);
            else {
              var Df = bf ? Yt({}, bf, ef) : ef,
                zf = Ff(Object.keys(Df), If, Lf);
              sf.start([nf, tf, Qt(Qt({}, Df), {}, {
                transition: zf
              }), If, Ef])
            }
          else this.runJSAnimation(ff)
        }
      }, {
        key: "render",
        value: function() {
          var ff = this.props,
            tf = ff.children,
            If = (ff.xs, ff.duration),
            ef = (ff.attributeName, ff.easing, ff.isActive),
            Lf = (ff.steps, ff.from, ff.to, ff.canBegin, ff.onAnimationEnd, ff.shouldReAnimate, ff.onAnimationReStart, kt(ff, Ot)),
            nf = bf.Children.count(tf),
            Ef = this.state.style;
          if ("function" === typeof tf) return tf(Ef);
          if (!ef || 0 === nf || If <= 0) return tf;
          var af = function(ff) {
            var tf = ff.props,
              If = tf.style,
              ef = void 0 === If ? {} : If,
              nf = tf.className;
            return (0, bf.cloneElement)(ff, Qt(Qt({}, Lf), {}, {
              style: Qt(Qt({}, ef), Ef),
              className: nf
            }))
          };
          return 1 === nf ? af(bf.Children.only(tf)) : bf.createElement("div", null, bf.Children.map(tf, (function(ff) {
            return af(ff)
          })))
        }
      }]) && At(tf.prototype, If), ef && At(tf, ef), Object.defineProperty(tf, "prototype", {
        writable: !1
      }), nf
    }(bf.PureComponent);
    mt.displayName = "Animate", mt.defaultProps = {
      xs: 0,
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
    }, mt.propTypes = {
      from: Lf().oneOfType([Lf().object, Lf().string]),
      to: Lf().oneOfType([Lf().object, Lf().string]),
      attributeName: Lf().string,
      duration: Lf().number,
      xs: Lf().number,
      easing: Lf().oneOfType([Lf().string, Lf().func]),
      steps: Lf().arrayOf(Lf().shape({
        duration: Lf().number.isRequired,
        style: Lf().object.isRequired,
        easing: Lf().oneOfType([Lf().oneOf(["ease", "ease-in", "ease-out", "ease-in-out", "linear"]), Lf().func]),
        properties: Lf().arrayOf("string"),
        onAnimationEnd: Lf().func
      })),
      children: Lf().oneOfType([Lf().node, Lf().func]),
      isActive: Lf().bool,
      canBegin: Lf().bool,
      onAnimationEnd: Lf().func,
      shouldReAnimate: Lf().bool,
      onAnimationStart: Lf().func,
      onAnimationReStart: Lf().func
    };
    const ht = mt
  },
  8495: (ff, tf, If) => {
    If.d(tf, {
      c: () => Nf
    });
    var bf, ef = If(77),
      Lf = If(7222),
      nf = If(8264),
      Ef = If(7419),
      af = If.n(Ef),
      df = If(8296),
      sf = If.n(df),
      Df = If(7564),
      zf = If.n(Df),
      uf = If(7332),
      Xf = If.n(uf),
      of = If(8341),
      Cf = If.n(of),
      wf = If(8489),
      Uf = If(8252),
      Jf = If(8118),
      rf = If(8415),
      Tf = If(8130),
      Of = If(7313),
      kf = If(8278),
      Kf = If(7579),
      lf = ["layout", "type", "stroke", "connectNulls", "isRange", "ref"],
      Bf = ["key"];

    function Qf(ff) {
      return Qf = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ff) {
        return typeof ff
      } : function(ff) {
        return ff && "function" == typeof Symbol && ff.constructor === Symbol && ff !== Symbol.prototype ? "symbol" : typeof ff
      }, Qf(ff)
    }

    function Yf(ff, tf) {
      if (null == ff) return {};
      var If, bf, ef = function(ff, tf) {
        if (null == ff) return {};
        var If = {};
        for (var bf in ff)
          if (Object.prototype.hasOwnProperty.call(ff, bf)) {
            if (tf.indexOf(bf) >= 0) continue;
            If[bf] = ff[bf]
          } return If
      }(ff, tf);
      if (Object.getOwnPropertySymbols) {
        var Lf = Object.getOwnPropertySymbols(ff);
        for (bf = 0; bf < Lf.length; bf++) If = Lf[bf], tf.indexOf(If) >= 0 || Object.prototype.propertyIsEnumerable.call(ff, If) && (ef[If] = ff[If])
      }
      return ef
    }

    function Af() {
      return Af = Object.assign ? Object.assign.bind() : function(ff) {
        for (var tf = 1; tf < arguments.length; tf++) {
          var If = arguments[tf];
          for (var bf in If) Object.prototype.hasOwnProperty.call(If, bf) && (ff[bf] = If[bf])
        }
        return ff
      }, Af.apply(this, arguments)
    }

    function Sf(ff, tf) {
      var If = Object.keys(ff);
      if (Object.getOwnPropertySymbols) {
        var bf = Object.getOwnPropertySymbols(ff);
        tf && (bf = bf.filter((function(tf) {
          return Object.getOwnPropertyDescriptor(ff, tf).enumerable
        }))), If.push.apply(If, bf)
      }
      return If
    }

    function Vf(ff) {
      for (var tf = 1; tf < arguments.length; tf++) {
        var If = null != arguments[tf] ? arguments[tf] : {};
        tf % 2 ? Sf(Object(If), !0).forEach((function(tf) {
          hf(ff, tf, If[tf])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ff, Object.getOwnPropertyDescriptors(If)) : Sf(Object(If)).forEach((function(tf) {
          Object.defineProperty(ff, tf, Object.getOwnPropertyDescriptor(If, tf))
        }))
      }
      return ff
    }

    function jf(ff, tf) {
      for (var If = 0; If < tf.length; If++) {
        var bf = tf[If];
        bf.enumerable = bf.enumerable || !1, bf.configurable = !0, "value" in bf && (bf.writable = !0), Object.defineProperty(ff, vf(bf.key), bf)
      }
    }

    function Rf(ff, tf, If) {
      return tf = yf(tf),
        function(ff, tf) {
          if (tf && ("object" === Qf(tf) || "function" === typeof tf)) return tf;
          if (void 0 !== tf) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ff) {
            if (void 0 === ff) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ff
          }(ff)
        }(ff, Pf() ? Reflect.construct(tf, If || [], yf(ff).constructor) : tf.apply(ff, If))
    }

    function Pf() {
      try {
        var ff = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ff) {}
      return (Pf = function() {
        return !!ff
      })()
    }

    function yf(ff) {
      return yf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ff) {
        return ff.__proto__ || Object.getPrototypeOf(ff)
      }, yf(ff)
    }

    function mf(ff, tf) {
      return mf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ff, tf) {
        return ff.__proto__ = tf, ff
      }, mf(ff, tf)
    }

    function hf(ff, tf, If) {
      return (tf = vf(tf)) in ff ? Object.defineProperty(ff, tf, {
        value: If,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ff[tf] = If, ff
    }

    function vf(ff) {
      var tf = function(ff, tf) {
        if ("object" != Qf(ff) || !ff) return ff;
        var If = ff[Symbol.toPrimitive];
        if (void 0 !== If) {
          var bf = If.call(ff, tf || "default");
          if ("object" != Qf(bf)) return bf;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === tf ? String : Number)(ff)
      }(ff, "string");
      return "symbol" == Qf(tf) ? tf : tf + ""
    }
    var Nf = function(ff) {
      function tf() {
        var ff;
        ! function(ff, tf) {
          if (!(ff instanceof tf)) throw new TypeError("Cannot call a class as a function")
        }(this, tf);
        for (var If = arguments.length, bf = new Array(If), ef = 0; ef < If; ef++) bf[ef] = arguments[ef];
        return hf(ff = Rf(this, tf, [].concat(bf)), "state", {
          isAnimationFinished: !0
        }), hf(ff, "id", (0, Of.E)("recharts-area-")), hf(ff, "handleAnimationEnd", (function() {
          var tf = ff.props.onAnimationEnd;
          ff.setState({
            isAnimationFinished: !0
          }), af()(tf) && tf()
        })), hf(ff, "handleAnimationStart", (function() {
          var tf = ff.props.onAnimationStart;
          ff.setState({
            isAnimationFinished: !1
          }), af()(tf) && tf()
        })), ff
      }
      return function(ff, tf) {
        if ("function" !== typeof tf && null !== tf) throw new TypeError("Super expression must either be null or a function");
        ff.prototype = Object.create(tf && tf.prototype, {
          constructor: {
            value: ff,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ff, "prototype", {
          writable: !1
        }), tf && mf(ff, tf)
      }(tf, ff), If = tf, bf = [{
        key: "renderDots",
        value: function(ff, If, bf) {
          var Lf = this.props.isAnimationActive,
            nf = this.state.isAnimationFinished;
          if (Lf && !nf) return null;
          var Ef = this.props,
            af = Ef.dot,
            df = Ef.points,
            sf = Ef.dataKey,
            Df = (0, Kf.e)(this.props, !1),
            zf = (0, Kf.e)(af, !0),
            uf = df.map((function(ff, If) {
              var bf = Vf(Vf(Vf({
                key: "dot-".concat(If),
                r: 3
              }, Df), zf), {}, {
                index: If,
                cx: ff.x,
                cy: ff.y,
                dataKey: sf,
                value: ff.value,
                payload: ff.payload,
                points: df
              });
              return tf.renderDotItem(af, bf)
            })),
            Xf = {
              clipPath: ff ? "url(#clipPath-".concat(If ? "" : "dots-").concat(bf, ")") : null
            };
          return ef.createElement(Jf.e, Af({
            className: "recharts-area-dots"
          }, Xf), uf)
        }
      }, {
        key: "renderHorizontalRect",
        value: function(ff) {
          var tf = this.props,
            If = tf.baseLine,
            bf = tf.points,
            Lf = tf.strokeWidth,
            nf = bf[0].x,
            Ef = bf[bf.length - 1].x,
            af = ff * Math.abs(nf - Ef),
            df = sf()(bf.map((function(ff) {
              return ff.y || 0
            })));
          return (0, Of.B)(If) && "number" === typeof If ? df = Math.max(If, df) : If && Array.isArray(If) && If.length && (df = Math.max(sf()(If.map((function(ff) {
            return ff.y || 0
          }))), df)), (0, Of.B)(df) ? ef.createElement("rect", {
            x: nf < Ef ? nf : nf - af,
            y: 0,
            width: af,
            height: Math.floor(df + (Lf ? parseInt("".concat(Lf), 10) : 1))
          }) : null
        }
      }, {
        key: "renderVerticalRect",
        value: function(ff) {
          var tf = this.props,
            If = tf.baseLine,
            bf = tf.points,
            Lf = tf.strokeWidth,
            nf = bf[0].y,
            Ef = bf[bf.length - 1].y,
            af = ff * Math.abs(nf - Ef),
            df = sf()(bf.map((function(ff) {
              return ff.x || 0
            })));
          return (0, Of.B)(If) && "number" === typeof If ? df = Math.max(If, df) : If && Array.isArray(If) && If.length && (df = Math.max(sf()(If.map((function(ff) {
            return ff.x || 0
          }))), df)), (0, Of.B)(df) ? ef.createElement("rect", {
            x: 0,
            y: nf < Ef ? nf : nf - af,
            width: df + (Lf ? parseInt("".concat(Lf), 10) : 1),
            height: Math.floor(af)
          }) : null
        }
      }, {
        key: "renderClipRect",
        value: function(ff) {
          return "vertical" === this.props.layout ? this.renderVerticalRect(ff) : this.renderHorizontalRect(ff)
        }
      }, {
        key: "renderAreaStatically",
        value: function(ff, tf, If, bf) {
          var Lf = this.props,
            nf = Lf.layout,
            Ef = Lf.type,
            af = Lf.stroke,
            df = Lf.connectNulls,
            sf = Lf.isRange,
            Df = (Lf.ref, Yf(Lf, lf));
          return ef.createElement(Jf.e, {
            clipPath: If ? "url(#clipPath-".concat(bf, ")") : null
          }, ef.createElement(wf.c, Af({}, (0, Kf.e)(Df, !0), {
            points: ff,
            connectNulls: df,
            type: Ef,
            baseLine: tf,
            layout: nf,
            stroke: "none",
            className: "recharts-area-area"
          })), "none" !== af && ef.createElement(wf.c, Af({}, (0, Kf.e)(this.props, !1), {
            className: "recharts-area-curve",
            layout: nf,
            type: Ef,
            connectNulls: df,
            fill: "none",
            points: ff
          })), "none" !== af && sf && ef.createElement(wf.c, Af({}, (0, Kf.e)(this.props, !1), {
            className: "recharts-area-curve",
            layout: nf,
            type: Ef,
            connectNulls: df,
            fill: "none",
            points: tf
          })))
        }
      }, {
        key: "renderAreaWithAnimation",
        value: function(ff, tf) {
          var If = this,
            bf = this.props,
            Lf = bf.points,
            Ef = bf.baseLine,
            af = bf.isAnimationActive,
            df = bf.animationBegin,
            sf = bf.animationDuration,
            Df = bf.animationEasing,
            uf = bf.animationId,
            of = this.state,
            Cf = of.prevPoints,
            wf = of.prevBaseLine;
          return ef.createElement(nf.d, {
            xs: df,
            duration: sf,
            isActive: af,
            easing: Df,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "area-".concat(uf),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(bf) {
            var nf = bf.t;
            if (Cf) {
              var af, df = Cf.length / Lf.length,
                sf = Lf.map((function(ff, tf) {
                  var If = Math.floor(tf * df);
                  if (Cf[If]) {
                    var bf = Cf[If],
                      ef = (0, Of.s)(bf.x, ff.x),
                      Lf = (0, Of.s)(bf.y, ff.y);
                    return Vf(Vf({}, ff), {}, {
                      x: ef(nf),
                      y: Lf(nf)
                    })
                  }
                  return ff
                }));
              return af = (0, Of.B)(Ef) && "number" === typeof Ef ? (0, Of.s)(wf, Ef)(nf) : zf()(Ef) || Xf()(Ef) ? (0, Of.s)(wf, 0)(nf) : Ef.map((function(ff, tf) {
                var If = Math.floor(tf * df);
                if (wf[If]) {
                  var bf = wf[If],
                    ef = (0, Of.s)(bf.x, ff.x),
                    Lf = (0, Of.s)(bf.y, ff.y);
                  return Vf(Vf({}, ff), {}, {
                    x: ef(nf),
                    y: Lf(nf)
                  })
                }
                return ff
              })), If.renderAreaStatically(sf, af, ff, tf)
            }
            return ef.createElement(Jf.e, null, ef.createElement("defs", null, ef.createElement("clipPath", {
              id: "animationClipPath-".concat(tf)
            }, If.renderClipRect(nf))), ef.createElement(Jf.e, {
              clipPath: "url(#animationClipPath-".concat(tf, ")")
            }, If.renderAreaStatically(Lf, Ef, ff, tf)))
          }))
        }
      }, {
        key: "renderArea",
        value: function(ff, tf) {
          var If = this.props,
            bf = If.points,
            ef = If.baseLine,
            Lf = If.isAnimationActive,
            nf = this.state,
            Ef = nf.prevPoints,
            af = nf.prevBaseLine,
            df = nf.totalLength;
          return Lf && bf && bf.length && (!Ef && df > 0 || !Cf()(Ef, bf) || !Cf()(af, ef)) ? this.renderAreaWithAnimation(ff, tf) : this.renderAreaStatically(bf, ef, ff, tf)
        }
      }, {
        key: "render",
        value: function() {
          var ff, tf = this.props,
            If = tf.hide,
            bf = tf.dot,
            nf = tf.points,
            Ef = tf.className,
            af = tf.top,
            df = tf.left,
            sf = tf.xAxis,
            Df = tf.yAxis,
            uf = tf.width,
            Xf = tf.height,
            of = tf.isAnimationActive,
            Cf = tf.id;
          if (If || !nf || !nf.length) return null;
          var wf = this.state.isAnimationFinished,
            Uf = 1 === nf.length,
            Tf = (0, Lf.b)("recharts-area", Ef),
            Of = sf && sf.allowDataOverflow,
            kf = Df && Df.allowDataOverflow,
            lf = Of || kf,
            Bf = zf()(Cf) ? this.id : Cf,
            Qf = null !== (ff = (0, Kf.e)(bf, !1)) && void 0 !== ff ? ff : {
              r: 3,
              strokeWidth: 2
            },
            Yf = Qf.r,
            Af = void 0 === Yf ? 3 : Yf,
            Sf = Qf.strokeWidth,
            Vf = void 0 === Sf ? 2 : Sf,
            jf = ((0, Kf.r)(bf) ? bf : {}).clipDot,
            Rf = void 0 === jf || jf,
            Pf = 2 * Af + Vf;
          return ef.createElement(Jf.e, {
            className: Tf
          }, Of || kf ? ef.createElement("defs", null, ef.createElement("clipPath", {
            id: "clipPath-".concat(Bf)
          }, ef.createElement("rect", {
            x: Of ? df : df - uf / 2,
            y: kf ? af : af - Xf / 2,
            width: Of ? uf : 2 * uf,
            height: kf ? Xf : 2 * Xf
          })), !Rf && ef.createElement("clipPath", {
            id: "clipPath-dots-".concat(Bf)
          }, ef.createElement("rect", {
            x: df - Pf / 2,
            y: af - Pf / 2,
            width: uf + Pf,
            height: Xf + Pf
          }))) : null, Uf ? null : this.renderArea(lf, Bf), (bf || Uf) && this.renderDots(lf, Rf, Bf), (!of || wf) && rf.e.renderCallByParent(this.props, nf))
        }
      }], Ef = [{
        key: "getDerivedStateFromProps",
        value: function(ff, tf) {
          return ff.animationId !== tf.prevAnimationId ? {
            prevAnimationId: ff.animationId,
            curPoints: ff.points,
            curBaseLine: ff.baseLine,
            prevPoints: tf.curPoints,
            prevBaseLine: tf.curBaseLine
          } : ff.points !== tf.curPoints || ff.baseLine !== tf.curBaseLine ? {
            curPoints: ff.points,
            curBaseLine: ff.baseLine
          } : null
        }
      }], bf && jf(If.prototype, bf), Ef && jf(If, Ef), Object.defineProperty(If, "prototype", {
        writable: !1
      }), If;
      var If, bf, Ef
    }(ef.PureComponent);
    bf = Nf, hf(Nf, "displayName", "Area"), hf(Nf, "defaultProps", {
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
      isAnimationActive: !Tf.e.isSsr,
      animationBegin: 0,
      animationDuration: 1500,
      animationEasing: "ease"
    }), hf(Nf, "getBaseValue", (function(ff, tf, If, bf) {
      var ef = ff.layout,
        Lf = ff.baseValue,
        nf = tf.props.baseValue,
        Ef = null !== nf && void 0 !== nf ? nf : Lf;
      if ((0, Of.B)(Ef) && "number" === typeof Ef) return Ef;
      var af = "horizontal" === ef ? bf : If,
        df = af.scale.domain();
      if ("number" === af.type) {
        var sf = Math.max(df[0], df[1]),
          Df = Math.min(df[0], df[1]);
        return "dataMin" === Ef ? Df : "dataMax" === Ef || sf < 0 ? sf : Math.max(Math.min(df[0], df[1]), 0)
      }
      return "dataMin" === Ef ? df[0] : "dataMax" === Ef ? df[1] : df[0]
    })), hf(Nf, "getComposedData", (function(ff) {
      var tf, If = ff.props,
        ef = ff.item,
        Lf = ff.xAxis,
        nf = ff.yAxis,
        Ef = ff.xAxisTicks,
        af = ff.yAxisTicks,
        df = ff.bandSize,
        sf = ff.dataKey,
        Df = ff.stackedData,
        zf = ff.dataStartIndex,
        uf = ff.displayedData,
        Xf = ff.offset,
        of = If.layout,
        Cf = Df && Df.length,
        wf = bf.getBaseValue(If, ef, Lf, nf),
        Uf = "horizontal" === of,
        Jf = !1,
        rf = uf.map((function(ff, tf) {
          var If;
          Cf ? If = Df[zf + tf] : (If = (0, kf.ob)(ff, sf), Array.isArray(If) ? Jf = !0 : If = [wf, If]);
          var bf = null == If[1] || Cf && null == (0, kf.ob)(ff, sf);
          return Uf ? {
            x: (0, kf.F)({
              axis: Lf,
              ticks: Ef,
              bandSize: df,
              entry: ff,
              index: tf
            }),
            y: bf ? null : nf.scale(If[1]),
            value: If,
            payload: ff
          } : {
            x: bf ? null : Lf.scale(If[1]),
            y: (0, kf.F)({
              axis: nf,
              ticks: af,
              bandSize: df,
              entry: ff,
              index: tf
            }),
            value: If,
            payload: ff
          }
        }));
      return tf = Cf || Jf ? rf.map((function(ff) {
        var tf = Array.isArray(ff.value) ? ff.value[0] : null;
        return Uf ? {
          x: ff.x,
          y: null != tf && null != ff.y ? nf.scale(tf) : null
        } : {
          x: null != tf ? Lf.scale(tf) : null,
          y: ff.y
        }
      })) : Uf ? nf.scale(wf) : Lf.scale(wf), Vf({
        points: rf,
        baseLine: tf,
        layout: of,
        isRange: Jf
      }, Xf)
    })), hf(Nf, "renderDotItem", (function(ff, tf) {
      var If;
      if (ef.isValidElement(ff)) If = ef.cloneElement(ff, tf);
      else if (af()(ff)) If = ff(tf);
      else {
        var bf = (0, Lf.b)("recharts-area-dot", "boolean" !== typeof ff ? ff.className : ""),
          nf = tf.key,
          Ef = Yf(tf, Bf);
        If = ef.createElement(Uf.c, Af({}, Ef, {
          key: nf,
          className: bf
        }))
      }
      return If
    }))
  },
  8406: (ff, tf, If) => {
    If.d(tf, {
      b: () => Wf
    });
    var bf = If(77),
      ef = If(7222),
      Lf = If(8264),
      nf = If(8341),
      Ef = If.n(nf),
      af = If(7564),
      df = If.n(af),
      sf = If(8118),
      Df = If(8350),
      zf = If(8413),
      uf = If(8415),
      Xf = If(7313),
      of = If(7579),
      Cf = If(8130),
      wf = If(8278),
      Uf = If(7603),
      Jf = If(8111),
      rf = If(8429),
      Tf = ["x", "y"];

    function Of(ff) {
      return Of = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ff) {
        return typeof ff
      } : function(ff) {
        return ff && "function" == typeof Symbol && ff.constructor === Symbol && ff !== Symbol.prototype ? "symbol" : typeof ff
      }, Of(ff)
    }

    function kf() {
      return kf = Object.assign ? Object.assign.bind() : function(ff) {
        for (var tf = 1; tf < arguments.length; tf++) {
          var If = arguments[tf];
          for (var bf in If) Object.prototype.hasOwnProperty.call(If, bf) && (ff[bf] = If[bf])
        }
        return ff
      }, kf.apply(this, arguments)
    }

    function Kf(ff, tf) {
      var If = Object.keys(ff);
      if (Object.getOwnPropertySymbols) {
        var bf = Object.getOwnPropertySymbols(ff);
        tf && (bf = bf.filter((function(tf) {
          return Object.getOwnPropertyDescriptor(ff, tf).enumerable
        }))), If.push.apply(If, bf)
      }
      return If
    }

    function lf(ff) {
      for (var tf = 1; tf < arguments.length; tf++) {
        var If = null != arguments[tf] ? arguments[tf] : {};
        tf % 2 ? Kf(Object(If), !0).forEach((function(tf) {
          Bf(ff, tf, If[tf])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ff, Object.getOwnPropertyDescriptors(If)) : Kf(Object(If)).forEach((function(tf) {
          Object.defineProperty(ff, tf, Object.getOwnPropertyDescriptor(If, tf))
        }))
      }
      return ff
    }

    function Bf(ff, tf, If) {
      return (tf = function(ff) {
        var tf = function(ff, tf) {
          if ("object" != Of(ff) || !ff) return ff;
          var If = ff[Symbol.toPrimitive];
          if (void 0 !== If) {
            var bf = If.call(ff, tf || "default");
            if ("object" != Of(bf)) return bf;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === tf ? String : Number)(ff)
        }(ff, "string");
        return "symbol" == Of(tf) ? tf : tf + ""
      }(tf)) in ff ? Object.defineProperty(ff, tf, {
        value: If,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ff[tf] = If, ff
    }

    function Qf(ff, tf) {
      if (null == ff) return {};
      var If, bf, ef = function(ff, tf) {
        if (null == ff) return {};
        var If = {};
        for (var bf in ff)
          if (Object.prototype.hasOwnProperty.call(ff, bf)) {
            if (tf.indexOf(bf) >= 0) continue;
            If[bf] = ff[bf]
          } return If
      }(ff, tf);
      if (Object.getOwnPropertySymbols) {
        var Lf = Object.getOwnPropertySymbols(ff);
        for (bf = 0; bf < Lf.length; bf++) If = Lf[bf], tf.indexOf(If) >= 0 || Object.prototype.propertyIsEnumerable.call(ff, If) && (ef[If] = ff[If])
      }
      return ef
    }

    function Yf(ff, tf) {
      var If = ff.x,
        bf = ff.y,
        ef = Qf(ff, Tf),
        Lf = "".concat(If),
        nf = parseInt(Lf, 10),
        Ef = "".concat(bf),
        af = parseInt(Ef, 10),
        df = "".concat(tf.height || ef.height),
        sf = parseInt(df, 10),
        Df = "".concat(tf.width || ef.width),
        zf = parseInt(Df, 10);
      return lf(lf(lf(lf(lf({}, tf), ef), nf ? {
        x: nf
      } : {}), af ? {
        y: af
      } : {}), {}, {
        height: sf,
        width: zf,
        name: tf.name,
        radius: tf.radius
      })
    }

    function Af(ff) {
      return bf.createElement(rf.c, kf({
        shapeType: "rectangle",
        propTransformer: Yf,
        activeClassName: "recharts-active-bar"
      }, ff))
    }
    var Sf, Vf = ["value", "background"];

    function jf(ff) {
      return jf = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ff) {
        return typeof ff
      } : function(ff) {
        return ff && "function" == typeof Symbol && ff.constructor === Symbol && ff !== Symbol.prototype ? "symbol" : typeof ff
      }, jf(ff)
    }

    function Rf(ff, tf) {
      if (null == ff) return {};
      var If, bf, ef = function(ff, tf) {
        if (null == ff) return {};
        var If = {};
        for (var bf in ff)
          if (Object.prototype.hasOwnProperty.call(ff, bf)) {
            if (tf.indexOf(bf) >= 0) continue;
            If[bf] = ff[bf]
          } return If
      }(ff, tf);
      if (Object.getOwnPropertySymbols) {
        var Lf = Object.getOwnPropertySymbols(ff);
        for (bf = 0; bf < Lf.length; bf++) If = Lf[bf], tf.indexOf(If) >= 0 || Object.prototype.propertyIsEnumerable.call(ff, If) && (ef[If] = ff[If])
      }
      return ef
    }

    function Pf() {
      return Pf = Object.assign ? Object.assign.bind() : function(ff) {
        for (var tf = 1; tf < arguments.length; tf++) {
          var If = arguments[tf];
          for (var bf in If) Object.prototype.hasOwnProperty.call(If, bf) && (ff[bf] = If[bf])
        }
        return ff
      }, Pf.apply(this, arguments)
    }

    function yf(ff, tf) {
      var If = Object.keys(ff);
      if (Object.getOwnPropertySymbols) {
        var bf = Object.getOwnPropertySymbols(ff);
        tf && (bf = bf.filter((function(tf) {
          return Object.getOwnPropertyDescriptor(ff, tf).enumerable
        }))), If.push.apply(If, bf)
      }
      return If
    }

    function mf(ff) {
      for (var tf = 1; tf < arguments.length; tf++) {
        var If = null != arguments[tf] ? arguments[tf] : {};
        tf % 2 ? yf(Object(If), !0).forEach((function(tf) {
          xf(ff, tf, If[tf])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ff, Object.getOwnPropertyDescriptors(If)) : yf(Object(If)).forEach((function(tf) {
          Object.defineProperty(ff, tf, Object.getOwnPropertyDescriptor(If, tf))
        }))
      }
      return ff
    }

    function hf(ff, tf) {
      for (var If = 0; If < tf.length; If++) {
        var bf = tf[If];
        bf.enumerable = bf.enumerable || !1, bf.configurable = !0, "value" in bf && (bf.writable = !0), Object.defineProperty(ff, Mf(bf.key), bf)
      }
    }

    function vf(ff, tf, If) {
      return tf = Gf(tf),
        function(ff, tf) {
          if (tf && ("object" === jf(tf) || "function" === typeof tf)) return tf;
          if (void 0 !== tf) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ff) {
            if (void 0 === ff) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ff
          }(ff)
        }(ff, Nf() ? Reflect.construct(tf, If || [], Gf(ff).constructor) : tf.apply(ff, If))
    }

    function Nf() {
      try {
        var ff = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ff) {}
      return (Nf = function() {
        return !!ff
      })()
    }

    function Gf(ff) {
      return Gf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ff) {
        return ff.__proto__ || Object.getPrototypeOf(ff)
      }, Gf(ff)
    }

    function Zf(ff, tf) {
      return Zf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ff, tf) {
        return ff.__proto__ = tf, ff
      }, Zf(ff, tf)
    }

    function xf(ff, tf, If) {
      return (tf = Mf(tf)) in ff ? Object.defineProperty(ff, tf, {
        value: If,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ff[tf] = If, ff
    }

    function Mf(ff) {
      var tf = function(ff, tf) {
        if ("object" != jf(ff) || !ff) return ff;
        var If = ff[Symbol.toPrimitive];
        if (void 0 !== If) {
          var bf = If.call(ff, tf || "default");
          if ("object" != jf(bf)) return bf;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === tf ? String : Number)(ff)
      }(ff, "string");
      return "symbol" == jf(tf) ? tf : tf + ""
    }
    var Wf = function(ff) {
      function tf() {
        var ff;
        ! function(ff, tf) {
          if (!(ff instanceof tf)) throw new TypeError("Cannot call a class as a function")
        }(this, tf);
        for (var If = arguments.length, bf = new Array(If), ef = 0; ef < If; ef++) bf[ef] = arguments[ef];
        return xf(ff = vf(this, tf, [].concat(bf)), "state", {
          isAnimationFinished: !1
        }), xf(ff, "id", (0, Xf.E)("recharts-bar-")), xf(ff, "handleAnimationEnd", (function() {
          var tf = ff.props.onAnimationEnd;
          ff.setState({
            isAnimationFinished: !0
          }), tf && tf()
        })), xf(ff, "handleAnimationStart", (function() {
          var tf = ff.props.onAnimationStart;
          ff.setState({
            isAnimationFinished: !1
          }), tf && tf()
        })), ff
      }
      return function(ff, tf) {
        if ("function" !== typeof tf && null !== tf) throw new TypeError("Super expression must either be null or a function");
        ff.prototype = Object.create(tf && tf.prototype, {
          constructor: {
            value: ff,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ff, "prototype", {
          writable: !1
        }), tf && Zf(ff, tf)
      }(tf, ff), If = tf, nf = [{
        key: "renderRectanglesStatically",
        value: function(ff) {
          var tf = this,
            If = this.props,
            ef = If.shape,
            Lf = If.dataKey,
            nf = If.activeIndex,
            Ef = If.activeBar,
            af = (0, of.e)(this.props, !1);
          return ff && ff.map((function(ff, If) {
            var df = If === nf,
              Df = df ? Ef : ef,
              zf = mf(mf(mf({}, af), ff), {}, {
                isActive: df,
                option: Df,
                index: If,
                dataKey: Lf,
                onAnimationStart: tf.handleAnimationStart,
                onAnimationEnd: tf.handleAnimationEnd
              });
            return bf.createElement(sf.e, Pf({
              className: "recharts-bar-rectangle"
            }, (0, Uf.o)(tf.props, ff, If), {
              key: "rectangle-".concat(null === ff || void 0 === ff ? void 0 : ff.x, "-").concat(null === ff || void 0 === ff ? void 0 : ff.y, "-").concat(null === ff || void 0 === ff ? void 0 : ff.value, "-").concat(If)
            }), bf.createElement(Af, zf))
          }))
        }
      }, {
        key: "renderRectanglesWithAnimation",
        value: function() {
          var ff = this,
            tf = this.props,
            If = tf.data,
            ef = tf.layout,
            nf = tf.isAnimationActive,
            Ef = tf.animationBegin,
            af = tf.animationDuration,
            df = tf.animationEasing,
            Df = tf.animationId,
            zf = this.state.prevData;
          return bf.createElement(Lf.d, {
            xs: Ef,
            duration: af,
            isActive: nf,
            easing: df,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "bar-".concat(Df),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(tf) {
            var Lf = tf.t,
              nf = If.map((function(ff, tf) {
                var If = zf && zf[tf];
                if (If) {
                  var bf = (0, Xf.s)(If.x, ff.x),
                    nf = (0, Xf.s)(If.y, ff.y),
                    Ef = (0, Xf.s)(If.width, ff.width),
                    af = (0, Xf.s)(If.height, ff.height);
                  return mf(mf({}, ff), {}, {
                    x: bf(Lf),
                    y: nf(Lf),
                    width: Ef(Lf),
                    height: af(Lf)
                  })
                }
                if ("horizontal" === ef) {
                  var df = (0, Xf.s)(0, ff.height)(Lf);
                  return mf(mf({}, ff), {}, {
                    y: ff.y + ff.height - df,
                    height: df
                  })
                }
                var sf = (0, Xf.s)(0, ff.width)(Lf);
                return mf(mf({}, ff), {}, {
                  width: sf
                })
              }));
            return bf.createElement(sf.e, null, ff.renderRectanglesStatically(nf))
          }))
        }
      }, {
        key: "renderRectangles",
        value: function() {
          var ff = this.props,
            tf = ff.data,
            If = ff.isAnimationActive,
            bf = this.state.prevData;
          return !(If && tf && tf.length) || bf && Ef()(bf, tf) ? this.renderRectanglesStatically(tf) : this.renderRectanglesWithAnimation()
        }
      }, {
        key: "renderBackground",
        value: function() {
          var ff = this,
            tf = this.props,
            If = tf.data,
            ef = tf.dataKey,
            Lf = tf.activeIndex,
            nf = (0, of.e)(this.props.background, !1);
          return If.map((function(tf, If) {
            tf.value;
            var Ef = tf.background,
              af = Rf(tf, Vf);
            if (!Ef) return null;
            var df = mf(mf(mf(mf(mf({}, af), {}, {
              fill: "#eee"
            }, Ef), nf), (0, Uf.o)(ff.props, tf, If)), {}, {
              onAnimationStart: ff.handleAnimationStart,
              onAnimationEnd: ff.handleAnimationEnd,
              dataKey: ef,
              index: If,
              className: "recharts-bar-background-rectangle"
            });
            return bf.createElement(Af, Pf({
              key: "background-bar-".concat(If),
              option: ff.props.background,
              isActive: If === Lf
            }, df))
          }))
        }
      }, {
        key: "renderErrorBar",
        value: function(ff, tf) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var If = this.props,
            ef = If.data,
            Lf = If.xAxis,
            nf = If.yAxis,
            Ef = If.layout,
            af = If.children,
            df = (0, of.f)(af, Df.d);
          if (!df) return null;
          var zf = "vertical" === Ef ? ef[0].height / 2 : ef[0].width / 2,
            uf = function(ff, tf) {
              var If = Array.isArray(ff.value) ? ff.value[1] : ff.value;
              return {
                x: ff.x,
                y: ff.y,
                value: If,
                errorVal: (0, wf.ob)(ff, tf)
              }
            },
            Xf = {
              clipPath: ff ? "url(#clipPath-".concat(tf, ")") : null
            };
          return bf.createElement(sf.e, Xf, df.map((function(ff) {
            return bf.cloneElement(ff, {
              key: "error-bar-".concat(tf, "-").concat(ff.props.dataKey),
              data: ef,
              xAxis: Lf,
              yAxis: nf,
              layout: Ef,
              offset: zf,
              dataPointFormatter: uf
            })
          })))
        }
      }, {
        key: "render",
        value: function() {
          var ff = this.props,
            tf = ff.hide,
            If = ff.data,
            Lf = ff.className,
            nf = ff.xAxis,
            Ef = ff.yAxis,
            af = ff.left,
            Df = ff.top,
            zf = ff.width,
            Xf = ff.height,
            of = ff.isAnimationActive,
            Cf = ff.background,
            wf = ff.id;
          if (tf || !If || !If.length) return null;
          var Uf = this.state.isAnimationFinished,
            Jf = (0, ef.b)("recharts-bar", Lf),
            rf = nf && nf.allowDataOverflow,
            Tf = Ef && Ef.allowDataOverflow,
            Of = rf || Tf,
            kf = df()(wf) ? this.id : wf;
          return bf.createElement(sf.e, {
            className: Jf
          }, rf || Tf ? bf.createElement("defs", null, bf.createElement("clipPath", {
            id: "clipPath-".concat(kf)
          }, bf.createElement("rect", {
            x: rf ? af : af - zf / 2,
            y: Tf ? Df : Df - Xf / 2,
            width: rf ? zf : 2 * zf,
            height: Tf ? Xf : 2 * Xf
          }))) : null, bf.createElement(sf.e, {
            className: "recharts-bar-rectangles",
            clipPath: Of ? "url(#clipPath-".concat(kf, ")") : null
          }, Cf ? this.renderBackground() : null, this.renderRectangles()), this.renderErrorBar(Of, kf), (!of || Uf) && uf.e.renderCallByParent(this.props, If))
        }
      }], af = [{
        key: "getDerivedStateFromProps",
        value: function(ff, tf) {
          return ff.animationId !== tf.prevAnimationId ? {
            prevAnimationId: ff.animationId,
            curData: ff.data,
            prevData: tf.curData
          } : ff.data !== tf.curData ? {
            curData: ff.data
          } : null
        }
      }], nf && hf(If.prototype, nf), af && hf(If, af), Object.defineProperty(If, "prototype", {
        writable: !1
      }), If;
      var If, nf, af
    }(bf.PureComponent);
    Sf = Wf, xf(Wf, "displayName", "Bar"), xf(Wf, "defaultProps", {
      xAxisId: 0,
      yAxisId: 0,
      legendType: "rect",
      minPointSize: 0,
      hide: !1,
      data: [],
      layout: "vertical",
      activeBar: !1,
      isAnimationActive: !Cf.e.isSsr,
      animationBegin: 0,
      animationDuration: 400,
      animationEasing: "ease"
    }), xf(Wf, "getComposedData", (function(ff) {
      var tf = ff.props,
        If = ff.item,
        bf = ff.barPosition,
        ef = ff.bandSize,
        Lf = ff.xAxis,
        nf = ff.yAxis,
        Ef = ff.xAxisTicks,
        af = ff.yAxisTicks,
        df = ff.stackedData,
        sf = ff.dataStartIndex,
        Df = ff.displayedData,
        uf = ff.offset,
        Cf = (0, wf.m)(bf, If);
      if (!Cf) return null;
      var Uf = tf.layout,
        rf = If.type.defaultProps,
        Tf = void 0 !== rf ? mf(mf({}, rf), If.props) : If.props,
        Of = Tf.dataKey,
        kf = Tf.children,
        Kf = Tf.minPointSize,
        lf = "horizontal" === Uf ? nf : Lf,
        Bf = df ? lf.scale.domain() : null,
        Qf = (0, wf.A)({
          numericAxis: lf
        }),
        Yf = (0, of.f)(kf, zf.c),
        Af = Df.map((function(ff, tf) {
          var bf, Df, zf, uf, of, rf;
          df ? bf = (0, wf.Hb)(df[sf + tf], Bf) : (bf = (0, wf.ob)(ff, Of), Array.isArray(bf) || (bf = [Qf, bf]));
          var Tf = function(ff) {
            var tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return function(If, bf) {
              if ("number" === typeof ff) return ff;
              var ef = (0, Xf.B)(If) || (0, Xf.w)(If);
              return ef ? ff(If, bf) : (ef || (0, Jf.b)(!1), tf)
            }
          }(Kf, Sf.defaultProps.minPointSize)(bf[1], tf);
          if ("horizontal" === Uf) {
            var kf, lf = [nf.scale(bf[0]), nf.scale(bf[1])],
              Af = lf[0],
              Vf = lf[1];
            Df = (0, wf.D)({
              axis: Lf,
              ticks: Ef,
              bandSize: ef,
              offset: Cf.offset,
              entry: ff,
              index: tf
            }), zf = null !== (kf = null !== Vf && void 0 !== Vf ? Vf : Af) && void 0 !== kf ? kf : void 0, uf = Cf.size;
            var jf = Af - Vf;
            if (of = Number.isNaN(jf) ? 0 : jf, rf = {
                x: Df,
                y: nf.y,
                width: uf,
                height: nf.height
              }, Math.abs(Tf) > 0 && Math.abs(of) < Math.abs(Tf)) {
              var Rf = (0, Xf.D)(of || Tf) * (Math.abs(Tf) - Math.abs(of));
              zf -= Rf, of += Rf
            }
          } else {
            var Pf = [Lf.scale(bf[0]), Lf.scale(bf[1])],
              yf = Pf[0],
              hf = Pf[1];
            if (Df = yf, zf = (0, wf.D)({
                axis: nf,
                ticks: af,
                bandSize: ef,
                offset: Cf.offset,
                entry: ff,
                index: tf
              }), uf = hf - yf, of = Cf.size, rf = {
                x: Lf.x,
                y: zf,
                width: Lf.width,
                height: of
              }, Math.abs(Tf) > 0 && Math.abs(uf) < Math.abs(Tf)) uf += (0, Xf.D)(uf || Tf) * (Math.abs(Tf) - Math.abs(uf))
          }
          return mf(mf(mf({}, ff), {}, {
            x: Df,
            y: zf,
            width: uf,
            height: of,
            value: df ? bf : bf[1],
            payload: ff,
            background: rf
          }, Yf && Yf[tf] && Yf[tf].props), {}, {
            tooltipPayload: [(0, wf.kb)(If, ff)],
            tooltipPosition: {
              x: Df + uf / 2,
              y: zf + of / 2
            }
          })
        }));
      return mf({
        data: Af,
        layout: Uf
      }, uf)
    }))
  },
  8512: (ff, tf, If) => {
    If.d(tf, {
      b: () => jf
    });
    var bf = If(77),
      ef = If(7419),
      Lf = If.n(ef),
      nf = If(7341),
      Ef = If.n(nf),
      af = If(7222),
      df = If(7599),
      sf = If(8118),
      Df = If(8266),
      zf = If(8364),
      uf = If(7313),
      Xf = If(7603),
      of = If(7579),
      Cf = If(8515),
      wf = ["viewBox"],
      Uf = ["viewBox"],
      Jf = ["ticks"];

    function rf(ff) {
      return rf = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ff) {
        return typeof ff
      } : function(ff) {
        return ff && "function" == typeof Symbol && ff.constructor === Symbol && ff !== Symbol.prototype ? "symbol" : typeof ff
      }, rf(ff)
    }

    function Tf() {
      return Tf = Object.assign ? Object.assign.bind() : function(ff) {
        for (var tf = 1; tf < arguments.length; tf++) {
          var If = arguments[tf];
          for (var bf in If) Object.prototype.hasOwnProperty.call(If, bf) && (ff[bf] = If[bf])
        }
        return ff
      }, Tf.apply(this, arguments)
    }

    function Of(ff, tf) {
      var If = Object.keys(ff);
      if (Object.getOwnPropertySymbols) {
        var bf = Object.getOwnPropertySymbols(ff);
        tf && (bf = bf.filter((function(tf) {
          return Object.getOwnPropertyDescriptor(ff, tf).enumerable
        }))), If.push.apply(If, bf)
      }
      return If
    }

    function kf(ff) {
      for (var tf = 1; tf < arguments.length; tf++) {
        var If = null != arguments[tf] ? arguments[tf] : {};
        tf % 2 ? Of(Object(If), !0).forEach((function(tf) {
          Sf(ff, tf, If[tf])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ff, Object.getOwnPropertyDescriptors(If)) : Of(Object(If)).forEach((function(tf) {
          Object.defineProperty(ff, tf, Object.getOwnPropertyDescriptor(If, tf))
        }))
      }
      return ff
    }

    function Kf(ff, tf) {
      if (null == ff) return {};
      var If, bf, ef = function(ff, tf) {
        if (null == ff) return {};
        var If = {};
        for (var bf in ff)
          if (Object.prototype.hasOwnProperty.call(ff, bf)) {
            if (tf.indexOf(bf) >= 0) continue;
            If[bf] = ff[bf]
          } return If
      }(ff, tf);
      if (Object.getOwnPropertySymbols) {
        var Lf = Object.getOwnPropertySymbols(ff);
        for (bf = 0; bf < Lf.length; bf++) If = Lf[bf], tf.indexOf(If) >= 0 || Object.prototype.propertyIsEnumerable.call(ff, If) && (ef[If] = ff[If])
      }
      return ef
    }

    function lf(ff, tf) {
      for (var If = 0; If < tf.length; If++) {
        var bf = tf[If];
        bf.enumerable = bf.enumerable || !1, bf.configurable = !0, "value" in bf && (bf.writable = !0), Object.defineProperty(ff, Vf(bf.key), bf)
      }
    }

    function Bf(ff, tf, If) {
      return tf = Yf(tf),
        function(ff, tf) {
          if (tf && ("object" === rf(tf) || "function" === typeof tf)) return tf;
          if (void 0 !== tf) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ff) {
            if (void 0 === ff) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ff
          }(ff)
        }(ff, Qf() ? Reflect.construct(tf, If || [], Yf(ff).constructor) : tf.apply(ff, If))
    }

    function Qf() {
      try {
        var ff = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ff) {}
      return (Qf = function() {
        return !!ff
      })()
    }

    function Yf(ff) {
      return Yf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ff) {
        return ff.__proto__ || Object.getPrototypeOf(ff)
      }, Yf(ff)
    }

    function Af(ff, tf) {
      return Af = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ff, tf) {
        return ff.__proto__ = tf, ff
      }, Af(ff, tf)
    }

    function Sf(ff, tf, If) {
      return (tf = Vf(tf)) in ff ? Object.defineProperty(ff, tf, {
        value: If,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ff[tf] = If, ff
    }

    function Vf(ff) {
      var tf = function(ff, tf) {
        if ("object" != rf(ff) || !ff) return ff;
        var If = ff[Symbol.toPrimitive];
        if (void 0 !== If) {
          var bf = If.call(ff, tf || "default");
          if ("object" != rf(bf)) return bf;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === tf ? String : Number)(ff)
      }(ff, "string");
      return "symbol" == rf(tf) ? tf : tf + ""
    }
    var jf = function(ff) {
      function tf(ff) {
        var If;
        return function(ff, tf) {
          if (!(ff instanceof tf)) throw new TypeError("Cannot call a class as a function")
        }(this, tf), (If = Bf(this, tf, [ff])).state = {
          fontSize: "",
          letterSpacing: ""
        }, If
      }
      return function(ff, tf) {
        if ("function" !== typeof tf && null !== tf) throw new TypeError("Super expression must either be null or a function");
        ff.prototype = Object.create(tf && tf.prototype, {
          constructor: {
            value: ff,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ff, "prototype", {
          writable: !1
        }), tf && Af(ff, tf)
      }(tf, ff), If = tf, nf = [{
        key: "renderTickItem",
        value: function(ff, tf, If) {
          var ef = (0, af.b)(tf.className, "recharts-cartesian-axis-tick-value");
          return bf.isValidElement(ff) ? bf.cloneElement(ff, kf(kf({}, tf), {}, {
            className: ef
          })) : Lf()(ff) ? ff(kf(kf({}, tf), {}, {
            className: ef
          })) : bf.createElement(Df.c, Tf({}, tf, {
            className: "recharts-cartesian-axis-tick-value"
          }), If)
        }
      }], (ef = [{
        key: "shouldComponentUpdate",
        value: function(ff, tf) {
          var If = ff.viewBox,
            bf = Kf(ff, wf),
            ef = this.props,
            Lf = ef.viewBox,
            nf = Kf(ef, Uf);
          return !(0, df.b)(If, Lf) || !(0, df.b)(bf, nf) || !(0, df.b)(tf, this.state)
        }
      }, {
        key: "componentDidMount",
        value: function() {
          var ff = this.layerReference;
          if (ff) {
            var tf = ff.getElementsByClassName("recharts-cartesian-axis-tick-value")[0];
            tf && this.setState({
              fontSize: window.getComputedStyle(tf).fontSize,
              letterSpacing: window.getComputedStyle(tf).letterSpacing
            })
          }
        }
      }, {
        key: "getTickLineCoord",
        value: function(ff) {
          var tf, If, bf, ef, Lf, nf, Ef = this.props,
            af = Ef.x,
            df = Ef.y,
            sf = Ef.width,
            Df = Ef.height,
            zf = Ef.orientation,
            Xf = Ef.tickSize,
            of = Ef.mirror,
            Cf = Ef.tickMargin,
            wf = of ? -1 : 1,
            Uf = ff.tickSize || Xf,
            Jf = (0, uf.B)(ff.tickCoord) ? ff.tickCoord : ff.coordinate;
          switch (zf) {
            case "top":
              tf = If = ff.coordinate, nf = (bf = (ef = df + +!of * Df) - wf * Uf) - wf * Cf, Lf = Jf;
              break;
            case "left":
              bf = ef = ff.coordinate, Lf = (tf = (If = af + +!of * sf) - wf * Uf) - wf * Cf, nf = Jf;
              break;
            case "right":
              bf = ef = ff.coordinate, Lf = (tf = (If = af + +of * sf) + wf * Uf) + wf * Cf, nf = Jf;
              break;
            default:
              tf = If = ff.coordinate, nf = (bf = (ef = df + +of * Df) + wf * Uf) + wf * Cf, Lf = Jf
          }
          return {
            line: {
              x1: tf,
              y1: bf,
              x2: If,
              y2: ef
            },
            tD: {
              x: Lf,
              y: nf
            }
          }
        }
      }, {
        key: "getTickTextAnchor",
        value: function() {
          var ff, tf = this.props,
            If = tf.orientation,
            bf = tf.mirror;
          switch (If) {
            case "left":
              ff = bf ? "start" : "end";
              break;
            case "right":
              ff = bf ? "end" : "start";
              break;
            default:
              ff = "middle"
          }
          return ff
        }
      }, {
        key: "getTickVerticalAnchor",
        value: function() {
          var ff = this.props,
            tf = ff.orientation,
            If = ff.mirror,
            bf = "end";
          switch (tf) {
            case "left":
            case "right":
              bf = "middle";
              break;
            case "top":
              bf = If ? "start" : "end";
              break;
            default:
              bf = If ? "end" : "start"
          }
          return bf
        }
      }, {
        key: "renderAxisLine",
        value: function() {
          var ff = this.props,
            tf = ff.x,
            If = ff.y,
            ef = ff.width,
            Lf = ff.height,
            nf = ff.orientation,
            df = ff.mirror,
            sf = ff.axisLine,
            Df = kf(kf(kf({}, (0, of.e)(this.props, !1)), (0, of.e)(sf, !1)), {}, {
              fill: "none"
            });
          if ("top" === nf || "bottom" === nf) {
            var zf = +("top" === nf && !df || "bottom" === nf && df);
            Df = kf(kf({}, Df), {}, {
              x1: tf,
              y1: If + zf * Lf,
              x2: tf + ef,
              y2: If + zf * Lf
            })
          } else {
            var uf = +("left" === nf && !df || "right" === nf && df);
            Df = kf(kf({}, Df), {}, {
              x1: tf + uf * ef,
              y1: If,
              x2: tf + uf * ef,
              y2: If + Lf
            })
          }
          return bf.createElement("line", Tf({}, Df, {
            className: (0, af.b)("recharts-cartesian-axis-line", Ef()(sf, "className"))
          }))
        }
      }, {
        key: "renderTicks",
        value: function(ff, If, ef) {
          var nf = this,
            df = this.props,
            Df = df.tickLine,
            zf = df.stroke,
            uf = df.tD,
            wf = df.tickFormatter,
            Uf = df.unit,
            Jf = (0, Cf.e)(kf(kf({}, this.props), {}, {
              ticks: ff
            }), If, ef),
            rf = this.getTickTextAnchor(),
            Of = this.getTickVerticalAnchor(),
            Kf = (0, of.e)(this.props, !1),
            lf = (0, of.e)(uf, !1),
            Bf = kf(kf({}, Kf), {}, {
              fill: "none"
            }, (0, of.e)(Df, !1)),
            Qf = Jf.map((function(ff, If) {
              var ef = nf.getTickLineCoord(ff),
                df = ef.line,
                of = ef.tD,
                Cf = kf(kf(kf(kf({
                  textAnchor: rf,
                  verticalAnchor: Of
                }, Kf), {}, {
                  stroke: "none",
                  fill: zf
                }, lf), of), {}, {
                  index: If,
                  payload: ff,
                  visibleTicksCount: Jf.length,
                  tickFormatter: wf
                });
              return bf.createElement(sf.e, Tf({
                className: "recharts-cartesian-axis-tick",
                key: "tick-".concat(ff.value, "-").concat(ff.coordinate, "-").concat(ff.tickCoord)
              }, (0, Xf.o)(nf.props, ff, If)), Df && bf.createElement("line", Tf({}, Bf, df, {
                className: (0, af.b)("recharts-cartesian-axis-tick-line", Ef()(Df, "className"))
              })), uf && tf.renderTickItem(uf, Cf, "".concat(Lf()(wf) ? wf(ff.value, If) : ff.value).concat(Uf || "")))
            }));
          return bf.createElement("g", {
            className: "recharts-cartesian-axis-ticks"
          }, Qf)
        }
      }, {
        key: "render",
        value: function() {
          var ff = this,
            tf = this.props,
            If = tf.axisLine,
            ef = tf.width,
            nf = tf.height,
            Ef = tf.ticksGenerator,
            df = tf.className;
          if (tf.hide) return null;
          var Df = this.props,
            uf = Df.ticks,
            Xf = Kf(Df, Jf),
            of = uf;
          return Lf()(Ef) && (of = uf && uf.length > 0 ? Ef(this.props) : Ef(Xf)), ef <= 0 || nf <= 0 || !of || !of.length ? null : bf.createElement(sf.e, {
            className: (0, af.b)("recharts-cartesian-axis", df),
            ref: function(tf) {
              ff.layerReference = tf
            }
          }, If && this.renderAxisLine(), this.renderTicks(of, this.state.fontSize, this.state.letterSpacing), zf.c.renderCallByParent(this.props))
        }
      }]) && lf(If.prototype, ef), nf && lf(If, nf), Object.defineProperty(If, "prototype", {
        writable: !1
      }), If;
      var If, ef, nf
    }(bf.Component);
    Sf(jf, "displayName", "CartesianAxis"), Sf(jf, "defaultProps", {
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
      tD: !0,
      mirror: !1,
      minTickGap: 5,
      tickSize: 6,
      tickMargin: 2,
      interval: "preserveEnd"
    })
  },
  8525: (ff, tf, If) => {
    If.d(tf, {
      b: () => Sf
    });
    var bf = If(77),
      ef = If(7419),
      Lf = If.n(ef),
      nf = If(7572),
      Ef = If(7313),
      af = If(7579),
      df = If(8278),
      sf = If(8515),
      Df = If(8512),
      zf = If(8466),
      uf = ["x1", "y1", "x2", "y2", "key"],
      Xf = ["offset"];

    function of(ff) {
      return of = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ff) {
        return typeof ff
      } : function(ff) {
        return ff && "function" == typeof Symbol && ff.constructor === Symbol && ff !== Symbol.prototype ? "symbol" : typeof ff
      }, of(ff)
    }

    function Cf(ff, tf) {
      var If = Object.keys(ff);
      if (Object.getOwnPropertySymbols) {
        var bf = Object.getOwnPropertySymbols(ff);
        tf && (bf = bf.filter((function(tf) {
          return Object.getOwnPropertyDescriptor(ff, tf).enumerable
        }))), If.push.apply(If, bf)
      }
      return If
    }

    function wf(ff) {
      for (var tf = 1; tf < arguments.length; tf++) {
        var If = null != arguments[tf] ? arguments[tf] : {};
        tf % 2 ? Cf(Object(If), !0).forEach((function(tf) {
          Uf(ff, tf, If[tf])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ff, Object.getOwnPropertyDescriptors(If)) : Cf(Object(If)).forEach((function(tf) {
          Object.defineProperty(ff, tf, Object.getOwnPropertyDescriptor(If, tf))
        }))
      }
      return ff
    }

    function Uf(ff, tf, If) {
      return (tf = function(ff) {
        var tf = function(ff, tf) {
          if ("object" != of(ff) || !ff) return ff;
          var If = ff[Symbol.toPrimitive];
          if (void 0 !== If) {
            var bf = If.call(ff, tf || "default");
            if ("object" != of(bf)) return bf;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === tf ? String : Number)(ff)
        }(ff, "string");
        return "symbol" == of(tf) ? tf : tf + ""
      }(tf)) in ff ? Object.defineProperty(ff, tf, {
        value: If,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ff[tf] = If, ff
    }

    function Jf() {
      return Jf = Object.assign ? Object.assign.bind() : function(ff) {
        for (var tf = 1; tf < arguments.length; tf++) {
          var If = arguments[tf];
          for (var bf in If) Object.prototype.hasOwnProperty.call(If, bf) && (ff[bf] = If[bf])
        }
        return ff
      }, Jf.apply(this, arguments)
    }

    function rf(ff, tf) {
      if (null == ff) return {};
      var If, bf, ef = function(ff, tf) {
        if (null == ff) return {};
        var If = {};
        for (var bf in ff)
          if (Object.prototype.hasOwnProperty.call(ff, bf)) {
            if (tf.indexOf(bf) >= 0) continue;
            If[bf] = ff[bf]
          } return If
      }(ff, tf);
      if (Object.getOwnPropertySymbols) {
        var Lf = Object.getOwnPropertySymbols(ff);
        for (bf = 0; bf < Lf.length; bf++) If = Lf[bf], tf.indexOf(If) >= 0 || Object.prototype.propertyIsEnumerable.call(ff, If) && (ef[If] = ff[If])
      }
      return ef
    }
    var Tf = function(ff) {
      var tf = ff.fill;
      if (!tf || "none" === tf) return null;
      var If = ff.fillOpacity,
        ef = ff.x,
        Lf = ff.y,
        nf = ff.width,
        Ef = ff.height,
        af = ff.ry;
      return bf.createElement("rect", {
        x: ef,
        y: Lf,
        ry: af,
        width: nf,
        height: Ef,
        stroke: "none",
        fill: tf,
        fillOpacity: If,
        className: "recharts-cartesian-grid-bg"
      })
    };

    function Of(ff, tf) {
      var If;
      if (bf.isValidElement(ff)) If = bf.cloneElement(ff, tf);
      else if (Lf()(ff)) If = ff(tf);
      else {
        var ef = tf.x1,
          nf = tf.y1,
          Ef = tf.x2,
          df = tf.y2,
          sf = tf.key,
          Df = rf(tf, uf),
          zf = (0, af.e)(Df, !1),
          of = (zf.offset, rf(zf, Xf));
        If = bf.createElement("line", Jf({}, of, {
          x1: ef,
          y1: nf,
          x2: Ef,
          y2: df,
          fill: "none",
          key: sf
        }))
      }
      return If
    }

    function kf(ff) {
      var tf = ff.x,
        If = ff.width,
        ef = ff.horizontal,
        Lf = void 0 === ef || ef,
        nf = ff.horizontalPoints;
      if (!Lf || !nf || !nf.length) return null;
      var Ef = nf.map((function(bf, ef) {
        var nf = wf(wf({}, ff), {}, {
          x1: tf,
          y1: bf,
          x2: tf + If,
          y2: bf,
          key: "line-".concat(ef),
          index: ef
        });
        return Of(Lf, nf)
      }));
      return bf.createElement("g", {
        className: "recharts-cartesian-grid-horizontal"
      }, Ef)
    }

    function Kf(ff) {
      var tf = ff.y,
        If = ff.height,
        ef = ff.vertical,
        Lf = void 0 === ef || ef,
        nf = ff.verticalPoints;
      if (!Lf || !nf || !nf.length) return null;
      var Ef = nf.map((function(bf, ef) {
        var nf = wf(wf({}, ff), {}, {
          x1: bf,
          y1: tf,
          x2: bf,
          y2: tf + If,
          key: "line-".concat(ef),
          index: ef
        });
        return Of(Lf, nf)
      }));
      return bf.createElement("g", {
        className: "recharts-cartesian-grid-vertical"
      }, Ef)
    }

    function lf(ff) {
      var tf = ff.horizontalFill,
        If = ff.fillOpacity,
        ef = ff.x,
        Lf = ff.y,
        nf = ff.width,
        Ef = ff.height,
        af = ff.horizontalPoints,
        df = ff.horizontal;
      if (!(void 0 === df || df) || !tf || !tf.length) return null;
      var sf = af.map((function(ff) {
        return Math.round(ff + Lf - Lf)
      })).sort((function(ff, tf) {
        return ff - tf
      }));
      Lf !== sf[0] && sf.unshift(0);
      var Df = sf.map((function(ff, af) {
        var df = !sf[af + 1] ? Lf + Ef - ff : sf[af + 1] - ff;
        if (df <= 0) return null;
        var Df = af % tf.length;
        return bf.createElement("rect", {
          key: "react-".concat(af),
          y: ff,
          x: ef,
          height: df,
          width: nf,
          stroke: "none",
          fill: tf[Df],
          fillOpacity: If,
          className: "recharts-cartesian-grid-bg"
        })
      }));
      return bf.createElement("g", {
        className: "recharts-cartesian-gridstripes-horizontal"
      }, Df)
    }

    function Bf(ff) {
      var tf = ff.vertical,
        If = void 0 === tf || tf,
        ef = ff.verticalFill,
        Lf = ff.fillOpacity,
        nf = ff.x,
        Ef = ff.y,
        af = ff.width,
        df = ff.height,
        sf = ff.verticalPoints;
      if (!If || !ef || !ef.length) return null;
      var Df = sf.map((function(ff) {
        return Math.round(ff + nf - nf)
      })).sort((function(ff, tf) {
        return ff - tf
      }));
      nf !== Df[0] && Df.unshift(0);
      var zf = Df.map((function(ff, tf) {
        var If = !Df[tf + 1] ? nf + af - ff : Df[tf + 1] - ff;
        if (If <= 0) return null;
        var sf = tf % ef.length;
        return bf.createElement("rect", {
          key: "react-".concat(tf),
          x: ff,
          y: Ef,
          width: If,
          height: df,
          stroke: "none",
          fill: ef[sf],
          fillOpacity: Lf,
          className: "recharts-cartesian-grid-bg"
        })
      }));
      return bf.createElement("g", {
        className: "recharts-cartesian-gridstripes-vertical"
      }, zf)
    }
    var Qf = function(ff, tf) {
        var If = ff.xAxis,
          bf = ff.width,
          ef = ff.height,
          Lf = ff.offset;
        return (0, df.H)((0, sf.e)(wf(wf(wf({}, Df.b.defaultProps), If), {}, {
          ticks: (0, df.fb)(If, !0),
          viewBox: {
            x: 0,
            y: 0,
            width: bf,
            height: ef
          }
        })), Lf.left, Lf.left + Lf.width, tf)
      },
      Yf = function(ff, tf) {
        var If = ff.yAxis,
          bf = ff.width,
          ef = ff.height,
          Lf = ff.offset;
        return (0, df.H)((0, sf.e)(wf(wf(wf({}, Df.b.defaultProps), If), {}, {
          ticks: (0, df.fb)(If, !0),
          viewBox: {
            x: 0,
            y: 0,
            width: bf,
            height: ef
          }
        })), Lf.top, Lf.top + Lf.height, tf)
      },
      Af = {
        horizontal: !0,
        vertical: !0,
        horizontalPoints: [],
        verticalPoints: [],
        stroke: "#ccc",
        fill: "none",
        verticalFill: [],
        horizontalFill: []
      };

    function Sf(ff) {
      var tf, If, ef, af, df, sf, Df = (0, zf.h)(),
        uf = (0, zf.f)(),
        Xf = (0, zf.j)(),
        Cf = wf(wf({}, ff), {}, {
          stroke: null !== (tf = ff.stroke) && void 0 !== tf ? tf : Af.stroke,
          fill: null !== (If = ff.fill) && void 0 !== If ? If : Af.fill,
          horizontal: null !== (ef = ff.horizontal) && void 0 !== ef ? ef : Af.horizontal,
          horizontalFill: null !== (af = ff.horizontalFill) && void 0 !== af ? af : Af.horizontalFill,
          vertical: null !== (df = ff.vertical) && void 0 !== df ? df : Af.vertical,
          verticalFill: null !== (sf = ff.verticalFill) && void 0 !== sf ? sf : Af.verticalFill,
          x: (0, Ef.B)(ff.x) ? ff.x : Xf.left,
          y: (0, Ef.B)(ff.y) ? ff.y : Xf.top,
          width: (0, Ef.B)(ff.width) ? ff.width : Xf.width,
          height: (0, Ef.B)(ff.height) ? ff.height : Xf.height
        }),
        Uf = Cf.x,
        rf = Cf.y,
        Of = Cf.width,
        Sf = Cf.height,
        Vf = Cf.syncWithTicks,
        jf = Cf.horizontalValues,
        Rf = Cf.verticalValues,
        Pf = (0, zf.e)(),
        yf = (0, zf.u)();
      if (!(0, Ef.B)(Of) || Of <= 0 || !(0, Ef.B)(Sf) || Sf <= 0 || !(0, Ef.B)(Uf) || Uf !== +Uf || !(0, Ef.B)(rf) || rf !== +rf) return null;
      var mf = Cf.verticalCoordinatesGenerator || Qf,
        hf = Cf.horizontalCoordinatesGenerator || Yf,
        vf = Cf.horizontalPoints,
        Nf = Cf.verticalPoints;
      if ((!vf || !vf.length) && Lf()(hf)) {
        var Gf = jf && jf.length,
          Zf = hf({
            yAxis: yf ? wf(wf({}, yf), {}, {
              ticks: Gf ? jf : yf.ticks
            }) : void 0,
            width: Df,
            height: uf,
            offset: Xf
          }, !!Gf || Vf);
        (0, nf.b)(Array.isArray(Zf), "horizontalCoordinatesGenerator should return Array but instead it returned [".concat(of(Zf), "]")), Array.isArray(Zf) && (vf = Zf)
      }
      if ((!Nf || !Nf.length) && Lf()(mf)) {
        var xf = Rf && Rf.length,
          Mf = mf({
            xAxis: Pf ? wf(wf({}, Pf), {}, {
              ticks: xf ? Rf : Pf.ticks
            }) : void 0,
            width: Df,
            height: uf,
            offset: Xf
          }, !!xf || Vf);
        (0, nf.b)(Array.isArray(Mf), "verticalCoordinatesGenerator should return Array but instead it returned [".concat(of(Mf), "]")), Array.isArray(Mf) && (Nf = Mf)
      }
      return bf.createElement("g", {
        className: "recharts-cartesian-grid"
      }, bf.createElement(Tf, {
        fill: Cf.fill,
        fillOpacity: Cf.fillOpacity,
        x: Cf.x,
        y: Cf.y,
        width: Cf.width,
        height: Cf.height,
        ry: Cf.ry
      }), bf.createElement(kf, Jf({}, Cf, {
        offset: Xf,
        horizontalPoints: vf,
        xAxis: Pf,
        yAxis: yf
      })), bf.createElement(Kf, Jf({}, Cf, {
        offset: Xf,
        verticalPoints: Nf,
        xAxis: Pf,
        yAxis: yf
      })), bf.createElement(lf, Jf({}, Cf, {
        horizontalPoints: vf
      })), bf.createElement(Bf, Jf({}, Cf, {
        verticalPoints: Nf
      })))
    }
    Sf.displayName = "CartesianGrid"
  },
  8350: (ff, tf, If) => {
    If.d(tf, {
      d: () => rf
    });
    var bf = If(77),
      ef = If(8111),
      Lf = If(8118),
      nf = If(7579),
      Ef = ["offset", "layout", "width", "dataKey", "data", "dataPointFormatter", "xAxis", "yAxis"];

    function af(ff) {
      return af = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ff) {
        return typeof ff
      } : function(ff) {
        return ff && "function" == typeof Symbol && ff.constructor === Symbol && ff !== Symbol.prototype ? "symbol" : typeof ff
      }, af(ff)
    }

    function df() {
      return df = Object.assign ? Object.assign.bind() : function(ff) {
        for (var tf = 1; tf < arguments.length; tf++) {
          var If = arguments[tf];
          for (var bf in If) Object.prototype.hasOwnProperty.call(If, bf) && (ff[bf] = If[bf])
        }
        return ff
      }, df.apply(this, arguments)
    }

    function sf(ff, tf) {
      return function(ff) {
        if (Array.isArray(ff)) return ff
      }(ff) || function(ff, tf) {
        var If = null == ff ? null : "undefined" != typeof Symbol && ff[Symbol.iterator] || ff["@@iterator"];
        if (null != If) {
          var bf, ef, Lf, nf, Ef = [],
            af = !0,
            df = !1;
          try {
            if (Lf = (If = If.call(ff)).next, 0 === tf) {
              if (Object(If) !== If) return;
              af = !1
            } else
              for (; !(af = (bf = Lf.call(If)).done) && (Ef.push(bf.value), Ef.length !== tf); af = !0);
          } catch (ff) {
            df = !0, ef = ff
          } finally {
            try {
              if (!af && null != If.return && (nf = If.return(), Object(nf) !== nf)) return
            } finally {
              if (df) throw ef
            }
          }
          return Ef
        }
      }(ff, tf) || function(ff, tf) {
        if (!ff) return;
        if ("string" === typeof ff) return Df(ff, tf);
        var If = Object.prototype.toString.call(ff).slice(8, -1);
        "Object" === If && ff.constructor && (If = ff.constructor.name);
        if ("Map" === If || "Set" === If) return Array.from(ff);
        if ("Arguments" === If || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(If)) return Df(ff, tf)
      }(ff, tf) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Df(ff, tf) {
      (null == tf || tf > ff.length) && (tf = ff.length);
      for (var If = 0, bf = new Array(tf); If < tf; If++) bf[If] = ff[If];
      return bf
    }

    function zf(ff, tf) {
      if (null == ff) return {};
      var If, bf, ef = function(ff, tf) {
        if (null == ff) return {};
        var If = {};
        for (var bf in ff)
          if (Object.prototype.hasOwnProperty.call(ff, bf)) {
            if (tf.indexOf(bf) >= 0) continue;
            If[bf] = ff[bf]
          } return If
      }(ff, tf);
      if (Object.getOwnPropertySymbols) {
        var Lf = Object.getOwnPropertySymbols(ff);
        for (bf = 0; bf < Lf.length; bf++) If = Lf[bf], tf.indexOf(If) >= 0 || Object.prototype.propertyIsEnumerable.call(ff, If) && (ef[If] = ff[If])
      }
      return ef
    }

    function uf(ff, tf) {
      for (var If = 0; If < tf.length; If++) {
        var bf = tf[If];
        bf.enumerable = bf.enumerable || !1, bf.configurable = !0, "value" in bf && (bf.writable = !0), Object.defineProperty(ff, Jf(bf.key), bf)
      }
    }

    function Xf(ff, tf, If) {
      return tf = Cf(tf),
        function(ff, tf) {
          if (tf && ("object" === af(tf) || "function" === typeof tf)) return tf;
          if (void 0 !== tf) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ff) {
            if (void 0 === ff) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ff
          }(ff)
        }(ff, of() ? Reflect.construct(tf, If || [], Cf(ff).constructor) : tf.apply(ff, If))
    }

    function of() {
      try {
        var ff = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ff) {}
      return (of = function() {
        return !!ff
      })()
    }

    function Cf(ff) {
      return Cf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ff) {
        return ff.__proto__ || Object.getPrototypeOf(ff)
      }, Cf(ff)
    }

    function wf(ff, tf) {
      return wf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ff, tf) {
        return ff.__proto__ = tf, ff
      }, wf(ff, tf)
    }

    function Uf(ff, tf, If) {
      return (tf = Jf(tf)) in ff ? Object.defineProperty(ff, tf, {
        value: If,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ff[tf] = If, ff
    }

    function Jf(ff) {
      var tf = function(ff, tf) {
        if ("object" != af(ff) || !ff) return ff;
        var If = ff[Symbol.toPrimitive];
        if (void 0 !== If) {
          var bf = If.call(ff, tf || "default");
          if ("object" != af(bf)) return bf;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === tf ? String : Number)(ff)
      }(ff, "string");
      return "symbol" == af(tf) ? tf : tf + ""
    }
    var rf = function(ff) {
      function tf() {
        return function(ff, tf) {
          if (!(ff instanceof tf)) throw new TypeError("Cannot call a class as a function")
        }(this, tf), Xf(this, tf, arguments)
      }
      return function(ff, tf) {
        if ("function" !== typeof tf && null !== tf) throw new TypeError("Super expression must either be null or a function");
        ff.prototype = Object.create(tf && tf.prototype, {
          constructor: {
            value: ff,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ff, "prototype", {
          writable: !1
        }), tf && wf(ff, tf)
      }(tf, ff), If = tf, (af = [{
        key: "render",
        value: function() {
          var ff = this.props,
            tf = ff.offset,
            If = ff.layout,
            af = ff.width,
            Df = ff.dataKey,
            uf = ff.data,
            Xf = ff.dataPointFormatter,
            of = ff.xAxis,
            Cf = ff.yAxis,
            wf = zf(ff, Ef),
            Uf = (0, nf.e)(wf, !1);
          "x" === this.props.direction && "number" !== of.type && (0, ef.b)(!1);
          var Jf = uf.map((function(ff) {
            var ef = Xf(ff, Df),
              nf = ef.x,
              Ef = ef.y,
              zf = ef.value,
              uf = ef.errorVal;
            if (!uf) return null;
            var wf, Jf, rf = [];
            if (Array.isArray(uf)) {
              var Tf = sf(uf, 2);
              wf = Tf[0], Jf = Tf[1]
            } else wf = Jf = uf;
            if ("vertical" === If) {
              var Of = of.scale,
                kf = Ef + tf,
                Kf = kf + af,
                lf = kf - af,
                Bf = Of(zf - wf),
                Qf = Of(zf + Jf);
              rf.push({
                x1: Qf,
                y1: Kf,
                x2: Qf,
                y2: lf
              }), rf.push({
                x1: Bf,
                y1: kf,
                x2: Qf,
                y2: kf
              }), rf.push({
                x1: Bf,
                y1: Kf,
                x2: Bf,
                y2: lf
              })
            } else if ("horizontal" === If) {
              var Yf = Cf.scale,
                Af = nf + tf,
                Sf = Af - af,
                Vf = Af + af,
                jf = Yf(zf - wf),
                Rf = Yf(zf + Jf);
              rf.push({
                x1: Sf,
                y1: Rf,
                x2: Vf,
                y2: Rf
              }), rf.push({
                x1: Af,
                y1: jf,
                x2: Af,
                y2: Rf
              }), rf.push({
                x1: Sf,
                y1: jf,
                x2: Vf,
                y2: jf
              })
            }
            return bf.createElement(Lf.e, df({
              className: "recharts-errorBar",
              key: "bar-".concat(rf.map((function(ff) {
                return "".concat(ff.x1, "-").concat(ff.x2, "-").concat(ff.y1, "-").concat(ff.y2)
              })))
            }, Uf), rf.map((function(ff) {
              return bf.createElement("line", df({}, ff, {
                key: "line-".concat(ff.x1, "-").concat(ff.x2, "-").concat(ff.y1, "-").concat(ff.y2)
              }))
            })))
          }));
          return bf.createElement(Lf.e, {
            className: "recharts-errorBars"
          }, Jf)
        }
      }]) && uf(If.prototype, af), Df && uf(If, Df), Object.defineProperty(If, "prototype", {
        writable: !1
      }), If;
      var If, af, Df
    }(bf.Component);
    Uf(rf, "defaultProps", {
      stroke: "black",
      strokeWidth: 1.5,
      width: 5,
      offset: 0,
      layout: "horizontal"
    }), Uf(rf, "displayName", "ErrorBar")
  },
  8501: (ff, tf, If) => {
    If.d(tf, {
      b: () => hf
    });
    var bf = If(77),
      ef = If(8264),
      Lf = If(7419),
      nf = If.n(Lf),
      Ef = If(7564),
      af = If.n(Ef),
      df = If(8341),
      sf = If.n(df),
      Df = If(7222),
      zf = If(8489),
      uf = If(8252),
      Xf = If(8118),
      of = If(8415),
      Cf = If(8350),
      wf = If(7313),
      Uf = If(7579),
      Jf = If(8130),
      rf = If(8278),
      Tf = ["type", "layout", "connectNulls", "ref"],
      Of = ["key"];

    function kf(ff) {
      return kf = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ff) {
        return typeof ff
      } : function(ff) {
        return ff && "function" == typeof Symbol && ff.constructor === Symbol && ff !== Symbol.prototype ? "symbol" : typeof ff
      }, kf(ff)
    }

    function Kf(ff, tf) {
      if (null == ff) return {};
      var If, bf, ef = function(ff, tf) {
        if (null == ff) return {};
        var If = {};
        for (var bf in ff)
          if (Object.prototype.hasOwnProperty.call(ff, bf)) {
            if (tf.indexOf(bf) >= 0) continue;
            If[bf] = ff[bf]
          } return If
      }(ff, tf);
      if (Object.getOwnPropertySymbols) {
        var Lf = Object.getOwnPropertySymbols(ff);
        for (bf = 0; bf < Lf.length; bf++) If = Lf[bf], tf.indexOf(If) >= 0 || Object.prototype.propertyIsEnumerable.call(ff, If) && (ef[If] = ff[If])
      }
      return ef
    }

    function lf() {
      return lf = Object.assign ? Object.assign.bind() : function(ff) {
        for (var tf = 1; tf < arguments.length; tf++) {
          var If = arguments[tf];
          for (var bf in If) Object.prototype.hasOwnProperty.call(If, bf) && (ff[bf] = If[bf])
        }
        return ff
      }, lf.apply(this, arguments)
    }

    function Bf(ff, tf) {
      var If = Object.keys(ff);
      if (Object.getOwnPropertySymbols) {
        var bf = Object.getOwnPropertySymbols(ff);
        tf && (bf = bf.filter((function(tf) {
          return Object.getOwnPropertyDescriptor(ff, tf).enumerable
        }))), If.push.apply(If, bf)
      }
      return If
    }

    function Qf(ff) {
      for (var tf = 1; tf < arguments.length; tf++) {
        var If = null != arguments[tf] ? arguments[tf] : {};
        tf % 2 ? Bf(Object(If), !0).forEach((function(tf) {
          yf(ff, tf, If[tf])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ff, Object.getOwnPropertyDescriptors(If)) : Bf(Object(If)).forEach((function(tf) {
          Object.defineProperty(ff, tf, Object.getOwnPropertyDescriptor(If, tf))
        }))
      }
      return ff
    }

    function Yf(ff) {
      return function(ff) {
        if (Array.isArray(ff)) return Af(ff)
      }(ff) || function(ff) {
        if ("undefined" !== typeof Symbol && null != ff[Symbol.iterator] || null != ff["@@iterator"]) return Array.from(ff)
      }(ff) || function(ff, tf) {
        if (!ff) return;
        if ("string" === typeof ff) return Af(ff, tf);
        var If = Object.prototype.toString.call(ff).slice(8, -1);
        "Object" === If && ff.constructor && (If = ff.constructor.name);
        if ("Map" === If || "Set" === If) return Array.from(ff);
        if ("Arguments" === If || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(If)) return Af(ff, tf)
      }(ff) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Af(ff, tf) {
      (null == tf || tf > ff.length) && (tf = ff.length);
      for (var If = 0, bf = new Array(tf); If < tf; If++) bf[If] = ff[If];
      return bf
    }

    function Sf(ff, tf) {
      for (var If = 0; If < tf.length; If++) {
        var bf = tf[If];
        bf.enumerable = bf.enumerable || !1, bf.configurable = !0, "value" in bf && (bf.writable = !0), Object.defineProperty(ff, mf(bf.key), bf)
      }
    }

    function Vf(ff, tf, If) {
      return tf = Rf(tf),
        function(ff, tf) {
          if (tf && ("object" === kf(tf) || "function" === typeof tf)) return tf;
          if (void 0 !== tf) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ff) {
            if (void 0 === ff) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ff
          }(ff)
        }(ff, jf() ? Reflect.construct(tf, If || [], Rf(ff).constructor) : tf.apply(ff, If))
    }

    function jf() {
      try {
        var ff = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ff) {}
      return (jf = function() {
        return !!ff
      })()
    }

    function Rf(ff) {
      return Rf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ff) {
        return ff.__proto__ || Object.getPrototypeOf(ff)
      }, Rf(ff)
    }

    function Pf(ff, tf) {
      return Pf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ff, tf) {
        return ff.__proto__ = tf, ff
      }, Pf(ff, tf)
    }

    function yf(ff, tf, If) {
      return (tf = mf(tf)) in ff ? Object.defineProperty(ff, tf, {
        value: If,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ff[tf] = If, ff
    }

    function mf(ff) {
      var tf = function(ff, tf) {
        if ("object" != kf(ff) || !ff) return ff;
        var If = ff[Symbol.toPrimitive];
        if (void 0 !== If) {
          var bf = If.call(ff, tf || "default");
          if ("object" != kf(bf)) return bf;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === tf ? String : Number)(ff)
      }(ff, "string");
      return "symbol" == kf(tf) ? tf : tf + ""
    }
    var hf = function(ff) {
      function tf() {
        var ff;
        ! function(ff, tf) {
          if (!(ff instanceof tf)) throw new TypeError("Cannot call a class as a function")
        }(this, tf);
        for (var If = arguments.length, bf = new Array(If), ef = 0; ef < If; ef++) bf[ef] = arguments[ef];
        return yf(ff = Vf(this, tf, [].concat(bf)), "state", {
          isAnimationFinished: !0,
          totalLength: 0
        }), yf(ff, "generateSimpleStrokeDasharray", (function(ff, tf) {
          return "".concat(tf, "px ").concat(ff - tf, "px")
        })), yf(ff, "getStrokeDasharray", (function(If, bf, ef) {
          var Lf = ef.reduce((function(ff, tf) {
            return ff + tf
          }));
          if (!Lf) return ff.generateSimpleStrokeDasharray(bf, If);
          for (var nf = Math.floor(If / Lf), Ef = If % Lf, af = bf - If, df = [], sf = 0, Df = 0; sf < ef.length; Df += ef[sf], ++sf)
            if (Df + ef[sf] > Ef) {
              df = [].concat(Yf(ef.slice(0, sf)), [Ef - Df]);
              break
            } var zf = df.length % 2 === 0 ? [0, af] : [af];
          return [].concat(Yf(tf.repeat(ef, nf)), Yf(df), zf).map((function(ff) {
            return "".concat(ff, "px")
          })).join(", ")
        })), yf(ff, "id", (0, wf.E)("recharts-line-")), yf(ff, "pathRef", (function(tf) {
          ff.mainCurve = tf
        })), yf(ff, "handleAnimationEnd", (function() {
          ff.setState({
            isAnimationFinished: !0
          }), ff.props.onAnimationEnd && ff.props.onAnimationEnd()
        })), yf(ff, "handleAnimationStart", (function() {
          ff.setState({
            isAnimationFinished: !1
          }), ff.props.onAnimationStart && ff.props.onAnimationStart()
        })), ff
      }
      return function(ff, tf) {
        if ("function" !== typeof tf && null !== tf) throw new TypeError("Super expression must either be null or a function");
        ff.prototype = Object.create(tf && tf.prototype, {
          constructor: {
            value: ff,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ff, "prototype", {
          writable: !1
        }), tf && Pf(ff, tf)
      }(tf, ff), If = tf, Lf = [{
        key: "componentDidMount",
        value: function() {
          if (this.props.isAnimationActive) {
            var ff = this.getTotalLength();
            this.setState({
              totalLength: ff
            })
          }
        }
      }, {
        key: "componentDidUpdate",
        value: function() {
          if (this.props.isAnimationActive) {
            var ff = this.getTotalLength();
            ff !== this.state.totalLength && this.setState({
              totalLength: ff
            })
          }
        }
      }, {
        key: "getTotalLength",
        value: function() {
          var ff = this.mainCurve;
          try {
            return ff && ff.getTotalLength && ff.getTotalLength() || 0
          } catch (tf) {
            return 0
          }
        }
      }, {
        key: "renderErrorBar",
        value: function(ff, tf) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var If = this.props,
            ef = If.points,
            Lf = If.xAxis,
            nf = If.yAxis,
            Ef = If.layout,
            af = If.children,
            df = (0, Uf.f)(af, Cf.d);
          if (!df) return null;
          var sf = function(ff, tf) {
              return {
                x: ff.x,
                y: ff.y,
                value: ff.value,
                errorVal: (0, rf.ob)(ff.payload, tf)
              }
            },
            Df = {
              clipPath: ff ? "url(#clipPath-".concat(tf, ")") : null
            };
          return bf.createElement(Xf.e, Df, df.map((function(ff) {
            return bf.cloneElement(ff, {
              key: "bar-".concat(ff.props.dataKey),
              data: ef,
              xAxis: Lf,
              yAxis: nf,
              layout: Ef,
              dataPointFormatter: sf
            })
          })))
        }
      }, {
        key: "renderDots",
        value: function(ff, If, ef) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var Lf = this.props,
            nf = Lf.dot,
            Ef = Lf.points,
            af = Lf.dataKey,
            df = (0, Uf.e)(this.props, !1),
            sf = (0, Uf.e)(nf, !0),
            Df = Ef.map((function(ff, If) {
              var bf = Qf(Qf(Qf({
                key: "dot-".concat(If),
                r: 3
              }, df), sf), {}, {
                index: If,
                cx: ff.x,
                cy: ff.y,
                value: ff.value,
                dataKey: af,
                payload: ff.payload,
                points: Ef
              });
              return tf.renderDotItem(nf, bf)
            })),
            zf = {
              clipPath: ff ? "url(#clipPath-".concat(If ? "" : "dots-").concat(ef, ")") : null
            };
          return bf.createElement(Xf.e, lf({
            className: "recharts-line-dots",
            key: "dots"
          }, zf), Df)
        }
      }, {
        key: "renderCurveStatically",
        value: function(ff, tf, If, ef) {
          var Lf = this.props,
            nf = Lf.type,
            Ef = Lf.layout,
            af = Lf.connectNulls,
            df = (Lf.ref, Kf(Lf, Tf)),
            sf = Qf(Qf(Qf({}, (0, Uf.e)(df, !0)), {}, {
              fill: "none",
              className: "recharts-line-curve",
              clipPath: tf ? "url(#clipPath-".concat(If, ")") : null,
              points: ff
            }, ef), {}, {
              type: nf,
              layout: Ef,
              connectNulls: af
            });
          return bf.createElement(zf.c, lf({}, sf, {
            pathRef: this.pathRef
          }))
        }
      }, {
        key: "renderCurveWithAnimation",
        value: function(ff, tf) {
          var If = this,
            Lf = this.props,
            nf = Lf.points,
            Ef = Lf.strokeDasharray,
            af = Lf.isAnimationActive,
            df = Lf.animationBegin,
            sf = Lf.animationDuration,
            Df = Lf.animationEasing,
            zf = Lf.animationId,
            uf = Lf.animateNewValues,
            Xf = Lf.width,
            of = Lf.height,
            Cf = this.state,
            Uf = Cf.prevPoints,
            Jf = Cf.totalLength;
          return bf.createElement(ef.d, {
            xs: df,
            duration: sf,
            isActive: af,
            easing: Df,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "line-".concat(zf),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(bf) {
            var ef = bf.t;
            if (Uf) {
              var Lf = Uf.length / nf.length,
                af = nf.map((function(ff, tf) {
                  var If = Math.floor(tf * Lf);
                  if (Uf[If]) {
                    var bf = Uf[If],
                      nf = (0, wf.s)(bf.x, ff.x),
                      Ef = (0, wf.s)(bf.y, ff.y);
                    return Qf(Qf({}, ff), {}, {
                      x: nf(ef),
                      y: Ef(ef)
                    })
                  }
                  if (uf) {
                    var af = (0, wf.s)(2 * Xf, ff.x),
                      df = (0, wf.s)(of / 2, ff.y);
                    return Qf(Qf({}, ff), {}, {
                      x: af(ef),
                      y: df(ef)
                    })
                  }
                  return Qf(Qf({}, ff), {}, {
                    x: ff.x,
                    y: ff.y
                  })
                }));
              return If.renderCurveStatically(af, ff, tf)
            }
            var df, sf = (0, wf.s)(0, Jf)(ef);
            if (Ef) {
              var Df = "".concat(Ef).split(/[,\s]+/gim).map((function(ff) {
                return parseFloat(ff)
              }));
              df = If.getStrokeDasharray(sf, Jf, Df)
            } else df = If.generateSimpleStrokeDasharray(Jf, sf);
            return If.renderCurveStatically(nf, ff, tf, {
              strokeDasharray: df
            })
          }))
        }
      }, {
        key: "renderCurve",
        value: function(ff, tf) {
          var If = this.props,
            bf = If.points,
            ef = If.isAnimationActive,
            Lf = this.state,
            nf = Lf.prevPoints,
            Ef = Lf.totalLength;
          return ef && bf && bf.length && (!nf && Ef > 0 || !sf()(nf, bf)) ? this.renderCurveWithAnimation(ff, tf) : this.renderCurveStatically(bf, ff, tf)
        }
      }, {
        key: "render",
        value: function() {
          var ff, tf = this.props,
            If = tf.hide,
            ef = tf.dot,
            Lf = tf.points,
            nf = tf.className,
            Ef = tf.xAxis,
            df = tf.yAxis,
            sf = tf.top,
            zf = tf.left,
            uf = tf.width,
            Cf = tf.height,
            wf = tf.isAnimationActive,
            Jf = tf.id;
          if (If || !Lf || !Lf.length) return null;
          var rf = this.state.isAnimationFinished,
            Tf = 1 === Lf.length,
            Of = (0, Df.b)("recharts-line", nf),
            kf = Ef && Ef.allowDataOverflow,
            Kf = df && df.allowDataOverflow,
            lf = kf || Kf,
            Bf = af()(Jf) ? this.id : Jf,
            Qf = null !== (ff = (0, Uf.e)(ef, !1)) && void 0 !== ff ? ff : {
              r: 3,
              strokeWidth: 2
            },
            Yf = Qf.r,
            Af = void 0 === Yf ? 3 : Yf,
            Sf = Qf.strokeWidth,
            Vf = void 0 === Sf ? 2 : Sf,
            jf = ((0, Uf.r)(ef) ? ef : {}).clipDot,
            Rf = void 0 === jf || jf,
            Pf = 2 * Af + Vf;
          return bf.createElement(Xf.e, {
            className: Of
          }, kf || Kf ? bf.createElement("defs", null, bf.createElement("clipPath", {
            id: "clipPath-".concat(Bf)
          }, bf.createElement("rect", {
            x: kf ? zf : zf - uf / 2,
            y: Kf ? sf : sf - Cf / 2,
            width: kf ? uf : 2 * uf,
            height: Kf ? Cf : 2 * Cf
          })), !Rf && bf.createElement("clipPath", {
            id: "clipPath-dots-".concat(Bf)
          }, bf.createElement("rect", {
            x: zf - Pf / 2,
            y: sf - Pf / 2,
            width: uf + Pf,
            height: Cf + Pf
          }))) : null, !Tf && this.renderCurve(lf, Bf), this.renderErrorBar(lf, Bf), (Tf || ef) && this.renderDots(lf, Rf, Bf), (!wf || rf) && of.e.renderCallByParent(this.props, Lf))
        }
      }], Ef = [{
        key: "getDerivedStateFromProps",
        value: function(ff, tf) {
          return ff.animationId !== tf.prevAnimationId ? {
            prevAnimationId: ff.animationId,
            curPoints: ff.points,
            prevPoints: tf.curPoints
          } : ff.points !== tf.curPoints ? {
            curPoints: ff.points
          } : null
        }
      }, {
        key: "repeat",
        value: function(ff, tf) {
          for (var If = ff.length % 2 !== 0 ? [].concat(Yf(ff), [0]) : ff, bf = [], ef = 0; ef < tf; ++ef) bf = [].concat(Yf(bf), Yf(If));
          return bf
        }
      }, {
        key: "renderDotItem",
        value: function(ff, tf) {
          var If;
          if (bf.isValidElement(ff)) If = bf.cloneElement(ff, tf);
          else if (nf()(ff)) If = ff(tf);
          else {
            var ef = tf.key,
              Lf = Kf(tf, Of),
              Ef = (0, Df.b)("recharts-line-dot", "boolean" !== typeof ff ? ff.className : "");
            If = bf.createElement(uf.c, lf({
              key: ef
            }, Lf, {
              className: Ef
            }))
          }
          return If
        }
      }], Lf && Sf(If.prototype, Lf), Ef && Sf(If, Ef), Object.defineProperty(If, "prototype", {
        writable: !1
      }), If;
      var If, Lf, Ef
    }(bf.PureComponent);
    yf(hf, "displayName", "Line"), yf(hf, "defaultProps", {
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
      isAnimationActive: !Jf.e.isSsr,
      animateNewValues: !0,
      animationBegin: 0,
      animationDuration: 1500,
      animationEasing: "ease",
      hide: !1,
      label: !1
    }), yf(hf, "getComposedData", (function(ff) {
      var tf = ff.props,
        If = ff.xAxis,
        bf = ff.yAxis,
        ef = ff.xAxisTicks,
        Lf = ff.yAxisTicks,
        nf = ff.dataKey,
        Ef = ff.bandSize,
        df = ff.displayedData,
        sf = ff.offset,
        Df = tf.layout;
      return Qf({
        points: df.map((function(ff, tf) {
          var df = (0, rf.ob)(ff, nf);
          return "horizontal" === Df ? {
            x: (0, rf.F)({
              axis: If,
              ticks: ef,
              bandSize: Ef,
              entry: ff,
              index: tf
            }),
            y: af()(df) ? null : bf.scale(df),
            value: df,
            payload: ff
          } : {
            x: af()(df) ? null : If.scale(df),
            y: (0, rf.F)({
              axis: bf,
              ticks: Lf,
              bandSize: Ef,
              entry: ff,
              index: tf
            }),
            value: df,
            payload: ff
          }
        })),
        layout: Df
      }, sf)
    }))
  },
  8449: (ff, tf, If) => {
    If.d(tf, {
      d: () => Vf
    });
    var bf = If(77),
      ef = If(7419),
      Lf = If.n(ef),
      nf = If(8457),
      Ef = If.n(nf),
      af = If(7222),
      df = If(8118),
      sf = If(8364),
      Df = If(8371),
      zf = If(7313),
      uf = If(8376),
      Xf = If(7572),
      of = If(7579),
      Cf = If(8466);

    function wf(ff) {
      return wf = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ff) {
        return typeof ff
      } : function(ff) {
        return ff && "function" == typeof Symbol && ff.constructor === Symbol && ff !== Symbol.prototype ? "symbol" : typeof ff
      }, wf(ff)
    }

    function Uf(ff, tf) {
      for (var If = 0; If < tf.length; If++) {
        var bf = tf[If];
        bf.enumerable = bf.enumerable || !1, bf.configurable = !0, "value" in bf && (bf.writable = !0), Object.defineProperty(ff, Bf(bf.key), bf)
      }
    }

    function Jf(ff, tf, If) {
      return tf = Tf(tf),
        function(ff, tf) {
          if (tf && ("object" === wf(tf) || "function" === typeof tf)) return tf;
          if (void 0 !== tf) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ff) {
            if (void 0 === ff) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ff
          }(ff)
        }(ff, rf() ? Reflect.construct(tf, If || [], Tf(ff).constructor) : tf.apply(ff, If))
    }

    function rf() {
      try {
        var ff = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ff) {}
      return (rf = function() {
        return !!ff
      })()
    }

    function Tf(ff) {
      return Tf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ff) {
        return ff.__proto__ || Object.getPrototypeOf(ff)
      }, Tf(ff)
    }

    function Of(ff, tf) {
      return Of = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ff, tf) {
        return ff.__proto__ = tf, ff
      }, Of(ff, tf)
    }

    function kf(ff, tf) {
      var If = Object.keys(ff);
      if (Object.getOwnPropertySymbols) {
        var bf = Object.getOwnPropertySymbols(ff);
        tf && (bf = bf.filter((function(tf) {
          return Object.getOwnPropertyDescriptor(ff, tf).enumerable
        }))), If.push.apply(If, bf)
      }
      return If
    }

    function Kf(ff) {
      for (var tf = 1; tf < arguments.length; tf++) {
        var If = null != arguments[tf] ? arguments[tf] : {};
        tf % 2 ? kf(Object(If), !0).forEach((function(tf) {
          lf(ff, tf, If[tf])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ff, Object.getOwnPropertyDescriptors(If)) : kf(Object(If)).forEach((function(tf) {
          Object.defineProperty(ff, tf, Object.getOwnPropertyDescriptor(If, tf))
        }))
      }
      return ff
    }

    function lf(ff, tf, If) {
      return (tf = Bf(tf)) in ff ? Object.defineProperty(ff, tf, {
        value: If,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ff[tf] = If, ff
    }

    function Bf(ff) {
      var tf = function(ff, tf) {
        if ("object" != wf(ff) || !ff) return ff;
        var If = ff[Symbol.toPrimitive];
        if (void 0 !== If) {
          var bf = If.call(ff, tf || "default");
          if ("object" != wf(bf)) return bf;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === tf ? String : Number)(ff)
      }(ff, "string");
      return "symbol" == wf(tf) ? tf : tf + ""
    }

    function Qf(ff, tf) {
      return function(ff) {
        if (Array.isArray(ff)) return ff
      }(ff) || function(ff, tf) {
        var If = null == ff ? null : "undefined" != typeof Symbol && ff[Symbol.iterator] || ff["@@iterator"];
        if (null != If) {
          var bf, ef, Lf, nf, Ef = [],
            af = !0,
            df = !1;
          try {
            if (Lf = (If = If.call(ff)).next, 0 === tf) {
              if (Object(If) !== If) return;
              af = !1
            } else
              for (; !(af = (bf = Lf.call(If)).done) && (Ef.push(bf.value), Ef.length !== tf); af = !0);
          } catch (ff) {
            df = !0, ef = ff
          } finally {
            try {
              if (!af && null != If.return && (nf = If.return(), Object(nf) !== nf)) return
            } finally {
              if (df) throw ef
            }
          }
          return Ef
        }
      }(ff, tf) || function(ff, tf) {
        if (!ff) return;
        if ("string" === typeof ff) return Yf(ff, tf);
        var If = Object.prototype.toString.call(ff).slice(8, -1);
        "Object" === If && ff.constructor && (If = ff.constructor.name);
        if ("Map" === If || "Set" === If) return Array.from(ff);
        if ("Arguments" === If || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(If)) return Yf(ff, tf)
      }(ff, tf) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Yf(ff, tf) {
      (null == tf || tf > ff.length) && (tf = ff.length);
      for (var If = 0, bf = new Array(tf); If < tf; If++) bf[If] = ff[If];
      return bf
    }

    function Af() {
      return Af = Object.assign ? Object.assign.bind() : function(ff) {
        for (var tf = 1; tf < arguments.length; tf++) {
          var If = arguments[tf];
          for (var bf in If) Object.prototype.hasOwnProperty.call(If, bf) && (ff[bf] = If[bf])
        }
        return ff
      }, Af.apply(this, arguments)
    }

    function Sf(ff) {
      var tf = ff.x,
        If = ff.y,
        ef = ff.segment,
        nf = ff.xAxisId,
        wf = ff.yAxisId,
        Uf = ff.shape,
        Jf = ff.className,
        rf = ff.alwaysShow,
        Tf = (0, Cf.i)(),
        Of = (0, Cf.o)(nf),
        kf = (0, Cf.r)(wf),
        lf = (0, Cf.n)();
      if (!Tf || !lf) return null;
      (0, Xf.b)(void 0 === rf, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.');
      var Bf = function(ff, tf, If, bf, ef, Lf, nf, af, df) {
        var sf = ef.x,
          zf = ef.y,
          uf = ef.width,
          Xf = ef.height;
        if (If) {
          var of = df.y, Cf = ff.y.apply(of, {
            position: Lf
          });
          if ((0, Df.e)(df, "discard") && !ff.y.isInRange(Cf)) return null;
          var wf = [{
            x: sf + uf,
            y: Cf
          }, {
            x: sf,
            y: Cf
          }];
          return "left" === af ? wf.reverse() : wf
        }
        if (tf) {
          var Uf = df.x,
            Jf = ff.x.apply(Uf, {
              position: Lf
            });
          if ((0, Df.e)(df, "discard") && !ff.x.isInRange(Jf)) return null;
          var rf = [{
            x: Jf,
            y: zf + Xf
          }, {
            x: Jf,
            y: zf
          }];
          return "top" === nf ? rf.reverse() : rf
        }
        if (bf) {
          var Tf = df.segment.map((function(tf) {
            return ff.apply(tf, {
              position: Lf
            })
          }));
          return (0, Df.e)(df, "discard") && Ef()(Tf, (function(tf) {
            return !ff.isInRange(tf)
          })) ? null : Tf
        }
        return null
      }((0, uf.d)({
        x: Of.scale,
        y: kf.scale
      }), (0, zf.y)(tf), (0, zf.y)(If), ef && 2 === ef.length, lf, ff.position, Of.orientation, kf.orientation, ff);
      if (!Bf) return null;
      var Yf = Qf(Bf, 2),
        Sf = Yf[0],
        Vf = Sf.x,
        jf = Sf.y,
        Rf = Yf[1],
        Pf = Rf.x,
        yf = Rf.y,
        mf = Kf(Kf({
          clipPath: (0, Df.e)(ff, "hidden") ? "url(#".concat(Tf, ")") : void 0
        }, (0, of.e)(ff, !0)), {}, {
          x1: Vf,
          y1: jf,
          x2: Pf,
          y2: yf
        });
      return bf.createElement(df.e, {
        className: (0, af.b)("recharts-reference-line", Jf)
      }, function(ff, tf) {
        return bf.isValidElement(ff) ? bf.cloneElement(ff, tf) : Lf()(ff) ? ff(tf) : bf.createElement("line", Af({}, tf, {
          className: "recharts-reference-line-line"
        }))
      }(Uf, mf), sf.c.renderCallByParent(ff, (0, uf.j)({
        x1: Vf,
        y1: jf,
        x2: Pf,
        y2: yf
      })))
    }
    var Vf = function(ff) {
      function tf() {
        return function(ff, tf) {
          if (!(ff instanceof tf)) throw new TypeError("Cannot call a class as a function")
        }(this, tf), Jf(this, tf, arguments)
      }
      return function(ff, tf) {
        if ("function" !== typeof tf && null !== tf) throw new TypeError("Super expression must either be null or a function");
        ff.prototype = Object.create(tf && tf.prototype, {
          constructor: {
            value: ff,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ff, "prototype", {
          writable: !1
        }), tf && Of(ff, tf)
      }(tf, ff), If = tf, (ef = [{
        key: "render",
        value: function() {
          return bf.createElement(Sf, this.props)
        }
      }]) && Uf(If.prototype, ef), Lf && Uf(If, Lf), Object.defineProperty(If, "prototype", {
        writable: !1
      }), If;
      var If, ef, Lf
    }(bf.Component);
    lf(Vf, "displayName", "ReferenceLine"), lf(Vf, "defaultProps", {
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
  8506: (ff, tf, If) => {
    If.d(tf, {
      d: () => Uf
    });
    var bf = If(77),
      ef = If(7222),
      Lf = If(8466),
      nf = If(8512),
      Ef = If(8278);

    function af(ff) {
      return af = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ff) {
        return typeof ff
      } : function(ff) {
        return ff && "function" == typeof Symbol && ff.constructor === Symbol && ff !== Symbol.prototype ? "symbol" : typeof ff
      }, af(ff)
    }

    function df(ff, tf) {
      for (var If = 0; If < tf.length; If++) {
        var bf = tf[If];
        bf.enumerable = bf.enumerable || !1, bf.configurable = !0, "value" in bf && (bf.writable = !0), Object.defineProperty(ff, of(bf.key), bf)
      }
    }

    function sf(ff, tf, If) {
      return tf = zf(tf),
        function(ff, tf) {
          if (tf && ("object" === af(tf) || "function" === typeof tf)) return tf;
          if (void 0 !== tf) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ff) {
            if (void 0 === ff) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ff
          }(ff)
        }(ff, Df() ? Reflect.construct(tf, If || [], zf(ff).constructor) : tf.apply(ff, If))
    }

    function Df() {
      try {
        var ff = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ff) {}
      return (Df = function() {
        return !!ff
      })()
    }

    function zf(ff) {
      return zf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ff) {
        return ff.__proto__ || Object.getPrototypeOf(ff)
      }, zf(ff)
    }

    function uf(ff, tf) {
      return uf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ff, tf) {
        return ff.__proto__ = tf, ff
      }, uf(ff, tf)
    }

    function Xf(ff, tf, If) {
      return (tf = of(tf)) in ff ? Object.defineProperty(ff, tf, {
        value: If,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ff[tf] = If, ff
    }

    function of(ff) {
      var tf = function(ff, tf) {
        if ("object" != af(ff) || !ff) return ff;
        var If = ff[Symbol.toPrimitive];
        if (void 0 !== If) {
          var bf = If.call(ff, tf || "default");
          if ("object" != af(bf)) return bf;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === tf ? String : Number)(ff)
      }(ff, "string");
      return "symbol" == af(tf) ? tf : tf + ""
    }

    function Cf() {
      return Cf = Object.assign ? Object.assign.bind() : function(ff) {
        for (var tf = 1; tf < arguments.length; tf++) {
          var If = arguments[tf];
          for (var bf in If) Object.prototype.hasOwnProperty.call(If, bf) && (ff[bf] = If[bf])
        }
        return ff
      }, Cf.apply(this, arguments)
    }

    function wf(ff) {
      var tf = ff.xAxisId,
        If = (0, Lf.h)(),
        af = (0, Lf.f)(),
        df = (0, Lf.o)(tf);
      return null == df ? null : bf.createElement(nf.b, Cf({}, df, {
        className: (0, ef.b)("recharts-".concat(df.axisType, " ").concat(df.axisType), df.className),
        viewBox: {
          x: 0,
          y: 0,
          width: If,
          height: af
        },
        ticksGenerator: function(ff) {
          return (0, Ef.fb)(ff, !0)
        }
      }))
    }
    var Uf = function(ff) {
      function tf() {
        return function(ff, tf) {
          if (!(ff instanceof tf)) throw new TypeError("Cannot call a class as a function")
        }(this, tf), sf(this, tf, arguments)
      }
      return function(ff, tf) {
        if ("function" !== typeof tf && null !== tf) throw new TypeError("Super expression must either be null or a function");
        ff.prototype = Object.create(tf && tf.prototype, {
          constructor: {
            value: ff,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ff, "prototype", {
          writable: !1
        }), tf && uf(ff, tf)
      }(tf, ff), If = tf, (ef = [{
        key: "render",
        value: function() {
          return bf.createElement(wf, this.props)
        }
      }]) && df(If.prototype, ef), Lf && df(If, Lf), Object.defineProperty(If, "prototype", {
        writable: !1
      }), If;
      var If, ef, Lf
    }(bf.Component);
    Xf(Uf, "displayName", "XAxis"), Xf(Uf, "defaultProps", {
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
  8520: (ff, tf, If) => {
    If.d(tf, {
      e: () => Uf
    });
    var bf = If(77),
      ef = If(7222),
      Lf = If(8466),
      nf = If(8512),
      Ef = If(8278);

    function af(ff) {
      return af = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ff) {
        return typeof ff
      } : function(ff) {
        return ff && "function" == typeof Symbol && ff.constructor === Symbol && ff !== Symbol.prototype ? "symbol" : typeof ff
      }, af(ff)
    }

    function df(ff, tf) {
      for (var If = 0; If < tf.length; If++) {
        var bf = tf[If];
        bf.enumerable = bf.enumerable || !1, bf.configurable = !0, "value" in bf && (bf.writable = !0), Object.defineProperty(ff, of(bf.key), bf)
      }
    }

    function sf(ff, tf, If) {
      return tf = zf(tf),
        function(ff, tf) {
          if (tf && ("object" === af(tf) || "function" === typeof tf)) return tf;
          if (void 0 !== tf) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ff) {
            if (void 0 === ff) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ff
          }(ff)
        }(ff, Df() ? Reflect.construct(tf, If || [], zf(ff).constructor) : tf.apply(ff, If))
    }

    function Df() {
      try {
        var ff = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ff) {}
      return (Df = function() {
        return !!ff
      })()
    }

    function zf(ff) {
      return zf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ff) {
        return ff.__proto__ || Object.getPrototypeOf(ff)
      }, zf(ff)
    }

    function uf(ff, tf) {
      return uf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ff, tf) {
        return ff.__proto__ = tf, ff
      }, uf(ff, tf)
    }

    function Xf(ff, tf, If) {
      return (tf = of(tf)) in ff ? Object.defineProperty(ff, tf, {
        value: If,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ff[tf] = If, ff
    }

    function of(ff) {
      var tf = function(ff, tf) {
        if ("object" != af(ff) || !ff) return ff;
        var If = ff[Symbol.toPrimitive];
        if (void 0 !== If) {
          var bf = If.call(ff, tf || "default");
          if ("object" != af(bf)) return bf;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === tf ? String : Number)(ff)
      }(ff, "string");
      return "symbol" == af(tf) ? tf : tf + ""
    }

    function Cf() {
      return Cf = Object.assign ? Object.assign.bind() : function(ff) {
        for (var tf = 1; tf < arguments.length; tf++) {
          var If = arguments[tf];
          for (var bf in If) Object.prototype.hasOwnProperty.call(If, bf) && (ff[bf] = If[bf])
        }
        return ff
      }, Cf.apply(this, arguments)
    }
    var wf = function(ff) {
        var tf = ff.yAxisId,
          If = (0, Lf.h)(),
          af = (0, Lf.f)(),
          df = (0, Lf.r)(tf);
        return null == df ? null : bf.createElement(nf.b, Cf({}, df, {
          className: (0, ef.b)("recharts-".concat(df.axisType, " ").concat(df.axisType), df.className),
          viewBox: {
            x: 0,
            y: 0,
            width: If,
            height: af
          },
          ticksGenerator: function(ff) {
            return (0, Ef.fb)(ff, !0)
          }
        }))
      },
      Uf = function(ff) {
        function tf() {
          return function(ff, tf) {
            if (!(ff instanceof tf)) throw new TypeError("Cannot call a class as a function")
          }(this, tf), sf(this, tf, arguments)
        }
        return function(ff, tf) {
          if ("function" !== typeof tf && null !== tf) throw new TypeError("Super expression must either be null or a function");
          ff.prototype = Object.create(tf && tf.prototype, {
            constructor: {
              value: ff,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(ff, "prototype", {
            writable: !1
          }), tf && uf(ff, tf)
        }(tf, ff), If = tf, (ef = [{
          key: "render",
          value: function() {
            return bf.createElement(wf, this.props)
          }
        }]) && df(If.prototype, ef), Lf && df(If, Lf), Object.defineProperty(If, "prototype", {
          writable: !1
        }), If;
        var If, ef, Lf
      }(bf.Component);
    Xf(Uf, "displayName", "YAxis"), Xf(Uf, "defaultProps", {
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
  8515: (ff, tf, If) => {
    If.d(tf, {
      e: () => of
    });
    var bf = If(7419),
      ef = If.n(bf),
      Lf = If(7313),
      nf = If(8273),
      Ef = If(8130),
      af = If(8376);

    function df(ff, tf, If) {
      if (tf < 1) return [];
      if (1 === tf && void 0 === If) return ff;
      for (var bf = [], ef = 0; ef < ff.length; ef += tf) {
        if (void 0 !== If && !0 !== If(ff[ef])) return;
        bf.push(ff[ef])
      }
      return bf
    }

    function sf(ff, tf, If, bf, ef) {
      if (ff * tf < ff * bf || ff * tf > ff * ef) return !1;
      var Lf = If();
      return ff * (tf - ff * Lf / 2 - bf) >= 0 && ff * (tf + ff * Lf / 2 - ef) <= 0
    }

    function Df(ff) {
      return Df = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ff) {
        return typeof ff
      } : function(ff) {
        return ff && "function" == typeof Symbol && ff.constructor === Symbol && ff !== Symbol.prototype ? "symbol" : typeof ff
      }, Df(ff)
    }

    function zf(ff, tf) {
      var If = Object.keys(ff);
      if (Object.getOwnPropertySymbols) {
        var bf = Object.getOwnPropertySymbols(ff);
        tf && (bf = bf.filter((function(tf) {
          return Object.getOwnPropertyDescriptor(ff, tf).enumerable
        }))), If.push.apply(If, bf)
      }
      return If
    }

    function uf(ff) {
      for (var tf = 1; tf < arguments.length; tf++) {
        var If = null != arguments[tf] ? arguments[tf] : {};
        tf % 2 ? zf(Object(If), !0).forEach((function(tf) {
          Xf(ff, tf, If[tf])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ff, Object.getOwnPropertyDescriptors(If)) : zf(Object(If)).forEach((function(tf) {
          Object.defineProperty(ff, tf, Object.getOwnPropertyDescriptor(If, tf))
        }))
      }
      return ff
    }

    function Xf(ff, tf, If) {
      return (tf = function(ff) {
        var tf = function(ff, tf) {
          if ("object" != Df(ff) || !ff) return ff;
          var If = ff[Symbol.toPrimitive];
          if (void 0 !== If) {
            var bf = If.call(ff, tf || "default");
            if ("object" != Df(bf)) return bf;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === tf ? String : Number)(ff)
        }(ff, "string");
        return "symbol" == Df(tf) ? tf : tf + ""
      }(tf)) in ff ? Object.defineProperty(ff, tf, {
        value: If,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ff[tf] = If, ff
    }

    function of(ff, tf, If) {
      var bf = ff.tD,
        Df = ff.ticks,
        zf = ff.viewBox,
        Xf = ff.minTickGap,
        of = ff.orientation,
        Cf = ff.interval,
        wf = ff.tickFormatter,
        Uf = ff.unit,
        Jf = ff.angle;
      if (!Df || !Df.length || !bf) return [];
      if ((0, Lf.B)(Cf) || Ef.e.isSsr) return function(ff, tf) {
        return df(ff, tf + 1)
      }(Df, "number" === typeof Cf && (0, Lf.B)(Cf) ? Cf : 0);
      var rf = [],
        Tf = "top" === of || "bottom" === of ? "width" : "height",
        Of = Uf && "width" === Tf ? (0, nf.f)(Uf, {
          fontSize: tf,
          letterSpacing: If
        }) : {
          width: 0,
          height: 0
        },
        kf = function(ff, bf) {
          var Lf = ef()(wf) ? wf(ff.value, bf) : ff.value;
          return "width" === Tf ? function(ff, tf, If) {
            var bf = {
              width: ff.width + tf.width,
              height: ff.height + tf.height
            };
            return (0, af.i)(bf, If)
          }((0, nf.f)(Lf, {
            fontSize: tf,
            letterSpacing: If
          }), Of, Jf) : (0, nf.f)(Lf, {
            fontSize: tf,
            letterSpacing: If
          })[Tf]
        },
        Kf = Df.length >= 2 ? (0, Lf.D)(Df[1].coordinate - Df[0].coordinate) : 1,
        lf = function(ff, tf, If) {
          var bf = "width" === If,
            ef = ff.x,
            Lf = ff.y,
            nf = ff.width,
            Ef = ff.height;
          return 1 === tf ? {
            start: bf ? ef : Lf,
            end: bf ? ef + nf : Lf + Ef
          } : {
            start: bf ? ef + nf : Lf + Ef,
            end: bf ? ef : Lf
          }
        }(zf, Kf, Tf);
      return "equidistantPreserveStart" === Cf ? function(ff, tf, If, bf, ef) {
        for (var Lf, nf = (bf || []).slice(), Ef = tf.start, af = tf.end, Df = 0, zf = 1, uf = Ef, Xf = function() {
            var tf = null === bf || void 0 === bf ? void 0 : bf[Df];
            if (void 0 === tf) return {
              v: df(bf, zf)
            };
            var Lf, nf = Df,
              Xf = function() {
                return void 0 === Lf && (Lf = If(tf, nf)), Lf
              },
              of = tf.coordinate,
              Cf = 0 === Df || sf(ff, of, Xf, uf, af);
            Cf || (Df = 0, uf = Ef, zf += 1), Cf && (uf = of + ff * (Xf() / 2 + ef), Df += zf)
          }; zf <= nf.length;)
          if (Lf = Xf()) return Lf.v;
        return []
      }(Kf, lf, kf, Df, Xf) : (rf = "preserveStart" === Cf || "preserveStartEnd" === Cf ? function(ff, tf, If, bf, ef, Lf) {
        var nf = (bf || []).slice(),
          Ef = nf.length,
          af = tf.start,
          df = tf.end;
        if (Lf) {
          var Df = bf[Ef - 1],
            zf = If(Df, Ef - 1),
            Xf = ff * (Df.coordinate + ff * zf / 2 - df);
          nf[Ef - 1] = Df = uf(uf({}, Df), {}, {
            tickCoord: Xf > 0 ? Df.coordinate - Xf * ff : Df.coordinate
          }), sf(ff, Df.tickCoord, (function() {
            return zf
          }), af, df) && (df = Df.tickCoord - ff * (zf / 2 + ef), nf[Ef - 1] = uf(uf({}, Df), {}, {
            isShow: !0
          }))
        }
        for (var of = Lf ? Ef - 1 : Ef, Cf = function(tf) {
            var bf, Lf = nf[tf],
              Ef = function() {
                return void 0 === bf && (bf = If(Lf, tf)), bf
              };
            if (0 === tf) {
              var Df = ff * (Lf.coordinate - ff * Ef() / 2 - af);
              nf[tf] = Lf = uf(uf({}, Lf), {}, {
                tickCoord: Df < 0 ? Lf.coordinate - Df * ff : Lf.coordinate
              })
            } else nf[tf] = Lf = uf(uf({}, Lf), {}, {
              tickCoord: Lf.coordinate
            });
            sf(ff, Lf.tickCoord, Ef, af, df) && (af = Lf.tickCoord + ff * (Ef() / 2 + ef), nf[tf] = uf(uf({}, Lf), {}, {
              isShow: !0
            }))
          }, wf = 0; wf < of; wf++) Cf(wf);
        return nf
      }(Kf, lf, kf, Df, Xf, "preserveStartEnd" === Cf) : function(ff, tf, If, bf, ef) {
        for (var Lf = (bf || []).slice(), nf = Lf.length, Ef = tf.start, af = tf.end, df = function(tf) {
            var bf, df = Lf[tf],
              Df = function() {
                return void 0 === bf && (bf = If(df, tf)), bf
              };
            if (tf === nf - 1) {
              var zf = ff * (df.coordinate + ff * Df() / 2 - af);
              Lf[tf] = df = uf(uf({}, df), {}, {
                tickCoord: zf > 0 ? df.coordinate - zf * ff : df.coordinate
              })
            } else Lf[tf] = df = uf(uf({}, df), {}, {
              tickCoord: df.coordinate
            });
            sf(ff, df.tickCoord, Df, Ef, af) && (af = df.tickCoord - ff * (Df() / 2 + ef), Lf[tf] = uf(uf({}, df), {}, {
              isShow: !0
            }))
          }, Df = nf - 1; Df >= 0; Df--) df(Df);
        return Lf
      }(Kf, lf, kf, Df, Xf), rf.filter((function(ff) {
        return ff.isShow
      })))
    }
  },
  8530: (ff, tf, If) => {
    If.d(tf, {
      c: () => af
    });
    var bf = If(7616),
      ef = If(8406),
      Lf = If(8506),
      nf = If(8520),
      Ef = If(8376),
      af = (0, bf.c)({
        chartName: "BarChart",
        GraphicalChild: ef.b,
        defaultTooltipEventType: "axis",
        validateTooltipEventTypes: ["axis", "item"],
        axisComponents: [{
          axisType: "xAxis",
          AxisComp: Lf.d
        }, {
          axisType: "yAxis",
          AxisComp: nf.e
        }],
        formatAxisMap: Ef.e
      })
  },
  7610: (ff, tf, If) => {
    If.d(tf, {
      e: () => nt
    });
    var bf = If(7616),
      ef = If(8495),
      Lf = If(8406),
      nf = If(8501),
      Ef = If(77),
      af = If(8264),
      df = If(7564),
      sf = If.n(df),
      Df = If(8341),
      zf = If.n(Df),
      uf = If(7419),
      Xf = If.n(uf),
      of = If(7222),
      Cf = If(8118),
      wf = If(8415),
      Uf = If(7579),
      Jf = If(8130);

    function rf(ff) {
      return rf = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ff) {
        return typeof ff
      } : function(ff) {
        return ff && "function" == typeof Symbol && ff.constructor === Symbol && ff !== Symbol.prototype ? "symbol" : typeof ff
      }, rf(ff)
    }

    function Tf(ff, tf) {
      for (var If = 0; If < tf.length; If++) {
        var bf = tf[If];
        bf.enumerable = bf.enumerable || !1, bf.configurable = !0, "value" in bf && (bf.writable = !0), Object.defineProperty(ff, Qf(bf.key), bf)
      }
    }

    function Of(ff, tf, If) {
      return tf = Kf(tf),
        function(ff, tf) {
          if (tf && ("object" === rf(tf) || "function" === typeof tf)) return tf;
          if (void 0 !== tf) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ff) {
            if (void 0 === ff) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ff
          }(ff)
        }(ff, kf() ? Reflect.construct(tf, If || [], Kf(ff).constructor) : tf.apply(ff, If))
    }

    function kf() {
      try {
        var ff = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ff) {}
      return (kf = function() {
        return !!ff
      })()
    }

    function Kf(ff) {
      return Kf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ff) {
        return ff.__proto__ || Object.getPrototypeOf(ff)
      }, Kf(ff)
    }

    function lf(ff, tf) {
      return lf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ff, tf) {
        return ff.__proto__ = tf, ff
      }, lf(ff, tf)
    }

    function Bf(ff, tf, If) {
      return (tf = Qf(tf)) in ff ? Object.defineProperty(ff, tf, {
        value: If,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ff[tf] = If, ff
    }

    function Qf(ff) {
      var tf = function(ff, tf) {
        if ("object" != rf(ff) || !ff) return ff;
        var If = ff[Symbol.toPrimitive];
        if (void 0 !== If) {
          var bf = If.call(ff, tf || "default");
          if ("object" != rf(bf)) return bf;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === tf ? String : Number)(ff)
      }(ff, "string");
      return "symbol" == rf(tf) ? tf : tf + ""
    }
    var Yf = function(ff) {
      function tf() {
        return function(ff, tf) {
          if (!(ff instanceof tf)) throw new TypeError("Cannot call a class as a function")
        }(this, tf), Of(this, tf, arguments)
      }
      return function(ff, tf) {
        if ("function" !== typeof tf && null !== tf) throw new TypeError("Super expression must either be null or a function");
        ff.prototype = Object.create(tf && tf.prototype, {
          constructor: {
            value: ff,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ff, "prototype", {
          writable: !1
        }), tf && lf(ff, tf)
      }(tf, ff), If = tf, (bf = [{
        key: "render",
        value: function() {
          return null
        }
      }]) && Tf(If.prototype, bf), ef && Tf(If, ef), Object.defineProperty(If, "prototype", {
        writable: !1
      }), If;
      var If, bf, ef
    }(Ef.Component);
    Bf(Yf, "displayName", "ZAxis"), Bf(Yf, "defaultProps", {
      zAxisId: 0,
      range: [64, 64],
      scale: "auto",
      type: "number"
    });
    var Af = If(8489),
      Sf = If(8350),
      Vf = If(8413),
      jf = If(7313),
      Rf = If(8278),
      Pf = If(7603),
      yf = If(8194),
      mf = If(8429),
      hf = ["option", "isActive"];

    function vf() {
      return vf = Object.assign ? Object.assign.bind() : function(ff) {
        for (var tf = 1; tf < arguments.length; tf++) {
          var If = arguments[tf];
          for (var bf in If) Object.prototype.hasOwnProperty.call(If, bf) && (ff[bf] = If[bf])
        }
        return ff
      }, vf.apply(this, arguments)
    }

    function Nf(ff, tf) {
      if (null == ff) return {};
      var If, bf, ef = function(ff, tf) {
        if (null == ff) return {};
        var If = {};
        for (var bf in ff)
          if (Object.prototype.hasOwnProperty.call(ff, bf)) {
            if (tf.indexOf(bf) >= 0) continue;
            If[bf] = ff[bf]
          } return If
      }(ff, tf);
      if (Object.getOwnPropertySymbols) {
        var Lf = Object.getOwnPropertySymbols(ff);
        for (bf = 0; bf < Lf.length; bf++) If = Lf[bf], tf.indexOf(If) >= 0 || Object.prototype.propertyIsEnumerable.call(ff, If) && (ef[If] = ff[If])
      }
      return ef
    }

    function Gf(ff) {
      var tf = ff.option,
        If = ff.isActive,
        bf = Nf(ff, hf);
      return "string" === typeof tf ? Ef.createElement(mf.c, vf({
        option: Ef.createElement(yf.e, vf({
          type: tf
        }, bf)),
        isActive: If,
        shapeType: "symbols"
      }, bf)) : Ef.createElement(mf.c, vf({
        option: tf,
        isActive: If,
        shapeType: "symbols"
      }, bf))
    }

    function Zf(ff) {
      return Zf = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ff) {
        return typeof ff
      } : function(ff) {
        return ff && "function" == typeof Symbol && ff.constructor === Symbol && ff !== Symbol.prototype ? "symbol" : typeof ff
      }, Zf(ff)
    }

    function xf() {
      return xf = Object.assign ? Object.assign.bind() : function(ff) {
        for (var tf = 1; tf < arguments.length; tf++) {
          var If = arguments[tf];
          for (var bf in If) Object.prototype.hasOwnProperty.call(If, bf) && (ff[bf] = If[bf])
        }
        return ff
      }, xf.apply(this, arguments)
    }

    function Mf(ff, tf) {
      var If = Object.keys(ff);
      if (Object.getOwnPropertySymbols) {
        var bf = Object.getOwnPropertySymbols(ff);
        tf && (bf = bf.filter((function(tf) {
          return Object.getOwnPropertyDescriptor(ff, tf).enumerable
        }))), If.push.apply(If, bf)
      }
      return If
    }

    function Wf(ff) {
      for (var tf = 1; tf < arguments.length; tf++) {
        var If = null != arguments[tf] ? arguments[tf] : {};
        tf % 2 ? Mf(Object(If), !0).forEach((function(tf) {
          ft(ff, tf, If[tf])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ff, Object.getOwnPropertyDescriptors(If)) : Mf(Object(If)).forEach((function(tf) {
          Object.defineProperty(ff, tf, Object.getOwnPropertyDescriptor(If, tf))
        }))
      }
      return ff
    }

    function qf(ff, tf) {
      for (var If = 0; If < tf.length; If++) {
        var bf = tf[If];
        bf.enumerable = bf.enumerable || !1, bf.configurable = !0, "value" in bf && (bf.writable = !0), Object.defineProperty(ff, tt(bf.key), bf)
      }
    }

    function gf(ff, tf, If) {
      return tf = Ff(tf),
        function(ff, tf) {
          if (tf && ("object" === Zf(tf) || "function" === typeof tf)) return tf;
          if (void 0 !== tf) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ff) {
            if (void 0 === ff) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ff
          }(ff)
        }(ff, pf() ? Reflect.construct(tf, If || [], Ff(ff).constructor) : tf.apply(ff, If))
    }

    function pf() {
      try {
        var ff = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ff) {}
      return (pf = function() {
        return !!ff
      })()
    }

    function Ff(ff) {
      return Ff = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ff) {
        return ff.__proto__ || Object.getPrototypeOf(ff)
      }, Ff(ff)
    }

    function Hf(ff, tf) {
      return Hf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ff, tf) {
        return ff.__proto__ = tf, ff
      }, Hf(ff, tf)
    }

    function ft(ff, tf, If) {
      return (tf = tt(tf)) in ff ? Object.defineProperty(ff, tf, {
        value: If,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ff[tf] = If, ff
    }

    function tt(ff) {
      var tf = function(ff, tf) {
        if ("object" != Zf(ff) || !ff) return ff;
        var If = ff[Symbol.toPrimitive];
        if (void 0 !== If) {
          var bf = If.call(ff, tf || "default");
          if ("object" != Zf(bf)) return bf;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === tf ? String : Number)(ff)
      }(ff, "string");
      return "symbol" == Zf(tf) ? tf : tf + ""
    }
    var It = function(ff) {
      function tf() {
        var ff;
        ! function(ff, tf) {
          if (!(ff instanceof tf)) throw new TypeError("Cannot call a class as a function")
        }(this, tf);
        for (var If = arguments.length, bf = new Array(If), ef = 0; ef < If; ef++) bf[ef] = arguments[ef];
        return ft(ff = gf(this, tf, [].concat(bf)), "state", {
          isAnimationFinished: !1
        }), ft(ff, "handleAnimationEnd", (function() {
          ff.setState({
            isAnimationFinished: !0
          })
        })), ft(ff, "handleAnimationStart", (function() {
          ff.setState({
            isAnimationFinished: !1
          })
        })), ft(ff, "id", (0, jf.E)("recharts-scatter-")), ff
      }
      return function(ff, tf) {
        if ("function" !== typeof tf && null !== tf) throw new TypeError("Super expression must either be null or a function");
        ff.prototype = Object.create(tf && tf.prototype, {
          constructor: {
            value: ff,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ff, "prototype", {
          writable: !1
        }), tf && Hf(ff, tf)
      }(tf, ff), If = tf, bf = [{
        key: "renderSymbolsStatically",
        value: function(ff) {
          var tf = this,
            If = this.props,
            bf = If.shape,
            ef = If.activeShape,
            Lf = If.activeIndex,
            nf = (0, Uf.e)(this.props, !1);
          return ff.map((function(ff, If) {
            var af = Lf === If,
              df = af ? ef : bf,
              sf = Wf(Wf({}, nf), ff);
            return Ef.createElement(Cf.e, xf({
              className: "recharts-scatter-symbol",
              key: "symbol-".concat(null === ff || void 0 === ff ? void 0 : ff.cx, "-").concat(null === ff || void 0 === ff ? void 0 : ff.cy, "-").concat(null === ff || void 0 === ff ? void 0 : ff.size, "-").concat(If)
            }, (0, Pf.o)(tf.props, ff, If), {
              role: "img"
            }), Ef.createElement(Gf, xf({
              option: df,
              isActive: af,
              key: "symbol-".concat(If)
            }, sf)))
          }))
        }
      }, {
        key: "renderSymbolsWithAnimation",
        value: function() {
          var ff = this,
            tf = this.props,
            If = tf.points,
            bf = tf.isAnimationActive,
            ef = tf.animationBegin,
            Lf = tf.animationDuration,
            nf = tf.animationEasing,
            df = tf.animationId,
            sf = this.state.prevPoints;
          return Ef.createElement(af.d, {
            xs: ef,
            duration: Lf,
            isActive: bf,
            easing: nf,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "pie-".concat(df),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(tf) {
            var bf = tf.t,
              ef = If.map((function(ff, tf) {
                var If = sf && sf[tf];
                if (If) {
                  var ef = (0, jf.s)(If.cx, ff.cx),
                    Lf = (0, jf.s)(If.cy, ff.cy),
                    nf = (0, jf.s)(If.size, ff.size);
                  return Wf(Wf({}, ff), {}, {
                    cx: ef(bf),
                    cy: Lf(bf),
                    size: nf(bf)
                  })
                }
                var Ef = (0, jf.s)(0, ff.size);
                return Wf(Wf({}, ff), {}, {
                  size: Ef(bf)
                })
              }));
            return Ef.createElement(Cf.e, null, ff.renderSymbolsStatically(ef))
          }))
        }
      }, {
        key: "renderSymbols",
        value: function() {
          var ff = this.props,
            tf = ff.points,
            If = ff.isAnimationActive,
            bf = this.state.prevPoints;
          return !(If && tf && tf.length) || bf && zf()(bf, tf) ? this.renderSymbolsStatically(tf) : this.renderSymbolsWithAnimation()
        }
      }, {
        key: "renderErrorBar",
        value: function() {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var ff = this.props,
            tf = ff.points,
            If = ff.xAxis,
            bf = ff.yAxis,
            ef = ff.children,
            Lf = (0, Uf.f)(ef, Sf.d);
          return Lf ? Lf.map((function(ff, ef) {
            var Lf = ff.props,
              nf = Lf.direction,
              af = Lf.dataKey;
            return Ef.cloneElement(ff, {
              key: "".concat(nf, "-").concat(af, "-").concat(tf[ef]),
              data: tf,
              xAxis: If,
              yAxis: bf,
              layout: "x" === nf ? "vertical" : "horizontal",
              dataPointFormatter: function(ff, tf) {
                return {
                  x: ff.cx,
                  y: ff.cy,
                  value: "x" === nf ? +ff.node.x : +ff.node.y,
                  errorVal: (0, Rf.ob)(ff, tf)
                }
              }
            })
          })) : null
        }
      }, {
        key: "renderLine",
        value: function() {
          var ff, tf, If = this.props,
            bf = If.points,
            ef = If.line,
            Lf = If.lineType,
            nf = If.lineJointType,
            af = (0, Uf.e)(this.props, !1),
            df = (0, Uf.e)(ef, !1);
          if ("joint" === Lf) ff = bf.map((function(ff) {
            return {
              x: ff.cx,
              y: ff.cy
            }
          }));
          else if ("fitting" === Lf) {
            var sf = (0, jf.l)(bf),
              Df = sf.xmin,
              zf = sf.xmax,
              uf = sf.a,
              of = sf.b,
              wf = function(ff) {
                return uf * ff + of
              };
            ff = [{
              x: Df,
              y: wf(Df)
            }, {
              x: zf,
              y: wf(zf)
            }]
          }
          var Jf = Wf(Wf(Wf({}, af), {}, {
            fill: "none",
            stroke: af && af.fill
          }, df), {}, {
            points: ff
          });
          return tf = Ef.isValidElement(ef) ? Ef.cloneElement(ef, Jf) : Xf()(ef) ? ef(Jf) : Ef.createElement(Af.c, xf({}, Jf, {
            type: nf
          })), Ef.createElement(Cf.e, {
            className: "recharts-scatter-line",
            key: "recharts-scatter-line"
          }, tf)
        }
      }, {
        key: "render",
        value: function() {
          var ff = this.props,
            tf = ff.hide,
            If = ff.points,
            bf = ff.line,
            ef = ff.className,
            Lf = ff.xAxis,
            nf = ff.yAxis,
            af = ff.left,
            df = ff.top,
            Df = ff.width,
            zf = ff.height,
            uf = ff.id,
            Xf = ff.isAnimationActive;
          if (tf || !If || !If.length) return null;
          var Uf = this.state.isAnimationFinished,
            Jf = (0, of.b)("recharts-scatter", ef),
            rf = Lf && Lf.allowDataOverflow,
            Tf = nf && nf.allowDataOverflow,
            Of = rf || Tf,
            kf = sf()(uf) ? this.id : uf;
          return Ef.createElement(Cf.e, {
            className: Jf,
            clipPath: Of ? "url(#clipPath-".concat(kf, ")") : null
          }, rf || Tf ? Ef.createElement("defs", null, Ef.createElement("clipPath", {
            id: "clipPath-".concat(kf)
          }, Ef.createElement("rect", {
            x: rf ? af : af - Df / 2,
            y: Tf ? df : df - zf / 2,
            width: rf ? Df : 2 * Df,
            height: Tf ? zf : 2 * zf
          }))) : null, bf && this.renderLine(), this.renderErrorBar(), Ef.createElement(Cf.e, {
            key: "recharts-scatter-symbols"
          }, this.renderSymbols()), (!Xf || Uf) && wf.e.renderCallByParent(this.props, If))
        }
      }], ef = [{
        key: "getDerivedStateFromProps",
        value: function(ff, tf) {
          return ff.animationId !== tf.prevAnimationId ? {
            prevAnimationId: ff.animationId,
            curPoints: ff.points,
            prevPoints: tf.curPoints
          } : ff.points !== tf.curPoints ? {
            curPoints: ff.points
          } : null
        }
      }], bf && qf(If.prototype, bf), ef && qf(If, ef), Object.defineProperty(If, "prototype", {
        writable: !1
      }), If;
      var If, bf, ef
    }(Ef.PureComponent);
    ft(It, "displayName", "Scatter"), ft(It, "defaultProps", {
      xAxisId: 0,
      yAxisId: 0,
      zAxisId: 0,
      legendType: "circle",
      lineType: "joint",
      lineJointType: "linear",
      data: [],
      shape: "circle",
      hide: !1,
      isAnimationActive: !Jf.e.isSsr,
      animationBegin: 0,
      animationDuration: 400,
      animationEasing: "linear"
    }), ft(It, "getComposedData", (function(ff) {
      var tf = ff.xAxis,
        If = ff.yAxis,
        bf = ff.zAxis,
        ef = ff.item,
        Lf = ff.displayedData,
        nf = ff.xAxisTicks,
        Ef = ff.yAxisTicks,
        af = ff.offset,
        df = ef.props.tooltipType,
        Df = (0, Uf.f)(ef.props.children, Vf.c),
        zf = sf()(tf.dataKey) ? ef.props.dataKey : tf.dataKey,
        uf = sf()(If.dataKey) ? ef.props.dataKey : If.dataKey,
        Xf = bf && bf.dataKey,
        of = bf ? bf.range : Yf.defaultProps.range,
        Cf = of && of [0],
        wf = tf.scale.bandwidth ? tf.scale.bandwidth() : 0,
        Jf = If.scale.bandwidth ? If.scale.bandwidth() : 0,
        rf = Lf.map((function(ff, Lf) {
          var af = (0, Rf.ob)(ff, zf),
            of = (0, Rf.ob)(ff, uf),
            Uf = !sf()(Xf) && (0, Rf.ob)(ff, Xf) || "-",
            rf = [{
              name: sf()(tf.dataKey) ? ef.props.name : tf.name || tf.dataKey,
              unit: tf.unit || "",
              value: af,
              payload: ff,
              dataKey: zf,
              type: df
            }, {
              name: sf()(If.dataKey) ? ef.props.name : If.name || If.dataKey,
              unit: If.unit || "",
              value: of,
              payload: ff,
              dataKey: uf,
              type: df
            }];
          "-" !== Uf && rf.push({
            name: bf.name || bf.dataKey,
            unit: bf.unit || "",
            value: Uf,
            payload: ff,
            dataKey: Xf,
            type: df
          });
          var Tf = (0, Rf.F)({
              axis: tf,
              ticks: nf,
              bandSize: wf,
              entry: ff,
              index: Lf,
              dataKey: zf
            }),
            Of = (0, Rf.F)({
              axis: If,
              ticks: Ef,
              bandSize: Jf,
              entry: ff,
              index: Lf,
              dataKey: uf
            }),
            kf = "-" !== Uf ? bf.scale(Uf) : Cf,
            Kf = Math.sqrt(Math.max(kf, 0) / Math.PI);
          return Wf(Wf({}, ff), {}, {
            cx: Tf,
            cy: Of,
            x: Tf - Kf,
            y: Of - Kf,
            xAxis: tf,
            yAxis: If,
            zAxis: bf,
            width: 2 * Kf,
            height: 2 * Kf,
            size: kf,
            node: {
              x: af,
              y: of,
              z: Uf
            },
            tooltipPayload: rf,
            tooltipPosition: {
              x: Tf,
              y: Of
            },
            payload: ff
          }, Df && Df[Lf] && Df[Lf].props)
        }));
      return Wf({
        points: rf
      }, af)
    }));
    var bt = If(8506),
      et = If(8520),
      Lt = If(8376),
      nt = (0, bf.c)({
        chartName: "ComposedChart",
        GraphicalChild: [nf.b, ef.c, Lf.b, It],
        axisComponents: [{
          axisType: "xAxis",
          AxisComp: bt.d
        }, {
          axisType: "yAxis",
          AxisComp: et.e
        }, {
          axisType: "zAxis",
          AxisComp: Yf
        }],
        formatAxisMap: Lt.e
      })
  },
  7616: (ff, tf, If) => {
    If.d(tf, {
      c: () => GI
    });
    var bf = If(77),
      ef = If(7564),
      Lf = If.n(ef),
      nf = If(7419),
      Ef = If.n(nf),
      af = If(7621),
      df = If.n(af),
      sf = If(7341),
      Df = If.n(sf),
      zf = If(7662),
      uf = If.n(zf),
      Xf = If(7230),
      of = If.n(Xf),
      Cf = If(7222),
      wf = If(8111),
      Uf = If(8116),
      Jf = If(8118),
      rf = If(8126),
      Tf = If(8190),
      Of = If(8252),
      kf = If(8261),
      Kf = If(7579),
      lf = If(8280),
      Bf = If(8266),
      Qf = If(8278),
      Yf = If(7313);

    function Af(ff) {
      return Af = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ff) {
        return typeof ff
      } : function(ff) {
        return ff && "function" == typeof Symbol && ff.constructor === Symbol && ff !== Symbol.prototype ? "symbol" : typeof ff
      }, Af(ff)
    }

    function Sf(ff, tf) {
      var If = Object.keys(ff);
      if (Object.getOwnPropertySymbols) {
        var bf = Object.getOwnPropertySymbols(ff);
        tf && (bf = bf.filter((function(tf) {
          return Object.getOwnPropertyDescriptor(ff, tf).enumerable
        }))), If.push.apply(If, bf)
      }
      return If
    }

    function Vf(ff) {
      for (var tf = 1; tf < arguments.length; tf++) {
        var If = null != arguments[tf] ? arguments[tf] : {};
        tf % 2 ? Sf(Object(If), !0).forEach((function(tf) {
          jf(ff, tf, If[tf])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ff, Object.getOwnPropertyDescriptors(If)) : Sf(Object(If)).forEach((function(tf) {
          Object.defineProperty(ff, tf, Object.getOwnPropertyDescriptor(If, tf))
        }))
      }
      return ff
    }

    function jf(ff, tf, If) {
      return (tf = function(ff) {
        var tf = function(ff, tf) {
          if ("object" != Af(ff) || !ff) return ff;
          var If = ff[Symbol.toPrimitive];
          if (void 0 !== If) {
            var bf = If.call(ff, tf || "default");
            if ("object" != Af(bf)) return bf;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === tf ? String : Number)(ff)
        }(ff, "string");
        return "symbol" == Af(tf) ? tf : tf + ""
      }(tf)) in ff ? Object.defineProperty(ff, tf, {
        value: If,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ff[tf] = If, ff
    }
    var Rf = ["Webkit", "Moz", "O", "ms"];

    function Pf(ff) {
      return Pf = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ff) {
        return typeof ff
      } : function(ff) {
        return ff && "function" == typeof Symbol && ff.constructor === Symbol && ff !== Symbol.prototype ? "symbol" : typeof ff
      }, Pf(ff)
    }

    function yf() {
      return yf = Object.assign ? Object.assign.bind() : function(ff) {
        for (var tf = 1; tf < arguments.length; tf++) {
          var If = arguments[tf];
          for (var bf in If) Object.prototype.hasOwnProperty.call(If, bf) && (ff[bf] = If[bf])
        }
        return ff
      }, yf.apply(this, arguments)
    }

    function mf(ff, tf) {
      var If = Object.keys(ff);
      if (Object.getOwnPropertySymbols) {
        var bf = Object.getOwnPropertySymbols(ff);
        tf && (bf = bf.filter((function(tf) {
          return Object.getOwnPropertyDescriptor(ff, tf).enumerable
        }))), If.push.apply(If, bf)
      }
      return If
    }

    function hf(ff) {
      for (var tf = 1; tf < arguments.length; tf++) {
        var If = null != arguments[tf] ? arguments[tf] : {};
        tf % 2 ? mf(Object(If), !0).forEach((function(tf) {
          Mf(ff, tf, If[tf])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ff, Object.getOwnPropertyDescriptors(If)) : mf(Object(If)).forEach((function(tf) {
          Object.defineProperty(ff, tf, Object.getOwnPropertyDescriptor(If, tf))
        }))
      }
      return ff
    }

    function vf(ff, tf) {
      for (var If = 0; If < tf.length; If++) {
        var bf = tf[If];
        bf.enumerable = bf.enumerable || !1, bf.configurable = !0, "value" in bf && (bf.writable = !0), Object.defineProperty(ff, Wf(bf.key), bf)
      }
    }

    function Nf(ff, tf, If) {
      return tf = Zf(tf),
        function(ff, tf) {
          if (tf && ("object" === Pf(tf) || "function" === typeof tf)) return tf;
          if (void 0 !== tf) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ff) {
            if (void 0 === ff) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ff
          }(ff)
        }(ff, Gf() ? Reflect.construct(tf, If || [], Zf(ff).constructor) : tf.apply(ff, If))
    }

    function Gf() {
      try {
        var ff = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ff) {}
      return (Gf = function() {
        return !!ff
      })()
    }

    function Zf(ff) {
      return Zf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ff) {
        return ff.__proto__ || Object.getPrototypeOf(ff)
      }, Zf(ff)
    }

    function xf(ff, tf) {
      return xf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ff, tf) {
        return ff.__proto__ = tf, ff
      }, xf(ff, tf)
    }

    function Mf(ff, tf, If) {
      return (tf = Wf(tf)) in ff ? Object.defineProperty(ff, tf, {
        value: If,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ff[tf] = If, ff
    }

    function Wf(ff) {
      var tf = function(ff, tf) {
        if ("object" != Pf(ff) || !ff) return ff;
        var If = ff[Symbol.toPrimitive];
        if (void 0 !== If) {
          var bf = If.call(ff, tf || "default");
          if ("object" != Pf(bf)) return bf;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === tf ? String : Number)(ff)
      }(ff, "string");
      return "symbol" == Pf(tf) ? tf : tf + ""
    }
    var qf = function(ff) {
        return ff.changedTouches && !!ff.changedTouches.length
      },
      gf = function(ff) {
        function tf(ff) {
          var If;
          return function(ff, tf) {
            if (!(ff instanceof tf)) throw new TypeError("Cannot call a class as a function")
          }(this, tf), Mf(If = Nf(this, tf, [ff]), "handleDrag", (function(ff) {
            If.leaveTimer && (clearTimeout(If.leaveTimer), If.leaveTimer = null), If.state.isTravellerMoving ? If.handleTravellerMove(ff) : If.state.isSlideMoving && If.handleSlideDrag(ff)
          })), Mf(If, "handleTouchMove", (function(ff) {
            null != ff.changedTouches && ff.changedTouches.length > 0 && If.handleDrag(ff.changedTouches[0])
          })), Mf(If, "handleDragEnd", (function() {
            If.setState({
              isTravellerMoving: !1,
              isSlideMoving: !1
            }, (function() {
              var ff = If.props,
                tf = ff.endIndex,
                bf = ff.onDragEnd,
                ef = ff.startIndex;
              null === bf || void 0 === bf || bf({
                endIndex: tf,
                startIndex: ef
              })
            })), If.detachDragEndListener()
          })), Mf(If, "handleLeaveWrapper", (function() {
            (If.state.isTravellerMoving || If.state.isSlideMoving) && (If.leaveTimer = window.setTimeout(If.handleDragEnd, If.props.leaveTimeOut))
          })), Mf(If, "handleEnterSlideOrTraveller", (function() {
            If.setState({
              isTextActive: !0
            })
          })), Mf(If, "handleLeaveSlideOrTraveller", (function() {
            If.setState({
              isTextActive: !1
            })
          })), Mf(If, "handleSlideDragStart", (function(ff) {
            var tf = qf(ff) ? ff.changedTouches[0] : ff;
            If.setState({
              isTravellerMoving: !1,
              isSlideMoving: !0,
              slideMoveStartX: tf.pageX
            }), If.attachDragEndListener()
          })), If.travellerDragStartHandlers = {
            startX: If.handleTravellerDragStart.bind(If, "startX"),
            endX: If.handleTravellerDragStart.bind(If, "endX")
          }, If.state = {}, If
        }
        return function(ff, tf) {
          if ("function" !== typeof tf && null !== tf) throw new TypeError("Super expression must either be null or a function");
          ff.prototype = Object.create(tf && tf.prototype, {
            constructor: {
              value: ff,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(ff, "prototype", {
            writable: !1
          }), tf && xf(ff, tf)
        }(tf, ff), If = tf, ef = [{
          key: "componentWillUnmount",
          value: function() {
            this.leaveTimer && (clearTimeout(this.leaveTimer), this.leaveTimer = null), this.detachDragEndListener()
          }
        }, {
          key: "getIndex",
          value: function(ff) {
            var If = ff.startX,
              bf = ff.endX,
              ef = this.state.scaleValues,
              Lf = this.props,
              nf = Lf.gap,
              Ef = Lf.data.length - 1,
              af = Math.min(If, bf),
              df = Math.max(If, bf),
              sf = tf.getIndexInRange(ef, af),
              Df = tf.getIndexInRange(ef, df);
            return {
              startIndex: sf - sf % nf,
              endIndex: Df === Ef ? Ef : Df - Df % nf
            }
          }
        }, {
          key: "getTextOfTick",
          value: function(ff) {
            var tf = this.props,
              If = tf.data,
              bf = tf.tickFormatter,
              ef = tf.dataKey,
              Lf = (0, Qf.ob)(If[ff], ef, ff);
            return Ef()(bf) ? bf(Lf, ff) : Lf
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
          value: function(ff) {
            var tf = this.state,
              If = tf.slideMoveStartX,
              bf = tf.startX,
              ef = tf.endX,
              Lf = this.props,
              nf = Lf.x,
              Ef = Lf.width,
              af = Lf.travellerWidth,
              df = Lf.startIndex,
              sf = Lf.endIndex,
              Df = Lf.onChange,
              zf = ff.pageX - If;
            zf > 0 ? zf = Math.min(zf, nf + Ef - af - ef, nf + Ef - af - bf) : zf < 0 && (zf = Math.max(zf, nf - bf, nf - ef));
            var uf = this.getIndex({
              startX: bf + zf,
              endX: ef + zf
            });
            uf.startIndex === df && uf.endIndex === sf || !Df || Df(uf), this.setState({
              startX: bf + zf,
              endX: ef + zf,
              slideMoveStartX: ff.pageX
            })
          }
        }, {
          key: "handleTravellerDragStart",
          value: function(ff, tf) {
            var If = qf(tf) ? tf.changedTouches[0] : tf;
            this.setState({
              isSlideMoving: !1,
              isTravellerMoving: !0,
              movingTravellerId: ff,
              brushMoveStartX: If.pageX
            }), this.attachDragEndListener()
          }
        }, {
          key: "handleTravellerMove",
          value: function(ff) {
            var tf = this.state,
              If = tf.brushMoveStartX,
              bf = tf.movingTravellerId,
              ef = tf.endX,
              Lf = tf.startX,
              nf = this.state[bf],
              Ef = this.props,
              af = Ef.x,
              df = Ef.width,
              sf = Ef.travellerWidth,
              Df = Ef.onChange,
              zf = Ef.gap,
              uf = Ef.data,
              Xf = {
                startX: this.state.startX,
                endX: this.state.endX
              },
              of = ff.pageX - If;
            of > 0 ? of = Math.min(of, af + df - sf - nf) : of < 0 && (of = Math.max(of, af - nf)), Xf[bf] = nf + of;
            var Cf = this.getIndex(Xf),
              wf = Cf.startIndex,
              Uf = Cf.endIndex;
            this.setState(Mf(Mf({}, bf, nf + of), "brushMoveStartX", ff.pageX), (function() {
              Df && function() {
                var ff = uf.length - 1;
                return "startX" === bf && (ef > Lf ? wf % zf === 0 : Uf % zf === 0) || ef < Lf && Uf === ff || "endX" === bf && (ef > Lf ? Uf % zf === 0 : wf % zf === 0) || ef > Lf && Uf === ff
              }() && Df(Cf)
            }))
          }
        }, {
          key: "handleTravellerMoveKeyboard",
          value: function(ff, tf) {
            var If = this,
              bf = this.state,
              ef = bf.scaleValues,
              Lf = bf.startX,
              nf = bf.endX,
              Ef = this.state[tf],
              af = ef.indexOf(Ef);
            if (-1 !== af) {
              var df = af + ff;
              if (!(-1 === df || df >= ef.length)) {
                var sf = ef[df];
                "startX" === tf && sf >= nf || "endX" === tf && sf <= Lf || this.setState(Mf({}, tf, sf), (function() {
                  If.props.onChange(If.getIndex({
                    startX: If.state.startX,
                    endX: If.state.endX
                  }))
                }))
              }
            }
          }
        }, {
          key: "renderBackground",
          value: function() {
            var ff = this.props,
              tf = ff.x,
              If = ff.y,
              ef = ff.width,
              Lf = ff.height,
              nf = ff.fill,
              Ef = ff.stroke;
            return bf.createElement("rect", {
              stroke: Ef,
              fill: nf,
              x: tf,
              y: If,
              width: ef,
              height: Lf
            })
          }
        }, {
          key: "renderPanorama",
          value: function() {
            var ff = this.props,
              tf = ff.x,
              If = ff.y,
              ef = ff.width,
              Lf = ff.height,
              nf = ff.data,
              Ef = ff.children,
              af = ff.padding,
              df = bf.Children.only(Ef);
            return df ? bf.cloneElement(df, {
              x: tf,
              y: If,
              width: ef,
              height: Lf,
              margin: af,
              compact: !0,
              data: nf
            }) : null
          }
        }, {
          key: "renderTravellerLayer",
          value: function(ff, If) {
            var ef, Lf, nf = this,
              Ef = this.props,
              af = Ef.y,
              df = Ef.travellerWidth,
              sf = Ef.height,
              Df = Ef.traveller,
              zf = Ef.ariaLabel,
              uf = Ef.data,
              Xf = Ef.startIndex,
              of = Ef.endIndex,
              Cf = Math.max(ff, this.props.x),
              wf = hf(hf({}, (0, Kf.e)(this.props, !1)), {}, {
                x: Cf,
                y: af,
                width: df,
                height: sf
              }),
              Uf = zf || "Min value: ".concat(null === (ef = uf[Xf]) || void 0 === ef ? void 0 : ef.name, ", Max value: ").concat(null === (Lf = uf[of]) || void 0 === Lf ? void 0 : Lf.name);
            return bf.createElement(Jf.e, {
              tabIndex: 0,
              role: "slider",
              "aria-label": Uf,
              "aria-valuenow": ff,
              className: "recharts-brush-traveller",
              onMouseEnter: this.handleEnterSlideOrTraveller,
              onMouseLeave: this.handleLeaveSlideOrTraveller,
              onMouseDown: this.travellerDragStartHandlers[If],
              onTouchStart: this.travellerDragStartHandlers[If],
              onKeyDown: function(ff) {
                ["ArrowLeft", "ArrowRight"].includes(ff.key) && (ff.preventDefault(), ff.stopPropagation(), nf.handleTravellerMoveKeyboard("ArrowRight" === ff.key ? 1 : -1, If))
              },
              onFocus: function() {
                nf.setState({
                  isTravellerFocused: !0
                })
              },
              onBlur: function() {
                nf.setState({
                  isTravellerFocused: !1
                })
              },
              style: {
                cursor: "col-resize"
              }
            }, tf.renderTraveller(Df, wf))
          }
        }, {
          key: "renderSlide",
          value: function(ff, tf) {
            var If = this.props,
              ef = If.y,
              Lf = If.height,
              nf = If.stroke,
              Ef = If.travellerWidth,
              af = Math.min(ff, tf) + Ef,
              df = Math.max(Math.abs(tf - ff) - Ef, 0);
            return bf.createElement("rect", {
              className: "recharts-brush-slide",
              onMouseEnter: this.handleEnterSlideOrTraveller,
              onMouseLeave: this.handleLeaveSlideOrTraveller,
              onMouseDown: this.handleSlideDragStart,
              onTouchStart: this.handleSlideDragStart,
              style: {
                cursor: "move"
              },
              stroke: "none",
              fill: nf,
              fillOpacity: .2,
              x: af,
              y: ef,
              width: df,
              height: Lf
            })
          }
        }, {
          key: "renderText",
          value: function() {
            var ff = this.props,
              tf = ff.startIndex,
              If = ff.endIndex,
              ef = ff.y,
              Lf = ff.height,
              nf = ff.travellerWidth,
              Ef = ff.stroke,
              af = this.state,
              df = af.startX,
              sf = af.endX,
              Df = {
                pointerEvents: "none",
                fill: Ef
              };
            return bf.createElement(Jf.e, {
              className: "recharts-brush-texts"
            }, bf.createElement(Bf.c, yf({
              textAnchor: "end",
              verticalAnchor: "middle",
              x: Math.min(df, sf) - 5,
              y: ef + Lf / 2
            }, Df), this.getTextOfTick(tf)), bf.createElement(Bf.c, yf({
              textAnchor: "start",
              verticalAnchor: "middle",
              x: Math.max(df, sf) + nf + 5,
              y: ef + Lf / 2
            }, Df), this.getTextOfTick(If)))
          }
        }, {
          key: "render",
          value: function() {
            var ff = this.props,
              tf = ff.data,
              If = ff.className,
              ef = ff.children,
              Lf = ff.x,
              nf = ff.y,
              Ef = ff.width,
              af = ff.height,
              df = ff.alwaysShowText,
              sf = this.state,
              Df = sf.startX,
              zf = sf.endX,
              uf = sf.isTextActive,
              Xf = sf.isSlideMoving,
              of = sf.isTravellerMoving,
              wf = sf.isTravellerFocused;
            if (!tf || !tf.length || !(0, Yf.B)(Lf) || !(0, Yf.B)(nf) || !(0, Yf.B)(Ef) || !(0, Yf.B)(af) || Ef <= 0 || af <= 0) return null;
            var Uf = (0, Cf.b)("recharts-brush", If),
              rf = 1 === bf.Children.count(ef),
              Tf = function(ff, tf) {
                if (!ff) return null;
                var If = ff.replace(/(\w)/, (function(ff) {
                    return ff.toUpperCase()
                  })),
                  bf = Rf.reduce((function(ff, bf) {
                    return Vf(Vf({}, ff), {}, jf({}, bf + If, tf))
                  }), {});
                return bf[ff] = tf, bf
              }("userSelect", "none");
            return bf.createElement(Jf.e, {
              className: Uf,
              onMouseLeave: this.handleLeaveWrapper,
              onTouchMove: this.handleTouchMove,
              style: Tf
            }, this.renderBackground(), rf && this.renderPanorama(), this.renderSlide(Df, zf), this.renderTravellerLayer(Df, "startX"), this.renderTravellerLayer(zf, "endX"), (uf || Xf || of || wf || df) && this.renderText())
          }
        }], Lf = [{
          key: "renderDefaultTraveller",
          value: function(ff) {
            var tf = ff.x,
              If = ff.y,
              ef = ff.width,
              Lf = ff.height,
              nf = ff.stroke,
              Ef = Math.floor(If + Lf / 2) - 1;
            return bf.createElement(bf.Fragment, null, bf.createElement("rect", {
              x: tf,
              y: If,
              width: ef,
              height: Lf,
              fill: nf,
              stroke: "none"
            }), bf.createElement("line", {
              x1: tf + 1,
              y1: Ef,
              x2: tf + ef - 1,
              y2: Ef,
              fill: "none",
              stroke: "#fff"
            }), bf.createElement("line", {
              x1: tf + 1,
              y1: Ef + 2,
              x2: tf + ef - 1,
              y2: Ef + 2,
              fill: "none",
              stroke: "#fff"
            }))
          }
        }, {
          key: "renderTraveller",
          value: function(ff, If) {
            return bf.isValidElement(ff) ? bf.cloneElement(ff, If) : Ef()(ff) ? ff(If) : tf.renderDefaultTraveller(If)
          }
        }, {
          key: "getDerivedStateFromProps",
          value: function(ff, tf) {
            var If = ff.data,
              bf = ff.width,
              ef = ff.x,
              Lf = ff.travellerWidth,
              nf = ff.updateId,
              Ef = ff.startIndex,
              af = ff.endIndex;
            if (If !== tf.prevData || nf !== tf.prevUpdateId) return hf({
              prevData: If,
              prevTravellerWidth: Lf,
              prevUpdateId: nf,
              prevX: ef,
              prevWidth: bf
            }, If && If.length ? function(ff) {
              var tf = ff.data,
                If = ff.startIndex,
                bf = ff.endIndex,
                ef = ff.x,
                Lf = ff.width,
                nf = ff.travellerWidth;
              if (!tf || !tf.length) return {};
              var Ef = tf.length,
                af = (0, lf.f)().domain(df()(0, Ef)).range([ef, ef + Lf - nf]),
                sf = af.domain().map((function(ff) {
                  return af(ff)
                }));
              return {
                isTextActive: !1,
                isSlideMoving: !1,
                isTravellerMoving: !1,
                isTravellerFocused: !1,
                startX: af(If),
                endX: af(bf),
                scale: af,
                scaleValues: sf
              }
            }({
              data: If,
              width: bf,
              x: ef,
              travellerWidth: Lf,
              startIndex: Ef,
              endIndex: af
            }) : {
              scale: null,
              scaleValues: null
            });
            if (tf.scale && (bf !== tf.prevWidth || ef !== tf.prevX || Lf !== tf.prevTravellerWidth)) {
              tf.scale.range([ef, ef + bf - Lf]);
              var sf = tf.scale.domain().map((function(ff) {
                return tf.scale(ff)
              }));
              return {
                prevData: If,
                prevTravellerWidth: Lf,
                prevUpdateId: nf,
                prevX: ef,
                prevWidth: bf,
                startX: tf.scale(ff.startIndex),
                endX: tf.scale(ff.endIndex),
                scaleValues: sf
              }
            }
            return null
          }
        }, {
          key: "getIndexInRange",
          value: function(ff, tf) {
            for (var If = 0, bf = ff.length - 1; bf - If > 1;) {
              var ef = Math.floor((If + bf) / 2);
              ff[ef] > tf ? bf = ef : If = ef
            }
            return tf >= ff[bf] ? bf : If
          }
        }], ef && vf(If.prototype, ef), Lf && vf(If, Lf), Object.defineProperty(If, "prototype", {
          writable: !1
        }), If;
        var If, ef, Lf
      }(bf.PureComponent);
    Mf(gf, "displayName", "Brush"), Mf(gf, "defaultProps", {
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
    var pf = If(8273),
      Ff = If(8356),
      Hf = If(8364),
      ft = If(8371),
      tt = If(8376),
      It = If(7572);

    function bt() {
      return bt = Object.assign ? Object.assign.bind() : function(ff) {
        for (var tf = 1; tf < arguments.length; tf++) {
          var If = arguments[tf];
          for (var bf in If) Object.prototype.hasOwnProperty.call(If, bf) && (ff[bf] = If[bf])
        }
        return ff
      }, bt.apply(this, arguments)
    }

    function et(ff) {
      return et = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ff) {
        return typeof ff
      } : function(ff) {
        return ff && "function" == typeof Symbol && ff.constructor === Symbol && ff !== Symbol.prototype ? "symbol" : typeof ff
      }, et(ff)
    }

    function Lt(ff, tf) {
      var If = Object.keys(ff);
      if (Object.getOwnPropertySymbols) {
        var bf = Object.getOwnPropertySymbols(ff);
        tf && (bf = bf.filter((function(tf) {
          return Object.getOwnPropertyDescriptor(ff, tf).enumerable
        }))), If.push.apply(If, bf)
      }
      return If
    }

    function nt(ff) {
      for (var tf = 1; tf < arguments.length; tf++) {
        var If = null != arguments[tf] ? arguments[tf] : {};
        tf % 2 ? Lt(Object(If), !0).forEach((function(tf) {
          zt(ff, tf, If[tf])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ff, Object.getOwnPropertyDescriptors(If)) : Lt(Object(If)).forEach((function(tf) {
          Object.defineProperty(ff, tf, Object.getOwnPropertyDescriptor(If, tf))
        }))
      }
      return ff
    }

    function Et(ff, tf) {
      for (var If = 0; If < tf.length; If++) {
        var bf = tf[If];
        bf.enumerable = bf.enumerable || !1, bf.configurable = !0, "value" in bf && (bf.writable = !0), Object.defineProperty(ff, ut(bf.key), bf)
      }
    }

    function dt(ff, tf, If) {
      return tf = st(tf),
        function(ff, tf) {
          if (tf && ("object" === et(tf) || "function" === typeof tf)) return tf;
          if (void 0 !== tf) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ff) {
            if (void 0 === ff) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ff
          }(ff)
        }(ff, ct() ? Reflect.construct(tf, If || [], st(ff).constructor) : tf.apply(ff, If))
    }

    function ct() {
      try {
        var ff = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ff) {}
      return (ct = function() {
        return !!ff
      })()
    }

    function st(ff) {
      return st = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ff) {
        return ff.__proto__ || Object.getPrototypeOf(ff)
      }, st(ff)
    }

    function Dt(ff, tf) {
      return Dt = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ff, tf) {
        return ff.__proto__ = tf, ff
      }, Dt(ff, tf)
    }

    function zt(ff, tf, If) {
      return (tf = ut(tf)) in ff ? Object.defineProperty(ff, tf, {
        value: If,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ff[tf] = If, ff
    }

    function ut(ff) {
      var tf = function(ff, tf) {
        if ("object" != et(ff) || !ff) return ff;
        var If = ff[Symbol.toPrimitive];
        if (void 0 !== If) {
          var bf = If.call(ff, tf || "default");
          if ("object" != et(bf)) return bf;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === tf ? String : Number)(ff)
      }(ff, "string");
      return "symbol" == et(tf) ? tf : tf + ""
    }
    var Xt = function(ff) {
      function tf() {
        return function(ff, tf) {
          if (!(ff instanceof tf)) throw new TypeError("Cannot call a class as a function")
        }(this, tf), dt(this, tf, arguments)
      }
      return function(ff, tf) {
        if ("function" !== typeof tf && null !== tf) throw new TypeError("Super expression must either be null or a function");
        ff.prototype = Object.create(tf && tf.prototype, {
          constructor: {
            value: ff,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ff, "prototype", {
          writable: !1
        }), tf && Dt(ff, tf)
      }(tf, ff), If = tf, (ef = [{
        key: "render",
        value: function() {
          var ff = this.props,
            If = ff.x,
            ef = ff.y,
            Lf = ff.r,
            nf = ff.alwaysShow,
            Ef = ff.clipPathId,
            af = (0, Yf.y)(If),
            df = (0, Yf.y)(ef);
          if ((0, It.b)(void 0 === nf, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.'), !af || !df) return null;
          var sf = function(ff) {
            var tf = ff.x,
              If = ff.y,
              bf = ff.xAxis,
              ef = ff.yAxis,
              Lf = (0, tt.d)({
                x: bf.scale,
                y: ef.scale
              }),
              nf = Lf.apply({
                x: tf,
                y: If
              }, {
                bandAware: !0
              });
            return (0, ft.e)(ff, "discard") && !Lf.isInRange(nf) ? null : nf
          }(this.props);
          if (!sf) return null;
          var Df = sf.x,
            zf = sf.y,
            uf = this.props,
            Xf = uf.shape,
            of = uf.className,
            wf = nt(nt({
              clipPath: (0, ft.e)(this.props, "hidden") ? "url(#".concat(Ef, ")") : void 0
            }, (0, Kf.e)(this.props, !0)), {}, {
              cx: Df,
              cy: zf
            });
          return bf.createElement(Jf.e, {
            className: (0, Cf.b)("recharts-reference-dot", of)
          }, tf.renderDot(Xf, wf), Hf.c.renderCallByParent(this.props, {
            x: Df - Lf,
            y: zf - Lf,
            width: 2 * Lf,
            height: 2 * Lf
          }))
        }
      }]) && Et(If.prototype, ef), Lf && Et(If, Lf), Object.defineProperty(If, "prototype", {
        writable: !1
      }), If;
      var If, ef, Lf
    }(bf.Component);
    zt(Xt, "displayName", "ReferenceDot"), zt(Xt, "defaultProps", {
      isFront: !1,
      ifOverflow: "discard",
      xAxisId: 0,
      yAxisId: 0,
      r: 10,
      fill: "#fff",
      stroke: "#ccc",
      fillOpacity: 1,
      strokeWidth: 1
    }), zt(Xt, "renderDot", (function(ff, tf) {
      return bf.isValidElement(ff) ? bf.cloneElement(ff, tf) : Ef()(ff) ? ff(tf) : bf.createElement(Of.c, bt({}, tf, {
        cx: tf.cx,
        cy: tf.cy,
        className: "recharts-reference-dot-dot"
      }))
    }));
    var ot = If(8449);

    function Ct() {
      return Ct = Object.assign ? Object.assign.bind() : function(ff) {
        for (var tf = 1; tf < arguments.length; tf++) {
          var If = arguments[tf];
          for (var bf in If) Object.prototype.hasOwnProperty.call(If, bf) && (ff[bf] = If[bf])
        }
        return ff
      }, Ct.apply(this, arguments)
    }

    function wt(ff) {
      return wt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ff) {
        return typeof ff
      } : function(ff) {
        return ff && "function" == typeof Symbol && ff.constructor === Symbol && ff !== Symbol.prototype ? "symbol" : typeof ff
      }, wt(ff)
    }

    function Ut(ff, tf) {
      var If = Object.keys(ff);
      if (Object.getOwnPropertySymbols) {
        var bf = Object.getOwnPropertySymbols(ff);
        tf && (bf = bf.filter((function(tf) {
          return Object.getOwnPropertyDescriptor(ff, tf).enumerable
        }))), If.push.apply(If, bf)
      }
      return If
    }

    function Jt(ff) {
      for (var tf = 1; tf < arguments.length; tf++) {
        var If = null != arguments[tf] ? arguments[tf] : {};
        tf % 2 ? Ut(Object(If), !0).forEach((function(tf) {
          lt(ff, tf, If[tf])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ff, Object.getOwnPropertyDescriptors(If)) : Ut(Object(If)).forEach((function(tf) {
          Object.defineProperty(ff, tf, Object.getOwnPropertyDescriptor(If, tf))
        }))
      }
      return ff
    }

    function rt(ff, tf) {
      for (var If = 0; If < tf.length; If++) {
        var bf = tf[If];
        bf.enumerable = bf.enumerable || !1, bf.configurable = !0, "value" in bf && (bf.writable = !0), Object.defineProperty(ff, Bt(bf.key), bf)
      }
    }

    function Tt(ff, tf, If) {
      return tf = kt(tf),
        function(ff, tf) {
          if (tf && ("object" === wt(tf) || "function" === typeof tf)) return tf;
          if (void 0 !== tf) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ff) {
            if (void 0 === ff) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ff
          }(ff)
        }(ff, Ot() ? Reflect.construct(tf, If || [], kt(ff).constructor) : tf.apply(ff, If))
    }

    function Ot() {
      try {
        var ff = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ff) {}
      return (Ot = function() {
        return !!ff
      })()
    }

    function kt(ff) {
      return kt = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ff) {
        return ff.__proto__ || Object.getPrototypeOf(ff)
      }, kt(ff)
    }

    function Kt(ff, tf) {
      return Kt = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ff, tf) {
        return ff.__proto__ = tf, ff
      }, Kt(ff, tf)
    }

    function lt(ff, tf, If) {
      return (tf = Bt(tf)) in ff ? Object.defineProperty(ff, tf, {
        value: If,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ff[tf] = If, ff
    }

    function Bt(ff) {
      var tf = function(ff, tf) {
        if ("object" != wt(ff) || !ff) return ff;
        var If = ff[Symbol.toPrimitive];
        if (void 0 !== If) {
          var bf = If.call(ff, tf || "default");
          if ("object" != wt(bf)) return bf;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === tf ? String : Number)(ff)
      }(ff, "string");
      return "symbol" == wt(tf) ? tf : tf + ""
    }
    var Qt = function(ff) {
      function tf() {
        return function(ff, tf) {
          if (!(ff instanceof tf)) throw new TypeError("Cannot call a class as a function")
        }(this, tf), Tt(this, tf, arguments)
      }
      return function(ff, tf) {
        if ("function" !== typeof tf && null !== tf) throw new TypeError("Super expression must either be null or a function");
        ff.prototype = Object.create(tf && tf.prototype, {
          constructor: {
            value: ff,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ff, "prototype", {
          writable: !1
        }), tf && Kt(ff, tf)
      }(tf, ff), If = tf, (ef = [{
        key: "render",
        value: function() {
          var ff = this.props,
            If = ff.x1,
            ef = ff.x2,
            Lf = ff.y1,
            nf = ff.y2,
            Ef = ff.className,
            af = ff.alwaysShow,
            df = ff.clipPathId;
          (0, It.b)(void 0 === af, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.');
          var sf = (0, Yf.y)(If),
            Df = (0, Yf.y)(ef),
            zf = (0, Yf.y)(Lf),
            uf = (0, Yf.y)(nf),
            Xf = this.props.shape;
          if (!sf && !Df && !zf && !uf && !Xf) return null;
          var of = function(ff, tf, If, bf, ef) {
            var Lf = ef.x1,
              nf = ef.x2,
              Ef = ef.y1,
              af = ef.y2,
              df = ef.xAxis,
              sf = ef.yAxis;
            if (!df || !sf) return null;
            var Df = (0, tt.d)({
                x: df.scale,
                y: sf.scale
              }),
              zf = {
                x: ff ? Df.x.apply(Lf, {
                  position: "start"
                }) : Df.x.rangeMin,
                y: If ? Df.y.apply(Ef, {
                  position: "start"
                }) : Df.y.rangeMin
              },
              uf = {
                x: tf ? Df.x.apply(nf, {
                  position: "end"
                }) : Df.x.rangeMax,
                y: bf ? Df.y.apply(af, {
                  position: "end"
                }) : Df.y.rangeMax
              };
            return !(0, ft.e)(ef, "discard") || Df.isInRange(zf) && Df.isInRange(uf) ? (0, tt.n)(zf, uf) : null
          }(sf, Df, zf, uf, this.props);
          if (!of && !Xf) return null;
          var wf = (0, ft.e)(this.props, "hidden") ? "url(#".concat(df, ")") : void 0;
          return bf.createElement(Jf.e, {
            className: (0, Cf.b)("recharts-reference-area", Ef)
          }, tf.renderRect(Xf, Jt(Jt({
            clipPath: wf
          }, (0, Kf.e)(this.props, !0)), of)), Hf.c.renderCallByParent(this.props, of))
        }
      }]) && rt(If.prototype, ef), Lf && rt(If, Lf), Object.defineProperty(If, "prototype", {
        writable: !1
      }), If;
      var If, ef, Lf
    }(bf.Component);

    function Yt(ff) {
      return function(ff) {
        if (Array.isArray(ff)) return At(ff)
      }(ff) || function(ff) {
        if ("undefined" !== typeof Symbol && null != ff[Symbol.iterator] || null != ff["@@iterator"]) return Array.from(ff)
      }(ff) || function(ff, tf) {
        if (!ff) return;
        if ("string" === typeof ff) return At(ff, tf);
        var If = Object.prototype.toString.call(ff).slice(8, -1);
        "Object" === If && ff.constructor && (If = ff.constructor.name);
        if ("Map" === If || "Set" === If) return Array.from(ff);
        if ("Arguments" === If || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(If)) return At(ff, tf)
      }(ff) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function At(ff, tf) {
      (null == tf || tf > ff.length) && (tf = ff.length);
      for (var If = 0, bf = new Array(tf); If < tf; If++) bf[If] = ff[If];
      return bf
    }
    lt(Qt, "displayName", "ReferenceArea"), lt(Qt, "defaultProps", {
      isFront: !1,
      ifOverflow: "discard",
      xAxisId: 0,
      yAxisId: 0,
      r: 10,
      fill: "#ccc",
      fillOpacity: .5,
      stroke: "none",
      strokeWidth: 1
    }), lt(Qt, "renderRect", (function(ff, tf) {
      return bf.isValidElement(ff) ? bf.cloneElement(ff, tf) : Ef()(ff) ? ff(tf) : bf.createElement(kf.d, Ct({}, tf, {
        className: "recharts-reference-area-rect"
      }))
    }));
    var St = function(ff, tf, If, bf, ef) {
        var Lf = (0, Kf.f)(ff, ot.d),
          nf = (0, Kf.f)(ff, Xt),
          Ef = [].concat(Yt(Lf), Yt(nf)),
          af = (0, Kf.f)(ff, Qt),
          df = "".concat(bf, "Id"),
          sf = bf[0],
          Df = tf;
        if (Ef.length && (Df = Ef.reduce((function(ff, tf) {
            if (tf.props[df] === If && (0, ft.e)(tf.props, "extendDomain") && (0, Yf.B)(tf.props[sf])) {
              var bf = tf.props[sf];
              return [Math.min(ff[0], bf), Math.max(ff[1], bf)]
            }
            return ff
          }), Df)), af.length) {
          var zf = "".concat(sf, "1"),
            uf = "".concat(sf, "2");
          Df = af.reduce((function(ff, tf) {
            if (tf.props[df] === If && (0, ft.e)(tf.props, "extendDomain") && (0, Yf.B)(tf.props[zf]) && (0, Yf.B)(tf.props[uf])) {
              var bf = tf.props[zf],
                ef = tf.props[uf];
              return [Math.min(ff[0], bf, ef), Math.max(ff[1], bf, ef)]
            }
            return ff
          }), Df)
        }
        return ef && ef.length && (Df = ef.reduce((function(ff, tf) {
          return (0, Yf.B)(tf) ? [Math.min(ff[0], tf), Math.max(ff[1], tf)] : ff
        }), Df)), Df
      },
      Vt = If(8368),
      jt = If(7599),
      Rt = If(32),
      Pt = new(If.n(Rt)()),
      yt = "recharts.syncMouseEvents",
      mt = If(7603);

    function ht(ff) {
      return ht = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ff) {
        return typeof ff
      } : function(ff) {
        return ff && "function" == typeof Symbol && ff.constructor === Symbol && ff !== Symbol.prototype ? "symbol" : typeof ff
      }, ht(ff)
    }

    function vt(ff, tf) {
      for (var If = 0; If < tf.length; If++) {
        var bf = tf[If];
        bf.enumerable = bf.enumerable || !1, bf.configurable = !0, "value" in bf && (bf.writable = !0), Object.defineProperty(ff, Gt(bf.key), bf)
      }
    }

    function Nt(ff, tf, If) {
      return (tf = Gt(tf)) in ff ? Object.defineProperty(ff, tf, {
        value: If,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ff[tf] = If, ff
    }

    function Gt(ff) {
      var tf = function(ff, tf) {
        if ("object" != ht(ff) || !ff) return ff;
        var If = ff[Symbol.toPrimitive];
        if (void 0 !== If) {
          var bf = If.call(ff, tf || "default");
          if ("object" != ht(bf)) return bf;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === tf ? String : Number)(ff)
      }(ff, "string");
      return "symbol" == ht(tf) ? tf : tf + ""
    }
    var Zt = function() {
      return ff = function ff() {
        ! function(ff, tf) {
          if (!(ff instanceof tf)) throw new TypeError("Cannot call a class as a function")
        }(this, ff), Nt(this, "activeIndex", 0), Nt(this, "coordinateList", []), Nt(this, "layout", "horizontal")
      }, (tf = [{
        key: "setDetails",
        value: function(ff) {
          var tf, If = ff.coordinateList,
            bf = void 0 === If ? null : If,
            ef = ff.container,
            Lf = void 0 === ef ? null : ef,
            nf = ff.layout,
            Ef = void 0 === nf ? null : nf,
            af = ff.offset,
            df = void 0 === af ? null : af,
            sf = ff.mouseHandlerCallback,
            Df = void 0 === sf ? null : sf;
          this.coordinateList = null !== (tf = null !== bf && void 0 !== bf ? bf : this.coordinateList) && void 0 !== tf ? tf : [], this.container = null !== Lf && void 0 !== Lf ? Lf : this.container, this.layout = null !== Ef && void 0 !== Ef ? Ef : this.layout, this.offset = null !== df && void 0 !== df ? df : this.offset, this.mouseHandlerCallback = null !== Df && void 0 !== Df ? Df : this.mouseHandlerCallback, this.activeIndex = Math.min(Math.max(this.activeIndex, 0), this.coordinateList.length - 1)
        }
      }, {
        key: "focus",
        value: function() {
          this.spoofMouse()
        }
      }, {
        key: "keyboardEvent",
        value: function(ff) {
          if (0 !== this.coordinateList.length) switch (ff.key) {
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
        value: function(ff) {
          this.activeIndex = ff
        }
      }, {
        key: "spoofMouse",
        value: function() {
          var ff, tf;
          if ("horizontal" === this.layout && 0 !== this.coordinateList.length) {
            var If = this.container.getBoundingClientRect(),
              bf = If.x,
              ef = If.y,
              Lf = If.height,
              nf = this.coordinateList[this.activeIndex].coordinate,
              Ef = (null === (ff = window) || void 0 === ff ? void 0 : ff.scrollX) || 0,
              af = (null === (tf = window) || void 0 === tf ? void 0 : tf.scrollY) || 0,
              df = bf + nf + Ef,
              sf = ef + this.offset.top + Lf / 2 + af;
            this.mouseHandlerCallback({
              pageX: df,
              pageY: sf
            })
          }
        }
      }]) && vt(ff.prototype, tf), If && vt(ff, If), Object.defineProperty(ff, "prototype", {
        writable: !1
      }), ff;
      var ff, tf, If
    }();
    var xt = If(8429),
      it = If(8489);

    function Mt(ff) {
      return Mt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ff) {
        return typeof ff
      } : function(ff) {
        return ff && "function" == typeof Symbol && ff.constructor === Symbol && ff !== Symbol.prototype ? "symbol" : typeof ff
      }, Mt(ff)
    }
    var Wt = ["x", "y", "top", "left", "width", "height", "className"];

    function qt() {
      return qt = Object.assign ? Object.assign.bind() : function(ff) {
        for (var tf = 1; tf < arguments.length; tf++) {
          var If = arguments[tf];
          for (var bf in If) Object.prototype.hasOwnProperty.call(If, bf) && (ff[bf] = If[bf])
        }
        return ff
      }, qt.apply(this, arguments)
    }

    function gt(ff, tf) {
      var If = Object.keys(ff);
      if (Object.getOwnPropertySymbols) {
        var bf = Object.getOwnPropertySymbols(ff);
        tf && (bf = bf.filter((function(tf) {
          return Object.getOwnPropertyDescriptor(ff, tf).enumerable
        }))), If.push.apply(If, bf)
      }
      return If
    }

    function pt(ff, tf, If) {
      return (tf = function(ff) {
        var tf = function(ff, tf) {
          if ("object" != Mt(ff) || !ff) return ff;
          var If = ff[Symbol.toPrimitive];
          if (void 0 !== If) {
            var bf = If.call(ff, tf || "default");
            if ("object" != Mt(bf)) return bf;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === tf ? String : Number)(ff)
        }(ff, "string");
        return "symbol" == Mt(tf) ? tf : tf + ""
      }(tf)) in ff ? Object.defineProperty(ff, tf, {
        value: If,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ff[tf] = If, ff
    }

    function Ft(ff, tf) {
      if (null == ff) return {};
      var If, bf, ef = function(ff, tf) {
        if (null == ff) return {};
        var If = {};
        for (var bf in ff)
          if (Object.prototype.hasOwnProperty.call(ff, bf)) {
            if (tf.indexOf(bf) >= 0) continue;
            If[bf] = ff[bf]
          } return If
      }(ff, tf);
      if (Object.getOwnPropertySymbols) {
        var Lf = Object.getOwnPropertySymbols(ff);
        for (bf = 0; bf < Lf.length; bf++) If = Lf[bf], tf.indexOf(If) >= 0 || Object.prototype.propertyIsEnumerable.call(ff, If) && (ef[If] = ff[If])
      }
      return ef
    }
    var Ht = function(ff, tf, If, bf, ef, Lf) {
        return "M".concat(ff, ",").concat(ef, "v").concat(bf, "M").concat(Lf, ",").concat(tf, "h").concat(If)
      },
      fI = function(ff) {
        var tf = ff.x,
          If = void 0 === tf ? 0 : tf,
          ef = ff.y,
          Lf = void 0 === ef ? 0 : ef,
          nf = ff.top,
          Ef = void 0 === nf ? 0 : nf,
          af = ff.left,
          df = void 0 === af ? 0 : af,
          sf = ff.width,
          Df = void 0 === sf ? 0 : sf,
          zf = ff.height,
          uf = void 0 === zf ? 0 : zf,
          Xf = ff.className,
          of = function(ff) {
            for (var tf = 1; tf < arguments.length; tf++) {
              var If = null != arguments[tf] ? arguments[tf] : {};
              tf % 2 ? gt(Object(If), !0).forEach((function(tf) {
                pt(ff, tf, If[tf])
              })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ff, Object.getOwnPropertyDescriptors(If)) : gt(Object(If)).forEach((function(tf) {
                Object.defineProperty(ff, tf, Object.getOwnPropertyDescriptor(If, tf))
              }))
            }
            return ff
          }({
            x: If,
            y: Lf,
            top: Ef,
            left: df,
            width: Df,
            height: uf
          }, Ft(ff, Wt));
        return (0, Yf.B)(If) && (0, Yf.B)(Lf) && (0, Yf.B)(Df) && (0, Yf.B)(uf) && (0, Yf.B)(Ef) && (0, Yf.B)(df) ? bf.createElement("path", qt({}, (0, Kf.e)(of, !0), {
          className: (0, Cf.b)("recharts-cross", Xf),
          d: Ht(If, Lf, Df, uf, Ef, df)
        })) : null
      };

    function tI(ff) {
      var tf = ff.cx,
        If = ff.cy,
        bf = ff.radius,
        ef = ff.startAngle,
        Lf = ff.endAngle;
      return {
        points: [(0, Vt.m)(tf, If, bf, ef), (0, Vt.m)(tf, If, bf, Lf)],
        cx: tf,
        cy: If,
        radius: bf,
        startAngle: ef,
        endAngle: Lf
      }
    }
    var II = If(8444);

    function bI(ff, tf, If) {
      var bf, ef, Lf, nf;
      if ("horizontal" === ff) Lf = bf = tf.x, ef = If.top, nf = If.top + If.height;
      else if ("vertical" === ff) nf = ef = tf.y, bf = If.left, Lf = If.left + If.width;
      else if (null != tf.cx && null != tf.cy) {
        if ("centric" !== ff) return tI(tf);
        var Ef = tf.cx,
          af = tf.cy,
          df = tf.innerRadius,
          sf = tf.outerRadius,
          Df = tf.angle,
          zf = (0, Vt.m)(Ef, af, df, Df),
          uf = (0, Vt.m)(Ef, af, sf, Df);
        bf = zf.x, ef = zf.y, Lf = uf.x, nf = uf.y
      }
      return [{
        x: bf,
        y: ef
      }, {
        x: Lf,
        y: nf
      }]
    }

    function eI(ff) {
      return eI = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ff) {
        return typeof ff
      } : function(ff) {
        return ff && "function" == typeof Symbol && ff.constructor === Symbol && ff !== Symbol.prototype ? "symbol" : typeof ff
      }, eI(ff)
    }

    function LI(ff, tf) {
      var If = Object.keys(ff);
      if (Object.getOwnPropertySymbols) {
        var bf = Object.getOwnPropertySymbols(ff);
        tf && (bf = bf.filter((function(tf) {
          return Object.getOwnPropertyDescriptor(ff, tf).enumerable
        }))), If.push.apply(If, bf)
      }
      return If
    }

    function nI(ff) {
      for (var tf = 1; tf < arguments.length; tf++) {
        var If = null != arguments[tf] ? arguments[tf] : {};
        tf % 2 ? LI(Object(If), !0).forEach((function(tf) {
          EI(ff, tf, If[tf])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ff, Object.getOwnPropertyDescriptors(If)) : LI(Object(If)).forEach((function(tf) {
          Object.defineProperty(ff, tf, Object.getOwnPropertyDescriptor(If, tf))
        }))
      }
      return ff
    }

    function EI(ff, tf, If) {
      return (tf = function(ff) {
        var tf = function(ff, tf) {
          if ("object" != eI(ff) || !ff) return ff;
          var If = ff[Symbol.toPrimitive];
          if (void 0 !== If) {
            var bf = If.call(ff, tf || "default");
            if ("object" != eI(bf)) return bf;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === tf ? String : Number)(ff)
        }(ff, "string");
        return "symbol" == eI(tf) ? tf : tf + ""
      }(tf)) in ff ? Object.defineProperty(ff, tf, {
        value: If,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ff[tf] = If, ff
    }

    function aI(ff) {
      var tf, If, ef, Lf = ff.element,
        nf = ff.tooltipEventType,
        Ef = ff.isActive,
        af = ff.activeCoordinate,
        df = ff.activePayload,
        sf = ff.offset,
        Df = ff.activeTooltipIndex,
        zf = ff.tooltipAxisBandSize,
        uf = ff.layout,
        Xf = ff.chartName,
        of = null !== (tf = Lf.props.cursor) && void 0 !== tf ? tf : null === (If = Lf.type.defaultProps) || void 0 === If ? void 0 : If.cursor;
      if (!Lf || !of || !Ef || !af || "ScatterChart" !== Xf && "axis" !== nf) return null;
      var wf = it.c;
      if ("ScatterChart" === Xf) ef = af, wf = fI;
      else if ("BarChart" === Xf) ef = function(ff, tf, If, bf) {
        var ef = bf / 2;
        return {
          stroke: "none",
          fill: "#ccc",
          x: "horizontal" === ff ? tf.x - ef : If.left + .5,
          y: "horizontal" === ff ? If.top + .5 : tf.y - ef,
          width: "horizontal" === ff ? bf : If.width - 1,
          height: "horizontal" === ff ? If.height - 1 : bf
        }
      }(uf, af, sf, zf), wf = kf.d;
      else if ("radial" === uf) {
        var Uf = tI(af),
          Jf = Uf.cx,
          rf = Uf.cy,
          Tf = Uf.radius;
        ef = {
          cx: Jf,
          cy: rf,
          startAngle: Uf.startAngle,
          endAngle: Uf.endAngle,
          innerRadius: Tf,
          outerRadius: Tf
        }, wf = II.c
      } else ef = {
        points: bI(uf, af, sf)
      }, wf = it.c;
      var Of = nI(nI(nI(nI({
        stroke: "#ccc",
        pointerEvents: "none"
      }, sf), ef), (0, Kf.e)(of, !1)), {}, {
        payload: df,
        payloadIndex: Df,
        className: (0, Cf.b)("recharts-tooltip-cursor", of.className)
      });
      return (0, bf.isValidElement)(of) ? (0, bf.cloneElement)(of, Of) : (0, bf.createElement)(wf, Of)
    }
    var dI = If(8466),
      cI = ["item"],
      sI = ["children", "className", "width", "height", "style", "compact", "title", "desc"];

    function DI(ff) {
      return DI = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ff) {
        return typeof ff
      } : function(ff) {
        return ff && "function" == typeof Symbol && ff.constructor === Symbol && ff !== Symbol.prototype ? "symbol" : typeof ff
      }, DI(ff)
    }

    function zI() {
      return zI = Object.assign ? Object.assign.bind() : function(ff) {
        for (var tf = 1; tf < arguments.length; tf++) {
          var If = arguments[tf];
          for (var bf in If) Object.prototype.hasOwnProperty.call(If, bf) && (ff[bf] = If[bf])
        }
        return ff
      }, zI.apply(this, arguments)
    }

    function uI(ff, tf) {
      return function(ff) {
        if (Array.isArray(ff)) return ff
      }(ff) || function(ff, tf) {
        var If = null == ff ? null : "undefined" != typeof Symbol && ff[Symbol.iterator] || ff["@@iterator"];
        if (null != If) {
          var bf, ef, Lf, nf, Ef = [],
            af = !0,
            df = !1;
          try {
            if (Lf = (If = If.call(ff)).next, 0 === tf) {
              if (Object(If) !== If) return;
              af = !1
            } else
              for (; !(af = (bf = Lf.call(If)).done) && (Ef.push(bf.value), Ef.length !== tf); af = !0);
          } catch (ff) {
            df = !0, ef = ff
          } finally {
            try {
              if (!af && null != If.return && (nf = If.return(), Object(nf) !== nf)) return
            } finally {
              if (df) throw ef
            }
          }
          return Ef
        }
      }(ff, tf) || TI(ff, tf) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function XI(ff, tf) {
      if (null == ff) return {};
      var If, bf, ef = function(ff, tf) {
        if (null == ff) return {};
        var If = {};
        for (var bf in ff)
          if (Object.prototype.hasOwnProperty.call(ff, bf)) {
            if (tf.indexOf(bf) >= 0) continue;
            If[bf] = ff[bf]
          } return If
      }(ff, tf);
      if (Object.getOwnPropertySymbols) {
        var Lf = Object.getOwnPropertySymbols(ff);
        for (bf = 0; bf < Lf.length; bf++) If = Lf[bf], tf.indexOf(If) >= 0 || Object.prototype.propertyIsEnumerable.call(ff, If) && (ef[If] = ff[If])
      }
      return ef
    }

    function oI(ff, tf) {
      for (var If = 0; If < tf.length; If++) {
        var bf = tf[If];
        bf.enumerable = bf.enumerable || !1, bf.configurable = !0, "value" in bf && (bf.writable = !0), Object.defineProperty(ff, BI(bf.key), bf)
      }
    }

    function CI(ff, tf, If) {
      return tf = UI(tf),
        function(ff, tf) {
          if (tf && ("object" === DI(tf) || "function" === typeof tf)) return tf;
          if (void 0 !== tf) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ff) {
            if (void 0 === ff) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ff
          }(ff)
        }(ff, wI() ? Reflect.construct(tf, If || [], UI(ff).constructor) : tf.apply(ff, If))
    }

    function wI() {
      try {
        var ff = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ff) {}
      return (wI = function() {
        return !!ff
      })()
    }

    function UI(ff) {
      return UI = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ff) {
        return ff.__proto__ || Object.getPrototypeOf(ff)
      }, UI(ff)
    }

    function JI(ff, tf) {
      return JI = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ff, tf) {
        return ff.__proto__ = tf, ff
      }, JI(ff, tf)
    }

    function rI(ff) {
      return function(ff) {
        if (Array.isArray(ff)) return OI(ff)
      }(ff) || function(ff) {
        if ("undefined" !== typeof Symbol && null != ff[Symbol.iterator] || null != ff["@@iterator"]) return Array.from(ff)
      }(ff) || TI(ff) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function TI(ff, tf) {
      if (ff) {
        if ("string" === typeof ff) return OI(ff, tf);
        var If = Object.prototype.toString.call(ff).slice(8, -1);
        return "Object" === If && ff.constructor && (If = ff.constructor.name), "Map" === If || "Set" === If ? Array.from(ff) : "Arguments" === If || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(If) ? OI(ff, tf) : void 0
      }
    }

    function OI(ff, tf) {
      (null == tf || tf > ff.length) && (tf = ff.length);
      for (var If = 0, bf = new Array(tf); If < tf; If++) bf[If] = ff[If];
      return bf
    }

    function kI(ff, tf) {
      var If = Object.keys(ff);
      if (Object.getOwnPropertySymbols) {
        var bf = Object.getOwnPropertySymbols(ff);
        tf && (bf = bf.filter((function(tf) {
          return Object.getOwnPropertyDescriptor(ff, tf).enumerable
        }))), If.push.apply(If, bf)
      }
      return If
    }

    function KI(ff) {
      for (var tf = 1; tf < arguments.length; tf++) {
        var If = null != arguments[tf] ? arguments[tf] : {};
        tf % 2 ? kI(Object(If), !0).forEach((function(tf) {
          lI(ff, tf, If[tf])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ff, Object.getOwnPropertyDescriptors(If)) : kI(Object(If)).forEach((function(tf) {
          Object.defineProperty(ff, tf, Object.getOwnPropertyDescriptor(If, tf))
        }))
      }
      return ff
    }

    function lI(ff, tf, If) {
      return (tf = BI(tf)) in ff ? Object.defineProperty(ff, tf, {
        value: If,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ff[tf] = If, ff
    }

    function BI(ff) {
      var tf = function(ff, tf) {
        if ("object" != DI(ff) || !ff) return ff;
        var If = ff[Symbol.toPrimitive];
        if (void 0 !== If) {
          var bf = If.call(ff, tf || "default");
          if ("object" != DI(bf)) return bf;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === tf ? String : Number)(ff)
      }(ff, "string");
      return "symbol" == DI(tf) ? tf : tf + ""
    }
    var QI = {
        xAxis: ["bottom", "top"],
        yAxis: ["left", "right"]
      },
      YI = {
        width: "100%",
        height: "100%"
      },
      AI = {
        x: 0,
        y: 0
      };

    function SI(ff) {
      return ff
    }
    var VI = function(ff, tf) {
      var If = tf.graphicalItems,
        bf = tf.dataStartIndex,
        ef = tf.dataEndIndex,
        Lf = (null !== If && void 0 !== If ? If : []).reduce((function(ff, tf) {
          var If = tf.props.data;
          return If && If.length ? [].concat(rI(ff), rI(If)) : ff
        }), []);
      return Lf.length > 0 ? Lf : ff && ff.length && (0, Yf.B)(bf) && (0, Yf.B)(ef) ? ff.slice(bf, ef + 1) : []
    };

    function jI(ff) {
      return "number" === ff ? [0, "auto"] : void 0
    }
    var RI = function(ff, tf, If, bf) {
        var ef = ff.graphicalItems,
          Lf = ff.tooltipAxis,
          nf = VI(tf, ff);
        return If < 0 || !ef || !ef.length || If >= nf.length ? null : ef.reduce((function(ef, Ef) {
          var af, df, sf = null !== (af = Ef.props.data) && void 0 !== af ? af : tf;
          if (sf && ff.dataStartIndex + ff.dataEndIndex !== 0 && ff.dataEndIndex - ff.dataStartIndex >= If && (sf = sf.slice(ff.dataStartIndex, ff.dataEndIndex + 1)), Lf.dataKey && !Lf.allowDuplicatedCategory) {
            var Df = void 0 === sf ? nf : sf;
            df = (0, Yf.d)(Df, Lf.dataKey, bf)
          } else df = sf && sf[If] || nf[If];
          return df ? [].concat(rI(ef), [(0, Qf.kb)(Ef, df)]) : ef
        }), [])
      },
      PI = function(ff, tf, If, bf) {
        var ef = bf || {
            x: ff.chartX,
            y: ff.chartY
          },
          Lf = function(ff, tf) {
            return "horizontal" === tf ? ff.x : "vertical" === tf ? ff.y : "centric" === tf ? ff.angle : ff.radius
          }(ef, If),
          nf = ff.orderedTooltipTicks,
          Ef = ff.tooltipAxis,
          af = ff.tooltipTicks,
          df = (0, Qf.f)(Lf, nf, af, Ef);
        if (df >= 0 && af) {
          var sf = af[df] && af[df].value,
            Df = RI(ff, tf, df, sf),
            zf = function(ff, tf, If, bf) {
              var ef = tf.find((function(ff) {
                return ff && ff.index === If
              }));
              if (ef) {
                if ("horizontal" === ff) return {
                  x: ef.coordinate,
                  y: bf.y
                };
                if ("vertical" === ff) return {
                  x: bf.x,
                  y: ef.coordinate
                };
                if ("centric" === ff) {
                  var Lf = ef.coordinate,
                    nf = bf.radius;
                  return KI(KI(KI({}, bf), (0, Vt.m)(bf.cx, bf.cy, nf, Lf)), {}, {
                    angle: Lf,
                    radius: nf
                  })
                }
                var Ef = ef.coordinate,
                  af = bf.angle;
                return KI(KI(KI({}, bf), (0, Vt.m)(bf.cx, bf.cy, Ef, af)), {}, {
                  angle: af,
                  radius: Ef
                })
              }
              return AI
            }(If, nf, df, ef);
          return {
            activeTooltipIndex: df,
            activeLabel: sf,
            activePayload: Df,
            activeCoordinate: zf
          }
        }
        return null
      },
      yI = function(ff, tf) {
        var If = tf.axes,
          bf = tf.graphicalItems,
          ef = tf.axisType,
          nf = tf.axisIdKey,
          Ef = tf.stackGroups,
          af = tf.dataStartIndex,
          sf = tf.dataEndIndex,
          Df = ff.layout,
          zf = ff.children,
          uf = ff.stackOffset,
          Xf = (0, Qf.rb)(Df, ef);
        return If.reduce((function(tf, If) {
          var of, Cf = void 0 !== If.type.defaultProps ? KI(KI({}, If.type.defaultProps), If.props) : If.props, wf = Cf.type, Uf = Cf.dataKey, Jf = Cf.allowDataOverflow, rf = Cf.allowDuplicatedCategory, Tf = Cf.scale, Of = Cf.ticks, kf = Cf.includeHidden, Kf = Cf[nf];
          if (tf[Kf]) return tf;
          var lf, Bf, Af, Sf = VI(ff.data, {
              graphicalItems: bf.filter((function(ff) {
                var tf;
                return (nf in ff.props ? ff.props[nf] : null === (tf = ff.type.defaultProps) || void 0 === tf ? void 0 : tf[nf]) === Kf
              })),
              dataStartIndex: af,
              dataEndIndex: sf
            }),
            Vf = Sf.length;
          (function(ff, tf, If) {
            if ("number" === If && !0 === tf && Array.isArray(ff)) {
              var bf = null === ff || void 0 === ff ? void 0 : ff[0],
                ef = null === ff || void 0 === ff ? void 0 : ff[1];
              if (bf && ef && (0, Yf.B)(bf) && (0, Yf.B)(ef)) return !0
            }
            return !1
          })(Cf.domain, Jf, wf) && (lf = (0, Qf.Eb)(Cf.domain, null, Jf), !Xf || "number" !== wf && "auto" === Tf || (Af = (0, Qf.L)(Sf, Uf, "category")));
          var jf = jI(wf);
          if (!lf || 0 === lf.length) {
            var Rf, Pf = null !== (Rf = Cf.domain) && void 0 !== Rf ? Rf : jf;
            if (Uf) {
              if (lf = (0, Qf.L)(Sf, Uf, wf), "category" === wf && Xf) {
                var yf = (0, Yf.r)(lf);
                rf && yf ? (Bf = lf, lf = df()(0, Vf)) : rf || (lf = (0, Qf.tb)(Pf, lf, If).reduce((function(ff, tf) {
                  return ff.indexOf(tf) >= 0 ? ff : [].concat(rI(ff), [tf])
                }), []))
              } else if ("category" === wf) lf = rf ? lf.filter((function(ff) {
                return "" !== ff && !Lf()(ff)
              })) : (0, Qf.tb)(Pf, lf, If).reduce((function(ff, tf) {
                return ff.indexOf(tf) >= 0 || "" === tf || Lf()(tf) ? ff : [].concat(rI(ff), [tf])
              }), []);
              else if ("number" === wf) {
                var mf = (0, Qf.xb)(Sf, bf.filter((function(ff) {
                  var tf, If, bf = nf in ff.props ? ff.props[nf] : null === (tf = ff.type.defaultProps) || void 0 === tf ? void 0 : tf[nf],
                    ef = "hide" in ff.props ? ff.props.hide : null === (If = ff.type.defaultProps) || void 0 === If ? void 0 : If.hide;
                  return bf === Kf && (kf || !ef)
                })), Uf, ef, Df);
                mf && (lf = mf)
              }!Xf || "number" !== wf && "auto" === Tf || (Af = (0, Qf.L)(Sf, Uf, "category"))
            } else lf = Xf ? df()(0, Vf) : Ef && Ef[Kf] && Ef[Kf].hasStack && "number" === wf ? "expand" === uf ? [0, 1] : (0, Qf.S)(Ef[Kf].stackGroups, af, sf) : (0, Qf.P)(Sf, bf.filter((function(ff) {
              var tf = nf in ff.props ? ff.props[nf] : ff.type.defaultProps[nf],
                If = "hide" in ff.props ? ff.props.hide : ff.type.defaultProps.hide;
              return tf === Kf && (kf || !If)
            })), wf, Df, !0);
            if ("number" === wf) lf = St(zf, lf, Kf, ef, Of), Pf && (lf = (0, Qf.Eb)(Pf, lf, Jf));
            else if ("category" === wf && Pf) {
              var hf = Pf;
              lf.every((function(ff) {
                return hf.indexOf(ff) >= 0
              })) && (lf = hf)
            }
          }
          return KI(KI({}, tf), {}, lI({}, Kf, KI(KI({}, Cf), {}, {
            axisType: ef,
            domain: lf,
            categoricalDomain: Af,
            duplicateDomain: Bf,
            originalDomain: null !== (of = Cf.domain) && void 0 !== of ? of : jf,
            isCategorical: Xf,
            layout: Df
          })))
        }), {})
      },
      mI = function(ff, tf) {
        var If = tf.axisType,
          bf = void 0 === If ? "xAxis" : If,
          ef = tf.AxisComp,
          Lf = tf.graphicalItems,
          nf = tf.stackGroups,
          Ef = tf.dataStartIndex,
          af = tf.dataEndIndex,
          sf = ff.children,
          zf = "".concat(bf, "Id"),
          uf = (0, Kf.f)(sf, ef),
          Xf = {};
        return uf && uf.length ? Xf = yI(ff, {
          axes: uf,
          graphicalItems: Lf,
          axisType: bf,
          axisIdKey: zf,
          stackGroups: nf,
          dataStartIndex: Ef,
          dataEndIndex: af
        }) : Lf && Lf.length && (Xf = function(ff, tf) {
          var If = tf.graphicalItems,
            bf = tf.Axis,
            ef = tf.axisType,
            Lf = tf.axisIdKey,
            nf = tf.stackGroups,
            Ef = tf.dataStartIndex,
            af = tf.dataEndIndex,
            sf = ff.layout,
            zf = ff.children,
            uf = VI(ff.data, {
              graphicalItems: If,
              dataStartIndex: Ef,
              dataEndIndex: af
            }),
            Xf = uf.length,
            of = (0, Qf.rb)(sf, ef),
            Cf = -1;
          return If.reduce((function(ff, tf) {
            var wf, Uf = (void 0 !== tf.type.defaultProps ? KI(KI({}, tf.type.defaultProps), tf.props) : tf.props)[Lf],
              Jf = jI("number");
            return ff[Uf] ? ff : (Cf++, of ? wf = df()(0, Xf) : nf && nf[Uf] && nf[Uf].hasStack ? (wf = (0, Qf.S)(nf[Uf].stackGroups, Ef, af), wf = St(zf, wf, Uf, ef)) : (wf = (0, Qf.Eb)(Jf, (0, Qf.P)(uf, If.filter((function(ff) {
              var tf, If, bf = Lf in ff.props ? ff.props[Lf] : null === (tf = ff.type.defaultProps) || void 0 === tf ? void 0 : tf[Lf],
                ef = "hide" in ff.props ? ff.props.hide : null === (If = ff.type.defaultProps) || void 0 === If ? void 0 : If.hide;
              return bf === Uf && !ef
            })), "number", sf), bf.defaultProps.allowDataOverflow), wf = St(zf, wf, Uf, ef)), KI(KI({}, ff), {}, lI({}, Uf, KI(KI({
              axisType: ef
            }, bf.defaultProps), {}, {
              hide: !0,
              orientation: Df()(QI, "".concat(ef, ".").concat(Cf % 2), null),
              domain: wf,
              originalDomain: Jf,
              isCategorical: of,
              layout: sf
            }))))
          }), {})
        }(ff, {
          Axis: ef,
          graphicalItems: Lf,
          axisType: bf,
          axisIdKey: zf,
          stackGroups: nf,
          dataStartIndex: Ef,
          dataEndIndex: af
        })), Xf
      },
      hI = function(ff) {
        var tf = ff.children,
          If = ff.defaultShowTooltip,
          bf = (0, Kf.j)(tf, gf),
          ef = 0,
          Lf = 0;
        return ff.data && 0 !== ff.data.length && (Lf = ff.data.length - 1), bf && bf.props && (bf.props.startIndex >= 0 && (ef = bf.props.startIndex), bf.props.endIndex >= 0 && (Lf = bf.props.endIndex)), {
          chartX: 0,
          chartY: 0,
          dataStartIndex: ef,
          dataEndIndex: Lf,
          activeTooltipIndex: -1,
          isTooltipActive: Boolean(If)
        }
      },
      vI = function(ff) {
        return "horizontal" === ff ? {
          numericAxisName: "yAxis",
          cateAxisName: "xAxis"
        } : "vertical" === ff ? {
          numericAxisName: "xAxis",
          cateAxisName: "yAxis"
        } : "centric" === ff ? {
          numericAxisName: "radiusAxis",
          cateAxisName: "angleAxis"
        } : {
          numericAxisName: "angleAxis",
          cateAxisName: "radiusAxis"
        }
      },
      NI = function(ff, tf) {
        return "xAxis" === tf ? ff[tf].width : "yAxis" === tf ? ff[tf].height : void 0
      },
      GI = function(ff) {
        var tf = ff.chartName,
          If = ff.GraphicalChild,
          ef = ff.defaultTooltipEventType,
          nf = void 0 === ef ? "axis" : ef,
          af = ff.validateTooltipEventTypes,
          df = void 0 === af ? ["axis"] : af,
          sf = ff.axisComponents,
          zf = ff.legendContent,
          Xf = ff.formatAxisMap,
          lf = ff.defaultProps,
          Bf = function(ff, tf) {
            var If = tf.graphicalItems,
              bf = tf.stackGroups,
              ef = tf.offset,
              nf = tf.updateId,
              Ef = tf.dataStartIndex,
              af = tf.dataEndIndex,
              df = ff.barSize,
              Df = ff.layout,
              zf = ff.barGap,
              uf = ff.barCategoryGap,
              Xf = ff.maxBarSize,
              of = vI(Df),
              Cf = of.numericAxisName,
              Uf = of.cateAxisName,
              Jf = function(ff) {
                return !(!ff || !ff.length) && ff.some((function(ff) {
                  var tf = (0, Kf.m)(ff && ff.type);
                  return tf && tf.indexOf("Bar") >= 0
                }))
              }(If),
              rf = [];
            return If.forEach((function(If, of) {
              var Tf = VI(ff.data, {
                  graphicalItems: [If],
                  dataStartIndex: Ef,
                  dataEndIndex: af
                }),
                Of = void 0 !== If.type.defaultProps ? KI(KI({}, If.type.defaultProps), If.props) : If.props,
                kf = Of.dataKey,
                lf = Of.maxBarSize,
                Bf = Of["".concat(Cf, "Id")],
                Yf = Of["".concat(Uf, "Id")],
                Af = sf.reduce((function(ff, If) {
                  var bf = tf["".concat(If.axisType, "Map")],
                    ef = Of["".concat(If.axisType, "Id")];
                  bf && bf[ef] || "zAxis" === If.axisType || (0, wf.b)(!1);
                  var Lf = bf[ef];
                  return KI(KI({}, ff), {}, lI(lI({}, If.axisType, Lf), "".concat(If.axisType, "Ticks"), (0, Qf.fb)(Lf)))
                }), {}),
                Sf = Af[Uf],
                Vf = Af["".concat(Uf, "Ticks")],
                jf = bf && bf[Bf] && bf[Bf].hasStack && (0, Qf.bb)(If, bf[Bf].stackGroups),
                Rf = (0, Kf.m)(If.type).indexOf("Bar") >= 0,
                Pf = (0, Qf.q)(Sf, Vf),
                yf = [],
                mf = Jf && (0, Qf.w)({
                  barSize: df,
                  stackGroups: bf,
                  totalSize: NI(Af, Uf)
                });
              if (Rf) {
                var hf, vf, Nf = Lf()(lf) ? Xf : lf,
                  Gf = null !== (hf = null !== (vf = (0, Qf.q)(Sf, Vf, !0)) && void 0 !== vf ? vf : Nf) && void 0 !== hf ? hf : 0;
                yf = (0, Qf.s)({
                  barGap: zf,
                  barCategoryGap: uf,
                  bandSize: Gf !== Pf ? Gf : Pf,
                  sizeList: mf[Yf],
                  maxBarSize: Nf
                }), Gf !== Pf && (yf = yf.map((function(ff) {
                  return KI(KI({}, ff), {}, {
                    position: KI(KI({}, ff.position), {}, {
                      offset: ff.position.offset - Gf / 2
                    })
                  })
                })))
              }
              var Zf = If && If.type && If.type.getComposedData;
              Zf && rf.push({
                props: KI(KI({}, Zf(KI(KI({}, Af), {}, {
                  displayedData: Tf,
                  props: ff,
                  dataKey: kf,
                  item: If,
                  bandSize: Pf,
                  barPosition: yf,
                  offset: ef,
                  stackedData: jf,
                  layout: Df,
                  dataStartIndex: Ef,
                  dataEndIndex: af
                }))), {}, lI(lI(lI({
                  key: If.key || "item-".concat(of)
                }, Cf, Af[Cf]), Uf, Af[Uf]), "animationId", nf)),
                childIndex: (0, Kf.x)(If, ff.children),
                item: If
              })
            })), rf
          },
          Af = function(ff, bf) {
            var ef = ff.props,
              Lf = ff.dataStartIndex,
              nf = ff.dataEndIndex,
              Ef = ff.updateId;
            if (!(0, Kf.A)({
                props: ef
              })) return null;
            var af = ef.children,
              df = ef.layout,
              zf = ef.stackOffset,
              of = ef.data,
              Cf = ef.reverseStackOrder,
              wf = vI(df),
              Uf = wf.numericAxisName,
              Jf = wf.cateAxisName,
              rf = (0, Kf.f)(af, If),
              Of = (0, Qf._)(of, rf, "".concat(Uf, "Id"), "".concat(Jf, "Id"), zf, Cf),
              kf = sf.reduce((function(ff, tf) {
                var If = "".concat(tf.axisType, "Map");
                return KI(KI({}, ff), {}, lI({}, If, mI(ef, KI(KI({}, tf), {}, {
                  graphicalItems: rf,
                  stackGroups: tf.axisType === Uf && Of,
                  dataStartIndex: Lf,
                  dataEndIndex: nf
                }))))
              }), {}),
              lf = function(ff, tf) {
                var If = ff.props,
                  bf = ff.graphicalItems,
                  ef = ff.xAxisMap,
                  Lf = void 0 === ef ? {} : ef,
                  nf = ff.yAxisMap,
                  Ef = void 0 === nf ? {} : nf,
                  af = If.width,
                  df = If.height,
                  sf = If.children,
                  zf = If.margin || {},
                  uf = (0, Kf.j)(sf, gf),
                  Xf = (0, Kf.j)(sf, Tf.d),
                  of = Object.keys(Ef).reduce((function(ff, tf) {
                    var If = Ef[tf],
                      bf = If.orientation;
                    return If.mirror || If.hide ? ff : KI(KI({}, ff), {}, lI({}, bf, ff[bf] + If.width))
                  }), {
                    left: zf.left || 0,
                    right: zf.right || 0
                  }),
                  Cf = Object.keys(Lf).reduce((function(ff, tf) {
                    var If = Lf[tf],
                      bf = If.orientation;
                    return If.mirror || If.hide ? ff : KI(KI({}, ff), {}, lI({}, bf, Df()(ff, "".concat(bf)) + If.height))
                  }), {
                    top: zf.top || 0,
                    bottom: zf.bottom || 0
                  }),
                  wf = KI(KI({}, Cf), of),
                  Uf = wf.bottom;
                uf && (wf.bottom += uf.props.height || gf.defaultProps.height), Xf && tf && (wf = (0, Qf.b)(wf, bf, If, tf));
                var Jf = af - wf.left - wf.right,
                  rf = df - wf.top - wf.bottom;
                return KI(KI({
                  brushBottom: Uf
                }, wf), {}, {
                  width: Math.max(Jf, 0),
                  height: Math.max(rf, 0)
                })
              }(KI(KI({}, kf), {}, {
                props: ef,
                graphicalItems: rf
              }), null === bf || void 0 === bf ? void 0 : bf.legendBBox);
            Object.keys(kf).forEach((function(ff) {
              kf[ff] = Xf(ef, kf[ff], lf, ff.replace("Map", ""), tf)
            }));
            var Af = function(ff) {
                var tf = (0, Yf.h)(ff),
                  If = (0, Qf.fb)(tf, !1, !0);
                return {
                  tooltipTicks: If,
                  orderedTooltipTicks: uf()(If, (function(ff) {
                    return ff.coordinate
                  })),
                  tooltipAxis: tf,
                  tooltipAxisBandSize: (0, Qf.q)(tf, If)
                }
              }(kf["".concat(Jf, "Map")]),
              Sf = Bf(ef, KI(KI({}, kf), {}, {
                dataStartIndex: Lf,
                dataEndIndex: nf,
                updateId: Ef,
                graphicalItems: rf,
                stackGroups: Of,
                offset: lf
              }));
            return KI(KI({
              formattedGraphicalItems: Sf,
              graphicalItems: rf,
              offset: lf,
              stackGroups: Of
            }, Af), kf)
          },
          Sf = function(ff) {
            function If(ff) {
              var ef, nf, af;
              return function(ff, tf) {
                if (!(ff instanceof tf)) throw new TypeError("Cannot call a class as a function")
              }(this, If), lI(af = CI(this, If, [ff]), "eventEmitterSymbol", Symbol("rechartsEventEmitter")), lI(af, "accessibilityManager", new Zt), lI(af, "handleLegendBBoxUpdate", (function(ff) {
                if (ff) {
                  var tf = af.state,
                    If = tf.dataStartIndex,
                    bf = tf.dataEndIndex,
                    ef = tf.updateId;
                  af.setState(KI({
                    legendBBox: ff
                  }, Af({
                    props: af.props,
                    dataStartIndex: If,
                    dataEndIndex: bf,
                    updateId: ef
                  }, KI(KI({}, af.state), {}, {
                    legendBBox: ff
                  }))))
                }
              })), lI(af, "handleReceiveSyncEvent", (function(ff, tf, If) {
                if (af.props.syncId === ff) {
                  if (If === af.eventEmitterSymbol && "function" !== typeof af.props.syncMethod) return;
                  af.applySyncEvent(tf)
                }
              })), lI(af, "handleBrushChange", (function(ff) {
                var tf = ff.startIndex,
                  If = ff.endIndex;
                if (tf !== af.state.dataStartIndex || If !== af.state.dataEndIndex) {
                  var bf = af.state.updateId;
                  af.setState((function() {
                    return KI({
                      dataStartIndex: tf,
                      dataEndIndex: If
                    }, Af({
                      props: af.props,
                      dataStartIndex: tf,
                      dataEndIndex: If,
                      updateId: bf
                    }, af.state))
                  })), af.triggerSyncEvent({
                    dataStartIndex: tf,
                    dataEndIndex: If
                  })
                }
              })), lI(af, "handleMouseEnter", (function(ff) {
                var tf = af.getMouseInfo(ff);
                if (tf) {
                  var If = KI(KI({}, tf), {}, {
                    isTooltipActive: !0
                  });
                  af.setState(If), af.triggerSyncEvent(If);
                  var bf = af.props.onMouseEnter;
                  Ef()(bf) && bf(If, ff)
                }
              })), lI(af, "triggeredAfterMouseMove", (function(ff) {
                var tf = af.getMouseInfo(ff),
                  If = tf ? KI(KI({}, tf), {}, {
                    isTooltipActive: !0
                  }) : {
                    isTooltipActive: !1
                  };
                af.setState(If), af.triggerSyncEvent(If);
                var bf = af.props.onMouseMove;
                Ef()(bf) && bf(If, ff)
              })), lI(af, "handleItemMouseEnter", (function(ff) {
                af.setState((function() {
                  return {
                    isTooltipActive: !0,
                    activeItem: ff,
                    activePayload: ff.tooltipPayload,
                    activeCoordinate: ff.tooltipPosition || {
                      x: ff.cx,
                      y: ff.cy
                    }
                  }
                }))
              })), lI(af, "handleItemMouseLeave", (function() {
                af.setState((function() {
                  return {
                    isTooltipActive: !1
                  }
                }))
              })), lI(af, "handleMouseMove", (function(ff) {
                ff.persist(), af.throttleTriggeredAfterMouseMove(ff)
              })), lI(af, "handleMouseLeave", (function(ff) {
                af.throttleTriggeredAfterMouseMove.cancel();
                var tf = {
                  isTooltipActive: !1
                };
                af.setState(tf), af.triggerSyncEvent(tf);
                var If = af.props.onMouseLeave;
                Ef()(If) && If(tf, ff)
              })), lI(af, "handleOuterEvent", (function(ff) {
                var tf, If = (0, Kf.q)(ff),
                  bf = Df()(af.props, "".concat(If));
                If && Ef()(bf) && bf(null !== (tf = /.*touch.*/i.test(If) ? af.getMouseInfo(ff.changedTouches[0]) : af.getMouseInfo(ff)) && void 0 !== tf ? tf : {}, ff)
              })), lI(af, "handleClick", (function(ff) {
                var tf = af.getMouseInfo(ff);
                if (tf) {
                  var If = KI(KI({}, tf), {}, {
                    isTooltipActive: !0
                  });
                  af.setState(If), af.triggerSyncEvent(If);
                  var bf = af.props.onClick;
                  Ef()(bf) && bf(If, ff)
                }
              })), lI(af, "handleMouseDown", (function(ff) {
                var tf = af.props.onMouseDown;
                Ef()(tf) && tf(af.getMouseInfo(ff), ff)
              })), lI(af, "handleMouseUp", (function(ff) {
                var tf = af.props.onMouseUp;
                Ef()(tf) && tf(af.getMouseInfo(ff), ff)
              })), lI(af, "handleTouchMove", (function(ff) {
                null != ff.changedTouches && ff.changedTouches.length > 0 && af.throttleTriggeredAfterMouseMove(ff.changedTouches[0])
              })), lI(af, "handleTouchStart", (function(ff) {
                null != ff.changedTouches && ff.changedTouches.length > 0 && af.handleMouseDown(ff.changedTouches[0])
              })), lI(af, "handleTouchEnd", (function(ff) {
                null != ff.changedTouches && ff.changedTouches.length > 0 && af.handleMouseUp(ff.changedTouches[0])
              })), lI(af, "handleDoubleClick", (function(ff) {
                var tf = af.props.onDoubleClick;
                Ef()(tf) && tf(af.getMouseInfo(ff), ff)
              })), lI(af, "handleContextMenu", (function(ff) {
                var tf = af.props.onContextMenu;
                Ef()(tf) && tf(af.getMouseInfo(ff), ff)
              })), lI(af, "triggerSyncEvent", (function(ff) {
                void 0 !== af.props.syncId && Pt.emit(yt, af.props.syncId, ff, af.eventEmitterSymbol)
              })), lI(af, "applySyncEvent", (function(ff) {
                var tf = af.props,
                  If = tf.layout,
                  bf = tf.syncMethod,
                  ef = af.state.updateId,
                  Lf = ff.dataStartIndex,
                  nf = ff.dataEndIndex;
                if (void 0 !== ff.dataStartIndex || void 0 !== ff.dataEndIndex) af.setState(KI({
                  dataStartIndex: Lf,
                  dataEndIndex: nf
                }, Af({
                  props: af.props,
                  dataStartIndex: Lf,
                  dataEndIndex: nf,
                  updateId: ef
                }, af.state)));
                else if (void 0 !== ff.activeTooltipIndex) {
                  var Ef = ff.chartX,
                    df = ff.chartY,
                    sf = ff.activeTooltipIndex,
                    Df = af.state,
                    zf = Df.offset,
                    uf = Df.tooltipTicks;
                  if (!zf) return;
                  if ("function" === typeof bf) sf = bf(uf, ff);
                  else if ("value" === bf) {
                    sf = -1;
                    for (var Xf = 0; Xf < uf.length; Xf++)
                      if (uf[Xf].value === ff.activeLabel) {
                        sf = Xf;
                        break
                      }
                  }
                  var of = KI(KI({}, zf), {}, {
                    x: zf.left,
                    y: zf.top
                  }), Cf = Math.min(Ef, of.x + of.width), wf = Math.min(df, of.y + of.height), Uf = uf[sf] && uf[sf].value, Jf = RI(af.state, af.props.data, sf), rf = uf[sf] ? {
                    x: "horizontal" === If ? uf[sf].coordinate : Cf,
                    y: "horizontal" === If ? wf : uf[sf].coordinate
                  } : AI;
                  af.setState(KI(KI({}, ff), {}, {
                    activeLabel: Uf,
                    activeCoordinate: rf,
                    activePayload: Jf,
                    activeTooltipIndex: sf
                  }))
                } else af.setState(ff)
              })), lI(af, "renderCursor", (function(ff) {
                var If, ef = af.state,
                  Lf = ef.isTooltipActive,
                  nf = ef.activeCoordinate,
                  Ef = ef.activePayload,
                  df = ef.offset,
                  sf = ef.activeTooltipIndex,
                  Df = ef.tooltipAxisBandSize,
                  zf = af.getTooltipEventType(),
                  uf = null !== (If = ff.props.active) && void 0 !== If ? If : Lf,
                  Xf = af.props.layout,
                  of = ff.key || "_recharts-cursor";
                return bf.createElement(aI, {
                  key: of,
                  activeCoordinate: nf,
                  activePayload: Ef,
                  activeTooltipIndex: sf,
                  chartName: tf,
                  element: ff,
                  isActive: uf,
                  layout: Xf,
                  offset: df,
                  tooltipAxisBandSize: Df,
                  tooltipEventType: zf
                })
              })), lI(af, "renderPolarAxis", (function(ff, tf, If) {
                var ef = Df()(ff, "type.axisType"),
                  Lf = Df()(af.state, "".concat(ef, "Map")),
                  nf = ff.type.defaultProps,
                  Ef = void 0 !== nf ? KI(KI({}, nf), ff.props) : ff.props,
                  df = Lf && Lf[Ef["".concat(ef, "Id")]];
                return (0, bf.cloneElement)(ff, KI(KI({}, df), {}, {
                  className: (0, Cf.b)(ef, df.className),
                  key: ff.key || "".concat(tf, "-").concat(If),
                  ticks: (0, Qf.fb)(df, !0)
                }))
              })), lI(af, "renderPolarGrid", (function(ff) {
                var tf = ff.props,
                  If = tf.radialLines,
                  ef = tf.polarAngles,
                  Lf = tf.polarRadius,
                  nf = af.state,
                  Ef = nf.radiusAxisMap,
                  df = nf.angleAxisMap,
                  sf = (0, Yf.h)(Ef),
                  Df = (0, Yf.h)(df),
                  zf = Df.cx,
                  uf = Df.cy,
                  Xf = Df.innerRadius,
                  of = Df.outerRadius;
                return (0, bf.cloneElement)(ff, {
                  polarAngles: Array.isArray(ef) ? ef : (0, Qf.fb)(Df, !0).map((function(ff) {
                    return ff.coordinate
                  })),
                  polarRadius: Array.isArray(Lf) ? Lf : (0, Qf.fb)(sf, !0).map((function(ff) {
                    return ff.coordinate
                  })),
                  cx: zf,
                  cy: uf,
                  innerRadius: Xf,
                  outerRadius: of,
                  key: ff.key || "polar-grid",
                  radialLines: If
                })
              })), lI(af, "renderLegend", (function() {
                var ff = af.state.formattedGraphicalItems,
                  tf = af.props,
                  If = tf.children,
                  ef = tf.width,
                  Lf = tf.height,
                  nf = af.props.margin || {},
                  Ef = ef - (nf.left || 0) - (nf.right || 0),
                  df = (0, Ff.b)({
                    children: If,
                    formattedGraphicalItems: ff,
                    legendWidth: Ef,
                    legendContent: zf
                  });
                if (!df) return null;
                var sf = df.item,
                  Df = XI(df, cI);
                return (0, bf.cloneElement)(sf, KI(KI({}, Df), {}, {
                  chartWidth: ef,
                  chartHeight: Lf,
                  margin: nf,
                  onBBoxUpdate: af.handleLegendBBoxUpdate
                }))
              })), lI(af, "renderTooltip", (function() {
                var ff, tf = af.props,
                  If = tf.children,
                  ef = tf.accessibilityLayer,
                  Lf = (0, Kf.j)(If, rf.d);
                if (!Lf) return null;
                var nf = af.state,
                  Ef = nf.isTooltipActive,
                  df = nf.activeCoordinate,
                  sf = nf.activePayload,
                  Df = nf.activeLabel,
                  zf = nf.offset,
                  uf = null !== (ff = Lf.props.active) && void 0 !== ff ? ff : Ef;
                return (0, bf.cloneElement)(Lf, {
                  viewBox: KI(KI({}, zf), {}, {
                    x: zf.left,
                    y: zf.top
                  }),
                  active: uf,
                  label: Df,
                  payload: uf ? sf : [],
                  coordinate: df,
                  accessibilityLayer: ef
                })
              })), lI(af, "renderBrush", (function(ff) {
                var tf = af.props,
                  If = tf.margin,
                  ef = tf.data,
                  Lf = af.state,
                  nf = Lf.offset,
                  Ef = Lf.dataStartIndex,
                  df = Lf.dataEndIndex,
                  sf = Lf.updateId;
                return (0, bf.cloneElement)(ff, {
                  key: ff.key || "_recharts-brush",
                  onChange: (0, Qf.k)(af.handleBrushChange, ff.props.onChange),
                  data: ef,
                  x: (0, Yf.B)(ff.props.x) ? ff.props.x : nf.left,
                  y: (0, Yf.B)(ff.props.y) ? ff.props.y : nf.top + nf.height + nf.brushBottom - (If.bottom || 0),
                  width: (0, Yf.B)(ff.props.width) ? ff.props.width : nf.width,
                  startIndex: Ef,
                  endIndex: df,
                  updateId: "brush-".concat(sf)
                })
              })), lI(af, "renderReferenceElement", (function(ff, tf, If) {
                if (!ff) return null;
                var ef = af.clipPathId,
                  Lf = af.state,
                  nf = Lf.xAxisMap,
                  Ef = Lf.yAxisMap,
                  df = Lf.offset,
                  sf = ff.type.defaultProps || {},
                  Df = ff.props,
                  zf = Df.xAxisId,
                  uf = void 0 === zf ? sf.xAxisId : zf,
                  Xf = Df.yAxisId,
                  of = void 0 === Xf ? sf.yAxisId : Xf;
                return (0, bf.cloneElement)(ff, {
                  key: ff.key || "".concat(tf, "-").concat(If),
                  xAxis: nf[uf],
                  yAxis: Ef[of],
                  viewBox: {
                    x: df.left,
                    y: df.top,
                    width: df.width,
                    height: df.height
                  },
                  clipPathId: ef
                })
              })), lI(af, "renderActivePoints", (function(ff) {
                var tf = ff.item,
                  bf = ff.activePoint,
                  ef = ff.basePoint,
                  Lf = ff.childIndex,
                  nf = ff.isRange,
                  Ef = [],
                  af = tf.props.key,
                  df = void 0 !== tf.item.type.defaultProps ? KI(KI({}, tf.item.type.defaultProps), tf.item.props) : tf.item.props,
                  sf = df.activeDot,
                  Df = KI(KI({
                    index: Lf,
                    dataKey: df.dataKey,
                    cx: bf.x,
                    cy: bf.y,
                    r: 4,
                    fill: (0, Qf.W)(tf.item),
                    strokeWidth: 2,
                    stroke: "#fff",
                    payload: bf.payload,
                    value: bf.value
                  }, (0, Kf.e)(sf, !1)), (0, mt.n)(sf));
                return Ef.push(If.renderActiveDot(sf, Df, "".concat(af, "-activePoint-").concat(Lf))), ef ? Ef.push(If.renderActiveDot(sf, KI(KI({}, Df), {}, {
                  cx: ef.x,
                  cy: ef.y
                }), "".concat(af, "-basePoint-").concat(Lf))) : nf && Ef.push(null), Ef
              })), lI(af, "renderGraphicChild", (function(ff, tf, If) {
                var ef = af.filterFormatItem(ff, tf, If);
                if (!ef) return null;
                var nf = af.getTooltipEventType(),
                  Ef = af.state,
                  df = Ef.isTooltipActive,
                  sf = Ef.tooltipAxis,
                  Df = Ef.activeTooltipIndex,
                  zf = Ef.activeLabel,
                  uf = af.props.children,
                  Xf = (0, Kf.j)(uf, rf.d),
                  of = ef.props,
                  Cf = of.points,
                  wf = of.isRange,
                  Uf = of.baseLine,
                  Jf = void 0 !== ef.item.type.defaultProps ? KI(KI({}, ef.item.type.defaultProps), ef.item.props) : ef.item.props,
                  Tf = Jf.activeDot,
                  Of = Jf.hide,
                  kf = Jf.activeBar,
                  lf = Jf.activeShape,
                  Bf = Boolean(!Of && df && Xf && (Tf || kf || lf)),
                  Af = {};
                "axis" !== nf && Xf && "click" === Xf.props.trigger ? Af = {
                  onClick: (0, Qf.k)(af.handleItemMouseEnter, ff.props.onClick)
                } : "axis" !== nf && (Af = {
                  onMouseLeave: (0, Qf.k)(af.handleItemMouseLeave, ff.props.onMouseLeave),
                  onMouseEnter: (0, Qf.k)(af.handleItemMouseEnter, ff.props.onMouseEnter)
                });
                var Sf = (0, bf.cloneElement)(ff, KI(KI({}, ef.props), Af));
                if (Bf) {
                  if (!(Df >= 0)) {
                    var Vf, jf = (null !== (Vf = af.getItemByXY(af.state.activeCoordinate)) && void 0 !== Vf ? Vf : {
                        graphicalItem: Sf
                      }).graphicalItem,
                      Rf = jf.item,
                      Pf = void 0 === Rf ? ff : Rf,
                      yf = jf.childIndex,
                      mf = KI(KI(KI({}, ef.props), Af), {}, {
                        activeIndex: yf
                      });
                    return [(0, bf.cloneElement)(Pf, mf), null, null]
                  }
                  var hf, vf;
                  if (sf.dataKey && !sf.allowDuplicatedCategory) {
                    var Nf = "function" === typeof sf.dataKey ? function(ff) {
                      return "function" === typeof sf.dataKey ? sf.dataKey(ff.payload) : null
                    } : "payload.".concat(sf.dataKey.toString());
                    hf = (0, Yf.d)(Cf, Nf, zf), vf = wf && Uf && (0, Yf.d)(Uf, Nf, zf)
                  } else hf = null === Cf || void 0 === Cf ? void 0 : Cf[Df], vf = wf && Uf && Uf[Df];
                  if (lf || kf) {
                    var Gf = void 0 !== ff.props.activeIndex ? ff.props.activeIndex : Df;
                    return [(0, bf.cloneElement)(ff, KI(KI(KI({}, ef.props), Af), {}, {
                      activeIndex: Gf
                    })), null, null]
                  }
                  if (!Lf()(hf)) return [Sf].concat(rI(af.renderActivePoints({
                    item: ef,
                    activePoint: hf,
                    basePoint: vf,
                    childIndex: Df,
                    isRange: wf
                  })))
                }
                return wf ? [Sf, null, null] : [Sf, null]
              })), lI(af, "renderCustomized", (function(ff, tf, If) {
                return (0, bf.cloneElement)(ff, KI(KI({
                  key: "recharts-customized-".concat(If)
                }, af.props), af.state))
              })), lI(af, "renderMap", {
                CartesianGrid: {
                  handler: SI,
                  once: !0
                },
                ReferenceArea: {
                  handler: af.renderReferenceElement
                },
                ReferenceLine: {
                  handler: SI
                },
                ReferenceDot: {
                  handler: af.renderReferenceElement
                },
                XAxis: {
                  handler: SI
                },
                YAxis: {
                  handler: SI
                },
                Brush: {
                  handler: af.renderBrush,
                  once: !0
                },
                Bar: {
                  handler: af.renderGraphicChild
                },
                Line: {
                  handler: af.renderGraphicChild
                },
                Area: {
                  handler: af.renderGraphicChild
                },
                Radar: {
                  handler: af.renderGraphicChild
                },
                RadialBar: {
                  handler: af.renderGraphicChild
                },
                Scatter: {
                  handler: af.renderGraphicChild
                },
                Pie: {
                  handler: af.renderGraphicChild
                },
                Funnel: {
                  handler: af.renderGraphicChild
                },
                Tooltip: {
                  handler: af.renderCursor,
                  once: !0
                },
                PolarGrid: {
                  handler: af.renderPolarGrid,
                  once: !0
                },
                PolarAngleAxis: {
                  handler: af.renderPolarAxis
                },
                PolarRadiusAxis: {
                  handler: af.renderPolarAxis
                },
                Customized: {
                  handler: af.renderCustomized
                }
              }), af.clipPathId = "".concat(null !== (ef = ff.id) && void 0 !== ef ? ef : (0, Yf.E)("recharts"), "-clip"), af.throttleTriggeredAfterMouseMove = of()(af.triggeredAfterMouseMove, null !== (nf = ff.throttleDelay) && void 0 !== nf ? nf : 1e3 / 60), af.state = {}, af
            }
            return function(ff, tf) {
              if ("function" !== typeof tf && null !== tf) throw new TypeError("Super expression must either be null or a function");
              ff.prototype = Object.create(tf && tf.prototype, {
                constructor: {
                  value: ff,
                  writable: !0,
                  configurable: !0
                }
              }), Object.defineProperty(ff, "prototype", {
                writable: !1
              }), tf && JI(ff, tf)
            }(If, ff), ef = If, af = [{
              key: "componentDidMount",
              value: function() {
                var ff, tf;
                this.addListener(), this.accessibilityManager.setDetails({
                  container: this.container,
                  offset: {
                    left: null !== (ff = this.props.margin.left) && void 0 !== ff ? ff : 0,
                    top: null !== (tf = this.props.margin.top) && void 0 !== tf ? tf : 0
                  },
                  coordinateList: this.state.tooltipTicks,
                  mouseHandlerCallback: this.triggeredAfterMouseMove,
                  layout: this.props.layout
                }), this.displayDefaultTooltip()
              }
            }, {
              key: "displayDefaultTooltip",
              value: function() {
                var ff = this.props,
                  tf = ff.children,
                  If = ff.data,
                  bf = ff.height,
                  ef = ff.layout,
                  Lf = (0, Kf.j)(tf, rf.d);
                if (Lf) {
                  var nf = Lf.props.defaultIndex;
                  if (!("number" !== typeof nf || nf < 0 || nf > this.state.tooltipTicks.length - 1)) {
                    var Ef = this.state.tooltipTicks[nf] && this.state.tooltipTicks[nf].value,
                      af = RI(this.state, If, nf, Ef),
                      df = this.state.tooltipTicks[nf].coordinate,
                      sf = (this.state.offset.top + bf) / 2,
                      Df = "horizontal" === ef ? {
                        x: df,
                        y: sf
                      } : {
                        y: df,
                        x: sf
                      },
                      zf = this.state.formattedGraphicalItems.find((function(ff) {
                        return "Scatter" === ff.item.type.name
                      }));
                    zf && (Df = KI(KI({}, Df), zf.props.points[nf].tooltipPosition), af = zf.props.points[nf].tooltipPayload);
                    var uf = {
                      activeTooltipIndex: nf,
                      isTooltipActive: !0,
                      activeLabel: Ef,
                      activePayload: af,
                      activeCoordinate: Df
                    };
                    this.setState(uf), this.renderCursor(Lf), this.accessibilityManager.setIndex(nf)
                  }
                }
              }
            }, {
              key: "getSnapshotBeforeUpdate",
              value: function(ff, tf) {
                return this.props.accessibilityLayer ? (this.state.tooltipTicks !== tf.tooltipTicks && this.accessibilityManager.setDetails({
                  coordinateList: this.state.tooltipTicks
                }), this.props.layout !== ff.layout && this.accessibilityManager.setDetails({
                  layout: this.props.layout
                }), this.props.margin !== ff.margin && this.accessibilityManager.setDetails({
                  offset: {
                    left: null !== (If = this.props.margin.left) && void 0 !== If ? If : 0,
                    top: null !== (bf = this.props.margin.top) && void 0 !== bf ? bf : 0
                  }
                }), null) : null;
                var If, bf
              }
            }, {
              key: "componentDidUpdate",
              value: function(ff) {
                (0, Kf.v)([(0, Kf.j)(ff.children, rf.d)], [(0, Kf.j)(this.props.children, rf.d)]) || this.displayDefaultTooltip()
              }
            }, {
              key: "componentWillUnmount",
              value: function() {
                this.removeListener(), this.throttleTriggeredAfterMouseMove.cancel()
              }
            }, {
              key: "getTooltipEventType",
              value: function() {
                var ff = (0, Kf.j)(this.props.children, rf.d);
                if (ff && "boolean" === typeof ff.props.shared) {
                  var tf = ff.props.shared ? "axis" : "item";
                  return df.indexOf(tf) >= 0 ? tf : nf
                }
                return nf
              }
            }, {
              key: "getMouseInfo",
              value: function(ff) {
                if (!this.container) return null;
                var tf = this.container,
                  If = tf.getBoundingClientRect(),
                  bf = (0, pf.e)(If),
                  ef = {
                    chartX: Math.round(ff.pageX - bf.left),
                    chartY: Math.round(ff.pageY - bf.top)
                  },
                  Lf = If.width / tf.offsetWidth || 1,
                  nf = this.inRange(ef.chartX, ef.chartY, Lf);
                if (!nf) return null;
                var Ef = this.state,
                  af = Ef.xAxisMap,
                  df = Ef.yAxisMap,
                  sf = this.getTooltipEventType(),
                  Df = PI(this.state, this.props.data, this.props.layout, nf);
                if ("axis" !== sf && af && df) {
                  var zf = (0, Yf.h)(af).scale,
                    uf = (0, Yf.h)(df).scale,
                    Xf = zf && zf.invert ? zf.invert(ef.chartX) : null,
                    of = uf && uf.invert ? uf.invert(ef.chartY) : null;
                  return KI(KI({}, ef), {}, {
                    xValue: Xf,
                    yValue: of
                  }, Df)
                }
                return Df ? KI(KI({}, ef), Df) : null
              }
            }, {
              key: "inRange",
              value: function(ff, tf) {
                var If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
                  bf = this.props.layout,
                  ef = ff / If,
                  Lf = tf / If;
                if ("horizontal" === bf || "vertical" === bf) {
                  var nf = this.state.offset;
                  return ef >= nf.left && ef <= nf.left + nf.width && Lf >= nf.top && Lf <= nf.top + nf.height ? {
                    x: ef,
                    y: Lf
                  } : null
                }
                var Ef = this.state,
                  af = Ef.angleAxisMap,
                  df = Ef.radiusAxisMap;
                if (af && df) {
                  var sf = (0, Yf.h)(af);
                  return (0, Vt.i)({
                    x: ef,
                    y: Lf
                  }, sf)
                }
                return null
              }
            }, {
              key: "parseEventsOfWrapper",
              value: function() {
                var ff = this.props.children,
                  tf = this.getTooltipEventType(),
                  If = (0, Kf.j)(ff, rf.d),
                  bf = {};
                return If && "axis" === tf && (bf = "click" === If.props.trigger ? {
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
                }), KI(KI({}, (0, mt.n)(this.props, this.handleOuterEvent)), bf)
              }
            }, {
              key: "addListener",
              value: function() {
                Pt.on(yt, this.handleReceiveSyncEvent)
              }
            }, {
              key: "removeListener",
              value: function() {
                Pt.removeListener(yt, this.handleReceiveSyncEvent)
              }
            }, {
              key: "filterFormatItem",
              value: function(ff, tf, If) {
                for (var bf = this.state.formattedGraphicalItems, ef = 0, Lf = bf.length; ef < Lf; ef++) {
                  var nf = bf[ef];
                  if (nf.item === ff || nf.props.key === ff.key || tf === (0, Kf.m)(nf.item.type) && If === nf.childIndex) return nf
                }
                return null
              }
            }, {
              key: "renderClipPath",
              value: function() {
                var ff = this.clipPathId,
                  tf = this.state.offset,
                  If = tf.left,
                  ef = tf.top,
                  Lf = tf.height,
                  nf = tf.width;
                return bf.createElement("defs", null, bf.createElement("clipPath", {
                  id: ff
                }, bf.createElement("rect", {
                  x: If,
                  y: ef,
                  height: Lf,
                  width: nf
                })))
              }
            }, {
              key: "getXScales",
              value: function() {
                var ff = this.state.xAxisMap;
                return ff ? Object.entries(ff).reduce((function(ff, tf) {
                  var If = uI(tf, 2),
                    bf = If[0],
                    ef = If[1];
                  return KI(KI({}, ff), {}, lI({}, bf, ef.scale))
                }), {}) : null
              }
            }, {
              key: "getYScales",
              value: function() {
                var ff = this.state.yAxisMap;
                return ff ? Object.entries(ff).reduce((function(ff, tf) {
                  var If = uI(tf, 2),
                    bf = If[0],
                    ef = If[1];
                  return KI(KI({}, ff), {}, lI({}, bf, ef.scale))
                }), {}) : null
              }
            }, {
              key: "getXScaleByAxisId",
              value: function(ff) {
                var tf;
                return null === (tf = this.state.xAxisMap) || void 0 === tf || null === (tf = tf[ff]) || void 0 === tf ? void 0 : tf.scale
              }
            }, {
              key: "getYScaleByAxisId",
              value: function(ff) {
                var tf;
                return null === (tf = this.state.yAxisMap) || void 0 === tf || null === (tf = tf[ff]) || void 0 === tf ? void 0 : tf.scale
              }
            }, {
              key: "getItemByXY",
              value: function(ff) {
                var tf = this.state,
                  If = tf.formattedGraphicalItems,
                  bf = tf.activeItem;
                if (If && If.length)
                  for (var ef = 0, Lf = If.length; ef < Lf; ef++) {
                    var nf = If[ef],
                      Ef = nf.props,
                      af = nf.item,
                      df = void 0 !== af.type.defaultProps ? KI(KI({}, af.type.defaultProps), af.props) : af.props,
                      sf = (0, Kf.m)(af.type);
                    if ("Bar" === sf) {
                      var Df = (Ef.data || []).find((function(tf) {
                        return (0, kf.f)(ff, tf)
                      }));
                      if (Df) return {
                        graphicalItem: nf,
                        payload: Df
                      }
                    } else if ("RadialBar" === sf) {
                      var zf = (Ef.data || []).find((function(tf) {
                        return (0, Vt.i)(ff, tf)
                      }));
                      if (zf) return {
                        graphicalItem: nf,
                        payload: zf
                      }
                    } else if ((0, xt.h)(nf, bf) || (0, xt.i)(nf, bf) || (0, xt.m)(nf, bf)) {
                      var uf = (0, xt.g)({
                          graphicalItem: nf,
                          activeTooltipItem: bf,
                          itemData: df.data
                        }),
                        Xf = void 0 === df.activeIndex ? uf : df.activeIndex;
                      return {
                        graphicalItem: KI(KI({}, nf), {}, {
                          childIndex: Xf
                        }),
                        payload: (0, xt.m)(nf, bf) ? df.data[uf] : nf.props.data[uf]
                      }
                    }
                  }
                return null
              }
            }, {
              key: "render",
              value: function() {
                var ff = this;
                if (!(0, Kf.A)(this)) return null;
                var tf, If, ef = this.props,
                  Lf = ef.children,
                  nf = ef.className,
                  Ef = ef.width,
                  af = ef.height,
                  df = ef.style,
                  sf = ef.compact,
                  Df = ef.title,
                  zf = ef.desc,
                  uf = XI(ef, sI),
                  Xf = (0, Kf.e)(uf, !1);
                if (sf) return bf.createElement(dI.b, {
                  state: this.state,
                  width: this.props.width,
                  height: this.props.height,
                  clipPathId: this.clipPathId
                }, bf.createElement(Uf.b, zI({}, Xf, {
                  width: Ef,
                  height: af,
                  title: Df,
                  desc: zf
                }), this.renderClipPath(), (0, Kf.y)(Lf, this.renderMap)));
                this.props.accessibilityLayer && (Xf.tabIndex = null !== (tf = this.props.tabIndex) && void 0 !== tf ? tf : 0, Xf.role = null !== (If = this.props.role) && void 0 !== If ? If : "application", Xf.onKeyDown = function(tf) {
                  ff.accessibilityManager.keyboardEvent(tf)
                }, Xf.onFocus = function() {
                  ff.accessibilityManager.focus()
                });
                var of = this.parseEventsOfWrapper();
                return bf.createElement(dI.b, {
                  state: this.state,
                  width: this.props.width,
                  height: this.props.height,
                  clipPathId: this.clipPathId
                }, bf.createElement("div", zI({
                  className: (0, Cf.b)("recharts-wrapper", nf),
                  style: KI({
                    position: "relative",
                    cursor: "default",
                    width: Ef,
                    height: af
                  }, df)
                }, of, {
                  ref: function(tf) {
                    ff.container = tf
                  }
                }), bf.createElement(Uf.b, zI({}, Xf, {
                  width: Ef,
                  height: af,
                  title: Df,
                  desc: zf,
                  style: YI
                }), this.renderClipPath(), (0, Kf.y)(Lf, this.renderMap)), this.renderLegend(), this.renderTooltip()))
              }
            }], af && oI(ef.prototype, af), sf && oI(ef, sf), Object.defineProperty(ef, "prototype", {
              writable: !1
            }), ef;
            var ef, af, sf
          }(bf.Component);
        lI(Sf, "displayName", tf), lI(Sf, "defaultProps", KI({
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
        }, lf)), lI(Sf, "getDerivedStateFromProps", (function(ff, tf) {
          var If = ff.dataKey,
            bf = ff.data,
            ef = ff.children,
            nf = ff.width,
            Ef = ff.height,
            af = ff.layout,
            df = ff.stackOffset,
            sf = ff.margin,
            Df = tf.dataStartIndex,
            zf = tf.dataEndIndex;
          if (void 0 === tf.updateId) {
            var uf = hI(ff);
            return KI(KI(KI({}, uf), {}, {
              updateId: 0
            }, Af(KI(KI({
              props: ff
            }, uf), {}, {
              updateId: 0
            }), tf)), {}, {
              prevDataKey: If,
              prevData: bf,
              prevWidth: nf,
              prevHeight: Ef,
              prevLayout: af,
              prevStackOffset: df,
              prevMargin: sf,
              prevChildren: ef
            })
          }
          if (If !== tf.prevDataKey || bf !== tf.prevData || nf !== tf.prevWidth || Ef !== tf.prevHeight || af !== tf.prevLayout || df !== tf.prevStackOffset || !(0, jt.b)(sf, tf.prevMargin)) {
            var Xf = hI(ff),
              of = {
                chartX: tf.chartX,
                chartY: tf.chartY,
                isTooltipActive: tf.isTooltipActive
              },
              Cf = KI(KI({}, PI(tf, bf, af)), {}, {
                updateId: tf.updateId + 1
              }),
              wf = KI(KI(KI({}, Xf), of), Cf);
            return KI(KI(KI({}, wf), Af(KI({
              props: ff
            }, wf), tf)), {}, {
              prevDataKey: If,
              prevData: bf,
              prevWidth: nf,
              prevHeight: Ef,
              prevLayout: af,
              prevStackOffset: df,
              prevMargin: sf,
              prevChildren: ef
            })
          }
          if (!(0, Kf.v)(ef, tf.prevChildren)) {
            var Uf, Jf, rf, Tf, Of = (0, Kf.j)(ef, gf),
              kf = Of && null !== (Uf = null === (Jf = Of.props) || void 0 === Jf ? void 0 : Jf.startIndex) && void 0 !== Uf ? Uf : Df,
              lf = Of && null !== (rf = null === (Tf = Of.props) || void 0 === Tf ? void 0 : Tf.endIndex) && void 0 !== rf ? rf : zf,
              Bf = kf !== Df || lf !== zf,
              Qf = !Lf()(bf) && !Bf ? tf.updateId : tf.updateId + 1;
            return KI(KI({
              updateId: Qf
            }, Af(KI(KI({
              props: ff
            }, tf), {}, {
              updateId: Qf,
              dataStartIndex: kf,
              dataEndIndex: lf
            }), tf)), {}, {
              prevChildren: ef,
              dataStartIndex: kf,
              dataEndIndex: lf
            })
          }
          return null
        })), lI(Sf, "renderActiveDot", (function(ff, tf, If) {
          var ef;
          return ef = (0, bf.isValidElement)(ff) ? (0, bf.cloneElement)(ff, tf) : Ef()(ff) ? ff(tf) : bf.createElement(Of.c, tf), bf.createElement(Jf.e, {
            className: "recharts-active-dot",
            key: If
          }, ef)
        }));
        var Vf = (0, bf.forwardRef)((function(ff, tf) {
          return bf.createElement(Sf, zI({}, ff, {
            ref: tf
          }))
        }));
        return Vf.displayName = Sf.displayName, Vf
      }
  },
  8413: (ff, tf, If) => {
    If.d(tf, {
      c: () => bf
    });
    var bf = function(ff) {
      return null
    };
    bf.displayName = "Cell"
  },
  8364: (ff, tf, If) => {
    If.d(tf, {
      c: () => Af
    });
    var bf = If(77),
      ef = If(7564),
      Lf = If.n(ef),
      nf = If(7419),
      Ef = If.n(nf),
      af = If(7239),
      df = If.n(af),
      sf = If(7222),
      Df = If(8266),
      zf = If(7579),
      uf = If(7313),
      Xf = If(8368);

    function of(ff) {
      return of = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ff) {
        return typeof ff
      } : function(ff) {
        return ff && "function" == typeof Symbol && ff.constructor === Symbol && ff !== Symbol.prototype ? "symbol" : typeof ff
      }, of(ff)
    }
    var Cf = ["offset"];

    function wf(ff) {
      return function(ff) {
        if (Array.isArray(ff)) return Uf(ff)
      }(ff) || function(ff) {
        if ("undefined" !== typeof Symbol && null != ff[Symbol.iterator] || null != ff["@@iterator"]) return Array.from(ff)
      }(ff) || function(ff, tf) {
        if (!ff) return;
        if ("string" === typeof ff) return Uf(ff, tf);
        var If = Object.prototype.toString.call(ff).slice(8, -1);
        "Object" === If && ff.constructor && (If = ff.constructor.name);
        if ("Map" === If || "Set" === If) return Array.from(ff);
        if ("Arguments" === If || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(If)) return Uf(ff, tf)
      }(ff) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Uf(ff, tf) {
      (null == tf || tf > ff.length) && (tf = ff.length);
      for (var If = 0, bf = new Array(tf); If < tf; If++) bf[If] = ff[If];
      return bf
    }

    function Jf(ff, tf) {
      if (null == ff) return {};
      var If, bf, ef = function(ff, tf) {
        if (null == ff) return {};
        var If = {};
        for (var bf in ff)
          if (Object.prototype.hasOwnProperty.call(ff, bf)) {
            if (tf.indexOf(bf) >= 0) continue;
            If[bf] = ff[bf]
          } return If
      }(ff, tf);
      if (Object.getOwnPropertySymbols) {
        var Lf = Object.getOwnPropertySymbols(ff);
        for (bf = 0; bf < Lf.length; bf++) If = Lf[bf], tf.indexOf(If) >= 0 || Object.prototype.propertyIsEnumerable.call(ff, If) && (ef[If] = ff[If])
      }
      return ef
    }

    function rf(ff, tf) {
      var If = Object.keys(ff);
      if (Object.getOwnPropertySymbols) {
        var bf = Object.getOwnPropertySymbols(ff);
        tf && (bf = bf.filter((function(tf) {
          return Object.getOwnPropertyDescriptor(ff, tf).enumerable
        }))), If.push.apply(If, bf)
      }
      return If
    }

    function Tf(ff) {
      for (var tf = 1; tf < arguments.length; tf++) {
        var If = null != arguments[tf] ? arguments[tf] : {};
        tf % 2 ? rf(Object(If), !0).forEach((function(tf) {
          Of(ff, tf, If[tf])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ff, Object.getOwnPropertyDescriptors(If)) : rf(Object(If)).forEach((function(tf) {
          Object.defineProperty(ff, tf, Object.getOwnPropertyDescriptor(If, tf))
        }))
      }
      return ff
    }

    function Of(ff, tf, If) {
      return (tf = function(ff) {
        var tf = function(ff, tf) {
          if ("object" != of(ff) || !ff) return ff;
          var If = ff[Symbol.toPrimitive];
          if (void 0 !== If) {
            var bf = If.call(ff, tf || "default");
            if ("object" != of(bf)) return bf;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === tf ? String : Number)(ff)
        }(ff, "string");
        return "symbol" == of(tf) ? tf : tf + ""
      }(tf)) in ff ? Object.defineProperty(ff, tf, {
        value: If,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ff[tf] = If, ff
    }

    function kf() {
      return kf = Object.assign ? Object.assign.bind() : function(ff) {
        for (var tf = 1; tf < arguments.length; tf++) {
          var If = arguments[tf];
          for (var bf in If) Object.prototype.hasOwnProperty.call(If, bf) && (ff[bf] = If[bf])
        }
        return ff
      }, kf.apply(this, arguments)
    }
    var Kf = function(ff) {
        var tf = ff.value,
          If = ff.formatter,
          bf = Lf()(ff.children) ? tf : ff.children;
        return Ef()(If) ? If(bf) : bf
      },
      lf = function(ff, tf, If) {
        var ef, nf, Ef = ff.position,
          af = ff.viewBox,
          df = ff.offset,
          Df = ff.className,
          zf = af,
          of = zf.cx,
          Cf = zf.cy,
          wf = zf.innerRadius,
          Uf = zf.outerRadius,
          Jf = zf.startAngle,
          rf = zf.endAngle,
          Tf = zf.clockWise,
          Of = (wf + Uf) / 2,
          Kf = function(ff, tf) {
            return (0, uf.D)(tf - ff) * Math.min(Math.abs(tf - ff), 360)
          }(Jf, rf),
          lf = Kf >= 0 ? 1 : -1;
        "insideStart" === Ef ? (ef = Jf + lf * df, nf = Tf) : "insideEnd" === Ef ? (ef = rf - lf * df, nf = !Tf) : "end" === Ef && (ef = rf + lf * df, nf = Tf), nf = Kf <= 0 ? nf : !nf;
        var Bf = (0, Xf.m)(of, Cf, Of, ef),
          Qf = (0, Xf.m)(of, Cf, Of, ef + 359 * (nf ? 1 : -1)),
          Yf = "M".concat(Bf.x, ",").concat(Bf.y, "\n    A").concat(Of, ",").concat(Of, ",0,1,").concat(nf ? 0 : 1, ",\n    ").concat(Qf.x, ",").concat(Qf.y),
          Af = Lf()(ff.id) ? (0, uf.E)("recharts-radial-line-") : ff.id;
        return bf.createElement("text", kf({}, If, {
          dominantBaseline: "central",
          className: (0, sf.b)("recharts-radial-bar-label", Df)
        }), bf.createElement("defs", null, bf.createElement("path", {
          id: Af,
          d: Yf
        })), bf.createElement("textPath", {
          xlinkHref: "#".concat(Af)
        }, tf))
      },
      Bf = function(ff) {
        var tf = ff.viewBox,
          If = ff.offset,
          bf = ff.position,
          ef = tf,
          Lf = ef.cx,
          nf = ef.cy,
          Ef = ef.innerRadius,
          af = ef.outerRadius,
          df = (ef.startAngle + ef.endAngle) / 2;
        if ("outside" === bf) {
          var sf = (0, Xf.m)(Lf, nf, af + If, df),
            Df = sf.x;
          return {
            x: Df,
            y: sf.y,
            textAnchor: Df >= Lf ? "start" : "end",
            verticalAnchor: "middle"
          }
        }
        if ("center" === bf) return {
          x: Lf,
          y: nf,
          textAnchor: "middle",
          verticalAnchor: "middle"
        };
        if ("centerTop" === bf) return {
          x: Lf,
          y: nf,
          textAnchor: "middle",
          verticalAnchor: "start"
        };
        if ("centerBottom" === bf) return {
          x: Lf,
          y: nf,
          textAnchor: "middle",
          verticalAnchor: "end"
        };
        var zf = (Ef + af) / 2,
          uf = (0, Xf.m)(Lf, nf, zf, df);
        return {
          x: uf.x,
          y: uf.y,
          textAnchor: "middle",
          verticalAnchor: "middle"
        }
      },
      Qf = function(ff) {
        var tf = ff.viewBox,
          If = ff.parentViewBox,
          bf = ff.offset,
          ef = ff.position,
          Lf = tf,
          nf = Lf.x,
          Ef = Lf.y,
          af = Lf.width,
          sf = Lf.height,
          Df = sf >= 0 ? 1 : -1,
          zf = Df * bf,
          Xf = Df > 0 ? "end" : "start",
          of = Df > 0 ? "start" : "end",
          Cf = af >= 0 ? 1 : -1,
          wf = Cf * bf,
          Uf = Cf > 0 ? "end" : "start",
          Jf = Cf > 0 ? "start" : "end";
        if ("top" === ef) return Tf(Tf({}, {
          x: nf + af / 2,
          y: Ef - Df * bf,
          textAnchor: "middle",
          verticalAnchor: Xf
        }), If ? {
          height: Math.max(Ef - If.y, 0),
          width: af
        } : {});
        if ("bottom" === ef) return Tf(Tf({}, {
          x: nf + af / 2,
          y: Ef + sf + zf,
          textAnchor: "middle",
          verticalAnchor: of
        }), If ? {
          height: Math.max(If.y + If.height - (Ef + sf), 0),
          width: af
        } : {});
        if ("left" === ef) {
          var rf = {
            x: nf - wf,
            y: Ef + sf / 2,
            textAnchor: Uf,
            verticalAnchor: "middle"
          };
          return Tf(Tf({}, rf), If ? {
            width: Math.max(rf.x - If.x, 0),
            height: sf
          } : {})
        }
        if ("right" === ef) {
          var Of = {
            x: nf + af + wf,
            y: Ef + sf / 2,
            textAnchor: Jf,
            verticalAnchor: "middle"
          };
          return Tf(Tf({}, Of), If ? {
            width: Math.max(If.x + If.width - Of.x, 0),
            height: sf
          } : {})
        }
        var kf = If ? {
          width: af,
          height: sf
        } : {};
        return "insideLeft" === ef ? Tf({
          x: nf + wf,
          y: Ef + sf / 2,
          textAnchor: Jf,
          verticalAnchor: "middle"
        }, kf) : "insideRight" === ef ? Tf({
          x: nf + af - wf,
          y: Ef + sf / 2,
          textAnchor: Uf,
          verticalAnchor: "middle"
        }, kf) : "insideTop" === ef ? Tf({
          x: nf + af / 2,
          y: Ef + zf,
          textAnchor: "middle",
          verticalAnchor: of
        }, kf) : "insideBottom" === ef ? Tf({
          x: nf + af / 2,
          y: Ef + sf - zf,
          textAnchor: "middle",
          verticalAnchor: Xf
        }, kf) : "insideTopLeft" === ef ? Tf({
          x: nf + wf,
          y: Ef + zf,
          textAnchor: Jf,
          verticalAnchor: of
        }, kf) : "insideTopRight" === ef ? Tf({
          x: nf + af - wf,
          y: Ef + zf,
          textAnchor: Uf,
          verticalAnchor: of
        }, kf) : "insideBottomLeft" === ef ? Tf({
          x: nf + wf,
          y: Ef + sf - zf,
          textAnchor: Jf,
          verticalAnchor: Xf
        }, kf) : "insideBottomRight" === ef ? Tf({
          x: nf + af - wf,
          y: Ef + sf - zf,
          textAnchor: Uf,
          verticalAnchor: Xf
        }, kf) : df()(ef) && ((0, uf.B)(ef.x) || (0, uf.C)(ef.x)) && ((0, uf.B)(ef.y) || (0, uf.C)(ef.y)) ? Tf({
          x: nf + (0, uf.p)(ef.x, af),
          y: Ef + (0, uf.p)(ef.y, sf),
          textAnchor: "end",
          verticalAnchor: "end"
        }, kf) : Tf({
          x: nf + af / 2,
          y: Ef + sf / 2,
          textAnchor: "middle",
          verticalAnchor: "middle"
        }, kf)
      },
      Yf = function(ff) {
        return "cx" in ff && (0, uf.B)(ff.cx)
      };

    function Af(ff) {
      var tf, If = ff.offset,
        ef = Tf({
          offset: void 0 === If ? 5 : If
        }, Jf(ff, Cf)),
        nf = ef.viewBox,
        af = ef.position,
        df = ef.value,
        uf = ef.children,
        Xf = ef.content,
        of = ef.className,
        wf = void 0 === of ? "" : of,
        Uf = ef.textBreakAll;
      if (!nf || Lf()(df) && Lf()(uf) && !(0, bf.isValidElement)(Xf) && !Ef()(Xf)) return null;
      if ((0, bf.isValidElement)(Xf)) return (0, bf.cloneElement)(Xf, ef);
      if (Ef()(Xf)) {
        if (tf = (0, bf.createElement)(Xf, ef), (0, bf.isValidElement)(tf)) return tf
      } else tf = Kf(ef);
      var rf = Yf(nf),
        Of = (0, zf.e)(ef, !0);
      if (rf && ("insideStart" === af || "insideEnd" === af || "end" === af)) return lf(ef, tf, Of);
      var Af = rf ? Bf(ef) : Qf(ef);
      return bf.createElement(Df.c, kf({
        className: (0, sf.b)("recharts-label", wf)
      }, Of, Af, {
        breakAll: Uf
      }), tf)
    }
    Af.displayName = "Label";
    var Sf = function(ff) {
      var tf = ff.cx,
        If = ff.cy,
        bf = ff.angle,
        ef = ff.startAngle,
        Lf = ff.endAngle,
        nf = ff.r,
        Ef = ff.radius,
        af = ff.innerRadius,
        df = ff.outerRadius,
        sf = ff.x,
        Df = ff.y,
        zf = ff.top,
        Xf = ff.left,
        of = ff.width,
        Cf = ff.height,
        wf = ff.clockWise,
        Uf = ff.labelViewBox;
      if (Uf) return Uf;
      if ((0, uf.B)(of) && (0, uf.B)(Cf)) {
        if ((0, uf.B)(sf) && (0, uf.B)(Df)) return {
          x: sf,
          y: Df,
          width: of,
          height: Cf
        };
        if ((0, uf.B)(zf) && (0, uf.B)(Xf)) return {
          x: zf,
          y: Xf,
          width: of,
          height: Cf
        }
      }
      return (0, uf.B)(sf) && (0, uf.B)(Df) ? {
        x: sf,
        y: Df,
        width: 0,
        height: 0
      } : (0, uf.B)(tf) && (0, uf.B)(If) ? {
        cx: tf,
        cy: If,
        startAngle: ef || bf || 0,
        endAngle: Lf || bf || 0,
        innerRadius: af || 0,
        outerRadius: df || Ef || nf || 0,
        clockWise: wf
      } : ff.viewBox ? ff.viewBox : {}
    };
    Af.parseViewBox = Sf, Af.renderCallByParent = function(ff, tf) {
      var If = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!ff || !ff.children && If && !ff.label) return null;
      var ef = ff.children,
        Lf = Sf(ff),
        nf = (0, zf.f)(ef, Af).map((function(ff, If) {
          return (0, bf.cloneElement)(ff, {
            viewBox: tf || Lf,
            key: "label-".concat(If)
          })
        }));
      if (!If) return nf;
      var af = function(ff, tf) {
        return ff ? !0 === ff ? bf.createElement(Af, {
          key: "label-implicit",
          viewBox: tf
        }) : (0, uf.y)(ff) ? bf.createElement(Af, {
          key: "label-implicit",
          viewBox: tf,
          value: ff
        }) : (0, bf.isValidElement)(ff) ? ff.type === Af ? (0, bf.cloneElement)(ff, {
          key: "label-implicit",
          viewBox: tf
        }) : bf.createElement(Af, {
          key: "label-implicit",
          content: ff,
          viewBox: tf
        }) : Ef()(ff) ? bf.createElement(Af, {
          key: "label-implicit",
          content: ff,
          viewBox: tf
        }) : df()(ff) ? bf.createElement(Af, kf({
          viewBox: tf
        }, ff, {
          key: "label-implicit"
        })) : null : null
      }(ff.label, tf || Lf);
      return [af].concat(wf(nf))
    }
  },
  8415: (ff, tf, If) => {
    If.d(tf, {
      e: () => Qf
    });
    var bf = If(77),
      ef = If(7564),
      Lf = If.n(ef),
      nf = If(7239),
      Ef = If.n(nf),
      af = If(7419),
      df = If.n(af),
      sf = If(8420),
      Df = If.n(sf),
      zf = If(8364),
      uf = If(8118),
      Xf = If(7579),
      of = If(8278);

    function Cf(ff) {
      return Cf = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ff) {
        return typeof ff
      } : function(ff) {
        return ff && "function" == typeof Symbol && ff.constructor === Symbol && ff !== Symbol.prototype ? "symbol" : typeof ff
      }, Cf(ff)
    }
    var wf = ["valueAccessor"],
      Uf = ["data", "dataKey", "clockWise", "id", "textBreakAll"];

    function Jf(ff) {
      return function(ff) {
        if (Array.isArray(ff)) return rf(ff)
      }(ff) || function(ff) {
        if ("undefined" !== typeof Symbol && null != ff[Symbol.iterator] || null != ff["@@iterator"]) return Array.from(ff)
      }(ff) || function(ff, tf) {
        if (!ff) return;
        if ("string" === typeof ff) return rf(ff, tf);
        var If = Object.prototype.toString.call(ff).slice(8, -1);
        "Object" === If && ff.constructor && (If = ff.constructor.name);
        if ("Map" === If || "Set" === If) return Array.from(ff);
        if ("Arguments" === If || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(If)) return rf(ff, tf)
      }(ff) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function rf(ff, tf) {
      (null == tf || tf > ff.length) && (tf = ff.length);
      for (var If = 0, bf = new Array(tf); If < tf; If++) bf[If] = ff[If];
      return bf
    }

    function Tf() {
      return Tf = Object.assign ? Object.assign.bind() : function(ff) {
        for (var tf = 1; tf < arguments.length; tf++) {
          var If = arguments[tf];
          for (var bf in If) Object.prototype.hasOwnProperty.call(If, bf) && (ff[bf] = If[bf])
        }
        return ff
      }, Tf.apply(this, arguments)
    }

    function Of(ff, tf) {
      var If = Object.keys(ff);
      if (Object.getOwnPropertySymbols) {
        var bf = Object.getOwnPropertySymbols(ff);
        tf && (bf = bf.filter((function(tf) {
          return Object.getOwnPropertyDescriptor(ff, tf).enumerable
        }))), If.push.apply(If, bf)
      }
      return If
    }

    function kf(ff) {
      for (var tf = 1; tf < arguments.length; tf++) {
        var If = null != arguments[tf] ? arguments[tf] : {};
        tf % 2 ? Of(Object(If), !0).forEach((function(tf) {
          Kf(ff, tf, If[tf])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ff, Object.getOwnPropertyDescriptors(If)) : Of(Object(If)).forEach((function(tf) {
          Object.defineProperty(ff, tf, Object.getOwnPropertyDescriptor(If, tf))
        }))
      }
      return ff
    }

    function Kf(ff, tf, If) {
      return (tf = function(ff) {
        var tf = function(ff, tf) {
          if ("object" != Cf(ff) || !ff) return ff;
          var If = ff[Symbol.toPrimitive];
          if (void 0 !== If) {
            var bf = If.call(ff, tf || "default");
            if ("object" != Cf(bf)) return bf;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === tf ? String : Number)(ff)
        }(ff, "string");
        return "symbol" == Cf(tf) ? tf : tf + ""
      }(tf)) in ff ? Object.defineProperty(ff, tf, {
        value: If,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ff[tf] = If, ff
    }

    function lf(ff, tf) {
      if (null == ff) return {};
      var If, bf, ef = function(ff, tf) {
        if (null == ff) return {};
        var If = {};
        for (var bf in ff)
          if (Object.prototype.hasOwnProperty.call(ff, bf)) {
            if (tf.indexOf(bf) >= 0) continue;
            If[bf] = ff[bf]
          } return If
      }(ff, tf);
      if (Object.getOwnPropertySymbols) {
        var Lf = Object.getOwnPropertySymbols(ff);
        for (bf = 0; bf < Lf.length; bf++) If = Lf[bf], tf.indexOf(If) >= 0 || Object.prototype.propertyIsEnumerable.call(ff, If) && (ef[If] = ff[If])
      }
      return ef
    }
    var Bf = function(ff) {
      return Array.isArray(ff.value) ? Df()(ff.value) : ff.value
    };

    function Qf(ff) {
      var tf = ff.valueAccessor,
        If = void 0 === tf ? Bf : tf,
        ef = lf(ff, wf),
        nf = ef.data,
        Ef = ef.dataKey,
        af = ef.clockWise,
        df = ef.id,
        sf = ef.textBreakAll,
        Df = lf(ef, Uf);
      return nf && nf.length ? bf.createElement(uf.e, {
        className: "recharts-label-list"
      }, nf.map((function(ff, tf) {
        var ef = Lf()(Ef) ? If(ff, tf) : (0, of.ob)(ff && ff.payload, Ef),
          nf = Lf()(df) ? {} : {
            id: "".concat(df, "-").concat(tf)
          };
        return bf.createElement(zf.c, Tf({}, (0, Xf.e)(ff, !0), Df, nf, {
          parentViewBox: ff.parentViewBox,
          value: ef,
          textBreakAll: sf,
          viewBox: zf.c.parseViewBox(Lf()(af) ? ff : kf(kf({}, ff), {}, {
            clockWise: af
          })),
          key: "label-".concat(tf),
          index: tf
        }))
      }))) : null
    }
    Qf.displayName = "LabelList", Qf.renderCallByParent = function(ff, tf) {
      var If = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!ff || !ff.children && If && !ff.label) return null;
      var ef = ff.children,
        Lf = (0, Xf.f)(ef, Qf).map((function(ff, If) {
          return (0, bf.cloneElement)(ff, {
            data: tf,
            key: "labelList-".concat(If)
          })
        }));
      return If ? [function(ff, tf) {
        return ff ? !0 === ff ? bf.createElement(Qf, {
          key: "labelList-implicit",
          data: tf
        }) : bf.isValidElement(ff) || df()(ff) ? bf.createElement(Qf, {
          key: "labelList-implicit",
          data: tf,
          content: ff
        }) : Ef()(ff) ? bf.createElement(Qf, Tf({
          data: tf
        }, ff, {
          key: "labelList-implicit"
        })) : null : null
      }(ff.label, tf)].concat(Jf(Lf)) : Lf
    }
  },
  8190: (ff, tf, If) => {
    If.d(tf, {
      d: () => vf
    });
    var bf = If(77),
      ef = If(7419),
      Lf = If.n(ef),
      nf = If(7222),
      Ef = If(7572),
      af = If(8116),
      df = If(8194),
      sf = If(7603);

    function Df(ff) {
      return Df = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ff) {
        return typeof ff
      } : function(ff) {
        return ff && "function" == typeof Symbol && ff.constructor === Symbol && ff !== Symbol.prototype ? "symbol" : typeof ff
      }, Df(ff)
    }

    function zf() {
      return zf = Object.assign ? Object.assign.bind() : function(ff) {
        for (var tf = 1; tf < arguments.length; tf++) {
          var If = arguments[tf];
          for (var bf in If) Object.prototype.hasOwnProperty.call(If, bf) && (ff[bf] = If[bf])
        }
        return ff
      }, zf.apply(this, arguments)
    }

    function uf(ff, tf) {
      var If = Object.keys(ff);
      if (Object.getOwnPropertySymbols) {
        var bf = Object.getOwnPropertySymbols(ff);
        tf && (bf = bf.filter((function(tf) {
          return Object.getOwnPropertyDescriptor(ff, tf).enumerable
        }))), If.push.apply(If, bf)
      }
      return If
    }

    function Xf(ff, tf) {
      for (var If = 0; If < tf.length; If++) {
        var bf = tf[If];
        bf.enumerable = bf.enumerable || !1, bf.configurable = !0, "value" in bf && (bf.writable = !0), Object.defineProperty(ff, rf(bf.key), bf)
      }
    }

    function of(ff, tf, If) {
      return tf = wf(tf),
        function(ff, tf) {
          if (tf && ("object" === Df(tf) || "function" === typeof tf)) return tf;
          if (void 0 !== tf) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ff) {
            if (void 0 === ff) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ff
          }(ff)
        }(ff, Cf() ? Reflect.construct(tf, If || [], wf(ff).constructor) : tf.apply(ff, If))
    }

    function Cf() {
      try {
        var ff = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ff) {}
      return (Cf = function() {
        return !!ff
      })()
    }

    function wf(ff) {
      return wf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ff) {
        return ff.__proto__ || Object.getPrototypeOf(ff)
      }, wf(ff)
    }

    function Uf(ff, tf) {
      return Uf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ff, tf) {
        return ff.__proto__ = tf, ff
      }, Uf(ff, tf)
    }

    function Jf(ff, tf, If) {
      return (tf = rf(tf)) in ff ? Object.defineProperty(ff, tf, {
        value: If,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ff[tf] = If, ff
    }

    function rf(ff) {
      var tf = function(ff, tf) {
        if ("object" != Df(ff) || !ff) return ff;
        var If = ff[Symbol.toPrimitive];
        if (void 0 !== If) {
          var bf = If.call(ff, tf || "default");
          if ("object" != Df(bf)) return bf;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === tf ? String : Number)(ff)
      }(ff, "string");
      return "symbol" == Df(tf) ? tf : tf + ""
    }
    var Tf = 32,
      Of = function(ff) {
        function tf() {
          return function(ff, tf) {
            if (!(ff instanceof tf)) throw new TypeError("Cannot call a class as a function")
          }(this, tf), of(this, tf, arguments)
        }
        return function(ff, tf) {
          if ("function" !== typeof tf && null !== tf) throw new TypeError("Super expression must either be null or a function");
          ff.prototype = Object.create(tf && tf.prototype, {
            constructor: {
              value: ff,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(ff, "prototype", {
            writable: !1
          }), tf && Uf(ff, tf)
        }(tf, ff), If = tf, ef = [{
          key: "renderIcon",
          value: function(ff) {
            var tf = this.props.inactiveColor,
              If = 16,
              ef = Tf / 6,
              Lf = Tf / 3,
              nf = ff.inactive ? tf : ff.color;
            if ("plainline" === ff.type) return bf.createElement("line", {
              strokeWidth: 4,
              fill: "none",
              stroke: nf,
              strokeDasharray: ff.payload.strokeDasharray,
              x1: 0,
              y1: If,
              x2: Tf,
              y2: If,
              className: "recharts-legend-icon"
            });
            if ("line" === ff.type) return bf.createElement("path", {
              strokeWidth: 4,
              fill: "none",
              stroke: nf,
              d: "M0,".concat(If, "h").concat(Lf, "\n            A").concat(ef, ",").concat(ef, ",0,1,1,").concat(2 * Lf, ",").concat(If, "\n            H").concat(Tf, "M").concat(2 * Lf, ",").concat(If, "\n            A").concat(ef, ",").concat(ef, ",0,1,1,").concat(Lf, ",").concat(If),
              className: "recharts-legend-icon"
            });
            if ("rect" === ff.type) return bf.createElement("path", {
              stroke: "none",
              fill: nf,
              d: "M0,".concat(4, "h").concat(Tf, "v").concat(24, "h").concat(-32, "z"),
              className: "recharts-legend-icon"
            });
            if (bf.isValidElement(ff.legendIcon)) {
              var Ef = function(ff) {
                for (var tf = 1; tf < arguments.length; tf++) {
                  var If = null != arguments[tf] ? arguments[tf] : {};
                  tf % 2 ? uf(Object(If), !0).forEach((function(tf) {
                    Jf(ff, tf, If[tf])
                  })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ff, Object.getOwnPropertyDescriptors(If)) : uf(Object(If)).forEach((function(tf) {
                    Object.defineProperty(ff, tf, Object.getOwnPropertyDescriptor(If, tf))
                  }))
                }
                return ff
              }({}, ff);
              return delete Ef.legendIcon, bf.cloneElement(ff.legendIcon, Ef)
            }
            return bf.createElement(df.e, {
              fill: nf,
              cx: If,
              cy: If,
              size: Tf,
              sizeType: "diameter",
              type: ff.type
            })
          }
        }, {
          key: "renderItems",
          value: function() {
            var ff = this,
              tf = this.props,
              If = tf.payload,
              ef = tf.iconSize,
              df = tf.layout,
              Df = tf.formatter,
              uf = tf.inactiveColor,
              Xf = {
                x: 0,
                y: 0,
                width: Tf,
                height: Tf
              },
              of = {
                display: "horizontal" === df ? "inline-block" : "block",
                marginRight: 10
              },
              Cf = {
                display: "inline-block",
                verticalAlign: "middle",
                marginRight: 4
              };
            return If.map((function(tf, If) {
              var df = tf.formatter || Df,
                wf = (0, nf.b)(Jf(Jf({
                  "recharts-legend-item": !0
                }, "legend-item-".concat(If), !0), "inactive", tf.inactive));
              if ("none" === tf.type) return null;
              var Uf = Lf()(tf.value) ? null : tf.value;
              (0, Ef.b)(!Lf()(tf.value), 'The name property is also required when using a function for the dataKey of a chart\'s cartesian components. Ex: <Bar name="Name of my Data"/>');
              var rf = tf.inactive ? uf : tf.color;
              return bf.createElement("li", zf({
                className: wf,
                style: of,
                key: "legend-item-".concat(If)
              }, (0, sf.o)(ff.props, tf, If)), bf.createElement(af.b, {
                width: ef,
                height: ef,
                viewBox: Xf,
                style: Cf
              }, ff.renderIcon(tf)), bf.createElement("span", {
                className: "recharts-legend-item-text",
                style: {
                  color: rf
                }
              }, df ? df(Uf, tf, If) : Uf))
            }))
          }
        }, {
          key: "render",
          value: function() {
            var ff = this.props,
              tf = ff.payload,
              If = ff.layout,
              ef = ff.align;
            if (!tf || !tf.length) return null;
            var Lf = {
              padding: 0,
              margin: 0,
              textAlign: "horizontal" === If ? ef : "left"
            };
            return bf.createElement("ul", {
              className: "recharts-default-legend",
              style: Lf
            }, this.renderItems())
          }
        }], ef && Xf(If.prototype, ef), Df && Xf(If, Df), Object.defineProperty(If, "prototype", {
          writable: !1
        }), If;
        var If, ef, Df
      }(bf.PureComponent);
    Jf(Of, "displayName", "Legend"), Jf(Of, "defaultProps", {
      iconSize: 14,
      layout: "horizontal",
      align: "center",
      verticalAlign: "middle",
      inactiveColor: "#ccc"
    });
    var kf = If(7313),
      Kf = If(8132);

    function lf(ff) {
      return lf = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ff) {
        return typeof ff
      } : function(ff) {
        return ff && "function" == typeof Symbol && ff.constructor === Symbol && ff !== Symbol.prototype ? "symbol" : typeof ff
      }, lf(ff)
    }
    var Bf = ["ref"];

    function Qf(ff, tf) {
      var If = Object.keys(ff);
      if (Object.getOwnPropertySymbols) {
        var bf = Object.getOwnPropertySymbols(ff);
        tf && (bf = bf.filter((function(tf) {
          return Object.getOwnPropertyDescriptor(ff, tf).enumerable
        }))), If.push.apply(If, bf)
      }
      return If
    }

    function Yf(ff) {
      for (var tf = 1; tf < arguments.length; tf++) {
        var If = null != arguments[tf] ? arguments[tf] : {};
        tf % 2 ? Qf(Object(If), !0).forEach((function(tf) {
          Pf(ff, tf, If[tf])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ff, Object.getOwnPropertyDescriptors(If)) : Qf(Object(If)).forEach((function(tf) {
          Object.defineProperty(ff, tf, Object.getOwnPropertyDescriptor(If, tf))
        }))
      }
      return ff
    }

    function Af(ff, tf) {
      for (var If = 0; If < tf.length; If++) {
        var bf = tf[If];
        bf.enumerable = bf.enumerable || !1, bf.configurable = !0, "value" in bf && (bf.writable = !0), Object.defineProperty(ff, yf(bf.key), bf)
      }
    }

    function Sf(ff, tf, If) {
      return tf = jf(tf),
        function(ff, tf) {
          if (tf && ("object" === lf(tf) || "function" === typeof tf)) return tf;
          if (void 0 !== tf) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ff) {
            if (void 0 === ff) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ff
          }(ff)
        }(ff, Vf() ? Reflect.construct(tf, If || [], jf(ff).constructor) : tf.apply(ff, If))
    }

    function Vf() {
      try {
        var ff = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ff) {}
      return (Vf = function() {
        return !!ff
      })()
    }

    function jf(ff) {
      return jf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ff) {
        return ff.__proto__ || Object.getPrototypeOf(ff)
      }, jf(ff)
    }

    function Rf(ff, tf) {
      return Rf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ff, tf) {
        return ff.__proto__ = tf, ff
      }, Rf(ff, tf)
    }

    function Pf(ff, tf, If) {
      return (tf = yf(tf)) in ff ? Object.defineProperty(ff, tf, {
        value: If,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ff[tf] = If, ff
    }

    function yf(ff) {
      var tf = function(ff, tf) {
        if ("object" != lf(ff) || !ff) return ff;
        var If = ff[Symbol.toPrimitive];
        if (void 0 !== If) {
          var bf = If.call(ff, tf || "default");
          if ("object" != lf(bf)) return bf;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === tf ? String : Number)(ff)
      }(ff, "string");
      return "symbol" == lf(tf) ? tf : tf + ""
    }

    function mf(ff, tf) {
      if (null == ff) return {};
      var If, bf, ef = function(ff, tf) {
        if (null == ff) return {};
        var If = {};
        for (var bf in ff)
          if (Object.prototype.hasOwnProperty.call(ff, bf)) {
            if (tf.indexOf(bf) >= 0) continue;
            If[bf] = ff[bf]
          } return If
      }(ff, tf);
      if (Object.getOwnPropertySymbols) {
        var Lf = Object.getOwnPropertySymbols(ff);
        for (bf = 0; bf < Lf.length; bf++) If = Lf[bf], tf.indexOf(If) >= 0 || Object.prototype.propertyIsEnumerable.call(ff, If) && (ef[If] = ff[If])
      }
      return ef
    }

    function hf(ff) {
      return ff.value
    }
    var vf = function(ff) {
      function tf() {
        var ff;
        ! function(ff, tf) {
          if (!(ff instanceof tf)) throw new TypeError("Cannot call a class as a function")
        }(this, tf);
        for (var If = arguments.length, bf = new Array(If), ef = 0; ef < If; ef++) bf[ef] = arguments[ef];
        return Pf(ff = Sf(this, tf, [].concat(bf)), "lastBoundingBox", {
          width: -1,
          height: -1
        }), ff
      }
      return function(ff, tf) {
        if ("function" !== typeof tf && null !== tf) throw new TypeError("Super expression must either be null or a function");
        ff.prototype = Object.create(tf && tf.prototype, {
          constructor: {
            value: ff,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ff, "prototype", {
          writable: !1
        }), tf && Rf(ff, tf)
      }(tf, ff), If = tf, Lf = [{
        key: "getWithHeight",
        value: function(ff, tf) {
          var If = Yf(Yf({}, this.defaultProps), ff.props).layout;
          return "vertical" === If && (0, kf.B)(ff.props.height) ? {
            height: ff.props.height
          } : "horizontal" === If ? {
            width: ff.props.width || tf
          } : null
        }
      }], (ef = [{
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
            var ff = this.wrapperNode.getBoundingClientRect();
            return ff.height = this.wrapperNode.offsetHeight, ff.width = this.wrapperNode.offsetWidth, ff
          }
          return null
        }
      }, {
        key: "updateBBox",
        value: function() {
          var ff = this.props.onBBoxUpdate,
            tf = this.getBBox();
          tf ? (Math.abs(tf.width - this.lastBoundingBox.width) > 1 || Math.abs(tf.height - this.lastBoundingBox.height) > 1) && (this.lastBoundingBox.width = tf.width, this.lastBoundingBox.height = tf.height, ff && ff(tf)) : -1 === this.lastBoundingBox.width && -1 === this.lastBoundingBox.height || (this.lastBoundingBox.width = -1, this.lastBoundingBox.height = -1, ff && ff(null))
        }
      }, {
        key: "getBBoxSnapshot",
        value: function() {
          return this.lastBoundingBox.width >= 0 && this.lastBoundingBox.height >= 0 ? Yf({}, this.lastBoundingBox) : {
            width: 0,
            height: 0
          }
        }
      }, {
        key: "getDefaultPosition",
        value: function(ff) {
          var tf, If, bf = this.props,
            ef = bf.layout,
            Lf = bf.align,
            nf = bf.verticalAlign,
            Ef = bf.margin,
            af = bf.chartWidth,
            df = bf.chartHeight;
          return ff && (void 0 !== ff.left && null !== ff.left || void 0 !== ff.right && null !== ff.right) || (tf = "center" === Lf && "vertical" === ef ? {
            left: ((af || 0) - this.getBBoxSnapshot().width) / 2
          } : "right" === Lf ? {
            right: Ef && Ef.right || 0
          } : {
            left: Ef && Ef.left || 0
          }), ff && (void 0 !== ff.top && null !== ff.top || void 0 !== ff.bottom && null !== ff.bottom) || (If = "middle" === nf ? {
            top: ((df || 0) - this.getBBoxSnapshot().height) / 2
          } : "bottom" === nf ? {
            bottom: Ef && Ef.bottom || 0
          } : {
            top: Ef && Ef.top || 0
          }), Yf(Yf({}, tf), If)
        }
      }, {
        key: "render",
        value: function() {
          var ff = this,
            tf = this.props,
            If = tf.content,
            ef = tf.width,
            Lf = tf.height,
            nf = tf.wrapperStyle,
            Ef = tf.payloadUniqBy,
            af = tf.payload,
            df = Yf(Yf({
              position: "absolute",
              width: ef || "auto",
              height: Lf || "auto"
            }, this.getDefaultPosition(nf)), nf);
          return bf.createElement("div", {
            className: "recharts-legend-wrapper",
            style: df,
            ref: function(tf) {
              ff.wrapperNode = tf
            }
          }, function(ff, tf) {
            if (bf.isValidElement(ff)) return bf.cloneElement(ff, tf);
            if ("function" === typeof ff) return bf.createElement(ff, tf);
            tf.ref;
            var If = mf(tf, Bf);
            return bf.createElement(Of, If)
          }(If, Yf(Yf({}, this.props), {}, {
            payload: (0, Kf.d)(af, Ef, hf)
          })))
        }
      }]) && Af(If.prototype, ef), Lf && Af(If, Lf), Object.defineProperty(If, "prototype", {
        writable: !1
      }), If;
      var If, ef, Lf
    }(bf.PureComponent);
    Pf(vf, "displayName", "Legend"), Pf(vf, "defaultProps", {
      iconSize: 14,
      layout: "horizontal",
      align: "center",
      verticalAlign: "bottom"
    })
  },
  7217: (ff, tf, If) => {
    If.d(tf, {
      c: () => Cf
    });
    var bf = If(7222),
      ef = If(77),
      Lf = If(7230),
      nf = If.n(Lf),
      Ef = If(7313),
      af = If(7572),
      df = If(7579);

    function sf(ff) {
      return sf = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ff) {
        return typeof ff
      } : function(ff) {
        return ff && "function" == typeof Symbol && ff.constructor === Symbol && ff !== Symbol.prototype ? "symbol" : typeof ff
      }, sf(ff)
    }

    function Df(ff, tf) {
      var If = Object.keys(ff);
      if (Object.getOwnPropertySymbols) {
        var bf = Object.getOwnPropertySymbols(ff);
        tf && (bf = bf.filter((function(tf) {
          return Object.getOwnPropertyDescriptor(ff, tf).enumerable
        }))), If.push.apply(If, bf)
      }
      return If
    }

    function zf(ff) {
      for (var tf = 1; tf < arguments.length; tf++) {
        var If = null != arguments[tf] ? arguments[tf] : {};
        tf % 2 ? Df(Object(If), !0).forEach((function(tf) {
          uf(ff, tf, If[tf])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ff, Object.getOwnPropertyDescriptors(If)) : Df(Object(If)).forEach((function(tf) {
          Object.defineProperty(ff, tf, Object.getOwnPropertyDescriptor(If, tf))
        }))
      }
      return ff
    }

    function uf(ff, tf, If) {
      return (tf = function(ff) {
        var tf = function(ff, tf) {
          if ("object" != sf(ff) || !ff) return ff;
          var If = ff[Symbol.toPrimitive];
          if (void 0 !== If) {
            var bf = If.call(ff, tf || "default");
            if ("object" != sf(bf)) return bf;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === tf ? String : Number)(ff)
        }(ff, "string");
        return "symbol" == sf(tf) ? tf : tf + ""
      }(tf)) in ff ? Object.defineProperty(ff, tf, {
        value: If,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ff[tf] = If, ff
    }

    function Xf(ff, tf) {
      return function(ff) {
        if (Array.isArray(ff)) return ff
      }(ff) || function(ff, tf) {
        var If = null == ff ? null : "undefined" != typeof Symbol && ff[Symbol.iterator] || ff["@@iterator"];
        if (null != If) {
          var bf, ef, Lf, nf, Ef = [],
            af = !0,
            df = !1;
          try {
            if (Lf = (If = If.call(ff)).next, 0 === tf) {
              if (Object(If) !== If) return;
              af = !1
            } else
              for (; !(af = (bf = Lf.call(If)).done) && (Ef.push(bf.value), Ef.length !== tf); af = !0);
          } catch (ff) {
            df = !0, ef = ff
          } finally {
            try {
              if (!af && null != If.return && (nf = If.return(), Object(nf) !== nf)) return
            } finally {
              if (df) throw ef
            }
          }
          return Ef
        }
      }(ff, tf) || function(ff, tf) {
        if (!ff) return;
        if ("string" === typeof ff) return of(ff, tf);
        var If = Object.prototype.toString.call(ff).slice(8, -1);
        "Object" === If && ff.constructor && (If = ff.constructor.name);
        if ("Map" === If || "Set" === If) return Array.from(ff);
        if ("Arguments" === If || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(If)) return of(ff, tf)
      }(ff, tf) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function of(ff, tf) {
      (null == tf || tf > ff.length) && (tf = ff.length);
      for (var If = 0, bf = new Array(tf); If < tf; If++) bf[If] = ff[If];
      return bf
    }
    var Cf = (0, ef.forwardRef)((function(ff, tf) {
      var If = ff.aspect,
        Lf = ff.initialDimension,
        sf = void 0 === Lf ? {
          width: -1,
          height: -1
        } : Lf,
        Df = ff.width,
        uf = void 0 === Df ? "100%" : Df,
        of = ff.height,
        Cf = void 0 === of ? "100%" : of,
        wf = ff.minWidth,
        Uf = void 0 === wf ? 0 : wf,
        Jf = ff.minHeight,
        rf = ff.maxHeight,
        Tf = ff.children,
        Of = ff.debounce,
        kf = void 0 === Of ? 0 : Of,
        Kf = ff.id,
        lf = ff.className,
        Bf = ff.Iw,
        Qf = ff.style,
        Yf = void 0 === Qf ? {} : Qf,
        Af = (0, ef.useRef)(null),
        Sf = (0, ef.useRef)();
      Sf.current = Bf, (0, ef.useImperativeHandle)(tf, (function() {
        return Object.defineProperty(Af.current, "current", {
          get: function() {
            return console.warn("The usage of ref.current.current is deprecated and will no longer be supported."), Af.current
          },
          configurable: !0
        })
      }));
      var Vf = Xf((0, ef.useState)({
          containerWidth: sf.width,
          containerHeight: sf.height
        }), 2),
        jf = Vf[0],
        Rf = Vf[1],
        Pf = (0, ef.useCallback)((function(ff, tf) {
          Rf((function(If) {
            var bf = Math.round(ff),
              ef = Math.round(tf);
            return If.containerWidth === bf && If.containerHeight === ef ? If : {
              containerWidth: bf,
              containerHeight: ef
            }
          }))
        }), []);
      (0, ef.useEffect)((function() {
        var ff = function(ff) {
          var tf, If = ff[0].contentRect,
            bf = If.width,
            ef = If.height;
          Pf(bf, ef), null === (tf = Sf.current) || void 0 === tf || tf.call(Sf, bf, ef)
        };
        kf > 0 && (ff = nf()(ff, kf, {
          trailing: !0,
          leading: !1
        }));
        var tf = new ResizeObserver(ff),
          If = Af.current.getBoundingClientRect(),
          bf = If.width,
          ef = If.height;
        return Pf(bf, ef), tf.observe(Af.current),
          function() {
            tf.disconnect()
          }
      }), [Pf, kf]);
      var yf = (0, ef.useMemo)((function() {
        var ff = jf.containerWidth,
          tf = jf.containerHeight;
        if (ff < 0 || tf < 0) return null;
        (0, af.b)((0, Ef.C)(uf) || (0, Ef.C)(Cf), "The width(%s) and height(%s) are both fixed numbers,\n       maybe you don't need to use a ResponsiveContainer.", uf, Cf), (0, af.b)(!If || If > 0, "The aspect(%s) must be greater than zero.", If);
        var bf = (0, Ef.C)(uf) ? ff : uf,
          Lf = (0, Ef.C)(Cf) ? tf : Cf;
        If && If > 0 && (bf ? Lf = bf / If : Lf && (bf = Lf * If), rf && Lf > rf && (Lf = rf)), (0, af.b)(bf > 0 || Lf > 0, "The width(%s) and height(%s) of chart should be greater than 0,\n       please check the style of container, or the props width(%s) and height(%s),\n       or add a minWidth(%s) or minHeight(%s) or use aspect(%s) to control the\n       height and width.", bf, Lf, uf, Cf, Uf, Jf, If);
        var nf = !Array.isArray(Tf) && (0, df.m)(Tf.type).endsWith("Chart");
        return ef.Children.map(Tf, (function(ff) {
          return ef.isValidElement(ff) ? (0, ef.cloneElement)(ff, zf({
            width: bf,
            height: Lf
          }, nf ? {
            style: zf({
              height: "100%",
              width: "100%",
              maxHeight: Lf,
              maxWidth: bf
            }, ff.props.style)
          } : {})) : ff
        }))
      }), [If, Tf, Cf, rf, Jf, Uf, jf, uf]);
      return ef.createElement("div", {
        id: Kf ? "".concat(Kf) : void 0,
        className: (0, bf.b)("recharts-responsive-container", lf),
        style: zf(zf({}, Yf), {}, {
          width: uf,
          height: Cf,
          minWidth: Uf,
          minHeight: Jf,
          maxHeight: rf
        }),
        ref: Af
      }, yf)
    }))
  },
  8266: (ff, tf, If) => {
    If.d(tf, {
      c: () => Nf
    });
    var bf = If(77),
      ef = If(7564),
      Lf = If.n(ef),
      nf = If(7222),
      Ef = If(7313),
      af = If(8130),
      df = If(7579),
      sf = If(8273);

    function Df(ff) {
      return Df = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ff) {
        return typeof ff
      } : function(ff) {
        return ff && "function" == typeof Symbol && ff.constructor === Symbol && ff !== Symbol.prototype ? "symbol" : typeof ff
      }, Df(ff)
    }

    function zf(ff, tf) {
      return function(ff) {
        if (Array.isArray(ff)) return ff
      }(ff) || function(ff, tf) {
        var If = null == ff ? null : "undefined" != typeof Symbol && ff[Symbol.iterator] || ff["@@iterator"];
        if (null != If) {
          var bf, ef, Lf, nf, Ef = [],
            af = !0,
            df = !1;
          try {
            if (Lf = (If = If.call(ff)).next, 0 === tf) {
              if (Object(If) !== If) return;
              af = !1
            } else
              for (; !(af = (bf = Lf.call(If)).done) && (Ef.push(bf.value), Ef.length !== tf); af = !0);
          } catch (ff) {
            df = !0, ef = ff
          } finally {
            try {
              if (!af && null != If.return && (nf = If.return(), Object(nf) !== nf)) return
            } finally {
              if (df) throw ef
            }
          }
          return Ef
        }
      }(ff, tf) || function(ff, tf) {
        if (!ff) return;
        if ("string" === typeof ff) return uf(ff, tf);
        var If = Object.prototype.toString.call(ff).slice(8, -1);
        "Object" === If && ff.constructor && (If = ff.constructor.name);
        if ("Map" === If || "Set" === If) return Array.from(ff);
        if ("Arguments" === If || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(If)) return uf(ff, tf)
      }(ff, tf) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function uf(ff, tf) {
      (null == tf || tf > ff.length) && (tf = ff.length);
      for (var If = 0, bf = new Array(tf); If < tf; If++) bf[If] = ff[If];
      return bf
    }

    function Xf(ff, tf) {
      for (var If = 0; If < tf.length; If++) {
        var bf = tf[If];
        bf.enumerable = bf.enumerable || !1, bf.configurable = !0, "value" in bf && (bf.writable = !0), Object.defineProperty(ff, of(bf.key), bf)
      }
    }

    function of(ff) {
      var tf = function(ff, tf) {
        if ("object" != Df(ff) || !ff) return ff;
        var If = ff[Symbol.toPrimitive];
        if (void 0 !== If) {
          var bf = If.call(ff, tf || "default");
          if ("object" != Df(bf)) return bf;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === tf ? String : Number)(ff)
      }(ff, "string");
      return "symbol" == Df(tf) ? tf : tf + ""
    }
    var Cf = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([*/])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,
      wf = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([+-])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,
      Uf = /^px|cm|vh|vw|em|rem|%|mm|in|pt|pc|ex|ch|vmin|vmax|Q$/,
      Jf = /(-?\d+(?:\.\d+)?)([a-zA-Z%]+)?/,
      rf = {
        cm: 96 / 2.54,
        mm: 96 / 25.4,
        pt: 96 / 72,
        pc: 16,
        in: 96,
        Q: 96 / 101.6,
        px: 1
      },
      Tf = Object.keys(rf),
      Of = "NaN";
    var kf = function() {
      function ff(tf, If) {
        ! function(ff, tf) {
          if (!(ff instanceof tf)) throw new TypeError("Cannot call a class as a function")
        }(this, ff), this.num = tf, this.unit = If, this.num = tf, this.unit = If, Number.isNaN(tf) && (this.unit = ""), "" === If || Uf.test(If) || (this.num = NaN, this.unit = ""), Tf.includes(If) && (this.num = function(ff, tf) {
          return ff * rf[tf]
        }(tf, If), this.unit = "px")
      }
      return tf = ff, bf = [{
        key: "parse",
        value: function(tf) {
          var If, bf = zf(null !== (If = Jf.exec(tf)) && void 0 !== If ? If : [], 3),
            ef = bf[1],
            Lf = bf[2];
          return new ff(parseFloat(ef), null !== Lf && void 0 !== Lf ? Lf : "")
        }
      }], (If = [{
        key: "add",
        value: function(tf) {
          return this.unit !== tf.unit ? new ff(NaN, "") : new ff(this.num + tf.num, this.unit)
        }
      }, {
        key: "subtract",
        value: function(tf) {
          return this.unit !== tf.unit ? new ff(NaN, "") : new ff(this.num - tf.num, this.unit)
        }
      }, {
        key: "multiply",
        value: function(tf) {
          return "" !== this.unit && "" !== tf.unit && this.unit !== tf.unit ? new ff(NaN, "") : new ff(this.num * tf.num, this.unit || tf.unit)
        }
      }, {
        key: "divide",
        value: function(tf) {
          return "" !== this.unit && "" !== tf.unit && this.unit !== tf.unit ? new ff(NaN, "") : new ff(this.num / tf.num, this.unit || tf.unit)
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
      }]) && Xf(tf.prototype, If), bf && Xf(tf, bf), Object.defineProperty(tf, "prototype", {
        writable: !1
      }), tf;
      var tf, If, bf
    }();

    function Kf(ff) {
      if (ff.includes(Of)) return Of;
      for (var tf = ff; tf.includes("*") || tf.includes("/");) {
        var If, bf = zf(null !== (If = Cf.exec(tf)) && void 0 !== If ? If : [], 4),
          ef = bf[1],
          Lf = bf[2],
          nf = bf[3],
          Ef = kf.parse(null !== ef && void 0 !== ef ? ef : ""),
          af = kf.parse(null !== nf && void 0 !== nf ? nf : ""),
          df = "*" === Lf ? Ef.multiply(af) : Ef.divide(af);
        if (df.isNaN()) return Of;
        tf = tf.replace(Cf, df.toString())
      }
      for (; tf.includes("+") || /.-\d+(?:\.\d+)?/.test(tf);) {
        var sf, Df = zf(null !== (sf = wf.exec(tf)) && void 0 !== sf ? sf : [], 4),
          uf = Df[1],
          Xf = Df[2],
          of = Df[3],
          Uf = kf.parse(null !== uf && void 0 !== uf ? uf : ""),
          Jf = kf.parse(null !== of && void 0 !== of ? of : ""),
          rf = "+" === Xf ? Uf.add(Jf) : Uf.subtract(Jf);
        if (rf.isNaN()) return Of;
        tf = tf.replace(wf, rf.toString())
      }
      return tf
    }
    var lf = /\(([^()]*)\)/;

    function Bf(ff) {
      var tf = ff.replace(/\s+/g, "");
      return tf = function(ff) {
        for (var tf = ff; tf.includes("(");) {
          var If = zf(lf.exec(tf), 2)[1];
          tf = tf.replace(lf, Kf(If))
        }
        return tf
      }(tf), tf = Kf(tf)
    }

    function Qf(ff) {
      var tf = function(ff) {
        try {
          return Bf(ff)
        } catch (tf) {
          return Of
        }
      }(ff.slice(5, -1));
      return tf === Of ? "" : tf
    }
    var Yf = ["x", "y", "lineHeight", "capHeight", "scaleToFit", "textAnchor", "verticalAnchor", "fill"],
      Af = ["dx", "dy", "angle", "className", "breakAll"];

    function Sf() {
      return Sf = Object.assign ? Object.assign.bind() : function(ff) {
        for (var tf = 1; tf < arguments.length; tf++) {
          var If = arguments[tf];
          for (var bf in If) Object.prototype.hasOwnProperty.call(If, bf) && (ff[bf] = If[bf])
        }
        return ff
      }, Sf.apply(this, arguments)
    }

    function Vf(ff, tf) {
      if (null == ff) return {};
      var If, bf, ef = function(ff, tf) {
        if (null == ff) return {};
        var If = {};
        for (var bf in ff)
          if (Object.prototype.hasOwnProperty.call(ff, bf)) {
            if (tf.indexOf(bf) >= 0) continue;
            If[bf] = ff[bf]
          } return If
      }(ff, tf);
      if (Object.getOwnPropertySymbols) {
        var Lf = Object.getOwnPropertySymbols(ff);
        for (bf = 0; bf < Lf.length; bf++) If = Lf[bf], tf.indexOf(If) >= 0 || Object.prototype.propertyIsEnumerable.call(ff, If) && (ef[If] = ff[If])
      }
      return ef
    }

    function jf(ff, tf) {
      return function(ff) {
        if (Array.isArray(ff)) return ff
      }(ff) || function(ff, tf) {
        var If = null == ff ? null : "undefined" != typeof Symbol && ff[Symbol.iterator] || ff["@@iterator"];
        if (null != If) {
          var bf, ef, Lf, nf, Ef = [],
            af = !0,
            df = !1;
          try {
            if (Lf = (If = If.call(ff)).next, 0 === tf) {
              if (Object(If) !== If) return;
              af = !1
            } else
              for (; !(af = (bf = Lf.call(If)).done) && (Ef.push(bf.value), Ef.length !== tf); af = !0);
          } catch (ff) {
            df = !0, ef = ff
          } finally {
            try {
              if (!af && null != If.return && (nf = If.return(), Object(nf) !== nf)) return
            } finally {
              if (df) throw ef
            }
          }
          return Ef
        }
      }(ff, tf) || function(ff, tf) {
        if (!ff) return;
        if ("string" === typeof ff) return Rf(ff, tf);
        var If = Object.prototype.toString.call(ff).slice(8, -1);
        "Object" === If && ff.constructor && (If = ff.constructor.name);
        if ("Map" === If || "Set" === If) return Array.from(ff);
        if ("Arguments" === If || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(If)) return Rf(ff, tf)
      }(ff, tf) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Rf(ff, tf) {
      (null == tf || tf > ff.length) && (tf = ff.length);
      for (var If = 0, bf = new Array(tf); If < tf; If++) bf[If] = ff[If];
      return bf
    }
    var Pf = /[ \f\n\r\t\v\u2028\u2029]+/,
      yf = function(ff) {
        var tf = ff.children,
          If = ff.breakAll,
          bf = ff.style;
        try {
          var ef = [];
          return Lf()(tf) || (ef = If ? tf.toString().split("") : tf.toString().split(Pf)), {
            wordsWithComputedWidth: ef.map((function(ff) {
              return {
                word: ff,
                width: (0, sf.f)(ff, bf).width
              }
            })),
            spaceWidth: If ? 0 : (0, sf.f)("\xa0", bf).width
          }
        } catch (nf) {
          return null
        }
      },
      mf = function(ff) {
        return [{
          words: Lf()(ff) ? [] : ff.toString().split(Pf)
        }]
      },
      hf = function(ff) {
        var tf = ff.width,
          If = ff.scaleToFit,
          bf = ff.children,
          ef = ff.style,
          Lf = ff.breakAll,
          nf = ff.maxLines;
        if ((tf || If) && !af.e.isSsr) {
          var df = yf({
            breakAll: Lf,
            children: bf,
            style: ef
          });
          return df ? function(ff, tf, If, bf, ef) {
            var Lf = ff.maxLines,
              nf = ff.children,
              af = ff.style,
              df = ff.breakAll,
              sf = (0, Ef.B)(Lf),
              Df = nf,
              zf = function() {
                return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : []).reduce((function(ff, tf) {
                  var Lf = tf.word,
                    nf = tf.width,
                    Ef = ff[ff.length - 1];
                  if (Ef && (null == bf || ef || Ef.width + nf + If < Number(bf))) Ef.words.push(Lf), Ef.width += nf + If;
                  else {
                    var af = {
                      words: [Lf],
                      width: nf
                    };
                    ff.push(af)
                  }
                  return ff
                }), [])
              },
              uf = zf(tf);
            if (!sf) return uf;
            for (var Xf, of = function(ff) {
                var tf = Df.slice(0, ff),
                  If = yf({
                    breakAll: df,
                    style: af,
                    children: tf + "\u2026"
                  }).wordsWithComputedWidth,
                  ef = zf(If),
                  nf = ef.length > Lf || function(ff) {
                    return ff.reduce((function(ff, tf) {
                      return ff.width > tf.width ? ff : tf
                    }))
                  }(ef).width > Number(bf);
                return [nf, ef]
              }, Cf = 0, wf = Df.length - 1, Uf = 0; Cf <= wf && Uf <= Df.length - 1;) {
              var Jf = Math.floor((Cf + wf) / 2),
                rf = jf(of(Jf - 1), 2),
                Tf = rf[0],
                Of = rf[1],
                kf = jf(of(Jf), 1)[0];
              if (Tf || kf || (Cf = Jf + 1), Tf && kf && (wf = Jf - 1), !Tf && kf) {
                Xf = Of;
                break
              }
              Uf++
            }
            return Xf || uf
          }({
            breakAll: Lf,
            children: bf,
            maxLines: nf,
            style: ef
          }, df.wordsWithComputedWidth, df.spaceWidth, tf, If) : mf(bf)
        }
        return mf(bf)
      },
      vf = "#808080",
      Nf = function(ff) {
        var tf = ff.x,
          If = void 0 === tf ? 0 : tf,
          ef = ff.y,
          Lf = void 0 === ef ? 0 : ef,
          af = ff.lineHeight,
          sf = void 0 === af ? "1em" : af,
          Df = ff.capHeight,
          zf = void 0 === Df ? "0.71em" : Df,
          uf = ff.scaleToFit,
          Xf = void 0 !== uf && uf,
          of = ff.textAnchor,
          Cf = void 0 === of ? "start" : of,
          wf = ff.verticalAnchor,
          Uf = void 0 === wf ? "end" : wf,
          Jf = ff.fill,
          rf = void 0 === Jf ? vf : Jf,
          Tf = Vf(ff, Yf),
          Of = (0, bf.useMemo)((function() {
            return hf({
              breakAll: Tf.breakAll,
              children: Tf.children,
              maxLines: Tf.maxLines,
              scaleToFit: Xf,
              style: Tf.style,
              width: Tf.width
            })
          }), [Tf.breakAll, Tf.children, Tf.maxLines, Xf, Tf.style, Tf.width]),
          kf = Tf.dx,
          Kf = Tf.dy,
          lf = Tf.angle,
          Bf = Tf.className,
          jf = Tf.breakAll,
          Rf = Vf(Tf, Af);
        if (!(0, Ef.y)(If) || !(0, Ef.y)(Lf)) return null;
        var Pf, yf = If + ((0, Ef.B)(kf) ? kf : 0),
          mf = Lf + ((0, Ef.B)(Kf) ? Kf : 0);
        switch (Uf) {
          case "start":
            Pf = Qf("calc(".concat(zf, ")"));
            break;
          case "middle":
            Pf = Qf("calc(".concat((Of.length - 1) / 2, " * -").concat(sf, " + (").concat(zf, " / 2))"));
            break;
          default:
            Pf = Qf("calc(".concat(Of.length - 1, " * -").concat(sf, ")"))
        }
        var Nf = [];
        if (Xf) {
          var Gf = Of[0].width,
            Zf = Tf.width;
          Nf.push("scale(".concat(((0, Ef.B)(Zf) ? Zf / Gf : 1) / Gf, ")"))
        }
        return lf && Nf.push("rotate(".concat(lf, ", ").concat(yf, ", ").concat(mf, ")")), Nf.length && (Rf.transform = Nf.join(" ")), bf.createElement("text", Sf({}, (0, df.e)(Rf, !0), {
          x: yf,
          y: mf,
          className: (0, nf.b)("recharts-text", Bf),
          textAnchor: Cf,
          fill: rf.includes("url") ? vf : rf
        }), Of.map((function(ff, tf) {
          var If = ff.words.join(jf ? "" : " ");
          return bf.createElement("tspan", {
            x: yf,
            dy: 0 === tf ? Pf : sf,
            key: "".concat(If, "-").concat(tf)
          }, If)
        })))
      }
  },
  8126: (ff, tf, If) => {
    If.d(tf, {
      d: () => Hf
    });
    var bf = If(77),
      ef = If(7662),
      Lf = If.n(ef),
      nf = If(7564),
      Ef = If.n(nf),
      af = If(7222),
      df = If(7313);

    function sf(ff) {
      return sf = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ff) {
        return typeof ff
      } : function(ff) {
        return ff && "function" == typeof Symbol && ff.constructor === Symbol && ff !== Symbol.prototype ? "symbol" : typeof ff
      }, sf(ff)
    }

    function Df() {
      return Df = Object.assign ? Object.assign.bind() : function(ff) {
        for (var tf = 1; tf < arguments.length; tf++) {
          var If = arguments[tf];
          for (var bf in If) Object.prototype.hasOwnProperty.call(If, bf) && (ff[bf] = If[bf])
        }
        return ff
      }, Df.apply(this, arguments)
    }

    function zf(ff, tf) {
      return function(ff) {
        if (Array.isArray(ff)) return ff
      }(ff) || function(ff, tf) {
        var If = null == ff ? null : "undefined" != typeof Symbol && ff[Symbol.iterator] || ff["@@iterator"];
        if (null != If) {
          var bf, ef, Lf, nf, Ef = [],
            af = !0,
            df = !1;
          try {
            if (Lf = (If = If.call(ff)).next, 0 === tf) {
              if (Object(If) !== If) return;
              af = !1
            } else
              for (; !(af = (bf = Lf.call(If)).done) && (Ef.push(bf.value), Ef.length !== tf); af = !0);
          } catch (ff) {
            df = !0, ef = ff
          } finally {
            try {
              if (!af && null != If.return && (nf = If.return(), Object(nf) !== nf)) return
            } finally {
              if (df) throw ef
            }
          }
          return Ef
        }
      }(ff, tf) || function(ff, tf) {
        if (!ff) return;
        if ("string" === typeof ff) return uf(ff, tf);
        var If = Object.prototype.toString.call(ff).slice(8, -1);
        "Object" === If && ff.constructor && (If = ff.constructor.name);
        if ("Map" === If || "Set" === If) return Array.from(ff);
        if ("Arguments" === If || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(If)) return uf(ff, tf)
      }(ff, tf) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function uf(ff, tf) {
      (null == tf || tf > ff.length) && (tf = ff.length);
      for (var If = 0, bf = new Array(tf); If < tf; If++) bf[If] = ff[If];
      return bf
    }

    function Xf(ff, tf) {
      var If = Object.keys(ff);
      if (Object.getOwnPropertySymbols) {
        var bf = Object.getOwnPropertySymbols(ff);
        tf && (bf = bf.filter((function(tf) {
          return Object.getOwnPropertyDescriptor(ff, tf).enumerable
        }))), If.push.apply(If, bf)
      }
      return If
    }

    function of(ff) {
      for (var tf = 1; tf < arguments.length; tf++) {
        var If = null != arguments[tf] ? arguments[tf] : {};
        tf % 2 ? Xf(Object(If), !0).forEach((function(tf) {
          Cf(ff, tf, If[tf])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ff, Object.getOwnPropertyDescriptors(If)) : Xf(Object(If)).forEach((function(tf) {
          Object.defineProperty(ff, tf, Object.getOwnPropertyDescriptor(If, tf))
        }))
      }
      return ff
    }

    function Cf(ff, tf, If) {
      return (tf = function(ff) {
        var tf = function(ff, tf) {
          if ("object" != sf(ff) || !ff) return ff;
          var If = ff[Symbol.toPrimitive];
          if (void 0 !== If) {
            var bf = If.call(ff, tf || "default");
            if ("object" != sf(bf)) return bf;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === tf ? String : Number)(ff)
        }(ff, "string");
        return "symbol" == sf(tf) ? tf : tf + ""
      }(tf)) in ff ? Object.defineProperty(ff, tf, {
        value: If,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ff[tf] = If, ff
    }

    function wf(ff) {
      return Array.isArray(ff) && (0, df.y)(ff[0]) && (0, df.y)(ff[1]) ? ff.join(" ~ ") : ff
    }
    var Uf = function(ff) {
      var tf = ff.separator,
        If = void 0 === tf ? " : " : tf,
        ef = ff.contentStyle,
        nf = void 0 === ef ? {} : ef,
        sf = ff.itemStyle,
        uf = void 0 === sf ? {} : sf,
        Xf = ff.labelStyle,
        Cf = void 0 === Xf ? {} : Xf,
        Uf = ff.payload,
        Jf = ff.formatter,
        rf = ff.itemSorter,
        Tf = ff.wrapperClassName,
        Of = ff.labelClassName,
        kf = ff.label,
        Kf = ff.labelFormatter,
        lf = ff.accessibilityLayer,
        Bf = void 0 !== lf && lf,
        Qf = of({
          margin: 0,
          padding: 10,
          backgroundColor: "#fff",
          border: "1px solid #ccc",
          whiteSpace: "nowrap"
        }, nf),
        Yf = of({
          margin: 0
        }, Cf),
        Af = !Ef()(kf),
        Sf = Af ? kf : "",
        Vf = (0, af.b)("recharts-default-tooltip", Tf),
        jf = (0, af.b)("recharts-tooltip-label", Of);
      Af && Kf && void 0 !== Uf && null !== Uf && (Sf = Kf(kf, Uf));
      var Rf = Bf ? {
        role: "status",
        "aria-live": "assertive"
      } : {};
      return bf.createElement("div", Df({
        className: Vf,
        style: Qf
      }, Rf), bf.createElement("p", {
        className: jf,
        style: Yf
      }, bf.isValidElement(Sf) ? Sf : "".concat(Sf)), function() {
        if (Uf && Uf.length) {
          var ff = (rf ? Lf()(Uf, rf) : Uf).map((function(ff, tf) {
            if ("none" === ff.type) return null;
            var ef = of({
                display: "block",
                paddingTop: 4,
                paddingBottom: 4,
                color: ff.color || "#000"
              }, uf),
              Lf = ff.formatter || Jf || wf,
              nf = ff.value,
              Ef = ff.name,
              af = nf,
              sf = Ef;
            if (Lf && null != af && null != sf) {
              var Df = Lf(nf, Ef, ff, tf, Uf);
              if (Array.isArray(Df)) {
                var Xf = zf(Df, 2);
                af = Xf[0], sf = Xf[1]
              } else af = Df
            }
            return bf.createElement("li", {
              className: "recharts-tooltip-item",
              key: "tooltip-item-".concat(tf),
              style: ef
            }, (0, df.y)(sf) ? bf.createElement("span", {
              className: "recharts-tooltip-item-name"
            }, sf) : null, (0, df.y)(sf) ? bf.createElement("span", {
              className: "recharts-tooltip-item-separator"
            }, If) : null, bf.createElement("span", {
              className: "recharts-tooltip-item-value"
            }, af), bf.createElement("span", {
              className: "recharts-tooltip-item-unit"
            }, ff.unit || ""))
          }));
          return bf.createElement("ul", {
            className: "recharts-tooltip-item-list",
            style: {
              padding: 0,
              margin: 0
            }
          }, ff)
        }
        return null
      }())
    };

    function Jf(ff) {
      return Jf = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ff) {
        return typeof ff
      } : function(ff) {
        return ff && "function" == typeof Symbol && ff.constructor === Symbol && ff !== Symbol.prototype ? "symbol" : typeof ff
      }, Jf(ff)
    }

    function rf(ff, tf, If) {
      return (tf = function(ff) {
        var tf = function(ff, tf) {
          if ("object" != Jf(ff) || !ff) return ff;
          var If = ff[Symbol.toPrimitive];
          if (void 0 !== If) {
            var bf = If.call(ff, tf || "default");
            if ("object" != Jf(bf)) return bf;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === tf ? String : Number)(ff)
        }(ff, "string");
        return "symbol" == Jf(tf) ? tf : tf + ""
      }(tf)) in ff ? Object.defineProperty(ff, tf, {
        value: If,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ff[tf] = If, ff
    }
    var Tf = "recharts-tooltip-wrapper",
      Of = {
        visibility: "hidden"
      };

    function kf(ff) {
      var tf = ff.coordinate,
        If = ff.translateX,
        bf = ff.translateY;
      return (0, af.b)(Tf, rf(rf(rf(rf({}, "".concat(Tf, "-right"), (0, df.B)(If) && tf && (0, df.B)(tf.x) && If >= tf.x), "".concat(Tf, "-left"), (0, df.B)(If) && tf && (0, df.B)(tf.x) && If < tf.x), "".concat(Tf, "-bottom"), (0, df.B)(bf) && tf && (0, df.B)(tf.y) && bf >= tf.y), "".concat(Tf, "-top"), (0, df.B)(bf) && tf && (0, df.B)(tf.y) && bf < tf.y))
    }

    function Kf(ff) {
      var tf = ff.allowEscapeViewBox,
        If = ff.coordinate,
        bf = ff.key,
        ef = ff.offsetTopLeft,
        Lf = ff.position,
        nf = ff.reverseDirection,
        Ef = ff.tooltipDimension,
        af = ff.viewBox,
        sf = ff.viewBoxDimension;
      if (Lf && (0, df.B)(Lf[bf])) return Lf[bf];
      var Df = If[bf] - Ef - ef,
        zf = If[bf] + ef;
      return tf[bf] ? nf[bf] ? Df : zf : nf[bf] ? Df < af[bf] ? Math.max(zf, af[bf]) : Math.max(Df, af[bf]) : zf + Ef > af[bf] + sf ? Math.max(Df, af[bf]) : Math.max(zf, af[bf])
    }

    function lf(ff) {
      return lf = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ff) {
        return typeof ff
      } : function(ff) {
        return ff && "function" == typeof Symbol && ff.constructor === Symbol && ff !== Symbol.prototype ? "symbol" : typeof ff
      }, lf(ff)
    }

    function Bf(ff, tf) {
      var If = Object.keys(ff);
      if (Object.getOwnPropertySymbols) {
        var bf = Object.getOwnPropertySymbols(ff);
        tf && (bf = bf.filter((function(tf) {
          return Object.getOwnPropertyDescriptor(ff, tf).enumerable
        }))), If.push.apply(If, bf)
      }
      return If
    }

    function Qf(ff) {
      for (var tf = 1; tf < arguments.length; tf++) {
        var If = null != arguments[tf] ? arguments[tf] : {};
        tf % 2 ? Bf(Object(If), !0).forEach((function(tf) {
          Rf(ff, tf, If[tf])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ff, Object.getOwnPropertyDescriptors(If)) : Bf(Object(If)).forEach((function(tf) {
          Object.defineProperty(ff, tf, Object.getOwnPropertyDescriptor(If, tf))
        }))
      }
      return ff
    }

    function Yf(ff, tf) {
      for (var If = 0; If < tf.length; If++) {
        var bf = tf[If];
        bf.enumerable = bf.enumerable || !1, bf.configurable = !0, "value" in bf && (bf.writable = !0), Object.defineProperty(ff, Pf(bf.key), bf)
      }
    }

    function Af(ff, tf, If) {
      return tf = Vf(tf),
        function(ff, tf) {
          if (tf && ("object" === lf(tf) || "function" === typeof tf)) return tf;
          if (void 0 !== tf) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ff) {
            if (void 0 === ff) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ff
          }(ff)
        }(ff, Sf() ? Reflect.construct(tf, If || [], Vf(ff).constructor) : tf.apply(ff, If))
    }

    function Sf() {
      try {
        var ff = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ff) {}
      return (Sf = function() {
        return !!ff
      })()
    }

    function Vf(ff) {
      return Vf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ff) {
        return ff.__proto__ || Object.getPrototypeOf(ff)
      }, Vf(ff)
    }

    function jf(ff, tf) {
      return jf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ff, tf) {
        return ff.__proto__ = tf, ff
      }, jf(ff, tf)
    }

    function Rf(ff, tf, If) {
      return (tf = Pf(tf)) in ff ? Object.defineProperty(ff, tf, {
        value: If,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ff[tf] = If, ff
    }

    function Pf(ff) {
      var tf = function(ff, tf) {
        if ("object" != lf(ff) || !ff) return ff;
        var If = ff[Symbol.toPrimitive];
        if (void 0 !== If) {
          var bf = If.call(ff, tf || "default");
          if ("object" != lf(bf)) return bf;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === tf ? String : Number)(ff)
      }(ff, "string");
      return "symbol" == lf(tf) ? tf : tf + ""
    }
    var yf = function(ff) {
        function tf() {
          var ff;
          ! function(ff, tf) {
            if (!(ff instanceof tf)) throw new TypeError("Cannot call a class as a function")
          }(this, tf);
          for (var If = arguments.length, bf = new Array(If), ef = 0; ef < If; ef++) bf[ef] = arguments[ef];
          return Rf(ff = Af(this, tf, [].concat(bf)), "state", {
            dismissed: !1,
            dismissedAtCoordinate: {
              x: 0,
              y: 0
            },
            lastBoundingBox: {
              width: -1,
              height: -1
            }
          }), Rf(ff, "handleKeyDown", (function(tf) {
            var If, bf, ef, Lf;
            "Escape" === tf.key && ff.setState({
              dismissed: !0,
              dismissedAtCoordinate: {
                x: null !== (If = null === (bf = ff.props.coordinate) || void 0 === bf ? void 0 : bf.x) && void 0 !== If ? If : 0,
                y: null !== (ef = null === (Lf = ff.props.coordinate) || void 0 === Lf ? void 0 : Lf.y) && void 0 !== ef ? ef : 0
              }
            })
          })), ff
        }
        return function(ff, tf) {
          if ("function" !== typeof tf && null !== tf) throw new TypeError("Super expression must either be null or a function");
          ff.prototype = Object.create(tf && tf.prototype, {
            constructor: {
              value: ff,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(ff, "prototype", {
            writable: !1
          }), tf && jf(ff, tf)
        }(tf, ff), If = tf, (ef = [{
          key: "updateBBox",
          value: function() {
            if (this.wrapperNode && this.wrapperNode.getBoundingClientRect) {
              var ff = this.wrapperNode.getBoundingClientRect();
              (Math.abs(ff.width - this.state.lastBoundingBox.width) > 1 || Math.abs(ff.height - this.state.lastBoundingBox.height) > 1) && this.setState({
                lastBoundingBox: {
                  width: ff.width,
                  height: ff.height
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
            var ff, tf;
            this.props.active && this.updateBBox(), this.state.dismissed && ((null === (ff = this.props.coordinate) || void 0 === ff ? void 0 : ff.x) === this.state.dismissedAtCoordinate.x && (null === (tf = this.props.coordinate) || void 0 === tf ? void 0 : tf.y) === this.state.dismissedAtCoordinate.y || (this.state.dismissed = !1))
          }
        }, {
          key: "render",
          value: function() {
            var ff = this,
              tf = this.props,
              If = tf.active,
              ef = tf.allowEscapeViewBox,
              Lf = tf.animationDuration,
              nf = tf.animationEasing,
              Ef = tf.children,
              af = tf.coordinate,
              df = tf.hasPayload,
              sf = tf.isAnimationActive,
              Df = tf.offset,
              zf = tf.position,
              uf = tf.reverseDirection,
              Xf = tf.useTranslate3d,
              of = tf.viewBox,
              Cf = tf.wrapperStyle,
              wf = function(ff) {
                var tf, If, bf = ff.allowEscapeViewBox,
                  ef = ff.coordinate,
                  Lf = ff.offsetTopLeft,
                  nf = ff.position,
                  Ef = ff.reverseDirection,
                  af = ff.tooltipBox,
                  df = ff.useTranslate3d,
                  sf = ff.viewBox;
                return {
                  cssProperties: af.height > 0 && af.width > 0 && ef ? function(ff) {
                    var tf = ff.translateX,
                      If = ff.translateY;
                    return {
                      transform: ff.useTranslate3d ? "translate3d(".concat(tf, "px, ").concat(If, "px, 0)") : "translate(".concat(tf, "px, ").concat(If, "px)")
                    }
                  }({
                    translateX: tf = Kf({
                      allowEscapeViewBox: bf,
                      coordinate: ef,
                      key: "x",
                      offsetTopLeft: Lf,
                      position: nf,
                      reverseDirection: Ef,
                      tooltipDimension: af.width,
                      viewBox: sf,
                      viewBoxDimension: sf.width
                    }),
                    translateY: If = Kf({
                      allowEscapeViewBox: bf,
                      coordinate: ef,
                      key: "y",
                      offsetTopLeft: Lf,
                      position: nf,
                      reverseDirection: Ef,
                      tooltipDimension: af.height,
                      viewBox: sf,
                      viewBoxDimension: sf.height
                    }),
                    useTranslate3d: df
                  }) : Of,
                  cssClasses: kf({
                    translateX: tf,
                    translateY: If,
                    coordinate: ef
                  })
                }
              }({
                allowEscapeViewBox: ef,
                coordinate: af,
                offsetTopLeft: Df,
                position: zf,
                reverseDirection: uf,
                tooltipBox: this.state.lastBoundingBox,
                useTranslate3d: Xf,
                viewBox: of
              }),
              Uf = wf.cssClasses,
              Jf = wf.cssProperties,
              rf = Qf(Qf({
                transition: sf && If ? "transform ".concat(Lf, "ms ").concat(nf) : void 0
              }, Jf), {}, {
                pointerEvents: "none",
                visibility: !this.state.dismissed && If && df ? "visible" : "hidden",
                position: "absolute",
                top: 0,
                left: 0
              }, Cf);
            return bf.createElement("div", {
              tabIndex: -1,
              className: Uf,
              style: rf,
              ref: function(tf) {
                ff.wrapperNode = tf
              }
            }, Ef)
          }
        }]) && Yf(If.prototype, ef), Lf && Yf(If, Lf), Object.defineProperty(If, "prototype", {
          writable: !1
        }), If;
        var If, ef, Lf
      }(bf.PureComponent),
      mf = If(8130),
      hf = If(8132);

    function vf(ff) {
      return vf = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ff) {
        return typeof ff
      } : function(ff) {
        return ff && "function" == typeof Symbol && ff.constructor === Symbol && ff !== Symbol.prototype ? "symbol" : typeof ff
      }, vf(ff)
    }

    function Nf(ff, tf) {
      var If = Object.keys(ff);
      if (Object.getOwnPropertySymbols) {
        var bf = Object.getOwnPropertySymbols(ff);
        tf && (bf = bf.filter((function(tf) {
          return Object.getOwnPropertyDescriptor(ff, tf).enumerable
        }))), If.push.apply(If, bf)
      }
      return If
    }

    function Gf(ff) {
      for (var tf = 1; tf < arguments.length; tf++) {
        var If = null != arguments[tf] ? arguments[tf] : {};
        tf % 2 ? Nf(Object(If), !0).forEach((function(tf) {
          gf(ff, tf, If[tf])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ff, Object.getOwnPropertyDescriptors(If)) : Nf(Object(If)).forEach((function(tf) {
          Object.defineProperty(ff, tf, Object.getOwnPropertyDescriptor(If, tf))
        }))
      }
      return ff
    }

    function Zf(ff, tf) {
      for (var If = 0; If < tf.length; If++) {
        var bf = tf[If];
        bf.enumerable = bf.enumerable || !1, bf.configurable = !0, "value" in bf && (bf.writable = !0), Object.defineProperty(ff, pf(bf.key), bf)
      }
    }

    function xf(ff, tf, If) {
      return tf = Wf(tf),
        function(ff, tf) {
          if (tf && ("object" === vf(tf) || "function" === typeof tf)) return tf;
          if (void 0 !== tf) throw new TypeError("Derived constructors may only return object or undefined");
          return function(ff) {
            if (void 0 === ff) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return ff
          }(ff)
        }(ff, Mf() ? Reflect.construct(tf, If || [], Wf(ff).constructor) : tf.apply(ff, If))
    }

    function Mf() {
      try {
        var ff = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (ff) {}
      return (Mf = function() {
        return !!ff
      })()
    }

    function Wf(ff) {
      return Wf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ff) {
        return ff.__proto__ || Object.getPrototypeOf(ff)
      }, Wf(ff)
    }

    function qf(ff, tf) {
      return qf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ff, tf) {
        return ff.__proto__ = tf, ff
      }, qf(ff, tf)
    }

    function gf(ff, tf, If) {
      return (tf = pf(tf)) in ff ? Object.defineProperty(ff, tf, {
        value: If,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ff[tf] = If, ff
    }

    function pf(ff) {
      var tf = function(ff, tf) {
        if ("object" != vf(ff) || !ff) return ff;
        var If = ff[Symbol.toPrimitive];
        if (void 0 !== If) {
          var bf = If.call(ff, tf || "default");
          if ("object" != vf(bf)) return bf;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === tf ? String : Number)(ff)
      }(ff, "string");
      return "symbol" == vf(tf) ? tf : tf + ""
    }

    function Ff(ff) {
      return ff.dataKey
    }
    var Hf = function(ff) {
      function tf() {
        return function(ff, tf) {
          if (!(ff instanceof tf)) throw new TypeError("Cannot call a class as a function")
        }(this, tf), xf(this, tf, arguments)
      }
      return function(ff, tf) {
        if ("function" !== typeof tf && null !== tf) throw new TypeError("Super expression must either be null or a function");
        ff.prototype = Object.create(tf && tf.prototype, {
          constructor: {
            value: ff,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(ff, "prototype", {
          writable: !1
        }), tf && qf(ff, tf)
      }(tf, ff), If = tf, (ef = [{
        key: "render",
        value: function() {
          var ff = this,
            tf = this.props,
            If = tf.active,
            ef = tf.allowEscapeViewBox,
            Lf = tf.animationDuration,
            nf = tf.animationEasing,
            Ef = tf.content,
            af = tf.coordinate,
            df = tf.filterNull,
            sf = tf.isAnimationActive,
            Df = tf.offset,
            zf = tf.payload,
            uf = tf.payloadUniqBy,
            Xf = tf.position,
            of = tf.reverseDirection,
            Cf = tf.useTranslate3d,
            wf = tf.viewBox,
            Jf = tf.wrapperStyle,
            rf = null !== zf && void 0 !== zf ? zf : [];
          df && rf.length && (rf = (0, hf.d)(zf.filter((function(tf) {
            return null != tf.value && (!0 !== tf.hide || ff.props.includeHidden)
          })), uf, Ff));
          var Tf = rf.length > 0;
          return bf.createElement(yf, {
            allowEscapeViewBox: ef,
            animationDuration: Lf,
            animationEasing: nf,
            isAnimationActive: sf,
            active: If,
            coordinate: af,
            hasPayload: Tf,
            offset: Df,
            position: Xf,
            reverseDirection: of,
            useTranslate3d: Cf,
            viewBox: wf,
            wrapperStyle: Jf
          }, function(ff, tf) {
            return bf.isValidElement(ff) ? bf.cloneElement(ff, tf) : "function" === typeof ff ? bf.createElement(ff, tf) : bf.createElement(Uf, tf)
          }(Ef, Gf(Gf({}, this.props), {}, {
            payload: rf
          })))
        }
      }]) && Zf(If.prototype, ef), Lf && Zf(If, Lf), Object.defineProperty(If, "prototype", {
        writable: !1
      }), If;
      var If, ef, Lf
    }(bf.PureComponent);
    gf(Hf, "displayName", "Tooltip"), gf(Hf, "defaultProps", {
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
      isAnimationActive: !mf.e.isSsr,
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
  8118: (ff, tf, If) => {
    If.d(tf, {
      e: () => df
    });
    var bf = If(77),
      ef = If(7222),
      Lf = If(7579),
      nf = ["children", "className"];

    function Ef() {
      return Ef = Object.assign ? Object.assign.bind() : function(ff) {
        for (var tf = 1; tf < arguments.length; tf++) {
          var If = arguments[tf];
          for (var bf in If) Object.prototype.hasOwnProperty.call(If, bf) && (ff[bf] = If[bf])
        }
        return ff
      }, Ef.apply(this, arguments)
    }

    function af(ff, tf) {
      if (null == ff) return {};
      var If, bf, ef = function(ff, tf) {
        if (null == ff) return {};
        var If = {};
        for (var bf in ff)
          if (Object.prototype.hasOwnProperty.call(ff, bf)) {
            if (tf.indexOf(bf) >= 0) continue;
            If[bf] = ff[bf]
          } return If
      }(ff, tf);
      if (Object.getOwnPropertySymbols) {
        var Lf = Object.getOwnPropertySymbols(ff);
        for (bf = 0; bf < Lf.length; bf++) If = Lf[bf], tf.indexOf(If) >= 0 || Object.prototype.propertyIsEnumerable.call(ff, If) && (ef[If] = ff[If])
      }
      return ef
    }
    var df = bf.forwardRef((function(ff, tf) {
      var If = ff.children,
        df = ff.className,
        sf = af(ff, nf),
        Df = (0, ef.b)("recharts-layer", df);
      return bf.createElement("g", Ef({
        className: Df
      }, (0, Lf.e)(sf, !0), {
        ref: tf
      }), If)
    }))
  },
  8116: (ff, tf, If) => {
    If.d(tf, {
      b: () => df
    });
    var bf = If(77),
      ef = If(7222),
      Lf = If(7579),
      nf = ["children", "width", "height", "viewBox", "className", "style", "title", "desc"];

    function Ef() {
      return Ef = Object.assign ? Object.assign.bind() : function(ff) {
        for (var tf = 1; tf < arguments.length; tf++) {
          var If = arguments[tf];
          for (var bf in If) Object.prototype.hasOwnProperty.call(If, bf) && (ff[bf] = If[bf])
        }
        return ff
      }, Ef.apply(this, arguments)
    }

    function af(ff, tf) {
      if (null == ff) return {};
      var If, bf, ef = function(ff, tf) {
        if (null == ff) return {};
        var If = {};
        for (var bf in ff)
          if (Object.prototype.hasOwnProperty.call(ff, bf)) {
            if (tf.indexOf(bf) >= 0) continue;
            If[bf] = ff[bf]
          } return If
      }(ff, tf);
      if (Object.getOwnPropertySymbols) {
        var Lf = Object.getOwnPropertySymbols(ff);
        for (bf = 0; bf < Lf.length; bf++) If = Lf[bf], tf.indexOf(If) >= 0 || Object.prototype.propertyIsEnumerable.call(ff, If) && (ef[If] = ff[If])
      }
      return ef
    }

    function df(ff) {
      var tf = ff.children,
        If = ff.width,
        df = ff.height,
        sf = ff.viewBox,
        Df = ff.className,
        zf = ff.style,
        uf = ff.title,
        Xf = ff.desc,
        of = af(ff, nf),
        Cf = sf || {
          width: If,
          height: df,
          x: 0,
          y: 0
        },
        wf = (0, ef.b)("recharts-surface", Df);
      return bf.createElement("svg", Ef({}, (0, Lf.e)(of, !0, "svg"), {
        className: wf,
        width: If,
        height: df,
        style: zf,
        viewBox: "".concat(Cf.x, " ").concat(Cf.y, " ").concat(Cf.width, " ").concat(Cf.height)
      }), bf.createElement("title", null, uf), bf.createElement("desc", null, Xf), tf)
    }
  },
  8466: (ff, tf, If) => {
    If.d(tf, {
      b: () => Jf,
      e: () => Of,
      f: () => Yf,
      h: () => Qf,
      i: () => rf,
      j: () => Bf,
      n: () => lf,
      o: () => Tf,
      r: () => Kf,
      u: () => kf
    });
    var bf = If(77),
      ef = If(8111),
      Lf = If(8475),
      nf = If.n(Lf),
      Ef = If(8389),
      af = If.n(Ef),
      df = If(7371),
      sf = If.n(df)()((function(ff) {
        return {
          x: ff.left,
          y: ff.top,
          width: ff.width,
          height: ff.height
        }
      }), (function(ff) {
        return ["l", ff.left, "t", ff.top, "w", ff.width, "h", ff.height].join("")
      })),
      Df = If(7313);
    var zf = (0, bf.createContext)(void 0),
      uf = (0, bf.createContext)(void 0),
      Xf = (0, bf.createContext)(void 0),
      of = (0, bf.createContext)({}),
      Cf = (0, bf.createContext)(void 0),
      wf = (0, bf.createContext)(0),
      Uf = (0, bf.createContext)(0),
      Jf = function(ff) {
        var tf = ff.state,
          If = tf.xAxisMap,
          ef = tf.yAxisMap,
          Lf = tf.offset,
          nf = ff.clipPathId,
          Ef = ff.children,
          af = ff.width,
          df = ff.height,
          Df = sf(Lf);
        return bf.createElement(zf.Provider, {
          value: If
        }, bf.createElement(uf.Provider, {
          value: ef
        }, bf.createElement(of.Provider, {
          value: Lf
        }, bf.createElement(Xf.Provider, {
          value: Df
        }, bf.createElement(Cf.Provider, {
          value: nf
        }, bf.createElement(wf.Provider, {
          value: df
        }, bf.createElement(Uf.Provider, {
          value: af
        }, Ef)))))))
      },
      rf = function() {
        return (0, bf.useContext)(Cf)
      };
    var Tf = function(ff) {
        var tf = (0, bf.useContext)(zf);
        null == tf && (0, ef.b)(!1);
        var If = tf[ff];
        return null == If && (0, ef.b)(!1), If
      },
      Of = function() {
        var ff = (0, bf.useContext)(zf);
        return (0, Df.h)(ff)
      },
      kf = function() {
        var ff = (0, bf.useContext)(uf);
        return nf()(ff, (function(ff) {
          return af()(ff.domain, Number.isFinite)
        })) || (0, Df.h)(ff)
      },
      Kf = function(ff) {
        var tf = (0, bf.useContext)(uf);
        null == tf && (0, ef.b)(!1);
        var If = tf[ff];
        return null == If && (0, ef.b)(!1), If
      },
      lf = function() {
        return (0, bf.useContext)(Xf)
      },
      Bf = function() {
        return (0, bf.useContext)(of)
      },
      Qf = function() {
        return (0, bf.useContext)(Uf)
      },
      Yf = function() {
        return (0, bf.useContext)(wf)
      }
  },
  8489: (ff, tf, If) => {
    If.d(tf, {
      c: () => Ff
    });
    var bf = If(77);

    function ef() {}

    function Lf(ff, tf, If) {
      ff._context.bezierCurveTo((2 * ff._x0 + ff._x1) / 3, (2 * ff._y0 + ff._y1) / 3, (ff._x0 + 2 * ff._x1) / 3, (ff._y0 + 2 * ff._y1) / 3, (ff._x0 + 4 * ff._x1 + tf) / 6, (ff._y0 + 4 * ff._y1 + If) / 6)
    }

    function nf(ff) {
      this._context = ff
    }

    function Ef(ff) {
      this._context = ff
    }

    function af(ff) {
      this._context = ff
    }
    nf.prototype = {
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
            Lf(this, this._x1, this._y1);
          case 2:
            this._context.lineTo(this._x1, this._y1)
        }(this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line
      },
      point: function(ff, tf) {
        switch (ff = +ff, tf = +tf, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(ff, tf) : this._context.moveTo(ff, tf);
            break;
          case 1:
            this._point = 2;
            break;
          case 2:
            this._point = 3, this._context.lineTo((5 * this._x0 + this._x1) / 6, (5 * this._y0 + this._y1) / 6);
          default:
            Lf(this, ff, tf)
        }
        this._x0 = this._x1, this._x1 = ff, this._y0 = this._y1, this._y1 = tf
      }
    }, Ef.prototype = {
      areaStart: ef,
      areaEnd: ef,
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
      point: function(ff, tf) {
        switch (ff = +ff, tf = +tf, this._point) {
          case 0:
            this._point = 1, this._x2 = ff, this._y2 = tf;
            break;
          case 1:
            this._point = 2, this._x3 = ff, this._y3 = tf;
            break;
          case 2:
            this._point = 3, this._x4 = ff, this._y4 = tf, this._context.moveTo((this._x0 + 4 * this._x1 + ff) / 6, (this._y0 + 4 * this._y1 + tf) / 6);
            break;
          default:
            Lf(this, ff, tf)
        }
        this._x0 = this._x1, this._x1 = ff, this._y0 = this._y1, this._y1 = tf
      }
    }, af.prototype = {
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
      point: function(ff, tf) {
        switch (ff = +ff, tf = +tf, this._point) {
          case 0:
            this._point = 1;
            break;
          case 1:
            this._point = 2;
            break;
          case 2:
            this._point = 3;
            var If = (this._x0 + 4 * this._x1 + ff) / 6,
              bf = (this._y0 + 4 * this._y1 + tf) / 6;
            this._line ? this._context.lineTo(If, bf) : this._context.moveTo(If, bf);
            break;
          case 3:
            this._point = 4;
          default:
            Lf(this, ff, tf)
        }
        this._x0 = this._x1, this._x1 = ff, this._y0 = this._y1, this._y1 = tf
      }
    };
    class df {
      constructor(ff, tf) {
        this._context = ff, this._x = tf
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
      point(ff, tf) {
        switch (ff = +ff, tf = +tf, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(ff, tf) : this._context.moveTo(ff, tf);
            break;
          case 1:
            this._point = 2;
          default:
            this._x ? this._context.bezierCurveTo(this._x0 = (this._x0 + ff) / 2, this._y0, this._x0, tf, ff, tf) : this._context.bezierCurveTo(this._x0, this._y0 = (this._y0 + tf) / 2, ff, this._y0, ff, tf)
        }
        this._x0 = ff, this._y0 = tf
      }
    }

    function sf(ff) {
      this._context = ff
    }

    function Df(ff) {
      this._context = ff
    }

    function zf(ff) {
      return new Df(ff)
    }

    function uf(ff) {
      return ff < 0 ? -1 : 1
    }

    function Xf(ff, tf, If) {
      var bf = ff._x1 - ff._x0,
        ef = tf - ff._x1,
        Lf = (ff._y1 - ff._y0) / (bf || ef < 0 && -0),
        nf = (If - ff._y1) / (ef || bf < 0 && -0),
        Ef = (Lf * ef + nf * bf) / (bf + ef);
      return (uf(Lf) + uf(nf)) * Math.min(Math.abs(Lf), Math.abs(nf), .5 * Math.abs(Ef)) || 0
    }

    function of(ff, tf) {
      var If = ff._x1 - ff._x0;
      return If ? (3 * (ff._y1 - ff._y0) / If - tf) / 2 : tf
    }

    function Cf(ff, tf, If) {
      var bf = ff._x0,
        ef = ff._y0,
        Lf = ff._x1,
        nf = ff._y1,
        Ef = (Lf - bf) / 3;
      ff._context.bezierCurveTo(bf + Ef, ef + Ef * tf, Lf - Ef, nf - Ef * If, Lf, nf)
    }

    function wf(ff) {
      this._context = ff
    }

    function Uf(ff) {
      this._context = new Jf(ff)
    }

    function Jf(ff) {
      this._context = ff
    }

    function rf(ff) {
      this._context = ff
    }

    function Tf(ff) {
      var tf, If, bf = ff.length - 1,
        ef = new Array(bf),
        Lf = new Array(bf),
        nf = new Array(bf);
      for (ef[0] = 0, Lf[0] = 2, nf[0] = ff[0] + 2 * ff[1], tf = 1; tf < bf - 1; ++tf) ef[tf] = 1, Lf[tf] = 4, nf[tf] = 4 * ff[tf] + 2 * ff[tf + 1];
      for (ef[bf - 1] = 2, Lf[bf - 1] = 7, nf[bf - 1] = 8 * ff[bf - 1] + ff[bf], tf = 1; tf < bf; ++tf) If = ef[tf] / Lf[tf - 1], Lf[tf] -= If, nf[tf] -= If * nf[tf - 1];
      for (ef[bf - 1] = nf[bf - 1] / Lf[bf - 1], tf = bf - 2; tf >= 0; --tf) ef[tf] = (nf[tf] - ef[tf + 1]) / Lf[tf];
      for (Lf[bf - 1] = (ff[bf] + ef[bf - 1]) / 2, tf = 0; tf < bf - 1; ++tf) Lf[tf] = 2 * ff[tf + 1] - ef[tf + 1];
      return [ef, Lf]
    }

    function Of(ff, tf) {
      this._context = ff, this._t = tf
    }
    sf.prototype = {
      areaStart: ef,
      areaEnd: ef,
      lineStart: function() {
        this._point = 0
      },
      lineEnd: function() {
        this._point && this._context.closePath()
      },
      point: function(ff, tf) {
        ff = +ff, tf = +tf, this._point ? this._context.lineTo(ff, tf) : (this._point = 1, this._context.moveTo(ff, tf))
      }
    }, Df.prototype = {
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
      point: function(ff, tf) {
        switch (ff = +ff, tf = +tf, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(ff, tf) : this._context.moveTo(ff, tf);
            break;
          case 1:
            this._point = 2;
          default:
            this._context.lineTo(ff, tf)
        }
      }
    }, wf.prototype = {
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
            Cf(this, this._t0, of(this, this._t0))
        }(this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line
      },
      point: function(ff, tf) {
        var If = NaN;
        if (tf = +tf, (ff = +ff) !== this._x1 || tf !== this._y1) {
          switch (this._point) {
            case 0:
              this._point = 1, this._line ? this._context.lineTo(ff, tf) : this._context.moveTo(ff, tf);
              break;
            case 1:
              this._point = 2;
              break;
            case 2:
              this._point = 3, Cf(this, of(this, If = Xf(this, ff, tf)), If);
              break;
            default:
              Cf(this, this._t0, If = Xf(this, ff, tf))
          }
          this._x0 = this._x1, this._x1 = ff, this._y0 = this._y1, this._y1 = tf, this._t0 = If
        }
      }
    }, (Uf.prototype = Object.create(wf.prototype)).point = function(ff, tf) {
      wf.prototype.point.call(this, tf, ff)
    }, Jf.prototype = {
      moveTo: function(ff, tf) {
        this._context.moveTo(tf, ff)
      },
      closePath: function() {
        this._context.closePath()
      },
      lineTo: function(ff, tf) {
        this._context.lineTo(tf, ff)
      },
      bezierCurveTo: function(ff, tf, If, bf, ef, Lf) {
        this._context.bezierCurveTo(tf, ff, bf, If, Lf, ef)
      }
    }, rf.prototype = {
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
        var ff = this._x,
          tf = this._y,
          If = ff.length;
        if (If)
          if (this._line ? this._context.lineTo(ff[0], tf[0]) : this._context.moveTo(ff[0], tf[0]), 2 === If) this._context.lineTo(ff[1], tf[1]);
          else
            for (var bf = Tf(ff), ef = Tf(tf), Lf = 0, nf = 1; nf < If; ++Lf, ++nf) this._context.bezierCurveTo(bf[0][Lf], ef[0][Lf], bf[1][Lf], ef[1][Lf], ff[nf], tf[nf]);
        (this._line || 0 !== this._line && 1 === If) && this._context.closePath(), this._line = 1 - this._line, this._x = this._y = null
      },
      point: function(ff, tf) {
        this._x.push(+ff), this._y.push(+tf)
      }
    }, Of.prototype = {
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
      point: function(ff, tf) {
        switch (ff = +ff, tf = +tf, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(ff, tf) : this._context.moveTo(ff, tf);
            break;
          case 1:
            this._point = 2;
          default:
            if (this._t <= 0) this._context.lineTo(this._x, tf), this._context.lineTo(ff, tf);
            else {
              var If = this._x * (1 - this._t) + ff * this._t;
              this._context.lineTo(If, this._y), this._context.lineTo(If, tf)
            }
        }
        this._x = ff, this._y = tf
      }
    };
    var kf = If(8360),
      Kf = If(8236),
      lf = If(8244);

    function Bf(ff) {
      return ff[0]
    }

    function Qf(ff) {
      return ff[1]
    }

    function Yf(ff, tf) {
      var If = (0, Kf.d)(!0),
        bf = null,
        ef = zf,
        Lf = null,
        nf = (0, lf.d)(Ef);

      function Ef(Ef) {
        var af, df, sf, Df = (Ef = (0, kf.e)(Ef)).length,
          zf = !1;
        for (null == bf && (Lf = ef(sf = nf())), af = 0; af <= Df; ++af) !(af < Df && If(df = Ef[af], af, Ef)) === zf && ((zf = !zf) ? Lf.lineStart() : Lf.lineEnd()), zf && Lf.point(+ff(df, af, Ef), +tf(df, af, Ef));
        if (sf) return Lf = null, sf + "" || null
      }
      return ff = "function" === typeof ff ? ff : void 0 === ff ? Bf : (0, Kf.d)(ff), tf = "function" === typeof tf ? tf : void 0 === tf ? Qf : (0, Kf.d)(tf), Ef.x = function(tf) {
        return arguments.length ? (ff = "function" === typeof tf ? tf : (0, Kf.d)(+tf), Ef) : ff
      }, Ef.y = function(ff) {
        return arguments.length ? (tf = "function" === typeof ff ? ff : (0, Kf.d)(+ff), Ef) : tf
      }, Ef.defined = function(ff) {
        return arguments.length ? (If = "function" === typeof ff ? ff : (0, Kf.d)(!!ff), Ef) : If
      }, Ef.curve = function(ff) {
        return arguments.length ? (ef = ff, null != bf && (Lf = ef(bf)), Ef) : ef
      }, Ef.context = function(ff) {
        return arguments.length ? (null == ff ? bf = Lf = null : Lf = ef(bf = ff), Ef) : bf
      }, Ef
    }

    function Af(ff, tf, If) {
      var bf = null,
        ef = (0, Kf.d)(!0),
        Lf = null,
        nf = zf,
        Ef = null,
        af = (0, lf.d)(df);

      function df(df) {
        var sf, Df, zf, uf, Xf, of = (df = (0, kf.e)(df)).length,
          Cf = !1,
          wf = new Array(of),
          Uf = new Array(of);
        for (null == Lf && (Ef = nf(Xf = af())), sf = 0; sf <= of; ++sf) {
          if (!(sf < of && ef(uf = df[sf], sf, df)) === Cf)
            if (Cf = !Cf) Df = sf, Ef.areaStart(), Ef.lineStart();
            else {
              for (Ef.lineEnd(), Ef.lineStart(), zf = sf - 1; zf >= Df; --zf) Ef.point(wf[zf], Uf[zf]);
              Ef.lineEnd(), Ef.areaEnd()
            } Cf && (wf[sf] = +ff(uf, sf, df), Uf[sf] = +tf(uf, sf, df), Ef.point(bf ? +bf(uf, sf, df) : wf[sf], If ? +If(uf, sf, df) : Uf[sf]))
        }
        if (Xf) return Ef = null, Xf + "" || null
      }

      function sf() {
        return Yf().defined(ef).curve(nf).context(Lf)
      }
      return ff = "function" === typeof ff ? ff : void 0 === ff ? Bf : (0, Kf.d)(+ff), tf = "function" === typeof tf ? tf : void 0 === tf ? (0, Kf.d)(0) : (0, Kf.d)(+tf), If = "function" === typeof If ? If : void 0 === If ? Qf : (0, Kf.d)(+If), df.x = function(tf) {
        return arguments.length ? (ff = "function" === typeof tf ? tf : (0, Kf.d)(+tf), bf = null, df) : ff
      }, df.x0 = function(tf) {
        return arguments.length ? (ff = "function" === typeof tf ? tf : (0, Kf.d)(+tf), df) : ff
      }, df.x1 = function(ff) {
        return arguments.length ? (bf = null == ff ? null : "function" === typeof ff ? ff : (0, Kf.d)(+ff), df) : bf
      }, df.y = function(ff) {
        return arguments.length ? (tf = "function" === typeof ff ? ff : (0, Kf.d)(+ff), If = null, df) : tf
      }, df.y0 = function(ff) {
        return arguments.length ? (tf = "function" === typeof ff ? ff : (0, Kf.d)(+ff), df) : tf
      }, df.y1 = function(ff) {
        return arguments.length ? (If = null == ff ? null : "function" === typeof ff ? ff : (0, Kf.d)(+ff), df) : If
      }, df.lineX0 = df.lineY0 = function() {
        return sf().x(ff).y(tf)
      }, df.lineY1 = function() {
        return sf().x(ff).y(If)
      }, df.lineX1 = function() {
        return sf().x(bf).y(tf)
      }, df.defined = function(ff) {
        return arguments.length ? (ef = "function" === typeof ff ? ff : (0, Kf.d)(!!ff), df) : ef
      }, df.curve = function(ff) {
        return arguments.length ? (nf = ff, null != Lf && (Ef = nf(Lf)), df) : nf
      }, df.context = function(ff) {
        return arguments.length ? (null == ff ? Lf = Ef = null : Ef = nf(Lf = ff), df) : Lf
      }, df
    }
    var Sf = If(8199),
      Vf = If.n(Sf),
      jf = If(7419),
      Rf = If.n(jf),
      Pf = If(7222),
      yf = If(7603),
      mf = If(7579),
      hf = If(7313);

    function vf(ff) {
      return vf = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ff) {
        return typeof ff
      } : function(ff) {
        return ff && "function" == typeof Symbol && ff.constructor === Symbol && ff !== Symbol.prototype ? "symbol" : typeof ff
      }, vf(ff)
    }

    function Nf() {
      return Nf = Object.assign ? Object.assign.bind() : function(ff) {
        for (var tf = 1; tf < arguments.length; tf++) {
          var If = arguments[tf];
          for (var bf in If) Object.prototype.hasOwnProperty.call(If, bf) && (ff[bf] = If[bf])
        }
        return ff
      }, Nf.apply(this, arguments)
    }

    function Gf(ff, tf) {
      var If = Object.keys(ff);
      if (Object.getOwnPropertySymbols) {
        var bf = Object.getOwnPropertySymbols(ff);
        tf && (bf = bf.filter((function(tf) {
          return Object.getOwnPropertyDescriptor(ff, tf).enumerable
        }))), If.push.apply(If, bf)
      }
      return If
    }

    function Zf(ff) {
      for (var tf = 1; tf < arguments.length; tf++) {
        var If = null != arguments[tf] ? arguments[tf] : {};
        tf % 2 ? Gf(Object(If), !0).forEach((function(tf) {
          xf(ff, tf, If[tf])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ff, Object.getOwnPropertyDescriptors(If)) : Gf(Object(If)).forEach((function(tf) {
          Object.defineProperty(ff, tf, Object.getOwnPropertyDescriptor(If, tf))
        }))
      }
      return ff
    }

    function xf(ff, tf, If) {
      return (tf = function(ff) {
        var tf = function(ff, tf) {
          if ("object" != vf(ff) || !ff) return ff;
          var If = ff[Symbol.toPrimitive];
          if (void 0 !== If) {
            var bf = If.call(ff, tf || "default");
            if ("object" != vf(bf)) return bf;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === tf ? String : Number)(ff)
        }(ff, "string");
        return "symbol" == vf(tf) ? tf : tf + ""
      }(tf)) in ff ? Object.defineProperty(ff, tf, {
        value: If,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ff[tf] = If, ff
    }
    var Mf = {
        curveBasisClosed: function(ff) {
          return new Ef(ff)
        },
        curveBasisOpen: function(ff) {
          return new af(ff)
        },
        curveBasis: function(ff) {
          return new nf(ff)
        },
        curveBumpX: function(ff) {
          return new df(ff, !0)
        },
        curveBumpY: function(ff) {
          return new df(ff, !1)
        },
        curveLinearClosed: function(ff) {
          return new sf(ff)
        },
        curveLinear: zf,
        curveMonotoneX: function(ff) {
          return new wf(ff)
        },
        curveMonotoneY: function(ff) {
          return new Uf(ff)
        },
        curveNatural: function(ff) {
          return new rf(ff)
        },
        curveStep: function(ff) {
          return new Of(ff, .5)
        },
        curveStepAfter: function(ff) {
          return new Of(ff, 1)
        },
        curveStepBefore: function(ff) {
          return new Of(ff, 0)
        }
      },
      Wf = function(ff) {
        return ff.x === +ff.x && ff.y === +ff.y
      },
      qf = function(ff) {
        return ff.x
      },
      gf = function(ff) {
        return ff.y
      },
      pf = function(ff) {
        var tf, If = ff.type,
          bf = void 0 === If ? "linear" : If,
          ef = ff.points,
          Lf = void 0 === ef ? [] : ef,
          nf = ff.baseLine,
          Ef = ff.layout,
          af = ff.connectNulls,
          df = void 0 !== af && af,
          sf = function(ff, tf) {
            if (Rf()(ff)) return ff;
            var If = "curve".concat(Vf()(ff));
            return "curveMonotone" !== If && "curveBump" !== If || !tf ? Mf[If] || zf : Mf["".concat(If).concat("vertical" === tf ? "Y" : "X")]
          }(bf, Ef),
          Df = df ? Lf.filter((function(ff) {
            return Wf(ff)
          })) : Lf;
        if (Array.isArray(nf)) {
          var uf = df ? nf.filter((function(ff) {
              return Wf(ff)
            })) : nf,
            Xf = Df.map((function(ff, tf) {
              return Zf(Zf({}, ff), {}, {
                base: uf[tf]
              })
            }));
          return (tf = "vertical" === Ef ? Af().y(gf).x1(qf).x0((function(ff) {
            return ff.base.x
          })) : Af().x(qf).y1(gf).y0((function(ff) {
            return ff.base.y
          }))).defined(Wf).curve(sf), tf(Xf)
        }
        return (tf = "vertical" === Ef && (0, hf.B)(nf) ? Af().y(gf).x1(qf).x0(nf) : (0, hf.B)(nf) ? Af().x(qf).y1(gf).y0(nf) : Yf().x(qf).y(gf)).defined(Wf).curve(sf), tf(Df)
      },
      Ff = function(ff) {
        var tf = ff.className,
          If = ff.points,
          ef = ff.path,
          Lf = ff.pathRef;
        if ((!If || !If.length) && !ef) return null;
        var nf = If && If.length ? pf(ff) : ef;
        return bf.createElement("path", Nf({}, (0, mf.e)(ff, !1), (0, yf.n)(ff), {
          className: (0, Pf.b)("recharts-curve", tf),
          d: nf,
          ref: Lf
        }))
      }
  },
  8252: (ff, tf, If) => {
    If.d(tf, {
      c: () => af
    });
    var bf = If(77),
      ef = If(7222),
      Lf = If(7603),
      nf = If(7579);

    function Ef() {
      return Ef = Object.assign ? Object.assign.bind() : function(ff) {
        for (var tf = 1; tf < arguments.length; tf++) {
          var If = arguments[tf];
          for (var bf in If) Object.prototype.hasOwnProperty.call(If, bf) && (ff[bf] = If[bf])
        }
        return ff
      }, Ef.apply(this, arguments)
    }
    var af = function(ff) {
      var tf = ff.cx,
        If = ff.cy,
        af = ff.r,
        df = ff.className,
        sf = (0, ef.b)("recharts-dot", df);
      return tf === +tf && If === +If && af === +af ? bf.createElement("circle", Ef({}, (0, nf.e)(ff, !1), (0, Lf.n)(ff), {
        className: sf,
        cx: tf,
        cy: If,
        r: af
      })) : null
    }
  },
  8261: (ff, tf, If) => {
    If.d(tf, {
      d: () => wf,
      f: () => of
    });
    var bf = If(77),
      ef = If(7222),
      Lf = If(8264),
      nf = If(7579);

    function Ef(ff) {
      return Ef = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ff) {
        return typeof ff
      } : function(ff) {
        return ff && "function" == typeof Symbol && ff.constructor === Symbol && ff !== Symbol.prototype ? "symbol" : typeof ff
      }, Ef(ff)
    }

    function af() {
      return af = Object.assign ? Object.assign.bind() : function(ff) {
        for (var tf = 1; tf < arguments.length; tf++) {
          var If = arguments[tf];
          for (var bf in If) Object.prototype.hasOwnProperty.call(If, bf) && (ff[bf] = If[bf])
        }
        return ff
      }, af.apply(this, arguments)
    }

    function df(ff, tf) {
      return function(ff) {
        if (Array.isArray(ff)) return ff
      }(ff) || function(ff, tf) {
        var If = null == ff ? null : "undefined" != typeof Symbol && ff[Symbol.iterator] || ff["@@iterator"];
        if (null != If) {
          var bf, ef, Lf, nf, Ef = [],
            af = !0,
            df = !1;
          try {
            if (Lf = (If = If.call(ff)).next, 0 === tf) {
              if (Object(If) !== If) return;
              af = !1
            } else
              for (; !(af = (bf = Lf.call(If)).done) && (Ef.push(bf.value), Ef.length !== tf); af = !0);
          } catch (ff) {
            df = !0, ef = ff
          } finally {
            try {
              if (!af && null != If.return && (nf = If.return(), Object(nf) !== nf)) return
            } finally {
              if (df) throw ef
            }
          }
          return Ef
        }
      }(ff, tf) || function(ff, tf) {
        if (!ff) return;
        if ("string" === typeof ff) return sf(ff, tf);
        var If = Object.prototype.toString.call(ff).slice(8, -1);
        "Object" === If && ff.constructor && (If = ff.constructor.name);
        if ("Map" === If || "Set" === If) return Array.from(ff);
        if ("Arguments" === If || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(If)) return sf(ff, tf)
      }(ff, tf) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function sf(ff, tf) {
      (null == tf || tf > ff.length) && (tf = ff.length);
      for (var If = 0, bf = new Array(tf); If < tf; If++) bf[If] = ff[If];
      return bf
    }

    function Df(ff, tf) {
      var If = Object.keys(ff);
      if (Object.getOwnPropertySymbols) {
        var bf = Object.getOwnPropertySymbols(ff);
        tf && (bf = bf.filter((function(tf) {
          return Object.getOwnPropertyDescriptor(ff, tf).enumerable
        }))), If.push.apply(If, bf)
      }
      return If
    }

    function zf(ff) {
      for (var tf = 1; tf < arguments.length; tf++) {
        var If = null != arguments[tf] ? arguments[tf] : {};
        tf % 2 ? Df(Object(If), !0).forEach((function(tf) {
          uf(ff, tf, If[tf])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ff, Object.getOwnPropertyDescriptors(If)) : Df(Object(If)).forEach((function(tf) {
          Object.defineProperty(ff, tf, Object.getOwnPropertyDescriptor(If, tf))
        }))
      }
      return ff
    }

    function uf(ff, tf, If) {
      return (tf = function(ff) {
        var tf = function(ff, tf) {
          if ("object" != Ef(ff) || !ff) return ff;
          var If = ff[Symbol.toPrimitive];
          if (void 0 !== If) {
            var bf = If.call(ff, tf || "default");
            if ("object" != Ef(bf)) return bf;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === tf ? String : Number)(ff)
        }(ff, "string");
        return "symbol" == Ef(tf) ? tf : tf + ""
      }(tf)) in ff ? Object.defineProperty(ff, tf, {
        value: If,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ff[tf] = If, ff
    }
    var Xf = function(ff, tf, If, bf, ef) {
        var Lf, nf = Math.min(Math.abs(If) / 2, Math.abs(bf) / 2),
          Ef = bf >= 0 ? 1 : -1,
          af = If >= 0 ? 1 : -1,
          df = bf >= 0 && If >= 0 || bf < 0 && If < 0 ? 1 : 0;
        if (nf > 0 && ef instanceof Array) {
          for (var sf = [0, 0, 0, 0], Df = 0; Df < 4; Df++) sf[Df] = ef[Df] > nf ? nf : ef[Df];
          Lf = "M".concat(ff, ",").concat(tf + Ef * sf[0]), sf[0] > 0 && (Lf += "A ".concat(sf[0], ",").concat(sf[0], ",0,0,").concat(df, ",").concat(ff + af * sf[0], ",").concat(tf)), Lf += "L ".concat(ff + If - af * sf[1], ",").concat(tf), sf[1] > 0 && (Lf += "A ".concat(sf[1], ",").concat(sf[1], ",0,0,").concat(df, ",\n        ").concat(ff + If, ",").concat(tf + Ef * sf[1])), Lf += "L ".concat(ff + If, ",").concat(tf + bf - Ef * sf[2]), sf[2] > 0 && (Lf += "A ".concat(sf[2], ",").concat(sf[2], ",0,0,").concat(df, ",\n        ").concat(ff + If - af * sf[2], ",").concat(tf + bf)), Lf += "L ".concat(ff + af * sf[3], ",").concat(tf + bf), sf[3] > 0 && (Lf += "A ".concat(sf[3], ",").concat(sf[3], ",0,0,").concat(df, ",\n        ").concat(ff, ",").concat(tf + bf - Ef * sf[3])), Lf += "Z"
        } else if (nf > 0 && ef === +ef && ef > 0) {
          var zf = Math.min(nf, ef);
          Lf = "M ".concat(ff, ",").concat(tf + Ef * zf, "\n            A ").concat(zf, ",").concat(zf, ",0,0,").concat(df, ",").concat(ff + af * zf, ",").concat(tf, "\n            L ").concat(ff + If - af * zf, ",").concat(tf, "\n            A ").concat(zf, ",").concat(zf, ",0,0,").concat(df, ",").concat(ff + If, ",").concat(tf + Ef * zf, "\n            L ").concat(ff + If, ",").concat(tf + bf - Ef * zf, "\n            A ").concat(zf, ",").concat(zf, ",0,0,").concat(df, ",").concat(ff + If - af * zf, ",").concat(tf + bf, "\n            L ").concat(ff + af * zf, ",").concat(tf + bf, "\n            A ").concat(zf, ",").concat(zf, ",0,0,").concat(df, ",").concat(ff, ",").concat(tf + bf - Ef * zf, " Z")
        } else Lf = "M ".concat(ff, ",").concat(tf, " h ").concat(If, " v ").concat(bf, " h ").concat(-If, " Z");
        return Lf
      },
      of = function(ff, tf) {
        if (!ff || !tf) return !1;
        var If = ff.x,
          bf = ff.y,
          ef = tf.x,
          Lf = tf.y,
          nf = tf.width,
          Ef = tf.height;
        if (Math.abs(nf) > 0 && Math.abs(Ef) > 0) {
          var af = Math.min(ef, ef + nf),
            df = Math.max(ef, ef + nf),
            sf = Math.min(Lf, Lf + Ef),
            Df = Math.max(Lf, Lf + Ef);
          return If >= af && If <= df && bf >= sf && bf <= Df
        }
        return !1
      },
      Cf = {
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
      wf = function(ff) {
        var tf = zf(zf({}, Cf), ff),
          If = (0, bf.useRef)(),
          Ef = df((0, bf.useState)(-1), 2),
          sf = Ef[0],
          Df = Ef[1];
        (0, bf.useEffect)((function() {
          if (If.current && If.current.getTotalLength) try {
            var ff = If.current.getTotalLength();
            ff && Df(ff)
          } catch (tf) {}
        }), []);
        var uf = tf.x,
          of = tf.y,
          wf = tf.width,
          Uf = tf.height,
          Jf = tf.radius,
          rf = tf.className,
          Tf = tf.animationEasing,
          Of = tf.animationDuration,
          kf = tf.animationBegin,
          Kf = tf.isAnimationActive,
          lf = tf.isUpdateAnimationActive;
        if (uf !== +uf || of !== +of || wf !== +wf || Uf !== +Uf || 0 === wf || 0 === Uf) return null;
        var Bf = (0, ef.b)("recharts-rectangle", rf);
        return lf ? bf.createElement(Lf.d, {
          canBegin: sf > 0,
          from: {
            width: wf,
            height: Uf,
            x: uf,
            y: of
          },
          to: {
            width: wf,
            height: Uf,
            x: uf,
            y: of
          },
          duration: Of,
          animationEasing: Tf,
          isActive: lf
        }, (function(ff) {
          var ef = ff.width,
            Ef = ff.height,
            df = ff.x,
            Df = ff.y;
          return bf.createElement(Lf.d, {
            canBegin: sf > 0,
            from: "0px ".concat(-1 === sf ? 1 : sf, "px"),
            to: "".concat(sf, "px 0px"),
            attributeName: "strokeDasharray",
            xs: kf,
            duration: Of,
            isActive: Kf,
            easing: Tf
          }, bf.createElement("path", af({}, (0, nf.e)(tf, !0), {
            className: Bf,
            d: Xf(df, Df, ef, Ef, Jf),
            ref: If
          })))
        })) : bf.createElement("path", af({}, (0, nf.e)(tf, !0), {
          className: Bf,
          d: Xf(uf, of, wf, Uf, Jf)
        }))
      }
  },
  8444: (ff, tf, If) => {
    If.d(tf, {
      c: () => Cf
    });
    var bf = If(77),
      ef = If(7222),
      Lf = If(7579),
      nf = If(8368),
      Ef = If(7313);

    function af(ff) {
      return af = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ff) {
        return typeof ff
      } : function(ff) {
        return ff && "function" == typeof Symbol && ff.constructor === Symbol && ff !== Symbol.prototype ? "symbol" : typeof ff
      }, af(ff)
    }

    function df() {
      return df = Object.assign ? Object.assign.bind() : function(ff) {
        for (var tf = 1; tf < arguments.length; tf++) {
          var If = arguments[tf];
          for (var bf in If) Object.prototype.hasOwnProperty.call(If, bf) && (ff[bf] = If[bf])
        }
        return ff
      }, df.apply(this, arguments)
    }

    function sf(ff, tf) {
      var If = Object.keys(ff);
      if (Object.getOwnPropertySymbols) {
        var bf = Object.getOwnPropertySymbols(ff);
        tf && (bf = bf.filter((function(tf) {
          return Object.getOwnPropertyDescriptor(ff, tf).enumerable
        }))), If.push.apply(If, bf)
      }
      return If
    }

    function Df(ff) {
      for (var tf = 1; tf < arguments.length; tf++) {
        var If = null != arguments[tf] ? arguments[tf] : {};
        tf % 2 ? sf(Object(If), !0).forEach((function(tf) {
          zf(ff, tf, If[tf])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ff, Object.getOwnPropertyDescriptors(If)) : sf(Object(If)).forEach((function(tf) {
          Object.defineProperty(ff, tf, Object.getOwnPropertyDescriptor(If, tf))
        }))
      }
      return ff
    }

    function zf(ff, tf, If) {
      return (tf = function(ff) {
        var tf = function(ff, tf) {
          if ("object" != af(ff) || !ff) return ff;
          var If = ff[Symbol.toPrimitive];
          if (void 0 !== If) {
            var bf = If.call(ff, tf || "default");
            if ("object" != af(bf)) return bf;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === tf ? String : Number)(ff)
        }(ff, "string");
        return "symbol" == af(tf) ? tf : tf + ""
      }(tf)) in ff ? Object.defineProperty(ff, tf, {
        value: If,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ff[tf] = If, ff
    }
    var uf = function(ff) {
        var tf = ff.cx,
          If = ff.cy,
          bf = ff.radius,
          ef = ff.angle,
          Lf = ff.sign,
          Ef = ff.isExternal,
          af = ff.cornerRadius,
          df = ff.cornerIsExternal,
          sf = af * (Ef ? 1 : -1) + bf,
          Df = Math.asin(af / sf) / nf.e,
          zf = df ? ef : ef + Lf * Df,
          uf = df ? ef - Lf * Df : ef;
        return {
          center: (0, nf.m)(tf, If, sf, zf),
          circleTangency: (0, nf.m)(tf, If, bf, zf),
          lineTangency: (0, nf.m)(tf, If, sf * Math.cos(Df * nf.e), uf),
          Qs: Df
        }
      },
      Xf = function(ff) {
        var tf = ff.cx,
          If = ff.cy,
          bf = ff.innerRadius,
          ef = ff.outerRadius,
          Lf = ff.startAngle,
          af = function(ff, tf) {
            return (0, Ef.D)(tf - ff) * Math.min(Math.abs(tf - ff), 359.999)
          }(Lf, ff.endAngle),
          df = Lf + af,
          sf = (0, nf.m)(tf, If, ef, Lf),
          Df = (0, nf.m)(tf, If, ef, df),
          zf = "M ".concat(sf.x, ",").concat(sf.y, "\n    A ").concat(ef, ",").concat(ef, ",0,\n    ").concat(+(Math.abs(af) > 180), ",").concat(+(Lf > df), ",\n    ").concat(Df.x, ",").concat(Df.y, "\n  ");
        if (bf > 0) {
          var uf = (0, nf.m)(tf, If, bf, Lf),
            Xf = (0, nf.m)(tf, If, bf, df);
          zf += "L ".concat(Xf.x, ",").concat(Xf.y, "\n            A ").concat(bf, ",").concat(bf, ",0,\n            ").concat(+(Math.abs(af) > 180), ",").concat(+(Lf <= df), ",\n            ").concat(uf.x, ",").concat(uf.y, " Z")
        } else zf += "L ".concat(tf, ",").concat(If, " Z");
        return zf
      },
      of = {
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
      Cf = function(ff) {
        var tf = Df(Df({}, of), ff),
          If = tf.cx,
          nf = tf.cy,
          af = tf.innerRadius,
          sf = tf.outerRadius,
          zf = tf.cornerRadius,
          Cf = tf.forceCornerRadius,
          wf = tf.cornerIsExternal,
          Uf = tf.startAngle,
          Jf = tf.endAngle,
          rf = tf.className;
        if (sf < af || Uf === Jf) return null;
        var Tf, Of = (0, ef.b)("recharts-sector", rf),
          kf = sf - af,
          Kf = (0, Ef.p)(zf, kf, 0, !0);
        return Tf = Kf > 0 && Math.abs(Uf - Jf) < 360 ? function(ff) {
          var tf = ff.cx,
            If = ff.cy,
            bf = ff.innerRadius,
            ef = ff.outerRadius,
            Lf = ff.cornerRadius,
            nf = ff.forceCornerRadius,
            af = ff.cornerIsExternal,
            df = ff.startAngle,
            sf = ff.endAngle,
            Df = (0, Ef.D)(sf - df),
            zf = uf({
              cx: tf,
              cy: If,
              radius: ef,
              angle: df,
              sign: Df,
              cornerRadius: Lf,
              cornerIsExternal: af
            }),
            of = zf.circleTangency,
            Cf = zf.lineTangency,
            wf = zf.Qs,
            Uf = uf({
              cx: tf,
              cy: If,
              radius: ef,
              angle: sf,
              sign: -Df,
              cornerRadius: Lf,
              cornerIsExternal: af
            }),
            Jf = Uf.circleTangency,
            rf = Uf.lineTangency,
            Tf = Uf.Qs,
            Of = af ? Math.abs(df - sf) : Math.abs(df - sf) - wf - Tf;
          if (Of < 0) return nf ? "M ".concat(Cf.x, ",").concat(Cf.y, "\n        a").concat(Lf, ",").concat(Lf, ",0,0,1,").concat(2 * Lf, ",0\n        a").concat(Lf, ",").concat(Lf, ",0,0,1,").concat(2 * -Lf, ",0\n      ") : Xf({
            cx: tf,
            cy: If,
            innerRadius: bf,
            outerRadius: ef,
            startAngle: df,
            endAngle: sf
          });
          var kf = "M ".concat(Cf.x, ",").concat(Cf.y, "\n    A").concat(Lf, ",").concat(Lf, ",0,0,").concat(+(Df < 0), ",").concat(of.x, ",").concat(of.y, "\n    A").concat(ef, ",").concat(ef, ",0,").concat(+(Of > 180), ",").concat(+(Df < 0), ",").concat(Jf.x, ",").concat(Jf.y, "\n    A").concat(Lf, ",").concat(Lf, ",0,0,").concat(+(Df < 0), ",").concat(rf.x, ",").concat(rf.y, "\n  ");
          if (bf > 0) {
            var Kf = uf({
                cx: tf,
                cy: If,
                radius: bf,
                angle: df,
                sign: Df,
                isExternal: !0,
                cornerRadius: Lf,
                cornerIsExternal: af
              }),
              lf = Kf.circleTangency,
              Bf = Kf.lineTangency,
              Qf = Kf.Qs,
              Yf = uf({
                cx: tf,
                cy: If,
                radius: bf,
                angle: sf,
                sign: -Df,
                isExternal: !0,
                cornerRadius: Lf,
                cornerIsExternal: af
              }),
              Af = Yf.circleTangency,
              Sf = Yf.lineTangency,
              Vf = Yf.Qs,
              jf = af ? Math.abs(df - sf) : Math.abs(df - sf) - Qf - Vf;
            if (jf < 0 && 0 === Lf) return "".concat(kf, "L").concat(tf, ",").concat(If, "Z");
            kf += "L".concat(Sf.x, ",").concat(Sf.y, "\n      A").concat(Lf, ",").concat(Lf, ",0,0,").concat(+(Df < 0), ",").concat(Af.x, ",").concat(Af.y, "\n      A").concat(bf, ",").concat(bf, ",0,").concat(+(jf > 180), ",").concat(+(Df > 0), ",").concat(lf.x, ",").concat(lf.y, "\n      A").concat(Lf, ",").concat(Lf, ",0,0,").concat(+(Df < 0), ",").concat(Bf.x, ",").concat(Bf.y, "Z")
          } else kf += "L".concat(tf, ",").concat(If, "Z");
          return kf
        }({
          cx: If,
          cy: nf,
          innerRadius: af,
          outerRadius: sf,
          cornerRadius: Math.min(Kf, kf / 2),
          forceCornerRadius: Cf,
          cornerIsExternal: wf,
          startAngle: Uf,
          endAngle: Jf
        }) : Xf({
          cx: If,
          cy: nf,
          innerRadius: af,
          outerRadius: sf,
          startAngle: Uf,
          endAngle: Jf
        }), bf.createElement("path", df({}, (0, Lf.e)(tf, !0), {
          className: Of,
          d: Tf,
          role: "img"
        }))
      }
  },
  8194: (ff, tf, If) => {
    If.d(tf, {
      e: () => Zf
    });
    var bf = If(77),
      ef = If(8199),
      Lf = If.n(ef);
    Math.abs, Math.atan2;
    const nf = Math.cos,
      Ef = (Math.max, Math.min, Math.sin),
      af = Math.sqrt,
      df = Math.PI,
      sf = 2 * df;
    const Df = {
        draw(ff, tf) {
          const If = af(tf / df);
          ff.moveTo(If, 0), ff.arc(0, 0, If, 0, sf)
        }
      },
      zf = {
        draw(ff, tf) {
          const If = af(tf / 5) / 2;
          ff.moveTo(-3 * If, -If), ff.lineTo(-If, -If), ff.lineTo(-If, -3 * If), ff.lineTo(If, -3 * If), ff.lineTo(If, -If), ff.lineTo(3 * If, -If), ff.lineTo(3 * If, If), ff.lineTo(If, If), ff.lineTo(If, 3 * If), ff.lineTo(-If, 3 * If), ff.lineTo(-If, If), ff.lineTo(-3 * If, If), ff.closePath()
        }
      },
      uf = af(1 / 3),
      Xf = 2 * uf,
      of = {
        draw(ff, tf) {
          const If = af(tf / Xf),
            bf = If * uf;
          ff.moveTo(0, -If), ff.lineTo(bf, 0), ff.lineTo(0, If), ff.lineTo(-bf, 0), ff.closePath()
        }
      },
      Cf = {
        draw(ff, tf) {
          const If = af(tf),
            bf = -If / 2;
          ff.rect(bf, bf, If, If)
        }
      },
      wf = Ef(df / 10) / Ef(7 * df / 10),
      Uf = Ef(sf / 10) * wf,
      Jf = -nf(sf / 10) * wf,
      rf = {
        draw(ff, tf) {
          const If = af(.8908130915292852 * tf),
            bf = Uf * If,
            ef = Jf * If;
          ff.moveTo(0, -If), ff.lineTo(bf, ef);
          for (let Lf = 1; Lf < 5; ++Lf) {
            const tf = sf * Lf / 5,
              af = nf(tf),
              df = Ef(tf);
            ff.lineTo(df * If, -af * If), ff.lineTo(af * bf - df * ef, df * bf + af * ef)
          }
          ff.closePath()
        }
      },
      Tf = af(3),
      Of = {
        draw(ff, tf) {
          const If = -af(tf / (3 * Tf));
          ff.moveTo(0, 2 * If), ff.lineTo(-Tf * If, -If), ff.lineTo(Tf * If, -If), ff.closePath()
        }
      },
      kf = -.5,
      Kf = af(3) / 2,
      lf = 1 / af(12),
      Bf = 3 * (lf / 2 + 1),
      Qf = {
        draw(ff, tf) {
          const If = af(tf / Bf),
            bf = If / 2,
            ef = If * lf,
            Lf = bf,
            nf = If * lf + If,
            Ef = -Lf,
            df = nf;
          ff.moveTo(bf, ef), ff.lineTo(Lf, nf), ff.lineTo(Ef, df), ff.lineTo(kf * bf - Kf * ef, Kf * bf + kf * ef), ff.lineTo(kf * Lf - Kf * nf, Kf * Lf + kf * nf), ff.lineTo(kf * Ef - Kf * df, Kf * Ef + kf * df), ff.lineTo(kf * bf + Kf * ef, kf * ef - Kf * bf), ff.lineTo(kf * Lf + Kf * nf, kf * nf - Kf * Lf), ff.lineTo(kf * Ef + Kf * df, kf * df - Kf * Ef), ff.closePath()
        }
      };
    var Yf = If(8236),
      Af = If(8244);
    af(3), af(3);
    var Sf = If(7222),
      Vf = If(7579);

    function jf(ff) {
      return jf = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ff) {
        return typeof ff
      } : function(ff) {
        return ff && "function" == typeof Symbol && ff.constructor === Symbol && ff !== Symbol.prototype ? "symbol" : typeof ff
      }, jf(ff)
    }
    var Rf = ["type", "size", "sizeType"];

    function Pf() {
      return Pf = Object.assign ? Object.assign.bind() : function(ff) {
        for (var tf = 1; tf < arguments.length; tf++) {
          var If = arguments[tf];
          for (var bf in If) Object.prototype.hasOwnProperty.call(If, bf) && (ff[bf] = If[bf])
        }
        return ff
      }, Pf.apply(this, arguments)
    }

    function yf(ff, tf) {
      var If = Object.keys(ff);
      if (Object.getOwnPropertySymbols) {
        var bf = Object.getOwnPropertySymbols(ff);
        tf && (bf = bf.filter((function(tf) {
          return Object.getOwnPropertyDescriptor(ff, tf).enumerable
        }))), If.push.apply(If, bf)
      }
      return If
    }

    function mf(ff) {
      for (var tf = 1; tf < arguments.length; tf++) {
        var If = null != arguments[tf] ? arguments[tf] : {};
        tf % 2 ? yf(Object(If), !0).forEach((function(tf) {
          hf(ff, tf, If[tf])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ff, Object.getOwnPropertyDescriptors(If)) : yf(Object(If)).forEach((function(tf) {
          Object.defineProperty(ff, tf, Object.getOwnPropertyDescriptor(If, tf))
        }))
      }
      return ff
    }

    function hf(ff, tf, If) {
      return (tf = function(ff) {
        var tf = function(ff, tf) {
          if ("object" != jf(ff) || !ff) return ff;
          var If = ff[Symbol.toPrimitive];
          if (void 0 !== If) {
            var bf = If.call(ff, tf || "default");
            if ("object" != jf(bf)) return bf;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === tf ? String : Number)(ff)
        }(ff, "string");
        return "symbol" == jf(tf) ? tf : tf + ""
      }(tf)) in ff ? Object.defineProperty(ff, tf, {
        value: If,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ff[tf] = If, ff
    }

    function vf(ff, tf) {
      if (null == ff) return {};
      var If, bf, ef = function(ff, tf) {
        if (null == ff) return {};
        var If = {};
        for (var bf in ff)
          if (Object.prototype.hasOwnProperty.call(ff, bf)) {
            if (tf.indexOf(bf) >= 0) continue;
            If[bf] = ff[bf]
          } return If
      }(ff, tf);
      if (Object.getOwnPropertySymbols) {
        var Lf = Object.getOwnPropertySymbols(ff);
        for (bf = 0; bf < Lf.length; bf++) If = Lf[bf], tf.indexOf(If) >= 0 || Object.prototype.propertyIsEnumerable.call(ff, If) && (ef[If] = ff[If])
      }
      return ef
    }
    var Nf = {
        symbolCircle: Df,
        symbolCross: zf,
        symbolDiamond: of,
        symbolSquare: Cf,
        symbolStar: rf,
        symbolTriangle: Of,
        symbolWye: Qf
      },
      Gf = Math.PI / 180,
      Zf = function(ff) {
        var tf = ff.type,
          If = void 0 === tf ? "circle" : tf,
          ef = ff.size,
          nf = void 0 === ef ? 64 : ef,
          Ef = ff.sizeType,
          af = void 0 === Ef ? "area" : Ef,
          df = mf(mf({}, vf(ff, Rf)), {}, {
            type: If,
            size: nf,
            sizeType: af
          }),
          sf = df.className,
          zf = df.cx,
          uf = df.cy,
          Xf = (0, Vf.e)(df, !0);
        return zf === +zf && uf === +uf && nf === +nf ? bf.createElement("path", Pf({}, Xf, {
          className: (0, Sf.b)("recharts-symbols", sf),
          transform: "translate(".concat(zf, ", ").concat(uf, ")"),
          d: function() {
            var ff = function(ff) {
                var tf = "symbol".concat(Lf()(ff));
                return Nf[tf] || Df
              }(If),
              tf = function(ff, tf) {
                let If = null,
                  bf = (0, Af.d)(ef);

                function ef() {
                  let ef;
                  if (If || (If = ef = bf()), ff.apply(this, arguments).draw(If, +tf.apply(this, arguments)), ef) return If = null, ef + "" || null
                }
                return ff = "function" === typeof ff ? ff : (0, Yf.d)(ff || Df), tf = "function" === typeof tf ? tf : (0, Yf.d)(void 0 === tf ? 64 : +tf), ef.type = function(tf) {
                  return arguments.length ? (ff = "function" === typeof tf ? tf : (0, Yf.d)(tf), ef) : ff
                }, ef.size = function(ff) {
                  return arguments.length ? (tf = "function" === typeof ff ? ff : (0, Yf.d)(+ff), ef) : tf
                }, ef.context = function(ff) {
                  return arguments.length ? (If = null == ff ? null : ff, ef) : If
                }, ef
              }().type(ff).size(function(ff, tf, If) {
                if ("area" === tf) return ff;
                switch (If) {
                  case "cross":
                    return 5 * ff * ff / 9;
                  case "diamond":
                    return .5 * ff * ff / Math.sqrt(3);
                  case "square":
                    return ff * ff;
                  case "star":
                    var bf = 18 * Gf;
                    return 1.25 * ff * ff * (Math.tan(bf) - Math.tan(2 * bf) * Math.pow(Math.tan(bf), 2));
                  case "triangle":
                    return Math.sqrt(3) * ff * ff / 4;
                  case "wye":
                    return (21 - 10 * Math.sqrt(3)) * ff * ff / 8;
                  default:
                    return Math.PI * ff * ff / 4
                }
              }(nf, af, If));
            return tf()
          }()
        })) : null
      };
    Zf.registerSymbol = function(ff, tf) {
      Nf["symbol".concat(Lf()(ff))] = tf
    }
  },
  8429: (ff, tf, If) => {
    If.d(tf, {
      c: () => hf,
      g: () => Wf,
      h: () => vf,
      i: () => Nf,
      m: () => Gf
    });
    var bf = If(77),
      ef = If(7419),
      Lf = If.n(ef),
      nf = If(8434),
      Ef = If.n(nf),
      af = If(8442),
      df = If.n(af),
      sf = If(8341),
      Df = If.n(sf),
      zf = If(8261),
      uf = If(7222),
      Xf = If(8264),
      of = If(7579);

    function Cf(ff) {
      return Cf = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ff) {
        return typeof ff
      } : function(ff) {
        return ff && "function" == typeof Symbol && ff.constructor === Symbol && ff !== Symbol.prototype ? "symbol" : typeof ff
      }, Cf(ff)
    }

    function wf() {
      return wf = Object.assign ? Object.assign.bind() : function(ff) {
        for (var tf = 1; tf < arguments.length; tf++) {
          var If = arguments[tf];
          for (var bf in If) Object.prototype.hasOwnProperty.call(If, bf) && (ff[bf] = If[bf])
        }
        return ff
      }, wf.apply(this, arguments)
    }

    function Uf(ff, tf) {
      return function(ff) {
        if (Array.isArray(ff)) return ff
      }(ff) || function(ff, tf) {
        var If = null == ff ? null : "undefined" != typeof Symbol && ff[Symbol.iterator] || ff["@@iterator"];
        if (null != If) {
          var bf, ef, Lf, nf, Ef = [],
            af = !0,
            df = !1;
          try {
            if (Lf = (If = If.call(ff)).next, 0 === tf) {
              if (Object(If) !== If) return;
              af = !1
            } else
              for (; !(af = (bf = Lf.call(If)).done) && (Ef.push(bf.value), Ef.length !== tf); af = !0);
          } catch (ff) {
            df = !0, ef = ff
          } finally {
            try {
              if (!af && null != If.return && (nf = If.return(), Object(nf) !== nf)) return
            } finally {
              if (df) throw ef
            }
          }
          return Ef
        }
      }(ff, tf) || function(ff, tf) {
        if (!ff) return;
        if ("string" === typeof ff) return Jf(ff, tf);
        var If = Object.prototype.toString.call(ff).slice(8, -1);
        "Object" === If && ff.constructor && (If = ff.constructor.name);
        if ("Map" === If || "Set" === If) return Array.from(ff);
        if ("Arguments" === If || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(If)) return Jf(ff, tf)
      }(ff, tf) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Jf(ff, tf) {
      (null == tf || tf > ff.length) && (tf = ff.length);
      for (var If = 0, bf = new Array(tf); If < tf; If++) bf[If] = ff[If];
      return bf
    }

    function rf(ff, tf) {
      var If = Object.keys(ff);
      if (Object.getOwnPropertySymbols) {
        var bf = Object.getOwnPropertySymbols(ff);
        tf && (bf = bf.filter((function(tf) {
          return Object.getOwnPropertyDescriptor(ff, tf).enumerable
        }))), If.push.apply(If, bf)
      }
      return If
    }

    function Tf(ff) {
      for (var tf = 1; tf < arguments.length; tf++) {
        var If = null != arguments[tf] ? arguments[tf] : {};
        tf % 2 ? rf(Object(If), !0).forEach((function(tf) {
          Of(ff, tf, If[tf])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ff, Object.getOwnPropertyDescriptors(If)) : rf(Object(If)).forEach((function(tf) {
          Object.defineProperty(ff, tf, Object.getOwnPropertyDescriptor(If, tf))
        }))
      }
      return ff
    }

    function Of(ff, tf, If) {
      return (tf = function(ff) {
        var tf = function(ff, tf) {
          if ("object" != Cf(ff) || !ff) return ff;
          var If = ff[Symbol.toPrimitive];
          if (void 0 !== If) {
            var bf = If.call(ff, tf || "default");
            if ("object" != Cf(bf)) return bf;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === tf ? String : Number)(ff)
        }(ff, "string");
        return "symbol" == Cf(tf) ? tf : tf + ""
      }(tf)) in ff ? Object.defineProperty(ff, tf, {
        value: If,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ff[tf] = If, ff
    }
    var kf = function(ff, tf, If, bf, ef) {
        var Lf, nf = If - bf;
        return Lf = "M ".concat(ff, ",").concat(tf), Lf += "L ".concat(ff + If, ",").concat(tf), Lf += "L ".concat(ff + If - nf / 2, ",").concat(tf + ef), Lf += "L ".concat(ff + If - nf / 2 - bf, ",").concat(tf + ef), Lf += "L ".concat(ff, ",").concat(tf, " Z")
      },
      Kf = {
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
      lf = function(ff) {
        var tf = Tf(Tf({}, Kf), ff),
          If = (0, bf.useRef)(),
          ef = Uf((0, bf.useState)(-1), 2),
          Lf = ef[0],
          nf = ef[1];
        (0, bf.useEffect)((function() {
          if (If.current && If.current.getTotalLength) try {
            var ff = If.current.getTotalLength();
            ff && nf(ff)
          } catch (tf) {}
        }), []);
        var Ef = tf.x,
          af = tf.y,
          df = tf.upperWidth,
          sf = tf.lowerWidth,
          Df = tf.height,
          zf = tf.className,
          Cf = tf.animationEasing,
          Jf = tf.animationDuration,
          rf = tf.animationBegin,
          Of = tf.isUpdateAnimationActive;
        if (Ef !== +Ef || af !== +af || df !== +df || sf !== +sf || Df !== +Df || 0 === df && 0 === sf || 0 === Df) return null;
        var lf = (0, uf.b)("recharts-trapezoid", zf);
        return Of ? bf.createElement(Xf.d, {
          canBegin: Lf > 0,
          from: {
            upperWidth: 0,
            lowerWidth: 0,
            height: Df,
            x: Ef,
            y: af
          },
          to: {
            upperWidth: df,
            lowerWidth: sf,
            height: Df,
            x: Ef,
            y: af
          },
          duration: Jf,
          animationEasing: Cf,
          isActive: Of
        }, (function(ff) {
          var ef = ff.upperWidth,
            nf = ff.lowerWidth,
            Ef = ff.height,
            af = ff.x,
            df = ff.y;
          return bf.createElement(Xf.d, {
            canBegin: Lf > 0,
            from: "0px ".concat(-1 === Lf ? 1 : Lf, "px"),
            to: "".concat(Lf, "px 0px"),
            attributeName: "strokeDasharray",
            xs: rf,
            duration: Jf,
            easing: Cf
          }, bf.createElement("path", wf({}, (0, of.e)(tf, !0), {
            className: lf,
            d: kf(af, df, ef, nf, Ef),
            ref: If
          })))
        })) : bf.createElement("g", null, bf.createElement("path", wf({}, (0, of.e)(tf, !0), {
          className: lf,
          d: kf(Ef, af, df, sf, Df)
        })))
      },
      Bf = If(8444),
      Qf = If(8118),
      Yf = If(8194),
      Af = ["option", "shapeType", "propTransformer", "activeClassName", "isActive"];

    function Sf(ff) {
      return Sf = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ff) {
        return typeof ff
      } : function(ff) {
        return ff && "function" == typeof Symbol && ff.constructor === Symbol && ff !== Symbol.prototype ? "symbol" : typeof ff
      }, Sf(ff)
    }

    function Vf(ff, tf) {
      if (null == ff) return {};
      var If, bf, ef = function(ff, tf) {
        if (null == ff) return {};
        var If = {};
        for (var bf in ff)
          if (Object.prototype.hasOwnProperty.call(ff, bf)) {
            if (tf.indexOf(bf) >= 0) continue;
            If[bf] = ff[bf]
          } return If
      }(ff, tf);
      if (Object.getOwnPropertySymbols) {
        var Lf = Object.getOwnPropertySymbols(ff);
        for (bf = 0; bf < Lf.length; bf++) If = Lf[bf], tf.indexOf(If) >= 0 || Object.prototype.propertyIsEnumerable.call(ff, If) && (ef[If] = ff[If])
      }
      return ef
    }

    function jf(ff, tf) {
      var If = Object.keys(ff);
      if (Object.getOwnPropertySymbols) {
        var bf = Object.getOwnPropertySymbols(ff);
        tf && (bf = bf.filter((function(tf) {
          return Object.getOwnPropertyDescriptor(ff, tf).enumerable
        }))), If.push.apply(If, bf)
      }
      return If
    }

    function Rf(ff) {
      for (var tf = 1; tf < arguments.length; tf++) {
        var If = null != arguments[tf] ? arguments[tf] : {};
        tf % 2 ? jf(Object(If), !0).forEach((function(tf) {
          Pf(ff, tf, If[tf])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ff, Object.getOwnPropertyDescriptors(If)) : jf(Object(If)).forEach((function(tf) {
          Object.defineProperty(ff, tf, Object.getOwnPropertyDescriptor(If, tf))
        }))
      }
      return ff
    }

    function Pf(ff, tf, If) {
      return (tf = function(ff) {
        var tf = function(ff, tf) {
          if ("object" != Sf(ff) || !ff) return ff;
          var If = ff[Symbol.toPrimitive];
          if (void 0 !== If) {
            var bf = If.call(ff, tf || "default");
            if ("object" != Sf(bf)) return bf;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === tf ? String : Number)(ff)
        }(ff, "string");
        return "symbol" == Sf(tf) ? tf : tf + ""
      }(tf)) in ff ? Object.defineProperty(ff, tf, {
        value: If,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ff[tf] = If, ff
    }

    function yf(ff, tf) {
      return Rf(Rf({}, tf), ff)
    }

    function mf(ff) {
      var tf = ff.shapeType,
        If = ff.elementProps;
      switch (tf) {
        case "rectangle":
          return bf.createElement(zf.d, If);
        case "trapezoid":
          return bf.createElement(lf, If);
        case "sector":
          return bf.createElement(Bf.c, If);
        case "symbols":
          if (function(ff) {
              return "symbols" === ff
            }(tf)) return bf.createElement(Yf.e, If);
          break;
        default:
          return null
      }
    }

    function hf(ff) {
      var tf, If = ff.option,
        ef = ff.shapeType,
        nf = ff.propTransformer,
        af = void 0 === nf ? yf : nf,
        sf = ff.activeClassName,
        Df = void 0 === sf ? "recharts-active-shape" : sf,
        zf = ff.isActive,
        uf = Vf(ff, Af);
      if ((0, bf.isValidElement)(If)) tf = (0, bf.cloneElement)(If, Rf(Rf({}, uf), function(ff) {
        return (0, bf.isValidElement)(ff) ? ff.props : ff
      }(If)));
      else if (Lf()(If)) tf = If(uf);
      else if (Ef()(If) && !df()(If)) {
        var Xf = af(If, uf);
        tf = bf.createElement(mf, {
          shapeType: ef,
          elementProps: Xf
        })
      } else {
        var of = uf;
        tf = bf.createElement(mf, {
          shapeType: ef,
          elementProps: of
        })
      }
      return zf ? bf.createElement(Qf.e, {
        className: Df
      }, tf) : tf
    }

    function vf(ff, tf) {
      return null != tf && "trapezoids" in ff.props
    }

    function Nf(ff, tf) {
      return null != tf && "sectors" in ff.props
    }

    function Gf(ff, tf) {
      return null != tf && "points" in ff.props
    }

    function Zf(ff, tf) {
      var If, bf, ef = ff.x === (null === tf || void 0 === tf || null === (If = tf.labelViewBox) || void 0 === If ? void 0 : If.x) || ff.x === tf.x,
        Lf = ff.y === (null === tf || void 0 === tf || null === (bf = tf.labelViewBox) || void 0 === bf ? void 0 : bf.y) || ff.y === tf.y;
      return ef && Lf
    }

    function xf(ff, tf) {
      var If = ff.endAngle === tf.endAngle,
        bf = ff.startAngle === tf.startAngle;
      return If && bf
    }

    function Mf(ff, tf) {
      var If = ff.x === tf.x,
        bf = ff.y === tf.y,
        ef = ff.z === tf.z;
      return If && bf && ef
    }

    function Wf(ff) {
      var tf = ff.activeTooltipItem,
        If = ff.graphicalItem,
        bf = ff.itemData,
        ef = function(ff, tf) {
          var If;
          return vf(ff, tf) ? If = "trapezoids" : Nf(ff, tf) ? If = "sectors" : Gf(ff, tf) && (If = "points"), If
        }(If, tf),
        Lf = function(ff, tf) {
          var If, bf;
          return vf(ff, tf) ? null === (If = tf.tooltipPayload) || void 0 === If || null === (If = If[0]) || void 0 === If || null === (If = If.payload) || void 0 === If ? void 0 : If.payload : Nf(ff, tf) ? null === (bf = tf.tooltipPayload) || void 0 === bf || null === (bf = bf[0]) || void 0 === bf || null === (bf = bf.payload) || void 0 === bf ? void 0 : bf.payload : Gf(ff, tf) ? tf.payload : {}
        }(If, tf),
        nf = bf.filter((function(ff, bf) {
          var nf = Df()(Lf, ff),
            Ef = If.props[ef].filter((function(ff) {
              var bf = function(ff, tf) {
                var If;
                return vf(ff, tf) ? If = Zf : Nf(ff, tf) ? If = xf : Gf(ff, tf) && (If = Mf), If
              }(If, tf);
              return bf(ff, tf)
            })),
            af = If.props[ef].indexOf(Ef[Ef.length - 1]);
          return nf && bf === af
        }));
      return bf.indexOf(nf[nf.length - 1])
    }
  },
  8376: (ff, tf, If) => {
    If.d(tf, {
      d: () => Tf,
      e: () => wf,
      i: () => Of,
      j: () => Jf,
      n: () => Uf
    });
    var bf = If(8379),
      ef = If.n(bf),
      Lf = If(8389),
      nf = If.n(Lf),
      Ef = If(8278),
      af = If(7579),
      df = If(7313),
      sf = If(8406);

    function Df(ff) {
      return Df = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ff) {
        return typeof ff
      } : function(ff) {
        return ff && "function" == typeof Symbol && ff.constructor === Symbol && ff !== Symbol.prototype ? "symbol" : typeof ff
      }, Df(ff)
    }

    function zf(ff, tf) {
      for (var If = 0; If < tf.length; If++) {
        var bf = tf[If];
        bf.enumerable = bf.enumerable || !1, bf.configurable = !0, "value" in bf && (bf.writable = !0), Object.defineProperty(ff, Cf(bf.key), bf)
      }
    }

    function uf(ff, tf) {
      var If = Object.keys(ff);
      if (Object.getOwnPropertySymbols) {
        var bf = Object.getOwnPropertySymbols(ff);
        tf && (bf = bf.filter((function(tf) {
          return Object.getOwnPropertyDescriptor(ff, tf).enumerable
        }))), If.push.apply(If, bf)
      }
      return If
    }

    function Xf(ff) {
      for (var tf = 1; tf < arguments.length; tf++) {
        var If = null != arguments[tf] ? arguments[tf] : {};
        tf % 2 ? uf(Object(If), !0).forEach((function(tf) {
          of(ff, tf, If[tf])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ff, Object.getOwnPropertyDescriptors(If)) : uf(Object(If)).forEach((function(tf) {
          Object.defineProperty(ff, tf, Object.getOwnPropertyDescriptor(If, tf))
        }))
      }
      return ff
    }

    function of(ff, tf, If) {
      return (tf = Cf(tf)) in ff ? Object.defineProperty(ff, tf, {
        value: If,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ff[tf] = If, ff
    }

    function Cf(ff) {
      var tf = function(ff, tf) {
        if ("object" != Df(ff) || !ff) return ff;
        var If = ff[Symbol.toPrimitive];
        if (void 0 !== If) {
          var bf = If.call(ff, tf || "default");
          if ("object" != Df(bf)) return bf;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === tf ? String : Number)(ff)
      }(ff, "string");
      return "symbol" == Df(tf) ? tf : tf + ""
    }
    var wf = function(ff, tf, If, bf, ef) {
        var Lf = ff.width,
          nf = ff.height,
          Df = ff.layout,
          zf = ff.children,
          uf = Object.keys(tf),
          Cf = {
            left: If.left,
            leftMirror: If.left,
            right: Lf - If.right,
            rightMirror: Lf - If.right,
            top: If.top,
            topMirror: If.top,
            bottom: nf - If.bottom,
            bottomMirror: nf - If.bottom
          },
          wf = !!(0, af.j)(zf, sf.b);
        return uf.reduce((function(Lf, nf) {
          var af, sf, zf, uf, Uf, Jf = tf[nf],
            rf = Jf.orientation,
            Tf = Jf.domain,
            Of = Jf.padding,
            kf = void 0 === Of ? {} : Of,
            Kf = Jf.mirror,
            lf = Jf.reversed,
            Bf = "".concat(rf).concat(Kf ? "Mirror" : "");
          if ("number" === Jf.type && ("gap" === Jf.padding || "no-gap" === Jf.padding)) {
            var Qf = Tf[1] - Tf[0],
              Yf = 1 / 0,
              Af = Jf.categoricalDomain.sort(df.c);
            if (Af.forEach((function(ff, tf) {
                tf > 0 && (Yf = Math.min((ff || 0) - (Af[tf - 1] || 0), Yf))
              })), Number.isFinite(Yf)) {
              var Sf = Yf / Qf,
                Vf = "vertical" === Jf.layout ? If.height : If.width;
              if ("gap" === Jf.padding && (af = Sf * Vf / 2), "no-gap" === Jf.padding) {
                var jf = (0, df.p)(ff.barCategoryGap, Sf * Vf),
                  Rf = Sf * Vf / 2;
                af = Rf - jf - (Rf - jf) / Vf * jf
              }
            }
          }
          sf = "xAxis" === bf ? [If.left + (kf.left || 0) + (af || 0), If.left + If.width - (kf.right || 0) - (af || 0)] : "yAxis" === bf ? "horizontal" === Df ? [If.top + If.height - (kf.bottom || 0), If.top + (kf.top || 0)] : [If.top + (kf.top || 0) + (af || 0), If.top + If.height - (kf.bottom || 0) - (af || 0)] : Jf.range, lf && (sf = [sf[1], sf[0]]);
          var Pf = (0, Ef.Bb)(Jf, ef, wf),
            yf = Pf.scale,
            mf = Pf.realScaleType;
          yf.domain(Tf).range(sf), (0, Ef.h)(yf);
          var hf = (0, Ef.jb)(yf, Xf(Xf({}, Jf), {}, {
            realScaleType: mf
          }));
          "xAxis" === bf ? (Uf = "top" === rf && !Kf || "bottom" === rf && Kf, zf = If.left, uf = Cf[Bf] - Uf * Jf.height) : "yAxis" === bf && (Uf = "left" === rf && !Kf || "right" === rf && Kf, zf = Cf[Bf] - Uf * Jf.width, uf = If.top);
          var vf = Xf(Xf(Xf({}, Jf), hf), {}, {
            realScaleType: mf,
            x: zf,
            y: uf,
            scale: yf,
            width: "xAxis" === bf ? If.width : Jf.width,
            height: "yAxis" === bf ? If.height : Jf.height
          });
          return vf.bandSize = (0, Ef.q)(vf, hf), Jf.hide || "xAxis" !== bf ? Jf.hide || (Cf[Bf] += (Uf ? -1 : 1) * vf.width) : Cf[Bf] += (Uf ? -1 : 1) * vf.height, Xf(Xf({}, Lf), {}, of({}, nf, vf))
        }), {})
      },
      Uf = function(ff, tf) {
        var If = ff.x,
          bf = ff.y,
          ef = tf.x,
          Lf = tf.y;
        return {
          x: Math.min(If, ef),
          y: Math.min(bf, Lf),
          width: Math.abs(ef - If),
          height: Math.abs(Lf - bf)
        }
      },
      Jf = function(ff) {
        var tf = ff.x1,
          If = ff.y1,
          bf = ff.x2,
          ef = ff.y2;
        return Uf({
          x: tf,
          y: If
        }, {
          x: bf,
          y: ef
        })
      },
      rf = function() {
        function ff(tf) {
          ! function(ff, tf) {
            if (!(ff instanceof tf)) throw new TypeError("Cannot call a class as a function")
          }(this, ff), this.scale = tf
        }
        return tf = ff, If = [{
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
          value: function(ff) {
            var tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              If = tf.bandAware,
              bf = tf.position;
            if (void 0 !== ff) {
              if (bf) switch (bf) {
                case "start":
                default:
                  return this.scale(ff);
                case "middle":
                  var ef = this.bandwidth ? this.bandwidth() / 2 : 0;
                  return this.scale(ff) + ef;
                case "end":
                  var Lf = this.bandwidth ? this.bandwidth() : 0;
                  return this.scale(ff) + Lf
              }
              if (If) {
                var nf = this.bandwidth ? this.bandwidth() / 2 : 0;
                return this.scale(ff) + nf
              }
              return this.scale(ff)
            }
          }
        }, {
          key: "isInRange",
          value: function(ff) {
            var tf = this.range(),
              If = tf[0],
              bf = tf[tf.length - 1];
            return If <= bf ? ff >= If && ff <= bf : ff >= bf && ff <= If
          }
        }], bf = [{
          key: "create",
          value: function(tf) {
            return new ff(tf)
          }
        }], If && zf(tf.prototype, If), bf && zf(tf, bf), Object.defineProperty(tf, "prototype", {
          writable: !1
        }), tf;
        var tf, If, bf
      }();
    of(rf, "EPS", 1e-4);
    var Tf = function(ff) {
      var tf = Object.keys(ff).reduce((function(tf, If) {
        return Xf(Xf({}, tf), {}, of({}, If, rf.create(ff[If])))
      }), {});
      return Xf(Xf({}, tf), {}, {
        apply: function(ff) {
          var If = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            bf = If.bandAware,
            Lf = If.position;
          return ef()(ff, (function(ff, If) {
            return tf[If].apply(ff, {
              bandAware: bf,
              position: Lf
            })
          }))
        },
        isInRange: function(ff) {
          return nf()(ff, (function(ff, If) {
            return tf[If].isInRange(ff)
          }))
        }
      })
    };
    var Of = function(ff) {
      var tf = ff.width,
        If = ff.height,
        bf = function(ff) {
          return (ff % 180 + 180) % 180
        }(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0),
        ef = bf * Math.PI / 180,
        Lf = Math.atan(If / tf),
        nf = ef > Lf && ef < Math.PI - Lf ? If / Math.sin(ef) : tf / Math.cos(ef);
      return Math.abs(nf)
    }
  },
  8278: (ff, tf, If) => {
    If.d(tf, {
      b: () => yn,
      f: () => Vn,
      h: () => gn,
      k: () => Mn,
      m: () => pn,
      q: () => sE,
      s: () => Pn,
      w: () => Rn,
      A: () => LE,
      D: () => eE,
      F: () => bE,
      H: () => Gn,
      L: () => Sn,
      P: () => vn,
      S: () => EE,
      W: () => jn,
      _: () => tE,
      bb: () => nE,
      fb: () => Zn,
      jb: () => IE,
      kb: () => zE,
      ob: () => An,
      rb: () => Nn,
      tb: () => DE,
      xb: () => hn,
      Bb: () => Wn,
      Eb: () => cE,
      Hb: () => Fn
    });
    var bf = {};
    If.r(bf), If.d(bf, {
      scaleBand: () => ef.e,
      scaleDiverging: () => sL,
      scaleDivergingLog: () => DL,
      scaleDivergingPow: () => uL,
      scaleDivergingSqrt: () => XL,
      scaleDivergingSymlog: () => zL,
      scaleIdentity: () => Ft,
      scaleImplicit: () => DI.d,
      scaleLinear: () => pt,
      scaleLog: () => EI,
      scaleOrdinal: () => DI.c,
      scalePoint: () => ef.f,
      scalePow: () => CI,
      scaleQuantile: () => YI,
      scaleQuantize: () => AI,
      scaleRadial: () => JI,
      scaleSequential: () => eL,
      scaleSequentialLog: () => LL,
      scaleSequentialPow: () => EL,
      scaleSequentialQuantile: () => dL,
      scaleSequentialSqrt: () => aL,
      scaleSequentialSymlog: () => nL,
      scaleSqrt: () => wI,
      scaleSymlog: () => sI,
      scaleThreshold: () => SI,
      scaleTime: () => fL,
      scaleUtc: () => tL,
      tickFormat: () => qt
    });
    var ef = If(8280);
    const Lf = Math.sqrt(50),
      nf = Math.sqrt(10),
      Ef = Math.sqrt(2);

    function af(ff, tf, If) {
      const bf = (tf - ff) / Math.max(0, If),
        ef = Math.floor(Math.log10(bf)),
        df = bf / Math.pow(10, ef),
        sf = df >= Lf ? 10 : df >= nf ? 5 : df >= Ef ? 2 : 1;
      let Df, zf, uf;
      return ef < 0 ? (uf = Math.pow(10, -ef) / sf, Df = Math.round(ff * uf), zf = Math.round(tf * uf), Df / uf < ff && ++Df, zf / uf > tf && --zf, uf = -uf) : (uf = Math.pow(10, ef) * sf, Df = Math.round(ff / uf), zf = Math.round(tf / uf), Df * uf < ff && ++Df, zf * uf > tf && --zf), zf < Df && .5 <= If && If < 2 ? af(ff, tf, 2 * If) : [Df, zf, uf]
    }

    function df(ff, tf, If) {
      if (!((If = +If) > 0)) return [];
      if ((ff = +ff) === (tf = +tf)) return [ff];
      const bf = tf < ff,
        [ef, Lf, nf] = bf ? af(tf, ff, If) : af(ff, tf, If);
      if (!(Lf >= ef)) return [];
      const Ef = Lf - ef + 1,
        df = new Array(Ef);
      if (bf)
        if (nf < 0)
          for (let af = 0; af < Ef; ++af) df[af] = (Lf - af) / -nf;
        else
          for (let af = 0; af < Ef; ++af) df[af] = (Lf - af) * nf;
      else if (nf < 0)
        for (let af = 0; af < Ef; ++af) df[af] = (ef + af) / -nf;
      else
        for (let af = 0; af < Ef; ++af) df[af] = (ef + af) * nf;
      return df
    }

    function sf(ff, tf, If) {
      return af(ff = +ff, tf = +tf, If = +If)[2]
    }

    function Df(ff, tf, If) {
      If = +If;
      const bf = (tf = +tf) < (ff = +ff),
        ef = bf ? sf(tf, ff, If) : sf(ff, tf, If);
      return (bf ? -1 : 1) * (ef < 0 ? 1 / -ef : ef)
    }

    function zf(ff, tf) {
      return null == ff || null == tf ? NaN : ff < tf ? -1 : ff > tf ? 1 : ff >= tf ? 0 : NaN
    }

    function uf(ff, tf) {
      return null == ff || null == tf ? NaN : tf < ff ? -1 : tf > ff ? 1 : tf >= ff ? 0 : NaN
    }

    function Xf(ff) {
      let tf, If, bf;

      function ef(ff, bf) {
        let ef = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Lf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ff.length;
        if (ef < Lf) {
          if (0 !== tf(bf, bf)) return Lf;
          do {
            const tf = ef + Lf >>> 1;
            If(ff[tf], bf) < 0 ? ef = tf + 1 : Lf = tf
          } while (ef < Lf)
        }
        return ef
      }
      return 2 !== ff.length ? (tf = zf, If = (tf, If) => zf(ff(tf), If), bf = (tf, If) => ff(tf) - If) : (tf = ff === zf || ff === uf ? ff : of, If = ff, bf = ff), {
        left: ef,
        center: function(ff, tf) {
          let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
          const Lf = ef(ff, tf, If, (arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ff.length) - 1);
          return Lf > If && bf(ff[Lf - 1], tf) > -bf(ff[Lf], tf) ? Lf - 1 : Lf
        },
        right: function(ff, bf) {
          let ef = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            Lf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ff.length;
          if (ef < Lf) {
            if (0 !== tf(bf, bf)) return Lf;
            do {
              const tf = ef + Lf >>> 1;
              If(ff[tf], bf) <= 0 ? ef = tf + 1 : Lf = tf
            } while (ef < Lf)
          }
          return ef
        }
      }
    }

    function of() {
      return 0
    }

    function Cf(ff) {
      return null === ff ? NaN : +ff
    }
    const wf = Xf(zf),
      Uf = wf.right,
      Jf = (wf.left, Xf(Cf).center, Uf);

    function rf(ff, tf, If) {
      ff.prototype = tf.prototype = If, If.constructor = ff
    }

    function Tf(ff, tf) {
      var If = Object.create(ff.prototype);
      for (var bf in tf) If[bf] = tf[bf];
      return If
    }

    function Of() {}
    var kf = .7,
      Kf = 1 / kf,
      lf = "\\s*([+-]?\\d+)\\s*",
      Bf = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",
      Qf = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",
      Yf = /^#([0-9a-f]{3,8})$/,
      Af = new RegExp(`^rgb\\(${lf},${lf},${lf}\\)$`),
      Sf = new RegExp(`^rgb\\(${Qf},${Qf},${Qf}\\)$`),
      Vf = new RegExp(`^rgba\\(${lf},${lf},${lf},${Bf}\\)$`),
      jf = new RegExp(`^rgba\\(${Qf},${Qf},${Qf},${Bf}\\)$`),
      Rf = new RegExp(`^hsl\\(${Bf},${Qf},${Qf}\\)$`),
      Pf = new RegExp(`^hsla\\(${Bf},${Qf},${Qf},${Bf}\\)$`),
      yf = {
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

    function mf() {
      return this.rgb().formatHex()
    }

    function hf() {
      return this.rgb().formatRgb()
    }

    function vf(ff) {
      var tf, If;
      return ff = (ff + "").trim().toLowerCase(), (tf = Yf.exec(ff)) ? (If = tf[1].length, tf = parseInt(tf[1], 16), 6 === If ? Nf(tf) : 3 === If ? new xf(tf >> 8 & 15 | tf >> 4 & 240, tf >> 4 & 15 | 240 & tf, (15 & tf) << 4 | 15 & tf, 1) : 8 === If ? Gf(tf >> 24 & 255, tf >> 16 & 255, tf >> 8 & 255, (255 & tf) / 255) : 4 === If ? Gf(tf >> 12 & 15 | tf >> 8 & 240, tf >> 8 & 15 | tf >> 4 & 240, tf >> 4 & 15 | 240 & tf, ((15 & tf) << 4 | 15 & tf) / 255) : null) : (tf = Af.exec(ff)) ? new xf(tf[1], tf[2], tf[3], 1) : (tf = Sf.exec(ff)) ? new xf(255 * tf[1] / 100, 255 * tf[2] / 100, 255 * tf[3] / 100, 1) : (tf = Vf.exec(ff)) ? Gf(tf[1], tf[2], tf[3], tf[4]) : (tf = jf.exec(ff)) ? Gf(255 * tf[1] / 100, 255 * tf[2] / 100, 255 * tf[3] / 100, tf[4]) : (tf = Rf.exec(ff)) ? Ff(tf[1], tf[2] / 100, tf[3] / 100, 1) : (tf = Pf.exec(ff)) ? Ff(tf[1], tf[2] / 100, tf[3] / 100, tf[4]) : yf.hasOwnProperty(ff) ? Nf(yf[ff]) : "transparent" === ff ? new xf(NaN, NaN, NaN, 0) : null
    }

    function Nf(ff) {
      return new xf(ff >> 16 & 255, ff >> 8 & 255, 255 & ff, 1)
    }

    function Gf(ff, tf, If, bf) {
      return bf <= 0 && (ff = tf = If = NaN), new xf(ff, tf, If, bf)
    }

    function Zf(ff, tf, If, bf) {
      return 1 === arguments.length ? ((ef = ff) instanceof Of || (ef = vf(ef)), ef ? new xf((ef = ef.rgb()).r, ef.g, ef.b, ef.opacity) : new xf) : new xf(ff, tf, If, null == bf ? 1 : bf);
      var ef
    }

    function xf(ff, tf, If, bf) {
      this.r = +ff, this.g = +tf, this.b = +If, this.opacity = +bf
    }

    function Mf() {
      return `#${pf(this.r)}${pf(this.g)}${pf(this.b)}`
    }

    function Wf() {
      const ff = qf(this.opacity);
      return `${1===ff?"rgb(":"rgba("}${gf(this.r)}, ${gf(this.g)}, ${gf(this.b)}${1===ff?")":`, ${ff})`}`
    }

    function qf(ff) {
      return isNaN(ff) ? 1 : Math.max(0, Math.min(1, ff))
    }

    function gf(ff) {
      return Math.max(0, Math.min(255, Math.round(ff) || 0))
    }

    function pf(ff) {
      return ((ff = gf(ff)) < 16 ? "0" : "") + ff.toString(16)
    }

    function Ff(ff, tf, If, bf) {
      return bf <= 0 ? ff = tf = If = NaN : If <= 0 || If >= 1 ? ff = tf = NaN : tf <= 0 && (ff = NaN), new ft(ff, tf, If, bf)
    }

    function Hf(ff) {
      if (ff instanceof ft) return new ft(ff.h, ff.s, ff.l, ff.opacity);
      if (ff instanceof Of || (ff = vf(ff)), !ff) return new ft;
      if (ff instanceof ft) return ff;
      var tf = (ff = ff.rgb()).r / 255,
        If = ff.g / 255,
        bf = ff.b / 255,
        ef = Math.min(tf, If, bf),
        Lf = Math.max(tf, If, bf),
        nf = NaN,
        Ef = Lf - ef,
        af = (Lf + ef) / 2;
      return Ef ? (nf = tf === Lf ? (If - bf) / Ef + 6 * (If < bf) : If === Lf ? (bf - tf) / Ef + 2 : (tf - If) / Ef + 4, Ef /= af < .5 ? Lf + ef : 2 - Lf - ef, nf *= 60) : Ef = af > 0 && af < 1 ? 0 : nf, new ft(nf, Ef, af, ff.opacity)
    }

    function ft(ff, tf, If, bf) {
      this.h = +ff, this.s = +tf, this.l = +If, this.opacity = +bf
    }

    function tt(ff) {
      return (ff = (ff || 0) % 360) < 0 ? ff + 360 : ff
    }

    function It(ff) {
      return Math.max(0, Math.min(1, ff || 0))
    }

    function bt(ff, tf, If) {
      return 255 * (ff < 60 ? tf + (If - tf) * ff / 60 : ff < 180 ? If : ff < 240 ? tf + (If - tf) * (240 - ff) / 60 : tf)
    }

    function et(ff, tf, If, bf, ef) {
      var Lf = ff * ff,
        nf = Lf * ff;
      return ((1 - 3 * ff + 3 * Lf - nf) * tf + (4 - 6 * Lf + 3 * nf) * If + (1 + 3 * ff + 3 * Lf - 3 * nf) * bf + nf * ef) / 6
    }
    rf(Of, vf, {
      copy(ff) {
        return Object.assign(new this.constructor, this, ff)
      },
      displayable() {
        return this.rgb().displayable()
      },
      hex: mf,
      formatHex: mf,
      formatHex8: function() {
        return this.rgb().formatHex8()
      },
      formatHsl: function() {
        return Hf(this).formatHsl()
      },
      formatRgb: hf,
      toString: hf
    }), rf(xf, Zf, Tf(Of, {
      brighter(ff) {
        return ff = null == ff ? Kf : Math.pow(Kf, ff), new xf(this.r * ff, this.g * ff, this.b * ff, this.opacity)
      },
      darker(ff) {
        return ff = null == ff ? kf : Math.pow(kf, ff), new xf(this.r * ff, this.g * ff, this.b * ff, this.opacity)
      },
      rgb() {
        return this
      },
      clamp() {
        return new xf(gf(this.r), gf(this.g), gf(this.b), qf(this.opacity))
      },
      displayable() {
        return -.5 <= this.r && this.r < 255.5 && -.5 <= this.g && this.g < 255.5 && -.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1
      },
      hex: Mf,
      formatHex: Mf,
      formatHex8: function() {
        return `#${pf(this.r)}${pf(this.g)}${pf(this.b)}${pf(255*(isNaN(this.opacity)?1:this.opacity))}`
      },
      formatRgb: Wf,
      toString: Wf
    })), rf(ft, (function(ff, tf, If, bf) {
      return 1 === arguments.length ? Hf(ff) : new ft(ff, tf, If, null == bf ? 1 : bf)
    }), Tf(Of, {
      brighter(ff) {
        return ff = null == ff ? Kf : Math.pow(Kf, ff), new ft(this.h, this.s, this.l * ff, this.opacity)
      },
      darker(ff) {
        return ff = null == ff ? kf : Math.pow(kf, ff), new ft(this.h, this.s, this.l * ff, this.opacity)
      },
      rgb() {
        var ff = this.h % 360 + 360 * (this.h < 0),
          tf = isNaN(ff) || isNaN(this.s) ? 0 : this.s,
          If = this.l,
          bf = If + (If < .5 ? If : 1 - If) * tf,
          ef = 2 * If - bf;
        return new xf(bt(ff >= 240 ? ff - 240 : ff + 120, ef, bf), bt(ff, ef, bf), bt(ff < 120 ? ff + 240 : ff - 120, ef, bf), this.opacity)
      },
      clamp() {
        return new ft(tt(this.h), It(this.s), It(this.l), qf(this.opacity))
      },
      displayable() {
        return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1
      },
      formatHsl() {
        const ff = qf(this.opacity);
        return `${1===ff?"hsl(":"hsla("}${tt(this.h)}, ${100*It(this.s)}%, ${100*It(this.l)}%${1===ff?")":`, ${ff})`}`
      }
    }));
    const Lt = ff => () => ff;

    function nt(ff, tf) {
      return function(If) {
        return ff + If * tf
      }
    }

    function Et(ff) {
      return 1 === (ff = +ff) ? dt : function(tf, If) {
        return If - tf ? function(ff, tf, If) {
          return ff = Math.pow(ff, If), tf = Math.pow(tf, If) - ff, If = 1 / If,
            function(bf) {
              return Math.pow(ff + bf * tf, If)
            }
        }(tf, If, ff) : Lt(isNaN(tf) ? If : tf)
      }
    }

    function dt(ff, tf) {
      var If = tf - ff;
      return If ? nt(ff, If) : Lt(isNaN(ff) ? tf : ff)
    }
    const ct = function ff(tf) {
      var If = Et(tf);

      function bf(ff, tf) {
        var bf = If((ff = Zf(ff)).r, (tf = Zf(tf)).r),
          ef = If(ff.g, tf.g),
          Lf = If(ff.b, tf.b),
          nf = dt(ff.opacity, tf.opacity);
        return function(tf) {
          return ff.r = bf(tf), ff.g = ef(tf), ff.b = Lf(tf), ff.opacity = nf(tf), ff + ""
        }
      }
      return bf.gamma = ff, bf
    }(1);

    function st(ff) {
      return function(tf) {
        var If, bf, ef = tf.length,
          Lf = new Array(ef),
          nf = new Array(ef),
          Ef = new Array(ef);
        for (If = 0; If < ef; ++If) bf = Zf(tf[If]), Lf[If] = bf.r || 0, nf[If] = bf.g || 0, Ef[If] = bf.b || 0;
        return Lf = ff(Lf), nf = ff(nf), Ef = ff(Ef), bf.opacity = 1,
          function(ff) {
            return bf.r = Lf(ff), bf.g = nf(ff), bf.b = Ef(ff), bf + ""
          }
      }
    }
    st((function(ff) {
      var tf = ff.length - 1;
      return function(If) {
        var bf = If <= 0 ? If = 0 : If >= 1 ? (If = 1, tf - 1) : Math.floor(If * tf),
          ef = ff[bf],
          Lf = ff[bf + 1],
          nf = bf > 0 ? ff[bf - 1] : 2 * ef - Lf,
          Ef = bf < tf - 1 ? ff[bf + 2] : 2 * Lf - ef;
        return et((If - bf / tf) * tf, nf, ef, Lf, Ef)
      }
    })), st((function(ff) {
      var tf = ff.length;
      return function(If) {
        var bf = Math.floor(((If %= 1) < 0 ? ++If : If) * tf),
          ef = ff[(bf + tf - 1) % tf],
          Lf = ff[bf % tf],
          nf = ff[(bf + 1) % tf],
          Ef = ff[(bf + 2) % tf];
        return et((If - bf / tf) * tf, ef, Lf, nf, Ef)
      }
    }));

    function Dt(ff, tf) {
      var If, bf = tf ? tf.length : 0,
        ef = ff ? Math.min(bf, ff.length) : 0,
        Lf = new Array(ef),
        nf = new Array(bf);
      for (If = 0; If < ef; ++If) Lf[If] = Jt(ff[If], tf[If]);
      for (; If < bf; ++If) nf[If] = tf[If];
      return function(ff) {
        for (If = 0; If < ef; ++If) nf[If] = Lf[If](ff);
        return nf
      }
    }

    function zt(ff, tf) {
      var If = new Date;
      return ff = +ff, tf = +tf,
        function(bf) {
          return If.setTime(ff * (1 - bf) + tf * bf), If
        }
    }

    function ut(ff, tf) {
      return ff = +ff, tf = +tf,
        function(If) {
          return ff * (1 - If) + tf * If
        }
    }

    function Xt(ff, tf) {
      var If, bf = {},
        ef = {};
      for (If in null !== ff && "object" === typeof ff || (ff = {}), null !== tf && "object" === typeof tf || (tf = {}), tf) If in ff ? bf[If] = Jt(ff[If], tf[If]) : ef[If] = tf[If];
      return function(ff) {
        for (If in bf) ef[If] = bf[If](ff);
        return ef
      }
    }
    var ot = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,
      Ct = new RegExp(ot.source, "g");

    function wt(ff, tf) {
      var If, bf, ef, Lf = ot.lastIndex = Ct.lastIndex = 0,
        nf = -1,
        Ef = [],
        af = [];
      for (ff += "", tf += "";
        (If = ot.exec(ff)) && (bf = Ct.exec(tf));)(ef = bf.index) > Lf && (ef = tf.slice(Lf, ef), Ef[nf] ? Ef[nf] += ef : Ef[++nf] = ef), (If = If[0]) === (bf = bf[0]) ? Ef[nf] ? Ef[nf] += bf : Ef[++nf] = bf : (Ef[++nf] = null, af.push({
        i: nf,
        x: ut(If, bf)
      })), Lf = Ct.lastIndex;
      return Lf < tf.length && (ef = tf.slice(Lf), Ef[nf] ? Ef[nf] += ef : Ef[++nf] = ef), Ef.length < 2 ? af[0] ? function(ff) {
        return function(tf) {
          return ff(tf) + ""
        }
      }(af[0].x) : function(ff) {
        return function() {
          return ff
        }
      }(tf) : (tf = af.length, function(ff) {
        for (var If, bf = 0; bf < tf; ++bf) Ef[(If = af[bf]).i] = If.x(ff);
        return Ef.join("")
      })
    }

    function Ut(ff, tf) {
      tf || (tf = []);
      var If, bf = ff ? Math.min(tf.length, ff.length) : 0,
        ef = tf.slice();
      return function(Lf) {
        for (If = 0; If < bf; ++If) ef[If] = ff[If] * (1 - Lf) + tf[If] * Lf;
        return ef
      }
    }

    function Jt(ff, tf) {
      var If, bf, ef = typeof tf;
      return null == tf || "boolean" === ef ? Lt(tf) : ("number" === ef ? ut : "string" === ef ? (If = vf(tf)) ? (tf = If, ct) : wt : tf instanceof vf ? ct : tf instanceof Date ? zt : (bf = tf, !ArrayBuffer.isView(bf) || bf instanceof DataView ? Array.isArray(tf) ? Dt : "function" !== typeof tf.valueOf && "function" !== typeof tf.toString || isNaN(tf) ? Xt : ut : Ut))(ff, tf)
    }

    function rt(ff, tf) {
      return ff = +ff, tf = +tf,
        function(If) {
          return Math.round(ff * (1 - If) + tf * If)
        }
    }

    function Tt(ff) {
      return +ff
    }
    var Ot = [0, 1];

    function kt(ff) {
      return ff
    }

    function Kt(ff, tf) {
      return (tf -= ff = +ff) ? function(If) {
        return (If - ff) / tf
      } : (If = isNaN(tf) ? NaN : .5, function() {
        return If
      });
      var If
    }

    function lt(ff, tf, If) {
      var bf = ff[0],
        ef = ff[1],
        Lf = tf[0],
        nf = tf[1];
      return ef < bf ? (bf = Kt(ef, bf), Lf = If(nf, Lf)) : (bf = Kt(bf, ef), Lf = If(Lf, nf)),
        function(ff) {
          return Lf(bf(ff))
        }
    }

    function Bt(ff, tf, If) {
      var bf = Math.min(ff.length, tf.length) - 1,
        ef = new Array(bf),
        Lf = new Array(bf),
        nf = -1;
      for (ff[bf] < ff[0] && (ff = ff.slice().reverse(), tf = tf.slice().reverse()); ++nf < bf;) ef[nf] = Kt(ff[nf], ff[nf + 1]), Lf[nf] = If(tf[nf], tf[nf + 1]);
      return function(tf) {
        var If = Jf(ff, tf, 1, bf) - 1;
        return Lf[If](ef[If](tf))
      }
    }

    function Qt(ff, tf) {
      return tf.domain(ff.domain()).range(ff.range()).interpolate(ff.interpolate()).clamp(ff.clamp()).unknown(ff.unknown())
    }

    function Yt() {
      var ff, tf, If, bf, ef, Lf, nf = Ot,
        Ef = Ot,
        af = Jt,
        df = kt;

      function sf() {
        var ff = Math.min(nf.length, Ef.length);
        return df !== kt && (df = function(ff, tf) {
          var If;
          return ff > tf && (If = ff, ff = tf, tf = If),
            function(If) {
              return Math.max(ff, Math.min(tf, If))
            }
        }(nf[0], nf[ff - 1])), bf = ff > 2 ? Bt : lt, ef = Lf = null, Df
      }

      function Df(tf) {
        return null == tf || isNaN(tf = +tf) ? If : (ef || (ef = bf(nf.map(ff), Ef, af)))(ff(df(tf)))
      }
      return Df.invert = function(If) {
          return df(tf((Lf || (Lf = bf(Ef, nf.map(ff), ut)))(If)))
        }, Df.domain = function(ff) {
          return arguments.length ? (nf = Array.from(ff, Tt), sf()) : nf.slice()
        }, Df.range = function(ff) {
          return arguments.length ? (Ef = Array.from(ff), sf()) : Ef.slice()
        }, Df.rangeRound = function(ff) {
          return Ef = Array.from(ff), af = rt, sf()
        }, Df.clamp = function(ff) {
          return arguments.length ? (df = !!ff || kt, sf()) : df !== kt
        }, Df.interpolate = function(ff) {
          return arguments.length ? (af = ff, sf()) : af
        }, Df.unknown = function(ff) {
          return arguments.length ? (If = ff, Df) : If
        },
        function(If, bf) {
          return ff = If, tf = bf, sf()
        }
    }

    function At() {
      return Yt()(kt, kt)
    }
    var St, Vt = If(8287),
      jt = /^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;

    function Rt(ff) {
      if (!(tf = jt.exec(ff))) throw new Error("invalid format: " + ff);
      var tf;
      return new Pt({
        fill: tf[1],
        align: tf[2],
        sign: tf[3],
        symbol: tf[4],
        zero: tf[5],
        width: tf[6],
        comma: tf[7],
        precision: tf[8] && tf[8].slice(1),
        trim: tf[9],
        type: tf[10]
      })
    }

    function Pt(ff) {
      this.fill = void 0 === ff.fill ? " " : ff.fill + "", this.align = void 0 === ff.align ? ">" : ff.align + "", this.sign = void 0 === ff.sign ? "-" : ff.sign + "", this.symbol = void 0 === ff.symbol ? "" : ff.symbol + "", this.zero = !!ff.zero, this.width = void 0 === ff.width ? void 0 : +ff.width, this.comma = !!ff.comma, this.precision = void 0 === ff.precision ? void 0 : +ff.precision, this.trim = !!ff.trim, this.type = void 0 === ff.type ? "" : ff.type + ""
    }

    function yt(ff, tf) {
      if (!isFinite(ff) || 0 === ff) return null;
      var If = (ff = tf ? ff.toExponential(tf - 1) : ff.toExponential()).indexOf("e"),
        bf = ff.slice(0, If);
      return [bf.length > 1 ? bf[0] + bf.slice(2) : bf, +ff.slice(If + 1)]
    }

    function mt(ff) {
      return (ff = yt(Math.abs(ff))) ? ff[1] : NaN
    }

    function ht(ff, tf) {
      var If = yt(ff, tf);
      if (!If) return ff + "";
      var bf = If[0],
        ef = If[1];
      return ef < 0 ? "0." + new Array(-ef).join("0") + bf : bf.length > ef + 1 ? bf.slice(0, ef + 1) + "." + bf.slice(ef + 1) : bf + new Array(ef - bf.length + 2).join("0")
    }
    Rt.prototype = Pt.prototype, Pt.prototype.toString = function() {
      return this.fill + this.align + this.sign + this.symbol + (this.zero ? "0" : "") + (void 0 === this.width ? "" : Math.max(1, 0 | this.width)) + (this.comma ? "," : "") + (void 0 === this.precision ? "" : "." + Math.max(0, 0 | this.precision)) + (this.trim ? "~" : "") + this.type
    };
    const vt = {
      "%": (ff, tf) => (100 * ff).toFixed(tf),
      b: ff => Math.round(ff).toString(2),
      c: ff => ff + "",
      d: function(ff) {
        return Math.abs(ff = Math.round(ff)) >= 1e21 ? ff.toLocaleString("en").replace(/,/g, "") : ff.toString(10)
      },
      e: (ff, tf) => ff.toExponential(tf),
      f: (ff, tf) => ff.toFixed(tf),
      g: (ff, tf) => ff.toPrecision(tf),
      o: ff => Math.round(ff).toString(8),
      p: (ff, tf) => ht(100 * ff, tf),
      r: ht,
      s: function(ff, tf) {
        var If = yt(ff, tf);
        if (!If) return St = void 0, ff.toPrecision(tf);
        var bf = If[0],
          ef = If[1],
          Lf = ef - (St = 3 * Math.max(-8, Math.min(8, Math.floor(ef / 3)))) + 1,
          nf = bf.length;
        return Lf === nf ? bf : Lf > nf ? bf + new Array(Lf - nf + 1).join("0") : Lf > 0 ? bf.slice(0, Lf) + "." + bf.slice(Lf) : "0." + new Array(1 - Lf).join("0") + yt(ff, Math.max(0, tf + Lf - 1))[0]
      },
      X: ff => Math.round(ff).toString(16).toUpperCase(),
      x: ff => Math.round(ff).toString(16)
    };

    function Nt(ff) {
      return ff
    }
    var Gt, Zt, xt, it = Array.prototype.map,
      Mt = ["y", "z", "a", "f", "p", "n", "\xb5", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"];

    function Wt(ff) {
      var tf, If, bf = void 0 === ff.grouping || void 0 === ff.thousands ? Nt : (tf = it.call(ff.grouping, Number), If = ff.thousands + "", function(ff, bf) {
          for (var ef = ff.length, Lf = [], nf = 0, Ef = tf[0], af = 0; ef > 0 && Ef > 0 && (af + Ef + 1 > bf && (Ef = Math.max(1, bf - af)), Lf.push(ff.substring(ef -= Ef, ef + Ef)), !((af += Ef + 1) > bf));) Ef = tf[nf = (nf + 1) % tf.length];
          return Lf.reverse().join(If)
        }),
        ef = void 0 === ff.currency ? "" : ff.currency[0] + "",
        Lf = void 0 === ff.currency ? "" : ff.currency[1] + "",
        nf = void 0 === ff.decimal ? "." : ff.decimal + "",
        Ef = void 0 === ff.numerals ? Nt : function(ff) {
          return function(tf) {
            return tf.replace(/[0-9]/g, (function(tf) {
              return ff[+tf]
            }))
          }
        }(it.call(ff.numerals, String)),
        af = void 0 === ff.percent ? "%" : ff.percent + "",
        df = void 0 === ff.minus ? "\u2212" : ff.minus + "",
        sf = void 0 === ff.nan ? "NaN" : ff.nan + "";

      function Df(ff, tf) {
        var If = (ff = Rt(ff)).fill,
          Df = ff.align,
          zf = ff.sign,
          uf = ff.symbol,
          Xf = ff.zero,
          of = ff.width,
          Cf = ff.comma,
          wf = ff.precision,
          Uf = ff.trim,
          Jf = ff.type;
        "n" === Jf ? (Cf = !0, Jf = "g") : vt[Jf] || (void 0 === wf && (wf = 12), Uf = !0, Jf = "g"), (Xf || "0" === If && "=" === Df) && (Xf = !0, If = "0", Df = "=");
        var rf = (tf && void 0 !== tf.prefix ? tf.prefix : "") + ("$" === uf ? ef : "#" === uf && /[boxX]/.test(Jf) ? "0" + Jf.toLowerCase() : ""),
          Tf = ("$" === uf ? Lf : /[%p]/.test(Jf) ? af : "") + (tf && void 0 !== tf.suffix ? tf.suffix : ""),
          Of = vt[Jf],
          kf = /[defgprs%]/.test(Jf);

        function Kf(ff) {
          var tf, ef, Lf, af = rf,
            uf = Tf;
          if ("c" === Jf) uf = Of(ff) + uf, ff = "";
          else {
            var Kf = (ff = +ff) < 0 || 1 / ff < 0;
            if (ff = isNaN(ff) ? sf : Of(Math.abs(ff), wf), Uf && (ff = function(ff) {
                ff: for (var tf, If = ff.length, bf = 1, ef = -1; bf < If; ++bf) switch (ff[bf]) {
                  case ".":
                    ef = tf = bf;
                    break;
                  case "0":
                    0 === ef && (ef = bf), tf = bf;
                    break;
                  default:
                    if (!+ff[bf]) break ff;
                    ef > 0 && (ef = 0)
                }
                return ef > 0 ? ff.slice(0, ef) + ff.slice(tf + 1) : ff
              }(ff)), Kf && 0 === +ff && "+" !== zf && (Kf = !1), af = (Kf ? "(" === zf ? zf : df : "-" === zf || "(" === zf ? "" : zf) + af, uf = ("s" !== Jf || isNaN(ff) || void 0 === St ? "" : Mt[8 + St / 3]) + uf + (Kf && "(" === zf ? ")" : ""), kf)
              for (tf = -1, ef = ff.length; ++tf < ef;)
                if (48 > (Lf = ff.charCodeAt(tf)) || Lf > 57) {
                  uf = (46 === Lf ? nf + ff.slice(tf + 1) : ff.slice(tf)) + uf, ff = ff.slice(0, tf);
                  break
                }
          }
          Cf && !Xf && (ff = bf(ff, 1 / 0));
          var lf = af.length + ff.length + uf.length,
            Bf = lf < of ? new Array(of - lf + 1).join(If) : "";
          switch (Cf && Xf && (ff = bf(Bf + ff, Bf.length ? of - uf.length : 1 / 0), Bf = ""), Df) {
            case "<":
              ff = af + ff + uf + Bf;
              break;
            case "=":
              ff = af + Bf + ff + uf;
              break;
            case "^":
              ff = Bf.slice(0, lf = Bf.length >> 1) + af + ff + uf + Bf.slice(lf);
              break;
            default:
              ff = Bf + af + ff + uf
          }
          return Ef(ff)
        }
        return wf = void 0 === wf ? 6 : /[gprs]/.test(Jf) ? Math.max(1, Math.min(21, wf)) : Math.max(0, Math.min(20, wf)), Kf.toString = function() {
          return ff + ""
        }, Kf
      }
      return {
        format: Df,
        formatPrefix: function(ff, tf) {
          var If = 3 * Math.max(-8, Math.min(8, Math.floor(mt(tf) / 3))),
            bf = Math.pow(10, -If),
            ef = Df(((ff = Rt(ff)).type = "f", ff), {
              suffix: Mt[8 + If / 3]
            });
          return function(ff) {
            return ef(bf * ff)
          }
        }
      }
    }

    function qt(ff, tf, If, bf) {
      var ef, Lf = Df(ff, tf, If);
      switch ((bf = Rt(null == bf ? ",f" : bf)).type) {
        case "s":
          var nf = Math.max(Math.abs(ff), Math.abs(tf));
          return null != bf.precision || isNaN(ef = function(ff, tf) {
            return Math.max(0, 3 * Math.max(-8, Math.min(8, Math.floor(mt(tf) / 3))) - mt(Math.abs(ff)))
          }(Lf, nf)) || (bf.precision = ef), xt(bf, nf);
        case "":
        case "e":
        case "g":
        case "p":
        case "r":
          null != bf.precision || isNaN(ef = function(ff, tf) {
            return ff = Math.abs(ff), tf = Math.abs(tf) - ff, Math.max(0, mt(tf) - mt(ff)) + 1
          }(Lf, Math.max(Math.abs(ff), Math.abs(tf)))) || (bf.precision = ef - ("e" === bf.type));
          break;
        case "f":
        case "%":
          null != bf.precision || isNaN(ef = function(ff) {
            return Math.max(0, -mt(Math.abs(ff)))
          }(Lf)) || (bf.precision = ef - 2 * ("%" === bf.type))
      }
      return Zt(bf)
    }

    function gt(ff) {
      var tf = ff.domain;
      return ff.ticks = function(ff) {
        var If = tf();
        return df(If[0], If[If.length - 1], null == ff ? 10 : ff)
      }, ff.tickFormat = function(ff, If) {
        var bf = tf();
        return qt(bf[0], bf[bf.length - 1], null == ff ? 10 : ff, If)
      }, ff.nice = function(If) {
        null == If && (If = 10);
        var bf, ef, Lf = tf(),
          nf = 0,
          Ef = Lf.length - 1,
          af = Lf[nf],
          df = Lf[Ef],
          Df = 10;
        for (df < af && (ef = af, af = df, df = ef, ef = nf, nf = Ef, Ef = ef); Df-- > 0;) {
          if ((ef = sf(af, df, If)) === bf) return Lf[nf] = af, Lf[Ef] = df, tf(Lf);
          if (ef > 0) af = Math.floor(af / ef) * ef, df = Math.ceil(df / ef) * ef;
          else {
            if (!(ef < 0)) break;
            af = Math.ceil(af * ef) / ef, df = Math.floor(df * ef) / ef
          }
          bf = ef
        }
        return ff
      }, ff
    }

    function pt() {
      var ff = At();
      return ff.copy = function() {
        return Qt(ff, pt())
      }, Vt.f.apply(ff, arguments), gt(ff)
    }

    function Ft(ff) {
      var tf;

      function If(ff) {
        return null == ff || isNaN(ff = +ff) ? tf : ff
      }
      return If.invert = If, If.domain = If.range = function(tf) {
        return arguments.length ? (ff = Array.from(tf, Tt), If) : ff.slice()
      }, If.unknown = function(ff) {
        return arguments.length ? (tf = ff, If) : tf
      }, If.copy = function() {
        return Ft(ff).unknown(tf)
      }, ff = arguments.length ? Array.from(ff, Tt) : [0, 1], gt(If)
    }

    function Ht(ff, tf) {
      var If, bf = 0,
        ef = (ff = ff.slice()).length - 1,
        Lf = ff[bf],
        nf = ff[ef];
      return nf < Lf && (If = bf, bf = ef, ef = If, If = Lf, Lf = nf, nf = If), ff[bf] = tf.floor(Lf), ff[ef] = tf.ceil(nf), ff
    }

    function fI(ff) {
      return Math.log(ff)
    }

    function tI(ff) {
      return Math.exp(ff)
    }

    function II(ff) {
      return -Math.log(-ff)
    }

    function bI(ff) {
      return -Math.exp(-ff)
    }

    function eI(ff) {
      return isFinite(ff) ? +("1e" + ff) : ff < 0 ? 0 : ff
    }

    function LI(ff) {
      return (tf, If) => -ff(-tf, If)
    }

    function nI(ff) {
      const tf = ff(fI, tI),
        If = tf.domain;
      let bf, ef, Lf = 10;

      function nf() {
        return bf = function(ff) {
          return ff === Math.E ? Math.log : 10 === ff && Math.log10 || 2 === ff && Math.log2 || (ff = Math.log(ff), tf => Math.log(tf) / ff)
        }(Lf), ef = function(ff) {
          return 10 === ff ? eI : ff === Math.E ? Math.exp : tf => Math.pow(ff, tf)
        }(Lf), If()[0] < 0 ? (bf = LI(bf), ef = LI(ef), ff(II, bI)) : ff(fI, tI), tf
      }
      return tf.base = function(ff) {
        return arguments.length ? (Lf = +ff, nf()) : Lf
      }, tf.domain = function(ff) {
        return arguments.length ? (If(ff), nf()) : If()
      }, tf.ticks = ff => {
        const tf = If();
        let nf = tf[0],
          Ef = tf[tf.length - 1];
        const af = Ef < nf;
        af && ([nf, Ef] = [Ef, nf]);
        let sf, Df, zf = bf(nf),
          uf = bf(Ef);
        const Xf = null == ff ? 10 : +ff;
        let of = [];
        if (!(Lf % 1) && uf - zf < Xf) {
          if (zf = Math.floor(zf), uf = Math.ceil(uf), nf > 0) {
            for (; zf <= uf; ++zf)
              for (sf = 1; sf < Lf; ++sf)
                if (Df = zf < 0 ? sf / ef(-zf) : sf * ef(zf), !(Df < nf)) {
                  if (Df > Ef) break;
                  of.push(Df)
                }
          } else
            for (; zf <= uf; ++zf)
              for (sf = Lf - 1; sf >= 1; --sf)
                if (Df = zf > 0 ? sf / ef(-zf) : sf * ef(zf), !(Df < nf)) {
                  if (Df > Ef) break;
                  of.push(Df)
                } 2 * of.length < Xf && (of = df(nf, Ef, Xf))
        } else of = df(zf, uf, Math.min(uf - zf, Xf)).map(ef);
        return af ? of.reverse() : of
      }, tf.tickFormat = (ff, If) => {
        if (null == ff && (ff = 10), null == If && (If = 10 === Lf ? "s" : ","), "function" !== typeof If && (Lf % 1 || null != (If = Rt(If)).precision || (If.trim = !0), If = Zt(If)), ff === 1 / 0) return If;
        const nf = Math.max(1, Lf * ff / tf.ticks().length);
        return ff => {
          let tf = ff / ef(Math.round(bf(ff)));
          return tf * Lf < Lf - .5 && (tf *= Lf), tf <= nf ? If(ff) : ""
        }
      }, tf.nice = () => If(Ht(If(), {
        floor: ff => ef(Math.floor(bf(ff))),
        ceil: ff => ef(Math.ceil(bf(ff)))
      })), tf
    }

    function EI() {
      const ff = nI(Yt()).domain([1, 10]);
      return ff.copy = () => Qt(ff, EI()).base(ff.base()), Vt.f.apply(ff, arguments), ff
    }

    function aI(ff) {
      return function(tf) {
        return Math.sign(tf) * Math.log1p(Math.abs(tf / ff))
      }
    }

    function dI(ff) {
      return function(tf) {
        return Math.sign(tf) * Math.expm1(Math.abs(tf)) * ff
      }
    }

    function cI(ff) {
      var tf = 1,
        If = ff(aI(tf), dI(tf));
      return If.constant = function(If) {
        return arguments.length ? ff(aI(tf = +If), dI(tf)) : tf
      }, gt(If)
    }

    function sI() {
      var ff = cI(Yt());
      return ff.copy = function() {
        return Qt(ff, sI()).constant(ff.constant())
      }, Vt.f.apply(ff, arguments)
    }
    Gt = Wt({
      thousands: ",",
      grouping: [3],
      currency: ["$", ""]
    }), Zt = Gt.format, xt = Gt.formatPrefix;
    var DI = If(8294);

    function zI(ff) {
      return function(tf) {
        return tf < 0 ? -Math.pow(-tf, ff) : Math.pow(tf, ff)
      }
    }

    function uI(ff) {
      return ff < 0 ? -Math.sqrt(-ff) : Math.sqrt(ff)
    }

    function XI(ff) {
      return ff < 0 ? -ff * ff : ff * ff
    }

    function oI(ff) {
      var tf = ff(kt, kt),
        If = 1;
      return tf.exponent = function(tf) {
        return arguments.length ? 1 === (If = +tf) ? ff(kt, kt) : .5 === If ? ff(uI, XI) : ff(zI(If), zI(1 / If)) : If
      }, gt(tf)
    }

    function CI() {
      var ff = oI(Yt());
      return ff.copy = function() {
        return Qt(ff, CI()).exponent(ff.exponent())
      }, Vt.f.apply(ff, arguments), ff
    }

    function wI() {
      return CI.apply(null, arguments).exponent(.5)
    }

    function UI(ff) {
      return Math.sign(ff) * ff * ff
    }

    function JI() {
      var ff, tf = At(),
        If = [0, 1],
        bf = !1;

      function ef(If) {
        var ef = function(ff) {
          return Math.sign(ff) * Math.sqrt(Math.abs(ff))
        }(tf(If));
        return isNaN(ef) ? ff : bf ? Math.round(ef) : ef
      }
      return ef.invert = function(ff) {
        return tf.invert(UI(ff))
      }, ef.domain = function(ff) {
        return arguments.length ? (tf.domain(ff), ef) : tf.domain()
      }, ef.range = function(ff) {
        return arguments.length ? (tf.range((If = Array.from(ff, Tt)).map(UI)), ef) : If.slice()
      }, ef.rangeRound = function(ff) {
        return ef.range(ff).round(!0)
      }, ef.round = function(ff) {
        return arguments.length ? (bf = !!ff, ef) : bf
      }, ef.clamp = function(ff) {
        return arguments.length ? (tf.clamp(ff), ef) : tf.clamp()
      }, ef.unknown = function(tf) {
        return arguments.length ? (ff = tf, ef) : ff
      }, ef.copy = function() {
        return JI(tf.domain(), If).round(bf).clamp(tf.clamp()).unknown(ff)
      }, Vt.f.apply(ef, arguments), gt(ef)
    }

    function rI(ff, tf) {
      let If;
      if (void 0 === tf)
        for (const bf of ff) null != bf && (If < bf || void 0 === If && bf >= bf) && (If = bf);
      else {
        let bf = -1;
        for (let ef of ff) null != (ef = tf(ef, ++bf, ff)) && (If < ef || void 0 === If && ef >= ef) && (If = ef)
      }
      return If
    }

    function TI(ff, tf) {
      let If;
      if (void 0 === tf)
        for (const bf of ff) null != bf && (If > bf || void 0 === If && bf >= bf) && (If = bf);
      else {
        let bf = -1;
        for (let ef of ff) null != (ef = tf(ef, ++bf, ff)) && (If > ef || void 0 === If && ef >= ef) && (If = ef)
      }
      return If
    }

    function OI() {
      let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : zf;
      if (ff === zf) return kI;
      if ("function" !== typeof ff) throw new TypeError("compare is not a function");
      return (tf, If) => {
        const bf = ff(tf, If);
        return bf || 0 === bf ? bf : (0 === ff(If, If)) - (0 === ff(tf, tf))
      }
    }

    function kI(ff, tf) {
      return (null == ff || !(ff >= ff)) - (null == tf || !(tf >= tf)) || (ff < tf ? -1 : ff > tf ? 1 : 0)
    }

    function KI(ff, tf) {
      let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1 / 0,
        ef = arguments.length > 4 ? arguments[4] : void 0;
      if (tf = Math.floor(tf), If = Math.floor(Math.max(0, If)), bf = Math.floor(Math.min(ff.length - 1, bf)), !(If <= tf && tf <= bf)) return ff;
      for (ef = void 0 === ef ? kI : OI(ef); bf > If;) {
        if (bf - If > 600) {
          const Lf = bf - If + 1,
            nf = tf - If + 1,
            Ef = Math.log(Lf),
            af = .5 * Math.exp(2 * Ef / 3),
            df = .5 * Math.sqrt(Ef * af * (Lf - af) / Lf) * (nf - Lf / 2 < 0 ? -1 : 1);
          KI(ff, tf, Math.max(If, Math.floor(tf - nf * af / Lf + df)), Math.min(bf, Math.floor(tf + (Lf - nf) * af / Lf + df)), ef)
        }
        const Lf = ff[tf];
        let nf = If,
          Ef = bf;
        for (lI(ff, If, tf), ef(ff[bf], Lf) > 0 && lI(ff, If, bf); nf < Ef;) {
          for (lI(ff, nf, Ef), ++nf, --Ef; ef(ff[nf], Lf) < 0;) ++nf;
          for (; ef(ff[Ef], Lf) > 0;) --Ef
        }
        0 === ef(ff[If], Lf) ? lI(ff, If, Ef) : (++Ef, lI(ff, Ef, bf)), Ef <= tf && (If = Ef + 1), tf <= Ef && (bf = Ef - 1)
      }
      return ff
    }

    function lI(ff, tf, If) {
      const bf = ff[tf];
      ff[tf] = ff[If], ff[If] = bf
    }

    function BI(ff, tf, If) {
      if (ff = Float64Array.from(function*(ff, tf) {
          if (void 0 === tf)
            for (let If of ff) null != If && (If = +If) >= If && (yield If);
          else {
            let If = -1;
            for (let bf of ff) null != (bf = tf(bf, ++If, ff)) && (bf = +bf) >= bf && (yield bf)
          }
        }(ff, If)), (bf = ff.length) && !isNaN(tf = +tf)) {
        if (tf <= 0 || bf < 2) return TI(ff);
        if (tf >= 1) return rI(ff);
        var bf, ef = (bf - 1) * tf,
          Lf = Math.floor(ef),
          nf = rI(KI(ff, Lf).subarray(0, Lf + 1));
        return nf + (TI(ff.subarray(Lf + 1)) - nf) * (ef - Lf)
      }
    }

    function QI(ff, tf) {
      let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Cf;
      if ((bf = ff.length) && !isNaN(tf = +tf)) {
        if (tf <= 0 || bf < 2) return +If(ff[0], 0, ff);
        if (tf >= 1) return +If(ff[bf - 1], bf - 1, ff);
        var bf, ef = (bf - 1) * tf,
          Lf = Math.floor(ef),
          nf = +If(ff[Lf], Lf, ff);
        return nf + (+If(ff[Lf + 1], Lf + 1, ff) - nf) * (ef - Lf)
      }
    }

    function YI() {
      var ff, tf = [],
        If = [],
        bf = [];

      function ef() {
        var ff = 0,
          ef = Math.max(1, If.length);
        for (bf = new Array(ef - 1); ++ff < ef;) bf[ff - 1] = QI(tf, ff / ef);
        return Lf
      }

      function Lf(tf) {
        return null == tf || isNaN(tf = +tf) ? ff : If[Jf(bf, tf)]
      }
      return Lf.invertExtent = function(ff) {
        var ef = If.indexOf(ff);
        return ef < 0 ? [NaN, NaN] : [ef > 0 ? bf[ef - 1] : tf[0], ef < bf.length ? bf[ef] : tf[tf.length - 1]]
      }, Lf.domain = function(ff) {
        if (!arguments.length) return tf.slice();
        tf = [];
        for (let If of ff) null == If || isNaN(If = +If) || tf.push(If);
        return tf.sort(zf), ef()
      }, Lf.range = function(ff) {
        return arguments.length ? (If = Array.from(ff), ef()) : If.slice()
      }, Lf.unknown = function(tf) {
        return arguments.length ? (ff = tf, Lf) : ff
      }, Lf.quantiles = function() {
        return bf.slice()
      }, Lf.copy = function() {
        return YI().domain(tf).range(If).unknown(ff)
      }, Vt.f.apply(Lf, arguments)
    }

    function AI() {
      var ff, tf = 0,
        If = 1,
        bf = 1,
        ef = [.5],
        Lf = [0, 1];

      function nf(tf) {
        return null != tf && tf <= tf ? Lf[Jf(ef, tf, 0, bf)] : ff
      }

      function Ef() {
        var ff = -1;
        for (ef = new Array(bf); ++ff < bf;) ef[ff] = ((ff + 1) * If - (ff - bf) * tf) / (bf + 1);
        return nf
      }
      return nf.domain = function(ff) {
        return arguments.length ? ([tf, If] = ff, tf = +tf, If = +If, Ef()) : [tf, If]
      }, nf.range = function(ff) {
        return arguments.length ? (bf = (Lf = Array.from(ff)).length - 1, Ef()) : Lf.slice()
      }, nf.invertExtent = function(ff) {
        var nf = Lf.indexOf(ff);
        return nf < 0 ? [NaN, NaN] : nf < 1 ? [tf, ef[0]] : nf >= bf ? [ef[bf - 1], If] : [ef[nf - 1], ef[nf]]
      }, nf.unknown = function(tf) {
        return arguments.length ? (ff = tf, nf) : nf
      }, nf.thresholds = function() {
        return ef.slice()
      }, nf.copy = function() {
        return AI().domain([tf, If]).range(Lf).unknown(ff)
      }, Vt.f.apply(gt(nf), arguments)
    }

    function SI() {
      var ff, tf = [.5],
        If = [0, 1],
        bf = 1;

      function ef(ef) {
        return null != ef && ef <= ef ? If[Jf(tf, ef, 0, bf)] : ff
      }
      return ef.domain = function(ff) {
        return arguments.length ? (tf = Array.from(ff), bf = Math.min(tf.length, If.length - 1), ef) : tf.slice()
      }, ef.range = function(ff) {
        return arguments.length ? (If = Array.from(ff), bf = Math.min(tf.length, If.length - 1), ef) : If.slice()
      }, ef.invertExtent = function(ff) {
        var bf = If.indexOf(ff);
        return [tf[bf - 1], tf[bf]]
      }, ef.unknown = function(tf) {
        return arguments.length ? (ff = tf, ef) : ff
      }, ef.copy = function() {
        return SI().domain(tf).range(If).unknown(ff)
      }, Vt.f.apply(ef, arguments)
    }
    const VI = 1e3,
      jI = 6e4,
      RI = 36e5,
      PI = 864e5,
      yI = 6048e5,
      mI = 2592e6,
      hI = 31536e6,
      vI = new Date,
      NI = new Date;

    function GI(ff, tf, If, bf) {
      function ef(tf) {
        return ff(tf = 0 === arguments.length ? new Date : new Date(+tf)), tf
      }
      return ef.floor = tf => (ff(tf = new Date(+tf)), tf), ef.ceil = If => (ff(If = new Date(If - 1)), tf(If, 1), ff(If), If), ef.round = ff => {
        const tf = ef(ff),
          If = ef.ceil(ff);
        return ff - tf < If - ff ? tf : If
      }, ef.offset = (ff, If) => (tf(ff = new Date(+ff), null == If ? 1 : Math.floor(If)), ff), ef.range = (If, bf, Lf) => {
        const nf = [];
        if (If = ef.ceil(If), Lf = null == Lf ? 1 : Math.floor(Lf), !(If < bf) || !(Lf > 0)) return nf;
        let Ef;
        do {
          nf.push(Ef = new Date(+If)), tf(If, Lf), ff(If)
        } while (Ef < If && If < bf);
        return nf
      }, ef.filter = If => GI((tf => {
        if (tf >= tf)
          for (; ff(tf), !If(tf);) tf.setTime(tf - 1)
      }), ((ff, bf) => {
        if (ff >= ff)
          if (bf < 0)
            for (; ++bf <= 0;)
              for (; tf(ff, -1), !If(ff););
          else
            for (; --bf >= 0;)
              for (; tf(ff, 1), !If(ff););
      })), If && (ef.count = (tf, bf) => (vI.setTime(+tf), NI.setTime(+bf), ff(vI), ff(NI), Math.floor(If(vI, NI))), ef.every = ff => (ff = Math.floor(ff), isFinite(ff) && ff > 0 ? ff > 1 ? ef.filter(bf ? tf => bf(tf) % ff === 0 : tf => ef.count(0, tf) % ff === 0) : ef : null)), ef
    }
    const ZI = GI((() => {}), ((ff, tf) => {
      ff.setTime(+ff + tf)
    }), ((ff, tf) => tf - ff));
    ZI.every = ff => (ff = Math.floor(ff), isFinite(ff) && ff > 0 ? ff > 1 ? GI((tf => {
      tf.setTime(Math.floor(tf / ff) * ff)
    }), ((tf, If) => {
      tf.setTime(+tf + If * ff)
    }), ((tf, If) => (If - tf) / ff)) : ZI : null);
    ZI.range;
    const xI = GI((ff => {
        ff.setTime(ff - ff.getMilliseconds())
      }), ((ff, tf) => {
        ff.setTime(+ff + tf * VI)
      }), ((ff, tf) => (tf - ff) / VI), (ff => ff.getUTCSeconds())),
      iI = (xI.range, GI((ff => {
        ff.setTime(ff - ff.getMilliseconds() - ff.getSeconds() * VI)
      }), ((ff, tf) => {
        ff.setTime(+ff + tf * jI)
      }), ((ff, tf) => (tf - ff) / jI), (ff => ff.getMinutes()))),
      MI = (iI.range, GI((ff => {
        ff.setUTCSeconds(0, 0)
      }), ((ff, tf) => {
        ff.setTime(+ff + tf * jI)
      }), ((ff, tf) => (tf - ff) / jI), (ff => ff.getUTCMinutes()))),
      WI = (MI.range, GI((ff => {
        ff.setTime(ff - ff.getMilliseconds() - ff.getSeconds() * VI - ff.getMinutes() * jI)
      }), ((ff, tf) => {
        ff.setTime(+ff + tf * RI)
      }), ((ff, tf) => (tf - ff) / RI), (ff => ff.getHours()))),
      qI = (WI.range, GI((ff => {
        ff.setUTCMinutes(0, 0, 0)
      }), ((ff, tf) => {
        ff.setTime(+ff + tf * RI)
      }), ((ff, tf) => (tf - ff) / RI), (ff => ff.getUTCHours()))),
      gI = (qI.range, GI((ff => ff.setHours(0, 0, 0, 0)), ((ff, tf) => ff.setDate(ff.getDate() + tf)), ((ff, tf) => (tf - ff - (tf.getTimezoneOffset() - ff.getTimezoneOffset()) * jI) / PI), (ff => ff.getDate() - 1))),
      pI = (gI.range, GI((ff => {
        ff.setUTCHours(0, 0, 0, 0)
      }), ((ff, tf) => {
        ff.setUTCDate(ff.getUTCDate() + tf)
      }), ((ff, tf) => (tf - ff) / PI), (ff => ff.getUTCDate() - 1))),
      FI = (pI.range, GI((ff => {
        ff.setUTCHours(0, 0, 0, 0)
      }), ((ff, tf) => {
        ff.setUTCDate(ff.getUTCDate() + tf)
      }), ((ff, tf) => (tf - ff) / PI), (ff => Math.floor(ff / PI))));
    FI.range;

    function HI(ff) {
      return GI((tf => {
        tf.setDate(tf.getDate() - (tf.getDay() + 7 - ff) % 7), tf.setHours(0, 0, 0, 0)
      }), ((ff, tf) => {
        ff.setDate(ff.getDate() + 7 * tf)
      }), ((ff, tf) => (tf - ff - (tf.getTimezoneOffset() - ff.getTimezoneOffset()) * jI) / yI))
    }
    const fb = HI(0),
      tb = HI(1),
      Ib = HI(2),
      bb = HI(3),
      eb = HI(4),
      Lb = HI(5),
      nb = HI(6);
    fb.range, tb.range, Ib.range, bb.range, eb.range, Lb.range, nb.range;

    function Eb(ff) {
      return GI((tf => {
        tf.setUTCDate(tf.getUTCDate() - (tf.getUTCDay() + 7 - ff) % 7), tf.setUTCHours(0, 0, 0, 0)
      }), ((ff, tf) => {
        ff.setUTCDate(ff.getUTCDate() + 7 * tf)
      }), ((ff, tf) => (tf - ff) / yI))
    }
    const ab = Eb(0),
      db = Eb(1),
      cb = Eb(2),
      sb = Eb(3),
      Db = Eb(4),
      zb = Eb(5),
      ub = Eb(6),
      Xb = (ab.range, db.range, cb.range, sb.range, Db.range, zb.range, ub.range, GI((ff => {
        ff.setDate(1), ff.setHours(0, 0, 0, 0)
      }), ((ff, tf) => {
        ff.setMonth(ff.getMonth() + tf)
      }), ((ff, tf) => tf.getMonth() - ff.getMonth() + 12 * (tf.getFullYear() - ff.getFullYear())), (ff => ff.getMonth()))),
      ob = (Xb.range, GI((ff => {
        ff.setUTCDate(1), ff.setUTCHours(0, 0, 0, 0)
      }), ((ff, tf) => {
        ff.setUTCMonth(ff.getUTCMonth() + tf)
      }), ((ff, tf) => tf.getUTCMonth() - ff.getUTCMonth() + 12 * (tf.getUTCFullYear() - ff.getUTCFullYear())), (ff => ff.getUTCMonth()))),
      Cb = (ob.range, GI((ff => {
        ff.setMonth(0, 1), ff.setHours(0, 0, 0, 0)
      }), ((ff, tf) => {
        ff.setFullYear(ff.getFullYear() + tf)
      }), ((ff, tf) => tf.getFullYear() - ff.getFullYear()), (ff => ff.getFullYear())));
    Cb.every = ff => isFinite(ff = Math.floor(ff)) && ff > 0 ? GI((tf => {
      tf.setFullYear(Math.floor(tf.getFullYear() / ff) * ff), tf.setMonth(0, 1), tf.setHours(0, 0, 0, 0)
    }), ((tf, If) => {
      tf.setFullYear(tf.getFullYear() + If * ff)
    })) : null;
    Cb.range;
    const wb = GI((ff => {
      ff.setUTCMonth(0, 1), ff.setUTCHours(0, 0, 0, 0)
    }), ((ff, tf) => {
      ff.setUTCFullYear(ff.getUTCFullYear() + tf)
    }), ((ff, tf) => tf.getUTCFullYear() - ff.getUTCFullYear()), (ff => ff.getUTCFullYear()));
    wb.every = ff => isFinite(ff = Math.floor(ff)) && ff > 0 ? GI((tf => {
      tf.setUTCFullYear(Math.floor(tf.getUTCFullYear() / ff) * ff), tf.setUTCMonth(0, 1), tf.setUTCHours(0, 0, 0, 0)
    }), ((tf, If) => {
      tf.setUTCFullYear(tf.getUTCFullYear() + If * ff)
    })) : null;
    wb.range;

    function Ub(ff, tf, If, bf, ef, Lf) {
      const nf = [
        [xI, 1, VI],
        [xI, 5, 5e3],
        [xI, 15, 15e3],
        [xI, 30, 3e4],
        [Lf, 1, jI],
        [Lf, 5, 3e5],
        [Lf, 15, 9e5],
        [Lf, 30, 18e5],
        [ef, 1, RI],
        [ef, 3, 108e5],
        [ef, 6, 216e5],
        [ef, 12, 432e5],
        [bf, 1, PI],
        [bf, 2, 1728e5],
        [If, 1, yI],
        [tf, 1, mI],
        [tf, 3, 7776e6],
        [ff, 1, hI]
      ];

      function Ef(tf, If, bf) {
        const ef = Math.abs(If - tf) / bf,
          Lf = Xf((ff => {
            let [, , tf] = ff;
            return tf
          })).right(nf, ef);
        if (Lf === nf.length) return ff.every(Df(tf / hI, If / hI, bf));
        if (0 === Lf) return ZI.every(Math.max(Df(tf, If, bf), 1));
        const [Ef, af] = nf[ef / nf[Lf - 1][2] < nf[Lf][2] / ef ? Lf - 1 : Lf];
        return Ef.every(af)
      }
      return [function(ff, tf, If) {
        const bf = tf < ff;
        bf && ([ff, tf] = [tf, ff]);
        const ef = If && "function" === typeof If.range ? If : Ef(ff, tf, If),
          Lf = ef ? ef.range(ff, +tf + 1) : [];
        return bf ? Lf.reverse() : Lf
      }, Ef]
    }
    const [Jb, rb] = Ub(wb, ob, ab, FI, qI, MI), [Tb, Ob] = Ub(Cb, Xb, fb, gI, WI, iI);

    function kb(ff) {
      if (0 <= ff.y && ff.y < 100) {
        var tf = new Date(-1, ff.m, ff.d, ff.H, ff.M, ff.S, ff.L);
        return tf.setFullYear(ff.y), tf
      }
      return new Date(ff.y, ff.m, ff.d, ff.H, ff.M, ff.S, ff.L)
    }

    function Kb(ff) {
      if (0 <= ff.y && ff.y < 100) {
        var tf = new Date(Date.UTC(-1, ff.m, ff.d, ff.H, ff.M, ff.S, ff.L));
        return tf.setUTCFullYear(ff.y), tf
      }
      return new Date(Date.UTC(ff.y, ff.m, ff.d, ff.H, ff.M, ff.S, ff.L))
    }

    function lb(ff, tf, If) {
      return {
        y: ff,
        m: tf,
        d: If,
        H: 0,
        M: 0,
        S: 0,
        L: 0
      }
    }
    var Bb, Qb, Yb, Ab = {
        "-": "",
        _: " ",
        0: "0"
      },
      Sb = /^\s*\d+/,
      Vb = /^%/,
      jb = /[\\^$*+?|[\]().{}]/g;

    function Rb(ff, tf, If) {
      var bf = ff < 0 ? "-" : "",
        ef = (bf ? -ff : ff) + "",
        Lf = ef.length;
      return bf + (Lf < If ? new Array(If - Lf + 1).join(tf) + ef : ef)
    }

    function Pb(ff) {
      return ff.replace(jb, "\\$&")
    }

    function yb(ff) {
      return new RegExp("^(?:" + ff.map(Pb).join("|") + ")", "i")
    }

    function mb(ff) {
      return new Map(ff.map(((ff, tf) => [ff.toLowerCase(), tf])))
    }

    function hb(ff, tf, If) {
      var bf = Sb.exec(tf.slice(If, If + 1));
      return bf ? (ff.w = +bf[0], If + bf[0].length) : -1
    }

    function vb(ff, tf, If) {
      var bf = Sb.exec(tf.slice(If, If + 1));
      return bf ? (ff.u = +bf[0], If + bf[0].length) : -1
    }

    function Nb(ff, tf, If) {
      var bf = Sb.exec(tf.slice(If, If + 2));
      return bf ? (ff.U = +bf[0], If + bf[0].length) : -1
    }

    function Gb(ff, tf, If) {
      var bf = Sb.exec(tf.slice(If, If + 2));
      return bf ? (ff.V = +bf[0], If + bf[0].length) : -1
    }

    function Zb(ff, tf, If) {
      var bf = Sb.exec(tf.slice(If, If + 2));
      return bf ? (ff.W = +bf[0], If + bf[0].length) : -1
    }

    function xb(ff, tf, If) {
      var bf = Sb.exec(tf.slice(If, If + 4));
      return bf ? (ff.y = +bf[0], If + bf[0].length) : -1
    }

    function ib(ff, tf, If) {
      var bf = Sb.exec(tf.slice(If, If + 2));
      return bf ? (ff.y = +bf[0] + (+bf[0] > 68 ? 1900 : 2e3), If + bf[0].length) : -1
    }

    function Mb(ff, tf, If) {
      var bf = /^(Z)|([+-]\d\d)(?::?(\d\d))?/.exec(tf.slice(If, If + 6));
      return bf ? (ff.Z = bf[1] ? 0 : -(bf[2] + (bf[3] || "00")), If + bf[0].length) : -1
    }

    function Wb(ff, tf, If) {
      var bf = Sb.exec(tf.slice(If, If + 1));
      return bf ? (ff.q = 3 * bf[0] - 3, If + bf[0].length) : -1
    }

    function qb(ff, tf, If) {
      var bf = Sb.exec(tf.slice(If, If + 2));
      return bf ? (ff.m = bf[0] - 1, If + bf[0].length) : -1
    }

    function gb(ff, tf, If) {
      var bf = Sb.exec(tf.slice(If, If + 2));
      return bf ? (ff.d = +bf[0], If + bf[0].length) : -1
    }

    function pb(ff, tf, If) {
      var bf = Sb.exec(tf.slice(If, If + 3));
      return bf ? (ff.m = 0, ff.d = +bf[0], If + bf[0].length) : -1
    }

    function Fb(ff, tf, If) {
      var bf = Sb.exec(tf.slice(If, If + 2));
      return bf ? (ff.H = +bf[0], If + bf[0].length) : -1
    }

    function Hb(ff, tf, If) {
      var bf = Sb.exec(tf.slice(If, If + 2));
      return bf ? (ff.M = +bf[0], If + bf[0].length) : -1
    }

    function fe(ff, tf, If) {
      var bf = Sb.exec(tf.slice(If, If + 2));
      return bf ? (ff.S = +bf[0], If + bf[0].length) : -1
    }

    function te(ff, tf, If) {
      var bf = Sb.exec(tf.slice(If, If + 3));
      return bf ? (ff.L = +bf[0], If + bf[0].length) : -1
    }

    function Ie(ff, tf, If) {
      var bf = Sb.exec(tf.slice(If, If + 6));
      return bf ? (ff.L = Math.floor(bf[0] / 1e3), If + bf[0].length) : -1
    }

    function be(ff, tf, If) {
      var bf = Vb.exec(tf.slice(If, If + 1));
      return bf ? If + bf[0].length : -1
    }

    function ee(ff, tf, If) {
      var bf = Sb.exec(tf.slice(If));
      return bf ? (ff.Q = +bf[0], If + bf[0].length) : -1
    }

    function Le(ff, tf, If) {
      var bf = Sb.exec(tf.slice(If));
      return bf ? (ff.s = +bf[0], If + bf[0].length) : -1
    }

    function ne(ff, tf) {
      return Rb(ff.getDate(), tf, 2)
    }

    function Ee(ff, tf) {
      return Rb(ff.getHours(), tf, 2)
    }

    function ae(ff, tf) {
      return Rb(ff.getHours() % 12 || 12, tf, 2)
    }

    function de(ff, tf) {
      return Rb(1 + gI.count(Cb(ff), ff), tf, 3)
    }

    function ce(ff, tf) {
      return Rb(ff.getMilliseconds(), tf, 3)
    }

    function se(ff, tf) {
      return ce(ff, tf) + "000"
    }

    function De(ff, tf) {
      return Rb(ff.getMonth() + 1, tf, 2)
    }

    function ze(ff, tf) {
      return Rb(ff.getMinutes(), tf, 2)
    }

    function ue(ff, tf) {
      return Rb(ff.getSeconds(), tf, 2)
    }

    function Xe(ff) {
      var tf = ff.getDay();
      return 0 === tf ? 7 : tf
    }

    function oe(ff, tf) {
      return Rb(fb.count(Cb(ff) - 1, ff), tf, 2)
    }

    function Ce(ff) {
      var tf = ff.getDay();
      return tf >= 4 || 0 === tf ? eb(ff) : eb.ceil(ff)
    }

    function we(ff, tf) {
      return ff = Ce(ff), Rb(eb.count(Cb(ff), ff) + (4 === Cb(ff).getDay()), tf, 2)
    }

    function Ue(ff) {
      return ff.getDay()
    }

    function Je(ff, tf) {
      return Rb(tb.count(Cb(ff) - 1, ff), tf, 2)
    }

    function re(ff, tf) {
      return Rb(ff.getFullYear() % 100, tf, 2)
    }

    function Te(ff, tf) {
      return Rb((ff = Ce(ff)).getFullYear() % 100, tf, 2)
    }

    function Oe(ff, tf) {
      return Rb(ff.getFullYear() % 1e4, tf, 4)
    }

    function ke(ff, tf) {
      var If = ff.getDay();
      return Rb((ff = If >= 4 || 0 === If ? eb(ff) : eb.ceil(ff)).getFullYear() % 1e4, tf, 4)
    }

    function Ke(ff) {
      var tf = ff.getTimezoneOffset();
      return (tf > 0 ? "-" : (tf *= -1, "+")) + Rb(tf / 60 | 0, "0", 2) + Rb(tf % 60, "0", 2)
    }

    function le(ff, tf) {
      return Rb(ff.getUTCDate(), tf, 2)
    }

    function Be(ff, tf) {
      return Rb(ff.getUTCHours(), tf, 2)
    }

    function Qe(ff, tf) {
      return Rb(ff.getUTCHours() % 12 || 12, tf, 2)
    }

    function Ye(ff, tf) {
      return Rb(1 + pI.count(wb(ff), ff), tf, 3)
    }

    function Ae(ff, tf) {
      return Rb(ff.getUTCMilliseconds(), tf, 3)
    }

    function Se(ff, tf) {
      return Ae(ff, tf) + "000"
    }

    function Ve(ff, tf) {
      return Rb(ff.getUTCMonth() + 1, tf, 2)
    }

    function je(ff, tf) {
      return Rb(ff.getUTCMinutes(), tf, 2)
    }

    function Re(ff, tf) {
      return Rb(ff.getUTCSeconds(), tf, 2)
    }

    function Pe(ff) {
      var tf = ff.getUTCDay();
      return 0 === tf ? 7 : tf
    }

    function ye(ff, tf) {
      return Rb(ab.count(wb(ff) - 1, ff), tf, 2)
    }

    function me(ff) {
      var tf = ff.getUTCDay();
      return tf >= 4 || 0 === tf ? Db(ff) : Db.ceil(ff)
    }

    function he(ff, tf) {
      return ff = me(ff), Rb(Db.count(wb(ff), ff) + (4 === wb(ff).getUTCDay()), tf, 2)
    }

    function ve(ff) {
      return ff.getUTCDay()
    }

    function Ne(ff, tf) {
      return Rb(db.count(wb(ff) - 1, ff), tf, 2)
    }

    function Ge(ff, tf) {
      return Rb(ff.getUTCFullYear() % 100, tf, 2)
    }

    function Ze(ff, tf) {
      return Rb((ff = me(ff)).getUTCFullYear() % 100, tf, 2)
    }

    function xe(ff, tf) {
      return Rb(ff.getUTCFullYear() % 1e4, tf, 4)
    }

    function ie(ff, tf) {
      var If = ff.getUTCDay();
      return Rb((ff = If >= 4 || 0 === If ? Db(ff) : Db.ceil(ff)).getUTCFullYear() % 1e4, tf, 4)
    }

    function Me() {
      return "+0000"
    }

    function We() {
      return "%"
    }

    function qe(ff) {
      return +ff
    }

    function ge(ff) {
      return Math.floor(+ff / 1e3)
    }

    function pe(ff) {
      return new Date(ff)
    }

    function Fe(ff) {
      return ff instanceof Date ? +ff : +new Date(+ff)
    }

    function He(ff, tf, If, bf, ef, Lf, nf, Ef, af, df) {
      var sf = At(),
        Df = sf.invert,
        zf = sf.domain,
        uf = df(".%L"),
        Xf = df(":%S"),
        of = df("%I:%M"),
        Cf = df("%I %p"),
        wf = df("%a %d"),
        Uf = df("%b %d"),
        Jf = df("%B"),
        rf = df("%Y");

      function Tf(ff) {
        return (af(ff) < ff ? uf : Ef(ff) < ff ? Xf : nf(ff) < ff ? of : Lf(ff) < ff ? Cf : bf(ff) < ff ? ef(ff) < ff ? wf : Uf : If(ff) < ff ? Jf : rf)(ff)
      }
      return sf.invert = function(ff) {
        return new Date(Df(ff))
      }, sf.domain = function(ff) {
        return arguments.length ? zf(Array.from(ff, Fe)) : zf().map(pe)
      }, sf.ticks = function(tf) {
        var If = zf();
        return ff(If[0], If[If.length - 1], null == tf ? 10 : tf)
      }, sf.tickFormat = function(ff, tf) {
        return null == tf ? Tf : df(tf)
      }, sf.nice = function(ff) {
        var If = zf();
        return ff && "function" === typeof ff.range || (ff = tf(If[0], If[If.length - 1], null == ff ? 10 : ff)), ff ? zf(Ht(If, ff)) : sf
      }, sf.copy = function() {
        return Qt(sf, He(ff, tf, If, bf, ef, Lf, nf, Ef, af, df))
      }, sf
    }

    function fL() {
      return Vt.f.apply(He(Tb, Ob, Cb, Xb, fb, gI, WI, iI, xI, Qb).domain([new Date(2e3, 0, 1), new Date(2e3, 0, 2)]), arguments)
    }

    function tL() {
      return Vt.f.apply(He(Jb, rb, wb, ob, ab, pI, qI, MI, xI, Yb).domain([Date.UTC(2e3, 0, 1), Date.UTC(2e3, 0, 2)]), arguments)
    }

    function IL() {
      var ff, tf, If, bf, ef, Lf = 0,
        nf = 1,
        Ef = kt,
        af = !1;

      function df(tf) {
        return null == tf || isNaN(tf = +tf) ? ef : Ef(0 === If ? .5 : (tf = (bf(tf) - ff) * If, af ? Math.max(0, Math.min(1, tf)) : tf))
      }

      function sf(ff) {
        return function(tf) {
          var If, bf;
          return arguments.length ? ([If, bf] = tf, Ef = ff(If, bf), df) : [Ef(0), Ef(1)]
        }
      }
      return df.domain = function(ef) {
          return arguments.length ? ([Lf, nf] = ef, ff = bf(Lf = +Lf), tf = bf(nf = +nf), If = ff === tf ? 0 : 1 / (tf - ff), df) : [Lf, nf]
        }, df.clamp = function(ff) {
          return arguments.length ? (af = !!ff, df) : af
        }, df.interpolator = function(ff) {
          return arguments.length ? (Ef = ff, df) : Ef
        }, df.range = sf(Jt), df.rangeRound = sf(rt), df.unknown = function(ff) {
          return arguments.length ? (ef = ff, df) : ef
        },
        function(ef) {
          return bf = ef, ff = ef(Lf), tf = ef(nf), If = ff === tf ? 0 : 1 / (tf - ff), df
        }
    }

    function bL(ff, tf) {
      return tf.domain(ff.domain()).interpolator(ff.interpolator()).clamp(ff.clamp()).unknown(ff.unknown())
    }

    function eL() {
      var ff = gt(IL()(kt));
      return ff.copy = function() {
        return bL(ff, eL())
      }, Vt.b.apply(ff, arguments)
    }

    function LL() {
      var ff = nI(IL()).domain([1, 10]);
      return ff.copy = function() {
        return bL(ff, LL()).base(ff.base())
      }, Vt.b.apply(ff, arguments)
    }

    function nL() {
      var ff = cI(IL());
      return ff.copy = function() {
        return bL(ff, nL()).constant(ff.constant())
      }, Vt.b.apply(ff, arguments)
    }

    function EL() {
      var ff = oI(IL());
      return ff.copy = function() {
        return bL(ff, EL()).exponent(ff.exponent())
      }, Vt.b.apply(ff, arguments)
    }

    function aL() {
      return EL.apply(null, arguments).exponent(.5)
    }

    function dL() {
      var ff = [],
        tf = kt;

      function If(If) {
        if (null != If && !isNaN(If = +If)) return tf((Jf(ff, If, 1) - 1) / (ff.length - 1))
      }
      return If.domain = function(tf) {
        if (!arguments.length) return ff.slice();
        ff = [];
        for (let If of tf) null == If || isNaN(If = +If) || ff.push(If);
        return ff.sort(zf), If
      }, If.interpolator = function(ff) {
        return arguments.length ? (tf = ff, If) : tf
      }, If.range = function() {
        return ff.map(((If, bf) => tf(bf / (ff.length - 1))))
      }, If.quantiles = function(tf) {
        return Array.from({
          length: tf + 1
        }, ((If, bf) => BI(ff, bf / tf)))
      }, If.copy = function() {
        return dL(tf).domain(ff)
      }, Vt.b.apply(If, arguments)
    }

    function cL() {
      var ff, tf, If, bf, ef, Lf, nf, Ef = 0,
        af = .5,
        df = 1,
        sf = 1,
        Df = kt,
        zf = !1;

      function uf(ff) {
        return isNaN(ff = +ff) ? nf : (ff = .5 + ((ff = +Lf(ff)) - tf) * (sf * ff < sf * tf ? bf : ef), Df(zf ? Math.max(0, Math.min(1, ff)) : ff))
      }

      function Xf(ff) {
        return function(tf) {
          var If, bf, ef;
          return arguments.length ? ([If, bf, ef] = tf, Df = function(ff, tf) {
            void 0 === tf && (tf = ff, ff = Jt);
            for (var If = 0, bf = tf.length - 1, ef = tf[0], Lf = new Array(bf < 0 ? 0 : bf); If < bf;) Lf[If] = ff(ef, ef = tf[++If]);
            return function(ff) {
              var tf = Math.max(0, Math.min(bf - 1, Math.floor(ff *= bf)));
              return Lf[tf](ff - tf)
            }
          }(ff, [If, bf, ef]), uf) : [Df(0), Df(.5), Df(1)]
        }
      }
      return uf.domain = function(nf) {
          return arguments.length ? ([Ef, af, df] = nf, ff = Lf(Ef = +Ef), tf = Lf(af = +af), If = Lf(df = +df), bf = ff === tf ? 0 : .5 / (tf - ff), ef = tf === If ? 0 : .5 / (If - tf), sf = tf < ff ? -1 : 1, uf) : [Ef, af, df]
        }, uf.clamp = function(ff) {
          return arguments.length ? (zf = !!ff, uf) : zf
        }, uf.interpolator = function(ff) {
          return arguments.length ? (Df = ff, uf) : Df
        }, uf.range = Xf(Jt), uf.rangeRound = Xf(rt), uf.unknown = function(ff) {
          return arguments.length ? (nf = ff, uf) : nf
        },
        function(nf) {
          return Lf = nf, ff = nf(Ef), tf = nf(af), If = nf(df), bf = ff === tf ? 0 : .5 / (tf - ff), ef = tf === If ? 0 : .5 / (If - tf), sf = tf < ff ? -1 : 1, uf
        }
    }

    function sL() {
      var ff = gt(cL()(kt));
      return ff.copy = function() {
        return bL(ff, sL())
      }, Vt.b.apply(ff, arguments)
    }

    function DL() {
      var ff = nI(cL()).domain([.1, 1, 10]);
      return ff.copy = function() {
        return bL(ff, DL()).base(ff.base())
      }, Vt.b.apply(ff, arguments)
    }

    function zL() {
      var ff = cI(cL());
      return ff.copy = function() {
        return bL(ff, zL()).constant(ff.constant())
      }, Vt.b.apply(ff, arguments)
    }

    function uL() {
      var ff = oI(cL());
      return ff.copy = function() {
        return bL(ff, uL()).exponent(ff.exponent())
      }, Vt.b.apply(ff, arguments)
    }

    function XL() {
      return uL.apply(null, arguments).exponent(.5)
    }

    function oL(ff, tf) {
      if ((ef = ff.length) > 1)
        for (var If, bf, ef, Lf = 1, nf = ff[tf[0]], Ef = nf.length; Lf < ef; ++Lf)
          for (bf = nf, nf = ff[tf[Lf]], If = 0; If < Ef; ++If) nf[If][1] += nf[If][0] = isNaN(bf[If][1]) ? bf[If][0] : bf[If][1]
    }! function(ff) {
      Bb = function(ff) {
        var tf = ff.dateTime,
          If = ff.date,
          bf = ff.time,
          ef = ff.periods,
          Lf = ff.days,
          nf = ff.shortDays,
          Ef = ff.months,
          af = ff.shortMonths,
          df = yb(ef),
          sf = mb(ef),
          Df = yb(Lf),
          zf = mb(Lf),
          uf = yb(nf),
          Xf = mb(nf),
          of = yb(Ef),
          Cf = mb(Ef),
          wf = yb(af),
          Uf = mb(af),
          Jf = {
            a: function(ff) {
              return nf[ff.getDay()]
            },
            A: function(ff) {
              return Lf[ff.getDay()]
            },
            b: function(ff) {
              return af[ff.getMonth()]
            },
            B: function(ff) {
              return Ef[ff.getMonth()]
            },
            c: null,
            d: ne,
            e: ne,
            f: se,
            g: Te,
            G: ke,
            H: Ee,
            I: ae,
            j: de,
            L: ce,
            m: De,
            M: ze,
            p: function(ff) {
              return ef[+(ff.getHours() >= 12)]
            },
            q: function(ff) {
              return 1 + ~~(ff.getMonth() / 3)
            },
            Q: qe,
            s: ge,
            S: ue,
            u: Xe,
            U: oe,
            V: we,
            w: Ue,
            W: Je,
            x: null,
            X: null,
            y: re,
            Y: Oe,
            Z: Ke,
            "%": We
          },
          rf = {
            a: function(ff) {
              return nf[ff.getUTCDay()]
            },
            A: function(ff) {
              return Lf[ff.getUTCDay()]
            },
            b: function(ff) {
              return af[ff.getUTCMonth()]
            },
            B: function(ff) {
              return Ef[ff.getUTCMonth()]
            },
            c: null,
            d: le,
            e: le,
            f: Se,
            g: Ze,
            G: ie,
            H: Be,
            I: Qe,
            j: Ye,
            L: Ae,
            m: Ve,
            M: je,
            p: function(ff) {
              return ef[+(ff.getUTCHours() >= 12)]
            },
            q: function(ff) {
              return 1 + ~~(ff.getUTCMonth() / 3)
            },
            Q: qe,
            s: ge,
            S: Re,
            u: Pe,
            U: ye,
            V: he,
            w: ve,
            W: Ne,
            x: null,
            X: null,
            y: Ge,
            Y: xe,
            Z: Me,
            "%": We
          },
          Tf = {
            a: function(ff, tf, If) {
              var bf = uf.exec(tf.slice(If));
              return bf ? (ff.w = Xf.get(bf[0].toLowerCase()), If + bf[0].length) : -1
            },
            A: function(ff, tf, If) {
              var bf = Df.exec(tf.slice(If));
              return bf ? (ff.w = zf.get(bf[0].toLowerCase()), If + bf[0].length) : -1
            },
            b: function(ff, tf, If) {
              var bf = wf.exec(tf.slice(If));
              return bf ? (ff.m = Uf.get(bf[0].toLowerCase()), If + bf[0].length) : -1
            },
            B: function(ff, tf, If) {
              var bf = of.exec(tf.slice(If));
              return bf ? (ff.m = Cf.get(bf[0].toLowerCase()), If + bf[0].length) : -1
            },
            c: function(ff, If, bf) {
              return Kf(ff, tf, If, bf)
            },
            d: gb,
            e: gb,
            f: Ie,
            g: ib,
            G: xb,
            H: Fb,
            I: Fb,
            j: pb,
            L: te,
            m: qb,
            M: Hb,
            p: function(ff, tf, If) {
              var bf = df.exec(tf.slice(If));
              return bf ? (ff.p = sf.get(bf[0].toLowerCase()), If + bf[0].length) : -1
            },
            q: Wb,
            Q: ee,
            s: Le,
            S: fe,
            u: vb,
            U: Nb,
            V: Gb,
            w: hb,
            W: Zb,
            x: function(ff, tf, bf) {
              return Kf(ff, If, tf, bf)
            },
            X: function(ff, tf, If) {
              return Kf(ff, bf, tf, If)
            },
            y: ib,
            Y: xb,
            Z: Mb,
            "%": be
          };

        function Of(ff, tf) {
          return function(If) {
            var bf, ef, Lf, nf = [],
              Ef = -1,
              af = 0,
              df = ff.length;
            for (If instanceof Date || (If = new Date(+If)); ++Ef < df;) 37 === ff.charCodeAt(Ef) && (nf.push(ff.slice(af, Ef)), null != (ef = Ab[bf = ff.charAt(++Ef)]) ? bf = ff.charAt(++Ef) : ef = "e" === bf ? " " : "0", (Lf = tf[bf]) && (bf = Lf(If, ef)), nf.push(bf), af = Ef + 1);
            return nf.push(ff.slice(af, Ef)), nf.join("")
          }
        }

        function kf(ff, tf) {
          return function(If) {
            var bf, ef, Lf = lb(1900, void 0, 1);
            if (Kf(Lf, ff, If += "", 0) != If.length) return null;
            if ("Q" in Lf) return new Date(Lf.Q);
            if ("s" in Lf) return new Date(1e3 * Lf.s + ("L" in Lf ? Lf.L : 0));
            if (tf && !("Z" in Lf) && (Lf.Z = 0), "p" in Lf && (Lf.H = Lf.H % 12 + 12 * Lf.p), void 0 === Lf.m && (Lf.m = "q" in Lf ? Lf.q : 0), "V" in Lf) {
              if (Lf.V < 1 || Lf.V > 53) return null;
              "w" in Lf || (Lf.w = 1), "Z" in Lf ? (ef = (bf = Kb(lb(Lf.y, 0, 1))).getUTCDay(), bf = ef > 4 || 0 === ef ? db.ceil(bf) : db(bf), bf = pI.offset(bf, 7 * (Lf.V - 1)), Lf.y = bf.getUTCFullYear(), Lf.m = bf.getUTCMonth(), Lf.d = bf.getUTCDate() + (Lf.w + 6) % 7) : (ef = (bf = kb(lb(Lf.y, 0, 1))).getDay(), bf = ef > 4 || 0 === ef ? tb.ceil(bf) : tb(bf), bf = gI.offset(bf, 7 * (Lf.V - 1)), Lf.y = bf.getFullYear(), Lf.m = bf.getMonth(), Lf.d = bf.getDate() + (Lf.w + 6) % 7)
            } else("W" in Lf || "U" in Lf) && ("w" in Lf || (Lf.w = "u" in Lf ? Lf.u % 7 : "W" in Lf ? 1 : 0), ef = "Z" in Lf ? Kb(lb(Lf.y, 0, 1)).getUTCDay() : kb(lb(Lf.y, 0, 1)).getDay(), Lf.m = 0, Lf.d = "W" in Lf ? (Lf.w + 6) % 7 + 7 * Lf.W - (ef + 5) % 7 : Lf.w + 7 * Lf.U - (ef + 6) % 7);
            return "Z" in Lf ? (Lf.H += Lf.Z / 100 | 0, Lf.M += Lf.Z % 100, Kb(Lf)) : kb(Lf)
          }
        }

        function Kf(ff, tf, If, bf) {
          for (var ef, Lf, nf = 0, Ef = tf.length, af = If.length; nf < Ef;) {
            if (bf >= af) return -1;
            if (37 === (ef = tf.charCodeAt(nf++))) {
              if (ef = tf.charAt(nf++), !(Lf = Tf[ef in Ab ? tf.charAt(nf++) : ef]) || (bf = Lf(ff, If, bf)) < 0) return -1
            } else if (ef != If.charCodeAt(bf++)) return -1
          }
          return bf
        }
        return Jf.x = Of(If, Jf), Jf.X = Of(bf, Jf), Jf.c = Of(tf, Jf), rf.x = Of(If, rf), rf.X = Of(bf, rf), rf.c = Of(tf, rf), {
          format: function(ff) {
            var tf = Of(ff += "", Jf);
            return tf.toString = function() {
              return ff
            }, tf
          },
          parse: function(ff) {
            var tf = kf(ff += "", !1);
            return tf.toString = function() {
              return ff
            }, tf
          },
          utcFormat: function(ff) {
            var tf = Of(ff += "", rf);
            return tf.toString = function() {
              return ff
            }, tf
          },
          utcParse: function(ff) {
            var tf = kf(ff += "", !0);
            return tf.toString = function() {
              return ff
            }, tf
          }
        }
      }(ff), Qb = Bb.format, Bb.parse, Yb = Bb.utcFormat, Bb.utcParse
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
    var CL = If(8360),
      wL = If(8236);

    function UL(ff) {
      for (var tf = ff.length, If = new Array(tf); --tf >= 0;) If[tf] = tf;
      return If
    }

    function JL(ff, tf) {
      return ff[tf]
    }

    function rL(ff) {
      const tf = [];
      return tf.key = ff, tf
    }
    var TL = If(8296),
      OL = If.n(TL),
      kL = If(8315),
      KL = If.n(kL),
      lL = If(7564),
      BL = If.n(lL),
      QL = If(7419),
      YL = If.n(QL),
      AL = If(7320),
      SL = If.n(AL),
      VL = If(7341),
      jL = If.n(VL),
      RL = If(8329),
      PL = If.n(RL),
      yL = If(7332),
      mL = If.n(yL),
      hL = If(8199),
      vL = If.n(hL),
      NL = If(8341),
      GL = If.n(NL),
      ZL = If(7662),
      xL = If.n(ZL),
      iL = If(8346),
      ML = If.n(iL);

    function WL(ff) {
      return function(ff) {
        if (Array.isArray(ff)) return qL(ff)
      }(ff) || function(ff) {
        if ("undefined" !== typeof Symbol && Symbol.iterator in Object(ff)) return Array.from(ff)
      }(ff) || function(ff, tf) {
        if (!ff) return;
        if ("string" === typeof ff) return qL(ff, tf);
        var If = Object.prototype.toString.call(ff).slice(8, -1);
        "Object" === If && ff.constructor && (If = ff.constructor.name);
        if ("Map" === If || "Set" === If) return Array.from(ff);
        if ("Arguments" === If || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(If)) return qL(ff, tf)
      }(ff) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function qL(ff, tf) {
      (null == tf || tf > ff.length) && (tf = ff.length);
      for (var If = 0, bf = new Array(tf); If < tf; If++) bf[If] = ff[If];
      return bf
    }
    var gL = function(ff) {
        return ff
      },
      pL = {
        "@@functional/placeholder": !0
      },
      FL = function(ff) {
        return ff === pL
      },
      HL = function(ff) {
        return function tf() {
          return 0 === arguments.length || 1 === arguments.length && FL(arguments.length <= 0 ? void 0 : arguments[0]) ? tf : ff.apply(void 0, arguments)
        }
      },
      fn = function ff(tf, If) {
        return 1 === tf ? If : HL((function() {
          for (var bf = arguments.length, ef = new Array(bf), Lf = 0; Lf < bf; Lf++) ef[Lf] = arguments[Lf];
          var nf = ef.filter((function(ff) {
            return ff !== pL
          })).length;
          return nf >= tf ? If.apply(void 0, ef) : ff(tf - nf, HL((function() {
            for (var ff = arguments.length, tf = new Array(ff), bf = 0; bf < ff; bf++) tf[bf] = arguments[bf];
            var Lf = ef.map((function(ff) {
              return FL(ff) ? tf.shift() : ff
            }));
            return If.apply(void 0, WL(Lf).concat(tf))
          })))
        }))
      },
      tn = function(ff) {
        return fn(ff.length, ff)
      },
      In = function(ff, tf) {
        for (var If = [], bf = ff; bf < tf; ++bf) If[bf - ff] = bf;
        return If
      },
      bn = tn((function(ff, tf) {
        return Array.isArray(tf) ? tf.map(ff) : Object.keys(tf).map((function(ff) {
          return tf[ff]
        })).map(ff)
      })),
      en = function() {
        for (var ff = arguments.length, tf = new Array(ff), If = 0; If < ff; If++) tf[If] = arguments[If];
        if (!tf.length) return gL;
        var bf = tf.reverse(),
          ef = bf[0],
          Lf = bf.slice(1);
        return function() {
          return Lf.reduce((function(ff, tf) {
            return tf(ff)
          }), ef.apply(void 0, arguments))
        }
      },
      Ln = function(ff) {
        return Array.isArray(ff) ? ff.reverse() : ff.split("").reverse.join("")
      },
      nn = function(ff) {
        var tf = null,
          If = null;
        return function() {
          for (var bf = arguments.length, ef = new Array(bf), Lf = 0; Lf < bf; Lf++) ef[Lf] = arguments[Lf];
          return tf && ef.every((function(ff, If) {
            return ff === tf[If]
          })) ? If : (tf = ef, If = ff.apply(void 0, ef))
        }
      };
    const En = {
      rangeStep: function(ff, tf, If) {
        for (var bf = new(ML())(ff), ef = 0, Lf = []; bf.lt(tf) && ef < 1e5;) Lf.push(bf.toNumber()), bf = bf.add(If), ef++;
        return Lf
      },
      getDigitCount: function(ff) {
        return 0 === ff ? 1 : Math.floor(new(ML())(ff).abs().log(10).toNumber()) + 1
      },
      interpolateNumber: tn((function(ff, tf, If) {
        var bf = +ff;
        return bf + If * (+tf - bf)
      })),
      uninterpolateNumber: tn((function(ff, tf, If) {
        var bf = tf - +ff;
        return (If - ff) / (bf = bf || 1 / 0)
      })),
      uninterpolateTruncation: tn((function(ff, tf, If) {
        var bf = tf - +ff;
        return bf = bf || 1 / 0, Math.max(0, Math.min(1, (If - ff) / bf))
      }))
    };

    function an(ff) {
      return function(ff) {
        if (Array.isArray(ff)) return sn(ff)
      }(ff) || function(ff) {
        if ("undefined" !== typeof Symbol && Symbol.iterator in Object(ff)) return Array.from(ff)
      }(ff) || cn(ff) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function dn(ff, tf) {
      return function(ff) {
        if (Array.isArray(ff)) return ff
      }(ff) || function(ff, tf) {
        if ("undefined" === typeof Symbol || !(Symbol.iterator in Object(ff))) return;
        var If = [],
          bf = !0,
          ef = !1,
          Lf = void 0;
        try {
          for (var nf, Ef = ff[Symbol.iterator](); !(bf = (nf = Ef.next()).done) && (If.push(nf.value), !tf || If.length !== tf); bf = !0);
        } catch (af) {
          ef = !0, Lf = af
        } finally {
          try {
            bf || null == Ef.return || Ef.return()
          } finally {
            if (ef) throw Lf
          }
        }
        return If
      }(ff, tf) || cn(ff, tf) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function cn(ff, tf) {
      if (ff) {
        if ("string" === typeof ff) return sn(ff, tf);
        var If = Object.prototype.toString.call(ff).slice(8, -1);
        return "Object" === If && ff.constructor && (If = ff.constructor.name), "Map" === If || "Set" === If ? Array.from(ff) : "Arguments" === If || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(If) ? sn(ff, tf) : void 0
      }
    }

    function sn(ff, tf) {
      (null == tf || tf > ff.length) && (tf = ff.length);
      for (var If = 0, bf = new Array(tf); If < tf; If++) bf[If] = ff[If];
      return bf
    }

    function Dn(ff) {
      var tf = dn(ff, 2),
        If = tf[0],
        bf = tf[1],
        ef = If,
        Lf = bf;
      return If > bf && (ef = bf, Lf = If), [ef, Lf]
    }

    function zn(ff, tf, If) {
      if (ff.lte(0)) return new(ML())(0);
      var bf = En.getDigitCount(ff.toNumber()),
        ef = new(ML())(10).pow(bf),
        Lf = ff.div(ef),
        nf = 1 !== bf ? .05 : .1,
        Ef = new(ML())(Math.ceil(Lf.div(nf).toNumber())).add(If).mul(nf).mul(ef);
      return tf ? Ef : new(ML())(Math.ceil(Ef))
    }

    function un(ff, tf, If) {
      var bf = 1,
        ef = new(ML())(ff);
      if (!ef.isint() && If) {
        var Lf = Math.abs(ff);
        Lf < 1 ? (bf = new(ML())(10).pow(En.getDigitCount(ff) - 1), ef = new(ML())(Math.floor(ef.div(bf).toNumber())).mul(bf)) : Lf > 1 && (ef = new(ML())(Math.floor(ff)))
      } else 0 === ff ? ef = new(ML())(Math.floor((tf - 1) / 2)) : If || (ef = new(ML())(Math.floor(ff)));
      var nf = Math.floor((tf - 1) / 2);
      return en(bn((function(ff) {
        return ef.add(new(ML())(ff - nf).mul(bf)).toNumber()
      })), In)(0, tf)
    }

    function Xn(ff, tf, If, bf) {
      var ef = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      if (!Number.isFinite((tf - ff) / (If - 1))) return {
        step: new(ML())(0),
        tickMin: new(ML())(0),
        tickMax: new(ML())(0)
      };
      var Lf, nf = zn(new(ML())(tf).sub(ff).div(If - 1), bf, ef);
      Lf = ff <= 0 && tf >= 0 ? new(ML())(0) : (Lf = new(ML())(ff).add(tf).div(2)).sub(new(ML())(Lf).mod(nf));
      var Ef = Math.ceil(Lf.sub(ff).div(nf).toNumber()),
        af = Math.ceil(new(ML())(tf).sub(Lf).div(nf).toNumber()),
        df = Ef + af + 1;
      return df > If ? Xn(ff, tf, If, bf, ef + 1) : (df < If && (af = tf > 0 ? af + (If - df) : af, Ef = tf > 0 ? Ef : Ef + (If - df)), {
        step: nf,
        tickMin: Lf.sub(new(ML())(Ef).mul(nf)),
        tickMax: Lf.add(new(ML())(af).mul(nf))
      })
    }
    var Cn = nn((function(ff) {
        var tf = dn(ff, 2),
          If = tf[0],
          bf = tf[1],
          ef = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6,
          Lf = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          nf = Math.max(ef, 2),
          Ef = dn(Dn([If, bf]), 2),
          af = Ef[0],
          df = Ef[1];
        if (af === -1 / 0 || df === 1 / 0) {
          var sf = df === 1 / 0 ? [af].concat(an(In(0, ef - 1).map((function() {
            return 1 / 0
          })))) : [].concat(an(In(0, ef - 1).map((function() {
            return -1 / 0
          }))), [df]);
          return If > bf ? Ln(sf) : sf
        }
        if (af === df) return un(af, ef, Lf);
        var Df = Xn(af, df, nf, Lf),
          zf = Df.step,
          uf = Df.tickMin,
          Xf = Df.tickMax,
          of = En.rangeStep(uf, Xf.add(new(ML())(.1).mul(zf)), zf);
        return If > bf ? Ln(of) : of
      })),
      wn = (nn((function(ff) {
        var tf = dn(ff, 2),
          If = tf[0],
          bf = tf[1],
          ef = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6,
          Lf = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          nf = Math.max(ef, 2),
          Ef = dn(Dn([If, bf]), 2),
          af = Ef[0],
          df = Ef[1];
        if (af === -1 / 0 || df === 1 / 0) return [If, bf];
        if (af === df) return un(af, ef, Lf);
        var sf = zn(new(ML())(df).sub(af).div(nf - 1), Lf, 0),
          Df = en(bn((function(ff) {
            return new(ML())(af).add(new(ML())(ff).mul(sf)).toNumber()
          })), In)(0, nf).filter((function(ff) {
            return ff >= af && ff <= df
          }));
        return If > bf ? Ln(Df) : Df
      })), nn((function(ff, tf) {
        var If = dn(ff, 2),
          bf = If[0],
          ef = If[1],
          Lf = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          nf = dn(Dn([bf, ef]), 2),
          Ef = nf[0],
          af = nf[1];
        if (Ef === -1 / 0 || af === 1 / 0) return [bf, ef];
        if (Ef === af) return [Ef];
        var df = Math.max(tf, 2),
          sf = zn(new(ML())(af).sub(Ef).div(df - 1), Lf, 0),
          Df = [].concat(an(En.rangeStep(new(ML())(Ef), new(ML())(af).sub(new(ML())(.99).mul(sf)), sf)), [af]);
        return bf > ef ? Ln(Df) : Df
      }))),
      Un = If(8350),
      Jn = If(7313),
      rn = If(7579),
      Tn = If(8356);

    function On(ff) {
      return On = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ff) {
        return typeof ff
      } : function(ff) {
        return ff && "function" == typeof Symbol && ff.constructor === Symbol && ff !== Symbol.prototype ? "symbol" : typeof ff
      }, On(ff)
    }

    function kn(ff) {
      return function(ff) {
        if (Array.isArray(ff)) return Kn(ff)
      }(ff) || function(ff) {
        if ("undefined" !== typeof Symbol && null != ff[Symbol.iterator] || null != ff["@@iterator"]) return Array.from(ff)
      }(ff) || function(ff, tf) {
        if (!ff) return;
        if ("string" === typeof ff) return Kn(ff, tf);
        var If = Object.prototype.toString.call(ff).slice(8, -1);
        "Object" === If && ff.constructor && (If = ff.constructor.name);
        if ("Map" === If || "Set" === If) return Array.from(ff);
        if ("Arguments" === If || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(If)) return Kn(ff, tf)
      }(ff) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Kn(ff, tf) {
      (null == tf || tf > ff.length) && (tf = ff.length);
      for (var If = 0, bf = new Array(tf); If < tf; If++) bf[If] = ff[If];
      return bf
    }

    function Bn(ff, tf) {
      var If = Object.keys(ff);
      if (Object.getOwnPropertySymbols) {
        var bf = Object.getOwnPropertySymbols(ff);
        tf && (bf = bf.filter((function(tf) {
          return Object.getOwnPropertyDescriptor(ff, tf).enumerable
        }))), If.push.apply(If, bf)
      }
      return If
    }

    function Qn(ff) {
      for (var tf = 1; tf < arguments.length; tf++) {
        var If = null != arguments[tf] ? arguments[tf] : {};
        tf % 2 ? Bn(Object(If), !0).forEach((function(tf) {
          Yn(ff, tf, If[tf])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ff, Object.getOwnPropertyDescriptors(If)) : Bn(Object(If)).forEach((function(tf) {
          Object.defineProperty(ff, tf, Object.getOwnPropertyDescriptor(If, tf))
        }))
      }
      return ff
    }

    function Yn(ff, tf, If) {
      return (tf = function(ff) {
        var tf = function(ff, tf) {
          if ("object" != On(ff) || !ff) return ff;
          var If = ff[Symbol.toPrimitive];
          if (void 0 !== If) {
            var bf = If.call(ff, tf || "default");
            if ("object" != On(bf)) return bf;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === tf ? String : Number)(ff)
        }(ff, "string");
        return "symbol" == On(tf) ? tf : tf + ""
      }(tf)) in ff ? Object.defineProperty(ff, tf, {
        value: If,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ff[tf] = If, ff
    }

    function An(ff, tf, If) {
      return BL()(ff) || BL()(tf) ? If : (0, Jn.y)(tf) ? jL()(ff, tf, If) : YL()(tf) ? tf(ff) : If
    }

    function Sn(ff, tf, If, bf) {
      var ef = PL()(ff, (function(ff) {
        return An(ff, tf)
      }));
      if ("number" === If) {
        var Lf = ef.filter((function(ff) {
          return (0, Jn.B)(ff) || parseFloat(ff)
        }));
        return Lf.length ? [KL()(Lf), OL()(Lf)] : [1 / 0, -1 / 0]
      }
      return (bf ? ef.filter((function(ff) {
        return !BL()(ff)
      })) : ef).map((function(ff) {
        return (0, Jn.y)(ff) || ff instanceof Date ? ff : ""
      }))
    }
    var Vn = function(ff) {
        var tf, If = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          bf = arguments.length > 2 ? arguments[2] : void 0,
          ef = arguments.length > 3 ? arguments[3] : void 0,
          Lf = -1,
          nf = null !== (tf = null === If || void 0 === If ? void 0 : If.length) && void 0 !== tf ? tf : 0;
        if (nf <= 1) return 0;
        if (ef && "angleAxis" === ef.axisType && Math.abs(Math.abs(ef.range[1] - ef.range[0]) - 360) <= 1e-6)
          for (var Ef = ef.range, af = 0; af < nf; af++) {
            var df = af > 0 ? bf[af - 1].coordinate : bf[nf - 1].coordinate,
              sf = bf[af].coordinate,
              Df = af >= nf - 1 ? bf[0].coordinate : bf[af + 1].coordinate,
              zf = void 0;
            if ((0, Jn.D)(sf - df) !== (0, Jn.D)(Df - sf)) {
              var uf = [];
              if ((0, Jn.D)(Df - sf) === (0, Jn.D)(Ef[1] - Ef[0])) {
                zf = Df;
                var Xf = sf + Ef[1] - Ef[0];
                uf[0] = Math.min(Xf, (Xf + df) / 2), uf[1] = Math.max(Xf, (Xf + df) / 2)
              } else {
                zf = df;
                var of = Df + Ef[1] - Ef[0];
                uf[0] = Math.min(sf, (of + sf) / 2), uf[1] = Math.max(sf, (of + sf) / 2)
              }
              var Cf = [Math.min(sf, (zf + sf) / 2), Math.max(sf, (zf + sf) / 2)];
              if (ff > Cf[0] && ff <= Cf[1] || ff >= uf[0] && ff <= uf[1]) {
                Lf = bf[af].index;
                break
              }
            } else {
              var wf = Math.min(df, Df),
                Uf = Math.max(df, Df);
              if (ff > (wf + sf) / 2 && ff <= (Uf + sf) / 2) {
                Lf = bf[af].index;
                break
              }
            }
          } else
            for (var Jf = 0; Jf < nf; Jf++)
              if (0 === Jf && ff <= (If[Jf].coordinate + If[Jf + 1].coordinate) / 2 || Jf > 0 && Jf < nf - 1 && ff > (If[Jf].coordinate + If[Jf - 1].coordinate) / 2 && ff <= (If[Jf].coordinate + If[Jf + 1].coordinate) / 2 || Jf === nf - 1 && ff > (If[Jf].coordinate + If[Jf - 1].coordinate) / 2) {
                Lf = If[Jf].index;
                break
              } return Lf
      },
      jn = function(ff) {
        var tf, If, bf = ff.type.displayName,
          ef = null !== (tf = ff.type) && void 0 !== tf && tf.defaultProps ? Qn(Qn({}, ff.type.defaultProps), ff.props) : ff.props,
          Lf = ef.stroke,
          nf = ef.fill;
        switch (bf) {
          case "Line":
            If = Lf;
            break;
          case "Area":
          case "Radar":
            If = Lf && "none" !== Lf ? Lf : nf;
            break;
          default:
            If = nf
        }
        return If
      },
      Rn = function(ff) {
        var tf = ff.barSize,
          If = ff.totalSize,
          bf = ff.stackGroups,
          ef = void 0 === bf ? {} : bf;
        if (!ef) return {};
        for (var Lf = {}, nf = Object.keys(ef), Ef = 0, af = nf.length; Ef < af; Ef++)
          for (var df = ef[nf[Ef]].stackGroups, sf = Object.keys(df), Df = 0, zf = sf.length; Df < zf; Df++) {
            var uf = df[sf[Df]],
              Xf = uf.items,
              of = uf.cateAxisId,
              Cf = Xf.filter((function(ff) {
                return (0, rn.m)(ff.type).indexOf("Bar") >= 0
              }));
            if (Cf && Cf.length) {
              var wf = Cf[0].type.defaultProps,
                Uf = void 0 !== wf ? Qn(Qn({}, wf), Cf[0].props) : Cf[0].props,
                Jf = Uf.barSize,
                rf = Uf[of];
              Lf[rf] || (Lf[rf] = []);
              var Tf = BL()(Jf) ? tf : Jf;
              Lf[rf].push({
                item: Cf[0],
                stackList: Cf.slice(1),
                barSize: BL()(Tf) ? void 0 : (0, Jn.p)(Tf, If, 0)
              })
            }
          }
        return Lf
      },
      Pn = function(ff) {
        var tf = ff.barGap,
          If = ff.barCategoryGap,
          bf = ff.bandSize,
          ef = ff.sizeList,
          Lf = void 0 === ef ? [] : ef,
          nf = ff.maxBarSize,
          Ef = Lf.length;
        if (Ef < 1) return null;
        var af, df = (0, Jn.p)(tf, bf, 0, !0),
          sf = [];
        if (Lf[0].barSize === +Lf[0].barSize) {
          var Df = !1,
            zf = bf / Ef,
            uf = Lf.reduce((function(ff, tf) {
              return ff + tf.barSize || 0
            }), 0);
          (uf += (Ef - 1) * df) >= bf && (uf -= (Ef - 1) * df, df = 0), uf >= bf && zf > 0 && (Df = !0, uf = Ef * (zf *= .9));
          var Xf = {
            offset: ((bf - uf) / 2 | 0) - df,
            size: 0
          };
          af = Lf.reduce((function(ff, tf) {
            var If = {
                item: tf.item,
                position: {
                  offset: Xf.offset + Xf.size + df,
                  size: Df ? zf : tf.barSize
                }
              },
              bf = [].concat(kn(ff), [If]);
            return Xf = bf[bf.length - 1].position, tf.stackList && tf.stackList.length && tf.stackList.forEach((function(ff) {
              bf.push({
                item: ff,
                position: Xf
              })
            })), bf
          }), sf)
        } else {
          var of = (0, Jn.p)(If, bf, 0, !0);
          bf - 2 * of - (Ef - 1) * df <= 0 && (df = 0);
          var Cf = (bf - 2 * of - (Ef - 1) * df) / Ef;
          Cf > 1 && (Cf >>= 0);
          var wf = nf === +nf ? Math.min(Cf, nf) : Cf;
          af = Lf.reduce((function(ff, tf, If) {
            var bf = [].concat(kn(ff), [{
              item: tf.item,
              position: {
                offset: of + (Cf + df) * If + (Cf - wf) / 2,
                size: wf
              }
            }]);
            return tf.stackList && tf.stackList.length && tf.stackList.forEach((function(ff) {
              bf.push({
                item: ff,
                position: bf[bf.length - 1].position
              })
            })), bf
          }), sf)
        }
        return af
      },
      yn = function(ff, tf, If, bf) {
        var ef = If.children,
          Lf = If.width,
          nf = If.margin,
          Ef = Lf - (nf.left || 0) - (nf.right || 0),
          af = (0, Tn.b)({
            children: ef,
            legendWidth: Ef
          });
        if (af) {
          var df = bf || {},
            sf = df.width,
            Df = df.height,
            zf = af.align,
            uf = af.verticalAlign,
            Xf = af.layout;
          if (("vertical" === Xf || "horizontal" === Xf && "middle" === uf) && "center" !== zf && (0, Jn.B)(ff[zf])) return Qn(Qn({}, ff), {}, Yn({}, zf, ff[zf] + (sf || 0)));
          if (("horizontal" === Xf || "vertical" === Xf && "center" === zf) && "middle" !== uf && (0, Jn.B)(ff[uf])) return Qn(Qn({}, ff), {}, Yn({}, uf, ff[uf] + (Df || 0)))
        }
        return ff
      },
      mn = function(ff, tf, If, bf, ef) {
        var Lf = tf.props.children,
          nf = (0, rn.f)(Lf, Un.d).filter((function(ff) {
            return function(ff, tf, If) {
              return !!BL()(tf) || ("horizontal" === ff ? "yAxis" === tf : "vertical" === ff || "x" === If ? "xAxis" === tf : "y" !== If || "yAxis" === tf)
            }(bf, ef, ff.props.direction)
          }));
        if (nf && nf.length) {
          var Ef = nf.map((function(ff) {
            return ff.props.dataKey
          }));
          return ff.reduce((function(ff, tf) {
            var bf = An(tf, If);
            if (BL()(bf)) return ff;
            var ef = Array.isArray(bf) ? [KL()(bf), OL()(bf)] : [bf, bf],
              Lf = Ef.reduce((function(ff, If) {
                var bf = An(tf, If, 0),
                  Lf = ef[0] - Math.abs(Array.isArray(bf) ? bf[0] : bf),
                  nf = ef[1] + Math.abs(Array.isArray(bf) ? bf[1] : bf);
                return [Math.min(Lf, ff[0]), Math.max(nf, ff[1])]
              }), [1 / 0, -1 / 0]);
            return [Math.min(Lf[0], ff[0]), Math.max(Lf[1], ff[1])]
          }), [1 / 0, -1 / 0])
        }
        return null
      },
      hn = function(ff, tf, If, bf, ef) {
        var Lf = tf.map((function(tf) {
          return mn(ff, tf, If, ef, bf)
        })).filter((function(ff) {
          return !BL()(ff)
        }));
        return Lf && Lf.length ? Lf.reduce((function(ff, tf) {
          return [Math.min(ff[0], tf[0]), Math.max(ff[1], tf[1])]
        }), [1 / 0, -1 / 0]) : null
      },
      vn = function(ff, tf, If, bf, ef) {
        var Lf = tf.map((function(tf) {
          var Lf = tf.props.dataKey;
          return "number" === If && Lf && mn(ff, tf, Lf, bf) || Sn(ff, Lf, If, ef)
        }));
        if ("number" === If) return Lf.reduce((function(ff, tf) {
          return [Math.min(ff[0], tf[0]), Math.max(ff[1], tf[1])]
        }), [1 / 0, -1 / 0]);
        var nf = {};
        return Lf.reduce((function(ff, tf) {
          for (var If = 0, bf = tf.length; If < bf; If++) nf[tf[If]] || (nf[tf[If]] = !0, ff.push(tf[If]));
          return ff
        }), [])
      },
      Nn = function(ff, tf) {
        return "horizontal" === ff && "xAxis" === tf || "vertical" === ff && "yAxis" === tf || "centric" === ff && "angleAxis" === tf || "radial" === ff && "radiusAxis" === tf
      },
      Gn = function(ff, tf, If, bf) {
        if (bf) return ff.map((function(ff) {
          return ff.coordinate
        }));
        var ef, Lf, nf = ff.map((function(ff) {
          return ff.coordinate === tf && (ef = !0), ff.coordinate === If && (Lf = !0), ff.coordinate
        }));
        return ef || nf.push(tf), Lf || nf.push(If), nf
      },
      Zn = function(ff, tf, If) {
        if (!ff) return null;
        var bf = ff.scale,
          ef = ff.duplicateDomain,
          Lf = ff.type,
          nf = ff.range,
          Ef = "scaleBand" === ff.realScaleType ? bf.bandwidth() / 2 : 2,
          af = (tf || If) && "category" === Lf && bf.bandwidth ? bf.bandwidth() / Ef : 0;
        return af = "angleAxis" === ff.axisType && (null === nf || void 0 === nf ? void 0 : nf.length) >= 2 ? 2 * (0, Jn.D)(nf[0] - nf[1]) * af : af, tf && (ff.ticks || ff.niceTicks) ? (ff.ticks || ff.niceTicks).map((function(ff) {
          var tf = ef ? ef.indexOf(ff) : ff;
          return {
            coordinate: bf(tf) + af,
            value: ff,
            offset: af
          }
        })).filter((function(ff) {
          return !mL()(ff.coordinate)
        })) : ff.isCategorical && ff.categoricalDomain ? ff.categoricalDomain.map((function(ff, tf) {
          return {
            coordinate: bf(ff) + af,
            value: ff,
            index: tf,
            offset: af
          }
        })) : bf.ticks && !If ? bf.ticks(ff.tickCount).map((function(ff) {
          return {
            coordinate: bf(ff) + af,
            value: ff,
            offset: af
          }
        })) : bf.domain().map((function(ff, tf) {
          return {
            coordinate: bf(ff) + af,
            value: ef ? ef[ff] : ff,
            index: tf,
            offset: af
          }
        }))
      },
      xn = new WeakMap,
      Mn = function(ff, tf) {
        if ("function" !== typeof tf) return ff;
        xn.has(ff) || xn.set(ff, new WeakMap);
        var If = xn.get(ff);
        if (If.has(tf)) return If.get(tf);
        var bf = function() {
          ff.apply(void 0, arguments), tf.apply(void 0, arguments)
        };
        return If.set(tf, bf), bf
      },
      Wn = function(ff, tf, If) {
        var Lf = ff.scale,
          nf = ff.type,
          Ef = ff.layout,
          af = ff.axisType;
        if ("auto" === Lf) return "radial" === Ef && "radiusAxis" === af ? {
          scale: ef.e(),
          realScaleType: "band"
        } : "radial" === Ef && "angleAxis" === af ? {
          scale: pt(),
          realScaleType: "linear"
        } : "category" === nf && tf && (tf.indexOf("LineChart") >= 0 || tf.indexOf("AreaChart") >= 0 || tf.indexOf("ComposedChart") >= 0 && !If) ? {
          scale: ef.f(),
          realScaleType: "point"
        } : "category" === nf ? {
          scale: ef.e(),
          realScaleType: "band"
        } : {
          scale: pt(),
          realScaleType: "linear"
        };
        if (SL()(Lf)) {
          var df = "scale".concat(vL()(Lf));
          return {
            scale: (bf[df] || ef.f)(),
            realScaleType: bf[df] ? df : "point"
          }
        }
        return YL()(Lf) ? {
          scale: Lf
        } : {
          scale: ef.f(),
          realScaleType: "point"
        }
      },
      qn = 1e-4,
      gn = function(ff) {
        var tf = ff.domain();
        if (tf && !(tf.length <= 2)) {
          var If = tf.length,
            bf = ff.range(),
            ef = Math.min(bf[0], bf[1]) - qn,
            Lf = Math.max(bf[0], bf[1]) + qn,
            nf = ff(tf[0]),
            Ef = ff(tf[If - 1]);
          (nf < ef || nf > Lf || Ef < ef || Ef > Lf) && ff.domain([tf[0], tf[If - 1]])
        }
      },
      pn = function(ff, tf) {
        if (!ff) return null;
        for (var If = 0, bf = ff.length; If < bf; If++)
          if (ff[If].item === tf) return ff[If].position;
        return null
      },
      Fn = function(ff, tf) {
        if (!tf || 2 !== tf.length || !(0, Jn.B)(tf[0]) || !(0, Jn.B)(tf[1])) return ff;
        var If = Math.min(tf[0], tf[1]),
          bf = Math.max(tf[0], tf[1]),
          ef = [ff[0], ff[1]];
        return (!(0, Jn.B)(ff[0]) || ff[0] < If) && (ef[0] = If), (!(0, Jn.B)(ff[1]) || ff[1] > bf) && (ef[1] = bf), ef[0] > bf && (ef[0] = bf), ef[1] < If && (ef[1] = If), ef
      },
      Hn = {
        sign: function(ff) {
          var tf = ff.length;
          if (!(tf <= 0))
            for (var If = 0, bf = ff[0].length; If < bf; ++If)
              for (var ef = 0, Lf = 0, nf = 0; nf < tf; ++nf) {
                var Ef = mL()(ff[nf][If][1]) ? ff[nf][If][0] : ff[nf][If][1];
                Ef >= 0 ? (ff[nf][If][0] = ef, ff[nf][If][1] = ef + Ef, ef = ff[nf][If][1]) : (ff[nf][If][0] = Lf, ff[nf][If][1] = Lf + Ef, Lf = ff[nf][If][1])
              }
        },
        expand: function(ff, tf) {
          if ((bf = ff.length) > 0) {
            for (var If, bf, ef, Lf = 0, nf = ff[0].length; Lf < nf; ++Lf) {
              for (ef = If = 0; If < bf; ++If) ef += ff[If][Lf][1] || 0;
              if (ef)
                for (If = 0; If < bf; ++If) ff[If][Lf][1] /= ef
            }
            oL(ff, tf)
          }
        },
        none: oL,
        silhouette: function(ff, tf) {
          if ((If = ff.length) > 0) {
            for (var If, bf = 0, ef = ff[tf[0]], Lf = ef.length; bf < Lf; ++bf) {
              for (var nf = 0, Ef = 0; nf < If; ++nf) Ef += ff[nf][bf][1] || 0;
              ef[bf][1] += ef[bf][0] = -Ef / 2
            }
            oL(ff, tf)
          }
        },
        wiggle: function(ff, tf) {
          if ((ef = ff.length) > 0 && (bf = (If = ff[tf[0]]).length) > 0) {
            for (var If, bf, ef, Lf = 0, nf = 1; nf < bf; ++nf) {
              for (var Ef = 0, af = 0, df = 0; Ef < ef; ++Ef) {
                for (var sf = ff[tf[Ef]], Df = sf[nf][1] || 0, zf = (Df - (sf[nf - 1][1] || 0)) / 2, uf = 0; uf < Ef; ++uf) {
                  var Xf = ff[tf[uf]];
                  zf += (Xf[nf][1] || 0) - (Xf[nf - 1][1] || 0)
                }
                af += Df, df += zf * Df
              }
              If[nf - 1][1] += If[nf - 1][0] = Lf, af && (Lf -= df / af)
            }
            If[nf - 1][1] += If[nf - 1][0] = Lf, oL(ff, tf)
          }
        },
        positive: function(ff) {
          var tf = ff.length;
          if (!(tf <= 0))
            for (var If = 0, bf = ff[0].length; If < bf; ++If)
              for (var ef = 0, Lf = 0; Lf < tf; ++Lf) {
                var nf = mL()(ff[Lf][If][1]) ? ff[Lf][If][0] : ff[Lf][If][1];
                nf >= 0 ? (ff[Lf][If][0] = ef, ff[Lf][If][1] = ef + nf, ef = ff[Lf][If][1]) : (ff[Lf][If][0] = 0, ff[Lf][If][1] = 0)
              }
        }
      },
      fE = function(ff, tf, If) {
        var bf = tf.map((function(ff) {
            return ff.props.dataKey
          })),
          ef = Hn[If],
          Lf = function() {
            var ff = (0, wL.d)([]),
              tf = UL,
              If = oL,
              bf = JL;

            function ef(ef) {
              var Lf, nf, Ef = Array.from(ff.apply(this, arguments), rL),
                af = Ef.length,
                df = -1;
              for (const ff of ef)
                for (Lf = 0, ++df; Lf < af; ++Lf)(Ef[Lf][df] = [0, +bf(ff, Ef[Lf].key, df, ef)]).data = ff;
              for (Lf = 0, nf = (0, CL.e)(tf(Ef)); Lf < af; ++Lf) Ef[nf[Lf]].index = Lf;
              return If(Ef, nf), Ef
            }
            return ef.keys = function(tf) {
              return arguments.length ? (ff = "function" === typeof tf ? tf : (0, wL.d)(Array.from(tf)), ef) : ff
            }, ef.value = function(ff) {
              return arguments.length ? (bf = "function" === typeof ff ? ff : (0, wL.d)(+ff), ef) : bf
            }, ef.order = function(ff) {
              return arguments.length ? (tf = null == ff ? UL : "function" === typeof ff ? ff : (0, wL.d)(Array.from(ff)), ef) : tf
            }, ef.offset = function(ff) {
              return arguments.length ? (If = null == ff ? oL : ff, ef) : If
            }, ef
          }().keys(bf).value((function(ff, tf) {
            return +An(ff, tf, 0)
          })).order(UL).offset(ef);
        return Lf(ff)
      },
      tE = function(ff, tf, If, bf, ef, Lf) {
        if (!ff) return null;
        var nf = (Lf ? tf.reverse() : tf).reduce((function(ff, tf) {
          var ef, Lf = null !== (ef = tf.type) && void 0 !== ef && ef.defaultProps ? Qn(Qn({}, tf.type.defaultProps), tf.props) : tf.props,
            nf = Lf.stackId;
          if (Lf.hide) return ff;
          var Ef = Lf[If],
            af = ff[Ef] || {
              hasStack: !1,
              stackGroups: {}
            };
          if ((0, Jn.y)(nf)) {
            var df = af.stackGroups[nf] || {
              numericAxisId: If,
              cateAxisId: bf,
              items: []
            };
            df.items.push(tf), af.hasStack = !0, af.stackGroups[nf] = df
          } else af.stackGroups[(0, Jn.E)("_stackId_")] = {
            numericAxisId: If,
            cateAxisId: bf,
            items: [tf]
          };
          return Qn(Qn({}, ff), {}, Yn({}, Ef, af))
        }), {});
        return Object.keys(nf).reduce((function(tf, Lf) {
          var Ef = nf[Lf];
          if (Ef.hasStack) {
            Ef.stackGroups = Object.keys(Ef.stackGroups).reduce((function(tf, Lf) {
              var nf = Ef.stackGroups[Lf];
              return Qn(Qn({}, tf), {}, Yn({}, Lf, {
                numericAxisId: If,
                cateAxisId: bf,
                items: nf.items,
                stackedData: fE(ff, nf.items, ef)
              }))
            }), {})
          }
          return Qn(Qn({}, tf), {}, Yn({}, Lf, Ef))
        }), {})
      },
      IE = function(ff, tf) {
        var If = tf.realScaleType,
          bf = tf.type,
          ef = tf.tickCount,
          Lf = tf.originalDomain,
          nf = tf.allowDecimals,
          Ef = If || tf.scale;
        if ("auto" !== Ef && "linear" !== Ef) return null;
        if (ef && "number" === bf && Lf && ("auto" === Lf[0] || "auto" === Lf[1])) {
          var af = ff.domain();
          if (!af.length) return null;
          var df = Cn(af, ef, nf);
          return ff.domain([KL()(df), OL()(df)]), {
            niceTicks: df
          }
        }
        if (ef && "number" === bf) {
          var sf = ff.domain();
          return {
            niceTicks: wn(sf, ef, nf)
          }
        }
        return null
      };

    function bE(ff) {
      var tf = ff.axis,
        If = ff.ticks,
        bf = ff.bandSize,
        ef = ff.entry,
        Lf = ff.index,
        nf = ff.dataKey;
      if ("category" === tf.type) {
        if (!tf.allowDuplicatedCategory && tf.dataKey && !BL()(ef[tf.dataKey])) {
          var Ef = (0, Jn.d)(If, "value", ef[tf.dataKey]);
          if (Ef) return Ef.coordinate + bf / 2
        }
        return If[Lf] ? If[Lf].coordinate + bf / 2 : null
      }
      var af = An(ef, BL()(nf) ? tf.dataKey : nf);
      return BL()(af) ? null : tf.scale(af)
    }
    var eE = function(ff) {
        var tf = ff.axis,
          If = ff.ticks,
          bf = ff.offset,
          ef = ff.bandSize,
          Lf = ff.entry,
          nf = ff.index;
        if ("category" === tf.type) return If[nf] ? If[nf].coordinate + bf : null;
        var Ef = An(Lf, tf.dataKey, tf.domain[nf]);
        return BL()(Ef) ? null : tf.scale(Ef) - ef / 2 + bf
      },
      LE = function(ff) {
        var tf = ff.numericAxis,
          If = tf.scale.domain();
        if ("number" === tf.type) {
          var bf = Math.min(If[0], If[1]),
            ef = Math.max(If[0], If[1]);
          return bf <= 0 && ef >= 0 ? 0 : ef < 0 ? ef : bf
        }
        return If[0]
      },
      nE = function(ff, tf) {
        var If, bf = (null !== (If = ff.type) && void 0 !== If && If.defaultProps ? Qn(Qn({}, ff.type.defaultProps), ff.props) : ff.props).stackId;
        if ((0, Jn.y)(bf)) {
          var ef = tf[bf];
          if (ef) {
            var Lf = ef.items.indexOf(ff);
            return Lf >= 0 ? ef.stackedData[Lf] : null
          }
        }
        return null
      },
      EE = function(ff, tf, If) {
        return Object.keys(ff).reduce((function(bf, ef) {
          var Lf = ff[ef].stackedData.reduce((function(ff, bf) {
            var ef = bf.slice(tf, If + 1).reduce((function(ff, tf) {
              return [KL()(tf.concat([ff[0]]).filter(Jn.B)), OL()(tf.concat([ff[1]]).filter(Jn.B))]
            }), [1 / 0, -1 / 0]);
            return [Math.min(ff[0], ef[0]), Math.max(ff[1], ef[1])]
          }), [1 / 0, -1 / 0]);
          return [Math.min(Lf[0], bf[0]), Math.max(Lf[1], bf[1])]
        }), [1 / 0, -1 / 0]).map((function(ff) {
          return ff === 1 / 0 || ff === -1 / 0 ? 0 : ff
        }))
      },
      aE = /^dataMin[\s]*-[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,
      dE = /^dataMax[\s]*\+[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,
      cE = function(ff, tf, If) {
        if (YL()(ff)) return ff(tf, If);
        if (!Array.isArray(ff)) return tf;
        var bf = [];
        if ((0, Jn.B)(ff[0])) bf[0] = If ? ff[0] : Math.min(ff[0], tf[0]);
        else if (aE.test(ff[0])) {
          var ef = +aE.exec(ff[0])[1];
          bf[0] = tf[0] - ef
        } else YL()(ff[0]) ? bf[0] = ff[0](tf[0]) : bf[0] = tf[0];
        if ((0, Jn.B)(ff[1])) bf[1] = If ? ff[1] : Math.max(ff[1], tf[1]);
        else if (dE.test(ff[1])) {
          var Lf = +dE.exec(ff[1])[1];
          bf[1] = tf[1] + Lf
        } else YL()(ff[1]) ? bf[1] = ff[1](tf[1]) : bf[1] = tf[1];
        return bf
      },
      sE = function(ff, tf, If) {
        if (ff && ff.scale && ff.scale.bandwidth) {
          var bf = ff.scale.bandwidth();
          if (!If || bf > 0) return bf
        }
        if (ff && tf && tf.length >= 2) {
          for (var ef = xL()(tf, (function(ff) {
              return ff.coordinate
            })), Lf = 1 / 0, nf = 1, Ef = ef.length; nf < Ef; nf++) {
            var af = ef[nf],
              df = ef[nf - 1];
            Lf = Math.min((af.coordinate || 0) - (df.coordinate || 0), Lf)
          }
          return Lf === 1 / 0 ? 0 : Lf
        }
        return If ? void 0 : 0
      },
      DE = function(ff, tf, If) {
        return ff && ff.length ? GL()(ff, jL()(If, "type.defaultProps.domain")) ? tf : ff : tf
      },
      zE = function(ff, tf) {
        var If = ff.type.defaultProps ? Qn(Qn({}, ff.type.defaultProps), ff.props) : ff.props,
          bf = If.dataKey,
          ef = If.name,
          Lf = If.unit,
          nf = If.formatter,
          Ef = If.tooltipType,
          af = If.chartType,
          df = If.hide;
        return Qn(Qn({}, (0, rn.e)(ff, !1)), {}, {
          dataKey: bf,
          unit: Lf,
          formatter: nf,
          name: ef || bf,
          color: jn(ff),
          value: An(tf, bf),
          type: Ef,
          payload: tf,
          chartType: af,
          hide: df
        })
      }
  },
  8273: (ff, tf, If) => {
    If.d(tf, {
      e: () => zf,
      f: () => Df
    });
    var bf = If(8130);

    function ef(ff) {
      return ef = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ff) {
        return typeof ff
      } : function(ff) {
        return ff && "function" == typeof Symbol && ff.constructor === Symbol && ff !== Symbol.prototype ? "symbol" : typeof ff
      }, ef(ff)
    }

    function Lf(ff, tf) {
      var If = Object.keys(ff);
      if (Object.getOwnPropertySymbols) {
        var bf = Object.getOwnPropertySymbols(ff);
        tf && (bf = bf.filter((function(tf) {
          return Object.getOwnPropertyDescriptor(ff, tf).enumerable
        }))), If.push.apply(If, bf)
      }
      return If
    }

    function nf(ff) {
      for (var tf = 1; tf < arguments.length; tf++) {
        var If = null != arguments[tf] ? arguments[tf] : {};
        tf % 2 ? Lf(Object(If), !0).forEach((function(tf) {
          Ef(ff, tf, If[tf])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ff, Object.getOwnPropertyDescriptors(If)) : Lf(Object(If)).forEach((function(tf) {
          Object.defineProperty(ff, tf, Object.getOwnPropertyDescriptor(If, tf))
        }))
      }
      return ff
    }

    function Ef(ff, tf, If) {
      return (tf = function(ff) {
        var tf = function(ff, tf) {
          if ("object" != ef(ff) || !ff) return ff;
          var If = ff[Symbol.toPrimitive];
          if (void 0 !== If) {
            var bf = If.call(ff, tf || "default");
            if ("object" != ef(bf)) return bf;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === tf ? String : Number)(ff)
        }(ff, "string");
        return "symbol" == ef(tf) ? tf : tf + ""
      }(tf)) in ff ? Object.defineProperty(ff, tf, {
        value: If,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ff[tf] = If, ff
    }
    var af = {
        widthCache: {},
        cacheCount: 0
      },
      df = {
        position: "absolute",
        top: "-20000px",
        left: 0,
        padding: 0,
        margin: 0,
        border: "none",
        whiteSpace: "pre"
      },
      sf = "recharts_measurement_span";
    var Df = function(ff) {
        var tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (void 0 === ff || null === ff || bf.e.isSsr) return {
          width: 0,
          height: 0
        };
        var If = function(ff) {
            var tf = nf({}, ff);
            return Object.keys(tf).forEach((function(ff) {
              tf[ff] || delete tf[ff]
            })), tf
          }(tf),
          ef = JSON.stringify({
            text: ff,
            copyStyle: If
          });
        if (af.widthCache[ef]) return af.widthCache[ef];
        try {
          var Lf = document.getElementById(sf);
          Lf || ((Lf = document.createElement("span")).setAttribute("id", sf), Lf.setAttribute("aria-hidden", "true"), document.body.appendChild(Lf));
          var Ef = nf(nf({}, df), If);
          Object.assign(Lf.style, Ef), Lf.textContent = "".concat(ff);
          var Df = Lf.getBoundingClientRect(),
            zf = {
              width: Df.width,
              height: Df.height
            };
          return af.widthCache[ef] = zf, ++af.cacheCount > 2e3 && (af.cacheCount = 0, af.widthCache = {}), zf
        } catch (uf) {
          return {
            width: 0,
            height: 0
          }
        }
      },
      zf = function(ff) {
        return {
          top: ff.top + window.scrollY - document.documentElement.clientTop,
          left: ff.left + window.scrollX - document.documentElement.clientLeft
        }
      }
  },
  7313: (ff, tf, If) => {
    If.d(tf, {
      B: () => of,
      C: () => Xf,
      D: () => uf,
      E: () => Jf,
      c: () => Bf,
      d: () => Kf,
      h: () => Tf,
      l: () => lf,
      p: () => rf,
      r: () => Of,
      s: () => kf,
      w: () => Cf,
      y: () => wf
    });
    var bf = If(7320),
      ef = If.n(bf),
      Lf = If(7332),
      nf = If.n(Lf),
      Ef = If(7341),
      af = If.n(Ef),
      df = If(7336),
      sf = If.n(df),
      Df = If(7564),
      zf = If.n(Df),
      uf = function(ff) {
        return 0 === ff ? 0 : ff > 0 ? 1 : -1
      },
      Xf = function(ff) {
        return ef()(ff) && ff.indexOf("%") === ff.length - 1
      },
      of = function(ff) {
        return sf()(ff) && !nf()(ff)
      },
      Cf = function(ff) {
        return zf()(ff)
      },
      wf = function(ff) {
        return of(ff) || ef()(ff)
      },
      Uf = 0,
      Jf = function(ff) {
        var tf = ++Uf;
        return "".concat(ff || "").concat(tf)
      },
      rf = function(ff, tf) {
        var If, bf = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Lf = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (!of(ff) && !ef()(ff)) return bf;
        if (Xf(ff)) {
          var Ef = ff.indexOf("%");
          If = tf * parseFloat(ff.slice(0, Ef)) / 100
        } else If = +ff;
        return nf()(If) && (If = bf), Lf && If > tf && (If = tf), If
      },
      Tf = function(ff) {
        if (!ff) return null;
        var tf = Object.keys(ff);
        return tf && tf.length ? ff[tf[0]] : null
      },
      Of = function(ff) {
        if (!Array.isArray(ff)) return !1;
        for (var tf = ff.length, If = {}, bf = 0; bf < tf; bf++) {
          if (If[ff[bf]]) return !0;
          If[ff[bf]] = !0
        }
        return !1
      },
      kf = function(ff, tf) {
        return of(ff) && of(tf) ? function(If) {
          return ff + If * (tf - ff)
        } : function() {
          return tf
        }
      };

    function Kf(ff, tf, If) {
      return ff && ff.length ? ff.find((function(ff) {
        return ff && ("function" === typeof tf ? tf(ff) : af()(ff, tf)) === If
      })) : null
    }
    var lf = function(ff) {
        if (!ff || !ff.length) return null;
        for (var tf = ff.length, If = 0, bf = 0, ef = 0, Lf = 0, nf = 1 / 0, Ef = -1 / 0, af = 0, df = 0, sf = 0; sf < tf; sf++) If += af = ff[sf].cx || 0, bf += df = ff[sf].cy || 0, ef += af * df, Lf += af * af, nf = Math.min(nf, af), Ef = Math.max(Ef, af);
        var Df = tf * Lf !== If * If ? (tf * ef - If * bf) / (tf * Lf - If * If) : 0;
        return {
          xmin: nf,
          xmax: Ef,
          a: Df,
          b: (bf - Df * If) / tf
        }
      },
      Bf = function(ff, tf) {
        return of(ff) && of(tf) ? ff - tf : ef()(ff) && ef()(tf) ? ff.localeCompare(tf) : ff instanceof Date && tf instanceof Date ? ff.getTime() - tf.getTime() : String(ff).localeCompare(String(tf))
      }
  },
  8130: (ff, tf, If) => {
    If.d(tf, {
      e: () => bf
    });
    var bf = {
      isSsr: !("undefined" !== typeof window && window.document && window.document.createElement && window.setTimeout),
      get: function(ff) {
        return bf[ff]
      },
      set: function(ff, tf) {
        if ("string" === typeof ff) bf[ff] = tf;
        else {
          var If = Object.keys(ff);
          If && If.length && If.forEach((function(tf) {
            bf[tf] = ff[tf]
          }))
        }
      }
    }
  },
  8371: (ff, tf, If) => {
    If.d(tf, {
      e: () => bf
    });
    var bf = function(ff, tf) {
      var If = ff.alwaysShow,
        bf = ff.ifOverflow;
      return If && (bf = "extendDomain"), bf === tf
    }
  },
  7572: (ff, tf, If) => {
    If.d(tf, {
      b: () => bf
    });
    var bf = function(ff, tf) {
      for (var If = arguments.length, bf = new Array(If > 2 ? If - 2 : 0), ef = 2; ef < If; ef++) bf[ef - 2] = arguments[ef]
    }
  },
  8368: (ff, tf, If) => {
    If.d(tf, {
      e: () => Ef,
      i: () => zf,
      m: () => df
    });
    If(7564), If(77), If(7419);

    function bf(ff) {
      return bf = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ff) {
        return typeof ff
      } : function(ff) {
        return ff && "function" == typeof Symbol && ff.constructor === Symbol && ff !== Symbol.prototype ? "symbol" : typeof ff
      }, bf(ff)
    }

    function ef(ff, tf) {
      var If = Object.keys(ff);
      if (Object.getOwnPropertySymbols) {
        var bf = Object.getOwnPropertySymbols(ff);
        tf && (bf = bf.filter((function(tf) {
          return Object.getOwnPropertyDescriptor(ff, tf).enumerable
        }))), If.push.apply(If, bf)
      }
      return If
    }

    function Lf(ff) {
      for (var tf = 1; tf < arguments.length; tf++) {
        var If = null != arguments[tf] ? arguments[tf] : {};
        tf % 2 ? ef(Object(If), !0).forEach((function(tf) {
          nf(ff, tf, If[tf])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ff, Object.getOwnPropertyDescriptors(If)) : ef(Object(If)).forEach((function(tf) {
          Object.defineProperty(ff, tf, Object.getOwnPropertyDescriptor(If, tf))
        }))
      }
      return ff
    }

    function nf(ff, tf, If) {
      return (tf = function(ff) {
        var tf = function(ff, tf) {
          if ("object" != bf(ff) || !ff) return ff;
          var If = ff[Symbol.toPrimitive];
          if (void 0 !== If) {
            var ef = If.call(ff, tf || "default");
            if ("object" != bf(ef)) return ef;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === tf ? String : Number)(ff)
        }(ff, "string");
        return "symbol" == bf(tf) ? tf : tf + ""
      }(tf)) in ff ? Object.defineProperty(ff, tf, {
        value: If,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ff[tf] = If, ff
    }
    var Ef = Math.PI / 180,
      af = function(ff) {
        return 180 * ff / Math.PI
      },
      df = function(ff, tf, If, bf) {
        return {
          x: ff + Math.cos(-Ef * bf) * If,
          y: tf + Math.sin(-Ef * bf) * If
        }
      },
      sf = function(ff, tf) {
        var If = ff.x,
          bf = ff.y,
          ef = tf.cx,
          Lf = tf.cy,
          nf = function(ff, tf) {
            var If = ff.x,
              bf = ff.y,
              ef = tf.x,
              Lf = tf.y;
            return Math.sqrt(Math.pow(If - ef, 2) + Math.pow(bf - Lf, 2))
          }({
            x: If,
            y: bf
          }, {
            x: ef,
            y: Lf
          });
        if (nf <= 0) return {
          radius: nf
        };
        var Ef = (If - ef) / nf,
          df = Math.acos(Ef);
        return bf > Lf && (df = 2 * Math.PI - df), {
          radius: nf,
          angle: af(df),
          angleInRadian: df
        }
      },
      Df = function(ff, tf) {
        var If = tf.startAngle,
          bf = tf.endAngle,
          ef = Math.floor(If / 360),
          Lf = Math.floor(bf / 360);
        return ff + 360 * Math.min(ef, Lf)
      },
      zf = function(ff, tf) {
        var If = ff.x,
          bf = ff.y,
          ef = sf({
            x: If,
            y: bf
          }, tf),
          nf = ef.radius,
          Ef = ef.angle,
          af = tf.innerRadius,
          df = tf.outerRadius;
        if (nf < af || nf > df) return !1;
        if (0 === nf) return !0;
        var zf, uf = function(ff) {
            var tf = ff.startAngle,
              If = ff.endAngle,
              bf = Math.floor(tf / 360),
              ef = Math.floor(If / 360),
              Lf = Math.min(bf, ef);
            return {
              startAngle: tf - 360 * Lf,
              endAngle: If - 360 * Lf
            }
          }(tf),
          Xf = uf.startAngle,
          of = uf.endAngle,
          Cf = Ef;
        if (Xf <= of) {
          for (; Cf > of;) Cf -= 360;
          for (; Cf < Xf;) Cf += 360;
          zf = Cf >= Xf && Cf <= of
        } else {
          for (; Cf > Xf;) Cf -= 360;
          for (; Cf < of;) Cf += 360;
          zf = Cf >= of && Cf <= Xf
        }
        return zf ? Lf(Lf({}, tf), {}, {
          radius: nf,
          angle: Df(Cf, tf)
        }) : null
      }
  },
  7579: (ff, tf, If) => {
    If.d(tf, {
      A: () => Af,
      e: () => Rf,
      f: () => Qf,
      j: () => Yf,
      m: () => kf,
      q: () => hf,
      r: () => jf,
      v: () => Pf,
      x: () => vf,
      y: () => mf
    });
    var bf = If(7341),
      ef = If.n(bf),
      Lf = If(7564),
      nf = If.n(Lf),
      Ef = If(7320),
      af = If.n(Ef),
      df = If(7419),
      sf = If.n(df),
      Df = If(7239),
      zf = If.n(Df),
      uf = If(77),
      Xf = If(7588),
      of = If(7313),
      Cf = If(7599),
      wf = If(7603),
      Uf = ["children"],
      Jf = ["children"];

    function rf(ff, tf) {
      if (null == ff) return {};
      var If, bf, ef = function(ff, tf) {
        if (null == ff) return {};
        var If = {};
        for (var bf in ff)
          if (Object.prototype.hasOwnProperty.call(ff, bf)) {
            if (tf.indexOf(bf) >= 0) continue;
            If[bf] = ff[bf]
          } return If
      }(ff, tf);
      if (Object.getOwnPropertySymbols) {
        var Lf = Object.getOwnPropertySymbols(ff);
        for (bf = 0; bf < Lf.length; bf++) If = Lf[bf], tf.indexOf(If) >= 0 || Object.prototype.propertyIsEnumerable.call(ff, If) && (ef[If] = ff[If])
      }
      return ef
    }

    function Tf(ff) {
      return Tf = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ff) {
        return typeof ff
      } : function(ff) {
        return ff && "function" == typeof Symbol && ff.constructor === Symbol && ff !== Symbol.prototype ? "symbol" : typeof ff
      }, Tf(ff)
    }
    var Of = {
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
      kf = function(ff) {
        return "string" === typeof ff ? ff : ff ? ff.displayName || ff.name || "Component" : ""
      },
      Kf = null,
      lf = null,
      Bf = function ff(tf) {
        if (tf === Kf && Array.isArray(lf)) return lf;
        var If = [];
        return uf.Children.forEach(tf, (function(tf) {
          nf()(tf) || ((0, Xf.isFragment)(tf) ? If = If.concat(ff(tf.props.children)) : If.push(tf))
        })), lf = If, Kf = tf, If
      };

    function Qf(ff, tf) {
      var If = [],
        bf = [];
      return bf = Array.isArray(tf) ? tf.map((function(ff) {
        return kf(ff)
      })) : [kf(tf)], Bf(ff).forEach((function(ff) {
        var tf = ef()(ff, "type.displayName") || ef()(ff, "type.name"); - 1 !== bf.indexOf(tf) && If.push(ff)
      })), If
    }

    function Yf(ff, tf) {
      var If = Qf(ff, tf);
      return If && If[0]
    }
    var Af = function(ff) {
        if (!ff || !ff.props) return !1;
        var tf = ff.props,
          If = tf.width,
          bf = tf.height;
        return !(!(0, of.B)(If) || If <= 0 || !(0, of.B)(bf) || bf <= 0)
      },
      Sf = ["a", "altGlyph", "altGlyphDef", "altGlyphItem", "animate", "animateColor", "animateMotion", "animateTransform", "circle", "clipPath", "color-profile", "cursor", "defs", "desc", "ellipse", "feBlend", "feColormatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence", "filter", "font", "font-face", "font-face-format", "font-face-name", "font-face-url", "foreignObject", "g", "glyph", "glyphRef", "hkern", "image", "line", "lineGradient", "marker", "mask", "metadata", "missing-glyph", "mpath", "path", "pattern", "polygon", "polyline", "radialGradient", "rect", "script", "set", "stop", "style", "svg", "switch", "symbol", "text", "textPath", "title", "tref", "tspan", "use", "view", "vkern"],
      Vf = function(ff) {
        return ff && ff.type && af()(ff.type) && Sf.indexOf(ff.type) >= 0
      },
      jf = function(ff) {
        return ff && "object" === Tf(ff) && "clipDot" in ff
      },
      Rf = function(ff, tf, If) {
        if (!ff || "function" === typeof ff || "boolean" === typeof ff) return null;
        var bf = ff;
        if ((0, uf.isValidElement)(ff) && (bf = ff.props), !zf()(bf)) return null;
        var ef = {};
        return Object.keys(bf).forEach((function(ff) {
          var Lf;
          (function(ff, tf, If, bf) {
            var ef, Lf = null !== (ef = null === wf.g || void 0 === wf.g ? void 0 : wf.g[bf]) && void 0 !== ef ? ef : [];
            return tf.startsWith("data-") || !sf()(ff) && (bf && Lf.includes(tf) || wf.j.includes(tf)) || If && wf.d.includes(tf)
          })(null === (Lf = bf) || void 0 === Lf ? void 0 : Lf[ff], ff, tf, If) && (ef[ff] = bf[ff])
        })), ef
      },
      Pf = function ff(tf, If) {
        if (tf === If) return !0;
        var bf = uf.Children.count(tf);
        if (bf !== uf.Children.count(If)) return !1;
        if (0 === bf) return !0;
        if (1 === bf) return yf(Array.isArray(tf) ? tf[0] : tf, Array.isArray(If) ? If[0] : If);
        for (var ef = 0; ef < bf; ef++) {
          var Lf = tf[ef],
            nf = If[ef];
          if (Array.isArray(Lf) || Array.isArray(nf)) {
            if (!ff(Lf, nf)) return !1
          } else if (!yf(Lf, nf)) return !1
        }
        return !0
      },
      yf = function(ff, tf) {
        if (nf()(ff) && nf()(tf)) return !0;
        if (!nf()(ff) && !nf()(tf)) {
          var If = ff.props || {},
            bf = If.children,
            ef = rf(If, Uf),
            Lf = tf.props || {},
            Ef = Lf.children,
            af = rf(Lf, Jf);
          return bf && Ef ? (0, Cf.b)(ef, af) && Pf(bf, Ef) : !bf && !Ef && (0, Cf.b)(ef, af)
        }
        return !1
      },
      mf = function(ff, tf) {
        var If = [],
          bf = {};
        return Bf(ff).forEach((function(ff, ef) {
          if (Vf(ff)) If.push(ff);
          else if (ff) {
            var Lf = kf(ff.type),
              nf = tf[Lf] || {},
              Ef = nf.handler,
              af = nf.once;
            if (Ef && (!af || !bf[Lf])) {
              var df = Ef(ff, Lf, ef);
              If.push(df), bf[Lf] = !0
            }
          }
        })), If
      },
      hf = function(ff) {
        var tf = ff && ff.type;
        return tf && Of[tf] ? Of[tf] : null
      },
      vf = function(ff, tf) {
        return Bf(tf).indexOf(ff)
      }
  },
  7599: (ff, tf, If) => {
    function bf(ff, tf) {
      for (var If in ff)
        if ({}.hasOwnProperty.call(ff, If) && (!{}.hasOwnProperty.call(tf, If) || ff[If] !== tf[If])) return !1;
      for (var bf in tf)
        if ({}.hasOwnProperty.call(tf, bf) && !{}.hasOwnProperty.call(ff, bf)) return !1;
      return !0
    }
    If.d(tf, {
      b: () => bf
    })
  },
  8356: (ff, tf, If) => {
    If.d(tf, {
      b: () => sf
    });
    var bf = If(8190),
      ef = If(8278),
      Lf = If(7579);

    function nf(ff) {
      return nf = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ff) {
        return typeof ff
      } : function(ff) {
        return ff && "function" == typeof Symbol && ff.constructor === Symbol && ff !== Symbol.prototype ? "symbol" : typeof ff
      }, nf(ff)
    }

    function Ef(ff, tf) {
      var If = Object.keys(ff);
      if (Object.getOwnPropertySymbols) {
        var bf = Object.getOwnPropertySymbols(ff);
        tf && (bf = bf.filter((function(tf) {
          return Object.getOwnPropertyDescriptor(ff, tf).enumerable
        }))), If.push.apply(If, bf)
      }
      return If
    }

    function af(ff) {
      for (var tf = 1; tf < arguments.length; tf++) {
        var If = null != arguments[tf] ? arguments[tf] : {};
        tf % 2 ? Ef(Object(If), !0).forEach((function(tf) {
          df(ff, tf, If[tf])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ff, Object.getOwnPropertyDescriptors(If)) : Ef(Object(If)).forEach((function(tf) {
          Object.defineProperty(ff, tf, Object.getOwnPropertyDescriptor(If, tf))
        }))
      }
      return ff
    }

    function df(ff, tf, If) {
      return (tf = function(ff) {
        var tf = function(ff, tf) {
          if ("object" != nf(ff) || !ff) return ff;
          var If = ff[Symbol.toPrimitive];
          if (void 0 !== If) {
            var bf = If.call(ff, tf || "default");
            if ("object" != nf(bf)) return bf;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === tf ? String : Number)(ff)
        }(ff, "string");
        return "symbol" == nf(tf) ? tf : tf + ""
      }(tf)) in ff ? Object.defineProperty(ff, tf, {
        value: If,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : ff[tf] = If, ff
    }
    var sf = function(ff) {
      var tf = ff.children,
        If = ff.formattedGraphicalItems,
        nf = ff.legendWidth,
        Ef = ff.legendContent,
        df = (0, Lf.j)(tf, bf.d);
      if (!df) return null;
      var sf, Df = bf.d.defaultProps,
        zf = void 0 !== Df ? af(af({}, Df), df.props) : {};
      return sf = df.props && df.props.payload ? df.props && df.props.payload : "children" === Ef ? (If || []).reduce((function(ff, tf) {
        var If = tf.item,
          bf = tf.props,
          ef = bf.sectors || bf.data || [];
        return ff.concat(ef.map((function(ff) {
          return {
            type: df.props.iconType || If.props.legendType,
            value: ff.name,
            color: ff.fill,
            payload: ff
          }
        })))
      }), []) : (If || []).map((function(ff) {
        var tf = ff.item,
          If = tf.type.defaultProps,
          bf = void 0 !== If ? af(af({}, If), tf.props) : {},
          Lf = bf.dataKey,
          nf = bf.name,
          Ef = bf.legendType;
        return {
          inactive: bf.hide,
          dataKey: Lf,
          type: zf.iconType || Ef || "square",
          color: (0, ef.W)(tf),
          value: nf || Lf,
          payload: bf
        }
      })), af(af(af({}, zf), bf.d.getWithHeight(df, nf)), {}, {
        payload: sf,
        item: df
      })
    }
  },
  8132: (ff, tf, If) => {
    If.d(tf, {
      d: () => Ef
    });
    var bf = If(8138),
      ef = If.n(bf),
      Lf = If(7419),
      nf = If.n(Lf);

    function Ef(ff, tf, If) {
      return !0 === tf ? ef()(ff, If) : nf()(tf) ? ef()(ff, tf) : ff
    }
  },
  7603: (ff, tf, If) => {
    If.d(tf, {
      d: () => sf,
      g: () => df,
      j: () => Ef,
      n: () => Df,
      o: () => zf
    });
    var bf = If(77),
      ef = If(7239),
      Lf = If.n(ef);

    function nf(ff) {
      return nf = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ff) {
        return typeof ff
      } : function(ff) {
        return ff && "function" == typeof Symbol && ff.constructor === Symbol && ff !== Symbol.prototype ? "symbol" : typeof ff
      }, nf(ff)
    }
    var Ef = ["aria-activedescendant", "aria-atomic", "aria-autocomplete", "aria-busy", "aria-checked", "aria-colcount", "aria-colindex", "aria-colspan", "aria-controls", "aria-current", "aria-describedby", "aria-details", "aria-disabled", "aria-errormessage", "aria-expanded", "aria-flowto", "aria-haspopup", "aria-hidden", "aria-invalid", "aria-keyshortcuts", "aria-label", "aria-labelledby", "aria-level", "aria-live", "aria-modal", "aria-multiline", "aria-multiselectable", "aria-orientation", "aria-owns", "aria-placeholder", "aria-posinset", "aria-pressed", "aria-readonly", "aria-relevant", "aria-required", "aria-roledescription", "aria-rowcount", "aria-rowindex", "aria-rowspan", "aria-selected", "aria-setsize", "aria-sort", "aria-valuemax", "aria-valuemin", "aria-valuenow", "aria-valuetext", "className", "color", "height", "id", "lang", "max", "media", "method", "min", "name", "style", "target", "width", "role", "tabIndex", "accentHeight", "accumulate", "additive", "alignmentBaseline", "allowReorder", "alphabetic", "amplitude", "arabicForm", "ascent", "attributeName", "attributeType", "autoReverse", "azimuth", "baseFrequency", "baselineShift", "baseProfile", "bbox", "xs", "bias", "by", "calcMode", "capHeight", "clip", "clipPath", "clipPathUnits", "clipRule", "colorInterpolation", "colorInterpolationFilters", "colorProfile", "colorRendering", "contentScriptType", "contentStyleType", "cursor", "cx", "cy", "d", "decelerate", "descent", "diffuseConstant", "direction", "display", "divisor", "dominantBaseline", "dur", "dx", "dy", "edgeMode", "elevation", "enableBackground", "end", "exponent", "externalResourcesRequired", "fill", "fillOpacity", "fillRule", "filter", "filterRes", "filterUnits", "floodColor", "floodOpacity", "focusable", "fontFamily", "fontSize", "fontSizeAdjust", "fontStretch", "fontStyle", "fontVariant", "fontWeight", "format", "from", "fx", "fy", "g1", "g2", "glyphName", "glyphOrientationHorizontal", "glyphOrientationVertical", "glyphRef", "gradientTransform", "gradientUnits", "hanging", "horizAdvX", "horizOriginX", "href", "ideographic", "imageRendering", "in2", "in", "intercept", "k1", "k2", "k3", "k4", "k", "kernelMatrix", "kernelUnitLength", "kerning", "keyPoints", "keySplines", "keyTimes", "lengthAdjust", "letterSpacing", "lightingColor", "limitingConeAngle", "local", "markerEnd", "markerHeight", "markerMid", "markerStart", "markerUnits", "markerWidth", "mask", "maskContentUnits", "maskUnits", "mathematical", "mode", "numOctaves", "offset", "opacity", "operator", "order", "orient", "orientation", "origin", "overflow", "overlinePosition", "overlineThickness", "paintOrder", "panose1", "pathLength", "patternContentUnits", "patternTransform", "patternUnits", "pointerEvents", "pointsAtX", "pointsAtY", "pointsAtZ", "preserveAlpha", "preserveAspectRatio", "primitiveUnits", "r", "radius", "refX", "refY", "renderingIntent", "repeatCount", "repeatDur", "requiredExtensions", "requiredFeatures", "restart", "result", "rotate", "rx", "ry", "seed", "shapeRendering", "slope", "spacing", "specularConstant", "specularExponent", "speed", "spreadMethod", "startOffset", "stdDeviation", "stemh", "stemv", "stitchTiles", "stopColor", "stopOpacity", "strikethroughPosition", "strikethroughThickness", "string", "stroke", "strokeDasharray", "strokeDashoffset", "strokeLinecap", "strokeLinejoin", "strokeMiterlimit", "strokeOpacity", "strokeWidth", "surfaceScale", "systemLanguage", "tableValues", "targetX", "targetY", "textAnchor", "textDecoration", "textLength", "textRendering", "to", "transform", "u1", "u2", "underlinePosition", "underlineThickness", "unicode", "unicodeBidi", "unicodeRange", "unitsPerEm", "vAlphabetic", "values", "vectorEffect", "version", "vertAdvY", "vertOriginX", "vertOriginY", "vHanging", "vIdeographic", "viewTarget", "visibility", "vMathematical", "widths", "wordSpacing", "writingMode", "x1", "x2", "x", "xChannelSelector", "xHeight", "xlinkActuate", "xlinkArcrole", "xlinkHref", "xlinkRole", "xlinkShow", "xlinkTitle", "xlinkType", "xmlBase", "xmlLang", "xmlns", "xmlnsXlink", "xmlSpace", "y1", "y2", "y", "yChannelSelector", "z", "zoomAndPan", "ref", "key", "angle"],
      af = ["points", "pathLength"],
      df = {
        svg: ["viewBox", "children"],
        polygon: af,
        polyline: af
      },
      sf = ["dangerouslySetInnerHTML", "onCopy", "onCopyCapture", "onCut", "onCutCapture", "onPaste", "onPasteCapture", "onCompositionEnd", "onCompositionEndCapture", "onCompositionStart", "onCompositionStartCapture", "onCompositionUpdate", "onCompositionUpdateCapture", "onFocus", "onFocusCapture", "onBlur", "onBlurCapture", "onChange", "onChangeCapture", "onBeforeInput", "onBeforeInputCapture", "onInput", "onInputCapture", "onReset", "onResetCapture", "onSubmit", "onSubmitCapture", "onInvalid", "onInvalidCapture", "onLoad", "onLoadCapture", "onError", "onErrorCapture", "onKeyDown", "onKeyDownCapture", "onKeyPress", "onKeyPressCapture", "onKeyUp", "onKeyUpCapture", "onAbort", "onAbortCapture", "onCanPlay", "onCanPlayCapture", "onCanPlayThrough", "onCanPlayThroughCapture", "onDurationChange", "onDurationChangeCapture", "onEmptied", "onEmptiedCapture", "onEncrypted", "onEncryptedCapture", "onEnded", "onEndedCapture", "onLoadedData", "onLoadedDataCapture", "onLoadedMetadata", "onLoadedMetadataCapture", "onLoadStart", "onLoadStartCapture", "onPause", "onPauseCapture", "onPlay", "onPlayCapture", "onPlaying", "onPlayingCapture", "onProgress", "onProgressCapture", "onRateChange", "onRateChangeCapture", "onSeeked", "onSeekedCapture", "onSeeking", "onSeekingCapture", "onStalled", "onStalledCapture", "onSuspend", "onSuspendCapture", "onTimeUpdate", "onTimeUpdateCapture", "onVolumeChange", "onVolumeChangeCapture", "onWaiting", "onWaitingCapture", "onAuxClick", "onAuxClickCapture", "onClick", "onClickCapture", "onContextMenu", "onContextMenuCapture", "onDoubleClick", "onDoubleClickCapture", "onDrag", "onDragCapture", "onDragEnd", "onDragEndCapture", "onDragEnter", "onDragEnterCapture", "onDragExit", "onDragExitCapture", "onDragLeave", "onDragLeaveCapture", "onDragOver", "onDragOverCapture", "onDragStart", "onDragStartCapture", "onDrop", "onDropCapture", "onMouseDown", "onMouseDownCapture", "onMouseEnter", "onMouseLeave", "onMouseMove", "onMouseMoveCapture", "onMouseOut", "onMouseOutCapture", "onMouseOver", "onMouseOverCapture", "onMouseUp", "onMouseUpCapture", "onSelect", "onSelectCapture", "onTouchCancel", "onTouchCancelCapture", "onTouchEnd", "onTouchEndCapture", "onTouchMove", "onTouchMoveCapture", "onTouchStart", "onTouchStartCapture", "onPointerDown", "onPointerDownCapture", "onPointerMove", "onPointerMoveCapture", "onPointerUp", "onPointerUpCapture", "onPointerCancel", "onPointerCancelCapture", "onPointerEnter", "onPointerEnterCapture", "onPointerLeave", "onPointerLeaveCapture", "onPointerOver", "onPointerOverCapture", "onPointerOut", "onPointerOutCapture", "onGotPointerCapture", "onGotPointerCaptureCapture", "onLostPointerCapture", "onLostPointerCaptureCapture", "onScroll", "onScrollCapture", "onWheel", "onWheelCapture", "onAnimationStart", "onAnimationStartCapture", "onAnimationEnd", "onAnimationEndCapture", "onAnimationIteration", "onAnimationIterationCapture", "onTransitionEnd", "onTransitionEndCapture"],
      Df = function(ff, tf) {
        if (!ff || "function" === typeof ff || "boolean" === typeof ff) return null;
        var If = ff;
        if ((0, bf.isValidElement)(ff) && (If = ff.props), !Lf()(If)) return null;
        var ef = {};
        return Object.keys(If).forEach((function(ff) {
          sf.includes(ff) && (ef[ff] = tf || function(tf) {
            return If[ff](If, tf)
          })
        })), ef
      },
      zf = function(ff, tf, If) {
        if (!Lf()(ff) || "object" !== nf(ff)) return null;
        var bf = null;
        return Object.keys(ff).forEach((function(ef) {
          var Lf = ff[ef];
          sf.includes(ef) && "function" === typeof Lf && (bf || (bf = {}), bf[ef] = function(ff, tf, If) {
            return function(bf) {
              return ff(tf, If, bf), null
            }
          }(Lf, tf, If))
        })), bf
      }
  },
  7596: (ff, tf) => {
    var If, bf = Symbol.for("react.element"),
      ef = Symbol.for("react.portal"),
      Lf = Symbol.for("react.fragment"),
      nf = Symbol.for("react.strict_mode"),
      Ef = Symbol.for("react.profiler"),
      af = Symbol.for("react.provider"),
      df = Symbol.for("react.context"),
      sf = Symbol.for("react.server_context"),
      Df = Symbol.for("react.forward_ref"),
      zf = Symbol.for("react.suspense"),
      uf = Symbol.for("react.suspense_list"),
      Xf = Symbol.for("react.memo"),
      of = Symbol.for("react.lazy"),
      Cf = Symbol.for("react.offscreen");

    function wf(ff) {
      if ("object" === typeof ff && null !== ff) {
        var tf = ff.$$typeof;
        switch (tf) {
          case bf:
            switch (ff = ff.type) {
              case Lf:
              case Ef:
              case nf:
              case zf:
              case uf:
                return ff;
              default:
                switch (ff = ff && ff.$$typeof) {
                  case sf:
                  case df:
                  case Df:
                  case of:
                  case Xf:
                  case af:
                    return ff;
                  default:
                    return tf
                }
            }
          case ef:
            return tf
        }
      }
    }
    If = Symbol.for("react.module.reference"), tf.isFragment = function(ff) {
      return wf(ff) === Lf
    }
  },
  7588: (ff, tf, If) => {
    ff.exports = If(7596)
  },
  7222: (ff, tf, If) => {
    function bf(ff) {
      var tf, If, ef = "";
      if ("string" == typeof ff || "number" == typeof ff) ef += ff;
      else if ("object" == typeof ff)
        if (Array.isArray(ff)) {
          var Lf = ff.length;
          for (tf = 0; tf < Lf; tf++) ff[tf] && (If = bf(ff[tf])) && (ef && (ef += " "), ef += If)
        } else
          for (If in ff) ff[If] && (ef && (ef += " "), ef += If);
      return ef
    }
    If.d(tf, {
      b: () => ef
    });
    const ef = function() {
      for (var ff, tf, If = 0, ef = "", Lf = arguments.length; If < Lf; If++)(ff = arguments[If]) && (tf = bf(ff)) && (ef && (ef += " "), ef += tf);
      return ef
    }
  },
  8280: (ff, tf, If) => {
    If.d(tf, {
      e: () => Lf,
      f: () => Ef
    });
    var bf = If(8287),
      ef = If(8294);

    function Lf() {
      var ff, tf, If = (0, ef.c)().unknown(void 0),
        nf = If.domain,
        Ef = If.range,
        af = 0,
        df = 1,
        sf = !1,
        Df = 0,
        zf = 0,
        uf = .5;

      function Xf() {
        var If = nf().length,
          bf = df < af,
          ef = bf ? df : af,
          Lf = bf ? af : df;
        ff = (Lf - ef) / Math.max(1, If - Df + 2 * zf), sf && (ff = Math.floor(ff)), ef += (Lf - ef - ff * (If - Df)) * uf, tf = ff * (1 - Df), sf && (ef = Math.round(ef), tf = Math.round(tf));
        var Xf = function(ff, tf, If) {
          ff = +ff, tf = +tf, If = (ef = arguments.length) < 2 ? (tf = ff, ff = 0, 1) : ef < 3 ? 1 : +If;
          for (var bf = -1, ef = 0 | Math.max(0, Math.ceil((tf - ff) / If)), Lf = new Array(ef); ++bf < ef;) Lf[bf] = ff + bf * If;
          return Lf
        }(If).map((function(tf) {
          return ef + ff * tf
        }));
        return Ef(bf ? Xf.reverse() : Xf)
      }
      return delete If.unknown, If.domain = function(ff) {
        return arguments.length ? (nf(ff), Xf()) : nf()
      }, If.range = function(ff) {
        return arguments.length ? ([af, df] = ff, af = +af, df = +df, Xf()) : [af, df]
      }, If.rangeRound = function(ff) {
        return [af, df] = ff, af = +af, df = +df, sf = !0, Xf()
      }, If.bandwidth = function() {
        return tf
      }, If.step = function() {
        return ff
      }, If.round = function(ff) {
        return arguments.length ? (sf = !!ff, Xf()) : sf
      }, If.padding = function(ff) {
        return arguments.length ? (Df = Math.min(1, zf = +ff), Xf()) : Df
      }, If.paddingInner = function(ff) {
        return arguments.length ? (Df = Math.min(1, ff), Xf()) : Df
      }, If.paddingOuter = function(ff) {
        return arguments.length ? (zf = +ff, Xf()) : zf
      }, If.align = function(ff) {
        return arguments.length ? (uf = Math.max(0, Math.min(1, ff)), Xf()) : uf
      }, If.copy = function() {
        return Lf(nf(), [af, df]).round(sf).paddingInner(Df).paddingOuter(zf).align(uf)
      }, bf.f.apply(Xf(), arguments)
    }

    function nf(ff) {
      var tf = ff.copy;
      return ff.padding = ff.paddingOuter, delete ff.paddingInner, delete ff.paddingOuter, ff.copy = function() {
        return nf(tf())
      }, ff
    }

    function Ef() {
      return nf(Lf.apply(null, arguments).paddingInner(1))
    }
  },
  8287: (ff, tf, If) => {
    function bf(ff, tf) {
      switch (arguments.length) {
        case 0:
          break;
        case 1:
          this.range(ff);
          break;
        default:
          this.range(tf).domain(ff)
      }
      return this
    }

    function ef(ff, tf) {
      switch (arguments.length) {
        case 0:
          break;
        case 1:
          "function" === typeof ff ? this.interpolator(ff) : this.range(ff);
          break;
        default:
          this.domain(ff), "function" === typeof tf ? this.interpolator(tf) : this.range(tf)
      }
      return this
    }
    If.d(tf, {
      b: () => ef,
      f: () => bf
    })
  },
  8294: (ff, tf, If) => {
    If.d(tf, {
      c: () => sf,
      d: () => df
    });
    class bf extends Map {
      constructor(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ef;
        if (super(), Object.defineProperties(this, {
            _intern: {
              value: new Map
            },
            _key: {
              value: tf
            }
          }), null != ff)
          for (const [If, bf] of ff) this.set(If, bf)
      }
      get(ff) {
        return super.get(ef(this, ff))
      }
      has(ff) {
        return super.has(ef(this, ff))
      }
      set(ff, tf) {
        return super.set(Lf(this, ff), tf)
      }
      delete(ff) {
        return super.delete(nf(this, ff))
      }
    }
    Set;

    function ef(ff, tf) {
      let {
        _intern: If,
        _key: bf
      } = ff;
      const ef = bf(tf);
      return If.has(ef) ? If.get(ef) : tf
    }

    function Lf(ff, tf) {
      let {
        _intern: If,
        _key: bf
      } = ff;
      const ef = bf(tf);
      return If.has(ef) ? If.get(ef) : (If.set(ef, tf), tf)
    }

    function nf(ff, tf) {
      let {
        _intern: If,
        _key: bf
      } = ff;
      const ef = bf(tf);
      return If.has(ef) && (tf = If.get(ef), If.delete(ef)), tf
    }

    function Ef(ff) {
      return null !== ff && "object" === typeof ff ? ff.valueOf() : ff
    }
    var af = If(8287);
    const df = Symbol("implicit");

    function sf() {
      var ff = new bf,
        tf = [],
        If = [],
        ef = df;

      function Lf(bf) {
        let Lf = ff.get(bf);
        if (void 0 === Lf) {
          if (ef !== df) return ef;
          ff.set(bf, Lf = tf.push(bf) - 1)
        }
        return If[Lf % If.length]
      }
      return Lf.domain = function(If) {
        if (!arguments.length) return tf.slice();
        tf = [], ff = new bf;
        for (const bf of If) ff.has(bf) || ff.set(bf, tf.push(bf) - 1);
        return Lf
      }, Lf.range = function(ff) {
        return arguments.length ? (If = Array.from(ff), Lf) : If.slice()
      }, Lf.unknown = function(ff) {
        return arguments.length ? (ef = ff, Lf) : ef
      }, Lf.copy = function() {
        return sf(tf, If).unknown(ef)
      }, af.f.apply(Lf, arguments), Lf
    }
  },
  8360: (ff, tf, If) => {
    If.d(tf, {
      e: () => bf
    });
    Array.prototype.slice;

    function bf(ff) {
      return "object" === typeof ff && "length" in ff ? ff : Array.from(ff)
    }
  },
  8236: (ff, tf, If) => {
    function bf(ff) {
      return function() {
        return ff
      }
    }
    If.d(tf, {
      d: () => bf
    })
  },
  8244: (ff, tf, If) => {
    If.d(tf, {
      d: () => df
    });
    const bf = Math.PI,
      ef = 2 * bf,
      Lf = 1e-6,
      nf = ef - Lf;

    function Ef(ff) {
      this._ += ff[0];
      for (let tf = 1, If = ff.length; tf < If; ++tf) this._ += arguments[tf] + ff[tf]
    }
    class af {
      constructor(ff) {
        this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == ff ? Ef : function(ff) {
          let tf = Math.floor(ff);
          if (!(tf >= 0)) throw new Error(`invalid digits: ${ff}`);
          if (tf > 15) return Ef;
          const If = 10 ** tf;
          return function(ff) {
            this._ += ff[0];
            for (let tf = 1, bf = ff.length; tf < bf; ++tf) this._ += Math.round(arguments[tf] * If) / If + ff[tf]
          }
        }(ff)
      }
      moveTo(ff, tf) {
        this._append`M${this._x0=this._x1=+ff},${this._y0=this._y1=+tf}`
      }
      closePath() {
        null !== this._x1 && (this._x1 = this._x0, this._y1 = this._y0, this._append`Z`)
      }
      lineTo(ff, tf) {
        this._append`L${this._x1=+ff},${this._y1=+tf}`
      }
      quadraticCurveTo(ff, tf, If, bf) {
        this._append`Q${+ff},${+tf},${this._x1=+If},${this._y1=+bf}`
      }
      bezierCurveTo(ff, tf, If, bf, ef, Lf) {
        this._append`C${+ff},${+tf},${+If},${+bf},${this._x1=+ef},${this._y1=+Lf}`
      }
      arcTo(ff, tf, If, ef, nf) {
        if (ff = +ff, tf = +tf, If = +If, ef = +ef, (nf = +nf) < 0) throw new Error(`negative radius: ${nf}`);
        let Ef = this._x1,
          af = this._y1,
          df = If - ff,
          sf = ef - tf,
          Df = Ef - ff,
          zf = af - tf,
          uf = Df * Df + zf * zf;
        if (null === this._x1) this._append`M${this._x1=ff},${this._y1=tf}`;
        else if (uf > Lf)
          if (Math.abs(zf * df - sf * Df) > Lf && nf) {
            let Xf = If - Ef,
              of = ef - af,
              Cf = df * df + sf * sf,
              wf = Xf * Xf + of * of,
              Uf = Math.sqrt(Cf),
              Jf = Math.sqrt(uf),
              rf = nf * Math.tan((bf - Math.acos((Cf + uf - wf) / (2 * Uf * Jf))) / 2),
              Tf = rf / Jf,
              Of = rf / Uf;
            Math.abs(Tf - 1) > Lf && this._append`L${ff+Tf*Df},${tf+Tf*zf}`, this._append`A${nf},${nf},0,0,${+(zf*Xf>Df*of)},${this._x1=ff+Of*df},${this._y1=tf+Of*sf}`
          } else this._append`L${this._x1=ff},${this._y1=tf}`;
        else;
      }
      arc(ff, tf, If, Ef, af, df) {
        if (ff = +ff, tf = +tf, df = !!df, (If = +If) < 0) throw new Error(`negative radius: ${If}`);
        let sf = If * Math.cos(Ef),
          Df = If * Math.sin(Ef),
          zf = ff + sf,
          uf = tf + Df,
          Xf = 1 ^ df,
          of = df ? Ef - af : af - Ef;
        null === this._x1 ? this._append`M${zf},${uf}` : (Math.abs(this._x1 - zf) > Lf || Math.abs(this._y1 - uf) > Lf) && this._append`L${zf},${uf}`, If && (of < 0 && (of = of % ef + ef), of > nf ? this._append`A${If},${If},0,1,${Xf},${ff-sf},${tf-Df}A${If},${If},0,1,${Xf},${this._x1=zf},${this._y1=uf}` : of > Lf && this._append`A${If},${If},0,${+(of>=bf)},${Xf},${this._x1=ff+If*Math.cos(af)},${this._y1=tf+If*Math.sin(af)}`)
      }
      rect(ff, tf, If, bf) {
        this._append`M${this._x0=this._x1=+ff},${this._y0=this._y1=+tf}h${If=+If}v${+bf}h${-If}Z`
      }
      toString() {
        return this._
      }
    }

    function df(ff) {
      let tf = 3;
      return ff.digits = function(If) {
        if (!arguments.length) return tf;
        if (null == If) tf = null;
        else {
          const ff = Math.floor(If);
          if (!(ff >= 0)) throw new RangeError(`invalid digits: ${If}`);
          tf = ff
        }
        return ff
      }, () => new af(tf)
    }
    af.prototype
  },
  8111: (ff, tf, If) => {
    If.d(tf, {
      b: () => Lf
    });
    var bf = !0,
      ef = "Invariant failed";

    function Lf(ff, tf) {
      if (!ff) {
        if (bf) throw new Error(ef);
        var If = "function" === typeof tf ? tf() : tf,
          Lf = If ? "".concat(ef, ": ").concat(If) : ef;
        throw new Error(Lf)
      }
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);