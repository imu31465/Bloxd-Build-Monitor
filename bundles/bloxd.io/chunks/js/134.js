/*! For license information please see 31brog.134.0948d66c.chunk.js.LICENSE.txt */
export const id = 134;
export const ids = [134];
export const modules = {
  7486: function(rr, Lr, tr) {
    var pr;
    ! function() {
      var sr, Kr = 1e9,
        Cr = {
          precision: 20,
          rounding: 4,
          toExpNeg: -7,
          toExpPos: 21,
          LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
        },
        br = !0,
        kr = "[DecimalError] ",
        Sr = kr + "Invalid argument: ",
        Rr = kr + "Exponent out of range: ",
        Nr = Math.floor,
        yr = Math.pow,
        qr = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
        Br = 1e7,
        ar = 9007199254740991,
        er = Nr(1286742750677284.5),
        Zr = {};

      function vr(rr, Lr) {
        var tr, pr, sr, Kr, Cr, kr, Sr, Rr, Nr = rr.constructor,
          yr = Nr.precision;
        if (!rr.s || !Lr.s) return Lr.s || (Lr = new Nr(rr)), br ? Er(Lr, yr) : Lr;
        if (Sr = rr.d, Rr = Lr.d, Cr = rr.e, sr = Lr.e, Sr = Sr.slice(), Kr = Cr - sr) {
          for (Kr < 0 ? (pr = Sr, Kr = -Kr, kr = Rr.length) : (pr = Rr, sr = Cr, kr = Sr.length), Kr > (kr = (Cr = Math.ceil(yr / 7)) > kr ? Cr + 1 : kr + 1) && (Kr = kr, pr.length = 1), pr.reverse(); Kr--;) pr.push(0);
          pr.reverse()
        }
        for ((kr = Sr.length) - (Kr = Rr.length) < 0 && (Kr = kr, pr = Rr, Rr = Sr, Sr = pr), tr = 0; Kr;) tr = (Sr[--Kr] = Sr[Kr] + Rr[Kr] + tr) / Br | 0, Sr[Kr] %= Br;
        for (tr && (Sr.unshift(tr), ++sr), kr = Sr.length; 0 == Sr[--kr];) Sr.pop();
        return Lr.d = Sr, Lr.e = sr, br ? Er(Lr, yr) : Lr
      }

      function wr(rr, Lr, tr) {
        if (rr !== ~~rr || rr < Lr || rr > tr) throw Error(Sr + rr)
      }

      function xr(rr) {
        var Lr, tr, pr, sr = rr.length - 1,
          Kr = "",
          Cr = rr[0];
        if (sr > 0) {
          for (Kr += Cr, Lr = 1; Lr < sr; Lr++)(tr = 7 - (pr = rr[Lr] + "").length) && (Kr += fr(tr)), Kr += pr;
          (tr = 7 - (pr = (Cr = rr[Lr]) + "").length) && (Kr += fr(tr))
        } else if (0 === Cr) return "0";
        for (; Cr % 10 === 0;) Cr /= 10;
        return Kr + Cr
      }
      Zr.absoluteValue = Zr.abs = function() {
        var rr = new this.constructor(this);
        return rr.s && (rr.s = 1), rr
      }, Zr.comparedTo = Zr.cmp = function(rr) {
        var Lr, tr, pr, sr, Kr = this;
        if (rr = new Kr.constructor(rr), Kr.s !== rr.s) return Kr.s || -rr.s;
        if (Kr.e !== rr.e) return Kr.e > rr.e ^ Kr.s < 0 ? 1 : -1;
        for (Lr = 0, tr = (pr = Kr.d.length) < (sr = rr.d.length) ? pr : sr; Lr < tr; ++Lr)
          if (Kr.d[Lr] !== rr.d[Lr]) return Kr.d[Lr] > rr.d[Lr] ^ Kr.s < 0 ? 1 : -1;
        return pr === sr ? 0 : pr > sr ^ Kr.s < 0 ? 1 : -1
      }, Zr.decimalPlaces = Zr.dp = function() {
        var rr = this,
          Lr = rr.d.length - 1,
          tr = 7 * (Lr - rr.e);
        if (Lr = rr.d[Lr])
          for (; Lr % 10 == 0; Lr /= 10) tr--;
        return tr < 0 ? 0 : tr
      }, Zr.dividedBy = Zr.div = function(rr) {
        return jr(this, new this.constructor(rr))
      }, Zr.dividedToIntegerBy = Zr.idiv = function(rr) {
        var Lr = this.constructor;
        return Er(jr(this, new Lr(rr), 0, 1), Lr.precision)
      }, Zr.equals = Zr.eq = function(rr) {
        return !this.cmp(rr)
      }, Zr.exponent = function() {
        return cr(this)
      }, Zr.greaterThan = Zr.gt = function(rr) {
        return this.cmp(rr) > 0
      }, Zr.greaterThanOrEqualTo = Zr.gte = function(rr) {
        return this.cmp(rr) >= 0
      }, Zr.isInteger = Zr.isint = function() {
        return this.e > this.d.length - 2
      }, Zr.isNegative = Zr.isneg = function() {
        return this.s < 0
      }, Zr.isPositive = Zr.ispos = function() {
        return this.s > 0
      }, Zr.isZero = function() {
        return 0 === this.s
      }, Zr.lessThan = Zr.lt = function(rr) {
        return this.cmp(rr) < 0
      }, Zr.lessThanOrEqualTo = Zr.lte = function(rr) {
        return this.cmp(rr) < 1
      }, Zr.logarithm = Zr.log = function(rr) {
        var Lr, tr = this,
          pr = tr.constructor,
          Kr = pr.precision,
          Cr = Kr + 5;
        if (void 0 === rr) rr = new pr(10);
        else if ((rr = new pr(rr)).s < 1 || rr.eq(sr)) throw Error(kr + "NaN");
        if (tr.s < 1) throw Error(kr + (tr.s ? "NaN" : "-Infinity"));
        return tr.eq(sr) ? new pr(0) : (br = !1, Lr = jr(ur(tr, Cr), ur(rr, Cr), Cr), br = !0, Er(Lr, Kr))
      }, Zr.minus = Zr.sub = function(rr) {
        var Lr = this;
        return rr = new Lr.constructor(rr), Lr.s == rr.s ? Yr(Lr, rr) : vr(Lr, (rr.s = -rr.s, rr))
      }, Zr.modulo = Zr.mod = function(rr) {
        var Lr, tr = this,
          pr = tr.constructor,
          sr = pr.precision;
        if (!(rr = new pr(rr)).s) throw Error(kr + "NaN");
        return tr.s ? (br = !1, Lr = jr(tr, rr, 0, 1).times(rr), br = !0, tr.minus(Lr)) : Er(new pr(tr), sr)
      }, Zr.naturalExponential = Zr.exp = function() {
        return gr(this)
      }, Zr.naturalLogarithm = Zr.ln = function() {
        return ur(this)
      }, Zr.negated = Zr.neg = function() {
        var rr = new this.constructor(this);
        return rr.s = -rr.s || 0, rr
      }, Zr.plus = Zr.add = function(rr) {
        var Lr = this;
        return rr = new Lr.constructor(rr), Lr.s == rr.s ? vr(Lr, rr) : Yr(Lr, (rr.s = -rr.s, rr))
      }, Zr.precision = Zr.sd = function(rr) {
        var Lr, tr, pr, sr = this;
        if (void 0 !== rr && rr !== !!rr && 1 !== rr && 0 !== rr) throw Error(Sr + rr);
        if (Lr = cr(sr) + 1, tr = 7 * (pr = sr.d.length - 1) + 1, pr = sr.d[pr]) {
          for (; pr % 10 == 0; pr /= 10) tr--;
          for (pr = sr.d[0]; pr >= 10; pr /= 10) tr++
        }
        return rr && Lr > tr ? Lr : tr
      }, Zr.squareRoot = Zr.sqrt = function() {
        var rr, Lr, tr, pr, sr, Kr, Cr, Sr = this,
          Rr = Sr.constructor;
        if (Sr.s < 1) {
          if (!Sr.s) return new Rr(0);
          throw Error(kr + "NaN")
        }
        for (rr = cr(Sr), br = !1, 0 == (sr = Math.sqrt(+Sr)) || sr == 1 / 0 ? (((Lr = xr(Sr.d)).length + rr) % 2 == 0 && (Lr += "0"), sr = Math.sqrt(Lr), rr = Nr((rr + 1) / 2) - (rr < 0 || rr % 2), pr = new Rr(Lr = sr == 1 / 0 ? "1e" + rr : (Lr = sr.toExponential()).slice(0, Lr.indexOf("e") + 1) + rr)) : pr = new Rr(sr.toString()), sr = Cr = (tr = Rr.precision) + 3;;)
          if (pr = (Kr = pr).plus(jr(Sr, Kr, Cr + 2)).times(.5), xr(Kr.d).slice(0, Cr) === (Lr = xr(pr.d)).slice(0, Cr)) {
            if (Lr = Lr.slice(Cr - 3, Cr + 1), sr == Cr && "4999" == Lr) {
              if (Er(Kr, tr + 1, 0), Kr.times(Kr).eq(Sr)) {
                pr = Kr;
                break
              }
            } else if ("9999" != Lr) break;
            Cr += 4
          } return br = !0, Er(pr, tr)
      }, Zr.times = Zr.mul = function(rr) {
        var Lr, tr, pr, sr, Kr, Cr, kr, Sr, Rr, Nr = this,
          yr = Nr.constructor,
          qr = Nr.d,
          ar = (rr = new yr(rr)).d;
        if (!Nr.s || !rr.s) return new yr(0);
        for (rr.s *= Nr.s, tr = Nr.e + rr.e, (Sr = qr.length) < (Rr = ar.length) && (Kr = qr, qr = ar, ar = Kr, Cr = Sr, Sr = Rr, Rr = Cr), Kr = [], pr = Cr = Sr + Rr; pr--;) Kr.push(0);
        for (pr = Rr; --pr >= 0;) {
          for (Lr = 0, sr = Sr + pr; sr > pr;) kr = Kr[sr] + ar[pr] * qr[sr - pr - 1] + Lr, Kr[sr--] = kr % Br | 0, Lr = kr / Br | 0;
          Kr[sr] = (Kr[sr] + Lr) % Br | 0
        }
        for (; !Kr[--Cr];) Kr.pop();
        return Lr ? ++tr : Kr.shift(), rr.d = Kr, rr.e = tr, br ? Er(rr, yr.precision) : rr
      }, Zr.toDecimalPlaces = Zr.todp = function(rr, Lr) {
        var tr = this,
          pr = tr.constructor;
        return tr = new pr(tr), void 0 === rr ? tr : (wr(rr, 0, Kr), void 0 === Lr ? Lr = pr.rounding : wr(Lr, 0, 8), Er(tr, rr + cr(tr) + 1, Lr))
      }, Zr.toExponential = function(rr, Lr) {
        var tr, pr = this,
          sr = pr.constructor;
        return void 0 === rr ? tr = Fr(pr, !0) : (wr(rr, 0, Kr), void 0 === Lr ? Lr = sr.rounding : wr(Lr, 0, 8), tr = Fr(pr = Er(new sr(pr), rr + 1, Lr), !0, rr + 1)), tr
      }, Zr.toFixed = function(rr, Lr) {
        var tr, pr, sr = this,
          Cr = sr.constructor;
        return void 0 === rr ? Fr(sr) : (wr(rr, 0, Kr), void 0 === Lr ? Lr = Cr.rounding : wr(Lr, 0, 8), tr = Fr((pr = Er(new Cr(sr), rr + cr(sr) + 1, Lr)).abs(), !1, rr + cr(pr) + 1), sr.isneg() && !sr.isZero() ? "-" + tr : tr)
      }, Zr.toInteger = Zr.toint = function() {
        var rr = this,
          Lr = rr.constructor;
        return Er(new Lr(rr), cr(rr) + 1, Lr.rounding)
      }, Zr.toNumber = function() {
        return +this
      }, Zr.toPower = Zr.pow = function(rr) {
        var Lr, tr, pr, Kr, Cr, Sr, Rr = this,
          yr = Rr.constructor,
          qr = +(rr = new yr(rr));
        if (!rr.s) return new yr(sr);
        if (!(Rr = new yr(Rr)).s) {
          if (rr.s < 1) throw Error(kr + "Infinity");
          return Rr
        }
        if (Rr.eq(sr)) return Rr;
        if (pr = yr.precision, rr.eq(sr)) return Er(Rr, pr);
        if (Sr = (Lr = rr.e) >= (tr = rr.d.length - 1), Cr = Rr.s, Sr) {
          if ((tr = qr < 0 ? -qr : qr) <= ar) {
            for (Kr = new yr(sr), Lr = Math.ceil(pr / 7 + 4), br = !1; tr % 2 && ir((Kr = Kr.times(Rr)).d, Lr), 0 !== (tr = Nr(tr / 2));) ir((Rr = Rr.times(Rr)).d, Lr);
            return br = !0, rr.s < 0 ? new yr(sr).div(Kr) : Er(Kr, pr)
          }
        } else if (Cr < 0) throw Error(kr + "NaN");
        return Cr = Cr < 0 && 1 & rr.d[Math.max(Lr, tr)] ? -1 : 1, Rr.s = 1, br = !1, Kr = rr.times(ur(Rr, pr + 12)), br = !0, (Kr = gr(Kr)).s = Cr, Kr
      }, Zr.toPrecision = function(rr, Lr) {
        var tr, pr, sr = this,
          Cr = sr.constructor;
        return void 0 === rr ? pr = Fr(sr, (tr = cr(sr)) <= Cr.toExpNeg || tr >= Cr.toExpPos) : (wr(rr, 1, Kr), void 0 === Lr ? Lr = Cr.rounding : wr(Lr, 0, 8), pr = Fr(sr = Er(new Cr(sr), rr, Lr), rr <= (tr = cr(sr)) || tr <= Cr.toExpNeg, rr)), pr
      }, Zr.toSignificantDigits = Zr.tosd = function(rr, Lr) {
        var tr = this.constructor;
        return void 0 === rr ? (rr = tr.precision, Lr = tr.rounding) : (wr(rr, 1, Kr), void 0 === Lr ? Lr = tr.rounding : wr(Lr, 0, 8)), Er(new tr(this), rr, Lr)
      }, Zr.toString = Zr.valueOf = Zr.val = Zr.toJSON = function() {
        var rr = this,
          Lr = cr(rr),
          tr = rr.constructor;
        return Fr(rr, Lr <= tr.toExpNeg || Lr >= tr.toExpPos)
      };
      var jr = function() {
        function rr(rr, Lr) {
          var tr, pr = 0,
            sr = rr.length;
          for (rr = rr.slice(); sr--;) tr = rr[sr] * Lr + pr, rr[sr] = tr % Br | 0, pr = tr / Br | 0;
          return pr && rr.unshift(pr), rr
        }

        function Lr(rr, Lr, tr, pr) {
          var sr, Kr;
          if (tr != pr) Kr = tr > pr ? 1 : -1;
          else
            for (sr = Kr = 0; sr < tr; sr++)
              if (rr[sr] != Lr[sr]) {
                Kr = rr[sr] > Lr[sr] ? 1 : -1;
                break
              } return Kr
        }

        function tr(rr, Lr, tr) {
          for (var pr = 0; tr--;) rr[tr] -= pr, pr = rr[tr] < Lr[tr] ? 1 : 0, rr[tr] = pr * Br + rr[tr] - Lr[tr];
          for (; !rr[0] && rr.length > 1;) rr.shift()
        }
        return function(pr, sr, Kr, Cr) {
          var br, Sr, Rr, Nr, yr, qr, ar, er, Zr, vr, wr, xr, jr, gr, lr, fr, ur, Hr, Yr = pr.constructor,
            Fr = pr.s == sr.s ? 1 : -1,
            ir = pr.d,
            nr = sr.d;
          if (!pr.s) return new Yr(pr);
          if (!sr.s) throw Error(kr + "Division by zero");
          for (Sr = pr.e - sr.e, ur = nr.length, lr = ir.length, er = (ar = new Yr(Fr)).d = [], Rr = 0; nr[Rr] == (ir[Rr] || 0);) ++Rr;
          if (nr[Rr] > (ir[Rr] || 0) && --Sr, (xr = null == Kr ? Kr = Yr.precision : Cr ? Kr + (cr(pr) - cr(sr)) + 1 : Kr) < 0) return new Yr(0);
          if (xr = xr / 7 + 2 | 0, Rr = 0, 1 == ur)
            for (Nr = 0, nr = nr[0], xr++;
              (Rr < lr || Nr) && xr--; Rr++) jr = Nr * Br + (ir[Rr] || 0), er[Rr] = jr / nr | 0, Nr = jr % nr | 0;
          else {
            for ((Nr = Br / (nr[0] + 1) | 0) > 1 && (nr = rr(nr, Nr), ir = rr(ir, Nr), ur = nr.length, lr = ir.length), gr = ur, vr = (Zr = ir.slice(0, ur)).length; vr < ur;) Zr[vr++] = 0;
            (Hr = nr.slice()).unshift(0), fr = nr[0], nr[1] >= Br / 2 && ++fr;
            do {
              Nr = 0, (br = Lr(nr, Zr, ur, vr)) < 0 ? (wr = Zr[0], ur != vr && (wr = wr * Br + (Zr[1] || 0)), (Nr = wr / fr | 0) > 1 ? (Nr >= Br && (Nr = Br - 1), 1 == (br = Lr(yr = rr(nr, Nr), Zr, qr = yr.length, vr = Zr.length)) && (Nr--, tr(yr, ur < qr ? Hr : nr, qr))) : (0 == Nr && (br = Nr = 1), yr = nr.slice()), (qr = yr.length) < vr && yr.unshift(0), tr(Zr, yr, vr), -1 == br && (br = Lr(nr, Zr, ur, vr = Zr.length)) < 1 && (Nr++, tr(Zr, ur < vr ? Hr : nr, vr)), vr = Zr.length) : 0 === br && (Nr++, Zr = [0]), er[Rr++] = Nr, br && Zr[0] ? Zr[vr++] = ir[gr] || 0 : (Zr = [ir[gr]], vr = 1)
            } while ((gr++ < lr || void 0 !== Zr[0]) && xr--)
          }
          return er[0] || er.shift(), ar.e = Sr, Er(ar, Cr ? Kr + cr(ar) + 1 : Kr)
        }
      }();

      function gr(rr, Lr) {
        var tr, pr, Kr, Cr, kr, Sr = 0,
          Nr = 0,
          qr = rr.constructor,
          Br = qr.precision;
        if (cr(rr) > 16) throw Error(Rr + cr(rr));
        if (!rr.s) return new qr(sr);
        for (null == Lr ? (br = !1, kr = Br) : kr = Lr, Cr = new qr(.03125); rr.abs().gte(.1);) rr = rr.times(Cr), Nr += 5;
        for (kr += Math.log(yr(2, Nr)) / Math.LN10 * 2 + 5 | 0, tr = pr = Kr = new qr(sr), qr.precision = kr;;) {
          if (pr = Er(pr.times(rr), kr), tr = tr.times(++Sr), xr((Cr = Kr.plus(jr(pr, tr, kr))).d).slice(0, kr) === xr(Kr.d).slice(0, kr)) {
            for (; Nr--;) Kr = Er(Kr.times(Kr), kr);
            return qr.precision = Br, null == Lr ? (br = !0, Er(Kr, Br)) : Kr
          }
          Kr = Cr
        }
      }

      function cr(rr) {
        for (var Lr = 7 * rr.e, tr = rr.d[0]; tr >= 10; tr /= 10) Lr++;
        return Lr
      }

      function lr(rr, Lr, tr) {
        if (Lr > rr.LN10.sd()) throw br = !0, tr && (rr.precision = tr), Error(kr + "LN10 precision limit exceeded");
        return Er(new rr(rr.LN10), Lr)
      }

      function fr(rr) {
        for (var Lr = ""; rr--;) Lr += "0";
        return Lr
      }

      function ur(rr, Lr) {
        var tr, pr, Kr, Cr, Sr, Rr, Nr, yr, qr, Br = 1,
          ar = rr,
          er = ar.d,
          Zr = ar.constructor,
          vr = Zr.precision;
        if (ar.s < 1) throw Error(kr + (ar.s ? "NaN" : "-Infinity"));
        if (ar.eq(sr)) return new Zr(0);
        if (null == Lr ? (br = !1, yr = vr) : yr = Lr, ar.eq(10)) return null == Lr && (br = !0), lr(Zr, yr);
        if (yr += 10, Zr.precision = yr, pr = (tr = xr(er)).charAt(0), Cr = cr(ar), !(Math.abs(Cr) < 15e14)) return Nr = lr(Zr, yr + 2, vr).times(Cr + ""), ar = ur(new Zr(pr + "." + tr.slice(1)), yr - 10).plus(Nr), Zr.precision = vr, null == Lr ? (br = !0, Er(ar, vr)) : ar;
        for (; pr < 7 && 1 != pr || 1 == pr && tr.charAt(1) > 3;) pr = (tr = xr((ar = ar.times(rr)).d)).charAt(0), Br++;
        for (Cr = cr(ar), pr > 1 ? (ar = new Zr("0." + tr), Cr++) : ar = new Zr(pr + "." + tr.slice(1)), Rr = Sr = ar = jr(ar.minus(sr), ar.plus(sr), yr), qr = Er(ar.times(ar), yr), Kr = 3;;) {
          if (Sr = Er(Sr.times(qr), yr), xr((Nr = Rr.plus(jr(Sr, new Zr(Kr), yr))).d).slice(0, yr) === xr(Rr.d).slice(0, yr)) return Rr = Rr.times(2), 0 !== Cr && (Rr = Rr.plus(lr(Zr, yr + 2, vr).times(Cr + ""))), Rr = jr(Rr, new Zr(Br), yr), Zr.precision = vr, null == Lr ? (br = !0, Er(Rr, vr)) : Rr;
          Rr = Nr, Kr += 2
        }
      }

      function Hr(rr, Lr) {
        var tr, pr, sr;
        for ((tr = Lr.indexOf(".")) > -1 && (Lr = Lr.replace(".", "")), (pr = Lr.search(/e/i)) > 0 ? (tr < 0 && (tr = pr), tr += +Lr.slice(pr + 1), Lr = Lr.substring(0, pr)) : tr < 0 && (tr = Lr.length), pr = 0; 48 === Lr.charCodeAt(pr);) ++pr;
        for (sr = Lr.length; 48 === Lr.charCodeAt(sr - 1);) --sr;
        if (Lr = Lr.slice(pr, sr)) {
          if (sr -= pr, tr = tr - pr - 1, rr.e = Nr(tr / 7), rr.d = [], pr = (tr + 1) % 7, tr < 0 && (pr += 7), pr < sr) {
            for (pr && rr.d.push(+Lr.slice(0, pr)), sr -= 7; pr < sr;) rr.d.push(+Lr.slice(pr, pr += 7));
            pr = 7 - (Lr = Lr.slice(pr)).length
          } else pr -= sr;
          for (; pr--;) Lr += "0";
          if (rr.d.push(+Lr), br && (rr.e > er || rr.e < -er)) throw Error(Rr + tr)
        } else rr.s = 0, rr.e = 0, rr.d = [0];
        return rr
      }

      function Er(rr, Lr, tr) {
        var pr, sr, Kr, Cr, kr, Sr, qr, ar, Zr = rr.d;
        for (Cr = 1, Kr = Zr[0]; Kr >= 10; Kr /= 10) Cr++;
        if ((pr = Lr - Cr) < 0) pr += 7, sr = Lr, qr = Zr[ar = 0];
        else {
          if ((ar = Math.ceil((pr + 1) / 7)) >= (Kr = Zr.length)) return rr;
          for (qr = Kr = Zr[ar], Cr = 1; Kr >= 10; Kr /= 10) Cr++;
          sr = (pr %= 7) - 7 + Cr
        }
        if (void 0 !== tr && (kr = qr / (Kr = yr(10, Cr - sr - 1)) % 10 | 0, Sr = Lr < 0 || void 0 !== Zr[ar + 1] || qr % Kr, Sr = tr < 4 ? (kr || Sr) && (0 == tr || tr == (rr.s < 0 ? 3 : 2)) : kr > 5 || 5 == kr && (4 == tr || Sr || 6 == tr && (pr > 0 ? sr > 0 ? qr / yr(10, Cr - sr) : 0 : Zr[ar - 1]) % 10 & 1 || tr == (rr.s < 0 ? 8 : 7))), Lr < 1 || !Zr[0]) return Sr ? (Kr = cr(rr), Zr.length = 1, Lr = Lr - Kr - 1, Zr[0] = yr(10, (7 - Lr % 7) % 7), rr.e = Nr(-Lr / 7) || 0) : (Zr.length = 1, Zr[0] = rr.e = rr.s = 0), rr;
        if (0 == pr ? (Zr.length = ar, Kr = 1, ar--) : (Zr.length = ar + 1, Kr = yr(10, 7 - pr), Zr[ar] = sr > 0 ? (qr / yr(10, Cr - sr) % yr(10, sr) | 0) * Kr : 0), Sr)
          for (;;) {
            if (0 == ar) {
              (Zr[0] += Kr) == Br && (Zr[0] = 1, ++rr.e);
              break
            }
            if (Zr[ar] += Kr, Zr[ar] != Br) break;
            Zr[ar--] = 0, Kr = 1
          }
        for (pr = Zr.length; 0 === Zr[--pr];) Zr.pop();
        if (br && (rr.e > er || rr.e < -er)) throw Error(Rr + cr(rr));
        return rr
      }

      function Yr(rr, Lr) {
        var tr, pr, sr, Kr, Cr, kr, Sr, Rr, Nr, yr, qr = rr.constructor,
          ar = qr.precision;
        if (!rr.s || !Lr.s) return Lr.s ? Lr.s = -Lr.s : Lr = new qr(rr), br ? Er(Lr, ar) : Lr;
        if (Sr = rr.d, yr = Lr.d, pr = Lr.e, Rr = rr.e, Sr = Sr.slice(), Cr = Rr - pr) {
          for ((Nr = Cr < 0) ? (tr = Sr, Cr = -Cr, kr = yr.length) : (tr = yr, pr = Rr, kr = Sr.length), Cr > (sr = Math.max(Math.ceil(ar / 7), kr) + 2) && (Cr = sr, tr.length = 1), tr.reverse(), sr = Cr; sr--;) tr.push(0);
          tr.reverse()
        } else {
          for ((Nr = (sr = Sr.length) < (kr = yr.length)) && (kr = sr), sr = 0; sr < kr; sr++)
            if (Sr[sr] != yr[sr]) {
              Nr = Sr[sr] < yr[sr];
              break
            } Cr = 0
        }
        for (Nr && (tr = Sr, Sr = yr, yr = tr, Lr.s = -Lr.s), kr = Sr.length, sr = yr.length - kr; sr > 0; --sr) Sr[kr++] = 0;
        for (sr = yr.length; sr > Cr;) {
          if (Sr[--sr] < yr[sr]) {
            for (Kr = sr; Kr && 0 === Sr[--Kr];) Sr[Kr] = Br - 1;
            --Sr[Kr], Sr[sr] += Br
          }
          Sr[sr] -= yr[sr]
        }
        for (; 0 === Sr[--kr];) Sr.pop();
        for (; 0 === Sr[0]; Sr.shift()) --pr;
        return Sr[0] ? (Lr.d = Sr, Lr.e = pr, br ? Er(Lr, ar) : Lr) : new qr(0)
      }

      function Fr(rr, Lr, tr) {
        var pr, sr = cr(rr),
          Kr = xr(rr.d),
          Cr = Kr.length;
        return Lr ? (tr && (pr = tr - Cr) > 0 ? Kr = Kr.charAt(0) + "." + Kr.slice(1) + fr(pr) : Cr > 1 && (Kr = Kr.charAt(0) + "." + Kr.slice(1)), Kr = Kr + (sr < 0 ? "e" : "e+") + sr) : sr < 0 ? (Kr = "0." + fr(-sr - 1) + Kr, tr && (pr = tr - Cr) > 0 && (Kr += fr(pr))) : sr >= Cr ? (Kr += fr(sr + 1 - Cr), tr && (pr = tr - sr - 1) > 0 && (Kr = Kr + "." + fr(pr))) : ((pr = sr + 1) < Cr && (Kr = Kr.slice(0, pr) + "." + Kr.slice(pr)), tr && (pr = tr - Cr) > 0 && (sr + 1 === Cr && (Kr += "."), Kr += fr(pr))), rr.s < 0 ? "-" + Kr : Kr
      }

      function ir(rr, Lr) {
        if (rr.length > Lr) return rr.length = Lr, !0
      }

      function nr(rr) {
        if (!rr || "object" !== typeof rr) throw Error(kr + "Object expected");
        var Lr, tr, pr, sr = ["precision", 1, Kr, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
        for (Lr = 0; Lr < sr.length; Lr += 3)
          if (void 0 !== (pr = rr[tr = sr[Lr]])) {
            if (!(Nr(pr) === pr && pr >= sr[Lr + 1] && pr <= sr[Lr + 2])) throw Error(Sr + tr + ": " + pr);
            this[tr] = pr
          } if (void 0 !== (pr = rr[tr = "LN10"])) {
          if (pr != Math.LN10) throw Error(Sr + tr + ": " + pr);
          this[tr] = new this(pr)
        }
        return this
      }
      Cr = function rr(Lr) {
        var tr, pr, sr;

        function Kr(rr) {
          var Lr = this;
          if (!(Lr instanceof Kr)) return new Kr(rr);
          if (Lr.constructor = Kr, rr instanceof Kr) return Lr.s = rr.s, Lr.e = rr.e, void(Lr.d = (rr = rr.d) ? rr.slice() : rr);
          if ("number" === typeof rr) {
            if (0 * rr !== 0) throw Error(Sr + rr);
            if (rr > 0) Lr.s = 1;
            else {
              if (!(rr < 0)) return Lr.s = 0, Lr.e = 0, void(Lr.d = [0]);
              rr = -rr, Lr.s = -1
            }
            return rr === ~~rr && rr < 1e7 ? (Lr.e = 0, void(Lr.d = [rr])) : Hr(Lr, rr.toString())
          }
          if ("string" !== typeof rr) throw Error(Sr + rr);
          if (45 === rr.charCodeAt(0) ? (rr = rr.slice(1), Lr.s = -1) : Lr.s = 1, !qr.test(rr)) throw Error(Sr + rr);
          Hr(Lr, rr)
        }
        if (Kr.prototype = Zr, Kr.ROUND_UP = 0, Kr.ROUND_DOWN = 1, Kr.ROUND_CEIL = 2, Kr.ROUND_FLOOR = 3, Kr.ROUND_HALF_UP = 4, Kr.ROUND_HALF_DOWN = 5, Kr.ROUND_HALF_EVEN = 6, Kr.ROUND_HALF_CEIL = 7, Kr.ROUND_HALF_FLOOR = 8, Kr.clone = rr, Kr.config = Kr.set = nr, void 0 === Lr && (Lr = {}), Lr)
          for (sr = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], tr = 0; tr < sr.length;) Lr.hasOwnProperty(pr = sr[tr++]) || (Lr[pr] = this[pr]);
        return Kr.config(Lr), Kr
      }(Cr), Cr.default = Cr.Decimal = Cr, sr = new Cr(1), void 0 === (pr = function() {
        return Cr
      }.call(Lr, tr, Lr, rr)) || (rr.exports = pr)
    }()
  },
  7061: (rr, Lr, tr) => {
    var pr = tr(6524)(tr(6365), "DataView");
    rr.exports = pr
  },
  6503: (rr, Lr, tr) => {
    var pr = tr(6508),
      sr = tr(6569),
      Kr = tr(6572),
      Cr = tr(6574),
      br = tr(6580);

    function kr(rr) {
      var Lr = -1,
        tr = null == rr ? 0 : rr.length;
      for (this.clear(); ++Lr < tr;) {
        var pr = rr[Lr];
        this.set(pr[0], pr[1])
      }
    }
    kr.prototype.clear = pr, kr.prototype.delete = sr, kr.prototype.get = Kr, kr.prototype.has = Cr, kr.prototype.set = br, rr.exports = kr
  },
  6588: (rr, Lr, tr) => {
    var pr = tr(6593),
      sr = tr(6596),
      Kr = tr(6605),
      Cr = tr(6609),
      br = tr(6616);

    function kr(rr) {
      var Lr = -1,
        tr = null == rr ? 0 : rr.length;
      for (this.clear(); ++Lr < tr;) {
        var pr = rr[Lr];
        this.set(pr[0], pr[1])
      }
    }
    kr.prototype.clear = pr, kr.prototype.delete = sr, kr.prototype.get = Kr, kr.prototype.has = Cr, kr.prototype.set = br, rr.exports = kr
  },
  6624: (rr, Lr, tr) => {
    var pr = tr(6524)(tr(6365), "Map");
    rr.exports = pr
  },
  6493: (rr, Lr, tr) => {
    var pr = tr(6495),
      sr = tr(6632),
      Kr = tr(6646),
      Cr = tr(6654),
      br = tr(6661);

    function kr(rr) {
      var Lr = -1,
        tr = null == rr ? 0 : rr.length;
      for (this.clear(); ++Lr < tr;) {
        var pr = rr[Lr];
        this.set(pr[0], pr[1])
      }
    }
    kr.prototype.clear = pr, kr.prototype.delete = sr, kr.prototype.get = Kr, kr.prototype.has = Cr, kr.prototype.set = br, rr.exports = kr
  },
  7064: (rr, Lr, tr) => {
    var pr = tr(6524)(tr(6365), "Promise");
    rr.exports = pr
  },
  7068: (rr, Lr, tr) => {
    var pr = tr(6524)(tr(6365), "Set");
    rr.exports = pr
  },
  6897: (rr, Lr, tr) => {
    var pr = tr(6493),
      sr = tr(6901),
      Kr = tr(6909);

    function Cr(rr) {
      var Lr = -1,
        tr = null == rr ? 0 : rr.length;
      for (this.__data__ = new pr; ++Lr < tr;) this.add(rr[Lr])
    }
    Cr.prototype.add = Cr.prototype.push = sr, Cr.prototype.has = Kr, rr.exports = Cr
  },
  6839: (rr, Lr, tr) => {
    var pr = tr(6588),
      sr = tr(6842),
      Kr = tr(6850),
      Cr = tr(6859),
      br = tr(6863),
      kr = tr(6871);

    function Sr(rr) {
      var Lr = this.__data__ = new pr(rr);
      this.size = Lr.size
    }
    Sr.prototype.clear = sr, Sr.prototype.delete = Kr, Sr.prototype.get = Cr, Sr.prototype.has = br, Sr.prototype.set = kr, rr.exports = Sr
  },
  6404: (rr, Lr, tr) => {
    var pr = tr(6365).Symbol;
    rr.exports = pr
  },
  6931: (rr, Lr, tr) => {
    var pr = tr(6365).Uint8Array;
    rr.exports = pr
  },
  7072: (rr, Lr, tr) => {
    var pr = tr(6524)(tr(6365), "WeakMap");
    rr.exports = pr
  },
  7203: rr => {
    rr.exports = function(rr, Lr, tr) {
      switch (tr.length) {
        case 0:
          return rr.call(Lr);
        case 1:
          return rr.call(Lr, tr[0]);
        case 2:
          return rr.call(Lr, tr[0], tr[1]);
        case 3:
          return rr.call(Lr, tr[0], tr[1], tr[2])
      }
      return rr.apply(Lr, tr)
    }
  },
  7533: rr => {
    rr.exports = function(rr, Lr) {
      for (var tr = -1, pr = null == rr ? 0 : rr.length; ++tr < pr;)
        if (!Lr(rr[tr], tr, rr)) return !1;
      return !0
    }
  },
  6966: rr => {
    rr.exports = function(rr, Lr) {
      for (var tr = -1, pr = null == rr ? 0 : rr.length, sr = 0, Kr = []; ++tr < pr;) {
        var Cr = rr[tr];
        Lr(Cr, tr, rr) && (Kr[sr++] = Cr)
      }
      return Kr
    }
  },
  7287: (rr, Lr, tr) => {
    var pr = tr(7290);
    rr.exports = function(rr, Lr) {
      return !!(null == rr ? 0 : rr.length) && pr(rr, Lr, 0) > -1
    }
  },
  7313: rr => {
    rr.exports = function(rr, Lr, tr) {
      for (var pr = -1, sr = null == rr ? 0 : rr.length; ++pr < sr;)
        if (tr(Lr, rr[pr])) return !0;
      return !1
    }
  },
  6991: (rr, Lr, tr) => {
    var pr = tr(6995),
      sr = tr(6812),
      Kr = tr(6430),
      Cr = tr(6999),
      br = tr(6771),
      kr = tr(7013),
      Sr = Object.prototype.hasOwnProperty;
    rr.exports = function(rr, Lr) {
      var tr = Kr(rr),
        Rr = !tr && sr(rr),
        Nr = !tr && !Rr && Cr(rr),
        yr = !tr && !Rr && !Nr && kr(rr),
        qr = tr || Rr || Nr || yr,
        Br = qr ? pr(rr.length, String) : [],
        ar = Br.length;
      for (var er in rr) !Lr && !Sr.call(rr, er) || qr && ("length" == er || Nr && ("offset" == er || "parent" == er) || yr && ("buffer" == er || "byteLength" == er || "byteOffset" == er) || br(er, ar)) || Br.push(er);
      return Br
    }
  },
  6675: rr => {
    rr.exports = function(rr, Lr) {
      for (var tr = -1, pr = null == rr ? 0 : rr.length, sr = Array(pr); ++tr < pr;) sr[tr] = Lr(rr[tr], tr, rr);
      return sr
    }
  },
  6800: rr => {
    rr.exports = function(rr, Lr) {
      for (var tr = -1, pr = Lr.length, sr = rr.length; ++tr < pr;) rr[sr + tr] = Lr[tr];
      return rr
    }
  },
  6914: rr => {
    rr.exports = function(rr, Lr) {
      for (var tr = -1, pr = null == rr ? 0 : rr.length; ++tr < pr;)
        if (Lr(rr[tr], tr, rr)) return !0;
      return !1
    }
  },
  7366: rr => {
    rr.exports = function(rr) {
      return rr.split("")
    }
  },
  6600: (rr, Lr, tr) => {
    var pr = tr(6603);
    rr.exports = function(rr, Lr) {
      for (var tr = rr.length; tr--;)
        if (pr(rr[tr][0], Lr)) return tr;
      return -1
    }
  },
  7524: (rr, Lr, tr) => {
    var pr = tr(7221);
    rr.exports = function(rr, Lr, tr) {
      "__proto__" == Lr && pr ? pr(rr, Lr, {
        configurable: !0,
        enumerable: !0,
        value: tr,
        writable: !0
      }) : rr[Lr] = tr
    }
  },
  7136: (rr, Lr, tr) => {
    var pr = tr(7144),
      sr = tr(7171)(pr);
    rr.exports = sr
  },
  7539: (rr, Lr, tr) => {
    var pr = tr(7136);
    rr.exports = function(rr, Lr) {
      var tr = !0;
      return pr(rr, (function(rr, pr, sr) {
        return tr = !!Lr(rr, pr, sr)
      })), tr
    }
  },
  7447: (rr, Lr, tr) => {
    var pr = tr(6392);
    rr.exports = function(rr, Lr, tr) {
      for (var sr = -1, Kr = rr.length; ++sr < Kr;) {
        var Cr = rr[sr],
          br = Lr(Cr);
        if (null != br && (void 0 === kr ? br === br && !pr(br) : tr(br, kr))) var kr = br,
          Sr = Cr
      }
      return Sr
    }
  },
  7298: rr => {
    rr.exports = function(rr, Lr, tr, pr) {
      for (var sr = rr.length, Kr = tr + (pr ? 1 : -1); pr ? Kr-- : ++Kr < sr;)
        if (Lr(rr[Kr], Kr, rr)) return Kr;
      return -1
    }
  },
  6791: (rr, Lr, tr) => {
    var pr = tr(6800),
      sr = tr(6808);
    rr.exports = function rr(Lr, tr, Kr, Cr, br) {
      var kr = -1,
        Sr = Lr.length;
      for (Kr || (Kr = sr), br || (br = []); ++kr < Sr;) {
        var Rr = Lr[kr];
        tr > 0 && Kr(Rr) ? tr > 1 ? rr(Rr, tr - 1, Kr, Cr, br) : pr(br, Rr) : Cr || (br[br.length] = Rr)
      }
      return br
    }
  },
  7153: (rr, Lr, tr) => {
    var pr = tr(7162)();
    rr.exports = pr
  },
  7144: (rr, Lr, tr) => {
    var pr = tr(7153),
      sr = tr(6983);
    rr.exports = function(rr, Lr) {
      return rr && pr(rr, Lr, sr)
    }
  },
  6455: (rr, Lr, tr) => {
    var pr = tr(6459),
      sr = tr(6679);
    rr.exports = function(rr, Lr) {
      for (var tr = 0, Kr = (Lr = pr(Lr, rr)).length; null != rr && tr < Kr;) rr = rr[sr(Lr[tr++])];
      return tr && tr == Kr ? rr : void 0
    }
  },
  6959: (rr, Lr, tr) => {
    var pr = tr(6800),
      sr = tr(6430);
    rr.exports = function(rr, Lr, tr) {
      var Kr = Lr(rr);
      return sr(rr) ? Kr : pr(Kr, tr(rr))
    }
  },
  6400: (rr, Lr, tr) => {
    var pr = tr(6404),
      sr = tr(6409),
      Kr = tr(6415),
      Cr = pr ? pr.toStringTag : void 0;
    rr.exports = function(rr) {
      return null == rr ? void 0 === rr ? "[object Undefined]" : "[object Null]" : Cr && Cr in Object(rr) ? sr(rr) : Kr(rr)
    }
  },
  7451: rr => {
    rr.exports = function(rr, Lr) {
      return rr > Lr
    }
  },
  7104: rr => {
    rr.exports = function(rr, Lr) {
      return null != rr && Lr in Object(rr)
    }
  },
  7290: (rr, Lr, tr) => {
    var pr = tr(7298),
      sr = tr(7303),
      Kr = tr(7310);
    rr.exports = function(rr, Lr, tr) {
      return Lr === Lr ? Kr(rr, Lr, tr) : pr(rr, sr, tr)
    }
  },
  6815: (rr, Lr, tr) => {
    var pr = tr(6400),
      sr = tr(6417);
    rr.exports = function(rr) {
      return sr(rr) && "[object Arguments]" == pr(rr)
    }
  },
  6880: (rr, Lr, tr) => {
    var pr = tr(6886),
      sr = tr(6417);
    rr.exports = function rr(Lr, tr, Kr, Cr, br) {
      return Lr === tr || (null == Lr || null == tr || !sr(Lr) && !sr(tr) ? Lr !== Lr && tr !== tr : pr(Lr, tr, Kr, Cr, rr, br))
    }
  },
  6886: (rr, Lr, tr) => {
    var pr = tr(6839),
      sr = tr(6891),
      Kr = tr(6927),
      Cr = tr(6954),
      br = tr(7058),
      kr = tr(6430),
      Sr = tr(6999),
      Rr = tr(7013),
      Nr = "[object Arguments]",
      yr = "[object Array]",
      qr = "[object Object]",
      Br = Object.prototype.hasOwnProperty;
    rr.exports = function(rr, Lr, tr, ar, er, Zr) {
      var vr = kr(rr),
        wr = kr(Lr),
        xr = vr ? yr : br(rr),
        jr = wr ? yr : br(Lr),
        gr = (xr = xr == Nr ? qr : xr) == qr,
        cr = (jr = jr == Nr ? qr : jr) == qr,
        lr = xr == jr;
      if (lr && Sr(rr)) {
        if (!Sr(Lr)) return !1;
        vr = !0, gr = !1
      }
      if (lr && !gr) return Zr || (Zr = new pr), vr || Rr(rr) ? sr(rr, Lr, tr, ar, er, Zr) : Kr(rr, Lr, xr, tr, ar, er, Zr);
      if (!(1 & tr)) {
        var fr = gr && Br.call(rr, "__wrapped__"),
          ur = cr && Br.call(Lr, "__wrapped__");
        if (fr || ur) {
          var Hr = fr ? rr.value() : rr,
            Er = ur ? Lr.value() : Lr;
          return Zr || (Zr = new pr), er(Hr, Er, tr, ar, Zr)
        }
      }
      return !!lr && (Zr || (Zr = new pr), Cr(rr, Lr, tr, ar, er, Zr))
    }
  },
  6835: (rr, Lr, tr) => {
    var pr = tr(6839),
      sr = tr(6880);
    rr.exports = function(rr, Lr, tr, Kr) {
      var Cr = tr.length,
        br = Cr,
        kr = !Kr;
      if (null == rr) return !br;
      for (rr = Object(rr); Cr--;) {
        var Sr = tr[Cr];
        if (kr && Sr[2] ? Sr[1] !== rr[Sr[0]] : !(Sr[0] in rr)) return !1
      }
      for (; ++Cr < br;) {
        var Rr = (Sr = tr[Cr])[0],
          Nr = rr[Rr],
          yr = Sr[1];
        if (kr && Sr[2]) {
          if (void 0 === Nr && !(Rr in rr)) return !1
        } else {
          var qr = new pr;
          if (Kr) var Br = Kr(Nr, yr, Rr, rr, Lr, qr);
          if (!(void 0 === Br ? sr(yr, Nr, 3, Kr, qr) : Br)) return !1
        }
      }
      return !0
    }
  },
  7303: rr => {
    rr.exports = function(rr) {
      return rr !== rr
    }
  },
  6532: (rr, Lr, tr) => {
    var pr = tr(6541),
      sr = tr(6549),
      Kr = tr(6354),
      Cr = tr(6558),
      br = /^\[object .+?Constructor\]$/,
      kr = Function.prototype,
      Sr = Object.prototype,
      Rr = kr.toString,
      Nr = Sr.hasOwnProperty,
      yr = RegExp("^" + Rr.call(Nr).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
    rr.exports = function(rr) {
      return !(!Kr(rr) || sr(rr)) && (pr(rr) ? yr : br).test(Cr(rr))
    }
  },
  7016: (rr, Lr, tr) => {
    var pr = tr(6400),
      sr = tr(6769),
      Kr = tr(6417),
      Cr = {};
    Cr["[object Float32Array]"] = Cr["[object Float64Array]"] = Cr["[object Int8Array]"] = Cr["[object Int16Array]"] = Cr["[object Int32Array]"] = Cr["[object Uint8Array]"] = Cr["[object Uint8ClampedArray]"] = Cr["[object Uint16Array]"] = Cr["[object Uint32Array]"] = !0, Cr["[object Arguments]"] = Cr["[object Array]"] = Cr["[object ArrayBuffer]"] = Cr["[object Boolean]"] = Cr["[object DataView]"] = Cr["[object Date]"] = Cr["[object Error]"] = Cr["[object Function]"] = Cr["[object Map]"] = Cr["[object Number]"] = Cr["[object Object]"] = Cr["[object RegExp]"] = Cr["[object Set]"] = Cr["[object String]"] = Cr["[object WeakMap]"] = !1, rr.exports = function(rr) {
      return Kr(rr) && sr(rr.length) && !!Cr[pr(rr)]
    }
  },
  6824: (rr, Lr, tr) => {
    var pr = tr(6828),
      sr = tr(7097),
      Kr = tr(7111),
      Cr = tr(6430),
      br = tr(7116);
    rr.exports = function(rr) {
      return "function" == typeof rr ? rr : null == rr ? Kr : "object" == typeof rr ? Cr(rr) ? sr(rr[0], rr[1]) : pr(rr) : br(rr)
    }
  },
  7039: (rr, Lr, tr) => {
    var pr = tr(7046),
      sr = tr(7049),
      Kr = Object.prototype.hasOwnProperty;
    rr.exports = function(rr) {
      if (!pr(rr)) return sr(rr);
      var Lr = [];
      for (var tr in Object(rr)) Kr.call(rr, tr) && "constructor" != tr && Lr.push(tr);
      return Lr
    }
  },
  7466: rr => {
    rr.exports = function(rr, Lr) {
      return rr < Lr
    }
  },
  7132: (rr, Lr, tr) => {
    var pr = tr(7136),
      sr = tr(6767);
    rr.exports = function(rr, Lr) {
      var tr = -1,
        Kr = sr(rr) ? Array(rr.length) : [];
      return pr(rr, (function(rr, pr, sr) {
        Kr[++tr] = Lr(rr, pr, sr)
      })), Kr
    }
  },
  6828: (rr, Lr, tr) => {
    var pr = tr(6835),
      sr = tr(7081),
      Kr = tr(7095);
    rr.exports = function(rr) {
      var Lr = sr(rr);
      return 1 == Lr.length && Lr[0][2] ? Kr(Lr[0][0], Lr[0][1]) : function(tr) {
        return tr === rr || pr(tr, rr, Lr)
      }
    }
  },
  7097: (rr, Lr, tr) => {
    var pr = tr(6880),
      sr = tr(6446),
      Kr = tr(7100),
      Cr = tr(6468),
      br = tr(7089),
      kr = tr(7095),
      Sr = tr(6679);
    rr.exports = function(rr, Lr) {
      return Cr(rr) && br(Lr) ? kr(Sr(rr), Lr) : function(tr) {
        var Cr = sr(tr, rr);
        return void 0 === Cr && Cr === Lr ? Kr(tr, rr) : pr(Lr, Cr, 3)
      }
    }
  },
  6822: (rr, Lr, tr) => {
    var pr = tr(6675),
      sr = tr(6455),
      Kr = tr(6824),
      Cr = tr(7132),
      br = tr(7178),
      kr = tr(7021),
      Sr = tr(7187),
      Rr = tr(7111),
      Nr = tr(6430);
    rr.exports = function(rr, Lr, tr) {
      Lr = Lr.length ? pr(Lr, (function(rr) {
        return Nr(rr) ? function(Lr) {
          return sr(Lr, 1 === rr.length ? rr[0] : rr)
        } : rr
      })) : [Rr];
      var yr = -1;
      Lr = pr(Lr, kr(Kr));
      var qr = Cr(rr, (function(rr, tr, sr) {
        return {
          criteria: pr(Lr, (function(Lr) {
            return Lr(rr)
          })),
          index: ++yr,
          value: rr
        }
      }));
      return br(qr, (function(rr, Lr) {
        return Sr(rr, Lr, tr)
      }))
    }
  },
  7119: rr => {
    rr.exports = function(rr) {
      return function(Lr) {
        return null == Lr ? void 0 : Lr[rr]
      }
    }
  },
  7128: (rr, Lr, tr) => {
    var pr = tr(6455);
    rr.exports = function(rr) {
      return function(Lr) {
        return pr(Lr, rr)
      }
    }
  },
  6753: rr => {
    var Lr = Math.ceil,
      tr = Math.max;
    rr.exports = function(rr, pr, sr, Kr) {
      for (var Cr = -1, br = tr(Lr((pr - rr) / (sr || 1)), 0), kr = Array(br); br--;) kr[Kr ? br : ++Cr] = rr, rr += sr;
      return kr
    }
  },
  7199: (rr, Lr, tr) => {
    var pr = tr(7111),
      sr = tr(7201),
      Kr = tr(7205);
    rr.exports = function(rr, Lr) {
      return Kr(sr(rr, Lr, pr), rr + "")
    }
  },
  7207: (rr, Lr, tr) => {
    var pr = tr(7216),
      sr = tr(7221),
      Kr = tr(7111),
      Cr = sr ? function(rr, Lr) {
        return sr(rr, "toString", {
          configurable: !0,
          enumerable: !1,
          value: pr(Lr),
          writable: !0
        })
      } : Kr;
    rr.exports = Cr
  },
  7348: rr => {
    rr.exports = function(rr, Lr, tr) {
      var pr = -1,
        sr = rr.length;
      Lr < 0 && (Lr = -Lr > sr ? 0 : sr + Lr), (tr = tr > sr ? sr : tr) < 0 && (tr += sr), sr = Lr > tr ? 0 : tr - Lr >>> 0, Lr >>>= 0;
      for (var Kr = Array(sr); ++pr < sr;) Kr[pr] = rr[pr + Lr];
      return Kr
    }
  },
  7594: (rr, Lr, tr) => {
    var pr = tr(7136);
    rr.exports = function(rr, Lr) {
      var tr;
      return pr(rr, (function(rr, pr, sr) {
        return !(tr = Lr(rr, pr, sr))
      })), !!tr
    }
  },
  7178: rr => {
    rr.exports = function(rr, Lr) {
      var tr = rr.length;
      for (rr.sort(Lr); tr--;) rr[tr] = rr[tr].value;
      return rr
    }
  },
  6995: rr => {
    rr.exports = function(rr, Lr) {
      for (var tr = -1, pr = Array(rr); ++tr < rr;) pr[tr] = Lr(tr);
      return pr
    }
  },
  6667: (rr, Lr, tr) => {
    var pr = tr(6404),
      sr = tr(6675),
      Kr = tr(6430),
      Cr = tr(6392),
      br = pr ? pr.prototype : void 0,
      kr = br ? br.toString : void 0;
    rr.exports = function rr(Lr) {
      if ("string" == typeof Lr) return Lr;
      if (Kr(Lr)) return sr(Lr, rr) + "";
      if (Cr(Lr)) return kr ? kr.call(Lr) : "";
      var tr = Lr + "";
      return "0" == tr && 1 / Lr == -1 / 0 ? "-0" : tr
    }
  },
  6379: (rr, Lr, tr) => {
    var pr = tr(6388),
      sr = /^\s+/;
    rr.exports = function(rr) {
      return rr ? rr.slice(0, pr(rr) + 1).replace(sr, "") : rr
    }
  },
  7021: rr => {
    rr.exports = function(rr) {
      return function(Lr) {
        return rr(Lr)
      }
    }
  },
  7280: (rr, Lr, tr) => {
    var pr = tr(6897),
      sr = tr(7287),
      Kr = tr(7313),
      Cr = tr(6920),
      br = tr(7318),
      kr = tr(6947);
    rr.exports = function(rr, Lr, tr) {
      var Sr = -1,
        Rr = sr,
        Nr = rr.length,
        yr = !0,
        qr = [],
        Br = qr;
      if (tr) yr = !1, Rr = Kr;
      else if (Nr >= 200) {
        var ar = Lr ? null : br(rr);
        if (ar) return kr(ar);
        yr = !1, Rr = Cr, Br = new pr
      } else Br = Lr ? [] : qr;
      rr: for (; ++Sr < Nr;) {
        var er = rr[Sr],
          Zr = Lr ? Lr(er) : er;
        if (er = tr || 0 !== er ? er : 0, yr && Zr === Zr) {
          for (var vr = Br.length; vr--;)
            if (Br[vr] === Zr) continue rr;
          Lr && Br.push(Zr), qr.push(er)
        } else Rr(Br, Zr, tr) || (Br !== qr && Br.push(Zr), qr.push(er))
      }
      return qr
    }
  },
  6920: rr => {
    rr.exports = function(rr, Lr) {
      return rr.has(Lr)
    }
  },
  6459: (rr, Lr, tr) => {
    var pr = tr(6430),
      sr = tr(6468),
      Kr = tr(6477),
      Cr = tr(6663);
    rr.exports = function(rr, Lr) {
      return pr(rr) ? rr : sr(rr, Lr) ? [rr] : Kr(Cr(rr))
    }
  },
  7344: (rr, Lr, tr) => {
    var pr = tr(7348);
    rr.exports = function(rr, Lr, tr) {
      var sr = rr.length;
      return tr = void 0 === tr ? sr : tr, !Lr && tr >= sr ? rr : pr(rr, Lr, tr)
    }
  },
  7196: (rr, Lr, tr) => {
    var pr = tr(6392);
    rr.exports = function(rr, Lr) {
      if (rr !== Lr) {
        var tr = void 0 !== rr,
          sr = null === rr,
          Kr = rr === rr,
          Cr = pr(rr),
          br = void 0 !== Lr,
          kr = null === Lr,
          Sr = Lr === Lr,
          Rr = pr(Lr);
        if (!kr && !Rr && !Cr && rr > Lr || Cr && br && Sr && !kr && !Rr || sr && br && Sr || !tr && Sr || !Kr) return 1;
        if (!sr && !Cr && !Rr && rr < Lr || Rr && tr && Kr && !sr && !Cr || kr && tr && Kr || !br && Kr || !Sr) return -1
      }
      return 0
    }
  },
  7187: (rr, Lr, tr) => {
    var pr = tr(7196);
    rr.exports = function(rr, Lr, tr) {
      for (var sr = -1, Kr = rr.criteria, Cr = Lr.criteria, br = Kr.length, kr = tr.length; ++sr < br;) {
        var Sr = pr(Kr[sr], Cr[sr]);
        if (Sr) return sr >= kr ? Sr : Sr * ("desc" == tr[sr] ? -1 : 1)
      }
      return rr.index - Lr.index
    }
  },
  6555: (rr, Lr, tr) => {
    var pr = tr(6365)["__core-js_shared__"];
    rr.exports = pr
  },
  7171: (rr, Lr, tr) => {
    var pr = tr(6767);
    rr.exports = function(rr, Lr) {
      return function(tr, sr) {
        if (null == tr) return tr;
        if (!pr(tr)) return rr(tr, sr);
        for (var Kr = tr.length, Cr = Lr ? Kr : -1, br = Object(tr);
          (Lr ? Cr-- : ++Cr < Kr) && !1 !== sr(br[Cr], Cr, br););
        return tr
      }
    }
  },
  7162: rr => {
    rr.exports = function(rr) {
      return function(Lr, tr, pr) {
        for (var sr = -1, Kr = Object(Lr), Cr = pr(Lr), br = Cr.length; br--;) {
          var kr = Cr[rr ? br : ++sr];
          if (!1 === tr(Kr[kr], kr, Kr)) break
        }
        return Lr
      }
    }
  },
  7340: (rr, Lr, tr) => {
    var pr = tr(7344),
      sr = tr(7357),
      Kr = tr(7362),
      Cr = tr(6663);
    rr.exports = function(rr) {
      return function(Lr) {
        Lr = Cr(Lr);
        var tr = sr(Lr) ? Kr(Lr) : void 0,
          br = tr ? tr[0] : Lr.charAt(0),
          kr = tr ? pr(tr, 1).join("") : Lr.slice(1);
        return br[rr]() + kr
      }
    }
  },
  7608: (rr, Lr, tr) => {
    var pr = tr(6824),
      sr = tr(6767),
      Kr = tr(6983);
    rr.exports = function(rr) {
      return function(Lr, tr, Cr) {
        var br = Object(Lr);
        if (!sr(Lr)) {
          var kr = pr(tr, 3);
          Lr = Kr(Lr), tr = function(rr) {
            return kr(br[rr], rr, br)
          }
        }
        var Sr = rr(Lr, tr, Cr);
        return Sr > -1 ? br[kr ? Lr[Sr] : Sr] : void 0
      }
    }
  },
  6750: (rr, Lr, tr) => {
    var pr = tr(6753),
      sr = tr(6760),
      Kr = tr(6777);
    rr.exports = function(rr) {
      return function(Lr, tr, Cr) {
        return Cr && "number" != typeof Cr && sr(Lr, tr, Cr) && (tr = Cr = void 0), Lr = Kr(Lr), void 0 === tr ? (tr = Lr, Lr = 0) : tr = Kr(tr), Cr = void 0 === Cr ? Lr < tr ? 1 : -1 : Kr(Cr), pr(Lr, tr, Cr, rr)
      }
    }
  },
  7318: (rr, Lr, tr) => {
    var pr = tr(7068),
      sr = tr(7321),
      Kr = tr(6947),
      Cr = pr && 1 / Kr(new pr([, -0]))[1] == 1 / 0 ? function(rr) {
        return new pr(rr)
      } : sr;
    rr.exports = Cr
  },
  7221: (rr, Lr, tr) => {
    var pr = tr(6524),
      sr = function() {
        try {
          var rr = pr(Object, "defineProperty");
          return rr({}, "", {}), rr
        } catch (Lr) {}
      }();
    rr.exports = sr
  },
  6891: (rr, Lr, tr) => {
    var pr = tr(6897),
      sr = tr(6914),
      Kr = tr(6920);
    rr.exports = function(rr, Lr, tr, Cr, br, kr) {
      var Sr = 1 & tr,
        Rr = rr.length,
        Nr = Lr.length;
      if (Rr != Nr && !(Sr && Nr > Rr)) return !1;
      var yr = kr.get(rr),
        qr = kr.get(Lr);
      if (yr && qr) return yr == Lr && qr == rr;
      var Br = -1,
        ar = !0,
        er = 2 & tr ? new pr : void 0;
      for (kr.set(rr, Lr), kr.set(Lr, rr); ++Br < Rr;) {
        var Zr = rr[Br],
          vr = Lr[Br];
        if (Cr) var wr = Sr ? Cr(vr, Zr, Br, Lr, rr, kr) : Cr(Zr, vr, Br, rr, Lr, kr);
        if (void 0 !== wr) {
          if (wr) continue;
          ar = !1;
          break
        }
        if (er) {
          if (!sr(Lr, (function(rr, Lr) {
              if (!Kr(er, Lr) && (Zr === rr || br(Zr, rr, tr, Cr, kr))) return er.push(Lr)
            }))) {
            ar = !1;
            break
          }
        } else if (Zr !== vr && !br(Zr, vr, tr, Cr, kr)) {
          ar = !1;
          break
        }
      }
      return kr.delete(rr), kr.delete(Lr), ar
    }
  },
  6927: (rr, Lr, tr) => {
    var pr = tr(6404),
      sr = tr(6931),
      Kr = tr(6603),
      Cr = tr(6891),
      br = tr(6939),
      kr = tr(6947),
      Sr = pr ? pr.prototype : void 0,
      Rr = Sr ? Sr.valueOf : void 0;
    rr.exports = function(rr, Lr, tr, pr, Sr, Nr, yr) {
      switch (tr) {
        case "[object DataView]":
          if (rr.byteLength != Lr.byteLength || rr.byteOffset != Lr.byteOffset) return !1;
          rr = rr.buffer, Lr = Lr.buffer;
        case "[object ArrayBuffer]":
          return !(rr.byteLength != Lr.byteLength || !Nr(new sr(rr), new sr(Lr)));
        case "[object Boolean]":
        case "[object Date]":
        case "[object Number]":
          return Kr(+rr, +Lr);
        case "[object Error]":
          return rr.name == Lr.name && rr.message == Lr.message;
        case "[object RegExp]":
        case "[object String]":
          return rr == Lr + "";
        case "[object Map]":
          var qr = br;
        case "[object Set]":
          var Br = 1 & pr;
          if (qr || (qr = kr), rr.size != Lr.size && !Br) return !1;
          var ar = yr.get(rr);
          if (ar) return ar == Lr;
          pr |= 2, yr.set(rr, Lr);
          var er = Cr(qr(rr), qr(Lr), pr, Sr, Nr, yr);
          return yr.delete(rr), er;
        case "[object Symbol]":
          if (Rr) return Rr.call(rr) == Rr.call(Lr)
      }
      return !1
    }
  },
  6954: (rr, Lr, tr) => {
    var pr = tr(6956),
      sr = Object.prototype.hasOwnProperty;
    rr.exports = function(rr, Lr, tr, Kr, Cr, br) {
      var kr = 1 & tr,
        Sr = pr(rr),
        Rr = Sr.length;
      if (Rr != pr(Lr).length && !kr) return !1;
      for (var Nr = Rr; Nr--;) {
        var yr = Sr[Nr];
        if (!(kr ? yr in Lr : sr.call(Lr, yr))) return !1
      }
      var qr = br.get(rr),
        Br = br.get(Lr);
      if (qr && Br) return qr == Lr && Br == rr;
      var ar = !0;
      br.set(rr, Lr), br.set(Lr, rr);
      for (var er = kr; ++Nr < Rr;) {
        var Zr = rr[yr = Sr[Nr]],
          vr = Lr[yr];
        if (Kr) var wr = kr ? Kr(vr, Zr, yr, Lr, rr, br) : Kr(Zr, vr, yr, rr, Lr, br);
        if (!(void 0 === wr ? Zr === vr || Cr(Zr, vr, tr, Kr, br) : wr)) {
          ar = !1;
          break
        }
        er || (er = "constructor" == yr)
      }
      if (ar && !er) {
        var xr = rr.constructor,
          jr = Lr.constructor;
        xr == jr || !("constructor" in rr) || !("constructor" in Lr) || "function" == typeof xr && xr instanceof xr && "function" == typeof jr && jr instanceof jr || (ar = !1)
      }
      return br.delete(rr), br.delete(Lr), ar
    }
  },
  6374: (rr, Lr, tr) => {
    var pr = "object" == typeof tr.g && tr.g && tr.g.Object === Object && tr.g;
    rr.exports = pr
  },
  6956: (rr, Lr, tr) => {
    var pr = tr(6959),
      sr = tr(6963),
      Kr = tr(6983);
    rr.exports = function(rr) {
      return pr(rr, Kr, sr)
    }
  },
  6635: (rr, Lr, tr) => {
    var pr = tr(6641);
    rr.exports = function(rr, Lr) {
      var tr = rr.__data__;
      return pr(Lr) ? tr["string" == typeof Lr ? "string" : "hash"] : tr.map
    }
  },
  7081: (rr, Lr, tr) => {
    var pr = tr(7089),
      sr = tr(6983);
    rr.exports = function(rr) {
      for (var Lr = sr(rr), tr = Lr.length; tr--;) {
        var Kr = Lr[tr],
          Cr = rr[Kr];
        Lr[tr] = [Kr, Cr, pr(Cr)]
      }
      return Lr
    }
  },
  6524: (rr, Lr, tr) => {
    var pr = tr(6532),
      sr = tr(6565);
    rr.exports = function(rr, Lr) {
      var tr = sr(rr, Lr);
      return pr(tr) ? tr : void 0
    }
  },
  7565: (rr, Lr, tr) => {
    var pr = tr(7052)(Object.getPrototypeOf, Object);
    rr.exports = pr
  },
  6409: (rr, Lr, tr) => {
    var pr = tr(6404),
      sr = Object.prototype,
      Kr = sr.hasOwnProperty,
      Cr = sr.toString,
      br = pr ? pr.toStringTag : void 0;
    rr.exports = function(rr) {
      var Lr = Kr.call(rr, br),
        tr = rr[br];
      try {
        rr[br] = void 0;
        var pr = !0
      } catch (kr) {}
      var sr = Cr.call(rr);
      return pr && (Lr ? rr[br] = tr : delete rr[br]), sr
    }
  },
  6963: (rr, Lr, tr) => {
    var pr = tr(6966),
      sr = tr(6974),
      Kr = Object.prototype.propertyIsEnumerable,
      Cr = Object.getOwnPropertySymbols,
      br = Cr ? function(rr) {
        return null == rr ? [] : (rr = Object(rr), pr(Cr(rr), (function(Lr) {
          return Kr.call(rr, Lr)
        })))
      } : sr;
    rr.exports = br
  },
  7058: (rr, Lr, tr) => {
    var pr = tr(7061),
      sr = tr(6624),
      Kr = tr(7064),
      Cr = tr(7068),
      br = tr(7072),
      kr = tr(6400),
      Sr = tr(6558),
      Rr = "[object Map]",
      Nr = "[object Promise]",
      yr = "[object Set]",
      qr = "[object WeakMap]",
      Br = "[object DataView]",
      ar = Sr(pr),
      er = Sr(sr),
      Zr = Sr(Kr),
      vr = Sr(Cr),
      wr = Sr(br),
      xr = kr;
    (pr && xr(new pr(new ArrayBuffer(1))) != Br || sr && xr(new sr) != Rr || Kr && xr(Kr.resolve()) != Nr || Cr && xr(new Cr) != yr || br && xr(new br) != qr) && (xr = function(rr) {
      var Lr = kr(rr),
        tr = "[object Object]" == Lr ? rr.constructor : void 0,
        pr = tr ? Sr(tr) : "";
      if (pr) switch (pr) {
        case ar:
          return Br;
        case er:
          return Rr;
        case Zr:
          return Nr;
        case vr:
          return yr;
        case wr:
          return qr
      }
      return Lr
    }), rr.exports = xr
  },
  6565: rr => {
    rr.exports = function(rr, Lr) {
      return null == rr ? void 0 : rr[Lr]
    }
  },
  7106: (rr, Lr, tr) => {
    var pr = tr(6459),
      sr = tr(6812),
      Kr = tr(6430),
      Cr = tr(6771),
      br = tr(6769),
      kr = tr(6679);
    rr.exports = function(rr, Lr, tr) {
      for (var Sr = -1, Rr = (Lr = pr(Lr, rr)).length, Nr = !1; ++Sr < Rr;) {
        var yr = kr(Lr[Sr]);
        if (!(Nr = null != rr && tr(rr, yr))) break;
        rr = rr[yr]
      }
      return Nr || ++Sr != Rr ? Nr : !!(Rr = null == rr ? 0 : rr.length) && br(Rr) && Cr(yr, Rr) && (Kr(rr) || sr(rr))
    }
  },
  7357: rr => {
    var Lr = RegExp("[\\u200d\\ud800-\\udfff\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff\\ufe0e\\ufe0f]");
    rr.exports = function(rr) {
      return Lr.test(rr)
    }
  },
  6508: (rr, Lr, tr) => {
    var pr = tr(6517);
    rr.exports = function() {
      this.__data__ = pr ? pr(null) : {}, this.size = 0
    }
  },
  6569: rr => {
    rr.exports = function(rr) {
      var Lr = this.has(rr) && delete this.__data__[rr];
      return this.size -= Lr ? 1 : 0, Lr
    }
  },
  6572: (rr, Lr, tr) => {
    var pr = tr(6517),
      sr = Object.prototype.hasOwnProperty;
    rr.exports = function(rr) {
      var Lr = this.__data__;
      if (pr) {
        var tr = Lr[rr];
        return "__lodash_hash_undefined__" === tr ? void 0 : tr
      }
      return sr.call(Lr, rr) ? Lr[rr] : void 0
    }
  },
  6574: (rr, Lr, tr) => {
    var pr = tr(6517),
      sr = Object.prototype.hasOwnProperty;
    rr.exports = function(rr) {
      var Lr = this.__data__;
      return pr ? void 0 !== Lr[rr] : sr.call(Lr, rr)
    }
  },
  6580: (rr, Lr, tr) => {
    var pr = tr(6517);
    rr.exports = function(rr, Lr) {
      var tr = this.__data__;
      return this.size += this.has(rr) ? 0 : 1, tr[rr] = pr && void 0 === Lr ? "__lodash_hash_undefined__" : Lr, this
    }
  },
  6808: (rr, Lr, tr) => {
    var pr = tr(6404),
      sr = tr(6812),
      Kr = tr(6430),
      Cr = pr ? pr.isConcatSpreadable : void 0;
    rr.exports = function(rr) {
      return Kr(rr) || sr(rr) || !!(Cr && rr && rr[Cr])
    }
  },
  6771: rr => {
    var Lr = /^(?:0|[1-9]\d*)$/;
    rr.exports = function(rr, tr) {
      var pr = typeof rr;
      return !!(tr = null == tr ? 9007199254740991 : tr) && ("number" == pr || "symbol" != pr && Lr.test(rr)) && rr > -1 && rr % 1 == 0 && rr < tr
    }
  },
  6760: (rr, Lr, tr) => {
    var pr = tr(6603),
      sr = tr(6767),
      Kr = tr(6771),
      Cr = tr(6354);
    rr.exports = function(rr, Lr, tr) {
      if (!Cr(tr)) return !1;
      var br = typeof Lr;
      return !!("number" == br ? sr(tr) && Kr(Lr, tr.length) : "string" == br && Lr in tr) && pr(tr[Lr], rr)
    }
  },
  6468: (rr, Lr, tr) => {
    var pr = tr(6430),
      sr = tr(6392),
      Kr = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
      Cr = /^\w*$/;
    rr.exports = function(rr, Lr) {
      if (pr(rr)) return !1;
      var tr = typeof rr;
      return !("number" != tr && "symbol" != tr && "boolean" != tr && null != rr && !sr(rr)) || (Cr.test(rr) || !Kr.test(rr) || null != Lr && rr in Object(Lr))
    }
  },
  6641: rr => {
    rr.exports = function(rr) {
      var Lr = typeof rr;
      return "string" == Lr || "number" == Lr || "symbol" == Lr || "boolean" == Lr ? "__proto__" !== rr : null === rr
    }
  },
  6549: (rr, Lr, tr) => {
    var pr = tr(6555),
      sr = function() {
        var rr = /[^.]+$/.exec(pr && pr.keys && pr.keys.IE_PROTO || "");
        return rr ? "Symbol(src)_1." + rr : ""
      }();
    rr.exports = function(rr) {
      return !!sr && sr in rr
    }
  },
  7046: rr => {
    var Lr = Object.prototype;
    rr.exports = function(rr) {
      var tr = rr && rr.constructor;
      return rr === ("function" == typeof tr && tr.prototype || Lr)
    }
  },
  7089: (rr, Lr, tr) => {
    var pr = tr(6354);
    rr.exports = function(rr) {
      return rr === rr && !pr(rr)
    }
  },
  6593: rr => {
    rr.exports = function() {
      this.__data__ = [], this.size = 0
    }
  },
  6596: (rr, Lr, tr) => {
    var pr = tr(6600),
      sr = Array.prototype.splice;
    rr.exports = function(rr) {
      var Lr = this.__data__,
        tr = pr(Lr, rr);
      return !(tr < 0) && (tr == Lr.length - 1 ? Lr.pop() : sr.call(Lr, tr, 1), --this.size, !0)
    }
  },
  6605: (rr, Lr, tr) => {
    var pr = tr(6600);
    rr.exports = function(rr) {
      var Lr = this.__data__,
        tr = pr(Lr, rr);
      return tr < 0 ? void 0 : Lr[tr][1]
    }
  },
  6609: (rr, Lr, tr) => {
    var pr = tr(6600);
    rr.exports = function(rr) {
      return pr(this.__data__, rr) > -1
    }
  },
  6616: (rr, Lr, tr) => {
    var pr = tr(6600);
    rr.exports = function(rr, Lr) {
      var tr = this.__data__,
        sr = pr(tr, rr);
      return sr < 0 ? (++this.size, tr.push([rr, Lr])) : tr[sr][1] = Lr, this
    }
  },
  6495: (rr, Lr, tr) => {
    var pr = tr(6503),
      sr = tr(6588),
      Kr = tr(6624);
    rr.exports = function() {
      this.size = 0, this.__data__ = {
        hash: new pr,
        map: new(Kr || sr),
        string: new pr
      }
    }
  },
  6632: (rr, Lr, tr) => {
    var pr = tr(6635);
    rr.exports = function(rr) {
      var Lr = pr(this, rr).delete(rr);
      return this.size -= Lr ? 1 : 0, Lr
    }
  },
  6646: (rr, Lr, tr) => {
    var pr = tr(6635);
    rr.exports = function(rr) {
      return pr(this, rr).get(rr)
    }
  },
  6654: (rr, Lr, tr) => {
    var pr = tr(6635);
    rr.exports = function(rr) {
      return pr(this, rr).has(rr)
    }
  },
  6661: (rr, Lr, tr) => {
    var pr = tr(6635);
    rr.exports = function(rr, Lr) {
      var tr = pr(this, rr),
        sr = tr.size;
      return tr.set(rr, Lr), this.size += tr.size == sr ? 0 : 1, this
    }
  },
  6939: rr => {
    rr.exports = function(rr) {
      var Lr = -1,
        tr = Array(rr.size);
      return rr.forEach((function(rr, pr) {
        tr[++Lr] = [pr, rr]
      })), tr
    }
  },
  7095: rr => {
    rr.exports = function(rr, Lr) {
      return function(tr) {
        return null != tr && (tr[rr] === Lr && (void 0 !== Lr || rr in Object(tr)))
      }
    }
  },
  6483: (rr, Lr, tr) => {
    var pr = tr(6489);
    rr.exports = function(rr) {
      var Lr = pr(rr, (function(rr) {
          return 500 === tr.size && tr.clear(), rr
        })),
        tr = Lr.cache;
      return Lr
    }
  },
  6517: (rr, Lr, tr) => {
    var pr = tr(6524)(Object, "create");
    rr.exports = pr
  },
  7049: (rr, Lr, tr) => {
    var pr = tr(7052)(Object.keys, Object);
    rr.exports = pr
  },
  7030: (rr, Lr, tr) => {
    rr = tr.nmd(rr);
    var pr = tr(6374),
      sr = Lr && !Lr.nodeType && Lr,
      Kr = sr && rr && !rr.nodeType && rr,
      Cr = Kr && Kr.exports === sr && pr.process,
      br = function() {
        try {
          var rr = Kr && Kr.require && Kr.require("util").types;
          return rr || Cr && Cr.binding && Cr.binding("util")
        } catch (Lr) {}
      }();
    rr.exports = br
  },
  6415: rr => {
    var Lr = Object.prototype.toString;
    rr.exports = function(rr) {
      return Lr.call(rr)
    }
  },
  7052: rr => {
    rr.exports = function(rr, Lr) {
      return function(tr) {
        return rr(Lr(tr))
      }
    }
  },
  7201: (rr, Lr, tr) => {
    var pr = tr(7203),
      sr = Math.max;
    rr.exports = function(rr, Lr, tr) {
      return Lr = sr(void 0 === Lr ? rr.length - 1 : Lr, 0),
        function() {
          for (var Kr = arguments, Cr = -1, br = sr(Kr.length - Lr, 0), kr = Array(br); ++Cr < br;) kr[Cr] = Kr[Lr + Cr];
          Cr = -1;
          for (var Sr = Array(Lr + 1); ++Cr < Lr;) Sr[Cr] = Kr[Cr];
          return Sr[Lr] = tr(kr), pr(rr, this, Sr)
        }
    }
  },
  6365: (rr, Lr, tr) => {
    var pr = tr(6374),
      sr = "object" == typeof self && self && self.Object === Object && self,
      Kr = pr || sr || Function("return this")();
    rr.exports = Kr
  },
  6901: rr => {
    rr.exports = function(rr) {
      return this.__data__.set(rr, "__lodash_hash_undefined__"), this
    }
  },
  6909: rr => {
    rr.exports = function(rr) {
      return this.__data__.has(rr)
    }
  },
  6947: rr => {
    rr.exports = function(rr) {
      var Lr = -1,
        tr = Array(rr.size);
      return rr.forEach((function(rr) {
        tr[++Lr] = rr
      })), tr
    }
  },
  7205: (rr, Lr, tr) => {
    var pr = tr(7207),
      sr = tr(7229)(pr);
    rr.exports = sr
  },
  7229: rr => {
    var Lr = Date.now;
    rr.exports = function(rr) {
      var tr = 0,
        pr = 0;
      return function() {
        var sr = Lr(),
          Kr = 16 - (sr - pr);
        if (pr = sr, Kr > 0) {
          if (++tr >= 800) return arguments[0]
        } else tr = 0;
        return rr.apply(void 0, arguments)
      }
    }
  },
  6842: (rr, Lr, tr) => {
    var pr = tr(6588);
    rr.exports = function() {
      this.__data__ = new pr, this.size = 0
    }
  },
  6850: rr => {
    rr.exports = function(rr) {
      var Lr = this.__data__,
        tr = Lr.delete(rr);
      return this.size = Lr.size, tr
    }
  },
  6859: rr => {
    rr.exports = function(rr) {
      return this.__data__.get(rr)
    }
  },
  6863: rr => {
    rr.exports = function(rr) {
      return this.__data__.has(rr)
    }
  },
  6871: (rr, Lr, tr) => {
    var pr = tr(6588),
      sr = tr(6624),
      Kr = tr(6493);
    rr.exports = function(rr, Lr) {
      var tr = this.__data__;
      if (tr instanceof pr) {
        var Cr = tr.__data__;
        if (!sr || Cr.length < 199) return Cr.push([rr, Lr]), this.size = ++tr.size, this;
        tr = this.__data__ = new Kr(Cr)
      }
      return tr.set(rr, Lr), this.size = tr.size, this
    }
  },
  7310: rr => {
    rr.exports = function(rr, Lr, tr) {
      for (var pr = tr - 1, sr = rr.length; ++pr < sr;)
        if (rr[pr] === Lr) return pr;
      return -1
    }
  },
  7362: (rr, Lr, tr) => {
    var pr = tr(7366),
      sr = tr(7357),
      Kr = tr(7369);
    rr.exports = function(rr) {
      return sr(rr) ? Kr(rr) : pr(rr)
    }
  },
  6477: (rr, Lr, tr) => {
    var pr = tr(6483),
      sr = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
      Kr = /\\(\\)?/g,
      Cr = pr((function(rr) {
        var Lr = [];
        return 46 === rr.charCodeAt(0) && Lr.push(""), rr.replace(sr, (function(rr, tr, pr, sr) {
          Lr.push(pr ? sr.replace(Kr, "$1") : tr || rr)
        })), Lr
      }));
    rr.exports = Cr
  },
  6679: (rr, Lr, tr) => {
    var pr = tr(6392);
    rr.exports = function(rr) {
      if ("string" == typeof rr || pr(rr)) return rr;
      var Lr = rr + "";
      return "0" == Lr && 1 / rr == -1 / 0 ? "-0" : Lr
    }
  },
  6558: rr => {
    var Lr = Function.prototype.toString;
    rr.exports = function(rr) {
      if (null != rr) {
        try {
          return Lr.call(rr)
        } catch (tr) {}
        try {
          return rr + ""
        } catch (tr) {}
      }
      return ""
    }
  },
  6388: rr => {
    var Lr = /\s/;
    rr.exports = function(rr) {
      for (var tr = rr.length; tr-- && Lr.test(rr.charAt(tr)););
      return tr
    }
  },
  7369: rr => {
    var Lr = "\\ud800-\\udfff",
      tr = "[" + Lr + "]",
      pr = "[\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff]",
      sr = "\\ud83c[\\udffb-\\udfff]",
      Kr = "[^" + Lr + "]",
      Cr = "(?:\\ud83c[\\udde6-\\uddff]){2}",
      br = "[\\ud800-\\udbff][\\udc00-\\udfff]",
      kr = "(?:" + pr + "|" + sr + ")" + "?",
      Sr = "[\\ufe0e\\ufe0f]?",
      Rr = Sr + kr + ("(?:\\u200d(?:" + [Kr, Cr, br].join("|") + ")" + Sr + kr + ")*"),
      Nr = "(?:" + [Kr + pr + "?", pr, Cr, br, tr].join("|") + ")",
      yr = RegExp(sr + "(?=" + sr + ")|" + Nr + Rr, "g");
    rr.exports = function(rr) {
      return rr.match(yr) || []
    }
  },
  7216: rr => {
    rr.exports = function(rr) {
      return function() {
        return rr
      }
    }
  },
  6352: (rr, Lr, tr) => {
    var pr = tr(6354),
      sr = tr(6357),
      Kr = tr(6376),
      Cr = Math.max,
      br = Math.min;
    rr.exports = function(rr, Lr, tr) {
      var kr, Sr, Rr, Nr, yr, qr, Br = 0,
        ar = !1,
        er = !1,
        Zr = !0;
      if ("function" != typeof rr) throw new TypeError("Expected a function");

      function vr(Lr) {
        var tr = kr,
          pr = Sr;
        return kr = Sr = void 0, Br = Lr, Nr = rr.apply(pr, tr)
      }

      function wr(rr) {
        var tr = rr - qr;
        return void 0 === qr || tr >= Lr || tr < 0 || er && rr - Br >= Rr
      }

      function xr() {
        var rr = sr();
        if (wr(rr)) return jr(rr);
        yr = setTimeout(xr, function(rr) {
          var tr = Lr - (rr - qr);
          return er ? br(tr, Rr - (rr - Br)) : tr
        }(rr))
      }

      function jr(rr) {
        return yr = void 0, Zr && kr ? vr(rr) : (kr = Sr = void 0, Nr)
      }

      function gr() {
        var rr = sr(),
          tr = wr(rr);
        if (kr = arguments, Sr = this, qr = rr, tr) {
          if (void 0 === yr) return function(rr) {
            return Br = rr, yr = setTimeout(xr, Lr), ar ? vr(rr) : Nr
          }(qr);
          if (er) return clearTimeout(yr), yr = setTimeout(xr, Lr), vr(qr)
        }
        return void 0 === yr && (yr = setTimeout(xr, Lr)), Nr
      }
      return Lr = Kr(Lr) || 0, pr(tr) && (ar = !!tr.leading, Rr = (er = "maxWait" in tr) ? Cr(Kr(tr.maxWait) || 0, Lr) : Rr, Zr = "trailing" in tr ? !!tr.trailing : Zr), gr.cancel = function() {
        void 0 !== yr && clearTimeout(yr), Br = 0, kr = qr = Sr = yr = void 0
      }, gr.flush = function() {
        return void 0 === yr ? Nr : jr(sr())
      }, gr
    }
  },
  6603: rr => {
    rr.exports = function(rr, Lr) {
      return rr === Lr || rr !== rr && Lr !== Lr
    }
  },
  7531: (rr, Lr, tr) => {
    var pr = tr(7533),
      sr = tr(7539),
      Kr = tr(6824),
      Cr = tr(6430),
      br = tr(6760);
    rr.exports = function(rr, Lr, tr) {
      var kr = Cr(rr) ? pr : sr;
      return tr && br(rr, Lr, tr) && (Lr = void 0), kr(rr, Kr(Lr, 3))
    }
  },
  7601: (rr, Lr, tr) => {
    var pr = tr(7608)(tr(7610));
    rr.exports = pr
  },
  7610: (rr, Lr, tr) => {
    var pr = tr(7298),
      sr = tr(6824),
      Kr = tr(7612),
      Cr = Math.max;
    rr.exports = function(rr, Lr, tr) {
      var br = null == rr ? 0 : rr.length;
      if (!br) return -1;
      var kr = null == tr ? 0 : Kr(tr);
      return kr < 0 && (kr = Cr(br + kr, 0)), pr(rr, sr(Lr, 3), kr)
    }
  },
  7472: (rr, Lr, tr) => {
    var pr = tr(6791),
      sr = tr(7481);
    rr.exports = function(rr, Lr) {
      return pr(sr(rr, Lr), 1)
    }
  },
  6446: (rr, Lr, tr) => {
    var pr = tr(6455);
    rr.exports = function(rr, Lr, tr) {
      var sr = null == rr ? void 0 : pr(rr, Lr);
      return void 0 === sr ? tr : sr
    }
  },
  7100: (rr, Lr, tr) => {
    var pr = tr(7104),
      sr = tr(7106);
    rr.exports = function(rr, Lr) {
      return null != rr && sr(rr, Lr, pr)
    }
  },
  7111: rr => {
    rr.exports = function(rr) {
      return rr
    }
  },
  6812: (rr, Lr, tr) => {
    var pr = tr(6815),
      sr = tr(6417),
      Kr = Object.prototype,
      Cr = Kr.hasOwnProperty,
      br = Kr.propertyIsEnumerable,
      kr = pr(function() {
        return arguments
      }()) ? pr : function(rr) {
        return sr(rr) && Cr.call(rr, "callee") && !br.call(rr, "callee")
      };
    rr.exports = kr
  },
  6430: rr => {
    var Lr = Array.isArray;
    rr.exports = Lr
  },
  6767: (rr, Lr, tr) => {
    var pr = tr(6541),
      sr = tr(6769);
    rr.exports = function(rr) {
      return null != rr && sr(rr.length) && !pr(rr)
    }
  },
  7574: (rr, Lr, tr) => {
    var pr = tr(6400),
      sr = tr(6417);
    rr.exports = function(rr) {
      return !0 === rr || !1 === rr || sr(rr) && "[object Boolean]" == pr(rr)
    }
  },
  6999: (rr, Lr, tr) => {
    rr = tr.nmd(rr);
    var pr = tr(6365),
      sr = tr(7004),
      Kr = Lr && !Lr.nodeType && Lr,
      Cr = Kr && rr && !rr.nodeType && rr,
      br = Cr && Cr.exports === Kr ? pr.BN : void 0,
      kr = (br ? br.isBuffer : void 0) || sr;
    rr.exports = kr
  },
  7483: (rr, Lr, tr) => {
    var pr = tr(6880);
    rr.exports = function(rr, Lr) {
      return pr(rr, Lr)
    }
  },
  6541: (rr, Lr, tr) => {
    var pr = tr(6400),
      sr = tr(6354);
    rr.exports = function(rr) {
      if (!sr(rr)) return !1;
      var Lr = pr(rr);
      return "[object Function]" == Lr || "[object GeneratorFunction]" == Lr || "[object AsyncFunction]" == Lr || "[object Proxy]" == Lr
    }
  },
  6769: rr => {
    rr.exports = function(rr) {
      return "number" == typeof rr && rr > -1 && rr % 1 == 0 && rr <= 9007199254740991
    }
  },
  6434: (rr, Lr, tr) => {
    var pr = tr(6441);
    rr.exports = function(rr) {
      return pr(rr) && rr != +rr
    }
  },
  6685: rr => {
    rr.exports = function(rr) {
      return null == rr
    }
  },
  6441: (rr, Lr, tr) => {
    var pr = tr(6400),
      sr = tr(6417);
    rr.exports = function(rr) {
      return "number" == typeof rr || sr(rr) && "[object Number]" == pr(rr)
    }
  },
  6354: rr => {
    rr.exports = function(rr) {
      var Lr = typeof rr;
      return null != rr && ("object" == Lr || "function" == Lr)
    }
  },
  6417: rr => {
    rr.exports = function(rr) {
      return null != rr && "object" == typeof rr
    }
  },
  7561: (rr, Lr, tr) => {
    var pr = tr(6400),
      sr = tr(7565),
      Kr = tr(6417),
      Cr = Function.prototype,
      br = Object.prototype,
      kr = Cr.toString,
      Sr = br.hasOwnProperty,
      Rr = kr.call(Object);
    rr.exports = function(rr) {
      if (!Kr(rr) || "[object Object]" != pr(rr)) return !1;
      var Lr = sr(rr);
      if (null === Lr) return !0;
      var tr = Sr.call(Lr, "constructor") && Lr.constructor;
      return "function" == typeof tr && tr instanceof tr && kr.call(tr) == Rr
    }
  },
  6428: (rr, Lr, tr) => {
    var pr = tr(6400),
      sr = tr(6430),
      Kr = tr(6417);
    rr.exports = function(rr) {
      return "string" == typeof rr || !sr(rr) && Kr(rr) && "[object String]" == pr(rr)
    }
  },
  6392: (rr, Lr, tr) => {
    var pr = tr(6400),
      sr = tr(6417);
    rr.exports = function(rr) {
      return "symbol" == typeof rr || sr(rr) && "[object Symbol]" == pr(rr)
    }
  },
  7013: (rr, Lr, tr) => {
    var pr = tr(7016),
      sr = tr(7021),
      Kr = tr(7030),
      Cr = Kr && Kr.isTypedArray,
      br = Cr ? sr(Cr) : pr;
    rr.exports = br
  },
  6983: (rr, Lr, tr) => {
    var pr = tr(6991),
      sr = tr(7039),
      Kr = tr(6767);
    rr.exports = function(rr) {
      return Kr(rr) ? pr(rr) : sr(rr)
    }
  },
  7553: rr => {
    rr.exports = function(rr) {
      var Lr = null == rr ? 0 : rr.length;
      return Lr ? rr[Lr - 1] : void 0
    }
  },
  7481: (rr, Lr, tr) => {
    var pr = tr(6675),
      sr = tr(6824),
      Kr = tr(7132),
      Cr = tr(6430);
    rr.exports = function(rr, Lr) {
      return (Cr(rr) ? pr : Kr)(rr, sr(Lr, 3))
    }
  },
  7522: (rr, Lr, tr) => {
    var pr = tr(7524),
      sr = tr(7144),
      Kr = tr(6824);
    rr.exports = function(rr, Lr) {
      var tr = {};
      return Lr = Kr(Lr, 3), sr(rr, (function(rr, sr, Kr) {
        pr(tr, sr, Lr(rr, sr, Kr))
      })), tr
    }
  },
  7444: (rr, Lr, tr) => {
    var pr = tr(7447),
      sr = tr(7451),
      Kr = tr(7111);
    rr.exports = function(rr) {
      return rr && rr.length ? pr(rr, Kr, sr) : void 0
    }
  },
  6489: (rr, Lr, tr) => {
    var pr = tr(6493);

    function sr(rr, Lr) {
      if ("function" != typeof rr || null != Lr && "function" != typeof Lr) throw new TypeError("Expected a function");
      var tr = function() {
        var pr = arguments,
          sr = Lr ? Lr.apply(this, pr) : pr[0],
          Kr = tr.cache;
        if (Kr.has(sr)) return Kr.get(sr);
        var Cr = rr.apply(this, pr);
        return tr.cache = Kr.set(sr, Cr) || Kr, Cr
      };
      return tr.cache = new(sr.Cache || pr), tr
    }
    sr.Cache = pr, rr.exports = sr
  },
  7460: (rr, Lr, tr) => {
    var pr = tr(7447),
      sr = tr(7466),
      Kr = tr(7111);
    rr.exports = function(rr) {
      return rr && rr.length ? pr(rr, Kr, sr) : void 0
    }
  },
  7321: rr => {
    rr.exports = function() {}
  },
  6357: (rr, Lr, tr) => {
    var pr = tr(6365);
    rr.exports = function() {
      return pr.Date.now()
    }
  },
  7116: (rr, Lr, tr) => {
    var pr = tr(7119),
      sr = tr(7128),
      Kr = tr(6468),
      Cr = tr(6679);
    rr.exports = function(rr) {
      return Kr(rr) ? pr(Cr(rr)) : sr(rr)
    }
  },
  6745: (rr, Lr, tr) => {
    var pr = tr(6750)();
    rr.exports = pr
  },
  7590: (rr, Lr, tr) => {
    var pr = tr(6914),
      sr = tr(6824),
      Kr = tr(7594),
      Cr = tr(6430),
      br = tr(6760);
    rr.exports = function(rr, Lr, tr) {
      var kr = Cr(rr) ? pr : Kr;
      return tr && br(rr, Lr, tr) && (Lr = void 0), kr(rr, sr(Lr, 3))
    }
  },
  6782: (rr, Lr, tr) => {
    var pr = tr(6791),
      sr = tr(6822),
      Kr = tr(7199),
      Cr = tr(6760),
      br = Kr((function(rr, Lr) {
        if (null == rr) return [];
        var tr = Lr.length;
        return tr > 1 && Cr(rr, Lr[0], Lr[1]) ? Lr = [] : tr > 2 && Cr(Lr[0], Lr[1], Lr[2]) && (Lr = [Lr[0]]), sr(rr, pr(Lr, 1), [])
      }));
    rr.exports = br
  },
  6974: rr => {
    rr.exports = function() {
      return []
    }
  },
  7004: rr => {
    rr.exports = function() {
      return !1
    }
  },
  6348: (rr, Lr, tr) => {
    var pr = tr(6352),
      sr = tr(6354);
    rr.exports = function(rr, Lr, tr) {
      var Kr = !0,
        Cr = !0;
      if ("function" != typeof rr) throw new TypeError("Expected a function");
      return sr(tr) && (Kr = "leading" in tr ? !!tr.leading : Kr, Cr = "trailing" in tr ? !!tr.trailing : Cr), pr(rr, Lr, {
        leading: Kr,
        maxWait: Lr,
        trailing: Cr
      })
    }
  },
  6777: (rr, Lr, tr) => {
    var pr = tr(6376),
      sr = 1 / 0;
    rr.exports = function(rr) {
      return rr ? (rr = pr(rr)) === sr || rr === -1 / 0 ? 17976931348623157e292 * (rr < 0 ? -1 : 1) : rr === rr ? rr : 0 : 0 === rr ? rr : 0
    }
  },
  7612: (rr, Lr, tr) => {
    var pr = tr(6777);
    rr.exports = function(rr) {
      var Lr = pr(rr),
        tr = Lr % 1;
      return Lr === Lr ? tr ? Lr - tr : Lr : 0
    }
  },
  6376: (rr, Lr, tr) => {
    var pr = tr(6379),
      sr = tr(6354),
      Kr = tr(6392),
      Cr = /^[-+]0x[0-9a-f]+$/i,
      br = /^0b[01]+$/i,
      kr = /^0o[0-7]+$/i,
      Sr = parseInt;
    rr.exports = function(rr) {
      if ("number" == typeof rr) return rr;
      if (Kr(rr)) return NaN;
      if (sr(rr)) {
        var Lr = "function" == typeof rr.valueOf ? rr.valueOf() : rr;
        rr = sr(Lr) ? Lr + "" : Lr
      }
      if ("string" != typeof rr) return 0 === rr ? rr : +rr;
      rr = pr(rr);
      var tr = br.test(rr);
      return tr || kr.test(rr) ? Sr(rr.slice(2), tr ? 2 : 8) : Cr.test(rr) ? NaN : +rr
    }
  },
  6663: (rr, Lr, tr) => {
    var pr = tr(6667);
    rr.exports = function(rr) {
      return null == rr ? "" : pr(rr)
    }
  },
  7273: (rr, Lr, tr) => {
    var pr = tr(6824),
      sr = tr(7280);
    rr.exports = function(rr, Lr) {
      return rr && rr.length ? sr(rr, pr(Lr, 2)) : []
    }
  },
  7338: (rr, Lr, tr) => {
    var pr = tr(7340)("toUpperCase");
    rr.exports = pr
  },
  7400: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => JL
    });
    var pr = tr(72),
      sr = tr(6228),
      Kr = tr.n(sr);
    const {
      getOwnPropertyNames: Cr,
      getOwnPropertySymbols: br
    } = Object, {
      hasOwnProperty: kr
    } = Object.prototype;

    function Sr(rr, Lr) {
      return function(tr, pr, sr) {
        return rr(tr, pr, sr) && Lr(tr, pr, sr)
      }
    }

    function Rr(rr) {
      return function(Lr, tr, pr) {
        if (!Lr || !tr || "object" !== typeof Lr || "object" !== typeof tr) return rr(Lr, tr, pr);
        const {
          cache: sr
        } = pr, Kr = sr.get(Lr), Cr = sr.get(tr);
        if (Kr && Cr) return Kr === tr && Cr === Lr;
        sr.set(Lr, tr), sr.set(tr, Lr);
        const br = rr(Lr, tr, pr);
        return sr.delete(Lr), sr.delete(tr), br
      }
    }

    function Nr(rr) {
      return Cr(rr).concat(br(rr))
    }
    const yr = Object.hasOwn || ((rr, Lr) => kr.call(rr, Lr));

    function qr(rr, Lr) {
      return rr === Lr || !rr && !Lr && rr !== rr && Lr !== Lr
    }
    const {
      getOwnPropertyDescriptor: Br,
      keys: ar
    } = Object;

    function er(rr, Lr) {
      return rr.byteLength === Lr.byteLength && Yr(new Uint8Array(rr), new Uint8Array(Lr))
    }

    function Zr(rr, Lr, tr) {
      let pr = rr.length;
      if (Lr.length !== pr) return !1;
      for (; pr-- > 0;)
        if (!tr.equals(rr[pr], Lr[pr], pr, pr, rr, Lr, tr)) return !1;
      return !0
    }

    function vr(rr, Lr) {
      return rr.byteLength === Lr.byteLength && Yr(new Uint8Array(rr.buffer, rr.byteOffset, rr.byteLength), new Uint8Array(Lr.buffer, Lr.byteOffset, Lr.byteLength))
    }

    function wr(rr, Lr) {
      return qr(rr.getTime(), Lr.getTime())
    }

    function xr(rr, Lr) {
      return rr.name === Lr.name && rr.message === Lr.message && rr.cause === Lr.cause && rr.stack === Lr.stack
    }

    function jr(rr, Lr) {
      return rr === Lr
    }

    function gr(rr, Lr, tr) {
      const pr = rr.size;
      if (pr !== Lr.size) return !1;
      if (!pr) return !0;
      const sr = new Array(pr),
        Kr = rr.entries();
      let Cr, br, kr = 0;
      for (;
        (Cr = Kr.next()) && !Cr.done;) {
        const pr = Lr.entries();
        let Kr = !1,
          Sr = 0;
        for (;
          (br = pr.next()) && !br.done;) {
          if (sr[Sr]) {
            Sr++;
            continue
          }
          const pr = Cr.value,
            Rr = br.value;
          if (tr.equals(pr[0], Rr[0], kr, Sr, rr, Lr, tr) && tr.equals(pr[1], Rr[1], pr[0], Rr[0], rr, Lr, tr)) {
            Kr = sr[Sr] = !0;
            break
          }
          Sr++
        }
        if (!Kr) return !1;
        kr++
      }
      return !0
    }
    const cr = qr;

    function lr(rr, Lr, tr) {
      const pr = ar(rr);
      let sr = pr.length;
      if (ar(Lr).length !== sr) return !1;
      for (; sr-- > 0;)
        if (!ir(rr, Lr, tr, pr[sr])) return !1;
      return !0
    }

    function fr(rr, Lr, tr) {
      const pr = Nr(rr);
      let sr, Kr, Cr, br = pr.length;
      if (Nr(Lr).length !== br) return !1;
      for (; br-- > 0;) {
        if (sr = pr[br], !ir(rr, Lr, tr, sr)) return !1;
        if (Kr = Br(rr, sr), Cr = Br(Lr, sr), (Kr || Cr) && (!Kr || !Cr || Kr.configurable !== Cr.configurable || Kr.enumerable !== Cr.enumerable || Kr.writable !== Cr.writable)) return !1
      }
      return !0
    }

    function ur(rr, Lr) {
      return qr(rr.valueOf(), Lr.valueOf())
    }

    function Hr(rr, Lr) {
      return rr.source === Lr.source && rr.flags === Lr.flags
    }

    function Er(rr, Lr, tr) {
      const pr = rr.size;
      if (pr !== Lr.size) return !1;
      if (!pr) return !0;
      const sr = new Array(pr),
        Kr = rr.values();
      let Cr, br;
      for (;
        (Cr = Kr.next()) && !Cr.done;) {
        const pr = Lr.values();
        let Kr = !1,
          kr = 0;
        for (;
          (br = pr.next()) && !br.done;) {
          if (!sr[kr] && tr.equals(Cr.value, br.value, Cr.value, br.value, rr, Lr, tr)) {
            Kr = sr[kr] = !0;
            break
          }
          kr++
        }
        if (!Kr) return !1
      }
      return !0
    }

    function Yr(rr, Lr) {
      let tr = rr.byteLength;
      if (Lr.byteLength !== tr || rr.byteOffset !== Lr.byteOffset) return !1;
      for (; tr-- > 0;)
        if (rr[tr] !== Lr[tr]) return !1;
      return !0
    }

    function Fr(rr, Lr) {
      return rr.hostname === Lr.hostname && rr.pathname === Lr.pathname && rr.protocol === Lr.protocol && rr.port === Lr.port && rr.hash === Lr.hash && rr.username === Lr.username && rr.password === Lr.password
    }

    function ir(rr, Lr, tr, pr) {
      return !("_owner" !== pr && "__o" !== pr && "__v" !== pr || !rr.$$typeof && !Lr.$$typeof) || yr(Lr, pr) && tr.equals(rr[pr], Lr[pr], pr, pr, rr, Lr, tr)
    }
    const nr = {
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
      Dr = Object.prototype.toString;

    function Tr(rr) {
      let {
        areArrayBuffersEqual: Lr,
        areArraysEqual: tr,
        areDataViewsEqual: pr,
        areDatesEqual: sr,
        areErrorsEqual: Kr,
        areFunctionsEqual: Cr,
        areMapsEqual: br,
        areNumbersEqual: kr,
        areObjectsEqual: Sr,
        arePrimitiveWrappersEqual: Rr,
        areRegExpsEqual: Nr,
        areSetsEqual: yr,
        areTypedArraysEqual: qr,
        areUrlsEqual: Br,
        unknownTagComparators: ar
      } = rr;
      return function(rr, er, Zr) {
        if (rr === er) return !0;
        if (null == rr || null == er) return !1;
        const vr = typeof rr;
        if (vr !== typeof er) return !1;
        if ("object" !== vr) return "number" === vr ? kr(rr, er, Zr) : "function" === vr && Cr(rr, er, Zr);
        const wr = rr.constructor;
        if (wr !== er.constructor) return !1;
        if (wr === Object) return Sr(rr, er, Zr);
        if (Array.isArray(rr)) return tr(rr, er, Zr);
        if (wr === Date) return sr(rr, er, Zr);
        if (wr === RegExp) return Nr(rr, er, Zr);
        if (wr === Map) return br(rr, er, Zr);
        if (wr === Set) return yr(rr, er, Zr);
        const xr = Dr.call(rr);
        if ("[object Date]" === xr) return sr(rr, er, Zr);
        if ("[object RegExp]" === xr) return Nr(rr, er, Zr);
        if ("[object Map]" === xr) return br(rr, er, Zr);
        if ("[object Set]" === xr) return yr(rr, er, Zr);
        if ("[object Object]" === xr) return "function" !== typeof rr.then && "function" !== typeof er.then && Sr(rr, er, Zr);
        if ("[object URL]" === xr) return Br(rr, er, Zr);
        if ("[object Error]" === xr) return Kr(rr, er, Zr);
        if ("[object Arguments]" === xr) return Sr(rr, er, Zr);
        if (nr[xr]) return qr(rr, er, Zr);
        if ("[object ArrayBuffer]" === xr) return Lr(rr, er, Zr);
        if ("[object DataView]" === xr) return pr(rr, er, Zr);
        if ("[object Boolean]" === xr || "[object Number]" === xr || "[object String]" === xr) return Rr(rr, er, Zr);
        if (ar) {
          let Lr = ar[xr];
          if (!Lr) {
            const tr = null != (jr = rr) ? jr[Symbol.toStringTag] : void 0;
            tr && (Lr = ar[tr])
          }
          if (Lr) return Lr(rr, er, Zr)
        }
        var jr;
        return !1
      }
    }
    const Jr = Wr();
    Wr({
      strict: !0
    }), Wr({
      circular: !0
    }), Wr({
      circular: !0,
      strict: !0
    }), Wr({
      createInternalComparator: () => qr
    }), Wr({
      strict: !0,
      createInternalComparator: () => qr
    }), Wr({
      circular: !0,
      createInternalComparator: () => qr
    }), Wr({
      circular: !0,
      createInternalComparator: () => qr,
      strict: !0
    });

    function Wr() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        circular: Lr = !1,
        createInternalComparator: tr,
        createState: pr,
        strict: sr = !1
      } = rr, Kr = function(rr) {
        let {
          circular: Lr,
          createCustomConfig: tr,
          strict: pr
        } = rr, sr = {
          areArrayBuffersEqual: er,
          areArraysEqual: pr ? fr : Zr,
          areDataViewsEqual: vr,
          areDatesEqual: wr,
          areErrorsEqual: xr,
          areFunctionsEqual: jr,
          areMapsEqual: pr ? Sr(gr, fr) : gr,
          areNumbersEqual: cr,
          areObjectsEqual: pr ? fr : lr,
          arePrimitiveWrappersEqual: ur,
          areRegExpsEqual: Hr,
          areSetsEqual: pr ? Sr(Er, fr) : Er,
          areTypedArraysEqual: pr ? Sr(Yr, fr) : Yr,
          areUrlsEqual: Fr,
          unknownTagComparators: void 0
        };
        if (tr && (sr = Object.assign({}, sr, tr(sr))), Lr) {
          const rr = Rr(sr.areArraysEqual),
            Lr = Rr(sr.areMapsEqual),
            tr = Rr(sr.areObjectsEqual),
            pr = Rr(sr.areSetsEqual);
          sr = Object.assign({}, sr, {
            areArraysEqual: rr,
            areMapsEqual: Lr,
            areObjectsEqual: tr,
            areSetsEqual: pr
          })
        }
        return sr
      }(rr), Cr = Tr(Kr);
      var br;
      return function(rr) {
        let {
          circular: Lr,
          comparator: tr,
          createState: pr,
          equals: sr,
          strict: Kr
        } = rr;
        if (pr) return function(rr, Cr) {
          const {
            cache: br = (Lr ? new WeakMap : void 0),
            meta: kr
          } = pr();
          return tr(rr, Cr, {
            cache: br,
            equals: sr,
            meta: kr,
            strict: Kr
          })
        };
        if (Lr) return function(rr, Lr) {
          return tr(rr, Lr, {
            cache: new WeakMap,
            equals: sr,
            meta: void 0,
            strict: Kr
          })
        };
        const Cr = {
          cache: void 0,
          equals: sr,
          meta: void 0,
          strict: Kr
        };
        return function(rr, Lr) {
          return tr(rr, Lr, Cr)
        }
      }({
        circular: Lr,
        comparator: Cr,
        createState: pr,
        equals: tr ? tr(Cr) : (br = Cr, function(rr, Lr, tr, pr, sr, Kr, Cr) {
          return br(rr, Lr, Cr)
        }),
        strict: sr
      })
    }

    function Pr(rr) {
      var Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        tr = -1;
      requestAnimationFrame((function pr(sr) {
        tr < 0 && (tr = sr), sr - tr > Lr ? (rr(sr), tr = -1) : function(rr) {
          "undefined" !== typeof requestAnimationFrame && requestAnimationFrame(rr)
        }(pr)
      }))
    }

    function or(rr) {
      return or = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, or(rr)
    }

    function Or(rr) {
      return function(rr) {
        if (Array.isArray(rr)) return rr
      }(rr) || function(rr) {
        if ("undefined" !== typeof Symbol && null != rr[Symbol.iterator] || null != rr["@@iterator"]) return Array.from(rr)
      }(rr) || function(rr, Lr) {
        if (!rr) return;
        if ("string" === typeof rr) return Ar(rr, Lr);
        var tr = Object.prototype.toString.call(rr).slice(8, -1);
        "Object" === tr && rr.constructor && (tr = rr.constructor.name);
        if ("Map" === tr || "Set" === tr) return Array.from(rr);
        if ("Arguments" === tr || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(tr)) return Ar(rr, Lr)
      }(rr) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Ar(rr, Lr) {
      (null == Lr || Lr > rr.length) && (Lr = rr.length);
      for (var tr = 0, pr = new Array(Lr); tr < Lr; tr++) pr[tr] = rr[tr];
      return pr
    }

    function dr() {
      var rr = function() {
          return null
        },
        Lr = !1,
        tr = function tr(pr) {
          if (!Lr) {
            if (Array.isArray(pr)) {
              if (!pr.length) return;
              var sr = Or(pr),
                Kr = sr[0],
                Cr = sr.slice(1);
              return "number" === typeof Kr ? void Pr(tr.bind(null, Cr), Kr) : (tr(Kr), void Pr(tr.bind(null, Cr)))
            }
            "object" === or(pr) && rr(pr), "function" === typeof pr && pr()
          }
        };
      return {
        stop: function() {
          Lr = !0
        },
        start: function(rr) {
          Lr = !1, tr(rr)
        },
        subscribe: function(Lr) {
          return rr = Lr,
            function() {
              rr = function() {
                return null
              }
            }
        }
      }
    }

    function Ir(rr) {
      return Ir = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, Ir(rr)
    }

    function Xr(rr, Lr) {
      var tr = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var pr = Object.getOwnPropertySymbols(rr);
        Lr && (pr = pr.filter((function(Lr) {
          return Object.getOwnPropertyDescriptor(rr, Lr).enumerable
        }))), tr.push.apply(tr, pr)
      }
      return tr
    }

    function Mr(rr) {
      for (var Lr = 1; Lr < arguments.length; Lr++) {
        var tr = null != arguments[Lr] ? arguments[Lr] : {};
        Lr % 2 ? Xr(Object(tr), !0).forEach((function(Lr) {
          hr(rr, Lr, tr[Lr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(tr)) : Xr(Object(tr)).forEach((function(Lr) {
          Object.defineProperty(rr, Lr, Object.getOwnPropertyDescriptor(tr, Lr))
        }))
      }
      return rr
    }

    function hr(rr, Lr, tr) {
      return (Lr = function(rr) {
        var Lr = function(rr, Lr) {
          if ("object" !== Ir(rr) || null === rr) return rr;
          var tr = rr[Symbol.toPrimitive];
          if (void 0 !== tr) {
            var pr = tr.call(rr, Lr || "default");
            if ("object" !== Ir(pr)) return pr;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Lr ? String : Number)(rr)
        }(rr, "string");
        return "symbol" === Ir(Lr) ? Lr : String(Lr)
      }(Lr)) in rr ? Object.defineProperty(rr, Lr, {
        value: tr,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Lr] = tr, rr
    }
    var mr = function(rr) {
        return rr
      },
      Gr = function(rr, Lr) {
        return Object.keys(Lr).reduce((function(tr, pr) {
          return Mr(Mr({}, tr), {}, hr({}, pr, rr(pr, Lr[pr])))
        }), {})
      },
      Qr = function(rr, Lr, tr) {
        return rr.map((function(rr) {
          return "".concat((pr = rr, pr.replace(/([A-Z])/g, (function(rr) {
            return "-".concat(rr.toLowerCase())
          }))), " ").concat(Lr, "ms ").concat(tr);
          var pr
        })).join(",")
      };

    function Vr(rr, Lr) {
      return function(rr) {
        if (Array.isArray(rr)) return rr
      }(rr) || function(rr, Lr) {
        var tr = null == rr ? null : "undefined" != typeof Symbol && rr[Symbol.iterator] || rr["@@iterator"];
        if (null != tr) {
          var pr, sr, Kr, Cr, br = [],
            kr = !0,
            Sr = !1;
          try {
            if (Kr = (tr = tr.call(rr)).next, 0 === Lr) {
              if (Object(tr) !== tr) return;
              kr = !1
            } else
              for (; !(kr = (pr = Kr.call(tr)).done) && (br.push(pr.value), br.length !== Lr); kr = !0);
          } catch (rr) {
            Sr = !0, sr = rr
          } finally {
            try {
              if (!kr && null != tr.return && (Cr = tr.return(), Object(Cr) !== Cr)) return
            } finally {
              if (Sr) throw sr
            }
          }
          return br
        }
      }(rr, Lr) || Ur(rr, Lr) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function zr(rr) {
      return function(rr) {
        if (Array.isArray(rr)) return rL(rr)
      }(rr) || function(rr) {
        if ("undefined" !== typeof Symbol && null != rr[Symbol.iterator] || null != rr["@@iterator"]) return Array.from(rr)
      }(rr) || Ur(rr) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Ur(rr, Lr) {
      if (rr) {
        if ("string" === typeof rr) return rL(rr, Lr);
        var tr = Object.prototype.toString.call(rr).slice(8, -1);
        return "Object" === tr && rr.constructor && (tr = rr.constructor.name), "Map" === tr || "Set" === tr ? Array.from(rr) : "Arguments" === tr || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(tr) ? rL(rr, Lr) : void 0
      }
    }

    function rL(rr, Lr) {
      (null == Lr || Lr > rr.length) && (Lr = rr.length);
      for (var tr = 0, pr = new Array(Lr); tr < Lr; tr++) pr[tr] = rr[tr];
      return pr
    }
    var LL = 1e-4,
      tL = function(rr, Lr) {
        return [0, 3 * rr, 3 * Lr - 6 * rr, 3 * rr - 3 * Lr + 1]
      },
      pL = function(rr, Lr) {
        return rr.map((function(rr, tr) {
          return rr * Math.pow(Lr, tr)
        })).reduce((function(rr, Lr) {
          return rr + Lr
        }))
      },
      sL = function(rr, Lr) {
        return function(tr) {
          var pr = tL(rr, Lr);
          return pL(pr, tr)
        }
      },
      KL = function() {
        for (var rr = arguments.length, Lr = new Array(rr), tr = 0; tr < rr; tr++) Lr[tr] = arguments[tr];
        var pr = Lr[0],
          sr = Lr[1],
          Kr = Lr[2],
          Cr = Lr[3];
        if (1 === Lr.length) switch (Lr[0]) {
          case "linear":
            pr = 0, sr = 0, Kr = 1, Cr = 1;
            break;
          case "ease":
            pr = .25, sr = .1, Kr = .25, Cr = 1;
            break;
          case "ease-in":
            pr = .42, sr = 0, Kr = 1, Cr = 1;
            break;
          case "ease-out":
            pr = .42, sr = 0, Kr = .58, Cr = 1;
            break;
          case "ease-in-out":
            pr = 0, sr = 0, Kr = .58, Cr = 1;
            break;
          default:
            var br = Lr[0].split("(");
            if ("cubic-bezier" === br[0] && 4 === br[1].split(")")[0].split(",").length) {
              var kr = Vr(br[1].split(")")[0].split(",").map((function(rr) {
                return parseFloat(rr)
              })), 4);
              pr = kr[0], sr = kr[1], Kr = kr[2], Cr = kr[3]
            }
        } [pr, Kr, sr, Cr].every((function(rr) {
          return "number" === typeof rr && rr >= 0 && rr <= 1
        }));
        var Sr, Rr, Nr = sL(pr, Kr),
          yr = sL(sr, Cr),
          qr = (Sr = pr, Rr = Kr, function(rr) {
            var Lr = tL(Sr, Rr),
              tr = [].concat(zr(Lr.map((function(rr, Lr) {
                return rr * Lr
              })).slice(1)), [0]);
            return pL(tr, rr)
          }),
          Br = function(rr) {
            for (var Lr, tr = rr > 1 ? 1 : rr, pr = tr, sr = 0; sr < 8; ++sr) {
              var Kr = Nr(pr) - tr,
                Cr = qr(pr);
              if (Math.abs(Kr - tr) < LL || Cr < LL) return yr(pr);
              pr = (Lr = pr - Kr / Cr) > 1 ? 1 : Lr < 0 ? 0 : Lr
            }
            return yr(pr)
          };
        return Br.isStepper = !1, Br
      },
      CL = function() {
        for (var rr = arguments.length, Lr = new Array(rr), tr = 0; tr < rr; tr++) Lr[tr] = arguments[tr];
        var pr = Lr[0];
        if ("string" === typeof pr) switch (pr) {
          case "ease":
          case "ease-in-out":
          case "ease-out":
          case "ease-in":
          case "linear":
            return KL(pr);
          case "spring":
            return function() {
              var rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                Lr = rr.stiff,
                tr = void 0 === Lr ? 100 : Lr,
                pr = rr.damping,
                sr = void 0 === pr ? 8 : pr,
                Kr = rr.dt,
                Cr = void 0 === Kr ? 17 : Kr,
                br = function(rr, Lr, pr) {
                  var Kr = pr + (-(rr - Lr) * tr - pr * sr) * Cr / 1e3,
                    br = pr * Cr / 1e3 + rr;
                  return Math.abs(br - Lr) < LL && Math.abs(Kr) < LL ? [Lr, 0] : [br, Kr]
                };
              return br.isStepper = !0, br.dt = Cr, br
            }();
          default:
            if ("cubic-bezier" === pr.split("(")[0]) return KL(pr)
        }
        return "function" === typeof pr ? pr : null
      };

    function bL(rr) {
      return bL = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, bL(rr)
    }

    function kL(rr) {
      return function(rr) {
        if (Array.isArray(rr)) return BL(rr)
      }(rr) || function(rr) {
        if ("undefined" !== typeof Symbol && null != rr[Symbol.iterator] || null != rr["@@iterator"]) return Array.from(rr)
      }(rr) || qL(rr) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function SL(rr, Lr) {
      var tr = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var pr = Object.getOwnPropertySymbols(rr);
        Lr && (pr = pr.filter((function(Lr) {
          return Object.getOwnPropertyDescriptor(rr, Lr).enumerable
        }))), tr.push.apply(tr, pr)
      }
      return tr
    }

    function RL(rr) {
      for (var Lr = 1; Lr < arguments.length; Lr++) {
        var tr = null != arguments[Lr] ? arguments[Lr] : {};
        Lr % 2 ? SL(Object(tr), !0).forEach((function(Lr) {
          NL(rr, Lr, tr[Lr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(tr)) : SL(Object(tr)).forEach((function(Lr) {
          Object.defineProperty(rr, Lr, Object.getOwnPropertyDescriptor(tr, Lr))
        }))
      }
      return rr
    }

    function NL(rr, Lr, tr) {
      return (Lr = function(rr) {
        var Lr = function(rr, Lr) {
          if ("object" !== bL(rr) || null === rr) return rr;
          var tr = rr[Symbol.toPrimitive];
          if (void 0 !== tr) {
            var pr = tr.call(rr, Lr || "default");
            if ("object" !== bL(pr)) return pr;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Lr ? String : Number)(rr)
        }(rr, "string");
        return "symbol" === bL(Lr) ? Lr : String(Lr)
      }(Lr)) in rr ? Object.defineProperty(rr, Lr, {
        value: tr,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Lr] = tr, rr
    }

    function yL(rr, Lr) {
      return function(rr) {
        if (Array.isArray(rr)) return rr
      }(rr) || function(rr, Lr) {
        var tr = null == rr ? null : "undefined" != typeof Symbol && rr[Symbol.iterator] || rr["@@iterator"];
        if (null != tr) {
          var pr, sr, Kr, Cr, br = [],
            kr = !0,
            Sr = !1;
          try {
            if (Kr = (tr = tr.call(rr)).next, 0 === Lr) {
              if (Object(tr) !== tr) return;
              kr = !1
            } else
              for (; !(kr = (pr = Kr.call(tr)).done) && (br.push(pr.value), br.length !== Lr); kr = !0);
          } catch (rr) {
            Sr = !0, sr = rr
          } finally {
            try {
              if (!kr && null != tr.return && (Cr = tr.return(), Object(Cr) !== Cr)) return
            } finally {
              if (Sr) throw sr
            }
          }
          return br
        }
      }(rr, Lr) || qL(rr, Lr) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function qL(rr, Lr) {
      if (rr) {
        if ("string" === typeof rr) return BL(rr, Lr);
        var tr = Object.prototype.toString.call(rr).slice(8, -1);
        return "Object" === tr && rr.constructor && (tr = rr.constructor.name), "Map" === tr || "Set" === tr ? Array.from(rr) : "Arguments" === tr || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(tr) ? BL(rr, Lr) : void 0
      }
    }

    function BL(rr, Lr) {
      (null == Lr || Lr > rr.length) && (Lr = rr.length);
      for (var tr = 0, pr = new Array(Lr); tr < Lr; tr++) pr[tr] = rr[tr];
      return pr
    }
    var aL = function(rr, Lr, tr) {
        return rr + (Lr - rr) * tr
      },
      eL = function(rr) {
        return rr.from !== rr.to
      },
      ZL = function rr(Lr, tr, pr) {
        var sr = Gr((function(rr, tr) {
          if (eL(tr)) {
            var pr = yL(Lr(tr.from, tr.to, tr.De), 2),
              sr = pr[0],
              Kr = pr[1];
            return RL(RL({}, tr), {}, {
              from: sr,
              De: Kr
            })
          }
          return tr
        }), tr);
        return pr < 1 ? Gr((function(rr, Lr) {
          return eL(Lr) ? RL(RL({}, Lr), {}, {
            De: aL(Lr.De, sr[rr].De, pr),
            from: aL(Lr.from, sr[rr].from, pr)
          }) : Lr
        }), tr) : rr(Lr, sr, pr - 1)
      };
    const vL = function(rr, Lr, tr, pr, sr) {
      var Kr, Cr, br, kr, Sr = (Kr = rr, Cr = Lr, [Object.keys(Kr), Object.keys(Cr)].reduce((function(rr, Lr) {
          return rr.filter((function(rr) {
            return Lr.includes(rr)
          }))
        }))),
        Rr = Sr.reduce((function(tr, pr) {
          return RL(RL({}, tr), {}, NL({}, pr, [rr[pr], Lr[pr]]))
        }), {}),
        Nr = Sr.reduce((function(tr, pr) {
          return RL(RL({}, tr), {}, NL({}, pr, {
            from: rr[pr],
            De: 0,
            to: Lr[pr]
          }))
        }), {}),
        yr = -1,
        qr = function() {
          return null
        };
      return qr = tr.isStepper ? function(pr) {
          br || (br = pr);
          var Kr = (pr - br) / tr.dt;
          Nr = ZL(tr, Nr, Kr), sr(RL(RL(RL({}, rr), Lr), Gr((function(rr, Lr) {
            return Lr.from
          }), Nr))), br = pr, Object.values(Nr).filter(eL).length && (yr = requestAnimationFrame(qr))
        } : function(Kr) {
          kr || (kr = Kr);
          var Cr = (Kr - kr) / pr,
            br = Gr((function(rr, Lr) {
              return aL.apply(void 0, kL(Lr).concat([tr(Cr)]))
            }), Rr);
          if (sr(RL(RL(RL({}, rr), Lr), br)), Cr < 1) yr = requestAnimationFrame(qr);
          else {
            var Sr = Gr((function(rr, Lr) {
              return aL.apply(void 0, kL(Lr).concat([tr(1)]))
            }), Rr);
            sr(RL(RL(RL({}, rr), Lr), Sr))
          }
        },
        function() {
          return requestAnimationFrame(qr),
            function() {
              cancelAnimationFrame(yr)
            }
        }
    };

    function wL(rr) {
      return wL = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, wL(rr)
    }
    var xL = ["children", "FN", "duration", "attributeName", "easing", "isActive", "steps", "from", "to", "canBegin", "onAnimationEnd", "shouldReAnimate", "onAnimationReStart"];

    function jL(rr, Lr) {
      if (null == rr) return {};
      var tr, pr, sr = function(rr, Lr) {
        if (null == rr) return {};
        var tr, pr, sr = {},
          Kr = Object.keys(rr);
        for (pr = 0; pr < Kr.length; pr++) tr = Kr[pr], Lr.indexOf(tr) >= 0 || (sr[tr] = rr[tr]);
        return sr
      }(rr, Lr);
      if (Object.getOwnPropertySymbols) {
        var Kr = Object.getOwnPropertySymbols(rr);
        for (pr = 0; pr < Kr.length; pr++) tr = Kr[pr], Lr.indexOf(tr) >= 0 || Object.prototype.propertyIsEnumerable.call(rr, tr) && (sr[tr] = rr[tr])
      }
      return sr
    }

    function gL(rr) {
      return function(rr) {
        if (Array.isArray(rr)) return cL(rr)
      }(rr) || function(rr) {
        if ("undefined" !== typeof Symbol && null != rr[Symbol.iterator] || null != rr["@@iterator"]) return Array.from(rr)
      }(rr) || function(rr, Lr) {
        if (!rr) return;
        if ("string" === typeof rr) return cL(rr, Lr);
        var tr = Object.prototype.toString.call(rr).slice(8, -1);
        "Object" === tr && rr.constructor && (tr = rr.constructor.name);
        if ("Map" === tr || "Set" === tr) return Array.from(rr);
        if ("Arguments" === tr || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(tr)) return cL(rr, Lr)
      }(rr) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function cL(rr, Lr) {
      (null == Lr || Lr > rr.length) && (Lr = rr.length);
      for (var tr = 0, pr = new Array(Lr); tr < Lr; tr++) pr[tr] = rr[tr];
      return pr
    }

    function lL(rr, Lr) {
      var tr = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var pr = Object.getOwnPropertySymbols(rr);
        Lr && (pr = pr.filter((function(Lr) {
          return Object.getOwnPropertyDescriptor(rr, Lr).enumerable
        }))), tr.push.apply(tr, pr)
      }
      return tr
    }

    function fL(rr) {
      for (var Lr = 1; Lr < arguments.length; Lr++) {
        var tr = null != arguments[Lr] ? arguments[Lr] : {};
        Lr % 2 ? lL(Object(tr), !0).forEach((function(Lr) {
          uL(rr, Lr, tr[Lr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(tr)) : lL(Object(tr)).forEach((function(Lr) {
          Object.defineProperty(rr, Lr, Object.getOwnPropertyDescriptor(tr, Lr))
        }))
      }
      return rr
    }

    function uL(rr, Lr, tr) {
      return (Lr = EL(Lr)) in rr ? Object.defineProperty(rr, Lr, {
        value: tr,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Lr] = tr, rr
    }

    function HL(rr, Lr) {
      for (var tr = 0; tr < Lr.length; tr++) {
        var pr = Lr[tr];
        pr.enumerable = pr.enumerable || !1, pr.configurable = !0, "value" in pr && (pr.writable = !0), Object.defineProperty(rr, EL(pr.key), pr)
      }
    }

    function EL(rr) {
      var Lr = function(rr, Lr) {
        if ("object" !== wL(rr) || null === rr) return rr;
        var tr = rr[Symbol.toPrimitive];
        if (void 0 !== tr) {
          var pr = tr.call(rr, Lr || "default");
          if ("object" !== wL(pr)) return pr;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Lr ? String : Number)(rr)
      }(rr, "string");
      return "symbol" === wL(Lr) ? Lr : String(Lr)
    }

    function YL(rr, Lr) {
      return YL = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(rr, Lr) {
        return rr.__proto__ = Lr, rr
      }, YL(rr, Lr)
    }

    function FL(rr) {
      var Lr = function() {
        if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" === typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
        } catch (rr) {
          return !1
        }
      }();
      return function() {
        var tr, pr = DL(rr);
        if (Lr) {
          var sr = DL(this).constructor;
          tr = Reflect.construct(pr, arguments, sr)
        } else tr = pr.apply(this, arguments);
        return iL(this, tr)
      }
    }

    function iL(rr, Lr) {
      if (Lr && ("object" === wL(Lr) || "function" === typeof Lr)) return Lr;
      if (void 0 !== Lr) throw new TypeError("Derived constructors may only return object or undefined");
      return nL(rr)
    }

    function nL(rr) {
      if (void 0 === rr) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return rr
    }

    function DL(rr) {
      return DL = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(rr) {
        return rr.__proto__ || Object.getPrototypeOf(rr)
      }, DL(rr)
    }
    var TL = function(rr) {
      ! function(rr, Lr) {
        if ("function" !== typeof Lr && null !== Lr) throw new TypeError("Super expression must either be null or a function");
        rr.prototype = Object.create(Lr && Lr.prototype, {
          constructor: {
            value: rr,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(rr, "prototype", {
          writable: !1
        }), Lr && YL(rr, Lr)
      }(Cr, rr);
      var Lr, tr, sr, Kr = FL(Cr);

      function Cr(rr, Lr) {
        var tr;
        ! function(rr, Lr) {
          if (!(rr instanceof Lr)) throw new TypeError("Cannot call a class as a function")
        }(this, Cr);
        var pr = (tr = Kr.call(this, rr, Lr)).props,
          sr = pr.isActive,
          br = pr.attributeName,
          kr = pr.from,
          Sr = pr.to,
          Rr = pr.steps,
          Nr = pr.children,
          yr = pr.duration;
        if (tr.handleStyleChange = tr.handleStyleChange.bind(nL(tr)), tr.changeStyle = tr.changeStyle.bind(nL(tr)), !sr || yr <= 0) return tr.state = {
          style: {}
        }, "function" === typeof Nr && (tr.state = {
          style: Sr
        }), iL(tr);
        if (Rr && Rr.length) tr.state = {
          style: Rr[0].style
        };
        else if (kr) {
          if ("function" === typeof Nr) return tr.state = {
            style: kr
          }, iL(tr);
          tr.state = {
            style: br ? uL({}, br, kr) : kr
          }
        } else tr.state = {
          style: {}
        };
        return tr
      }
      return Lr = Cr, (tr = [{
        key: "componentDidMount",
        value: function() {
          var rr = this.props,
            Lr = rr.isActive,
            tr = rr.canBegin;
          this.mounted = !0, Lr && tr && this.runAnimation(this.props)
        }
      }, {
        key: "componentDidUpdate",
        value: function(rr) {
          var Lr = this.props,
            tr = Lr.isActive,
            pr = Lr.canBegin,
            sr = Lr.attributeName,
            Kr = Lr.shouldReAnimate,
            Cr = Lr.to,
            br = Lr.from,
            kr = this.state.style;
          if (pr)
            if (tr) {
              if (!(Jr(rr.to, Cr) && rr.canBegin && rr.isActive)) {
                var Sr = !rr.canBegin || !rr.isActive;
                this.manager && this.manager.stop(), this.stopJSAnimation && this.stopJSAnimation();
                var Rr = Sr || Kr ? br : rr.to;
                if (this.state && kr) {
                  var Nr = {
                    style: sr ? uL({}, sr, Rr) : Rr
                  };
                  (sr && kr[sr] !== Rr || !sr && kr !== Rr) && this.setState(Nr)
                }
                this.runAnimation(fL(fL({}, this.props), {}, {
                  from: Rr,
                  FN: 0
                }))
              }
            } else {
              var yr = {
                style: sr ? uL({}, sr, Cr) : Cr
              };
              this.state && kr && (sr && kr[sr] !== Cr || !sr && kr !== Cr) && this.setState(yr)
            }
        }
      }, {
        key: "componentWillUnmount",
        value: function() {
          this.mounted = !1;
          var rr = this.props.onAnimationEnd;
          this.unSubscribe && this.unSubscribe(), this.manager && (this.manager.stop(), this.manager = null), this.stopJSAnimation && this.stopJSAnimation(), rr && rr()
        }
      }, {
        key: "handleStyleChange",
        value: function(rr) {
          this.changeStyle(rr)
        }
      }, {
        key: "changeStyle",
        value: function(rr) {
          this.mounted && this.setState({
            style: rr
          })
        }
      }, {
        key: "runJSAnimation",
        value: function(rr) {
          var Lr = this,
            tr = rr.from,
            pr = rr.to,
            sr = rr.duration,
            Kr = rr.easing,
            Cr = rr.FN,
            br = rr.onAnimationEnd,
            kr = rr.onAnimationStart,
            Sr = vL(tr, pr, CL(Kr), sr, this.changeStyle);
          this.manager.start([kr, Cr, function() {
            Lr.stopJSAnimation = Sr()
          }, sr, br])
        }
      }, {
        key: "runStepAnimation",
        value: function(rr) {
          var Lr = this,
            tr = rr.steps,
            pr = rr.FN,
            sr = rr.onAnimationStart,
            Kr = tr[0],
            Cr = Kr.style,
            br = Kr.duration,
            kr = void 0 === br ? 0 : br;
          return this.manager.start([sr].concat(gL(tr.reduce((function(rr, pr, sr) {
            if (0 === sr) return rr;
            var Kr = pr.duration,
              Cr = pr.easing,
              br = void 0 === Cr ? "ease" : Cr,
              kr = pr.style,
              Sr = pr.properties,
              Rr = pr.onAnimationEnd,
              Nr = sr > 0 ? tr[sr - 1] : pr,
              yr = Sr || Object.keys(kr);
            if ("function" === typeof br || "spring" === br) return [].concat(gL(rr), [Lr.runJSAnimation.bind(Lr, {
              from: Nr.style,
              to: kr,
              duration: Kr,
              easing: br
            }), Kr]);
            var qr = Qr(yr, Kr, br),
              Br = fL(fL(fL({}, Nr.style), kr), {}, {
                transition: qr
              });
            return [].concat(gL(rr), [Br, Kr, Rr]).filter(mr)
          }), [Cr, Math.max(kr, pr)])), [rr.onAnimationEnd]))
        }
      }, {
        key: "runAnimation",
        value: function(rr) {
          this.manager || (this.manager = dr());
          var Lr = rr.FN,
            tr = rr.duration,
            pr = rr.attributeName,
            sr = rr.to,
            Kr = rr.easing,
            Cr = rr.onAnimationStart,
            br = rr.onAnimationEnd,
            kr = rr.steps,
            Sr = rr.children,
            Rr = this.manager;
          if (this.unSubscribe = Rr.subscribe(this.handleStyleChange), "function" !== typeof Kr && "function" !== typeof Sr && "spring" !== Kr)
            if (kr.length > 1) this.runStepAnimation(rr);
            else {
              var Nr = pr ? uL({}, pr, sr) : sr,
                yr = Qr(Object.keys(Nr), tr, Kr);
              Rr.start([Cr, Lr, fL(fL({}, Nr), {}, {
                transition: yr
              }), tr, br])
            }
          else this.runJSAnimation(rr)
        }
      }, {
        key: "render",
        value: function() {
          var rr = this.props,
            Lr = rr.children,
            tr = (rr.FN, rr.duration),
            sr = (rr.attributeName, rr.easing, rr.isActive),
            Kr = (rr.steps, rr.from, rr.to, rr.canBegin, rr.onAnimationEnd, rr.shouldReAnimate, rr.onAnimationReStart, jL(rr, xL)),
            Cr = pr.Children.count(Lr),
            br = this.state.style;
          if ("function" === typeof Lr) return Lr(br);
          if (!sr || 0 === Cr || tr <= 0) return Lr;
          var kr = function(rr) {
            var Lr = rr.props,
              tr = Lr.style,
              sr = void 0 === tr ? {} : tr,
              Cr = Lr.className;
            return (0, pr.cloneElement)(rr, fL(fL({}, Kr), {}, {
              style: fL(fL({}, sr), br),
              className: Cr
            }))
          };
          return 1 === Cr ? kr(pr.Children.only(Lr)) : pr.createElement("div", null, pr.Children.map(Lr, (function(rr) {
            return kr(rr)
          })))
        }
      }]) && HL(Lr.prototype, tr), sr && HL(Lr, sr), Object.defineProperty(Lr, "prototype", {
        writable: !1
      }), Cr
    }(pr.PureComponent);
    TL.displayName = "Animate", TL.defaultProps = {
      FN: 0,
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
    }, TL.propTypes = {
      from: Kr().oneOfType([Kr().object, Kr().string]),
      to: Kr().oneOfType([Kr().object, Kr().string]),
      attributeName: Kr().string,
      duration: Kr().number,
      FN: Kr().number,
      easing: Kr().oneOfType([Kr().string, Kr().func]),
      steps: Kr().arrayOf(Kr().shape({
        duration: Kr().number.isRequired,
        style: Kr().object.isRequired,
        easing: Kr().oneOfType([Kr().oneOf(["ease", "ease-in", "ease-out", "ease-in-out", "linear"]), Kr().func]),
        properties: Kr().arrayOf("string"),
        onAnimationEnd: Kr().func
      })),
      children: Kr().oneOfType([Kr().node, Kr().func]),
      isActive: Kr().bool,
      canBegin: Kr().bool,
      onAnimationEnd: Kr().func,
      shouldReAnimate: Kr().bool,
      onAnimationStart: Kr().func,
      onAnimationReStart: Kr().func
    };
    const JL = TL
  },
  7621: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Or
    });
    var pr, sr = tr(72),
      Kr = tr(6344),
      Cr = tr(7400),
      br = tr(6541),
      kr = tr.n(br),
      Sr = tr(7444),
      Rr = tr.n(Sr),
      Nr = tr(6685),
      yr = tr.n(Nr),
      qr = tr(6434),
      Br = tr.n(qr),
      ar = tr(7483),
      er = tr.n(ar),
      Zr = tr(7618),
      vr = tr(7384),
      wr = tr(7244),
      xr = tr(7549),
      jr = tr(7259),
      gr = tr(6420),
      cr = tr(7422),
      lr = tr(6701),
      fr = ["layout", "type", "stroke", "connectNulls", "isRange", "ref"],
      ur = ["key"];

    function Hr(rr) {
      return Hr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, Hr(rr)
    }

    function Er(rr, Lr) {
      if (null == rr) return {};
      var tr, pr, sr = function(rr, Lr) {
        if (null == rr) return {};
        var tr = {};
        for (var pr in rr)
          if (Object.prototype.hasOwnProperty.call(rr, pr)) {
            if (Lr.indexOf(pr) >= 0) continue;
            tr[pr] = rr[pr]
          } return tr
      }(rr, Lr);
      if (Object.getOwnPropertySymbols) {
        var Kr = Object.getOwnPropertySymbols(rr);
        for (pr = 0; pr < Kr.length; pr++) tr = Kr[pr], Lr.indexOf(tr) >= 0 || Object.prototype.propertyIsEnumerable.call(rr, tr) && (sr[tr] = rr[tr])
      }
      return sr
    }

    function Yr() {
      return Yr = Object.assign ? Object.assign.bind() : function(rr) {
        for (var Lr = 1; Lr < arguments.length; Lr++) {
          var tr = arguments[Lr];
          for (var pr in tr) Object.prototype.hasOwnProperty.call(tr, pr) && (rr[pr] = tr[pr])
        }
        return rr
      }, Yr.apply(this, arguments)
    }

    function Fr(rr, Lr) {
      var tr = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var pr = Object.getOwnPropertySymbols(rr);
        Lr && (pr = pr.filter((function(Lr) {
          return Object.getOwnPropertyDescriptor(rr, Lr).enumerable
        }))), tr.push.apply(tr, pr)
      }
      return tr
    }

    function ir(rr) {
      for (var Lr = 1; Lr < arguments.length; Lr++) {
        var tr = null != arguments[Lr] ? arguments[Lr] : {};
        Lr % 2 ? Fr(Object(tr), !0).forEach((function(Lr) {
          Pr(rr, Lr, tr[Lr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(tr)) : Fr(Object(tr)).forEach((function(Lr) {
          Object.defineProperty(rr, Lr, Object.getOwnPropertyDescriptor(tr, Lr))
        }))
      }
      return rr
    }

    function nr(rr, Lr) {
      for (var tr = 0; tr < Lr.length; tr++) {
        var pr = Lr[tr];
        pr.enumerable = pr.enumerable || !1, pr.configurable = !0, "value" in pr && (pr.writable = !0), Object.defineProperty(rr, or(pr.key), pr)
      }
    }

    function Dr(rr, Lr, tr) {
      return Lr = Jr(Lr),
        function(rr, Lr) {
          if (Lr && ("object" === Hr(Lr) || "function" === typeof Lr)) return Lr;
          if (void 0 !== Lr) throw new TypeError("Derived constructors may only return object or undefined");
          return function(rr) {
            if (void 0 === rr) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return rr
          }(rr)
        }(rr, Tr() ? Reflect.construct(Lr, tr || [], Jr(rr).constructor) : Lr.apply(rr, tr))
    }

    function Tr() {
      try {
        var rr = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (rr) {}
      return (Tr = function() {
        return !!rr
      })()
    }

    function Jr(rr) {
      return Jr = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(rr) {
        return rr.__proto__ || Object.getPrototypeOf(rr)
      }, Jr(rr)
    }

    function Wr(rr, Lr) {
      return Wr = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(rr, Lr) {
        return rr.__proto__ = Lr, rr
      }, Wr(rr, Lr)
    }

    function Pr(rr, Lr, tr) {
      return (Lr = or(Lr)) in rr ? Object.defineProperty(rr, Lr, {
        value: tr,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Lr] = tr, rr
    }

    function or(rr) {
      var Lr = function(rr, Lr) {
        if ("object" != Hr(rr) || !rr) return rr;
        var tr = rr[Symbol.toPrimitive];
        if (void 0 !== tr) {
          var pr = tr.call(rr, Lr || "default");
          if ("object" != Hr(pr)) return pr;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Lr ? String : Number)(rr)
      }(rr, "string");
      return "symbol" == Hr(Lr) ? Lr : Lr + ""
    }
    var Or = function(rr) {
      function Lr() {
        var rr;
        ! function(rr, Lr) {
          if (!(rr instanceof Lr)) throw new TypeError("Cannot call a class as a function")
        }(this, Lr);
        for (var tr = arguments.length, pr = new Array(tr), sr = 0; sr < tr; sr++) pr[sr] = arguments[sr];
        return Pr(rr = Dr(this, Lr, [].concat(pr)), "state", {
          isAnimationFinished: !0
        }), Pr(rr, "id", (0, gr.D)("recharts-area-")), Pr(rr, "handleAnimationEnd", (function() {
          var Lr = rr.props.onAnimationEnd;
          rr.setState({
            isAnimationFinished: !0
          }), kr()(Lr) && Lr()
        })), Pr(rr, "handleAnimationStart", (function() {
          var Lr = rr.props.onAnimationStart;
          rr.setState({
            isAnimationFinished: !1
          }), kr()(Lr) && Lr()
        })), rr
      }
      return function(rr, Lr) {
        if ("function" !== typeof Lr && null !== Lr) throw new TypeError("Super expression must either be null or a function");
        rr.prototype = Object.create(Lr && Lr.prototype, {
          constructor: {
            value: rr,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(rr, "prototype", {
          writable: !1
        }), Lr && Wr(rr, Lr)
      }(Lr, rr), tr = Lr, pr = [{
        key: "renderDots",
        value: function(rr, tr, pr) {
          var Kr = this.props.isAnimationActive,
            Cr = this.state.isAnimationFinished;
          if (Kr && !Cr) return null;
          var br = this.props,
            kr = br.dot,
            Sr = br.points,
            Rr = br.dataKey,
            Nr = (0, lr.e)(this.props, !1),
            yr = (0, lr.e)(kr, !0),
            qr = Sr.map((function(rr, tr) {
              var pr = ir(ir(ir({
                key: "dot-".concat(tr),
                r: 3
              }, Nr), yr), {}, {
                index: tr,
                cx: rr.x,
                cy: rr.y,
                dataKey: Rr,
                value: rr.value,
                payload: rr.payload,
                points: Sr
              });
              return Lr.renderDotItem(kr, pr)
            })),
            Br = {
              clipPath: rr ? "url(#clipPath-".concat(tr ? "" : "dots-").concat(pr, ")") : null
            };
          return sr.createElement(wr.c, Yr({
            className: "recharts-area-dots"
          }, Br), qr)
        }
      }, {
        key: "renderHorizontalRect",
        value: function(rr) {
          var Lr = this.props,
            tr = Lr.baseLine,
            pr = Lr.points,
            Kr = Lr.strokeWidth,
            Cr = pr[0].x,
            br = pr[pr.length - 1].x,
            kr = rr * Math.abs(Cr - br),
            Sr = Rr()(pr.map((function(rr) {
              return rr.y || 0
            })));
          return (0, gr.w)(tr) && "number" === typeof tr ? Sr = Math.max(tr, Sr) : tr && Array.isArray(tr) && tr.length && (Sr = Math.max(Rr()(tr.map((function(rr) {
            return rr.y || 0
          }))), Sr)), (0, gr.w)(Sr) ? sr.createElement("rect", {
            x: Cr < br ? Cr : Cr - kr,
            y: 0,
            width: kr,
            height: Math.floor(Sr + (Kr ? parseInt("".concat(Kr), 10) : 1))
          }) : null
        }
      }, {
        key: "renderVerticalRect",
        value: function(rr) {
          var Lr = this.props,
            tr = Lr.baseLine,
            pr = Lr.points,
            Kr = Lr.strokeWidth,
            Cr = pr[0].y,
            br = pr[pr.length - 1].y,
            kr = rr * Math.abs(Cr - br),
            Sr = Rr()(pr.map((function(rr) {
              return rr.x || 0
            })));
          return (0, gr.w)(tr) && "number" === typeof tr ? Sr = Math.max(tr, Sr) : tr && Array.isArray(tr) && tr.length && (Sr = Math.max(Rr()(tr.map((function(rr) {
            return rr.x || 0
          }))), Sr)), (0, gr.w)(Sr) ? sr.createElement("rect", {
            x: 0,
            y: Cr < br ? Cr : Cr - kr,
            width: Sr + (Kr ? parseInt("".concat(Kr), 10) : 1),
            height: Math.floor(kr)
          }) : null
        }
      }, {
        key: "renderClipRect",
        value: function(rr) {
          return "vertical" === this.props.layout ? this.renderVerticalRect(rr) : this.renderHorizontalRect(rr)
        }
      }, {
        key: "renderAreaStatically",
        value: function(rr, Lr, tr, pr) {
          var Kr = this.props,
            Cr = Kr.layout,
            br = Kr.type,
            kr = Kr.stroke,
            Sr = Kr.connectNulls,
            Rr = Kr.isRange,
            Nr = (Kr.ref, Er(Kr, fr));
          return sr.createElement(wr.c, {
            clipPath: tr ? "url(#clipPath-".concat(pr, ")") : null
          }, sr.createElement(Zr.b, Yr({}, (0, lr.e)(Nr, !0), {
            points: rr,
            connectNulls: Sr,
            type: br,
            baseLine: Lr,
            layout: Cr,
            stroke: "none",
            className: "recharts-area-area"
          })), "none" !== kr && sr.createElement(Zr.b, Yr({}, (0, lr.e)(this.props, !1), {
            className: "recharts-area-curve",
            layout: Cr,
            type: br,
            connectNulls: Sr,
            fill: "none",
            points: rr
          })), "none" !== kr && Rr && sr.createElement(Zr.b, Yr({}, (0, lr.e)(this.props, !1), {
            className: "recharts-area-curve",
            layout: Cr,
            type: br,
            connectNulls: Sr,
            fill: "none",
            points: Lr
          })))
        }
      }, {
        key: "renderAreaWithAnimation",
        value: function(rr, Lr) {
          var tr = this,
            pr = this.props,
            Kr = pr.points,
            br = pr.baseLine,
            kr = pr.isAnimationActive,
            Sr = pr.animationBegin,
            Rr = pr.animationDuration,
            Nr = pr.animationEasing,
            qr = pr.animationId,
            ar = this.state,
            er = ar.prevPoints,
            Zr = ar.prevBaseLine;
          return sr.createElement(Cr.e, {
            FN: Sr,
            duration: Rr,
            isActive: kr,
            easing: Nr,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "area-".concat(qr),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(pr) {
            var Cr = pr.t;
            if (er) {
              var kr, Sr = er.length / Kr.length,
                Rr = Kr.map((function(rr, Lr) {
                  var tr = Math.floor(Lr * Sr);
                  if (er[tr]) {
                    var pr = er[tr],
                      sr = (0, gr.o)(pr.x, rr.x),
                      Kr = (0, gr.o)(pr.y, rr.y);
                    return ir(ir({}, rr), {}, {
                      x: sr(Cr),
                      y: Kr(Cr)
                    })
                  }
                  return rr
                }));
              return kr = (0, gr.w)(br) && "number" === typeof br ? (0, gr.o)(Zr, br)(Cr) : yr()(br) || Br()(br) ? (0, gr.o)(Zr, 0)(Cr) : br.map((function(rr, Lr) {
                var tr = Math.floor(Lr * Sr);
                if (Zr[tr]) {
                  var pr = Zr[tr],
                    sr = (0, gr.o)(pr.x, rr.x),
                    Kr = (0, gr.o)(pr.y, rr.y);
                  return ir(ir({}, rr), {}, {
                    x: sr(Cr),
                    y: Kr(Cr)
                  })
                }
                return rr
              })), tr.renderAreaStatically(Rr, kr, rr, Lr)
            }
            return sr.createElement(wr.c, null, sr.createElement("defs", null, sr.createElement("clipPath", {
              id: "animationClipPath-".concat(Lr)
            }, tr.renderClipRect(Cr))), sr.createElement(wr.c, {
              clipPath: "url(#animationClipPath-".concat(Lr, ")")
            }, tr.renderAreaStatically(Kr, br, rr, Lr)))
          }))
        }
      }, {
        key: "renderArea",
        value: function(rr, Lr) {
          var tr = this.props,
            pr = tr.points,
            sr = tr.baseLine,
            Kr = tr.isAnimationActive,
            Cr = this.state,
            br = Cr.prevPoints,
            kr = Cr.prevBaseLine,
            Sr = Cr.totalLength;
          return Kr && pr && pr.length && (!br && Sr > 0 || !er()(br, pr) || !er()(kr, sr)) ? this.renderAreaWithAnimation(rr, Lr) : this.renderAreaStatically(pr, sr, rr, Lr)
        }
      }, {
        key: "render",
        value: function() {
          var rr, Lr = this.props,
            tr = Lr.hide,
            pr = Lr.dot,
            Cr = Lr.points,
            br = Lr.className,
            kr = Lr.top,
            Sr = Lr.left,
            Rr = Lr.xAxis,
            Nr = Lr.yAxis,
            qr = Lr.width,
            Br = Lr.height,
            ar = Lr.isAnimationActive,
            er = Lr.id;
          if (tr || !Cr || !Cr.length) return null;
          var Zr = this.state.isAnimationFinished,
            vr = 1 === Cr.length,
            jr = (0, Kr.d)("recharts-area", br),
            gr = Rr && Rr.allowDataOverflow,
            cr = Nr && Nr.allowDataOverflow,
            fr = gr || cr,
            ur = yr()(er) ? this.id : er,
            Hr = null !== (rr = (0, lr.e)(pr, !1)) && void 0 !== rr ? rr : {
              r: 3,
              strokeWidth: 2
            },
            Er = Hr.r,
            Yr = void 0 === Er ? 3 : Er,
            Fr = Hr.strokeWidth,
            ir = void 0 === Fr ? 2 : Fr,
            nr = ((0, lr.s)(pr) ? pr : {}).clipDot,
            Dr = void 0 === nr || nr,
            Tr = 2 * Yr + ir;
          return sr.createElement(wr.c, {
            className: jr
          }, gr || cr ? sr.createElement("defs", null, sr.createElement("clipPath", {
            id: "clipPath-".concat(ur)
          }, sr.createElement("rect", {
            x: gr ? Sr : Sr - qr / 2,
            y: cr ? kr : kr - Br / 2,
            width: gr ? qr : 2 * qr,
            height: cr ? Br : 2 * Br
          })), !Dr && sr.createElement("clipPath", {
            id: "clipPath-dots-".concat(ur)
          }, sr.createElement("rect", {
            x: Sr - Tr / 2,
            y: kr - Tr / 2,
            width: qr + Tr,
            height: Br + Tr
          }))) : null, vr ? null : this.renderArea(fr, ur), (pr || vr) && this.renderDots(fr, Dr, ur), (!ar || Zr) && xr.d.renderCallByParent(this.props, Cr))
        }
      }], br = [{
        key: "getDerivedStateFromProps",
        value: function(rr, Lr) {
          return rr.animationId !== Lr.prevAnimationId ? {
            prevAnimationId: rr.animationId,
            curPoints: rr.points,
            curBaseLine: rr.baseLine,
            prevPoints: Lr.curPoints,
            prevBaseLine: Lr.curBaseLine
          } : rr.points !== Lr.curPoints || rr.baseLine !== Lr.curBaseLine ? {
            curPoints: rr.points,
            curBaseLine: rr.baseLine
          } : null
        }
      }], pr && nr(tr.prototype, pr), br && nr(tr, br), Object.defineProperty(tr, "prototype", {
        writable: !1
      }), tr;
      var tr, pr, br
    }(sr.PureComponent);
    pr = Or, Pr(Or, "displayName", "Area"), Pr(Or, "defaultProps", {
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
      isAnimationActive: !jr.d.isSsr,
      animationBegin: 0,
      animationDuration: 1500,
      animationEasing: "ease"
    }), Pr(Or, "getBaseValue", (function(rr, Lr, tr, pr) {
      var sr = rr.layout,
        Kr = rr.baseValue,
        Cr = Lr.props.baseValue,
        br = null !== Cr && void 0 !== Cr ? Cr : Kr;
      if ((0, gr.w)(br) && "number" === typeof br) return br;
      var kr = "horizontal" === sr ? pr : tr,
        Sr = kr.scale.domain();
      if ("number" === kr.type) {
        var Rr = Math.max(Sr[0], Sr[1]),
          Nr = Math.min(Sr[0], Sr[1]);
        return "dataMin" === br ? Nr : "dataMax" === br || Rr < 0 ? Rr : Math.max(Math.min(Sr[0], Sr[1]), 0)
      }
      return "dataMin" === br ? Sr[0] : "dataMax" === br ? Sr[1] : Sr[0]
    })), Pr(Or, "getComposedData", (function(rr) {
      var Lr, tr = rr.props,
        sr = rr.item,
        Kr = rr.xAxis,
        Cr = rr.yAxis,
        br = rr.xAxisTicks,
        kr = rr.yAxisTicks,
        Sr = rr.bandSize,
        Rr = rr.dataKey,
        Nr = rr.stackedData,
        yr = rr.dataStartIndex,
        qr = rr.displayedData,
        Br = rr.offset,
        ar = tr.layout,
        er = Nr && Nr.length,
        Zr = pr.getBaseValue(tr, sr, Kr, Cr),
        vr = "horizontal" === ar,
        wr = !1,
        xr = qr.map((function(rr, Lr) {
          var tr;
          er ? tr = Nr[yr + Lr] : (tr = (0, cr.ob)(rr, Rr), Array.isArray(tr) ? wr = !0 : tr = [Zr, tr]);
          var pr = null == tr[1] || er && null == (0, cr.ob)(rr, Rr);
          return vr ? {
            x: (0, cr.I)({
              axis: Kr,
              ticks: br,
              bandSize: Sr,
              entry: rr,
              index: Lr
            }),
            y: pr ? null : Cr.scale(tr[1]),
            value: tr,
            payload: rr
          } : {
            x: pr ? null : Kr.scale(tr[1]),
            y: (0, cr.I)({
              axis: Cr,
              ticks: kr,
              bandSize: Sr,
              entry: rr,
              index: Lr
            }),
            value: tr,
            payload: rr
          }
        }));
      return Lr = er || wr ? xr.map((function(rr) {
        var Lr = Array.isArray(rr.value) ? rr.value[0] : null;
        return vr ? {
          x: rr.x,
          y: null != Lr && null != rr.y ? Cr.scale(Lr) : null
        } : {
          x: null != Lr ? Kr.scale(Lr) : null,
          y: rr.y
        }
      })) : vr ? Cr.scale(Zr) : Kr.scale(Zr), ir({
        points: xr,
        baseLine: Lr,
        layout: ar,
        isRange: wr
      }, Br)
    })), Pr(Or, "renderDotItem", (function(rr, Lr) {
      var tr;
      if (sr.isValidElement(rr)) tr = sr.cloneElement(rr, Lr);
      else if (kr()(rr)) tr = rr(Lr);
      else {
        var pr = (0, Kr.d)("recharts-area-dot", "boolean" !== typeof rr ? rr.className : ""),
          Cr = Lr.key,
          br = Er(Lr, ur);
        tr = sr.createElement(vr.e, Yr({}, br, {
          key: Cr,
          className: pr
        }))
      }
      return tr
    }))
  },
  7544: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Mr
    });
    var pr = tr(72),
      sr = tr(6344),
      Kr = tr(7400),
      Cr = tr(7483),
      br = tr.n(Cr),
      kr = tr(6685),
      Sr = tr.n(kr),
      Rr = tr(7244),
      Nr = tr(7489),
      yr = tr(7547),
      qr = tr(7549),
      Br = tr(6420),
      ar = tr(6701),
      er = tr(7259),
      Zr = tr(7422),
      vr = tr(6726),
      wr = tr(7232),
      xr = tr(7555),
      jr = ["x", "y"];

    function gr(rr) {
      return gr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, gr(rr)
    }

    function cr() {
      return cr = Object.assign ? Object.assign.bind() : function(rr) {
        for (var Lr = 1; Lr < arguments.length; Lr++) {
          var tr = arguments[Lr];
          for (var pr in tr) Object.prototype.hasOwnProperty.call(tr, pr) && (rr[pr] = tr[pr])
        }
        return rr
      }, cr.apply(this, arguments)
    }

    function lr(rr, Lr) {
      var tr = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var pr = Object.getOwnPropertySymbols(rr);
        Lr && (pr = pr.filter((function(Lr) {
          return Object.getOwnPropertyDescriptor(rr, Lr).enumerable
        }))), tr.push.apply(tr, pr)
      }
      return tr
    }

    function fr(rr) {
      for (var Lr = 1; Lr < arguments.length; Lr++) {
        var tr = null != arguments[Lr] ? arguments[Lr] : {};
        Lr % 2 ? lr(Object(tr), !0).forEach((function(Lr) {
          ur(rr, Lr, tr[Lr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(tr)) : lr(Object(tr)).forEach((function(Lr) {
          Object.defineProperty(rr, Lr, Object.getOwnPropertyDescriptor(tr, Lr))
        }))
      }
      return rr
    }

    function ur(rr, Lr, tr) {
      return (Lr = function(rr) {
        var Lr = function(rr, Lr) {
          if ("object" != gr(rr) || !rr) return rr;
          var tr = rr[Symbol.toPrimitive];
          if (void 0 !== tr) {
            var pr = tr.call(rr, Lr || "default");
            if ("object" != gr(pr)) return pr;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Lr ? String : Number)(rr)
        }(rr, "string");
        return "symbol" == gr(Lr) ? Lr : Lr + ""
      }(Lr)) in rr ? Object.defineProperty(rr, Lr, {
        value: tr,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Lr] = tr, rr
    }

    function Hr(rr, Lr) {
      if (null == rr) return {};
      var tr, pr, sr = function(rr, Lr) {
        if (null == rr) return {};
        var tr = {};
        for (var pr in rr)
          if (Object.prototype.hasOwnProperty.call(rr, pr)) {
            if (Lr.indexOf(pr) >= 0) continue;
            tr[pr] = rr[pr]
          } return tr
      }(rr, Lr);
      if (Object.getOwnPropertySymbols) {
        var Kr = Object.getOwnPropertySymbols(rr);
        for (pr = 0; pr < Kr.length; pr++) tr = Kr[pr], Lr.indexOf(tr) >= 0 || Object.prototype.propertyIsEnumerable.call(rr, tr) && (sr[tr] = rr[tr])
      }
      return sr
    }

    function Er(rr, Lr) {
      var tr = rr.x,
        pr = rr.y,
        sr = Hr(rr, jr),
        Kr = "".concat(tr),
        Cr = parseInt(Kr, 10),
        br = "".concat(pr),
        kr = parseInt(br, 10),
        Sr = "".concat(Lr.height || sr.height),
        Rr = parseInt(Sr, 10),
        Nr = "".concat(Lr.width || sr.width),
        yr = parseInt(Nr, 10);
      return fr(fr(fr(fr(fr({}, Lr), sr), Cr ? {
        x: Cr
      } : {}), kr ? {
        y: kr
      } : {}), {}, {
        height: Rr,
        width: yr,
        name: Lr.name,
        radius: Lr.radius
      })
    }

    function Yr(rr) {
      return pr.createElement(xr.e, cr({
        shapeType: "rectangle",
        propTransformer: Er,
        activeClassName: "recharts-active-bar"
      }, rr))
    }
    var Fr, ir = ["value", "background"];

    function nr(rr) {
      return nr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, nr(rr)
    }

    function Dr(rr, Lr) {
      if (null == rr) return {};
      var tr, pr, sr = function(rr, Lr) {
        if (null == rr) return {};
        var tr = {};
        for (var pr in rr)
          if (Object.prototype.hasOwnProperty.call(rr, pr)) {
            if (Lr.indexOf(pr) >= 0) continue;
            tr[pr] = rr[pr]
          } return tr
      }(rr, Lr);
      if (Object.getOwnPropertySymbols) {
        var Kr = Object.getOwnPropertySymbols(rr);
        for (pr = 0; pr < Kr.length; pr++) tr = Kr[pr], Lr.indexOf(tr) >= 0 || Object.prototype.propertyIsEnumerable.call(rr, tr) && (sr[tr] = rr[tr])
      }
      return sr
    }

    function Tr() {
      return Tr = Object.assign ? Object.assign.bind() : function(rr) {
        for (var Lr = 1; Lr < arguments.length; Lr++) {
          var tr = arguments[Lr];
          for (var pr in tr) Object.prototype.hasOwnProperty.call(tr, pr) && (rr[pr] = tr[pr])
        }
        return rr
      }, Tr.apply(this, arguments)
    }

    function Jr(rr, Lr) {
      var tr = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var pr = Object.getOwnPropertySymbols(rr);
        Lr && (pr = pr.filter((function(Lr) {
          return Object.getOwnPropertyDescriptor(rr, Lr).enumerable
        }))), tr.push.apply(tr, pr)
      }
      return tr
    }

    function Wr(rr) {
      for (var Lr = 1; Lr < arguments.length; Lr++) {
        var tr = null != arguments[Lr] ? arguments[Lr] : {};
        Lr % 2 ? Jr(Object(tr), !0).forEach((function(Lr) {
          Ir(rr, Lr, tr[Lr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(tr)) : Jr(Object(tr)).forEach((function(Lr) {
          Object.defineProperty(rr, Lr, Object.getOwnPropertyDescriptor(tr, Lr))
        }))
      }
      return rr
    }

    function Pr(rr, Lr) {
      for (var tr = 0; tr < Lr.length; tr++) {
        var pr = Lr[tr];
        pr.enumerable = pr.enumerable || !1, pr.configurable = !0, "value" in pr && (pr.writable = !0), Object.defineProperty(rr, Xr(pr.key), pr)
      }
    }

    function or(rr, Lr, tr) {
      return Lr = Ar(Lr),
        function(rr, Lr) {
          if (Lr && ("object" === nr(Lr) || "function" === typeof Lr)) return Lr;
          if (void 0 !== Lr) throw new TypeError("Derived constructors may only return object or undefined");
          return function(rr) {
            if (void 0 === rr) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return rr
          }(rr)
        }(rr, Or() ? Reflect.construct(Lr, tr || [], Ar(rr).constructor) : Lr.apply(rr, tr))
    }

    function Or() {
      try {
        var rr = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (rr) {}
      return (Or = function() {
        return !!rr
      })()
    }

    function Ar(rr) {
      return Ar = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(rr) {
        return rr.__proto__ || Object.getPrototypeOf(rr)
      }, Ar(rr)
    }

    function dr(rr, Lr) {
      return dr = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(rr, Lr) {
        return rr.__proto__ = Lr, rr
      }, dr(rr, Lr)
    }

    function Ir(rr, Lr, tr) {
      return (Lr = Xr(Lr)) in rr ? Object.defineProperty(rr, Lr, {
        value: tr,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Lr] = tr, rr
    }

    function Xr(rr) {
      var Lr = function(rr, Lr) {
        if ("object" != nr(rr) || !rr) return rr;
        var tr = rr[Symbol.toPrimitive];
        if (void 0 !== tr) {
          var pr = tr.call(rr, Lr || "default");
          if ("object" != nr(pr)) return pr;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Lr ? String : Number)(rr)
      }(rr, "string");
      return "symbol" == nr(Lr) ? Lr : Lr + ""
    }
    var Mr = function(rr) {
      function Lr() {
        var rr;
        ! function(rr, Lr) {
          if (!(rr instanceof Lr)) throw new TypeError("Cannot call a class as a function")
        }(this, Lr);
        for (var tr = arguments.length, pr = new Array(tr), sr = 0; sr < tr; sr++) pr[sr] = arguments[sr];
        return Ir(rr = or(this, Lr, [].concat(pr)), "state", {
          isAnimationFinished: !1
        }), Ir(rr, "id", (0, Br.D)("recharts-bar-")), Ir(rr, "handleAnimationEnd", (function() {
          var Lr = rr.props.onAnimationEnd;
          rr.setState({
            isAnimationFinished: !0
          }), Lr && Lr()
        })), Ir(rr, "handleAnimationStart", (function() {
          var Lr = rr.props.onAnimationStart;
          rr.setState({
            isAnimationFinished: !1
          }), Lr && Lr()
        })), rr
      }
      return function(rr, Lr) {
        if ("function" !== typeof Lr && null !== Lr) throw new TypeError("Super expression must either be null or a function");
        rr.prototype = Object.create(Lr && Lr.prototype, {
          constructor: {
            value: rr,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(rr, "prototype", {
          writable: !1
        }), Lr && dr(rr, Lr)
      }(Lr, rr), tr = Lr, Cr = [{
        key: "renderRectanglesStatically",
        value: function(rr) {
          var Lr = this,
            tr = this.props,
            sr = tr.shape,
            Kr = tr.dataKey,
            Cr = tr.activeIndex,
            br = tr.activeBar,
            kr = (0, ar.e)(this.props, !1);
          return rr && rr.map((function(rr, tr) {
            var Sr = tr === Cr,
              Nr = Sr ? br : sr,
              yr = Wr(Wr(Wr({}, kr), rr), {}, {
                isActive: Sr,
                option: Nr,
                index: tr,
                dataKey: Kr,
                onAnimationStart: Lr.handleAnimationStart,
                onAnimationEnd: Lr.handleAnimationEnd
              });
            return pr.createElement(Rr.c, Tr({
              className: "recharts-bar-rectangle"
            }, (0, vr.l)(Lr.props, rr, tr), {
              key: "rectangle-".concat(null === rr || void 0 === rr ? void 0 : rr.x, "-").concat(null === rr || void 0 === rr ? void 0 : rr.y, "-").concat(null === rr || void 0 === rr ? void 0 : rr.value, "-").concat(tr)
            }), pr.createElement(Yr, yr))
          }))
        }
      }, {
        key: "renderRectanglesWithAnimation",
        value: function() {
          var rr = this,
            Lr = this.props,
            tr = Lr.data,
            sr = Lr.layout,
            Cr = Lr.isAnimationActive,
            br = Lr.animationBegin,
            kr = Lr.animationDuration,
            Sr = Lr.animationEasing,
            Nr = Lr.animationId,
            yr = this.state.prevData;
          return pr.createElement(Kr.e, {
            FN: br,
            duration: kr,
            isActive: Cr,
            easing: Sr,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "bar-".concat(Nr),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(Lr) {
            var Kr = Lr.t,
              Cr = tr.map((function(rr, Lr) {
                var tr = yr && yr[Lr];
                if (tr) {
                  var pr = (0, Br.o)(tr.x, rr.x),
                    Cr = (0, Br.o)(tr.y, rr.y),
                    br = (0, Br.o)(tr.width, rr.width),
                    kr = (0, Br.o)(tr.height, rr.height);
                  return Wr(Wr({}, rr), {}, {
                    x: pr(Kr),
                    y: Cr(Kr),
                    width: br(Kr),
                    height: kr(Kr)
                  })
                }
                if ("horizontal" === sr) {
                  var Sr = (0, Br.o)(0, rr.height)(Kr);
                  return Wr(Wr({}, rr), {}, {
                    y: rr.y + rr.height - Sr,
                    height: Sr
                  })
                }
                var Rr = (0, Br.o)(0, rr.width)(Kr);
                return Wr(Wr({}, rr), {}, {
                  width: Rr
                })
              }));
            return pr.createElement(Rr.c, null, rr.renderRectanglesStatically(Cr))
          }))
        }
      }, {
        key: "renderRectangles",
        value: function() {
          var rr = this.props,
            Lr = rr.data,
            tr = rr.isAnimationActive,
            pr = this.state.prevData;
          return !(tr && Lr && Lr.length) || pr && br()(pr, Lr) ? this.renderRectanglesStatically(Lr) : this.renderRectanglesWithAnimation()
        }
      }, {
        key: "renderBackground",
        value: function() {
          var rr = this,
            Lr = this.props,
            tr = Lr.data,
            sr = Lr.dataKey,
            Kr = Lr.activeIndex,
            Cr = (0, ar.e)(this.props.background, !1);
          return tr.map((function(Lr, tr) {
            Lr.value;
            var br = Lr.background,
              kr = Dr(Lr, ir);
            if (!br) return null;
            var Sr = Wr(Wr(Wr(Wr(Wr({}, kr), {}, {
              fill: "#eee"
            }, br), Cr), (0, vr.l)(rr.props, Lr, tr)), {}, {
              onAnimationStart: rr.handleAnimationStart,
              onAnimationEnd: rr.handleAnimationEnd,
              dataKey: sr,
              index: tr,
              className: "recharts-bar-background-rectangle"
            });
            return pr.createElement(Yr, Tr({
              key: "background-bar-".concat(tr),
              option: rr.props.background,
              isActive: tr === Kr
            }, Sr))
          }))
        }
      }, {
        key: "renderErrorBar",
        value: function(rr, Lr) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var tr = this.props,
            sr = tr.data,
            Kr = tr.xAxis,
            Cr = tr.yAxis,
            br = tr.layout,
            kr = tr.children,
            Sr = (0, ar.g)(kr, Nr.b);
          if (!Sr) return null;
          var yr = "vertical" === br ? sr[0].height / 2 : sr[0].width / 2,
            qr = function(rr, Lr) {
              var tr = Array.isArray(rr.value) ? rr.value[1] : rr.value;
              return {
                x: rr.x,
                y: rr.y,
                value: tr,
                errorVal: (0, Zr.ob)(rr, Lr)
              }
            },
            Br = {
              clipPath: rr ? "url(#clipPath-".concat(Lr, ")") : null
            };
          return pr.createElement(Rr.c, Br, Sr.map((function(rr) {
            return pr.cloneElement(rr, {
              key: "error-bar-".concat(Lr, "-").concat(rr.props.dataKey),
              data: sr,
              xAxis: Kr,
              yAxis: Cr,
              layout: br,
              offset: yr,
              dataPointFormatter: qr
            })
          })))
        }
      }, {
        key: "render",
        value: function() {
          var rr = this.props,
            Lr = rr.hide,
            tr = rr.data,
            Kr = rr.className,
            Cr = rr.xAxis,
            br = rr.yAxis,
            kr = rr.left,
            Nr = rr.top,
            yr = rr.width,
            Br = rr.height,
            ar = rr.isAnimationActive,
            er = rr.background,
            Zr = rr.id;
          if (Lr || !tr || !tr.length) return null;
          var vr = this.state.isAnimationFinished,
            wr = (0, sr.d)("recharts-bar", Kr),
            xr = Cr && Cr.allowDataOverflow,
            jr = br && br.allowDataOverflow,
            gr = xr || jr,
            cr = Sr()(Zr) ? this.id : Zr;
          return pr.createElement(Rr.c, {
            className: wr
          }, xr || jr ? pr.createElement("defs", null, pr.createElement("clipPath", {
            id: "clipPath-".concat(cr)
          }, pr.createElement("rect", {
            x: xr ? kr : kr - yr / 2,
            y: jr ? Nr : Nr - Br / 2,
            width: xr ? yr : 2 * yr,
            height: jr ? Br : 2 * Br
          }))) : null, pr.createElement(Rr.c, {
            className: "recharts-bar-rectangles",
            clipPath: gr ? "url(#clipPath-".concat(cr, ")") : null
          }, er ? this.renderBackground() : null, this.renderRectangles()), this.renderErrorBar(gr, cr), (!ar || vr) && qr.d.renderCallByParent(this.props, tr))
        }
      }], kr = [{
        key: "getDerivedStateFromProps",
        value: function(rr, Lr) {
          return rr.animationId !== Lr.prevAnimationId ? {
            prevAnimationId: rr.animationId,
            curData: rr.data,
            prevData: Lr.curData
          } : rr.data !== Lr.curData ? {
            curData: rr.data
          } : null
        }
      }], Cr && Pr(tr.prototype, Cr), kr && Pr(tr, kr), Object.defineProperty(tr, "prototype", {
        writable: !1
      }), tr;
      var tr, Cr, kr
    }(pr.PureComponent);
    Fr = Mr, Ir(Mr, "displayName", "Bar"), Ir(Mr, "defaultProps", {
      xAxisId: 0,
      yAxisId: 0,
      legendType: "rect",
      minPointSize: 0,
      hide: !1,
      data: [],
      layout: "vertical",
      activeBar: !1,
      isAnimationActive: !er.d.isSsr,
      animationBegin: 0,
      animationDuration: 400,
      animationEasing: "ease"
    }), Ir(Mr, "getComposedData", (function(rr) {
      var Lr = rr.props,
        tr = rr.item,
        pr = rr.barPosition,
        sr = rr.bandSize,
        Kr = rr.xAxis,
        Cr = rr.yAxis,
        br = rr.xAxisTicks,
        kr = rr.yAxisTicks,
        Sr = rr.stackedData,
        Rr = rr.dataStartIndex,
        Nr = rr.displayedData,
        qr = rr.offset,
        er = (0, Zr.s)(pr, tr);
      if (!er) return null;
      var vr = Lr.layout,
        xr = tr.type.defaultProps,
        jr = void 0 !== xr ? Wr(Wr({}, xr), tr.props) : tr.props,
        gr = jr.dataKey,
        cr = jr.children,
        lr = jr.minPointSize,
        fr = "horizontal" === vr ? Cr : Kr,
        ur = Sr ? fr.scale.domain() : null,
        Hr = (0, Zr.C)({
          numericAxis: fr
        }),
        Er = (0, ar.g)(cr, yr.d),
        Yr = Nr.map((function(rr, Lr) {
          var pr, Nr, yr, qr, ar, xr;
          Sr ? pr = (0, Zr.Fb)(Sr[Rr + Lr], ur) : (pr = (0, Zr.ob)(rr, gr), Array.isArray(pr) || (pr = [Hr, pr]));
          var jr = function(rr) {
            var Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return function(tr, pr) {
              if ("number" === typeof rr) return rr;
              var sr = (0, Br.w)(tr) || (0, Br.q)(tr);
              return sr ? rr(tr, pr) : (sr || (0, wr.d)(!1), Lr)
            }
          }(lr, Fr.defaultProps.minPointSize)(pr[1], Lr);
          if ("horizontal" === vr) {
            var cr, fr = [Cr.scale(pr[0]), Cr.scale(pr[1])],
              Yr = fr[0],
              ir = fr[1];
            Nr = (0, Zr.G)({
              axis: Kr,
              ticks: br,
              bandSize: sr,
              offset: er.offset,
              entry: rr,
              index: Lr
            }), yr = null !== (cr = null !== ir && void 0 !== ir ? ir : Yr) && void 0 !== cr ? cr : void 0, qr = er.size;
            var nr = Yr - ir;
            if (ar = Number.isNaN(nr) ? 0 : nr, xr = {
                x: Nr,
                y: Cr.y,
                width: qr,
                height: Cr.height
              }, Math.abs(jr) > 0 && Math.abs(ar) < Math.abs(jr)) {
              var Dr = (0, Br.A)(ar || jr) * (Math.abs(jr) - Math.abs(ar));
              yr -= Dr, ar += Dr
            }
          } else {
            var Tr = [Kr.scale(pr[0]), Kr.scale(pr[1])],
              Jr = Tr[0],
              Pr = Tr[1];
            if (Nr = Jr, yr = (0, Zr.G)({
                axis: Cr,
                ticks: kr,
                bandSize: sr,
                offset: er.offset,
                entry: rr,
                index: Lr
              }), qr = Pr - Jr, ar = er.size, xr = {
                x: Kr.x,
                y: yr,
                width: Kr.width,
                height: ar
              }, Math.abs(jr) > 0 && Math.abs(qr) < Math.abs(jr)) qr += (0, Br.A)(qr || jr) * (Math.abs(jr) - Math.abs(qr))
          }
          return Wr(Wr(Wr({}, rr), {}, {
            x: Nr,
            y: yr,
            width: qr,
            height: ar,
            value: Sr ? pr : pr[1],
            payload: rr,
            background: xr
          }, Er && Er[Lr] && Er[Lr].props), {}, {
            tooltipPayload: [(0, Zr.kb)(tr, rr)],
            tooltipPosition: {
              x: Nr + qr / 2,
              y: yr + ar / 2
            }
          })
        }));
      return Wr({
        data: Yr,
        layout: vr
      }, qr)
    }))
  },
  7645: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => nr
    });
    var pr = tr(72),
      sr = tr(6541),
      Kr = tr.n(sr),
      Cr = tr(6446),
      br = tr.n(Cr),
      kr = tr(6344),
      Sr = tr(6718),
      Rr = tr(7244),
      Nr = tr(7405),
      yr = tr(7506),
      qr = tr(6420),
      Br = tr(6726),
      ar = tr(6701),
      er = tr(7649),
      Zr = ["viewBox"],
      vr = ["viewBox"],
      wr = ["ticks"];

    function xr(rr) {
      return xr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, xr(rr)
    }

    function jr() {
      return jr = Object.assign ? Object.assign.bind() : function(rr) {
        for (var Lr = 1; Lr < arguments.length; Lr++) {
          var tr = arguments[Lr];
          for (var pr in tr) Object.prototype.hasOwnProperty.call(tr, pr) && (rr[pr] = tr[pr])
        }
        return rr
      }, jr.apply(this, arguments)
    }

    function gr(rr, Lr) {
      var tr = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var pr = Object.getOwnPropertySymbols(rr);
        Lr && (pr = pr.filter((function(Lr) {
          return Object.getOwnPropertyDescriptor(rr, Lr).enumerable
        }))), tr.push.apply(tr, pr)
      }
      return tr
    }

    function cr(rr) {
      for (var Lr = 1; Lr < arguments.length; Lr++) {
        var tr = null != arguments[Lr] ? arguments[Lr] : {};
        Lr % 2 ? gr(Object(tr), !0).forEach((function(Lr) {
          Fr(rr, Lr, tr[Lr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(tr)) : gr(Object(tr)).forEach((function(Lr) {
          Object.defineProperty(rr, Lr, Object.getOwnPropertyDescriptor(tr, Lr))
        }))
      }
      return rr
    }

    function lr(rr, Lr) {
      if (null == rr) return {};
      var tr, pr, sr = function(rr, Lr) {
        if (null == rr) return {};
        var tr = {};
        for (var pr in rr)
          if (Object.prototype.hasOwnProperty.call(rr, pr)) {
            if (Lr.indexOf(pr) >= 0) continue;
            tr[pr] = rr[pr]
          } return tr
      }(rr, Lr);
      if (Object.getOwnPropertySymbols) {
        var Kr = Object.getOwnPropertySymbols(rr);
        for (pr = 0; pr < Kr.length; pr++) tr = Kr[pr], Lr.indexOf(tr) >= 0 || Object.prototype.propertyIsEnumerable.call(rr, tr) && (sr[tr] = rr[tr])
      }
      return sr
    }

    function fr(rr, Lr) {
      for (var tr = 0; tr < Lr.length; tr++) {
        var pr = Lr[tr];
        pr.enumerable = pr.enumerable || !1, pr.configurable = !0, "value" in pr && (pr.writable = !0), Object.defineProperty(rr, ir(pr.key), pr)
      }
    }

    function ur(rr, Lr, tr) {
      return Lr = Er(Lr),
        function(rr, Lr) {
          if (Lr && ("object" === xr(Lr) || "function" === typeof Lr)) return Lr;
          if (void 0 !== Lr) throw new TypeError("Derived constructors may only return object or undefined");
          return function(rr) {
            if (void 0 === rr) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return rr
          }(rr)
        }(rr, Hr() ? Reflect.construct(Lr, tr || [], Er(rr).constructor) : Lr.apply(rr, tr))
    }

    function Hr() {
      try {
        var rr = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (rr) {}
      return (Hr = function() {
        return !!rr
      })()
    }

    function Er(rr) {
      return Er = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(rr) {
        return rr.__proto__ || Object.getPrototypeOf(rr)
      }, Er(rr)
    }

    function Yr(rr, Lr) {
      return Yr = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(rr, Lr) {
        return rr.__proto__ = Lr, rr
      }, Yr(rr, Lr)
    }

    function Fr(rr, Lr, tr) {
      return (Lr = ir(Lr)) in rr ? Object.defineProperty(rr, Lr, {
        value: tr,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Lr] = tr, rr
    }

    function ir(rr) {
      var Lr = function(rr, Lr) {
        if ("object" != xr(rr) || !rr) return rr;
        var tr = rr[Symbol.toPrimitive];
        if (void 0 !== tr) {
          var pr = tr.call(rr, Lr || "default");
          if ("object" != xr(pr)) return pr;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Lr ? String : Number)(rr)
      }(rr, "string");
      return "symbol" == xr(Lr) ? Lr : Lr + ""
    }
    var nr = function(rr) {
      function Lr(rr) {
        var tr;
        return function(rr, Lr) {
          if (!(rr instanceof Lr)) throw new TypeError("Cannot call a class as a function")
        }(this, Lr), (tr = ur(this, Lr, [rr])).state = {
          fontSize: "",
          letterSpacing: ""
        }, tr
      }
      return function(rr, Lr) {
        if ("function" !== typeof Lr && null !== Lr) throw new TypeError("Super expression must either be null or a function");
        rr.prototype = Object.create(Lr && Lr.prototype, {
          constructor: {
            value: rr,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(rr, "prototype", {
          writable: !1
        }), Lr && Yr(rr, Lr)
      }(Lr, rr), tr = Lr, Cr = [{
        key: "renderTickItem",
        value: function(rr, Lr, tr) {
          var sr = (0, kr.d)(Lr.className, "recharts-cartesian-axis-tick-value");
          return pr.isValidElement(rr) ? pr.cloneElement(rr, cr(cr({}, Lr), {}, {
            className: sr
          })) : Kr()(rr) ? rr(cr(cr({}, Lr), {}, {
            className: sr
          })) : pr.createElement(Nr.e, jr({}, Lr, {
            className: "recharts-cartesian-axis-tick-value"
          }), tr)
        }
      }], (sr = [{
        key: "shouldComponentUpdate",
        value: function(rr, Lr) {
          var tr = rr.viewBox,
            pr = lr(rr, Zr),
            sr = this.props,
            Kr = sr.viewBox,
            Cr = lr(sr, vr);
          return !(0, Sr.c)(tr, Kr) || !(0, Sr.c)(pr, Cr) || !(0, Sr.c)(Lr, this.state)
        }
      }, {
        key: "componentDidMount",
        value: function() {
          var rr = this.layerReference;
          if (rr) {
            var Lr = rr.getElementsByClassName("recharts-cartesian-axis-tick-value")[0];
            Lr && this.setState({
              fontSize: window.getComputedStyle(Lr).fontSize,
              letterSpacing: window.getComputedStyle(Lr).letterSpacing
            })
          }
        }
      }, {
        key: "getTickLineCoord",
        value: function(rr) {
          var Lr, tr, pr, sr, Kr, Cr, br = this.props,
            kr = br.x,
            Sr = br.y,
            Rr = br.width,
            Nr = br.height,
            yr = br.orientation,
            Br = br.tickSize,
            ar = br.mirror,
            er = br.tickMargin,
            Zr = ar ? -1 : 1,
            vr = rr.tickSize || Br,
            wr = (0, qr.w)(rr.tickCoord) ? rr.tickCoord : rr.coordinate;
          switch (yr) {
            case "top":
              Lr = tr = rr.coordinate, Cr = (pr = (sr = Sr + +!ar * Nr) - Zr * vr) - Zr * er, Kr = wr;
              break;
            case "left":
              pr = sr = rr.coordinate, Kr = (Lr = (tr = kr + +!ar * Rr) - Zr * vr) - Zr * er, Cr = wr;
              break;
            case "right":
              pr = sr = rr.coordinate, Kr = (Lr = (tr = kr + +ar * Rr) + Zr * vr) + Zr * er, Cr = wr;
              break;
            default:
              Lr = tr = rr.coordinate, Cr = (pr = (sr = Sr + +ar * Nr) + Zr * vr) + Zr * er, Kr = wr
          }
          return {
            line: {
              x1: Lr,
              y1: pr,
              x2: tr,
              y2: sr
            },
            ON: {
              x: Kr,
              y: Cr
            }
          }
        }
      }, {
        key: "getTickTextAnchor",
        value: function() {
          var rr, Lr = this.props,
            tr = Lr.orientation,
            pr = Lr.mirror;
          switch (tr) {
            case "left":
              rr = pr ? "start" : "end";
              break;
            case "right":
              rr = pr ? "end" : "start";
              break;
            default:
              rr = "middle"
          }
          return rr
        }
      }, {
        key: "getTickVerticalAnchor",
        value: function() {
          var rr = this.props,
            Lr = rr.orientation,
            tr = rr.mirror,
            pr = "end";
          switch (Lr) {
            case "left":
            case "right":
              pr = "middle";
              break;
            case "top":
              pr = tr ? "start" : "end";
              break;
            default:
              pr = tr ? "end" : "start"
          }
          return pr
        }
      }, {
        key: "renderAxisLine",
        value: function() {
          var rr = this.props,
            Lr = rr.x,
            tr = rr.y,
            sr = rr.width,
            Kr = rr.height,
            Cr = rr.orientation,
            Sr = rr.mirror,
            Rr = rr.axisLine,
            Nr = cr(cr(cr({}, (0, ar.e)(this.props, !1)), (0, ar.e)(Rr, !1)), {}, {
              fill: "none"
            });
          if ("top" === Cr || "bottom" === Cr) {
            var yr = +("top" === Cr && !Sr || "bottom" === Cr && Sr);
            Nr = cr(cr({}, Nr), {}, {
              x1: Lr,
              y1: tr + yr * Kr,
              x2: Lr + sr,
              y2: tr + yr * Kr
            })
          } else {
            var qr = +("left" === Cr && !Sr || "right" === Cr && Sr);
            Nr = cr(cr({}, Nr), {}, {
              x1: Lr + qr * sr,
              y1: tr,
              x2: Lr + qr * sr,
              y2: tr + Kr
            })
          }
          return pr.createElement("line", jr({}, Nr, {
            className: (0, kr.d)("recharts-cartesian-axis-line", br()(Rr, "className"))
          }))
        }
      }, {
        key: "renderTicks",
        value: function(rr, tr, sr) {
          var Cr = this,
            Sr = this.props,
            Nr = Sr.tickLine,
            yr = Sr.stroke,
            qr = Sr.ON,
            Zr = Sr.tickFormatter,
            vr = Sr.unit,
            wr = (0, er.d)(cr(cr({}, this.props), {}, {
              ticks: rr
            }), tr, sr),
            xr = this.getTickTextAnchor(),
            gr = this.getTickVerticalAnchor(),
            lr = (0, ar.e)(this.props, !1),
            fr = (0, ar.e)(qr, !1),
            ur = cr(cr({}, lr), {}, {
              fill: "none"
            }, (0, ar.e)(Nr, !1)),
            Hr = wr.map((function(rr, tr) {
              var sr = Cr.getTickLineCoord(rr),
                Sr = sr.line,
                ar = sr.ON,
                er = cr(cr(cr(cr({
                  textAnchor: xr,
                  verticalAnchor: gr
                }, lr), {}, {
                  stroke: "none",
                  fill: yr
                }, fr), ar), {}, {
                  index: tr,
                  payload: rr,
                  visibleTicksCount: wr.length,
                  tickFormatter: Zr
                });
              return pr.createElement(Rr.c, jr({
                className: "recharts-cartesian-axis-tick",
                key: "tick-".concat(rr.value, "-").concat(rr.coordinate, "-").concat(rr.tickCoord)
              }, (0, Br.l)(Cr.props, rr, tr)), Nr && pr.createElement("line", jr({}, ur, Sr, {
                className: (0, kr.d)("recharts-cartesian-axis-tick-line", br()(Nr, "className"))
              })), qr && Lr.renderTickItem(qr, er, "".concat(Kr()(Zr) ? Zr(rr.value, tr) : rr.value).concat(vr || "")))
            }));
          return pr.createElement("g", {
            className: "recharts-cartesian-axis-ticks"
          }, Hr)
        }
      }, {
        key: "render",
        value: function() {
          var rr = this,
            Lr = this.props,
            tr = Lr.axisLine,
            sr = Lr.width,
            Cr = Lr.height,
            br = Lr.ticksGenerator,
            Sr = Lr.className;
          if (Lr.hide) return null;
          var Nr = this.props,
            qr = Nr.ticks,
            Br = lr(Nr, wr),
            ar = qr;
          return Kr()(br) && (ar = qr && qr.length > 0 ? br(this.props) : br(Br)), sr <= 0 || Cr <= 0 || !ar || !ar.length ? null : pr.createElement(Rr.c, {
            className: (0, kr.d)("recharts-cartesian-axis", Sr),
            ref: function(Lr) {
              rr.layerReference = Lr
            }
          }, tr && this.renderAxisLine(), this.renderTicks(ar, this.state.fontSize, this.state.letterSpacing), yr.d.renderCallByParent(this.props))
        }
      }]) && fr(tr.prototype, sr), Cr && fr(tr, Cr), Object.defineProperty(tr, "prototype", {
        writable: !1
      }), tr;
      var tr, sr, Cr
    }(pr.Component);
    Fr(nr, "displayName", "CartesianAxis"), Fr(nr, "defaultProps", {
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
      ON: !0,
      mirror: !1,
      minTickGap: 5,
      tickSize: 6,
      tickMargin: 2,
      interval: "preserveEnd"
    })
  },
  7661: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Fr
    });
    var pr = tr(72),
      sr = tr(6541),
      Kr = tr.n(sr),
      Cr = tr(6694),
      br = tr(6420),
      kr = tr(6701),
      Sr = tr(7422),
      Rr = tr(7649),
      Nr = tr(7645),
      yr = tr(7598),
      qr = ["x1", "y1", "x2", "y2", "key"],
      Br = ["offset"];

    function ar(rr) {
      return ar = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, ar(rr)
    }

    function er(rr, Lr) {
      var tr = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var pr = Object.getOwnPropertySymbols(rr);
        Lr && (pr = pr.filter((function(Lr) {
          return Object.getOwnPropertyDescriptor(rr, Lr).enumerable
        }))), tr.push.apply(tr, pr)
      }
      return tr
    }

    function Zr(rr) {
      for (var Lr = 1; Lr < arguments.length; Lr++) {
        var tr = null != arguments[Lr] ? arguments[Lr] : {};
        Lr % 2 ? er(Object(tr), !0).forEach((function(Lr) {
          vr(rr, Lr, tr[Lr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(tr)) : er(Object(tr)).forEach((function(Lr) {
          Object.defineProperty(rr, Lr, Object.getOwnPropertyDescriptor(tr, Lr))
        }))
      }
      return rr
    }

    function vr(rr, Lr, tr) {
      return (Lr = function(rr) {
        var Lr = function(rr, Lr) {
          if ("object" != ar(rr) || !rr) return rr;
          var tr = rr[Symbol.toPrimitive];
          if (void 0 !== tr) {
            var pr = tr.call(rr, Lr || "default");
            if ("object" != ar(pr)) return pr;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Lr ? String : Number)(rr)
        }(rr, "string");
        return "symbol" == ar(Lr) ? Lr : Lr + ""
      }(Lr)) in rr ? Object.defineProperty(rr, Lr, {
        value: tr,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Lr] = tr, rr
    }

    function wr() {
      return wr = Object.assign ? Object.assign.bind() : function(rr) {
        for (var Lr = 1; Lr < arguments.length; Lr++) {
          var tr = arguments[Lr];
          for (var pr in tr) Object.prototype.hasOwnProperty.call(tr, pr) && (rr[pr] = tr[pr])
        }
        return rr
      }, wr.apply(this, arguments)
    }

    function xr(rr, Lr) {
      if (null == rr) return {};
      var tr, pr, sr = function(rr, Lr) {
        if (null == rr) return {};
        var tr = {};
        for (var pr in rr)
          if (Object.prototype.hasOwnProperty.call(rr, pr)) {
            if (Lr.indexOf(pr) >= 0) continue;
            tr[pr] = rr[pr]
          } return tr
      }(rr, Lr);
      if (Object.getOwnPropertySymbols) {
        var Kr = Object.getOwnPropertySymbols(rr);
        for (pr = 0; pr < Kr.length; pr++) tr = Kr[pr], Lr.indexOf(tr) >= 0 || Object.prototype.propertyIsEnumerable.call(rr, tr) && (sr[tr] = rr[tr])
      }
      return sr
    }
    var jr = function(rr) {
      var Lr = rr.fill;
      if (!Lr || "none" === Lr) return null;
      var tr = rr.fillOpacity,
        sr = rr.x,
        Kr = rr.y,
        Cr = rr.width,
        br = rr.height,
        kr = rr.ry;
      return pr.createElement("rect", {
        x: sr,
        y: Kr,
        ry: kr,
        width: Cr,
        height: br,
        stroke: "none",
        fill: Lr,
        fillOpacity: tr,
        className: "recharts-cartesian-grid-bg"
      })
    };

    function gr(rr, Lr) {
      var tr;
      if (pr.isValidElement(rr)) tr = pr.cloneElement(rr, Lr);
      else if (Kr()(rr)) tr = rr(Lr);
      else {
        var sr = Lr.x1,
          Cr = Lr.y1,
          br = Lr.x2,
          Sr = Lr.y2,
          Rr = Lr.key,
          Nr = xr(Lr, qr),
          yr = (0, kr.e)(Nr, !1),
          ar = (yr.offset, xr(yr, Br));
        tr = pr.createElement("line", wr({}, ar, {
          x1: sr,
          y1: Cr,
          x2: br,
          y2: Sr,
          fill: "none",
          key: Rr
        }))
      }
      return tr
    }

    function cr(rr) {
      var Lr = rr.x,
        tr = rr.width,
        sr = rr.horizontal,
        Kr = void 0 === sr || sr,
        Cr = rr.horizontalPoints;
      if (!Kr || !Cr || !Cr.length) return null;
      var br = Cr.map((function(pr, sr) {
        var Cr = Zr(Zr({}, rr), {}, {
          x1: Lr,
          y1: pr,
          x2: Lr + tr,
          y2: pr,
          key: "line-".concat(sr),
          index: sr
        });
        return gr(Kr, Cr)
      }));
      return pr.createElement("g", {
        className: "recharts-cartesian-grid-horizontal"
      }, br)
    }

    function lr(rr) {
      var Lr = rr.y,
        tr = rr.height,
        sr = rr.vertical,
        Kr = void 0 === sr || sr,
        Cr = rr.verticalPoints;
      if (!Kr || !Cr || !Cr.length) return null;
      var br = Cr.map((function(pr, sr) {
        var Cr = Zr(Zr({}, rr), {}, {
          x1: pr,
          y1: Lr,
          x2: pr,
          y2: Lr + tr,
          key: "line-".concat(sr),
          index: sr
        });
        return gr(Kr, Cr)
      }));
      return pr.createElement("g", {
        className: "recharts-cartesian-grid-vertical"
      }, br)
    }

    function fr(rr) {
      var Lr = rr.horizontalFill,
        tr = rr.fillOpacity,
        sr = rr.x,
        Kr = rr.y,
        Cr = rr.width,
        br = rr.height,
        kr = rr.horizontalPoints,
        Sr = rr.horizontal;
      if (!(void 0 === Sr || Sr) || !Lr || !Lr.length) return null;
      var Rr = kr.map((function(rr) {
        return Math.round(rr + Kr - Kr)
      })).sort((function(rr, Lr) {
        return rr - Lr
      }));
      Kr !== Rr[0] && Rr.unshift(0);
      var Nr = Rr.map((function(rr, kr) {
        var Sr = !Rr[kr + 1] ? Kr + br - rr : Rr[kr + 1] - rr;
        if (Sr <= 0) return null;
        var Nr = kr % Lr.length;
        return pr.createElement("rect", {
          key: "react-".concat(kr),
          y: rr,
          x: sr,
          height: Sr,
          width: Cr,
          stroke: "none",
          fill: Lr[Nr],
          fillOpacity: tr,
          className: "recharts-cartesian-grid-bg"
        })
      }));
      return pr.createElement("g", {
        className: "recharts-cartesian-gridstripes-horizontal"
      }, Nr)
    }

    function ur(rr) {
      var Lr = rr.vertical,
        tr = void 0 === Lr || Lr,
        sr = rr.verticalFill,
        Kr = rr.fillOpacity,
        Cr = rr.x,
        br = rr.y,
        kr = rr.width,
        Sr = rr.height,
        Rr = rr.verticalPoints;
      if (!tr || !sr || !sr.length) return null;
      var Nr = Rr.map((function(rr) {
        return Math.round(rr + Cr - Cr)
      })).sort((function(rr, Lr) {
        return rr - Lr
      }));
      Cr !== Nr[0] && Nr.unshift(0);
      var yr = Nr.map((function(rr, Lr) {
        var tr = !Nr[Lr + 1] ? Cr + kr - rr : Nr[Lr + 1] - rr;
        if (tr <= 0) return null;
        var Rr = Lr % sr.length;
        return pr.createElement("rect", {
          key: "react-".concat(Lr),
          x: rr,
          y: br,
          width: tr,
          height: Sr,
          stroke: "none",
          fill: sr[Rr],
          fillOpacity: Kr,
          className: "recharts-cartesian-grid-bg"
        })
      }));
      return pr.createElement("g", {
        className: "recharts-cartesian-gridstripes-vertical"
      }, yr)
    }
    var Hr = function(rr, Lr) {
        var tr = rr.xAxis,
          pr = rr.width,
          sr = rr.height,
          Kr = rr.offset;
        return (0, Sr.K)((0, Rr.d)(Zr(Zr(Zr({}, Nr.e.defaultProps), tr), {}, {
          ticks: (0, Sr.db)(tr, !0),
          viewBox: {
            x: 0,
            y: 0,
            width: pr,
            height: sr
          }
        })), Kr.left, Kr.left + Kr.width, Lr)
      },
      Er = function(rr, Lr) {
        var tr = rr.yAxis,
          pr = rr.width,
          sr = rr.height,
          Kr = rr.offset;
        return (0, Sr.K)((0, Rr.d)(Zr(Zr(Zr({}, Nr.e.defaultProps), tr), {}, {
          ticks: (0, Sr.db)(tr, !0),
          viewBox: {
            x: 0,
            y: 0,
            width: pr,
            height: sr
          }
        })), Kr.top, Kr.top + Kr.height, Lr)
      },
      Yr = {
        horizontal: !0,
        vertical: !0,
        horizontalPoints: [],
        verticalPoints: [],
        stroke: "#ccc",
        fill: "none",
        verticalFill: [],
        horizontalFill: []
      };

    function Fr(rr) {
      var Lr, tr, sr, kr, Sr, Rr, Nr = (0, yr.l)(),
        qr = (0, yr.h)(),
        Br = (0, yr.o)(),
        er = Zr(Zr({}, rr), {}, {
          stroke: null !== (Lr = rr.stroke) && void 0 !== Lr ? Lr : Yr.stroke,
          fill: null !== (tr = rr.fill) && void 0 !== tr ? tr : Yr.fill,
          horizontal: null !== (sr = rr.horizontal) && void 0 !== sr ? sr : Yr.horizontal,
          horizontalFill: null !== (kr = rr.horizontalFill) && void 0 !== kr ? kr : Yr.horizontalFill,
          vertical: null !== (Sr = rr.vertical) && void 0 !== Sr ? Sr : Yr.vertical,
          verticalFill: null !== (Rr = rr.verticalFill) && void 0 !== Rr ? Rr : Yr.verticalFill,
          x: (0, br.w)(rr.x) ? rr.x : Br.left,
          y: (0, br.w)(rr.y) ? rr.y : Br.top,
          width: (0, br.w)(rr.width) ? rr.width : Br.width,
          height: (0, br.w)(rr.height) ? rr.height : Br.height
        }),
        vr = er.x,
        xr = er.y,
        gr = er.width,
        Fr = er.height,
        ir = er.syncWithTicks,
        nr = er.horizontalValues,
        Dr = er.verticalValues,
        Tr = (0, yr.d)(),
        Jr = (0, yr.x)();
      if (!(0, br.w)(gr) || gr <= 0 || !(0, br.w)(Fr) || Fr <= 0 || !(0, br.w)(vr) || vr !== +vr || !(0, br.w)(xr) || xr !== +xr) return null;
      var Wr = er.verticalCoordinatesGenerator || Hr,
        Pr = er.horizontalCoordinatesGenerator || Er,
        or = er.horizontalPoints,
        Or = er.verticalPoints;
      if ((!or || !or.length) && Kr()(Pr)) {
        var Ar = nr && nr.length,
          dr = Pr({
            yAxis: Jr ? Zr(Zr({}, Jr), {}, {
              ticks: Ar ? nr : Jr.ticks
            }) : void 0,
            width: Nr,
            height: qr,
            offset: Br
          }, !!Ar || ir);
        (0, Cr.e)(Array.isArray(dr), "horizontalCoordinatesGenerator should return Array but instead it returned [".concat(ar(dr), "]")), Array.isArray(dr) && (or = dr)
      }
      if ((!Or || !Or.length) && Kr()(Wr)) {
        var Ir = Dr && Dr.length,
          Xr = Wr({
            xAxis: Tr ? Zr(Zr({}, Tr), {}, {
              ticks: Ir ? Dr : Tr.ticks
            }) : void 0,
            width: Nr,
            height: qr,
            offset: Br
          }, !!Ir || ir);
        (0, Cr.e)(Array.isArray(Xr), "verticalCoordinatesGenerator should return Array but instead it returned [".concat(ar(Xr), "]")), Array.isArray(Xr) && (Or = Xr)
      }
      return pr.createElement("g", {
        className: "recharts-cartesian-grid"
      }, pr.createElement(jr, {
        fill: er.fill,
        fillOpacity: er.fillOpacity,
        x: er.x,
        y: er.y,
        width: er.width,
        height: er.height,
        ry: er.ry
      }), pr.createElement(cr, wr({}, er, {
        offset: Br,
        horizontalPoints: or,
        xAxis: Tr,
        yAxis: Jr
      })), pr.createElement(lr, wr({}, er, {
        offset: Br,
        verticalPoints: Or,
        xAxis: Tr,
        yAxis: Jr
      })), pr.createElement(fr, wr({}, er, {
        horizontalPoints: or
      })), pr.createElement(ur, wr({}, er, {
        verticalPoints: Or
      })))
    }
    Fr.displayName = "CartesianGrid"
  },
  7489: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => xr
    });
    var pr = tr(72),
      sr = tr(7232),
      Kr = tr(7244),
      Cr = tr(6701),
      br = ["offset", "layout", "width", "dataKey", "data", "dataPointFormatter", "xAxis", "yAxis"];

    function kr(rr) {
      return kr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, kr(rr)
    }

    function Sr() {
      return Sr = Object.assign ? Object.assign.bind() : function(rr) {
        for (var Lr = 1; Lr < arguments.length; Lr++) {
          var tr = arguments[Lr];
          for (var pr in tr) Object.prototype.hasOwnProperty.call(tr, pr) && (rr[pr] = tr[pr])
        }
        return rr
      }, Sr.apply(this, arguments)
    }

    function Rr(rr, Lr) {
      return function(rr) {
        if (Array.isArray(rr)) return rr
      }(rr) || function(rr, Lr) {
        var tr = null == rr ? null : "undefined" != typeof Symbol && rr[Symbol.iterator] || rr["@@iterator"];
        if (null != tr) {
          var pr, sr, Kr, Cr, br = [],
            kr = !0,
            Sr = !1;
          try {
            if (Kr = (tr = tr.call(rr)).next, 0 === Lr) {
              if (Object(tr) !== tr) return;
              kr = !1
            } else
              for (; !(kr = (pr = Kr.call(tr)).done) && (br.push(pr.value), br.length !== Lr); kr = !0);
          } catch (rr) {
            Sr = !0, sr = rr
          } finally {
            try {
              if (!kr && null != tr.return && (Cr = tr.return(), Object(Cr) !== Cr)) return
            } finally {
              if (Sr) throw sr
            }
          }
          return br
        }
      }(rr, Lr) || function(rr, Lr) {
        if (!rr) return;
        if ("string" === typeof rr) return Nr(rr, Lr);
        var tr = Object.prototype.toString.call(rr).slice(8, -1);
        "Object" === tr && rr.constructor && (tr = rr.constructor.name);
        if ("Map" === tr || "Set" === tr) return Array.from(rr);
        if ("Arguments" === tr || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(tr)) return Nr(rr, Lr)
      }(rr, Lr) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Nr(rr, Lr) {
      (null == Lr || Lr > rr.length) && (Lr = rr.length);
      for (var tr = 0, pr = new Array(Lr); tr < Lr; tr++) pr[tr] = rr[tr];
      return pr
    }

    function yr(rr, Lr) {
      if (null == rr) return {};
      var tr, pr, sr = function(rr, Lr) {
        if (null == rr) return {};
        var tr = {};
        for (var pr in rr)
          if (Object.prototype.hasOwnProperty.call(rr, pr)) {
            if (Lr.indexOf(pr) >= 0) continue;
            tr[pr] = rr[pr]
          } return tr
      }(rr, Lr);
      if (Object.getOwnPropertySymbols) {
        var Kr = Object.getOwnPropertySymbols(rr);
        for (pr = 0; pr < Kr.length; pr++) tr = Kr[pr], Lr.indexOf(tr) >= 0 || Object.prototype.propertyIsEnumerable.call(rr, tr) && (sr[tr] = rr[tr])
      }
      return sr
    }

    function qr(rr, Lr) {
      for (var tr = 0; tr < Lr.length; tr++) {
        var pr = Lr[tr];
        pr.enumerable = pr.enumerable || !1, pr.configurable = !0, "value" in pr && (pr.writable = !0), Object.defineProperty(rr, wr(pr.key), pr)
      }
    }

    function Br(rr, Lr, tr) {
      return Lr = er(Lr),
        function(rr, Lr) {
          if (Lr && ("object" === kr(Lr) || "function" === typeof Lr)) return Lr;
          if (void 0 !== Lr) throw new TypeError("Derived constructors may only return object or undefined");
          return function(rr) {
            if (void 0 === rr) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return rr
          }(rr)
        }(rr, ar() ? Reflect.construct(Lr, tr || [], er(rr).constructor) : Lr.apply(rr, tr))
    }

    function ar() {
      try {
        var rr = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (rr) {}
      return (ar = function() {
        return !!rr
      })()
    }

    function er(rr) {
      return er = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(rr) {
        return rr.__proto__ || Object.getPrototypeOf(rr)
      }, er(rr)
    }

    function Zr(rr, Lr) {
      return Zr = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(rr, Lr) {
        return rr.__proto__ = Lr, rr
      }, Zr(rr, Lr)
    }

    function vr(rr, Lr, tr) {
      return (Lr = wr(Lr)) in rr ? Object.defineProperty(rr, Lr, {
        value: tr,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Lr] = tr, rr
    }

    function wr(rr) {
      var Lr = function(rr, Lr) {
        if ("object" != kr(rr) || !rr) return rr;
        var tr = rr[Symbol.toPrimitive];
        if (void 0 !== tr) {
          var pr = tr.call(rr, Lr || "default");
          if ("object" != kr(pr)) return pr;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Lr ? String : Number)(rr)
      }(rr, "string");
      return "symbol" == kr(Lr) ? Lr : Lr + ""
    }
    var xr = function(rr) {
      function Lr() {
        return function(rr, Lr) {
          if (!(rr instanceof Lr)) throw new TypeError("Cannot call a class as a function")
        }(this, Lr), Br(this, Lr, arguments)
      }
      return function(rr, Lr) {
        if ("function" !== typeof Lr && null !== Lr) throw new TypeError("Super expression must either be null or a function");
        rr.prototype = Object.create(Lr && Lr.prototype, {
          constructor: {
            value: rr,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(rr, "prototype", {
          writable: !1
        }), Lr && Zr(rr, Lr)
      }(Lr, rr), tr = Lr, (kr = [{
        key: "render",
        value: function() {
          var rr = this.props,
            Lr = rr.offset,
            tr = rr.layout,
            kr = rr.width,
            Nr = rr.dataKey,
            qr = rr.data,
            Br = rr.dataPointFormatter,
            ar = rr.xAxis,
            er = rr.yAxis,
            Zr = yr(rr, br),
            vr = (0, Cr.e)(Zr, !1);
          "x" === this.props.direction && "number" !== ar.type && (0, sr.d)(!1);
          var wr = qr.map((function(rr) {
            var sr = Br(rr, Nr),
              Cr = sr.x,
              br = sr.y,
              yr = sr.value,
              qr = sr.errorVal;
            if (!qr) return null;
            var Zr, wr, xr = [];
            if (Array.isArray(qr)) {
              var jr = Rr(qr, 2);
              Zr = jr[0], wr = jr[1]
            } else Zr = wr = qr;
            if ("vertical" === tr) {
              var gr = ar.scale,
                cr = br + Lr,
                lr = cr + kr,
                fr = cr - kr,
                ur = gr(yr - Zr),
                Hr = gr(yr + wr);
              xr.push({
                x1: Hr,
                y1: lr,
                x2: Hr,
                y2: fr
              }), xr.push({
                x1: ur,
                y1: cr,
                x2: Hr,
                y2: cr
              }), xr.push({
                x1: ur,
                y1: lr,
                x2: ur,
                y2: fr
              })
            } else if ("horizontal" === tr) {
              var Er = er.scale,
                Yr = Cr + Lr,
                Fr = Yr - kr,
                ir = Yr + kr,
                nr = Er(yr - Zr),
                Dr = Er(yr + wr);
              xr.push({
                x1: Fr,
                y1: Dr,
                x2: ir,
                y2: Dr
              }), xr.push({
                x1: Yr,
                y1: nr,
                x2: Yr,
                y2: Dr
              }), xr.push({
                x1: Fr,
                y1: nr,
                x2: ir,
                y2: nr
              })
            }
            return pr.createElement(Kr.c, Sr({
              className: "recharts-errorBar",
              key: "bar-".concat(xr.map((function(rr) {
                return "".concat(rr.x1, "-").concat(rr.x2, "-").concat(rr.y1, "-").concat(rr.y2)
              })))
            }, vr), xr.map((function(rr) {
              return pr.createElement("line", Sr({}, rr, {
                key: "line-".concat(rr.x1, "-").concat(rr.x2, "-").concat(rr.y1, "-").concat(rr.y2)
              }))
            })))
          }));
          return pr.createElement(Kr.c, {
            className: "recharts-errorBars"
          }, wr)
        }
      }]) && qr(tr.prototype, kr), Nr && qr(tr, Nr), Object.defineProperty(tr, "prototype", {
        writable: !1
      }), tr;
      var tr, kr, Nr
    }(pr.Component);
    vr(xr, "defaultProps", {
      stroke: "black",
      strokeWidth: 1.5,
      width: 5,
      offset: 0,
      layout: "horizontal"
    }), vr(xr, "displayName", "ErrorBar")
  },
  7627: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Pr
    });
    var pr = tr(72),
      sr = tr(7400),
      Kr = tr(6541),
      Cr = tr.n(Kr),
      br = tr(6685),
      kr = tr.n(br),
      Sr = tr(7483),
      Rr = tr.n(Sr),
      Nr = tr(6344),
      yr = tr(7618),
      qr = tr(7384),
      Br = tr(7244),
      ar = tr(7549),
      er = tr(7489),
      Zr = tr(6420),
      vr = tr(6701),
      wr = tr(7259),
      xr = tr(7422),
      jr = ["type", "layout", "connectNulls", "ref"],
      gr = ["key"];

    function cr(rr) {
      return cr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, cr(rr)
    }

    function lr(rr, Lr) {
      if (null == rr) return {};
      var tr, pr, sr = function(rr, Lr) {
        if (null == rr) return {};
        var tr = {};
        for (var pr in rr)
          if (Object.prototype.hasOwnProperty.call(rr, pr)) {
            if (Lr.indexOf(pr) >= 0) continue;
            tr[pr] = rr[pr]
          } return tr
      }(rr, Lr);
      if (Object.getOwnPropertySymbols) {
        var Kr = Object.getOwnPropertySymbols(rr);
        for (pr = 0; pr < Kr.length; pr++) tr = Kr[pr], Lr.indexOf(tr) >= 0 || Object.prototype.propertyIsEnumerable.call(rr, tr) && (sr[tr] = rr[tr])
      }
      return sr
    }

    function fr() {
      return fr = Object.assign ? Object.assign.bind() : function(rr) {
        for (var Lr = 1; Lr < arguments.length; Lr++) {
          var tr = arguments[Lr];
          for (var pr in tr) Object.prototype.hasOwnProperty.call(tr, pr) && (rr[pr] = tr[pr])
        }
        return rr
      }, fr.apply(this, arguments)
    }

    function ur(rr, Lr) {
      var tr = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var pr = Object.getOwnPropertySymbols(rr);
        Lr && (pr = pr.filter((function(Lr) {
          return Object.getOwnPropertyDescriptor(rr, Lr).enumerable
        }))), tr.push.apply(tr, pr)
      }
      return tr
    }

    function Hr(rr) {
      for (var Lr = 1; Lr < arguments.length; Lr++) {
        var tr = null != arguments[Lr] ? arguments[Lr] : {};
        Lr % 2 ? ur(Object(tr), !0).forEach((function(Lr) {
          Jr(rr, Lr, tr[Lr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(tr)) : ur(Object(tr)).forEach((function(Lr) {
          Object.defineProperty(rr, Lr, Object.getOwnPropertyDescriptor(tr, Lr))
        }))
      }
      return rr
    }

    function Er(rr) {
      return function(rr) {
        if (Array.isArray(rr)) return Yr(rr)
      }(rr) || function(rr) {
        if ("undefined" !== typeof Symbol && null != rr[Symbol.iterator] || null != rr["@@iterator"]) return Array.from(rr)
      }(rr) || function(rr, Lr) {
        if (!rr) return;
        if ("string" === typeof rr) return Yr(rr, Lr);
        var tr = Object.prototype.toString.call(rr).slice(8, -1);
        "Object" === tr && rr.constructor && (tr = rr.constructor.name);
        if ("Map" === tr || "Set" === tr) return Array.from(rr);
        if ("Arguments" === tr || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(tr)) return Yr(rr, Lr)
      }(rr) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Yr(rr, Lr) {
      (null == Lr || Lr > rr.length) && (Lr = rr.length);
      for (var tr = 0, pr = new Array(Lr); tr < Lr; tr++) pr[tr] = rr[tr];
      return pr
    }

    function Fr(rr, Lr) {
      for (var tr = 0; tr < Lr.length; tr++) {
        var pr = Lr[tr];
        pr.enumerable = pr.enumerable || !1, pr.configurable = !0, "value" in pr && (pr.writable = !0), Object.defineProperty(rr, Wr(pr.key), pr)
      }
    }

    function ir(rr, Lr, tr) {
      return Lr = Dr(Lr),
        function(rr, Lr) {
          if (Lr && ("object" === cr(Lr) || "function" === typeof Lr)) return Lr;
          if (void 0 !== Lr) throw new TypeError("Derived constructors may only return object or undefined");
          return function(rr) {
            if (void 0 === rr) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return rr
          }(rr)
        }(rr, nr() ? Reflect.construct(Lr, tr || [], Dr(rr).constructor) : Lr.apply(rr, tr))
    }

    function nr() {
      try {
        var rr = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (rr) {}
      return (nr = function() {
        return !!rr
      })()
    }

    function Dr(rr) {
      return Dr = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(rr) {
        return rr.__proto__ || Object.getPrototypeOf(rr)
      }, Dr(rr)
    }

    function Tr(rr, Lr) {
      return Tr = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(rr, Lr) {
        return rr.__proto__ = Lr, rr
      }, Tr(rr, Lr)
    }

    function Jr(rr, Lr, tr) {
      return (Lr = Wr(Lr)) in rr ? Object.defineProperty(rr, Lr, {
        value: tr,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Lr] = tr, rr
    }

    function Wr(rr) {
      var Lr = function(rr, Lr) {
        if ("object" != cr(rr) || !rr) return rr;
        var tr = rr[Symbol.toPrimitive];
        if (void 0 !== tr) {
          var pr = tr.call(rr, Lr || "default");
          if ("object" != cr(pr)) return pr;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Lr ? String : Number)(rr)
      }(rr, "string");
      return "symbol" == cr(Lr) ? Lr : Lr + ""
    }
    var Pr = function(rr) {
      function Lr() {
        var rr;
        ! function(rr, Lr) {
          if (!(rr instanceof Lr)) throw new TypeError("Cannot call a class as a function")
        }(this, Lr);
        for (var tr = arguments.length, pr = new Array(tr), sr = 0; sr < tr; sr++) pr[sr] = arguments[sr];
        return Jr(rr = ir(this, Lr, [].concat(pr)), "state", {
          isAnimationFinished: !0,
          totalLength: 0
        }), Jr(rr, "generateSimpleStrokeDasharray", (function(rr, Lr) {
          return "".concat(Lr, "px ").concat(rr - Lr, "px")
        })), Jr(rr, "getStrokeDasharray", (function(tr, pr, sr) {
          var Kr = sr.reduce((function(rr, Lr) {
            return rr + Lr
          }));
          if (!Kr) return rr.generateSimpleStrokeDasharray(pr, tr);
          for (var Cr = Math.floor(tr / Kr), br = tr % Kr, kr = pr - tr, Sr = [], Rr = 0, Nr = 0; Rr < sr.length; Nr += sr[Rr], ++Rr)
            if (Nr + sr[Rr] > br) {
              Sr = [].concat(Er(sr.slice(0, Rr)), [br - Nr]);
              break
            } var yr = Sr.length % 2 === 0 ? [0, kr] : [kr];
          return [].concat(Er(Lr.repeat(sr, Cr)), Er(Sr), yr).map((function(rr) {
            return "".concat(rr, "px")
          })).join(", ")
        })), Jr(rr, "id", (0, Zr.D)("recharts-line-")), Jr(rr, "pathRef", (function(Lr) {
          rr.mainCurve = Lr
        })), Jr(rr, "handleAnimationEnd", (function() {
          rr.setState({
            isAnimationFinished: !0
          }), rr.props.onAnimationEnd && rr.props.onAnimationEnd()
        })), Jr(rr, "handleAnimationStart", (function() {
          rr.setState({
            isAnimationFinished: !1
          }), rr.props.onAnimationStart && rr.props.onAnimationStart()
        })), rr
      }
      return function(rr, Lr) {
        if ("function" !== typeof Lr && null !== Lr) throw new TypeError("Super expression must either be null or a function");
        rr.prototype = Object.create(Lr && Lr.prototype, {
          constructor: {
            value: rr,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(rr, "prototype", {
          writable: !1
        }), Lr && Tr(rr, Lr)
      }(Lr, rr), tr = Lr, Kr = [{
        key: "componentDidMount",
        value: function() {
          if (this.props.isAnimationActive) {
            var rr = this.getTotalLength();
            this.setState({
              totalLength: rr
            })
          }
        }
      }, {
        key: "componentDidUpdate",
        value: function() {
          if (this.props.isAnimationActive) {
            var rr = this.getTotalLength();
            rr !== this.state.totalLength && this.setState({
              totalLength: rr
            })
          }
        }
      }, {
        key: "getTotalLength",
        value: function() {
          var rr = this.mainCurve;
          try {
            return rr && rr.getTotalLength && rr.getTotalLength() || 0
          } catch (Lr) {
            return 0
          }
        }
      }, {
        key: "renderErrorBar",
        value: function(rr, Lr) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var tr = this.props,
            sr = tr.points,
            Kr = tr.xAxis,
            Cr = tr.yAxis,
            br = tr.layout,
            kr = tr.children,
            Sr = (0, vr.g)(kr, er.b);
          if (!Sr) return null;
          var Rr = function(rr, Lr) {
              return {
                x: rr.x,
                y: rr.y,
                value: rr.value,
                errorVal: (0, xr.ob)(rr.payload, Lr)
              }
            },
            Nr = {
              clipPath: rr ? "url(#clipPath-".concat(Lr, ")") : null
            };
          return pr.createElement(Br.c, Nr, Sr.map((function(rr) {
            return pr.cloneElement(rr, {
              key: "bar-".concat(rr.props.dataKey),
              data: sr,
              xAxis: Kr,
              yAxis: Cr,
              layout: br,
              dataPointFormatter: Rr
            })
          })))
        }
      }, {
        key: "renderDots",
        value: function(rr, tr, sr) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var Kr = this.props,
            Cr = Kr.dot,
            br = Kr.points,
            kr = Kr.dataKey,
            Sr = (0, vr.e)(this.props, !1),
            Rr = (0, vr.e)(Cr, !0),
            Nr = br.map((function(rr, tr) {
              var pr = Hr(Hr(Hr({
                key: "dot-".concat(tr),
                r: 3
              }, Sr), Rr), {}, {
                index: tr,
                cx: rr.x,
                cy: rr.y,
                value: rr.value,
                dataKey: kr,
                payload: rr.payload,
                points: br
              });
              return Lr.renderDotItem(Cr, pr)
            })),
            yr = {
              clipPath: rr ? "url(#clipPath-".concat(tr ? "" : "dots-").concat(sr, ")") : null
            };
          return pr.createElement(Br.c, fr({
            className: "recharts-line-dots",
            key: "dots"
          }, yr), Nr)
        }
      }, {
        key: "renderCurveStatically",
        value: function(rr, Lr, tr, sr) {
          var Kr = this.props,
            Cr = Kr.type,
            br = Kr.layout,
            kr = Kr.connectNulls,
            Sr = (Kr.ref, lr(Kr, jr)),
            Rr = Hr(Hr(Hr({}, (0, vr.e)(Sr, !0)), {}, {
              fill: "none",
              className: "recharts-line-curve",
              clipPath: Lr ? "url(#clipPath-".concat(tr, ")") : null,
              points: rr
            }, sr), {}, {
              type: Cr,
              layout: br,
              connectNulls: kr
            });
          return pr.createElement(yr.b, fr({}, Rr, {
            pathRef: this.pathRef
          }))
        }
      }, {
        key: "renderCurveWithAnimation",
        value: function(rr, Lr) {
          var tr = this,
            Kr = this.props,
            Cr = Kr.points,
            br = Kr.strokeDasharray,
            kr = Kr.isAnimationActive,
            Sr = Kr.animationBegin,
            Rr = Kr.animationDuration,
            Nr = Kr.animationEasing,
            yr = Kr.animationId,
            qr = Kr.animateNewValues,
            Br = Kr.width,
            ar = Kr.height,
            er = this.state,
            vr = er.prevPoints,
            wr = er.totalLength;
          return pr.createElement(sr.e, {
            FN: Sr,
            duration: Rr,
            isActive: kr,
            easing: Nr,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "line-".concat(yr),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(pr) {
            var sr = pr.t;
            if (vr) {
              var Kr = vr.length / Cr.length,
                kr = Cr.map((function(rr, Lr) {
                  var tr = Math.floor(Lr * Kr);
                  if (vr[tr]) {
                    var pr = vr[tr],
                      Cr = (0, Zr.o)(pr.x, rr.x),
                      br = (0, Zr.o)(pr.y, rr.y);
                    return Hr(Hr({}, rr), {}, {
                      x: Cr(sr),
                      y: br(sr)
                    })
                  }
                  if (qr) {
                    var kr = (0, Zr.o)(2 * Br, rr.x),
                      Sr = (0, Zr.o)(ar / 2, rr.y);
                    return Hr(Hr({}, rr), {}, {
                      x: kr(sr),
                      y: Sr(sr)
                    })
                  }
                  return Hr(Hr({}, rr), {}, {
                    x: rr.x,
                    y: rr.y
                  })
                }));
              return tr.renderCurveStatically(kr, rr, Lr)
            }
            var Sr, Rr = (0, Zr.o)(0, wr)(sr);
            if (br) {
              var Nr = "".concat(br).split(/[,\s]+/gim).map((function(rr) {
                return parseFloat(rr)
              }));
              Sr = tr.getStrokeDasharray(Rr, wr, Nr)
            } else Sr = tr.generateSimpleStrokeDasharray(wr, Rr);
            return tr.renderCurveStatically(Cr, rr, Lr, {
              strokeDasharray: Sr
            })
          }))
        }
      }, {
        key: "renderCurve",
        value: function(rr, Lr) {
          var tr = this.props,
            pr = tr.points,
            sr = tr.isAnimationActive,
            Kr = this.state,
            Cr = Kr.prevPoints,
            br = Kr.totalLength;
          return sr && pr && pr.length && (!Cr && br > 0 || !Rr()(Cr, pr)) ? this.renderCurveWithAnimation(rr, Lr) : this.renderCurveStatically(pr, rr, Lr)
        }
      }, {
        key: "render",
        value: function() {
          var rr, Lr = this.props,
            tr = Lr.hide,
            sr = Lr.dot,
            Kr = Lr.points,
            Cr = Lr.className,
            br = Lr.xAxis,
            Sr = Lr.yAxis,
            Rr = Lr.top,
            yr = Lr.left,
            qr = Lr.width,
            er = Lr.height,
            Zr = Lr.isAnimationActive,
            wr = Lr.id;
          if (tr || !Kr || !Kr.length) return null;
          var xr = this.state.isAnimationFinished,
            jr = 1 === Kr.length,
            gr = (0, Nr.d)("recharts-line", Cr),
            cr = br && br.allowDataOverflow,
            lr = Sr && Sr.allowDataOverflow,
            fr = cr || lr,
            ur = kr()(wr) ? this.id : wr,
            Hr = null !== (rr = (0, vr.e)(sr, !1)) && void 0 !== rr ? rr : {
              r: 3,
              strokeWidth: 2
            },
            Er = Hr.r,
            Yr = void 0 === Er ? 3 : Er,
            Fr = Hr.strokeWidth,
            ir = void 0 === Fr ? 2 : Fr,
            nr = ((0, vr.s)(sr) ? sr : {}).clipDot,
            Dr = void 0 === nr || nr,
            Tr = 2 * Yr + ir;
          return pr.createElement(Br.c, {
            className: gr
          }, cr || lr ? pr.createElement("defs", null, pr.createElement("clipPath", {
            id: "clipPath-".concat(ur)
          }, pr.createElement("rect", {
            x: cr ? yr : yr - qr / 2,
            y: lr ? Rr : Rr - er / 2,
            width: cr ? qr : 2 * qr,
            height: lr ? er : 2 * er
          })), !Dr && pr.createElement("clipPath", {
            id: "clipPath-dots-".concat(ur)
          }, pr.createElement("rect", {
            x: yr - Tr / 2,
            y: Rr - Tr / 2,
            width: qr + Tr,
            height: er + Tr
          }))) : null, !jr && this.renderCurve(fr, ur), this.renderErrorBar(fr, ur), (jr || sr) && this.renderDots(fr, Dr, ur), (!Zr || xr) && ar.d.renderCallByParent(this.props, Kr))
        }
      }], br = [{
        key: "getDerivedStateFromProps",
        value: function(rr, Lr) {
          return rr.animationId !== Lr.prevAnimationId ? {
            prevAnimationId: rr.animationId,
            curPoints: rr.points,
            prevPoints: Lr.curPoints
          } : rr.points !== Lr.curPoints ? {
            curPoints: rr.points
          } : null
        }
      }, {
        key: "repeat",
        value: function(rr, Lr) {
          for (var tr = rr.length % 2 !== 0 ? [].concat(Er(rr), [0]) : rr, pr = [], sr = 0; sr < Lr; ++sr) pr = [].concat(Er(pr), Er(tr));
          return pr
        }
      }, {
        key: "renderDotItem",
        value: function(rr, Lr) {
          var tr;
          if (pr.isValidElement(rr)) tr = pr.cloneElement(rr, Lr);
          else if (Cr()(rr)) tr = rr(Lr);
          else {
            var sr = Lr.key,
              Kr = lr(Lr, gr),
              br = (0, Nr.d)("recharts-line-dot", "boolean" !== typeof rr ? rr.className : "");
            tr = pr.createElement(qr.e, fr({
              key: sr
            }, Kr, {
              className: br
            }))
          }
          return tr
        }
      }], Kr && Fr(tr.prototype, Kr), br && Fr(tr, br), Object.defineProperty(tr, "prototype", {
        writable: !1
      }), tr;
      var tr, Kr, br
    }(pr.PureComponent);
    Jr(Pr, "displayName", "Line"), Jr(Pr, "defaultProps", {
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
      isAnimationActive: !wr.d.isSsr,
      animateNewValues: !0,
      animationBegin: 0,
      animationDuration: 1500,
      animationEasing: "ease",
      hide: !1,
      label: !1
    }), Jr(Pr, "getComposedData", (function(rr) {
      var Lr = rr.props,
        tr = rr.xAxis,
        pr = rr.yAxis,
        sr = rr.xAxisTicks,
        Kr = rr.yAxisTicks,
        Cr = rr.dataKey,
        br = rr.bandSize,
        Sr = rr.displayedData,
        Rr = rr.offset,
        Nr = Lr.layout;
      return Hr({
        points: Sr.map((function(rr, Lr) {
          var Sr = (0, xr.ob)(rr, Cr);
          return "horizontal" === Nr ? {
            x: (0, xr.I)({
              axis: tr,
              ticks: sr,
              bandSize: br,
              entry: rr,
              index: Lr
            }),
            y: kr()(Sr) ? null : pr.scale(Sr),
            value: Sr,
            payload: rr
          } : {
            x: kr()(Sr) ? null : tr.scale(Sr),
            y: (0, xr.I)({
              axis: pr,
              ticks: Kr,
              bandSize: br,
              entry: rr,
              index: Lr
            }),
            value: Sr,
            payload: rr
          }
        })),
        layout: Nr
      }, Rr)
    }))
  },
  7586: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => ir
    });
    var pr = tr(72),
      sr = tr(6541),
      Kr = tr.n(sr),
      Cr = tr(7590),
      br = tr.n(Cr),
      kr = tr(6344),
      Sr = tr(7244),
      Rr = tr(7506),
      Nr = tr(7516),
      yr = tr(6420),
      qr = tr(7519),
      Br = tr(6694),
      ar = tr(6701),
      er = tr(7598);

    function Zr(rr) {
      return Zr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, Zr(rr)
    }

    function vr(rr, Lr) {
      for (var tr = 0; tr < Lr.length; tr++) {
        var pr = Lr[tr];
        pr.enumerable = pr.enumerable || !1, pr.configurable = !0, "value" in pr && (pr.writable = !0), Object.defineProperty(rr, ur(pr.key), pr)
      }
    }

    function wr(rr, Lr, tr) {
      return Lr = jr(Lr),
        function(rr, Lr) {
          if (Lr && ("object" === Zr(Lr) || "function" === typeof Lr)) return Lr;
          if (void 0 !== Lr) throw new TypeError("Derived constructors may only return object or undefined");
          return function(rr) {
            if (void 0 === rr) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return rr
          }(rr)
        }(rr, xr() ? Reflect.construct(Lr, tr || [], jr(rr).constructor) : Lr.apply(rr, tr))
    }

    function xr() {
      try {
        var rr = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (rr) {}
      return (xr = function() {
        return !!rr
      })()
    }

    function jr(rr) {
      return jr = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(rr) {
        return rr.__proto__ || Object.getPrototypeOf(rr)
      }, jr(rr)
    }

    function gr(rr, Lr) {
      return gr = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(rr, Lr) {
        return rr.__proto__ = Lr, rr
      }, gr(rr, Lr)
    }

    function cr(rr, Lr) {
      var tr = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var pr = Object.getOwnPropertySymbols(rr);
        Lr && (pr = pr.filter((function(Lr) {
          return Object.getOwnPropertyDescriptor(rr, Lr).enumerable
        }))), tr.push.apply(tr, pr)
      }
      return tr
    }

    function lr(rr) {
      for (var Lr = 1; Lr < arguments.length; Lr++) {
        var tr = null != arguments[Lr] ? arguments[Lr] : {};
        Lr % 2 ? cr(Object(tr), !0).forEach((function(Lr) {
          fr(rr, Lr, tr[Lr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(tr)) : cr(Object(tr)).forEach((function(Lr) {
          Object.defineProperty(rr, Lr, Object.getOwnPropertyDescriptor(tr, Lr))
        }))
      }
      return rr
    }

    function fr(rr, Lr, tr) {
      return (Lr = ur(Lr)) in rr ? Object.defineProperty(rr, Lr, {
        value: tr,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Lr] = tr, rr
    }

    function ur(rr) {
      var Lr = function(rr, Lr) {
        if ("object" != Zr(rr) || !rr) return rr;
        var tr = rr[Symbol.toPrimitive];
        if (void 0 !== tr) {
          var pr = tr.call(rr, Lr || "default");
          if ("object" != Zr(pr)) return pr;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Lr ? String : Number)(rr)
      }(rr, "string");
      return "symbol" == Zr(Lr) ? Lr : Lr + ""
    }

    function Hr(rr, Lr) {
      return function(rr) {
        if (Array.isArray(rr)) return rr
      }(rr) || function(rr, Lr) {
        var tr = null == rr ? null : "undefined" != typeof Symbol && rr[Symbol.iterator] || rr["@@iterator"];
        if (null != tr) {
          var pr, sr, Kr, Cr, br = [],
            kr = !0,
            Sr = !1;
          try {
            if (Kr = (tr = tr.call(rr)).next, 0 === Lr) {
              if (Object(tr) !== tr) return;
              kr = !1
            } else
              for (; !(kr = (pr = Kr.call(tr)).done) && (br.push(pr.value), br.length !== Lr); kr = !0);
          } catch (rr) {
            Sr = !0, sr = rr
          } finally {
            try {
              if (!kr && null != tr.return && (Cr = tr.return(), Object(Cr) !== Cr)) return
            } finally {
              if (Sr) throw sr
            }
          }
          return br
        }
      }(rr, Lr) || function(rr, Lr) {
        if (!rr) return;
        if ("string" === typeof rr) return Er(rr, Lr);
        var tr = Object.prototype.toString.call(rr).slice(8, -1);
        "Object" === tr && rr.constructor && (tr = rr.constructor.name);
        if ("Map" === tr || "Set" === tr) return Array.from(rr);
        if ("Arguments" === tr || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(tr)) return Er(rr, Lr)
      }(rr, Lr) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Er(rr, Lr) {
      (null == Lr || Lr > rr.length) && (Lr = rr.length);
      for (var tr = 0, pr = new Array(Lr); tr < Lr; tr++) pr[tr] = rr[tr];
      return pr
    }

    function Yr() {
      return Yr = Object.assign ? Object.assign.bind() : function(rr) {
        for (var Lr = 1; Lr < arguments.length; Lr++) {
          var tr = arguments[Lr];
          for (var pr in tr) Object.prototype.hasOwnProperty.call(tr, pr) && (rr[pr] = tr[pr])
        }
        return rr
      }, Yr.apply(this, arguments)
    }

    function Fr(rr) {
      var Lr = rr.x,
        tr = rr.y,
        sr = rr.segment,
        Cr = rr.xAxisId,
        Zr = rr.yAxisId,
        vr = rr.shape,
        wr = rr.className,
        xr = rr.alwaysShow,
        jr = (0, er.m)(),
        gr = (0, er.t)(Cr),
        cr = (0, er.u)(Zr),
        fr = (0, er.s)();
      if (!jr || !fr) return null;
      (0, Br.e)(void 0 === xr, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.');
      var ur = function(rr, Lr, tr, pr, sr, Kr, Cr, kr, Sr) {
        var Rr = sr.x,
          yr = sr.y,
          qr = sr.width,
          Br = sr.height;
        if (tr) {
          var ar = Sr.y,
            er = rr.y.apply(ar, {
              position: Kr
            });
          if ((0, Nr.b)(Sr, "discard") && !rr.y.isInRange(er)) return null;
          var Zr = [{
            x: Rr + qr,
            y: er
          }, {
            x: Rr,
            y: er
          }];
          return "left" === kr ? Zr.reverse() : Zr
        }
        if (Lr) {
          var vr = Sr.x,
            wr = rr.x.apply(vr, {
              position: Kr
            });
          if ((0, Nr.b)(Sr, "discard") && !rr.x.isInRange(wr)) return null;
          var xr = [{
            x: wr,
            y: yr + Br
          }, {
            x: wr,
            y: yr
          }];
          return "top" === Cr ? xr.reverse() : xr
        }
        if (pr) {
          var jr = Sr.segment.map((function(Lr) {
            return rr.apply(Lr, {
              position: Kr
            })
          }));
          return (0, Nr.b)(Sr, "discard") && br()(jr, (function(Lr) {
            return !rr.isInRange(Lr)
          })) ? null : jr
        }
        return null
      }((0, qr.e)({
        x: gr.scale,
        y: cr.scale
      }), (0, yr.t)(Lr), (0, yr.t)(tr), sr && 2 === sr.length, fr, rr.position, gr.orientation, cr.orientation, rr);
      if (!ur) return null;
      var Er = Hr(ur, 2),
        Fr = Er[0],
        ir = Fr.x,
        nr = Fr.y,
        Dr = Er[1],
        Tr = Dr.x,
        Jr = Dr.y,
        Wr = lr(lr({
          clipPath: (0, Nr.b)(rr, "hidden") ? "url(#".concat(jr, ")") : void 0
        }, (0, ar.e)(rr, !0)), {}, {
          x1: ir,
          y1: nr,
          x2: Tr,
          y2: Jr
        });
      return pr.createElement(Sr.c, {
        className: (0, kr.d)("recharts-reference-line", wr)
      }, function(rr, Lr) {
        return pr.isValidElement(rr) ? pr.cloneElement(rr, Lr) : Kr()(rr) ? rr(Lr) : pr.createElement("line", Yr({}, Lr, {
          className: "recharts-reference-line-line"
        }))
      }(vr, Wr), Rr.d.renderCallByParent(rr, (0, qr.k)({
        x1: ir,
        y1: nr,
        x2: Tr,
        y2: Jr
      })))
    }
    var ir = function(rr) {
      function Lr() {
        return function(rr, Lr) {
          if (!(rr instanceof Lr)) throw new TypeError("Cannot call a class as a function")
        }(this, Lr), wr(this, Lr, arguments)
      }
      return function(rr, Lr) {
        if ("function" !== typeof Lr && null !== Lr) throw new TypeError("Super expression must either be null or a function");
        rr.prototype = Object.create(Lr && Lr.prototype, {
          constructor: {
            value: rr,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(rr, "prototype", {
          writable: !1
        }), Lr && gr(rr, Lr)
      }(Lr, rr), tr = Lr, (sr = [{
        key: "render",
        value: function() {
          return pr.createElement(Fr, this.props)
        }
      }]) && vr(tr.prototype, sr), Kr && vr(tr, Kr), Object.defineProperty(tr, "prototype", {
        writable: !1
      }), tr;
      var tr, sr, Kr
    }(pr.Component);
    fr(ir, "displayName", "ReferenceLine"), fr(ir, "defaultProps", {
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
  7636: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => vr
    });
    var pr = tr(72),
      sr = tr(6344),
      Kr = tr(7598),
      Cr = tr(7645),
      br = tr(7422);

    function kr(rr) {
      return kr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, kr(rr)
    }

    function Sr(rr, Lr) {
      for (var tr = 0; tr < Lr.length; tr++) {
        var pr = Lr[tr];
        pr.enumerable = pr.enumerable || !1, pr.configurable = !0, "value" in pr && (pr.writable = !0), Object.defineProperty(rr, ar(pr.key), pr)
      }
    }

    function Rr(rr, Lr, tr) {
      return Lr = yr(Lr),
        function(rr, Lr) {
          if (Lr && ("object" === kr(Lr) || "function" === typeof Lr)) return Lr;
          if (void 0 !== Lr) throw new TypeError("Derived constructors may only return object or undefined");
          return function(rr) {
            if (void 0 === rr) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return rr
          }(rr)
        }(rr, Nr() ? Reflect.construct(Lr, tr || [], yr(rr).constructor) : Lr.apply(rr, tr))
    }

    function Nr() {
      try {
        var rr = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (rr) {}
      return (Nr = function() {
        return !!rr
      })()
    }

    function yr(rr) {
      return yr = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(rr) {
        return rr.__proto__ || Object.getPrototypeOf(rr)
      }, yr(rr)
    }

    function qr(rr, Lr) {
      return qr = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(rr, Lr) {
        return rr.__proto__ = Lr, rr
      }, qr(rr, Lr)
    }

    function Br(rr, Lr, tr) {
      return (Lr = ar(Lr)) in rr ? Object.defineProperty(rr, Lr, {
        value: tr,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Lr] = tr, rr
    }

    function ar(rr) {
      var Lr = function(rr, Lr) {
        if ("object" != kr(rr) || !rr) return rr;
        var tr = rr[Symbol.toPrimitive];
        if (void 0 !== tr) {
          var pr = tr.call(rr, Lr || "default");
          if ("object" != kr(pr)) return pr;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Lr ? String : Number)(rr)
      }(rr, "string");
      return "symbol" == kr(Lr) ? Lr : Lr + ""
    }

    function er() {
      return er = Object.assign ? Object.assign.bind() : function(rr) {
        for (var Lr = 1; Lr < arguments.length; Lr++) {
          var tr = arguments[Lr];
          for (var pr in tr) Object.prototype.hasOwnProperty.call(tr, pr) && (rr[pr] = tr[pr])
        }
        return rr
      }, er.apply(this, arguments)
    }

    function Zr(rr) {
      var Lr = rr.xAxisId,
        tr = (0, Kr.l)(),
        kr = (0, Kr.h)(),
        Sr = (0, Kr.t)(Lr);
      return null == Sr ? null : pr.createElement(Cr.e, er({}, Sr, {
        className: (0, sr.d)("recharts-".concat(Sr.axisType, " ").concat(Sr.axisType), Sr.className),
        viewBox: {
          x: 0,
          y: 0,
          width: tr,
          height: kr
        },
        ticksGenerator: function(rr) {
          return (0, br.db)(rr, !0)
        }
      }))
    }
    var vr = function(rr) {
      function Lr() {
        return function(rr, Lr) {
          if (!(rr instanceof Lr)) throw new TypeError("Cannot call a class as a function")
        }(this, Lr), Rr(this, Lr, arguments)
      }
      return function(rr, Lr) {
        if ("function" !== typeof Lr && null !== Lr) throw new TypeError("Super expression must either be null or a function");
        rr.prototype = Object.create(Lr && Lr.prototype, {
          constructor: {
            value: rr,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(rr, "prototype", {
          writable: !1
        }), Lr && qr(rr, Lr)
      }(Lr, rr), tr = Lr, (sr = [{
        key: "render",
        value: function() {
          return pr.createElement(Zr, this.props)
        }
      }]) && Sr(tr.prototype, sr), Kr && Sr(tr, Kr), Object.defineProperty(tr, "prototype", {
        writable: !1
      }), tr;
      var tr, sr, Kr
    }(pr.Component);
    Br(vr, "displayName", "XAxis"), Br(vr, "defaultProps", {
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
  7658: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => vr
    });
    var pr = tr(72),
      sr = tr(6344),
      Kr = tr(7598),
      Cr = tr(7645),
      br = tr(7422);

    function kr(rr) {
      return kr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, kr(rr)
    }

    function Sr(rr, Lr) {
      for (var tr = 0; tr < Lr.length; tr++) {
        var pr = Lr[tr];
        pr.enumerable = pr.enumerable || !1, pr.configurable = !0, "value" in pr && (pr.writable = !0), Object.defineProperty(rr, ar(pr.key), pr)
      }
    }

    function Rr(rr, Lr, tr) {
      return Lr = yr(Lr),
        function(rr, Lr) {
          if (Lr && ("object" === kr(Lr) || "function" === typeof Lr)) return Lr;
          if (void 0 !== Lr) throw new TypeError("Derived constructors may only return object or undefined");
          return function(rr) {
            if (void 0 === rr) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return rr
          }(rr)
        }(rr, Nr() ? Reflect.construct(Lr, tr || [], yr(rr).constructor) : Lr.apply(rr, tr))
    }

    function Nr() {
      try {
        var rr = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (rr) {}
      return (Nr = function() {
        return !!rr
      })()
    }

    function yr(rr) {
      return yr = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(rr) {
        return rr.__proto__ || Object.getPrototypeOf(rr)
      }, yr(rr)
    }

    function qr(rr, Lr) {
      return qr = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(rr, Lr) {
        return rr.__proto__ = Lr, rr
      }, qr(rr, Lr)
    }

    function Br(rr, Lr, tr) {
      return (Lr = ar(Lr)) in rr ? Object.defineProperty(rr, Lr, {
        value: tr,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Lr] = tr, rr
    }

    function ar(rr) {
      var Lr = function(rr, Lr) {
        if ("object" != kr(rr) || !rr) return rr;
        var tr = rr[Symbol.toPrimitive];
        if (void 0 !== tr) {
          var pr = tr.call(rr, Lr || "default");
          if ("object" != kr(pr)) return pr;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Lr ? String : Number)(rr)
      }(rr, "string");
      return "symbol" == kr(Lr) ? Lr : Lr + ""
    }

    function er() {
      return er = Object.assign ? Object.assign.bind() : function(rr) {
        for (var Lr = 1; Lr < arguments.length; Lr++) {
          var tr = arguments[Lr];
          for (var pr in tr) Object.prototype.hasOwnProperty.call(tr, pr) && (rr[pr] = tr[pr])
        }
        return rr
      }, er.apply(this, arguments)
    }
    var Zr = function(rr) {
        var Lr = rr.yAxisId,
          tr = (0, Kr.l)(),
          kr = (0, Kr.h)(),
          Sr = (0, Kr.u)(Lr);
        return null == Sr ? null : pr.createElement(Cr.e, er({}, Sr, {
          className: (0, sr.d)("recharts-".concat(Sr.axisType, " ").concat(Sr.axisType), Sr.className),
          viewBox: {
            x: 0,
            y: 0,
            width: tr,
            height: kr
          },
          ticksGenerator: function(rr) {
            return (0, br.db)(rr, !0)
          }
        }))
      },
      vr = function(rr) {
        function Lr() {
          return function(rr, Lr) {
            if (!(rr instanceof Lr)) throw new TypeError("Cannot call a class as a function")
          }(this, Lr), Rr(this, Lr, arguments)
        }
        return function(rr, Lr) {
          if ("function" !== typeof Lr && null !== Lr) throw new TypeError("Super expression must either be null or a function");
          rr.prototype = Object.create(Lr && Lr.prototype, {
            constructor: {
              value: rr,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(rr, "prototype", {
            writable: !1
          }), Lr && qr(rr, Lr)
        }(Lr, rr), tr = Lr, (sr = [{
          key: "render",
          value: function() {
            return pr.createElement(Zr, this.props)
          }
        }]) && Sr(tr.prototype, sr), Kr && Sr(tr, Kr), Object.defineProperty(tr, "prototype", {
          writable: !1
        }), tr;
        var tr, sr, Kr
      }(pr.Component);
    Br(vr, "displayName", "YAxis"), Br(vr, "defaultProps", {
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
  7649: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => ar
    });
    var pr = tr(6541),
      sr = tr.n(pr),
      Kr = tr(6420),
      Cr = tr(7414),
      br = tr(7259),
      kr = tr(7519);

    function Sr(rr, Lr, tr) {
      if (Lr < 1) return [];
      if (1 === Lr && void 0 === tr) return rr;
      for (var pr = [], sr = 0; sr < rr.length; sr += Lr) {
        if (void 0 !== tr && !0 !== tr(rr[sr])) return;
        pr.push(rr[sr])
      }
      return pr
    }

    function Rr(rr, Lr, tr, pr, sr) {
      if (rr * Lr < rr * pr || rr * Lr > rr * sr) return !1;
      var Kr = tr();
      return rr * (Lr - rr * Kr / 2 - pr) >= 0 && rr * (Lr + rr * Kr / 2 - sr) <= 0
    }

    function Nr(rr) {
      return Nr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, Nr(rr)
    }

    function yr(rr, Lr) {
      var tr = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var pr = Object.getOwnPropertySymbols(rr);
        Lr && (pr = pr.filter((function(Lr) {
          return Object.getOwnPropertyDescriptor(rr, Lr).enumerable
        }))), tr.push.apply(tr, pr)
      }
      return tr
    }

    function qr(rr) {
      for (var Lr = 1; Lr < arguments.length; Lr++) {
        var tr = null != arguments[Lr] ? arguments[Lr] : {};
        Lr % 2 ? yr(Object(tr), !0).forEach((function(Lr) {
          Br(rr, Lr, tr[Lr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(tr)) : yr(Object(tr)).forEach((function(Lr) {
          Object.defineProperty(rr, Lr, Object.getOwnPropertyDescriptor(tr, Lr))
        }))
      }
      return rr
    }

    function Br(rr, Lr, tr) {
      return (Lr = function(rr) {
        var Lr = function(rr, Lr) {
          if ("object" != Nr(rr) || !rr) return rr;
          var tr = rr[Symbol.toPrimitive];
          if (void 0 !== tr) {
            var pr = tr.call(rr, Lr || "default");
            if ("object" != Nr(pr)) return pr;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Lr ? String : Number)(rr)
        }(rr, "string");
        return "symbol" == Nr(Lr) ? Lr : Lr + ""
      }(Lr)) in rr ? Object.defineProperty(rr, Lr, {
        value: tr,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Lr] = tr, rr
    }

    function ar(rr, Lr, tr) {
      var pr = rr.ON,
        Nr = rr.ticks,
        yr = rr.viewBox,
        Br = rr.minTickGap,
        ar = rr.orientation,
        er = rr.interval,
        Zr = rr.tickFormatter,
        vr = rr.unit,
        wr = rr.angle;
      if (!Nr || !Nr.length || !pr) return [];
      if ((0, Kr.w)(er) || br.d.isSsr) return function(rr, Lr) {
        return Sr(rr, Lr + 1)
      }(Nr, "number" === typeof er && (0, Kr.w)(er) ? er : 0);
      var xr = [],
        jr = "top" === ar || "bottom" === ar ? "width" : "height",
        gr = vr && "width" === jr ? (0, Cr.g)(vr, {
          fontSize: Lr,
          letterSpacing: tr
        }) : {
          width: 0,
          height: 0
        },
        cr = function(rr, pr) {
          var Kr = sr()(Zr) ? Zr(rr.value, pr) : rr.value;
          return "width" === jr ? function(rr, Lr, tr) {
            var pr = {
              width: rr.width + Lr.width,
              height: rr.height + Lr.height
            };
            return (0, kr.i)(pr, tr)
          }((0, Cr.g)(Kr, {
            fontSize: Lr,
            letterSpacing: tr
          }), gr, wr) : (0, Cr.g)(Kr, {
            fontSize: Lr,
            letterSpacing: tr
          })[jr]
        },
        lr = Nr.length >= 2 ? (0, Kr.A)(Nr[1].coordinate - Nr[0].coordinate) : 1,
        fr = function(rr, Lr, tr) {
          var pr = "width" === tr,
            sr = rr.x,
            Kr = rr.y,
            Cr = rr.width,
            br = rr.height;
          return 1 === Lr ? {
            start: pr ? sr : Kr,
            end: pr ? sr + Cr : Kr + br
          } : {
            start: pr ? sr + Cr : Kr + br,
            end: pr ? sr : Kr
          }
        }(yr, lr, jr);
      return "equidistantPreserveStart" === er ? function(rr, Lr, tr, pr, sr) {
        for (var Kr, Cr = (pr || []).slice(), br = Lr.start, kr = Lr.end, Nr = 0, yr = 1, qr = br, Br = function() {
            var Lr = null === pr || void 0 === pr ? void 0 : pr[Nr];
            if (void 0 === Lr) return {
              v: Sr(pr, yr)
            };
            var Kr, Cr = Nr,
              Br = function() {
                return void 0 === Kr && (Kr = tr(Lr, Cr)), Kr
              },
              ar = Lr.coordinate,
              er = 0 === Nr || Rr(rr, ar, Br, qr, kr);
            er || (Nr = 0, qr = br, yr += 1), er && (qr = ar + rr * (Br() / 2 + sr), Nr += yr)
          }; yr <= Cr.length;)
          if (Kr = Br()) return Kr.v;
        return []
      }(lr, fr, cr, Nr, Br) : (xr = "preserveStart" === er || "preserveStartEnd" === er ? function(rr, Lr, tr, pr, sr, Kr) {
        var Cr = (pr || []).slice(),
          br = Cr.length,
          kr = Lr.start,
          Sr = Lr.end;
        if (Kr) {
          var Nr = pr[br - 1],
            yr = tr(Nr, br - 1),
            Br = rr * (Nr.coordinate + rr * yr / 2 - Sr);
          Cr[br - 1] = Nr = qr(qr({}, Nr), {}, {
            tickCoord: Br > 0 ? Nr.coordinate - Br * rr : Nr.coordinate
          }), Rr(rr, Nr.tickCoord, (function() {
            return yr
          }), kr, Sr) && (Sr = Nr.tickCoord - rr * (yr / 2 + sr), Cr[br - 1] = qr(qr({}, Nr), {}, {
            isShow: !0
          }))
        }
        for (var ar = Kr ? br - 1 : br, er = function(Lr) {
            var pr, Kr = Cr[Lr],
              br = function() {
                return void 0 === pr && (pr = tr(Kr, Lr)), pr
              };
            if (0 === Lr) {
              var Nr = rr * (Kr.coordinate - rr * br() / 2 - kr);
              Cr[Lr] = Kr = qr(qr({}, Kr), {}, {
                tickCoord: Nr < 0 ? Kr.coordinate - Nr * rr : Kr.coordinate
              })
            } else Cr[Lr] = Kr = qr(qr({}, Kr), {}, {
              tickCoord: Kr.coordinate
            });
            Rr(rr, Kr.tickCoord, br, kr, Sr) && (kr = Kr.tickCoord + rr * (br() / 2 + sr), Cr[Lr] = qr(qr({}, Kr), {}, {
              isShow: !0
            }))
          }, Zr = 0; Zr < ar; Zr++) er(Zr);
        return Cr
      }(lr, fr, cr, Nr, Br, "preserveStartEnd" === er) : function(rr, Lr, tr, pr, sr) {
        for (var Kr = (pr || []).slice(), Cr = Kr.length, br = Lr.start, kr = Lr.end, Sr = function(Lr) {
            var pr, Sr = Kr[Lr],
              Nr = function() {
                return void 0 === pr && (pr = tr(Sr, Lr)), pr
              };
            if (Lr === Cr - 1) {
              var yr = rr * (Sr.coordinate + rr * Nr() / 2 - kr);
              Kr[Lr] = Sr = qr(qr({}, Sr), {}, {
                tickCoord: yr > 0 ? Sr.coordinate - yr * rr : Sr.coordinate
              })
            } else Kr[Lr] = Sr = qr(qr({}, Sr), {}, {
              tickCoord: Sr.coordinate
            });
            Rr(rr, Sr.tickCoord, Nr, br, kr) && (kr = Sr.tickCoord - rr * (Nr() / 2 + sr), Kr[Lr] = qr(qr({}, Sr), {}, {
              isShow: !0
            }))
          }, Nr = Cr - 1; Nr >= 0; Nr--) Sr(Nr);
        return Kr
      }(lr, fr, cr, Nr, Br), xr.filter((function(rr) {
        return rr.isShow
      })))
    }
  },
  7670: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => kr
    });
    var pr = tr(6737),
      sr = tr(7544),
      Kr = tr(7636),
      Cr = tr(7658),
      br = tr(7519),
      kr = (0, pr.c)({
        chartName: "BarChart",
        GraphicalChild: sr.d,
        defaultTooltipEventType: "axis",
        validateTooltipEventTypes: ["axis", "item"],
        axisComponents: [{
          axisType: "xAxis",
          AxisComp: Kr.c
        }, {
          axisType: "yAxis",
          AxisComp: Cr.e
        }],
        formatAxisMap: br.h
      })
  },
  6729: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => sL
    });
    var pr = tr(6737),
      sr = tr(7621),
      Kr = tr(7544),
      Cr = tr(7627),
      br = tr(72),
      kr = tr(7400),
      Sr = tr(6685),
      Rr = tr.n(Sr),
      Nr = tr(7483),
      yr = tr.n(Nr),
      qr = tr(6541),
      Br = tr.n(qr),
      ar = tr(6344),
      er = tr(7244),
      Zr = tr(7549),
      vr = tr(6701),
      wr = tr(7259);

    function xr(rr) {
      return xr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, xr(rr)
    }

    function jr(rr, Lr) {
      for (var tr = 0; tr < Lr.length; tr++) {
        var pr = Lr[tr];
        pr.enumerable = pr.enumerable || !1, pr.configurable = !0, "value" in pr && (pr.writable = !0), Object.defineProperty(rr, Hr(pr.key), pr)
      }
    }

    function gr(rr, Lr, tr) {
      return Lr = lr(Lr),
        function(rr, Lr) {
          if (Lr && ("object" === xr(Lr) || "function" === typeof Lr)) return Lr;
          if (void 0 !== Lr) throw new TypeError("Derived constructors may only return object or undefined");
          return function(rr) {
            if (void 0 === rr) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return rr
          }(rr)
        }(rr, cr() ? Reflect.construct(Lr, tr || [], lr(rr).constructor) : Lr.apply(rr, tr))
    }

    function cr() {
      try {
        var rr = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (rr) {}
      return (cr = function() {
        return !!rr
      })()
    }

    function lr(rr) {
      return lr = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(rr) {
        return rr.__proto__ || Object.getPrototypeOf(rr)
      }, lr(rr)
    }

    function fr(rr, Lr) {
      return fr = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(rr, Lr) {
        return rr.__proto__ = Lr, rr
      }, fr(rr, Lr)
    }

    function ur(rr, Lr, tr) {
      return (Lr = Hr(Lr)) in rr ? Object.defineProperty(rr, Lr, {
        value: tr,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Lr] = tr, rr
    }

    function Hr(rr) {
      var Lr = function(rr, Lr) {
        if ("object" != xr(rr) || !rr) return rr;
        var tr = rr[Symbol.toPrimitive];
        if (void 0 !== tr) {
          var pr = tr.call(rr, Lr || "default");
          if ("object" != xr(pr)) return pr;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Lr ? String : Number)(rr)
      }(rr, "string");
      return "symbol" == xr(Lr) ? Lr : Lr + ""
    }
    var Er = function(rr) {
      function Lr() {
        return function(rr, Lr) {
          if (!(rr instanceof Lr)) throw new TypeError("Cannot call a class as a function")
        }(this, Lr), gr(this, Lr, arguments)
      }
      return function(rr, Lr) {
        if ("function" !== typeof Lr && null !== Lr) throw new TypeError("Super expression must either be null or a function");
        rr.prototype = Object.create(Lr && Lr.prototype, {
          constructor: {
            value: rr,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(rr, "prototype", {
          writable: !1
        }), Lr && fr(rr, Lr)
      }(Lr, rr), tr = Lr, (pr = [{
        key: "render",
        value: function() {
          return null
        }
      }]) && jr(tr.prototype, pr), sr && jr(tr, sr), Object.defineProperty(tr, "prototype", {
        writable: !1
      }), tr;
      var tr, pr, sr
    }(br.Component);
    ur(Er, "displayName", "ZAxis"), ur(Er, "defaultProps", {
      zAxisId: 0,
      range: [64, 64],
      scale: "auto",
      type: "number"
    });
    var Yr = tr(7618),
      Fr = tr(7489),
      ir = tr(7547),
      nr = tr(6420),
      Dr = tr(7422),
      Tr = tr(6726),
      Jr = tr(7333),
      Wr = tr(7555),
      Pr = ["option", "isActive"];

    function or() {
      return or = Object.assign ? Object.assign.bind() : function(rr) {
        for (var Lr = 1; Lr < arguments.length; Lr++) {
          var tr = arguments[Lr];
          for (var pr in tr) Object.prototype.hasOwnProperty.call(tr, pr) && (rr[pr] = tr[pr])
        }
        return rr
      }, or.apply(this, arguments)
    }

    function Or(rr, Lr) {
      if (null == rr) return {};
      var tr, pr, sr = function(rr, Lr) {
        if (null == rr) return {};
        var tr = {};
        for (var pr in rr)
          if (Object.prototype.hasOwnProperty.call(rr, pr)) {
            if (Lr.indexOf(pr) >= 0) continue;
            tr[pr] = rr[pr]
          } return tr
      }(rr, Lr);
      if (Object.getOwnPropertySymbols) {
        var Kr = Object.getOwnPropertySymbols(rr);
        for (pr = 0; pr < Kr.length; pr++) tr = Kr[pr], Lr.indexOf(tr) >= 0 || Object.prototype.propertyIsEnumerable.call(rr, tr) && (sr[tr] = rr[tr])
      }
      return sr
    }

    function Ar(rr) {
      var Lr = rr.option,
        tr = rr.isActive,
        pr = Or(rr, Pr);
      return "string" === typeof Lr ? br.createElement(Wr.e, or({
        option: br.createElement(Jr.e, or({
          type: Lr
        }, pr)),
        isActive: tr,
        shapeType: "symbols"
      }, pr)) : br.createElement(Wr.e, or({
        option: Lr,
        isActive: tr,
        shapeType: "symbols"
      }, pr))
    }

    function dr(rr) {
      return dr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, dr(rr)
    }

    function Ir() {
      return Ir = Object.assign ? Object.assign.bind() : function(rr) {
        for (var Lr = 1; Lr < arguments.length; Lr++) {
          var tr = arguments[Lr];
          for (var pr in tr) Object.prototype.hasOwnProperty.call(tr, pr) && (rr[pr] = tr[pr])
        }
        return rr
      }, Ir.apply(this, arguments)
    }

    function Xr(rr, Lr) {
      var tr = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var pr = Object.getOwnPropertySymbols(rr);
        Lr && (pr = pr.filter((function(Lr) {
          return Object.getOwnPropertyDescriptor(rr, Lr).enumerable
        }))), tr.push.apply(tr, pr)
      }
      return tr
    }

    function Mr(rr) {
      for (var Lr = 1; Lr < arguments.length; Lr++) {
        var tr = null != arguments[Lr] ? arguments[Lr] : {};
        Lr % 2 ? Xr(Object(tr), !0).forEach((function(Lr) {
          zr(rr, Lr, tr[Lr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(tr)) : Xr(Object(tr)).forEach((function(Lr) {
          Object.defineProperty(rr, Lr, Object.getOwnPropertyDescriptor(tr, Lr))
        }))
      }
      return rr
    }

    function hr(rr, Lr) {
      for (var tr = 0; tr < Lr.length; tr++) {
        var pr = Lr[tr];
        pr.enumerable = pr.enumerable || !1, pr.configurable = !0, "value" in pr && (pr.writable = !0), Object.defineProperty(rr, Ur(pr.key), pr)
      }
    }

    function mr(rr, Lr, tr) {
      return Lr = Qr(Lr),
        function(rr, Lr) {
          if (Lr && ("object" === dr(Lr) || "function" === typeof Lr)) return Lr;
          if (void 0 !== Lr) throw new TypeError("Derived constructors may only return object or undefined");
          return function(rr) {
            if (void 0 === rr) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return rr
          }(rr)
        }(rr, Gr() ? Reflect.construct(Lr, tr || [], Qr(rr).constructor) : Lr.apply(rr, tr))
    }

    function Gr() {
      try {
        var rr = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (rr) {}
      return (Gr = function() {
        return !!rr
      })()
    }

    function Qr(rr) {
      return Qr = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(rr) {
        return rr.__proto__ || Object.getPrototypeOf(rr)
      }, Qr(rr)
    }

    function Vr(rr, Lr) {
      return Vr = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(rr, Lr) {
        return rr.__proto__ = Lr, rr
      }, Vr(rr, Lr)
    }

    function zr(rr, Lr, tr) {
      return (Lr = Ur(Lr)) in rr ? Object.defineProperty(rr, Lr, {
        value: tr,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Lr] = tr, rr
    }

    function Ur(rr) {
      var Lr = function(rr, Lr) {
        if ("object" != dr(rr) || !rr) return rr;
        var tr = rr[Symbol.toPrimitive];
        if (void 0 !== tr) {
          var pr = tr.call(rr, Lr || "default");
          if ("object" != dr(pr)) return pr;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Lr ? String : Number)(rr)
      }(rr, "string");
      return "symbol" == dr(Lr) ? Lr : Lr + ""
    }
    var rL = function(rr) {
      function Lr() {
        var rr;
        ! function(rr, Lr) {
          if (!(rr instanceof Lr)) throw new TypeError("Cannot call a class as a function")
        }(this, Lr);
        for (var tr = arguments.length, pr = new Array(tr), sr = 0; sr < tr; sr++) pr[sr] = arguments[sr];
        return zr(rr = mr(this, Lr, [].concat(pr)), "state", {
          isAnimationFinished: !1
        }), zr(rr, "handleAnimationEnd", (function() {
          rr.setState({
            isAnimationFinished: !0
          })
        })), zr(rr, "handleAnimationStart", (function() {
          rr.setState({
            isAnimationFinished: !1
          })
        })), zr(rr, "id", (0, nr.D)("recharts-scatter-")), rr
      }
      return function(rr, Lr) {
        if ("function" !== typeof Lr && null !== Lr) throw new TypeError("Super expression must either be null or a function");
        rr.prototype = Object.create(Lr && Lr.prototype, {
          constructor: {
            value: rr,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(rr, "prototype", {
          writable: !1
        }), Lr && Vr(rr, Lr)
      }(Lr, rr), tr = Lr, pr = [{
        key: "renderSymbolsStatically",
        value: function(rr) {
          var Lr = this,
            tr = this.props,
            pr = tr.shape,
            sr = tr.activeShape,
            Kr = tr.activeIndex,
            Cr = (0, vr.e)(this.props, !1);
          return rr.map((function(rr, tr) {
            var kr = Kr === tr,
              Sr = kr ? sr : pr,
              Rr = Mr(Mr({}, Cr), rr);
            return br.createElement(er.c, Ir({
              className: "recharts-scatter-symbol",
              key: "symbol-".concat(null === rr || void 0 === rr ? void 0 : rr.cx, "-").concat(null === rr || void 0 === rr ? void 0 : rr.cy, "-").concat(null === rr || void 0 === rr ? void 0 : rr.size, "-").concat(tr)
            }, (0, Tr.l)(Lr.props, rr, tr), {
              role: "img"
            }), br.createElement(Ar, Ir({
              option: Sr,
              isActive: kr,
              key: "symbol-".concat(tr)
            }, Rr)))
          }))
        }
      }, {
        key: "renderSymbolsWithAnimation",
        value: function() {
          var rr = this,
            Lr = this.props,
            tr = Lr.points,
            pr = Lr.isAnimationActive,
            sr = Lr.animationBegin,
            Kr = Lr.animationDuration,
            Cr = Lr.animationEasing,
            Sr = Lr.animationId,
            Rr = this.state.prevPoints;
          return br.createElement(kr.e, {
            FN: sr,
            duration: Kr,
            isActive: pr,
            easing: Cr,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "pie-".concat(Sr),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(Lr) {
            var pr = Lr.t,
              sr = tr.map((function(rr, Lr) {
                var tr = Rr && Rr[Lr];
                if (tr) {
                  var sr = (0, nr.o)(tr.cx, rr.cx),
                    Kr = (0, nr.o)(tr.cy, rr.cy),
                    Cr = (0, nr.o)(tr.size, rr.size);
                  return Mr(Mr({}, rr), {}, {
                    cx: sr(pr),
                    cy: Kr(pr),
                    size: Cr(pr)
                  })
                }
                var br = (0, nr.o)(0, rr.size);
                return Mr(Mr({}, rr), {}, {
                  size: br(pr)
                })
              }));
            return br.createElement(er.c, null, rr.renderSymbolsStatically(sr))
          }))
        }
      }, {
        key: "renderSymbols",
        value: function() {
          var rr = this.props,
            Lr = rr.points,
            tr = rr.isAnimationActive,
            pr = this.state.prevPoints;
          return !(tr && Lr && Lr.length) || pr && yr()(pr, Lr) ? this.renderSymbolsStatically(Lr) : this.renderSymbolsWithAnimation()
        }
      }, {
        key: "renderErrorBar",
        value: function() {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var rr = this.props,
            Lr = rr.points,
            tr = rr.xAxis,
            pr = rr.yAxis,
            sr = rr.children,
            Kr = (0, vr.g)(sr, Fr.b);
          return Kr ? Kr.map((function(rr, sr) {
            var Kr = rr.props,
              Cr = Kr.direction,
              kr = Kr.dataKey;
            return br.cloneElement(rr, {
              key: "".concat(Cr, "-").concat(kr, "-").concat(Lr[sr]),
              data: Lr,
              xAxis: tr,
              yAxis: pr,
              layout: "x" === Cr ? "vertical" : "horizontal",
              dataPointFormatter: function(rr, Lr) {
                return {
                  x: rr.cx,
                  y: rr.cy,
                  value: "x" === Cr ? +rr.node.x : +rr.node.y,
                  errorVal: (0, Dr.ob)(rr, Lr)
                }
              }
            })
          })) : null
        }
      }, {
        key: "renderLine",
        value: function() {
          var rr, Lr, tr = this.props,
            pr = tr.points,
            sr = tr.line,
            Kr = tr.lineType,
            Cr = tr.lineJointType,
            kr = (0, vr.e)(this.props, !1),
            Sr = (0, vr.e)(sr, !1);
          if ("joint" === Kr) rr = pr.map((function(rr) {
            return {
              x: rr.cx,
              y: rr.cy
            }
          }));
          else if ("fitting" === Kr) {
            var Rr = (0, nr.g)(pr),
              Nr = Rr.xmin,
              yr = Rr.xmax,
              qr = Rr.a,
              ar = Rr.b,
              Zr = function(rr) {
                return qr * rr + ar
              };
            rr = [{
              x: Nr,
              y: Zr(Nr)
            }, {
              x: yr,
              y: Zr(yr)
            }]
          }
          var wr = Mr(Mr(Mr({}, kr), {}, {
            fill: "none",
            stroke: kr && kr.fill
          }, Sr), {}, {
            points: rr
          });
          return Lr = br.isValidElement(sr) ? br.cloneElement(sr, wr) : Br()(sr) ? sr(wr) : br.createElement(Yr.b, Ir({}, wr, {
            type: Cr
          })), br.createElement(er.c, {
            className: "recharts-scatter-line",
            key: "recharts-scatter-line"
          }, Lr)
        }
      }, {
        key: "render",
        value: function() {
          var rr = this.props,
            Lr = rr.hide,
            tr = rr.points,
            pr = rr.line,
            sr = rr.className,
            Kr = rr.xAxis,
            Cr = rr.yAxis,
            kr = rr.left,
            Sr = rr.top,
            Nr = rr.width,
            yr = rr.height,
            qr = rr.id,
            Br = rr.isAnimationActive;
          if (Lr || !tr || !tr.length) return null;
          var vr = this.state.isAnimationFinished,
            wr = (0, ar.d)("recharts-scatter", sr),
            xr = Kr && Kr.allowDataOverflow,
            jr = Cr && Cr.allowDataOverflow,
            gr = xr || jr,
            cr = Rr()(qr) ? this.id : qr;
          return br.createElement(er.c, {
            className: wr,
            clipPath: gr ? "url(#clipPath-".concat(cr, ")") : null
          }, xr || jr ? br.createElement("defs", null, br.createElement("clipPath", {
            id: "clipPath-".concat(cr)
          }, br.createElement("rect", {
            x: xr ? kr : kr - Nr / 2,
            y: jr ? Sr : Sr - yr / 2,
            width: xr ? Nr : 2 * Nr,
            height: jr ? yr : 2 * yr
          }))) : null, pr && this.renderLine(), this.renderErrorBar(), br.createElement(er.c, {
            key: "recharts-scatter-symbols"
          }, this.renderSymbols()), (!Br || vr) && Zr.d.renderCallByParent(this.props, tr))
        }
      }], sr = [{
        key: "getDerivedStateFromProps",
        value: function(rr, Lr) {
          return rr.animationId !== Lr.prevAnimationId ? {
            prevAnimationId: rr.animationId,
            curPoints: rr.points,
            prevPoints: Lr.curPoints
          } : rr.points !== Lr.curPoints ? {
            curPoints: rr.points
          } : null
        }
      }], pr && hr(tr.prototype, pr), sr && hr(tr, sr), Object.defineProperty(tr, "prototype", {
        writable: !1
      }), tr;
      var tr, pr, sr
    }(br.PureComponent);
    zr(rL, "displayName", "Scatter"), zr(rL, "defaultProps", {
      xAxisId: 0,
      yAxisId: 0,
      zAxisId: 0,
      legendType: "circle",
      lineType: "joint",
      lineJointType: "linear",
      data: [],
      shape: "circle",
      hide: !1,
      isAnimationActive: !wr.d.isSsr,
      animationBegin: 0,
      animationDuration: 400,
      animationEasing: "linear"
    }), zr(rL, "getComposedData", (function(rr) {
      var Lr = rr.xAxis,
        tr = rr.yAxis,
        pr = rr.zAxis,
        sr = rr.item,
        Kr = rr.displayedData,
        Cr = rr.xAxisTicks,
        br = rr.yAxisTicks,
        kr = rr.offset,
        Sr = sr.props.tooltipType,
        Nr = (0, vr.g)(sr.props.children, ir.d),
        yr = Rr()(Lr.dataKey) ? sr.props.dataKey : Lr.dataKey,
        qr = Rr()(tr.dataKey) ? sr.props.dataKey : tr.dataKey,
        Br = pr && pr.dataKey,
        ar = pr ? pr.range : Er.defaultProps.range,
        er = ar && ar[0],
        Zr = Lr.scale.bandwidth ? Lr.scale.bandwidth() : 0,
        wr = tr.scale.bandwidth ? tr.scale.bandwidth() : 0,
        xr = Kr.map((function(rr, Kr) {
          var kr = (0, Dr.ob)(rr, yr),
            ar = (0, Dr.ob)(rr, qr),
            vr = !Rr()(Br) && (0, Dr.ob)(rr, Br) || "-",
            xr = [{
              name: Rr()(Lr.dataKey) ? sr.props.name : Lr.name || Lr.dataKey,
              unit: Lr.unit || "",
              value: kr,
              payload: rr,
              dataKey: yr,
              type: Sr
            }, {
              name: Rr()(tr.dataKey) ? sr.props.name : tr.name || tr.dataKey,
              unit: tr.unit || "",
              value: ar,
              payload: rr,
              dataKey: qr,
              type: Sr
            }];
          "-" !== vr && xr.push({
            name: pr.name || pr.dataKey,
            unit: pr.unit || "",
            value: vr,
            payload: rr,
            dataKey: Br,
            type: Sr
          });
          var jr = (0, Dr.I)({
              axis: Lr,
              ticks: Cr,
              bandSize: Zr,
              entry: rr,
              index: Kr,
              dataKey: yr
            }),
            gr = (0, Dr.I)({
              axis: tr,
              ticks: br,
              bandSize: wr,
              entry: rr,
              index: Kr,
              dataKey: qr
            }),
            cr = "-" !== vr ? pr.scale(vr) : er,
            lr = Math.sqrt(Math.max(cr, 0) / Math.PI);
          return Mr(Mr({}, rr), {}, {
            cx: jr,
            cy: gr,
            x: jr - lr,
            y: gr - lr,
            xAxis: Lr,
            yAxis: tr,
            zAxis: pr,
            width: 2 * lr,
            height: 2 * lr,
            size: cr,
            node: {
              x: kr,
              y: ar,
              z: vr
            },
            tooltipPayload: xr,
            tooltipPosition: {
              x: jr,
              y: gr
            },
            payload: rr
          }, Nr && Nr[Kr] && Nr[Kr].props)
        }));
      return Mr({
        points: xr
      }, kr)
    }));
    var LL = tr(7636),
      tL = tr(7658),
      pL = tr(7519),
      sL = (0, pr.c)({
        chartName: "ComposedChart",
        GraphicalChild: [Cr.c, sr.e, Kr.d, rL],
        axisComponents: [{
          axisType: "xAxis",
          AxisComp: LL.c
        }, {
          axisType: "yAxis",
          AxisComp: tL.e
        }, {
          axisType: "zAxis",
          AxisComp: Er
        }],
        formatAxisMap: pL.h
      })
  },
  6737: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Ot
    });
    var pr = tr(72),
      sr = tr(6685),
      Kr = tr.n(sr),
      Cr = tr(6541),
      br = tr.n(Cr),
      kr = tr(6745),
      Sr = tr.n(kr),
      Rr = tr(6446),
      Nr = tr.n(Rr),
      yr = tr(6782),
      qr = tr.n(yr),
      Br = tr(6348),
      ar = tr.n(Br),
      er = tr(6344),
      Zr = tr(7232),
      vr = tr(7240),
      wr = tr(7244),
      xr = tr(7250),
      jr = tr(7325),
      gr = tr(7384),
      cr = tr(7392),
      lr = tr(6701),
      fr = tr(7429),
      ur = tr(7405),
      Hr = tr(7422),
      Er = tr(6420);

    function Yr(rr) {
      return Yr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, Yr(rr)
    }

    function Fr(rr, Lr) {
      var tr = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var pr = Object.getOwnPropertySymbols(rr);
        Lr && (pr = pr.filter((function(Lr) {
          return Object.getOwnPropertyDescriptor(rr, Lr).enumerable
        }))), tr.push.apply(tr, pr)
      }
      return tr
    }

    function ir(rr) {
      for (var Lr = 1; Lr < arguments.length; Lr++) {
        var tr = null != arguments[Lr] ? arguments[Lr] : {};
        Lr % 2 ? Fr(Object(tr), !0).forEach((function(Lr) {
          nr(rr, Lr, tr[Lr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(tr)) : Fr(Object(tr)).forEach((function(Lr) {
          Object.defineProperty(rr, Lr, Object.getOwnPropertyDescriptor(tr, Lr))
        }))
      }
      return rr
    }

    function nr(rr, Lr, tr) {
      return (Lr = function(rr) {
        var Lr = function(rr, Lr) {
          if ("object" != Yr(rr) || !rr) return rr;
          var tr = rr[Symbol.toPrimitive];
          if (void 0 !== tr) {
            var pr = tr.call(rr, Lr || "default");
            if ("object" != Yr(pr)) return pr;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Lr ? String : Number)(rr)
        }(rr, "string");
        return "symbol" == Yr(Lr) ? Lr : Lr + ""
      }(Lr)) in rr ? Object.defineProperty(rr, Lr, {
        value: tr,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Lr] = tr, rr
    }
    var Dr = ["Webkit", "Moz", "O", "ms"];

    function Tr(rr) {
      return Tr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, Tr(rr)
    }

    function Jr() {
      return Jr = Object.assign ? Object.assign.bind() : function(rr) {
        for (var Lr = 1; Lr < arguments.length; Lr++) {
          var tr = arguments[Lr];
          for (var pr in tr) Object.prototype.hasOwnProperty.call(tr, pr) && (rr[pr] = tr[pr])
        }
        return rr
      }, Jr.apply(this, arguments)
    }

    function Wr(rr, Lr) {
      var tr = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var pr = Object.getOwnPropertySymbols(rr);
        Lr && (pr = pr.filter((function(Lr) {
          return Object.getOwnPropertyDescriptor(rr, Lr).enumerable
        }))), tr.push.apply(tr, pr)
      }
      return tr
    }

    function Pr(rr) {
      for (var Lr = 1; Lr < arguments.length; Lr++) {
        var tr = null != arguments[Lr] ? arguments[Lr] : {};
        Lr % 2 ? Wr(Object(tr), !0).forEach((function(Lr) {
          Xr(rr, Lr, tr[Lr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(tr)) : Wr(Object(tr)).forEach((function(Lr) {
          Object.defineProperty(rr, Lr, Object.getOwnPropertyDescriptor(tr, Lr))
        }))
      }
      return rr
    }

    function or(rr, Lr) {
      for (var tr = 0; tr < Lr.length; tr++) {
        var pr = Lr[tr];
        pr.enumerable = pr.enumerable || !1, pr.configurable = !0, "value" in pr && (pr.writable = !0), Object.defineProperty(rr, Mr(pr.key), pr)
      }
    }

    function Or(rr, Lr, tr) {
      return Lr = dr(Lr),
        function(rr, Lr) {
          if (Lr && ("object" === Tr(Lr) || "function" === typeof Lr)) return Lr;
          if (void 0 !== Lr) throw new TypeError("Derived constructors may only return object or undefined");
          return function(rr) {
            if (void 0 === rr) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return rr
          }(rr)
        }(rr, Ar() ? Reflect.construct(Lr, tr || [], dr(rr).constructor) : Lr.apply(rr, tr))
    }

    function Ar() {
      try {
        var rr = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (rr) {}
      return (Ar = function() {
        return !!rr
      })()
    }

    function dr(rr) {
      return dr = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(rr) {
        return rr.__proto__ || Object.getPrototypeOf(rr)
      }, dr(rr)
    }

    function Ir(rr, Lr) {
      return Ir = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(rr, Lr) {
        return rr.__proto__ = Lr, rr
      }, Ir(rr, Lr)
    }

    function Xr(rr, Lr, tr) {
      return (Lr = Mr(Lr)) in rr ? Object.defineProperty(rr, Lr, {
        value: tr,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Lr] = tr, rr
    }

    function Mr(rr) {
      var Lr = function(rr, Lr) {
        if ("object" != Tr(rr) || !rr) return rr;
        var tr = rr[Symbol.toPrimitive];
        if (void 0 !== tr) {
          var pr = tr.call(rr, Lr || "default");
          if ("object" != Tr(pr)) return pr;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Lr ? String : Number)(rr)
      }(rr, "string");
      return "symbol" == Tr(Lr) ? Lr : Lr + ""
    }
    var hr = function(rr) {
        return rr.changedTouches && !!rr.changedTouches.length
      },
      mr = function(rr) {
        function Lr(rr) {
          var tr;
          return function(rr, Lr) {
            if (!(rr instanceof Lr)) throw new TypeError("Cannot call a class as a function")
          }(this, Lr), Xr(tr = Or(this, Lr, [rr]), "handleDrag", (function(rr) {
            tr.leaveTimer && (clearTimeout(tr.leaveTimer), tr.leaveTimer = null), tr.state.isTravellerMoving ? tr.handleTravellerMove(rr) : tr.state.isSlideMoving && tr.handleSlideDrag(rr)
          })), Xr(tr, "handleTouchMove", (function(rr) {
            null != rr.changedTouches && rr.changedTouches.length > 0 && tr.handleDrag(rr.changedTouches[0])
          })), Xr(tr, "handleDragEnd", (function() {
            tr.setState({
              isTravellerMoving: !1,
              isSlideMoving: !1
            }, (function() {
              var rr = tr.props,
                Lr = rr.endIndex,
                pr = rr.onDragEnd,
                sr = rr.startIndex;
              null === pr || void 0 === pr || pr({
                endIndex: Lr,
                startIndex: sr
              })
            })), tr.detachDragEndListener()
          })), Xr(tr, "handleLeaveWrapper", (function() {
            (tr.state.isTravellerMoving || tr.state.isSlideMoving) && (tr.leaveTimer = window.setTimeout(tr.handleDragEnd, tr.props.leaveTimeOut))
          })), Xr(tr, "handleEnterSlideOrTraveller", (function() {
            tr.setState({
              isTextActive: !0
            })
          })), Xr(tr, "handleLeaveSlideOrTraveller", (function() {
            tr.setState({
              isTextActive: !1
            })
          })), Xr(tr, "handleSlideDragStart", (function(rr) {
            var Lr = hr(rr) ? rr.changedTouches[0] : rr;
            tr.setState({
              isTravellerMoving: !1,
              isSlideMoving: !0,
              slideMoveStartX: Lr.pageX
            }), tr.attachDragEndListener()
          })), tr.travellerDragStartHandlers = {
            startX: tr.handleTravellerDragStart.bind(tr, "startX"),
            endX: tr.handleTravellerDragStart.bind(tr, "endX")
          }, tr.state = {}, tr
        }
        return function(rr, Lr) {
          if ("function" !== typeof Lr && null !== Lr) throw new TypeError("Super expression must either be null or a function");
          rr.prototype = Object.create(Lr && Lr.prototype, {
            constructor: {
              value: rr,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(rr, "prototype", {
            writable: !1
          }), Lr && Ir(rr, Lr)
        }(Lr, rr), tr = Lr, sr = [{
          key: "componentWillUnmount",
          value: function() {
            this.leaveTimer && (clearTimeout(this.leaveTimer), this.leaveTimer = null), this.detachDragEndListener()
          }
        }, {
          key: "getIndex",
          value: function(rr) {
            var tr = rr.startX,
              pr = rr.endX,
              sr = this.state.scaleValues,
              Kr = this.props,
              Cr = Kr.gap,
              br = Kr.data.length - 1,
              kr = Math.min(tr, pr),
              Sr = Math.max(tr, pr),
              Rr = Lr.getIndexInRange(sr, kr),
              Nr = Lr.getIndexInRange(sr, Sr);
            return {
              startIndex: Rr - Rr % Cr,
              endIndex: Nr === br ? br : Nr - Nr % Cr
            }
          }
        }, {
          key: "getTextOfTick",
          value: function(rr) {
            var Lr = this.props,
              tr = Lr.data,
              pr = Lr.tickFormatter,
              sr = Lr.dataKey,
              Kr = (0, Hr.ob)(tr[rr], sr, rr);
            return br()(pr) ? pr(Kr, rr) : Kr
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
          value: function(rr) {
            var Lr = this.state,
              tr = Lr.slideMoveStartX,
              pr = Lr.startX,
              sr = Lr.endX,
              Kr = this.props,
              Cr = Kr.x,
              br = Kr.width,
              kr = Kr.travellerWidth,
              Sr = Kr.startIndex,
              Rr = Kr.endIndex,
              Nr = Kr.onChange,
              yr = rr.pageX - tr;
            yr > 0 ? yr = Math.min(yr, Cr + br - kr - sr, Cr + br - kr - pr) : yr < 0 && (yr = Math.max(yr, Cr - pr, Cr - sr));
            var qr = this.getIndex({
              startX: pr + yr,
              endX: sr + yr
            });
            qr.startIndex === Sr && qr.endIndex === Rr || !Nr || Nr(qr), this.setState({
              startX: pr + yr,
              endX: sr + yr,
              slideMoveStartX: rr.pageX
            })
          }
        }, {
          key: "handleTravellerDragStart",
          value: function(rr, Lr) {
            var tr = hr(Lr) ? Lr.changedTouches[0] : Lr;
            this.setState({
              isSlideMoving: !1,
              isTravellerMoving: !0,
              movingTravellerId: rr,
              brushMoveStartX: tr.pageX
            }), this.attachDragEndListener()
          }
        }, {
          key: "handleTravellerMove",
          value: function(rr) {
            var Lr = this.state,
              tr = Lr.brushMoveStartX,
              pr = Lr.movingTravellerId,
              sr = Lr.endX,
              Kr = Lr.startX,
              Cr = this.state[pr],
              br = this.props,
              kr = br.x,
              Sr = br.width,
              Rr = br.travellerWidth,
              Nr = br.onChange,
              yr = br.gap,
              qr = br.data,
              Br = {
                startX: this.state.startX,
                endX: this.state.endX
              },
              ar = rr.pageX - tr;
            ar > 0 ? ar = Math.min(ar, kr + Sr - Rr - Cr) : ar < 0 && (ar = Math.max(ar, kr - Cr)), Br[pr] = Cr + ar;
            var er = this.getIndex(Br),
              Zr = er.startIndex,
              vr = er.endIndex;
            this.setState(Xr(Xr({}, pr, Cr + ar), "brushMoveStartX", rr.pageX), (function() {
              Nr && function() {
                var rr = qr.length - 1;
                return "startX" === pr && (sr > Kr ? Zr % yr === 0 : vr % yr === 0) || sr < Kr && vr === rr || "endX" === pr && (sr > Kr ? vr % yr === 0 : Zr % yr === 0) || sr > Kr && vr === rr
              }() && Nr(er)
            }))
          }
        }, {
          key: "handleTravellerMoveKeyboard",
          value: function(rr, Lr) {
            var tr = this,
              pr = this.state,
              sr = pr.scaleValues,
              Kr = pr.startX,
              Cr = pr.endX,
              br = this.state[Lr],
              kr = sr.indexOf(br);
            if (-1 !== kr) {
              var Sr = kr + rr;
              if (!(-1 === Sr || Sr >= sr.length)) {
                var Rr = sr[Sr];
                "startX" === Lr && Rr >= Cr || "endX" === Lr && Rr <= Kr || this.setState(Xr({}, Lr, Rr), (function() {
                  tr.props.onChange(tr.getIndex({
                    startX: tr.state.startX,
                    endX: tr.state.endX
                  }))
                }))
              }
            }
          }
        }, {
          key: "renderBackground",
          value: function() {
            var rr = this.props,
              Lr = rr.x,
              tr = rr.y,
              sr = rr.width,
              Kr = rr.height,
              Cr = rr.fill,
              br = rr.stroke;
            return pr.createElement("rect", {
              stroke: br,
              fill: Cr,
              x: Lr,
              y: tr,
              width: sr,
              height: Kr
            })
          }
        }, {
          key: "renderPanorama",
          value: function() {
            var rr = this.props,
              Lr = rr.x,
              tr = rr.y,
              sr = rr.width,
              Kr = rr.height,
              Cr = rr.data,
              br = rr.children,
              kr = rr.padding,
              Sr = pr.Children.only(br);
            return Sr ? pr.cloneElement(Sr, {
              x: Lr,
              y: tr,
              width: sr,
              height: Kr,
              margin: kr,
              compact: !0,
              data: Cr
            }) : null
          }
        }, {
          key: "renderTravellerLayer",
          value: function(rr, tr) {
            var sr, Kr, Cr = this,
              br = this.props,
              kr = br.y,
              Sr = br.travellerWidth,
              Rr = br.height,
              Nr = br.traveller,
              yr = br.ariaLabel,
              qr = br.data,
              Br = br.startIndex,
              ar = br.endIndex,
              er = Math.max(rr, this.props.x),
              Zr = Pr(Pr({}, (0, lr.e)(this.props, !1)), {}, {
                x: er,
                y: kr,
                width: Sr,
                height: Rr
              }),
              vr = yr || "Min value: ".concat(null === (sr = qr[Br]) || void 0 === sr ? void 0 : sr.name, ", Max value: ").concat(null === (Kr = qr[ar]) || void 0 === Kr ? void 0 : Kr.name);
            return pr.createElement(wr.c, {
              tabIndex: 0,
              role: "slider",
              "aria-label": vr,
              "aria-valuenow": rr,
              className: "recharts-brush-traveller",
              onMouseEnter: this.handleEnterSlideOrTraveller,
              onMouseLeave: this.handleLeaveSlideOrTraveller,
              onMouseDown: this.travellerDragStartHandlers[tr],
              onTouchStart: this.travellerDragStartHandlers[tr],
              onKeyDown: function(rr) {
                ["ArrowLeft", "ArrowRight"].includes(rr.key) && (rr.preventDefault(), rr.stopPropagation(), Cr.handleTravellerMoveKeyboard("ArrowRight" === rr.key ? 1 : -1, tr))
              },
              onFocus: function() {
                Cr.setState({
                  isTravellerFocused: !0
                })
              },
              onBlur: function() {
                Cr.setState({
                  isTravellerFocused: !1
                })
              },
              style: {
                cursor: "col-resize"
              }
            }, Lr.renderTraveller(Nr, Zr))
          }
        }, {
          key: "renderSlide",
          value: function(rr, Lr) {
            var tr = this.props,
              sr = tr.y,
              Kr = tr.height,
              Cr = tr.stroke,
              br = tr.travellerWidth,
              kr = Math.min(rr, Lr) + br,
              Sr = Math.max(Math.abs(Lr - rr) - br, 0);
            return pr.createElement("rect", {
              className: "recharts-brush-slide",
              onMouseEnter: this.handleEnterSlideOrTraveller,
              onMouseLeave: this.handleLeaveSlideOrTraveller,
              onMouseDown: this.handleSlideDragStart,
              onTouchStart: this.handleSlideDragStart,
              style: {
                cursor: "move"
              },
              stroke: "none",
              fill: Cr,
              fillOpacity: .2,
              x: kr,
              y: sr,
              width: Sr,
              height: Kr
            })
          }
        }, {
          key: "renderText",
          value: function() {
            var rr = this.props,
              Lr = rr.startIndex,
              tr = rr.endIndex,
              sr = rr.y,
              Kr = rr.height,
              Cr = rr.travellerWidth,
              br = rr.stroke,
              kr = this.state,
              Sr = kr.startX,
              Rr = kr.endX,
              Nr = {
                pointerEvents: "none",
                fill: br
              };
            return pr.createElement(wr.c, {
              className: "recharts-brush-texts"
            }, pr.createElement(ur.e, Jr({
              textAnchor: "end",
              verticalAnchor: "middle",
              x: Math.min(Sr, Rr) - 5,
              y: sr + Kr / 2
            }, Nr), this.getTextOfTick(Lr)), pr.createElement(ur.e, Jr({
              textAnchor: "start",
              verticalAnchor: "middle",
              x: Math.max(Sr, Rr) + Cr + 5,
              y: sr + Kr / 2
            }, Nr), this.getTextOfTick(tr)))
          }
        }, {
          key: "render",
          value: function() {
            var rr = this.props,
              Lr = rr.data,
              tr = rr.className,
              sr = rr.children,
              Kr = rr.x,
              Cr = rr.y,
              br = rr.width,
              kr = rr.height,
              Sr = rr.alwaysShowText,
              Rr = this.state,
              Nr = Rr.startX,
              yr = Rr.endX,
              qr = Rr.isTextActive,
              Br = Rr.isSlideMoving,
              ar = Rr.isTravellerMoving,
              Zr = Rr.isTravellerFocused;
            if (!Lr || !Lr.length || !(0, Er.w)(Kr) || !(0, Er.w)(Cr) || !(0, Er.w)(br) || !(0, Er.w)(kr) || br <= 0 || kr <= 0) return null;
            var vr = (0, er.d)("recharts-brush", tr),
              xr = 1 === pr.Children.count(sr),
              jr = function(rr, Lr) {
                if (!rr) return null;
                var tr = rr.replace(/(\w)/, (function(rr) {
                    return rr.toUpperCase()
                  })),
                  pr = Dr.reduce((function(rr, pr) {
                    return ir(ir({}, rr), {}, nr({}, pr + tr, Lr))
                  }), {});
                return pr[rr] = Lr, pr
              }("userSelect", "none");
            return pr.createElement(wr.c, {
              className: vr,
              onMouseLeave: this.handleLeaveWrapper,
              onTouchMove: this.handleTouchMove,
              style: jr
            }, this.renderBackground(), xr && this.renderPanorama(), this.renderSlide(Nr, yr), this.renderTravellerLayer(Nr, "startX"), this.renderTravellerLayer(yr, "endX"), (qr || Br || ar || Zr || Sr) && this.renderText())
          }
        }], Kr = [{
          key: "renderDefaultTraveller",
          value: function(rr) {
            var Lr = rr.x,
              tr = rr.y,
              sr = rr.width,
              Kr = rr.height,
              Cr = rr.stroke,
              br = Math.floor(tr + Kr / 2) - 1;
            return pr.createElement(pr.Fragment, null, pr.createElement("rect", {
              x: Lr,
              y: tr,
              width: sr,
              height: Kr,
              fill: Cr,
              stroke: "none"
            }), pr.createElement("line", {
              x1: Lr + 1,
              y1: br,
              x2: Lr + sr - 1,
              y2: br,
              fill: "none",
              stroke: "#fff"
            }), pr.createElement("line", {
              x1: Lr + 1,
              y1: br + 2,
              x2: Lr + sr - 1,
              y2: br + 2,
              fill: "none",
              stroke: "#fff"
            }))
          }
        }, {
          key: "renderTraveller",
          value: function(rr, tr) {
            return pr.isValidElement(rr) ? pr.cloneElement(rr, tr) : br()(rr) ? rr(tr) : Lr.renderDefaultTraveller(tr)
          }
        }, {
          key: "getDerivedStateFromProps",
          value: function(rr, Lr) {
            var tr = rr.data,
              pr = rr.width,
              sr = rr.x,
              Kr = rr.travellerWidth,
              Cr = rr.updateId,
              br = rr.startIndex,
              kr = rr.endIndex;
            if (tr !== Lr.prevData || Cr !== Lr.prevUpdateId) return Pr({
              prevData: tr,
              prevTravellerWidth: Kr,
              prevUpdateId: Cr,
              prevX: sr,
              prevWidth: pr
            }, tr && tr.length ? function(rr) {
              var Lr = rr.data,
                tr = rr.startIndex,
                pr = rr.endIndex,
                sr = rr.x,
                Kr = rr.width,
                Cr = rr.travellerWidth;
              if (!Lr || !Lr.length) return {};
              var br = Lr.length,
                kr = (0, fr.f)().domain(Sr()(0, br)).range([sr, sr + Kr - Cr]),
                Rr = kr.domain().map((function(rr) {
                  return kr(rr)
                }));
              return {
                isTextActive: !1,
                isSlideMoving: !1,
                isTravellerMoving: !1,
                isTravellerFocused: !1,
                startX: kr(tr),
                endX: kr(pr),
                scale: kr,
                scaleValues: Rr
              }
            }({
              data: tr,
              width: pr,
              x: sr,
              travellerWidth: Kr,
              startIndex: br,
              endIndex: kr
            }) : {
              scale: null,
              scaleValues: null
            });
            if (Lr.scale && (pr !== Lr.prevWidth || sr !== Lr.prevX || Kr !== Lr.prevTravellerWidth)) {
              Lr.scale.range([sr, sr + pr - Kr]);
              var Rr = Lr.scale.domain().map((function(rr) {
                return Lr.scale(rr)
              }));
              return {
                prevData: tr,
                prevTravellerWidth: Kr,
                prevUpdateId: Cr,
                prevX: sr,
                prevWidth: pr,
                startX: Lr.scale(rr.startIndex),
                endX: Lr.scale(rr.endIndex),
                scaleValues: Rr
              }
            }
            return null
          }
        }, {
          key: "getIndexInRange",
          value: function(rr, Lr) {
            for (var tr = 0, pr = rr.length - 1; pr - tr > 1;) {
              var sr = Math.floor((tr + pr) / 2);
              rr[sr] > Lr ? pr = sr : tr = sr
            }
            return Lr >= rr[pr] ? pr : tr
          }
        }], sr && or(tr.prototype, sr), Kr && or(tr, Kr), Object.defineProperty(tr, "prototype", {
          writable: !1
        }), tr;
        var tr, sr, Kr
      }(pr.PureComponent);
    Xr(mr, "displayName", "Brush"), Xr(mr, "defaultProps", {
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
    var Gr = tr(7414),
      Qr = tr(7496),
      Vr = tr(7506),
      zr = tr(7516),
      Ur = tr(7519),
      rL = tr(6694);

    function LL() {
      return LL = Object.assign ? Object.assign.bind() : function(rr) {
        for (var Lr = 1; Lr < arguments.length; Lr++) {
          var tr = arguments[Lr];
          for (var pr in tr) Object.prototype.hasOwnProperty.call(tr, pr) && (rr[pr] = tr[pr])
        }
        return rr
      }, LL.apply(this, arguments)
    }

    function tL(rr) {
      return tL = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, tL(rr)
    }

    function pL(rr, Lr) {
      var tr = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var pr = Object.getOwnPropertySymbols(rr);
        Lr && (pr = pr.filter((function(Lr) {
          return Object.getOwnPropertyDescriptor(rr, Lr).enumerable
        }))), tr.push.apply(tr, pr)
      }
      return tr
    }

    function sL(rr) {
      for (var Lr = 1; Lr < arguments.length; Lr++) {
        var tr = null != arguments[Lr] ? arguments[Lr] : {};
        Lr % 2 ? pL(Object(tr), !0).forEach((function(Lr) {
          RL(rr, Lr, tr[Lr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(tr)) : pL(Object(tr)).forEach((function(Lr) {
          Object.defineProperty(rr, Lr, Object.getOwnPropertyDescriptor(tr, Lr))
        }))
      }
      return rr
    }

    function KL(rr, Lr) {
      for (var tr = 0; tr < Lr.length; tr++) {
        var pr = Lr[tr];
        pr.enumerable = pr.enumerable || !1, pr.configurable = !0, "value" in pr && (pr.writable = !0), Object.defineProperty(rr, NL(pr.key), pr)
      }
    }

    function CL(rr, Lr, tr) {
      return Lr = kL(Lr),
        function(rr, Lr) {
          if (Lr && ("object" === tL(Lr) || "function" === typeof Lr)) return Lr;
          if (void 0 !== Lr) throw new TypeError("Derived constructors may only return object or undefined");
          return function(rr) {
            if (void 0 === rr) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return rr
          }(rr)
        }(rr, bL() ? Reflect.construct(Lr, tr || [], kL(rr).constructor) : Lr.apply(rr, tr))
    }

    function bL() {
      try {
        var rr = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (rr) {}
      return (bL = function() {
        return !!rr
      })()
    }

    function kL(rr) {
      return kL = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(rr) {
        return rr.__proto__ || Object.getPrototypeOf(rr)
      }, kL(rr)
    }

    function SL(rr, Lr) {
      return SL = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(rr, Lr) {
        return rr.__proto__ = Lr, rr
      }, SL(rr, Lr)
    }

    function RL(rr, Lr, tr) {
      return (Lr = NL(Lr)) in rr ? Object.defineProperty(rr, Lr, {
        value: tr,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Lr] = tr, rr
    }

    function NL(rr) {
      var Lr = function(rr, Lr) {
        if ("object" != tL(rr) || !rr) return rr;
        var tr = rr[Symbol.toPrimitive];
        if (void 0 !== tr) {
          var pr = tr.call(rr, Lr || "default");
          if ("object" != tL(pr)) return pr;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Lr ? String : Number)(rr)
      }(rr, "string");
      return "symbol" == tL(Lr) ? Lr : Lr + ""
    }
    var yL = function(rr) {
      function Lr() {
        return function(rr, Lr) {
          if (!(rr instanceof Lr)) throw new TypeError("Cannot call a class as a function")
        }(this, Lr), CL(this, Lr, arguments)
      }
      return function(rr, Lr) {
        if ("function" !== typeof Lr && null !== Lr) throw new TypeError("Super expression must either be null or a function");
        rr.prototype = Object.create(Lr && Lr.prototype, {
          constructor: {
            value: rr,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(rr, "prototype", {
          writable: !1
        }), Lr && SL(rr, Lr)
      }(Lr, rr), tr = Lr, (sr = [{
        key: "render",
        value: function() {
          var rr = this.props,
            tr = rr.x,
            sr = rr.y,
            Kr = rr.r,
            Cr = rr.alwaysShow,
            br = rr.clipPathId,
            kr = (0, Er.t)(tr),
            Sr = (0, Er.t)(sr);
          if ((0, rL.e)(void 0 === Cr, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.'), !kr || !Sr) return null;
          var Rr = function(rr) {
            var Lr = rr.x,
              tr = rr.y,
              pr = rr.xAxis,
              sr = rr.yAxis,
              Kr = (0, Ur.e)({
                x: pr.scale,
                y: sr.scale
              }),
              Cr = Kr.apply({
                x: Lr,
                y: tr
              }, {
                bandAware: !0
              });
            return (0, zr.b)(rr, "discard") && !Kr.isInRange(Cr) ? null : Cr
          }(this.props);
          if (!Rr) return null;
          var Nr = Rr.x,
            yr = Rr.y,
            qr = this.props,
            Br = qr.shape,
            ar = qr.className,
            Zr = sL(sL({
              clipPath: (0, zr.b)(this.props, "hidden") ? "url(#".concat(br, ")") : void 0
            }, (0, lr.e)(this.props, !0)), {}, {
              cx: Nr,
              cy: yr
            });
          return pr.createElement(wr.c, {
            className: (0, er.d)("recharts-reference-dot", ar)
          }, Lr.renderDot(Br, Zr), Vr.d.renderCallByParent(this.props, {
            x: Nr - Kr,
            y: yr - Kr,
            width: 2 * Kr,
            height: 2 * Kr
          }))
        }
      }]) && KL(tr.prototype, sr), Kr && KL(tr, Kr), Object.defineProperty(tr, "prototype", {
        writable: !1
      }), tr;
      var tr, sr, Kr
    }(pr.Component);
    RL(yL, "displayName", "ReferenceDot"), RL(yL, "defaultProps", {
      isFront: !1,
      ifOverflow: "discard",
      xAxisId: 0,
      yAxisId: 0,
      r: 10,
      fill: "#fff",
      stroke: "#ccc",
      fillOpacity: 1,
      strokeWidth: 1
    }), RL(yL, "renderDot", (function(rr, Lr) {
      return pr.isValidElement(rr) ? pr.cloneElement(rr, Lr) : br()(rr) ? rr(Lr) : pr.createElement(gr.e, LL({}, Lr, {
        cx: Lr.cx,
        cy: Lr.cy,
        className: "recharts-reference-dot-dot"
      }))
    }));
    var qL = tr(7586);

    function BL() {
      return BL = Object.assign ? Object.assign.bind() : function(rr) {
        for (var Lr = 1; Lr < arguments.length; Lr++) {
          var tr = arguments[Lr];
          for (var pr in tr) Object.prototype.hasOwnProperty.call(tr, pr) && (rr[pr] = tr[pr])
        }
        return rr
      }, BL.apply(this, arguments)
    }

    function aL(rr) {
      return aL = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, aL(rr)
    }

    function eL(rr, Lr) {
      var tr = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var pr = Object.getOwnPropertySymbols(rr);
        Lr && (pr = pr.filter((function(Lr) {
          return Object.getOwnPropertyDescriptor(rr, Lr).enumerable
        }))), tr.push.apply(tr, pr)
      }
      return tr
    }

    function ZL(rr) {
      for (var Lr = 1; Lr < arguments.length; Lr++) {
        var tr = null != arguments[Lr] ? arguments[Lr] : {};
        Lr % 2 ? eL(Object(tr), !0).forEach((function(Lr) {
          cL(rr, Lr, tr[Lr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(tr)) : eL(Object(tr)).forEach((function(Lr) {
          Object.defineProperty(rr, Lr, Object.getOwnPropertyDescriptor(tr, Lr))
        }))
      }
      return rr
    }

    function vL(rr, Lr) {
      for (var tr = 0; tr < Lr.length; tr++) {
        var pr = Lr[tr];
        pr.enumerable = pr.enumerable || !1, pr.configurable = !0, "value" in pr && (pr.writable = !0), Object.defineProperty(rr, lL(pr.key), pr)
      }
    }

    function wL(rr, Lr, tr) {
      return Lr = jL(Lr),
        function(rr, Lr) {
          if (Lr && ("object" === aL(Lr) || "function" === typeof Lr)) return Lr;
          if (void 0 !== Lr) throw new TypeError("Derived constructors may only return object or undefined");
          return function(rr) {
            if (void 0 === rr) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return rr
          }(rr)
        }(rr, xL() ? Reflect.construct(Lr, tr || [], jL(rr).constructor) : Lr.apply(rr, tr))
    }

    function xL() {
      try {
        var rr = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (rr) {}
      return (xL = function() {
        return !!rr
      })()
    }

    function jL(rr) {
      return jL = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(rr) {
        return rr.__proto__ || Object.getPrototypeOf(rr)
      }, jL(rr)
    }

    function gL(rr, Lr) {
      return gL = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(rr, Lr) {
        return rr.__proto__ = Lr, rr
      }, gL(rr, Lr)
    }

    function cL(rr, Lr, tr) {
      return (Lr = lL(Lr)) in rr ? Object.defineProperty(rr, Lr, {
        value: tr,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Lr] = tr, rr
    }

    function lL(rr) {
      var Lr = function(rr, Lr) {
        if ("object" != aL(rr) || !rr) return rr;
        var tr = rr[Symbol.toPrimitive];
        if (void 0 !== tr) {
          var pr = tr.call(rr, Lr || "default");
          if ("object" != aL(pr)) return pr;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Lr ? String : Number)(rr)
      }(rr, "string");
      return "symbol" == aL(Lr) ? Lr : Lr + ""
    }
    var fL = function(rr) {
      function Lr() {
        return function(rr, Lr) {
          if (!(rr instanceof Lr)) throw new TypeError("Cannot call a class as a function")
        }(this, Lr), wL(this, Lr, arguments)
      }
      return function(rr, Lr) {
        if ("function" !== typeof Lr && null !== Lr) throw new TypeError("Super expression must either be null or a function");
        rr.prototype = Object.create(Lr && Lr.prototype, {
          constructor: {
            value: rr,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(rr, "prototype", {
          writable: !1
        }), Lr && gL(rr, Lr)
      }(Lr, rr), tr = Lr, (sr = [{
        key: "render",
        value: function() {
          var rr = this.props,
            tr = rr.x1,
            sr = rr.x2,
            Kr = rr.y1,
            Cr = rr.y2,
            br = rr.className,
            kr = rr.alwaysShow,
            Sr = rr.clipPathId;
          (0, rL.e)(void 0 === kr, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.');
          var Rr = (0, Er.t)(tr),
            Nr = (0, Er.t)(sr),
            yr = (0, Er.t)(Kr),
            qr = (0, Er.t)(Cr),
            Br = this.props.shape;
          if (!Rr && !Nr && !yr && !qr && !Br) return null;
          var ar = function(rr, Lr, tr, pr, sr) {
            var Kr = sr.x1,
              Cr = sr.x2,
              br = sr.y1,
              kr = sr.y2,
              Sr = sr.xAxis,
              Rr = sr.yAxis;
            if (!Sr || !Rr) return null;
            var Nr = (0, Ur.e)({
                x: Sr.scale,
                y: Rr.scale
              }),
              yr = {
                x: rr ? Nr.x.apply(Kr, {
                  position: "start"
                }) : Nr.x.rangeMin,
                y: tr ? Nr.y.apply(br, {
                  position: "start"
                }) : Nr.y.rangeMin
              },
              qr = {
                x: Lr ? Nr.x.apply(Cr, {
                  position: "end"
                }) : Nr.x.rangeMax,
                y: pr ? Nr.y.apply(kr, {
                  position: "end"
                }) : Nr.y.rangeMax
              };
            return !(0, zr.b)(sr, "discard") || Nr.isInRange(yr) && Nr.isInRange(qr) ? (0, Ur.l)(yr, qr) : null
          }(Rr, Nr, yr, qr, this.props);
          if (!ar && !Br) return null;
          var Zr = (0, zr.b)(this.props, "hidden") ? "url(#".concat(Sr, ")") : void 0;
          return pr.createElement(wr.c, {
            className: (0, er.d)("recharts-reference-area", br)
          }, Lr.renderRect(Br, ZL(ZL({
            clipPath: Zr
          }, (0, lr.e)(this.props, !0)), ar)), Vr.d.renderCallByParent(this.props, ar))
        }
      }]) && vL(tr.prototype, sr), Kr && vL(tr, Kr), Object.defineProperty(tr, "prototype", {
        writable: !1
      }), tr;
      var tr, sr, Kr
    }(pr.Component);

    function uL(rr) {
      return function(rr) {
        if (Array.isArray(rr)) return HL(rr)
      }(rr) || function(rr) {
        if ("undefined" !== typeof Symbol && null != rr[Symbol.iterator] || null != rr["@@iterator"]) return Array.from(rr)
      }(rr) || function(rr, Lr) {
        if (!rr) return;
        if ("string" === typeof rr) return HL(rr, Lr);
        var tr = Object.prototype.toString.call(rr).slice(8, -1);
        "Object" === tr && rr.constructor && (tr = rr.constructor.name);
        if ("Map" === tr || "Set" === tr) return Array.from(rr);
        if ("Arguments" === tr || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(tr)) return HL(rr, Lr)
      }(rr) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function HL(rr, Lr) {
      (null == Lr || Lr > rr.length) && (Lr = rr.length);
      for (var tr = 0, pr = new Array(Lr); tr < Lr; tr++) pr[tr] = rr[tr];
      return pr
    }
    cL(fL, "displayName", "ReferenceArea"), cL(fL, "defaultProps", {
      isFront: !1,
      ifOverflow: "discard",
      xAxisId: 0,
      yAxisId: 0,
      r: 10,
      fill: "#ccc",
      fillOpacity: .5,
      stroke: "none",
      strokeWidth: 1
    }), cL(fL, "renderRect", (function(rr, Lr) {
      return pr.isValidElement(rr) ? pr.cloneElement(rr, Lr) : br()(rr) ? rr(Lr) : pr.createElement(cr.c, BL({}, Lr, {
        className: "recharts-reference-area-rect"
      }))
    }));
    var EL = function(rr, Lr, tr, pr, sr) {
        var Kr = (0, lr.g)(rr, qL.b),
          Cr = (0, lr.g)(rr, yL),
          br = [].concat(uL(Kr), uL(Cr)),
          kr = (0, lr.g)(rr, fL),
          Sr = "".concat(pr, "Id"),
          Rr = pr[0],
          Nr = Lr;
        if (br.length && (Nr = br.reduce((function(rr, Lr) {
            if (Lr.props[Sr] === tr && (0, zr.b)(Lr.props, "extendDomain") && (0, Er.w)(Lr.props[Rr])) {
              var pr = Lr.props[Rr];
              return [Math.min(rr[0], pr), Math.max(rr[1], pr)]
            }
            return rr
          }), Nr)), kr.length) {
          var yr = "".concat(Rr, "1"),
            qr = "".concat(Rr, "2");
          Nr = kr.reduce((function(rr, Lr) {
            if (Lr.props[Sr] === tr && (0, zr.b)(Lr.props, "extendDomain") && (0, Er.w)(Lr.props[yr]) && (0, Er.w)(Lr.props[qr])) {
              var pr = Lr.props[yr],
                sr = Lr.props[qr];
              return [Math.min(rr[0], pr, sr), Math.max(rr[1], pr, sr)]
            }
            return rr
          }), Nr)
        }
        return sr && sr.length && (Nr = sr.reduce((function(rr, Lr) {
          return (0, Er.w)(Lr) ? [Math.min(rr[0], Lr), Math.max(rr[1], Lr)] : rr
        }), Nr)), Nr
      },
      YL = tr(7513),
      FL = tr(6718),
      iL = tr(42),
      nL = new(tr.n(iL)()),
      DL = "recharts.syncMouseEvents",
      TL = tr(6726);

    function JL(rr) {
      return JL = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, JL(rr)
    }

    function WL(rr, Lr) {
      for (var tr = 0; tr < Lr.length; tr++) {
        var pr = Lr[tr];
        pr.enumerable = pr.enumerable || !1, pr.configurable = !0, "value" in pr && (pr.writable = !0), Object.defineProperty(rr, oL(pr.key), pr)
      }
    }

    function PL(rr, Lr, tr) {
      return (Lr = oL(Lr)) in rr ? Object.defineProperty(rr, Lr, {
        value: tr,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Lr] = tr, rr
    }

    function oL(rr) {
      var Lr = function(rr, Lr) {
        if ("object" != JL(rr) || !rr) return rr;
        var tr = rr[Symbol.toPrimitive];
        if (void 0 !== tr) {
          var pr = tr.call(rr, Lr || "default");
          if ("object" != JL(pr)) return pr;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Lr ? String : Number)(rr)
      }(rr, "string");
      return "symbol" == JL(Lr) ? Lr : Lr + ""
    }
    var OL = function() {
      return rr = function rr() {
        ! function(rr, Lr) {
          if (!(rr instanceof Lr)) throw new TypeError("Cannot call a class as a function")
        }(this, rr), PL(this, "activeIndex", 0), PL(this, "coordinateList", []), PL(this, "layout", "horizontal")
      }, (Lr = [{
        key: "setDetails",
        value: function(rr) {
          var Lr, tr = rr.coordinateList,
            pr = void 0 === tr ? null : tr,
            sr = rr.container,
            Kr = void 0 === sr ? null : sr,
            Cr = rr.layout,
            br = void 0 === Cr ? null : Cr,
            kr = rr.offset,
            Sr = void 0 === kr ? null : kr,
            Rr = rr.mouseHandlerCallback,
            Nr = void 0 === Rr ? null : Rr;
          this.coordinateList = null !== (Lr = null !== pr && void 0 !== pr ? pr : this.coordinateList) && void 0 !== Lr ? Lr : [], this.container = null !== Kr && void 0 !== Kr ? Kr : this.container, this.layout = null !== br && void 0 !== br ? br : this.layout, this.offset = null !== Sr && void 0 !== Sr ? Sr : this.offset, this.mouseHandlerCallback = null !== Nr && void 0 !== Nr ? Nr : this.mouseHandlerCallback, this.activeIndex = Math.min(Math.max(this.activeIndex, 0), this.coordinateList.length - 1)
        }
      }, {
        key: "focus",
        value: function() {
          this.spoofMouse()
        }
      }, {
        key: "keyboardEvent",
        value: function(rr) {
          if (0 !== this.coordinateList.length) switch (rr.key) {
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
        value: function(rr) {
          this.activeIndex = rr
        }
      }, {
        key: "spoofMouse",
        value: function() {
          var rr, Lr;
          if ("horizontal" === this.layout && 0 !== this.coordinateList.length) {
            var tr = this.container.getBoundingClientRect(),
              pr = tr.x,
              sr = tr.y,
              Kr = tr.height,
              Cr = this.coordinateList[this.activeIndex].coordinate,
              br = (null === (rr = window) || void 0 === rr ? void 0 : rr.scrollX) || 0,
              kr = (null === (Lr = window) || void 0 === Lr ? void 0 : Lr.scrollY) || 0,
              Sr = pr + Cr + br,
              Rr = sr + this.offset.top + Kr / 2 + kr;
            this.mouseHandlerCallback({
              pageX: Sr,
              pageY: Rr
            })
          }
        }
      }]) && WL(rr.prototype, Lr), tr && WL(rr, tr), Object.defineProperty(rr, "prototype", {
        writable: !1
      }), rr;
      var rr, Lr, tr
    }();
    var AL = tr(7555),
      dL = tr(7618);

    function IL(rr) {
      return IL = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, IL(rr)
    }
    var XL = ["x", "y", "top", "left", "width", "height", "className"];

    function ML() {
      return ML = Object.assign ? Object.assign.bind() : function(rr) {
        for (var Lr = 1; Lr < arguments.length; Lr++) {
          var tr = arguments[Lr];
          for (var pr in tr) Object.prototype.hasOwnProperty.call(tr, pr) && (rr[pr] = tr[pr])
        }
        return rr
      }, ML.apply(this, arguments)
    }

    function hL(rr, Lr) {
      var tr = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var pr = Object.getOwnPropertySymbols(rr);
        Lr && (pr = pr.filter((function(Lr) {
          return Object.getOwnPropertyDescriptor(rr, Lr).enumerable
        }))), tr.push.apply(tr, pr)
      }
      return tr
    }

    function mL(rr, Lr, tr) {
      return (Lr = function(rr) {
        var Lr = function(rr, Lr) {
          if ("object" != IL(rr) || !rr) return rr;
          var tr = rr[Symbol.toPrimitive];
          if (void 0 !== tr) {
            var pr = tr.call(rr, Lr || "default");
            if ("object" != IL(pr)) return pr;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Lr ? String : Number)(rr)
        }(rr, "string");
        return "symbol" == IL(Lr) ? Lr : Lr + ""
      }(Lr)) in rr ? Object.defineProperty(rr, Lr, {
        value: tr,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Lr] = tr, rr
    }

    function GL(rr, Lr) {
      if (null == rr) return {};
      var tr, pr, sr = function(rr, Lr) {
        if (null == rr) return {};
        var tr = {};
        for (var pr in rr)
          if (Object.prototype.hasOwnProperty.call(rr, pr)) {
            if (Lr.indexOf(pr) >= 0) continue;
            tr[pr] = rr[pr]
          } return tr
      }(rr, Lr);
      if (Object.getOwnPropertySymbols) {
        var Kr = Object.getOwnPropertySymbols(rr);
        for (pr = 0; pr < Kr.length; pr++) tr = Kr[pr], Lr.indexOf(tr) >= 0 || Object.prototype.propertyIsEnumerable.call(rr, tr) && (sr[tr] = rr[tr])
      }
      return sr
    }
    var QL = function(rr, Lr, tr, pr, sr, Kr) {
        return "M".concat(rr, ",").concat(sr, "v").concat(pr, "M").concat(Kr, ",").concat(Lr, "h").concat(tr)
      },
      VL = function(rr) {
        var Lr = rr.x,
          tr = void 0 === Lr ? 0 : Lr,
          sr = rr.y,
          Kr = void 0 === sr ? 0 : sr,
          Cr = rr.top,
          br = void 0 === Cr ? 0 : Cr,
          kr = rr.left,
          Sr = void 0 === kr ? 0 : kr,
          Rr = rr.width,
          Nr = void 0 === Rr ? 0 : Rr,
          yr = rr.height,
          qr = void 0 === yr ? 0 : yr,
          Br = rr.className,
          ar = function(rr) {
            for (var Lr = 1; Lr < arguments.length; Lr++) {
              var tr = null != arguments[Lr] ? arguments[Lr] : {};
              Lr % 2 ? hL(Object(tr), !0).forEach((function(Lr) {
                mL(rr, Lr, tr[Lr])
              })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(tr)) : hL(Object(tr)).forEach((function(Lr) {
                Object.defineProperty(rr, Lr, Object.getOwnPropertyDescriptor(tr, Lr))
              }))
            }
            return rr
          }({
            x: tr,
            y: Kr,
            top: br,
            left: Sr,
            width: Nr,
            height: qr
          }, GL(rr, XL));
        return (0, Er.w)(tr) && (0, Er.w)(Kr) && (0, Er.w)(Nr) && (0, Er.w)(qr) && (0, Er.w)(br) && (0, Er.w)(Sr) ? pr.createElement("path", ML({}, (0, lr.e)(ar, !0), {
          className: (0, er.d)("recharts-cross", Br),
          d: QL(tr, Kr, Nr, qr, br, Sr)
        })) : null
      };

    function zL(rr) {
      var Lr = rr.cx,
        tr = rr.cy,
        pr = rr.radius,
        sr = rr.startAngle,
        Kr = rr.endAngle;
      return {
        points: [(0, YL.i)(Lr, tr, pr, sr), (0, YL.i)(Lr, tr, pr, Kr)],
        cx: Lr,
        cy: tr,
        radius: pr,
        startAngle: sr,
        endAngle: Kr
      }
    }
    var UL = tr(7582);

    function rt(rr, Lr, tr) {
      var pr, sr, Kr, Cr;
      if ("horizontal" === rr) Kr = pr = Lr.x, sr = tr.top, Cr = tr.top + tr.height;
      else if ("vertical" === rr) Cr = sr = Lr.y, pr = tr.left, Kr = tr.left + tr.width;
      else if (null != Lr.cx && null != Lr.cy) {
        if ("centric" !== rr) return zL(Lr);
        var br = Lr.cx,
          kr = Lr.cy,
          Sr = Lr.innerRadius,
          Rr = Lr.outerRadius,
          Nr = Lr.angle,
          yr = (0, YL.i)(br, kr, Sr, Nr),
          qr = (0, YL.i)(br, kr, Rr, Nr);
        pr = yr.x, sr = yr.y, Kr = qr.x, Cr = qr.y
      }
      return [{
        x: pr,
        y: sr
      }, {
        x: Kr,
        y: Cr
      }]
    }

    function Lt(rr) {
      return Lt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, Lt(rr)
    }

    function tt(rr, Lr) {
      var tr = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var pr = Object.getOwnPropertySymbols(rr);
        Lr && (pr = pr.filter((function(Lr) {
          return Object.getOwnPropertyDescriptor(rr, Lr).enumerable
        }))), tr.push.apply(tr, pr)
      }
      return tr
    }

    function pt(rr) {
      for (var Lr = 1; Lr < arguments.length; Lr++) {
        var tr = null != arguments[Lr] ? arguments[Lr] : {};
        Lr % 2 ? tt(Object(tr), !0).forEach((function(Lr) {
          st(rr, Lr, tr[Lr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(tr)) : tt(Object(tr)).forEach((function(Lr) {
          Object.defineProperty(rr, Lr, Object.getOwnPropertyDescriptor(tr, Lr))
        }))
      }
      return rr
    }

    function st(rr, Lr, tr) {
      return (Lr = function(rr) {
        var Lr = function(rr, Lr) {
          if ("object" != Lt(rr) || !rr) return rr;
          var tr = rr[Symbol.toPrimitive];
          if (void 0 !== tr) {
            var pr = tr.call(rr, Lr || "default");
            if ("object" != Lt(pr)) return pr;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Lr ? String : Number)(rr)
        }(rr, "string");
        return "symbol" == Lt(Lr) ? Lr : Lr + ""
      }(Lr)) in rr ? Object.defineProperty(rr, Lr, {
        value: tr,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Lr] = tr, rr
    }

    function Kt(rr) {
      var Lr, tr, sr, Kr = rr.element,
        Cr = rr.tooltipEventType,
        br = rr.isActive,
        kr = rr.activeCoordinate,
        Sr = rr.activePayload,
        Rr = rr.offset,
        Nr = rr.activeTooltipIndex,
        yr = rr.tooltipAxisBandSize,
        qr = rr.layout,
        Br = rr.chartName,
        ar = null !== (Lr = Kr.props.cursor) && void 0 !== Lr ? Lr : null === (tr = Kr.type.defaultProps) || void 0 === tr ? void 0 : tr.cursor;
      if (!Kr || !ar || !br || !kr || "ScatterChart" !== Br && "axis" !== Cr) return null;
      var Zr = dL.b;
      if ("ScatterChart" === Br) sr = kr, Zr = VL;
      else if ("BarChart" === Br) sr = function(rr, Lr, tr, pr) {
        var sr = pr / 2;
        return {
          stroke: "none",
          fill: "#ccc",
          x: "horizontal" === rr ? Lr.x - sr : tr.left + .5,
          y: "horizontal" === rr ? tr.top + .5 : Lr.y - sr,
          width: "horizontal" === rr ? pr : tr.width - 1,
          height: "horizontal" === rr ? tr.height - 1 : pr
        }
      }(qr, kr, Rr, yr), Zr = cr.c;
      else if ("radial" === qr) {
        var vr = zL(kr),
          wr = vr.cx,
          xr = vr.cy,
          jr = vr.radius;
        sr = {
          cx: wr,
          cy: xr,
          startAngle: vr.startAngle,
          endAngle: vr.endAngle,
          innerRadius: jr,
          outerRadius: jr
        }, Zr = UL.c
      } else sr = {
        points: rt(qr, kr, Rr)
      }, Zr = dL.b;
      var gr = pt(pt(pt(pt({
        stroke: "#ccc",
        pointerEvents: "none"
      }, Rr), sr), (0, lr.e)(ar, !1)), {}, {
        payload: Sr,
        payloadIndex: Nr,
        className: (0, er.d)("recharts-tooltip-cursor", ar.className)
      });
      return (0, pr.isValidElement)(ar) ? (0, pr.cloneElement)(ar, gr) : (0, pr.createElement)(Zr, gr)
    }
    var Ct = tr(7598),
      bt = ["item"],
      kt = ["children", "className", "width", "height", "style", "compact", "title", "desc"];

    function St(rr) {
      return St = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, St(rr)
    }

    function Rt() {
      return Rt = Object.assign ? Object.assign.bind() : function(rr) {
        for (var Lr = 1; Lr < arguments.length; Lr++) {
          var tr = arguments[Lr];
          for (var pr in tr) Object.prototype.hasOwnProperty.call(tr, pr) && (rr[pr] = tr[pr])
        }
        return rr
      }, Rt.apply(this, arguments)
    }

    function Nt(rr, Lr) {
      return function(rr) {
        if (Array.isArray(rr)) return rr
      }(rr) || function(rr, Lr) {
        var tr = null == rr ? null : "undefined" != typeof Symbol && rr[Symbol.iterator] || rr["@@iterator"];
        if (null != tr) {
          var pr, sr, Kr, Cr, br = [],
            kr = !0,
            Sr = !1;
          try {
            if (Kr = (tr = tr.call(rr)).next, 0 === Lr) {
              if (Object(tr) !== tr) return;
              kr = !1
            } else
              for (; !(kr = (pr = Kr.call(tr)).done) && (br.push(pr.value), br.length !== Lr); kr = !0);
          } catch (rr) {
            Sr = !0, sr = rr
          } finally {
            try {
              if (!kr && null != tr.return && (Cr = tr.return(), Object(Cr) !== Cr)) return
            } finally {
              if (Sr) throw sr
            }
          }
          return br
        }
      }(rr, Lr) || xt(rr, Lr) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function yt(rr, Lr) {
      if (null == rr) return {};
      var tr, pr, sr = function(rr, Lr) {
        if (null == rr) return {};
        var tr = {};
        for (var pr in rr)
          if (Object.prototype.hasOwnProperty.call(rr, pr)) {
            if (Lr.indexOf(pr) >= 0) continue;
            tr[pr] = rr[pr]
          } return tr
      }(rr, Lr);
      if (Object.getOwnPropertySymbols) {
        var Kr = Object.getOwnPropertySymbols(rr);
        for (pr = 0; pr < Kr.length; pr++) tr = Kr[pr], Lr.indexOf(tr) >= 0 || Object.prototype.propertyIsEnumerable.call(rr, tr) && (sr[tr] = rr[tr])
      }
      return sr
    }

    function qt(rr, Lr) {
      for (var tr = 0; tr < Lr.length; tr++) {
        var pr = Lr[tr];
        pr.enumerable = pr.enumerable || !1, pr.configurable = !0, "value" in pr && (pr.writable = !0), Object.defineProperty(rr, ft(pr.key), pr)
      }
    }

    function Bt(rr, Lr, tr) {
      return Lr = Zt(Lr),
        function(rr, Lr) {
          if (Lr && ("object" === St(Lr) || "function" === typeof Lr)) return Lr;
          if (void 0 !== Lr) throw new TypeError("Derived constructors may only return object or undefined");
          return function(rr) {
            if (void 0 === rr) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return rr
          }(rr)
        }(rr, et() ? Reflect.construct(Lr, tr || [], Zt(rr).constructor) : Lr.apply(rr, tr))
    }

    function et() {
      try {
        var rr = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (rr) {}
      return (et = function() {
        return !!rr
      })()
    }

    function Zt(rr) {
      return Zt = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(rr) {
        return rr.__proto__ || Object.getPrototypeOf(rr)
      }, Zt(rr)
    }

    function vt(rr, Lr) {
      return vt = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(rr, Lr) {
        return rr.__proto__ = Lr, rr
      }, vt(rr, Lr)
    }

    function wt(rr) {
      return function(rr) {
        if (Array.isArray(rr)) return jt(rr)
      }(rr) || function(rr) {
        if ("undefined" !== typeof Symbol && null != rr[Symbol.iterator] || null != rr["@@iterator"]) return Array.from(rr)
      }(rr) || xt(rr) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function xt(rr, Lr) {
      if (rr) {
        if ("string" === typeof rr) return jt(rr, Lr);
        var tr = Object.prototype.toString.call(rr).slice(8, -1);
        return "Object" === tr && rr.constructor && (tr = rr.constructor.name), "Map" === tr || "Set" === tr ? Array.from(rr) : "Arguments" === tr || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(tr) ? jt(rr, Lr) : void 0
      }
    }

    function jt(rr, Lr) {
      (null == Lr || Lr > rr.length) && (Lr = rr.length);
      for (var tr = 0, pr = new Array(Lr); tr < Lr; tr++) pr[tr] = rr[tr];
      return pr
    }

    function gt(rr, Lr) {
      var tr = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var pr = Object.getOwnPropertySymbols(rr);
        Lr && (pr = pr.filter((function(Lr) {
          return Object.getOwnPropertyDescriptor(rr, Lr).enumerable
        }))), tr.push.apply(tr, pr)
      }
      return tr
    }

    function ct(rr) {
      for (var Lr = 1; Lr < arguments.length; Lr++) {
        var tr = null != arguments[Lr] ? arguments[Lr] : {};
        Lr % 2 ? gt(Object(tr), !0).forEach((function(Lr) {
          lt(rr, Lr, tr[Lr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(tr)) : gt(Object(tr)).forEach((function(Lr) {
          Object.defineProperty(rr, Lr, Object.getOwnPropertyDescriptor(tr, Lr))
        }))
      }
      return rr
    }

    function lt(rr, Lr, tr) {
      return (Lr = ft(Lr)) in rr ? Object.defineProperty(rr, Lr, {
        value: tr,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Lr] = tr, rr
    }

    function ft(rr) {
      var Lr = function(rr, Lr) {
        if ("object" != St(rr) || !rr) return rr;
        var tr = rr[Symbol.toPrimitive];
        if (void 0 !== tr) {
          var pr = tr.call(rr, Lr || "default");
          if ("object" != St(pr)) return pr;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Lr ? String : Number)(rr)
      }(rr, "string");
      return "symbol" == St(Lr) ? Lr : Lr + ""
    }
    var ut = {
        xAxis: ["bottom", "top"],
        yAxis: ["left", "right"]
      },
      Ht = {
        width: "100%",
        height: "100%"
      },
      Et = {
        x: 0,
        y: 0
      };

    function Yt(rr) {
      return rr
    }
    var Ft = function(rr, Lr) {
      var tr = Lr.graphicalItems,
        pr = Lr.dataStartIndex,
        sr = Lr.dataEndIndex,
        Kr = (null !== tr && void 0 !== tr ? tr : []).reduce((function(rr, Lr) {
          var tr = Lr.props.data;
          return tr && tr.length ? [].concat(wt(rr), wt(tr)) : rr
        }), []);
      return Kr.length > 0 ? Kr : rr && rr.length && (0, Er.w)(pr) && (0, Er.w)(sr) ? rr.slice(pr, sr + 1) : []
    };

    function it(rr) {
      return "number" === rr ? [0, "auto"] : void 0
    }
    var nt = function(rr, Lr, tr, pr) {
        var sr = rr.graphicalItems,
          Kr = rr.tooltipAxis,
          Cr = Ft(Lr, rr);
        return tr < 0 || !sr || !sr.length || tr >= Cr.length ? null : sr.reduce((function(sr, br) {
          var kr, Sr, Rr = null !== (kr = br.props.data) && void 0 !== kr ? kr : Lr;
          if (Rr && rr.dataStartIndex + rr.dataEndIndex !== 0 && rr.dataEndIndex - rr.dataStartIndex >= tr && (Rr = Rr.slice(rr.dataStartIndex, rr.dataEndIndex + 1)), Kr.dataKey && !Kr.allowDuplicatedCategory) {
            var Nr = void 0 === Rr ? Cr : Rr;
            Sr = (0, Er.c)(Nr, Kr.dataKey, pr)
          } else Sr = Rr && Rr[tr] || Cr[tr];
          return Sr ? [].concat(wt(sr), [(0, Hr.kb)(br, Sr)]) : sr
        }), [])
      },
      Dt = function(rr, Lr, tr, pr) {
        var sr = pr || {
            x: rr.chartX,
            y: rr.chartY
          },
          Kr = function(rr, Lr) {
            return "horizontal" === Lr ? rr.x : "vertical" === Lr ? rr.y : "centric" === Lr ? rr.angle : rr.radius
          }(sr, tr),
          Cr = rr.orderedTooltipTicks,
          br = rr.tooltipAxis,
          kr = rr.tooltipTicks,
          Sr = (0, Hr.i)(Kr, Cr, kr, br);
        if (Sr >= 0 && kr) {
          var Rr = kr[Sr] && kr[Sr].value,
            Nr = nt(rr, Lr, Sr, Rr),
            yr = function(rr, Lr, tr, pr) {
              var sr = Lr.find((function(rr) {
                return rr && rr.index === tr
              }));
              if (sr) {
                if ("horizontal" === rr) return {
                  x: sr.coordinate,
                  y: pr.y
                };
                if ("vertical" === rr) return {
                  x: pr.x,
                  y: sr.coordinate
                };
                if ("centric" === rr) {
                  var Kr = sr.coordinate,
                    Cr = pr.radius;
                  return ct(ct(ct({}, pr), (0, YL.i)(pr.cx, pr.cy, Cr, Kr)), {}, {
                    angle: Kr,
                    radius: Cr
                  })
                }
                var br = sr.coordinate,
                  kr = pr.angle;
                return ct(ct(ct({}, pr), (0, YL.i)(pr.cx, pr.cy, br, kr)), {}, {
                  angle: kr,
                  radius: br
                })
              }
              return Et
            }(tr, Cr, Sr, sr);
          return {
            activeTooltipIndex: Sr,
            activeLabel: Rr,
            activePayload: Nr,
            activeCoordinate: yr
          }
        }
        return null
      },
      Tt = function(rr, Lr) {
        var tr = Lr.axes,
          pr = Lr.graphicalItems,
          sr = Lr.axisType,
          Cr = Lr.axisIdKey,
          br = Lr.stackGroups,
          kr = Lr.dataStartIndex,
          Rr = Lr.dataEndIndex,
          Nr = rr.layout,
          yr = rr.children,
          qr = rr.stackOffset,
          Br = (0, Hr.pb)(Nr, sr);
        return tr.reduce((function(Lr, tr) {
          var ar, er = void 0 !== tr.type.defaultProps ? ct(ct({}, tr.type.defaultProps), tr.props) : tr.props,
            Zr = er.type,
            vr = er.dataKey,
            wr = er.allowDataOverflow,
            xr = er.allowDuplicatedCategory,
            jr = er.scale,
            gr = er.ticks,
            cr = er.includeHidden,
            lr = er[Cr];
          if (Lr[lr]) return Lr;
          var fr, ur, Yr, Fr = Ft(rr.data, {
              graphicalItems: pr.filter((function(rr) {
                var Lr;
                return (Cr in rr.props ? rr.props[Cr] : null === (Lr = rr.type.defaultProps) || void 0 === Lr ? void 0 : Lr[Cr]) === lr
              })),
              dataStartIndex: kr,
              dataEndIndex: Rr
            }),
            ir = Fr.length;
          (function(rr, Lr, tr) {
            if ("number" === tr && !0 === Lr && Array.isArray(rr)) {
              var pr = null === rr || void 0 === rr ? void 0 : rr[0],
                sr = null === rr || void 0 === rr ? void 0 : rr[1];
              if (pr && sr && (0, Er.w)(pr) && (0, Er.w)(sr)) return !0
            }
            return !1
          })(er.domain, wr, Zr) && (fr = (0, Hr.Bb)(er.domain, null, wr), !Br || "number" !== Zr && "auto" === jr || (Yr = (0, Hr.N)(Fr, vr, "category")));
          var nr = it(Zr);
          if (!fr || 0 === fr.length) {
            var Dr, Tr = null !== (Dr = er.domain) && void 0 !== Dr ? Dr : nr;
            if (vr) {
              if (fr = (0, Hr.N)(Fr, vr, Zr), "category" === Zr && Br) {
                var Jr = (0, Er.m)(fr);
                xr && Jr ? (ur = fr, fr = Sr()(0, ir)) : xr || (fr = (0, Hr.sb)(Tr, fr, tr).reduce((function(rr, Lr) {
                  return rr.indexOf(Lr) >= 0 ? rr : [].concat(wt(rr), [Lr])
                }), []))
              } else if ("category" === Zr) fr = xr ? fr.filter((function(rr) {
                return "" !== rr && !Kr()(rr)
              })) : (0, Hr.sb)(Tr, fr, tr).reduce((function(rr, Lr) {
                return rr.indexOf(Lr) >= 0 || "" === Lr || Kr()(Lr) ? rr : [].concat(wt(rr), [Lr])
              }), []);
              else if ("number" === Zr) {
                var Wr = (0, Hr.vb)(Fr, pr.filter((function(rr) {
                  var Lr, tr, pr = Cr in rr.props ? rr.props[Cr] : null === (Lr = rr.type.defaultProps) || void 0 === Lr ? void 0 : Lr[Cr],
                    sr = "hide" in rr.props ? rr.props.hide : null === (tr = rr.type.defaultProps) || void 0 === tr ? void 0 : tr.hide;
                  return pr === lr && (cr || !sr)
                })), vr, sr, Nr);
                Wr && (fr = Wr)
              }!Br || "number" !== Zr && "auto" === jr || (Yr = (0, Hr.N)(Fr, vr, "category"))
            } else fr = Br ? Sr()(0, ir) : br && br[lr] && br[lr].hasStack && "number" === Zr ? "expand" === qr ? [0, 1] : (0, Hr.T)(br[lr].stackGroups, kr, Rr) : (0, Hr.R)(Fr, pr.filter((function(rr) {
              var Lr = Cr in rr.props ? rr.props[Cr] : rr.type.defaultProps[Cr],
                tr = "hide" in rr.props ? rr.props.hide : rr.type.defaultProps.hide;
              return Lr === lr && (cr || !tr)
            })), Zr, Nr, !0);
            if ("number" === Zr) fr = EL(yr, fr, lr, sr, gr), Tr && (fr = (0, Hr.Bb)(Tr, fr, wr));
            else if ("category" === Zr && Tr) {
              var Pr = Tr;
              fr.every((function(rr) {
                return Pr.indexOf(rr) >= 0
              })) && (fr = Pr)
            }
          }
          return ct(ct({}, Lr), {}, lt({}, lr, ct(ct({}, er), {}, {
            axisType: sr,
            domain: fr,
            categoricalDomain: Yr,
            duplicateDomain: ur,
            originalDomain: null !== (ar = er.domain) && void 0 !== ar ? ar : nr,
            isCategorical: Br,
            layout: Nr
          })))
        }), {})
      },
      Jt = function(rr, Lr) {
        var tr = Lr.axisType,
          pr = void 0 === tr ? "xAxis" : tr,
          sr = Lr.AxisComp,
          Kr = Lr.graphicalItems,
          Cr = Lr.stackGroups,
          br = Lr.dataStartIndex,
          kr = Lr.dataEndIndex,
          Rr = rr.children,
          yr = "".concat(pr, "Id"),
          qr = (0, lr.g)(Rr, sr),
          Br = {};
        return qr && qr.length ? Br = Tt(rr, {
          axes: qr,
          graphicalItems: Kr,
          axisType: pr,
          axisIdKey: yr,
          stackGroups: Cr,
          dataStartIndex: br,
          dataEndIndex: kr
        }) : Kr && Kr.length && (Br = function(rr, Lr) {
          var tr = Lr.graphicalItems,
            pr = Lr.Axis,
            sr = Lr.axisType,
            Kr = Lr.axisIdKey,
            Cr = Lr.stackGroups,
            br = Lr.dataStartIndex,
            kr = Lr.dataEndIndex,
            Rr = rr.layout,
            yr = rr.children,
            qr = Ft(rr.data, {
              graphicalItems: tr,
              dataStartIndex: br,
              dataEndIndex: kr
            }),
            Br = qr.length,
            ar = (0, Hr.pb)(Rr, sr),
            er = -1;
          return tr.reduce((function(rr, Lr) {
            var Zr, vr = (void 0 !== Lr.type.defaultProps ? ct(ct({}, Lr.type.defaultProps), Lr.props) : Lr.props)[Kr],
              wr = it("number");
            return rr[vr] ? rr : (er++, ar ? Zr = Sr()(0, Br) : Cr && Cr[vr] && Cr[vr].hasStack ? (Zr = (0, Hr.T)(Cr[vr].stackGroups, br, kr), Zr = EL(yr, Zr, vr, sr)) : (Zr = (0, Hr.Bb)(wr, (0, Hr.R)(qr, tr.filter((function(rr) {
              var Lr, tr, pr = Kr in rr.props ? rr.props[Kr] : null === (Lr = rr.type.defaultProps) || void 0 === Lr ? void 0 : Lr[Kr],
                sr = "hide" in rr.props ? rr.props.hide : null === (tr = rr.type.defaultProps) || void 0 === tr ? void 0 : tr.hide;
              return pr === vr && !sr
            })), "number", Rr), pr.defaultProps.allowDataOverflow), Zr = EL(yr, Zr, vr, sr)), ct(ct({}, rr), {}, lt({}, vr, ct(ct({
              axisType: sr
            }, pr.defaultProps), {}, {
              hide: !0,
              orientation: Nr()(ut, "".concat(sr, ".").concat(er % 2), null),
              domain: Zr,
              originalDomain: wr,
              isCategorical: ar,
              layout: Rr
            }))))
          }), {})
        }(rr, {
          Axis: sr,
          graphicalItems: Kr,
          axisType: pr,
          axisIdKey: yr,
          stackGroups: Cr,
          dataStartIndex: br,
          dataEndIndex: kr
        })), Br
      },
      Wt = function(rr) {
        var Lr = rr.children,
          tr = rr.defaultShowTooltip,
          pr = (0, lr.k)(Lr, mr),
          sr = 0,
          Kr = 0;
        return rr.data && 0 !== rr.data.length && (Kr = rr.data.length - 1), pr && pr.props && (pr.props.startIndex >= 0 && (sr = pr.props.startIndex), pr.props.endIndex >= 0 && (Kr = pr.props.endIndex)), {
          chartX: 0,
          chartY: 0,
          dataStartIndex: sr,
          dataEndIndex: Kr,
          activeTooltipIndex: -1,
          isTooltipActive: Boolean(tr)
        }
      },
      Pt = function(rr) {
        return "horizontal" === rr ? {
          numericAxisName: "yAxis",
          cateAxisName: "xAxis"
        } : "vertical" === rr ? {
          numericAxisName: "xAxis",
          cateAxisName: "yAxis"
        } : "centric" === rr ? {
          numericAxisName: "radiusAxis",
          cateAxisName: "angleAxis"
        } : {
          numericAxisName: "angleAxis",
          cateAxisName: "radiusAxis"
        }
      },
      ot = function(rr, Lr) {
        return "xAxis" === Lr ? rr[Lr].width : "yAxis" === Lr ? rr[Lr].height : void 0
      },
      Ot = function(rr) {
        var Lr = rr.chartName,
          tr = rr.GraphicalChild,
          sr = rr.defaultTooltipEventType,
          Cr = void 0 === sr ? "axis" : sr,
          kr = rr.validateTooltipEventTypes,
          Sr = void 0 === kr ? ["axis"] : kr,
          Rr = rr.axisComponents,
          yr = rr.legendContent,
          Br = rr.formatAxisMap,
          fr = rr.defaultProps,
          ur = function(rr, Lr) {
            var tr = Lr.graphicalItems,
              pr = Lr.stackGroups,
              sr = Lr.offset,
              Cr = Lr.updateId,
              br = Lr.dataStartIndex,
              kr = Lr.dataEndIndex,
              Sr = rr.barSize,
              Nr = rr.layout,
              yr = rr.barGap,
              qr = rr.barCategoryGap,
              Br = rr.maxBarSize,
              ar = Pt(Nr),
              er = ar.numericAxisName,
              vr = ar.cateAxisName,
              wr = function(rr) {
                return !(!rr || !rr.length) && rr.some((function(rr) {
                  var Lr = (0, lr.l)(rr && rr.type);
                  return Lr && Lr.indexOf("Bar") >= 0
                }))
              }(tr),
              xr = [];
            return tr.forEach((function(tr, ar) {
              var jr = Ft(rr.data, {
                  graphicalItems: [tr],
                  dataStartIndex: br,
                  dataEndIndex: kr
                }),
                gr = void 0 !== tr.type.defaultProps ? ct(ct({}, tr.type.defaultProps), tr.props) : tr.props,
                cr = gr.dataKey,
                fr = gr.maxBarSize,
                ur = gr["".concat(er, "Id")],
                Er = gr["".concat(vr, "Id")],
                Yr = Rr.reduce((function(rr, tr) {
                  var pr = Lr["".concat(tr.axisType, "Map")],
                    sr = gr["".concat(tr.axisType, "Id")];
                  pr && pr[sr] || "zAxis" === tr.axisType || (0, Zr.d)(!1);
                  var Kr = pr[sr];
                  return ct(ct({}, rr), {}, lt(lt({}, tr.axisType, Kr), "".concat(tr.axisType, "Ticks"), (0, Hr.db)(Kr)))
                }), {}),
                Fr = Yr[vr],
                ir = Yr["".concat(vr, "Ticks")],
                nr = pr && pr[ur] && pr[ur].hasStack && (0, Hr.bb)(tr, pr[ur].stackGroups),
                Dr = (0, lr.l)(tr.type).indexOf("Bar") >= 0,
                Tr = (0, Hr.u)(Fr, ir),
                Jr = [],
                Wr = wr && (0, Hr.A)({
                  barSize: Sr,
                  stackGroups: pr,
                  totalSize: ot(Yr, vr)
                });
              if (Dr) {
                var Pr, or, Or = Kr()(fr) ? Br : fr,
                  Ar = null !== (Pr = null !== (or = (0, Hr.u)(Fr, ir, !0)) && void 0 !== or ? or : Or) && void 0 !== Pr ? Pr : 0;
                Jr = (0, Hr.w)({
                  barGap: yr,
                  barCategoryGap: qr,
                  bandSize: Ar !== Tr ? Ar : Tr,
                  sizeList: Wr[Er],
                  maxBarSize: Or
                }), Ar !== Tr && (Jr = Jr.map((function(rr) {
                  return ct(ct({}, rr), {}, {
                    position: ct(ct({}, rr.position), {}, {
                      offset: rr.position.offset - Ar / 2
                    })
                  })
                })))
              }
              var dr = tr && tr.type && tr.type.getComposedData;
              dr && xr.push({
                props: ct(ct({}, dr(ct(ct({}, Yr), {}, {
                  displayedData: jr,
                  props: rr,
                  dataKey: cr,
                  item: tr,
                  bandSize: Tr,
                  barPosition: Jr,
                  offset: sr,
                  stackedData: nr,
                  layout: Nr,
                  dataStartIndex: br,
                  dataEndIndex: kr
                }))), {}, lt(lt(lt({
                  key: tr.key || "item-".concat(ar)
                }, er, Yr[er]), vr, Yr[vr]), "animationId", Cr)),
                childIndex: (0, lr.w)(tr, rr.children),
                item: tr
              })
            })), xr
          },
          Yr = function(rr, pr) {
            var sr = rr.props,
              Kr = rr.dataStartIndex,
              Cr = rr.dataEndIndex,
              br = rr.updateId;
            if (!(0, lr.B)({
                props: sr
              })) return null;
            var kr = sr.children,
              Sr = sr.layout,
              yr = sr.stackOffset,
              ar = sr.data,
              er = sr.reverseStackOrder,
              Zr = Pt(Sr),
              vr = Zr.numericAxisName,
              wr = Zr.cateAxisName,
              xr = (0, lr.g)(kr, tr),
              gr = (0, Hr._)(ar, xr, "".concat(vr, "Id"), "".concat(wr, "Id"), yr, er),
              cr = Rr.reduce((function(rr, Lr) {
                var tr = "".concat(Lr.axisType, "Map");
                return ct(ct({}, rr), {}, lt({}, tr, Jt(sr, ct(ct({}, Lr), {}, {
                  graphicalItems: xr,
                  stackGroups: Lr.axisType === vr && gr,
                  dataStartIndex: Kr,
                  dataEndIndex: Cr
                }))))
              }), {}),
              fr = function(rr, Lr) {
                var tr = rr.props,
                  pr = rr.graphicalItems,
                  sr = rr.xAxisMap,
                  Kr = void 0 === sr ? {} : sr,
                  Cr = rr.yAxisMap,
                  br = void 0 === Cr ? {} : Cr,
                  kr = tr.width,
                  Sr = tr.height,
                  Rr = tr.children,
                  yr = tr.margin || {},
                  qr = (0, lr.k)(Rr, mr),
                  Br = (0, lr.k)(Rr, jr.e),
                  ar = Object.keys(br).reduce((function(rr, Lr) {
                    var tr = br[Lr],
                      pr = tr.orientation;
                    return tr.mirror || tr.hide ? rr : ct(ct({}, rr), {}, lt({}, pr, rr[pr] + tr.width))
                  }), {
                    left: yr.left || 0,
                    right: yr.right || 0
                  }),
                  er = Object.keys(Kr).reduce((function(rr, Lr) {
                    var tr = Kr[Lr],
                      pr = tr.orientation;
                    return tr.mirror || tr.hide ? rr : ct(ct({}, rr), {}, lt({}, pr, Nr()(rr, "".concat(pr)) + tr.height))
                  }), {
                    top: yr.top || 0,
                    bottom: yr.bottom || 0
                  }),
                  Zr = ct(ct({}, er), ar),
                  vr = Zr.bottom;
                qr && (Zr.bottom += qr.props.height || mr.defaultProps.height), Br && Lr && (Zr = (0, Hr.e)(Zr, pr, tr, Lr));
                var wr = kr - Zr.left - Zr.right,
                  xr = Sr - Zr.top - Zr.bottom;
                return ct(ct({
                  brushBottom: vr
                }, Zr), {}, {
                  width: Math.max(wr, 0),
                  height: Math.max(xr, 0)
                })
              }(ct(ct({}, cr), {}, {
                props: sr,
                graphicalItems: xr
              }), null === pr || void 0 === pr ? void 0 : pr.legendBBox);
            Object.keys(cr).forEach((function(rr) {
              cr[rr] = Br(sr, cr[rr], fr, rr.replace("Map", ""), Lr)
            }));
            var Yr = function(rr) {
                var Lr = (0, Er.e)(rr),
                  tr = (0, Hr.db)(Lr, !1, !0);
                return {
                  tooltipTicks: tr,
                  orderedTooltipTicks: qr()(tr, (function(rr) {
                    return rr.coordinate
                  })),
                  tooltipAxis: Lr,
                  tooltipAxisBandSize: (0, Hr.u)(Lr, tr)
                }
              }(cr["".concat(wr, "Map")]),
              Fr = ur(sr, ct(ct({}, cr), {}, {
                dataStartIndex: Kr,
                dataEndIndex: Cr,
                updateId: br,
                graphicalItems: xr,
                stackGroups: gr,
                offset: fr
              }));
            return ct(ct({
              formattedGraphicalItems: Fr,
              graphicalItems: xr,
              offset: fr,
              stackGroups: gr
            }, Yr), cr)
          },
          Fr = function(rr) {
            function tr(rr) {
              var sr, Cr, kr;
              return function(rr, Lr) {
                if (!(rr instanceof Lr)) throw new TypeError("Cannot call a class as a function")
              }(this, tr), lt(kr = Bt(this, tr, [rr]), "eventEmitterSymbol", Symbol("rechartsEventEmitter")), lt(kr, "accessibilityManager", new OL), lt(kr, "handleLegendBBoxUpdate", (function(rr) {
                if (rr) {
                  var Lr = kr.state,
                    tr = Lr.dataStartIndex,
                    pr = Lr.dataEndIndex,
                    sr = Lr.updateId;
                  kr.setState(ct({
                    legendBBox: rr
                  }, Yr({
                    props: kr.props,
                    dataStartIndex: tr,
                    dataEndIndex: pr,
                    updateId: sr
                  }, ct(ct({}, kr.state), {}, {
                    legendBBox: rr
                  }))))
                }
              })), lt(kr, "handleReceiveSyncEvent", (function(rr, Lr, tr) {
                if (kr.props.syncId === rr) {
                  if (tr === kr.eventEmitterSymbol && "function" !== typeof kr.props.syncMethod) return;
                  kr.applySyncEvent(Lr)
                }
              })), lt(kr, "handleBrushChange", (function(rr) {
                var Lr = rr.startIndex,
                  tr = rr.endIndex;
                if (Lr !== kr.state.dataStartIndex || tr !== kr.state.dataEndIndex) {
                  var pr = kr.state.updateId;
                  kr.setState((function() {
                    return ct({
                      dataStartIndex: Lr,
                      dataEndIndex: tr
                    }, Yr({
                      props: kr.props,
                      dataStartIndex: Lr,
                      dataEndIndex: tr,
                      updateId: pr
                    }, kr.state))
                  })), kr.triggerSyncEvent({
                    dataStartIndex: Lr,
                    dataEndIndex: tr
                  })
                }
              })), lt(kr, "handleMouseEnter", (function(rr) {
                var Lr = kr.getMouseInfo(rr);
                if (Lr) {
                  var tr = ct(ct({}, Lr), {}, {
                    isTooltipActive: !0
                  });
                  kr.setState(tr), kr.triggerSyncEvent(tr);
                  var pr = kr.props.onMouseEnter;
                  br()(pr) && pr(tr, rr)
                }
              })), lt(kr, "triggeredAfterMouseMove", (function(rr) {
                var Lr = kr.getMouseInfo(rr),
                  tr = Lr ? ct(ct({}, Lr), {}, {
                    isTooltipActive: !0
                  }) : {
                    isTooltipActive: !1
                  };
                kr.setState(tr), kr.triggerSyncEvent(tr);
                var pr = kr.props.onMouseMove;
                br()(pr) && pr(tr, rr)
              })), lt(kr, "handleItemMouseEnter", (function(rr) {
                kr.setState((function() {
                  return {
                    isTooltipActive: !0,
                    activeItem: rr,
                    activePayload: rr.tooltipPayload,
                    activeCoordinate: rr.tooltipPosition || {
                      x: rr.cx,
                      y: rr.cy
                    }
                  }
                }))
              })), lt(kr, "handleItemMouseLeave", (function() {
                kr.setState((function() {
                  return {
                    isTooltipActive: !1
                  }
                }))
              })), lt(kr, "handleMouseMove", (function(rr) {
                rr.persist(), kr.throttleTriggeredAfterMouseMove(rr)
              })), lt(kr, "handleMouseLeave", (function(rr) {
                kr.throttleTriggeredAfterMouseMove.cancel();
                var Lr = {
                  isTooltipActive: !1
                };
                kr.setState(Lr), kr.triggerSyncEvent(Lr);
                var tr = kr.props.onMouseLeave;
                br()(tr) && tr(Lr, rr)
              })), lt(kr, "handleOuterEvent", (function(rr) {
                var Lr, tr = (0, lr.o)(rr),
                  pr = Nr()(kr.props, "".concat(tr));
                tr && br()(pr) && pr(null !== (Lr = /.*touch.*/i.test(tr) ? kr.getMouseInfo(rr.changedTouches[0]) : kr.getMouseInfo(rr)) && void 0 !== Lr ? Lr : {}, rr)
              })), lt(kr, "handleClick", (function(rr) {
                var Lr = kr.getMouseInfo(rr);
                if (Lr) {
                  var tr = ct(ct({}, Lr), {}, {
                    isTooltipActive: !0
                  });
                  kr.setState(tr), kr.triggerSyncEvent(tr);
                  var pr = kr.props.onClick;
                  br()(pr) && pr(tr, rr)
                }
              })), lt(kr, "handleMouseDown", (function(rr) {
                var Lr = kr.props.onMouseDown;
                br()(Lr) && Lr(kr.getMouseInfo(rr), rr)
              })), lt(kr, "handleMouseUp", (function(rr) {
                var Lr = kr.props.onMouseUp;
                br()(Lr) && Lr(kr.getMouseInfo(rr), rr)
              })), lt(kr, "handleTouchMove", (function(rr) {
                null != rr.changedTouches && rr.changedTouches.length > 0 && kr.throttleTriggeredAfterMouseMove(rr.changedTouches[0])
              })), lt(kr, "handleTouchStart", (function(rr) {
                null != rr.changedTouches && rr.changedTouches.length > 0 && kr.handleMouseDown(rr.changedTouches[0])
              })), lt(kr, "handleTouchEnd", (function(rr) {
                null != rr.changedTouches && rr.changedTouches.length > 0 && kr.handleMouseUp(rr.changedTouches[0])
              })), lt(kr, "handleDoubleClick", (function(rr) {
                var Lr = kr.props.onDoubleClick;
                br()(Lr) && Lr(kr.getMouseInfo(rr), rr)
              })), lt(kr, "handleContextMenu", (function(rr) {
                var Lr = kr.props.onContextMenu;
                br()(Lr) && Lr(kr.getMouseInfo(rr), rr)
              })), lt(kr, "triggerSyncEvent", (function(rr) {
                void 0 !== kr.props.syncId && nL.emit(DL, kr.props.syncId, rr, kr.eventEmitterSymbol)
              })), lt(kr, "applySyncEvent", (function(rr) {
                var Lr = kr.props,
                  tr = Lr.layout,
                  pr = Lr.syncMethod,
                  sr = kr.state.updateId,
                  Kr = rr.dataStartIndex,
                  Cr = rr.dataEndIndex;
                if (void 0 !== rr.dataStartIndex || void 0 !== rr.dataEndIndex) kr.setState(ct({
                  dataStartIndex: Kr,
                  dataEndIndex: Cr
                }, Yr({
                  props: kr.props,
                  dataStartIndex: Kr,
                  dataEndIndex: Cr,
                  updateId: sr
                }, kr.state)));
                else if (void 0 !== rr.activeTooltipIndex) {
                  var br = rr.chartX,
                    Sr = rr.chartY,
                    Rr = rr.activeTooltipIndex,
                    Nr = kr.state,
                    yr = Nr.offset,
                    qr = Nr.tooltipTicks;
                  if (!yr) return;
                  if ("function" === typeof pr) Rr = pr(qr, rr);
                  else if ("value" === pr) {
                    Rr = -1;
                    for (var Br = 0; Br < qr.length; Br++)
                      if (qr[Br].value === rr.activeLabel) {
                        Rr = Br;
                        break
                      }
                  }
                  var ar = ct(ct({}, yr), {}, {
                      x: yr.left,
                      y: yr.top
                    }),
                    er = Math.min(br, ar.x + ar.width),
                    Zr = Math.min(Sr, ar.y + ar.height),
                    vr = qr[Rr] && qr[Rr].value,
                    wr = nt(kr.state, kr.props.data, Rr),
                    xr = qr[Rr] ? {
                      x: "horizontal" === tr ? qr[Rr].coordinate : er,
                      y: "horizontal" === tr ? Zr : qr[Rr].coordinate
                    } : Et;
                  kr.setState(ct(ct({}, rr), {}, {
                    activeLabel: vr,
                    activeCoordinate: xr,
                    activePayload: wr,
                    activeTooltipIndex: Rr
                  }))
                } else kr.setState(rr)
              })), lt(kr, "renderCursor", (function(rr) {
                var tr, sr = kr.state,
                  Kr = sr.isTooltipActive,
                  Cr = sr.activeCoordinate,
                  br = sr.activePayload,
                  Sr = sr.offset,
                  Rr = sr.activeTooltipIndex,
                  Nr = sr.tooltipAxisBandSize,
                  yr = kr.getTooltipEventType(),
                  qr = null !== (tr = rr.props.active) && void 0 !== tr ? tr : Kr,
                  Br = kr.props.layout,
                  ar = rr.key || "_recharts-cursor";
                return pr.createElement(Kt, {
                  key: ar,
                  activeCoordinate: Cr,
                  activePayload: br,
                  activeTooltipIndex: Rr,
                  chartName: Lr,
                  element: rr,
                  isActive: qr,
                  layout: Br,
                  offset: Sr,
                  tooltipAxisBandSize: Nr,
                  tooltipEventType: yr
                })
              })), lt(kr, "renderPolarAxis", (function(rr, Lr, tr) {
                var sr = Nr()(rr, "type.axisType"),
                  Kr = Nr()(kr.state, "".concat(sr, "Map")),
                  Cr = rr.type.defaultProps,
                  br = void 0 !== Cr ? ct(ct({}, Cr), rr.props) : rr.props,
                  Sr = Kr && Kr[br["".concat(sr, "Id")]];
                return (0, pr.cloneElement)(rr, ct(ct({}, Sr), {}, {
                  className: (0, er.d)(sr, Sr.className),
                  key: rr.key || "".concat(Lr, "-").concat(tr),
                  ticks: (0, Hr.db)(Sr, !0)
                }))
              })), lt(kr, "renderPolarGrid", (function(rr) {
                var Lr = rr.props,
                  tr = Lr.radialLines,
                  sr = Lr.polarAngles,
                  Kr = Lr.polarRadius,
                  Cr = kr.state,
                  br = Cr.radiusAxisMap,
                  Sr = Cr.angleAxisMap,
                  Rr = (0, Er.e)(br),
                  Nr = (0, Er.e)(Sr),
                  yr = Nr.cx,
                  qr = Nr.cy,
                  Br = Nr.innerRadius,
                  ar = Nr.outerRadius;
                return (0, pr.cloneElement)(rr, {
                  polarAngles: Array.isArray(sr) ? sr : (0, Hr.db)(Nr, !0).map((function(rr) {
                    return rr.coordinate
                  })),
                  polarRadius: Array.isArray(Kr) ? Kr : (0, Hr.db)(Rr, !0).map((function(rr) {
                    return rr.coordinate
                  })),
                  cx: yr,
                  cy: qr,
                  innerRadius: Br,
                  outerRadius: ar,
                  key: rr.key || "polar-grid",
                  radialLines: tr
                })
              })), lt(kr, "renderLegend", (function() {
                var rr = kr.state.formattedGraphicalItems,
                  Lr = kr.props,
                  tr = Lr.children,
                  sr = Lr.width,
                  Kr = Lr.height,
                  Cr = kr.props.margin || {},
                  br = sr - (Cr.left || 0) - (Cr.right || 0),
                  Sr = (0, Qr.b)({
                    children: tr,
                    formattedGraphicalItems: rr,
                    legendWidth: br,
                    legendContent: yr
                  });
                if (!Sr) return null;
                var Rr = Sr.item,
                  Nr = yt(Sr, bt);
                return (0, pr.cloneElement)(Rr, ct(ct({}, Nr), {}, {
                  chartWidth: sr,
                  chartHeight: Kr,
                  margin: Cr,
                  onBBoxUpdate: kr.handleLegendBBoxUpdate
                }))
              })), lt(kr, "renderTooltip", (function() {
                var rr, Lr = kr.props,
                  tr = Lr.children,
                  sr = Lr.accessibilityLayer,
                  Kr = (0, lr.k)(tr, xr.e);
                if (!Kr) return null;
                var Cr = kr.state,
                  br = Cr.isTooltipActive,
                  Sr = Cr.activeCoordinate,
                  Rr = Cr.activePayload,
                  Nr = Cr.activeLabel,
                  yr = Cr.offset,
                  qr = null !== (rr = Kr.props.active) && void 0 !== rr ? rr : br;
                return (0, pr.cloneElement)(Kr, {
                  viewBox: ct(ct({}, yr), {}, {
                    x: yr.left,
                    y: yr.top
                  }),
                  active: qr,
                  label: Nr,
                  payload: qr ? Rr : [],
                  coordinate: Sr,
                  accessibilityLayer: sr
                })
              })), lt(kr, "renderBrush", (function(rr) {
                var Lr = kr.props,
                  tr = Lr.margin,
                  sr = Lr.data,
                  Kr = kr.state,
                  Cr = Kr.offset,
                  br = Kr.dataStartIndex,
                  Sr = Kr.dataEndIndex,
                  Rr = Kr.updateId;
                return (0, pr.cloneElement)(rr, {
                  key: rr.key || "_recharts-brush",
                  onChange: (0, Hr.o)(kr.handleBrushChange, rr.props.onChange),
                  data: sr,
                  x: (0, Er.w)(rr.props.x) ? rr.props.x : Cr.left,
                  y: (0, Er.w)(rr.props.y) ? rr.props.y : Cr.top + Cr.height + Cr.brushBottom - (tr.bottom || 0),
                  width: (0, Er.w)(rr.props.width) ? rr.props.width : Cr.width,
                  startIndex: br,
                  endIndex: Sr,
                  updateId: "brush-".concat(Rr)
                })
              })), lt(kr, "renderReferenceElement", (function(rr, Lr, tr) {
                if (!rr) return null;
                var sr = kr.clipPathId,
                  Kr = kr.state,
                  Cr = Kr.xAxisMap,
                  br = Kr.yAxisMap,
                  Sr = Kr.offset,
                  Rr = rr.type.defaultProps || {},
                  Nr = rr.props,
                  yr = Nr.xAxisId,
                  qr = void 0 === yr ? Rr.xAxisId : yr,
                  Br = Nr.yAxisId,
                  ar = void 0 === Br ? Rr.yAxisId : Br;
                return (0, pr.cloneElement)(rr, {
                  key: rr.key || "".concat(Lr, "-").concat(tr),
                  xAxis: Cr[qr],
                  yAxis: br[ar],
                  viewBox: {
                    x: Sr.left,
                    y: Sr.top,
                    width: Sr.width,
                    height: Sr.height
                  },
                  clipPathId: sr
                })
              })), lt(kr, "renderActivePoints", (function(rr) {
                var Lr = rr.item,
                  pr = rr.activePoint,
                  sr = rr.basePoint,
                  Kr = rr.childIndex,
                  Cr = rr.isRange,
                  br = [],
                  kr = Lr.props.key,
                  Sr = void 0 !== Lr.item.type.defaultProps ? ct(ct({}, Lr.item.type.defaultProps), Lr.item.props) : Lr.item.props,
                  Rr = Sr.activeDot,
                  Nr = ct(ct({
                    index: Kr,
                    dataKey: Sr.dataKey,
                    cx: pr.x,
                    cy: pr.y,
                    r: 4,
                    fill: (0, Hr.W)(Lr.item),
                    strokeWidth: 2,
                    stroke: "#fff",
                    payload: pr.payload,
                    value: pr.value
                  }, (0, lr.e)(Rr, !1)), (0, TL.i)(Rr));
                return br.push(tr.renderActiveDot(Rr, Nr, "".concat(kr, "-activePoint-").concat(Kr))), sr ? br.push(tr.renderActiveDot(Rr, ct(ct({}, Nr), {}, {
                  cx: sr.x,
                  cy: sr.y
                }), "".concat(kr, "-basePoint-").concat(Kr))) : Cr && br.push(null), br
              })), lt(kr, "renderGraphicChild", (function(rr, Lr, tr) {
                var sr = kr.filterFormatItem(rr, Lr, tr);
                if (!sr) return null;
                var Cr = kr.getTooltipEventType(),
                  br = kr.state,
                  Sr = br.isTooltipActive,
                  Rr = br.tooltipAxis,
                  Nr = br.activeTooltipIndex,
                  yr = br.activeLabel,
                  qr = kr.props.children,
                  Br = (0, lr.k)(qr, xr.e),
                  ar = sr.props,
                  er = ar.points,
                  Zr = ar.isRange,
                  vr = ar.baseLine,
                  wr = void 0 !== sr.item.type.defaultProps ? ct(ct({}, sr.item.type.defaultProps), sr.item.props) : sr.item.props,
                  jr = wr.activeDot,
                  gr = wr.hide,
                  cr = wr.activeBar,
                  fr = wr.activeShape,
                  ur = Boolean(!gr && Sr && Br && (jr || cr || fr)),
                  Yr = {};
                "axis" !== Cr && Br && "click" === Br.props.trigger ? Yr = {
                  onClick: (0, Hr.o)(kr.handleItemMouseEnter, rr.props.onClick)
                } : "axis" !== Cr && (Yr = {
                  onMouseLeave: (0, Hr.o)(kr.handleItemMouseLeave, rr.props.onMouseLeave),
                  onMouseEnter: (0, Hr.o)(kr.handleItemMouseEnter, rr.props.onMouseEnter)
                });
                var Fr = (0, pr.cloneElement)(rr, ct(ct({}, sr.props), Yr));
                if (ur) {
                  if (!(Nr >= 0)) {
                    var ir, nr = (null !== (ir = kr.getItemByXY(kr.state.activeCoordinate)) && void 0 !== ir ? ir : {
                        graphicalItem: Fr
                      }).graphicalItem,
                      Dr = nr.item,
                      Tr = void 0 === Dr ? rr : Dr,
                      Jr = nr.childIndex,
                      Wr = ct(ct(ct({}, sr.props), Yr), {}, {
                        activeIndex: Jr
                      });
                    return [(0, pr.cloneElement)(Tr, Wr), null, null]
                  }
                  var Pr, or;
                  if (Rr.dataKey && !Rr.allowDuplicatedCategory) {
                    var Or = "function" === typeof Rr.dataKey ? function(rr) {
                      return "function" === typeof Rr.dataKey ? Rr.dataKey(rr.payload) : null
                    } : "payload.".concat(Rr.dataKey.toString());
                    Pr = (0, Er.c)(er, Or, yr), or = Zr && vr && (0, Er.c)(vr, Or, yr)
                  } else Pr = null === er || void 0 === er ? void 0 : er[Nr], or = Zr && vr && vr[Nr];
                  if (fr || cr) {
                    var Ar = void 0 !== rr.props.activeIndex ? rr.props.activeIndex : Nr;
                    return [(0, pr.cloneElement)(rr, ct(ct(ct({}, sr.props), Yr), {}, {
                      activeIndex: Ar
                    })), null, null]
                  }
                  if (!Kr()(Pr)) return [Fr].concat(wt(kr.renderActivePoints({
                    item: sr,
                    activePoint: Pr,
                    basePoint: or,
                    childIndex: Nr,
                    isRange: Zr
                  })))
                }
                return Zr ? [Fr, null, null] : [Fr, null]
              })), lt(kr, "renderCustomized", (function(rr, Lr, tr) {
                return (0, pr.cloneElement)(rr, ct(ct({
                  key: "recharts-customized-".concat(tr)
                }, kr.props), kr.state))
              })), lt(kr, "renderMap", {
                CartesianGrid: {
                  handler: Yt,
                  once: !0
                },
                ReferenceArea: {
                  handler: kr.renderReferenceElement
                },
                ReferenceLine: {
                  handler: Yt
                },
                ReferenceDot: {
                  handler: kr.renderReferenceElement
                },
                XAxis: {
                  handler: Yt
                },
                YAxis: {
                  handler: Yt
                },
                Brush: {
                  handler: kr.renderBrush,
                  once: !0
                },
                Bar: {
                  handler: kr.renderGraphicChild
                },
                Line: {
                  handler: kr.renderGraphicChild
                },
                Area: {
                  handler: kr.renderGraphicChild
                },
                Radar: {
                  handler: kr.renderGraphicChild
                },
                RadialBar: {
                  handler: kr.renderGraphicChild
                },
                Scatter: {
                  handler: kr.renderGraphicChild
                },
                Pie: {
                  handler: kr.renderGraphicChild
                },
                Funnel: {
                  handler: kr.renderGraphicChild
                },
                Tooltip: {
                  handler: kr.renderCursor,
                  once: !0
                },
                PolarGrid: {
                  handler: kr.renderPolarGrid,
                  once: !0
                },
                PolarAngleAxis: {
                  handler: kr.renderPolarAxis
                },
                PolarRadiusAxis: {
                  handler: kr.renderPolarAxis
                },
                Customized: {
                  handler: kr.renderCustomized
                }
              }), kr.clipPathId = "".concat(null !== (sr = rr.id) && void 0 !== sr ? sr : (0, Er.D)("recharts"), "-clip"), kr.throttleTriggeredAfterMouseMove = ar()(kr.triggeredAfterMouseMove, null !== (Cr = rr.throttleDelay) && void 0 !== Cr ? Cr : 1e3 / 60), kr.state = {}, kr
            }
            return function(rr, Lr) {
              if ("function" !== typeof Lr && null !== Lr) throw new TypeError("Super expression must either be null or a function");
              rr.prototype = Object.create(Lr && Lr.prototype, {
                constructor: {
                  value: rr,
                  writable: !0,
                  configurable: !0
                }
              }), Object.defineProperty(rr, "prototype", {
                writable: !1
              }), Lr && vt(rr, Lr)
            }(tr, rr), sr = tr, kr = [{
              key: "componentDidMount",
              value: function() {
                var rr, Lr;
                this.addListener(), this.accessibilityManager.setDetails({
                  container: this.container,
                  offset: {
                    left: null !== (rr = this.props.margin.left) && void 0 !== rr ? rr : 0,
                    top: null !== (Lr = this.props.margin.top) && void 0 !== Lr ? Lr : 0
                  },
                  coordinateList: this.state.tooltipTicks,
                  mouseHandlerCallback: this.triggeredAfterMouseMove,
                  layout: this.props.layout
                }), this.displayDefaultTooltip()
              }
            }, {
              key: "displayDefaultTooltip",
              value: function() {
                var rr = this.props,
                  Lr = rr.children,
                  tr = rr.data,
                  pr = rr.height,
                  sr = rr.layout,
                  Kr = (0, lr.k)(Lr, xr.e);
                if (Kr) {
                  var Cr = Kr.props.defaultIndex;
                  if (!("number" !== typeof Cr || Cr < 0 || Cr > this.state.tooltipTicks.length - 1)) {
                    var br = this.state.tooltipTicks[Cr] && this.state.tooltipTicks[Cr].value,
                      kr = nt(this.state, tr, Cr, br),
                      Sr = this.state.tooltipTicks[Cr].coordinate,
                      Rr = (this.state.offset.top + pr) / 2,
                      Nr = "horizontal" === sr ? {
                        x: Sr,
                        y: Rr
                      } : {
                        y: Sr,
                        x: Rr
                      },
                      yr = this.state.formattedGraphicalItems.find((function(rr) {
                        return "Scatter" === rr.item.type.name
                      }));
                    yr && (Nr = ct(ct({}, Nr), yr.props.points[Cr].tooltipPosition), kr = yr.props.points[Cr].tooltipPayload);
                    var qr = {
                      activeTooltipIndex: Cr,
                      isTooltipActive: !0,
                      activeLabel: br,
                      activePayload: kr,
                      activeCoordinate: Nr
                    };
                    this.setState(qr), this.renderCursor(Kr), this.accessibilityManager.setIndex(Cr)
                  }
                }
              }
            }, {
              key: "getSnapshotBeforeUpdate",
              value: function(rr, Lr) {
                return this.props.accessibilityLayer ? (this.state.tooltipTicks !== Lr.tooltipTicks && this.accessibilityManager.setDetails({
                  coordinateList: this.state.tooltipTicks
                }), this.props.layout !== rr.layout && this.accessibilityManager.setDetails({
                  layout: this.props.layout
                }), this.props.margin !== rr.margin && this.accessibilityManager.setDetails({
                  offset: {
                    left: null !== (tr = this.props.margin.left) && void 0 !== tr ? tr : 0,
                    top: null !== (pr = this.props.margin.top) && void 0 !== pr ? pr : 0
                  }
                }), null) : null;
                var tr, pr
              }
            }, {
              key: "componentDidUpdate",
              value: function(rr) {
                (0, lr.v)([(0, lr.k)(rr.children, xr.e)], [(0, lr.k)(this.props.children, xr.e)]) || this.displayDefaultTooltip()
              }
            }, {
              key: "componentWillUnmount",
              value: function() {
                this.removeListener(), this.throttleTriggeredAfterMouseMove.cancel()
              }
            }, {
              key: "getTooltipEventType",
              value: function() {
                var rr = (0, lr.k)(this.props.children, xr.e);
                if (rr && "boolean" === typeof rr.props.shared) {
                  var Lr = rr.props.shared ? "axis" : "item";
                  return Sr.indexOf(Lr) >= 0 ? Lr : Cr
                }
                return Cr
              }
            }, {
              key: "getMouseInfo",
              value: function(rr) {
                if (!this.container) return null;
                var Lr = this.container,
                  tr = Lr.getBoundingClientRect(),
                  pr = (0, Gr.e)(tr),
                  sr = {
                    chartX: Math.round(rr.pageX - pr.left),
                    chartY: Math.round(rr.pageY - pr.top)
                  },
                  Kr = tr.width / Lr.offsetWidth || 1,
                  Cr = this.inRange(sr.chartX, sr.chartY, Kr);
                if (!Cr) return null;
                var br = this.state,
                  kr = br.xAxisMap,
                  Sr = br.yAxisMap,
                  Rr = this.getTooltipEventType(),
                  Nr = Dt(this.state, this.props.data, this.props.layout, Cr);
                if ("axis" !== Rr && kr && Sr) {
                  var yr = (0, Er.e)(kr).scale,
                    qr = (0, Er.e)(Sr).scale,
                    Br = yr && yr.invert ? yr.invert(sr.chartX) : null,
                    ar = qr && qr.invert ? qr.invert(sr.chartY) : null;
                  return ct(ct({}, sr), {}, {
                    xValue: Br,
                    yValue: ar
                  }, Nr)
                }
                return Nr ? ct(ct({}, sr), Nr) : null
              }
            }, {
              key: "inRange",
              value: function(rr, Lr) {
                var tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
                  pr = this.props.layout,
                  sr = rr / tr,
                  Kr = Lr / tr;
                if ("horizontal" === pr || "vertical" === pr) {
                  var Cr = this.state.offset;
                  return sr >= Cr.left && sr <= Cr.left + Cr.width && Kr >= Cr.top && Kr <= Cr.top + Cr.height ? {
                    x: sr,
                    y: Kr
                  } : null
                }
                var br = this.state,
                  kr = br.angleAxisMap,
                  Sr = br.radiusAxisMap;
                if (kr && Sr) {
                  var Rr = (0, Er.e)(kr);
                  return (0, YL.h)({
                    x: sr,
                    y: Kr
                  }, Rr)
                }
                return null
              }
            }, {
              key: "parseEventsOfWrapper",
              value: function() {
                var rr = this.props.children,
                  Lr = this.getTooltipEventType(),
                  tr = (0, lr.k)(rr, xr.e),
                  pr = {};
                return tr && "axis" === Lr && (pr = "click" === tr.props.trigger ? {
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
                }), ct(ct({}, (0, TL.i)(this.props, this.handleOuterEvent)), pr)
              }
            }, {
              key: "addListener",
              value: function() {
                nL.on(DL, this.handleReceiveSyncEvent)
              }
            }, {
              key: "removeListener",
              value: function() {
                nL.removeListener(DL, this.handleReceiveSyncEvent)
              }
            }, {
              key: "filterFormatItem",
              value: function(rr, Lr, tr) {
                for (var pr = this.state.formattedGraphicalItems, sr = 0, Kr = pr.length; sr < Kr; sr++) {
                  var Cr = pr[sr];
                  if (Cr.item === rr || Cr.props.key === rr.key || Lr === (0, lr.l)(Cr.item.type) && tr === Cr.childIndex) return Cr
                }
                return null
              }
            }, {
              key: "renderClipPath",
              value: function() {
                var rr = this.clipPathId,
                  Lr = this.state.offset,
                  tr = Lr.left,
                  sr = Lr.top,
                  Kr = Lr.height,
                  Cr = Lr.width;
                return pr.createElement("defs", null, pr.createElement("clipPath", {
                  id: rr
                }, pr.createElement("rect", {
                  x: tr,
                  y: sr,
                  height: Kr,
                  width: Cr
                })))
              }
            }, {
              key: "getXScales",
              value: function() {
                var rr = this.state.xAxisMap;
                return rr ? Object.entries(rr).reduce((function(rr, Lr) {
                  var tr = Nt(Lr, 2),
                    pr = tr[0],
                    sr = tr[1];
                  return ct(ct({}, rr), {}, lt({}, pr, sr.scale))
                }), {}) : null
              }
            }, {
              key: "getYScales",
              value: function() {
                var rr = this.state.yAxisMap;
                return rr ? Object.entries(rr).reduce((function(rr, Lr) {
                  var tr = Nt(Lr, 2),
                    pr = tr[0],
                    sr = tr[1];
                  return ct(ct({}, rr), {}, lt({}, pr, sr.scale))
                }), {}) : null
              }
            }, {
              key: "getXScaleByAxisId",
              value: function(rr) {
                var Lr;
                return null === (Lr = this.state.xAxisMap) || void 0 === Lr || null === (Lr = Lr[rr]) || void 0 === Lr ? void 0 : Lr.scale
              }
            }, {
              key: "getYScaleByAxisId",
              value: function(rr) {
                var Lr;
                return null === (Lr = this.state.yAxisMap) || void 0 === Lr || null === (Lr = Lr[rr]) || void 0 === Lr ? void 0 : Lr.scale
              }
            }, {
              key: "getItemByXY",
              value: function(rr) {
                var Lr = this.state,
                  tr = Lr.formattedGraphicalItems,
                  pr = Lr.activeItem;
                if (tr && tr.length)
                  for (var sr = 0, Kr = tr.length; sr < Kr; sr++) {
                    var Cr = tr[sr],
                      br = Cr.props,
                      kr = Cr.item,
                      Sr = void 0 !== kr.type.defaultProps ? ct(ct({}, kr.type.defaultProps), kr.props) : kr.props,
                      Rr = (0, lr.l)(kr.type);
                    if ("Bar" === Rr) {
                      var Nr = (br.data || []).find((function(Lr) {
                        return (0, cr.d)(rr, Lr)
                      }));
                      if (Nr) return {
                        graphicalItem: Cr,
                        payload: Nr
                      }
                    } else if ("RadialBar" === Rr) {
                      var yr = (br.data || []).find((function(Lr) {
                        return (0, YL.h)(rr, Lr)
                      }));
                      if (yr) return {
                        graphicalItem: Cr,
                        payload: yr
                      }
                    } else if ((0, AL.l)(Cr, pr) || (0, AL.p)(Cr, pr) || (0, AL.s)(Cr, pr)) {
                      var qr = (0, AL.h)({
                          graphicalItem: Cr,
                          activeTooltipItem: pr,
                          itemData: Sr.data
                        }),
                        Br = void 0 === Sr.activeIndex ? qr : Sr.activeIndex;
                      return {
                        graphicalItem: ct(ct({}, Cr), {}, {
                          childIndex: Br
                        }),
                        payload: (0, AL.s)(Cr, pr) ? Sr.data[qr] : Cr.props.data[qr]
                      }
                    }
                  }
                return null
              }
            }, {
              key: "render",
              value: function() {
                var rr = this;
                if (!(0, lr.B)(this)) return null;
                var Lr, tr, sr = this.props,
                  Kr = sr.children,
                  Cr = sr.className,
                  br = sr.width,
                  kr = sr.height,
                  Sr = sr.style,
                  Rr = sr.compact,
                  Nr = sr.title,
                  yr = sr.desc,
                  qr = yt(sr, kt),
                  Br = (0, lr.e)(qr, !1);
                if (Rr) return pr.createElement(Ct.c, {
                  state: this.state,
                  width: this.props.width,
                  height: this.props.height,
                  clipPathId: this.clipPathId
                }, pr.createElement(vr.d, Rt({}, Br, {
                  width: br,
                  height: kr,
                  title: Nr,
                  desc: yr
                }), this.renderClipPath(), (0, lr.x)(Kr, this.renderMap)));
                this.props.accessibilityLayer && (Br.tabIndex = null !== (Lr = this.props.tabIndex) && void 0 !== Lr ? Lr : 0, Br.role = null !== (tr = this.props.role) && void 0 !== tr ? tr : "application", Br.onKeyDown = function(Lr) {
                  rr.accessibilityManager.keyboardEvent(Lr)
                }, Br.onFocus = function() {
                  rr.accessibilityManager.focus()
                });
                var ar = this.parseEventsOfWrapper();
                return pr.createElement(Ct.c, {
                  state: this.state,
                  width: this.props.width,
                  height: this.props.height,
                  clipPathId: this.clipPathId
                }, pr.createElement("div", Rt({
                  className: (0, er.d)("recharts-wrapper", Cr),
                  style: ct({
                    position: "relative",
                    cursor: "default",
                    width: br,
                    height: kr
                  }, Sr)
                }, ar, {
                  ref: function(Lr) {
                    rr.container = Lr
                  }
                }), pr.createElement(vr.d, Rt({}, Br, {
                  width: br,
                  height: kr,
                  title: Nr,
                  desc: yr,
                  style: Ht
                }), this.renderClipPath(), (0, lr.x)(Kr, this.renderMap)), this.renderLegend(), this.renderTooltip()))
              }
            }], kr && qt(sr.prototype, kr), Rr && qt(sr, Rr), Object.defineProperty(sr, "prototype", {
              writable: !1
            }), sr;
            var sr, kr, Rr
          }(pr.Component);
        lt(Fr, "displayName", Lr), lt(Fr, "defaultProps", ct({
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
        }, fr)), lt(Fr, "getDerivedStateFromProps", (function(rr, Lr) {
          var tr = rr.dataKey,
            pr = rr.data,
            sr = rr.children,
            Cr = rr.width,
            br = rr.height,
            kr = rr.layout,
            Sr = rr.stackOffset,
            Rr = rr.margin,
            Nr = Lr.dataStartIndex,
            yr = Lr.dataEndIndex;
          if (void 0 === Lr.updateId) {
            var qr = Wt(rr);
            return ct(ct(ct({}, qr), {}, {
              updateId: 0
            }, Yr(ct(ct({
              props: rr
            }, qr), {}, {
              updateId: 0
            }), Lr)), {}, {
              prevDataKey: tr,
              prevData: pr,
              prevWidth: Cr,
              prevHeight: br,
              prevLayout: kr,
              prevStackOffset: Sr,
              prevMargin: Rr,
              prevChildren: sr
            })
          }
          if (tr !== Lr.prevDataKey || pr !== Lr.prevData || Cr !== Lr.prevWidth || br !== Lr.prevHeight || kr !== Lr.prevLayout || Sr !== Lr.prevStackOffset || !(0, FL.c)(Rr, Lr.prevMargin)) {
            var Br = Wt(rr),
              ar = {
                chartX: Lr.chartX,
                chartY: Lr.chartY,
                isTooltipActive: Lr.isTooltipActive
              },
              er = ct(ct({}, Dt(Lr, pr, kr)), {}, {
                updateId: Lr.updateId + 1
              }),
              Zr = ct(ct(ct({}, Br), ar), er);
            return ct(ct(ct({}, Zr), Yr(ct({
              props: rr
            }, Zr), Lr)), {}, {
              prevDataKey: tr,
              prevData: pr,
              prevWidth: Cr,
              prevHeight: br,
              prevLayout: kr,
              prevStackOffset: Sr,
              prevMargin: Rr,
              prevChildren: sr
            })
          }
          if (!(0, lr.v)(sr, Lr.prevChildren)) {
            var vr, wr, xr, jr, gr = (0, lr.k)(sr, mr),
              cr = gr && null !== (vr = null === (wr = gr.props) || void 0 === wr ? void 0 : wr.startIndex) && void 0 !== vr ? vr : Nr,
              fr = gr && null !== (xr = null === (jr = gr.props) || void 0 === jr ? void 0 : jr.endIndex) && void 0 !== xr ? xr : yr,
              ur = cr !== Nr || fr !== yr,
              Hr = !Kr()(pr) && !ur ? Lr.updateId : Lr.updateId + 1;
            return ct(ct({
              updateId: Hr
            }, Yr(ct(ct({
              props: rr
            }, Lr), {}, {
              updateId: Hr,
              dataStartIndex: cr,
              dataEndIndex: fr
            }), Lr)), {}, {
              prevChildren: sr,
              dataStartIndex: cr,
              dataEndIndex: fr
            })
          }
          return null
        })), lt(Fr, "renderActiveDot", (function(rr, Lr, tr) {
          var sr;
          return sr = (0, pr.isValidElement)(rr) ? (0, pr.cloneElement)(rr, Lr) : br()(rr) ? rr(Lr) : pr.createElement(gr.e, Lr), pr.createElement(wr.c, {
            className: "recharts-active-dot",
            key: tr
          }, sr)
        }));
        var ir = (0, pr.forwardRef)((function(rr, Lr) {
          return pr.createElement(Fr, Rt({}, rr, {
            ref: Lr
          }))
        }));
        return ir.displayName = Fr.displayName, ir
      }
  },
  7547: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => pr
    });
    var pr = function(rr) {
      return null
    };
    pr.displayName = "Cell"
  },
  7506: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Yr
    });
    var pr = tr(72),
      sr = tr(6685),
      Kr = tr.n(sr),
      Cr = tr(6541),
      br = tr.n(Cr),
      kr = tr(6354),
      Sr = tr.n(kr),
      Rr = tr(6344),
      Nr = tr(7405),
      yr = tr(6701),
      qr = tr(6420),
      Br = tr(7513);

    function ar(rr) {
      return ar = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, ar(rr)
    }
    var er = ["offset"];

    function Zr(rr) {
      return function(rr) {
        if (Array.isArray(rr)) return vr(rr)
      }(rr) || function(rr) {
        if ("undefined" !== typeof Symbol && null != rr[Symbol.iterator] || null != rr["@@iterator"]) return Array.from(rr)
      }(rr) || function(rr, Lr) {
        if (!rr) return;
        if ("string" === typeof rr) return vr(rr, Lr);
        var tr = Object.prototype.toString.call(rr).slice(8, -1);
        "Object" === tr && rr.constructor && (tr = rr.constructor.name);
        if ("Map" === tr || "Set" === tr) return Array.from(rr);
        if ("Arguments" === tr || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(tr)) return vr(rr, Lr)
      }(rr) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function vr(rr, Lr) {
      (null == Lr || Lr > rr.length) && (Lr = rr.length);
      for (var tr = 0, pr = new Array(Lr); tr < Lr; tr++) pr[tr] = rr[tr];
      return pr
    }

    function wr(rr, Lr) {
      if (null == rr) return {};
      var tr, pr, sr = function(rr, Lr) {
        if (null == rr) return {};
        var tr = {};
        for (var pr in rr)
          if (Object.prototype.hasOwnProperty.call(rr, pr)) {
            if (Lr.indexOf(pr) >= 0) continue;
            tr[pr] = rr[pr]
          } return tr
      }(rr, Lr);
      if (Object.getOwnPropertySymbols) {
        var Kr = Object.getOwnPropertySymbols(rr);
        for (pr = 0; pr < Kr.length; pr++) tr = Kr[pr], Lr.indexOf(tr) >= 0 || Object.prototype.propertyIsEnumerable.call(rr, tr) && (sr[tr] = rr[tr])
      }
      return sr
    }

    function xr(rr, Lr) {
      var tr = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var pr = Object.getOwnPropertySymbols(rr);
        Lr && (pr = pr.filter((function(Lr) {
          return Object.getOwnPropertyDescriptor(rr, Lr).enumerable
        }))), tr.push.apply(tr, pr)
      }
      return tr
    }

    function jr(rr) {
      for (var Lr = 1; Lr < arguments.length; Lr++) {
        var tr = null != arguments[Lr] ? arguments[Lr] : {};
        Lr % 2 ? xr(Object(tr), !0).forEach((function(Lr) {
          gr(rr, Lr, tr[Lr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(tr)) : xr(Object(tr)).forEach((function(Lr) {
          Object.defineProperty(rr, Lr, Object.getOwnPropertyDescriptor(tr, Lr))
        }))
      }
      return rr
    }

    function gr(rr, Lr, tr) {
      return (Lr = function(rr) {
        var Lr = function(rr, Lr) {
          if ("object" != ar(rr) || !rr) return rr;
          var tr = rr[Symbol.toPrimitive];
          if (void 0 !== tr) {
            var pr = tr.call(rr, Lr || "default");
            if ("object" != ar(pr)) return pr;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Lr ? String : Number)(rr)
        }(rr, "string");
        return "symbol" == ar(Lr) ? Lr : Lr + ""
      }(Lr)) in rr ? Object.defineProperty(rr, Lr, {
        value: tr,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Lr] = tr, rr
    }

    function cr() {
      return cr = Object.assign ? Object.assign.bind() : function(rr) {
        for (var Lr = 1; Lr < arguments.length; Lr++) {
          var tr = arguments[Lr];
          for (var pr in tr) Object.prototype.hasOwnProperty.call(tr, pr) && (rr[pr] = tr[pr])
        }
        return rr
      }, cr.apply(this, arguments)
    }
    var lr = function(rr) {
        var Lr = rr.value,
          tr = rr.formatter,
          pr = Kr()(rr.children) ? Lr : rr.children;
        return br()(tr) ? tr(pr) : pr
      },
      fr = function(rr, Lr, tr) {
        var sr, Cr, br = rr.position,
          kr = rr.viewBox,
          Sr = rr.offset,
          Nr = rr.className,
          yr = kr,
          ar = yr.cx,
          er = yr.cy,
          Zr = yr.innerRadius,
          vr = yr.outerRadius,
          wr = yr.startAngle,
          xr = yr.endAngle,
          jr = yr.clockWise,
          gr = (Zr + vr) / 2,
          lr = function(rr, Lr) {
            return (0, qr.A)(Lr - rr) * Math.min(Math.abs(Lr - rr), 360)
          }(wr, xr),
          fr = lr >= 0 ? 1 : -1;
        "insideStart" === br ? (sr = wr + fr * Sr, Cr = jr) : "insideEnd" === br ? (sr = xr - fr * Sr, Cr = !jr) : "end" === br && (sr = xr + fr * Sr, Cr = jr), Cr = lr <= 0 ? Cr : !Cr;
        var ur = (0, Br.i)(ar, er, gr, sr),
          Hr = (0, Br.i)(ar, er, gr, sr + 359 * (Cr ? 1 : -1)),
          Er = "M".concat(ur.x, ",").concat(ur.y, "\n    A").concat(gr, ",").concat(gr, ",0,1,").concat(Cr ? 0 : 1, ",\n    ").concat(Hr.x, ",").concat(Hr.y),
          Yr = Kr()(rr.id) ? (0, qr.D)("recharts-radial-line-") : rr.id;
        return pr.createElement("text", cr({}, tr, {
          dominantBaseline: "central",
          className: (0, Rr.d)("recharts-radial-bar-label", Nr)
        }), pr.createElement("defs", null, pr.createElement("path", {
          id: Yr,
          d: Er
        })), pr.createElement("textPath", {
          xlinkHref: "#".concat(Yr)
        }, Lr))
      },
      ur = function(rr) {
        var Lr = rr.viewBox,
          tr = rr.offset,
          pr = rr.position,
          sr = Lr,
          Kr = sr.cx,
          Cr = sr.cy,
          br = sr.innerRadius,
          kr = sr.outerRadius,
          Sr = (sr.startAngle + sr.endAngle) / 2;
        if ("outside" === pr) {
          var Rr = (0, Br.i)(Kr, Cr, kr + tr, Sr),
            Nr = Rr.x;
          return {
            x: Nr,
            y: Rr.y,
            textAnchor: Nr >= Kr ? "start" : "end",
            verticalAnchor: "middle"
          }
        }
        if ("center" === pr) return {
          x: Kr,
          y: Cr,
          textAnchor: "middle",
          verticalAnchor: "middle"
        };
        if ("centerTop" === pr) return {
          x: Kr,
          y: Cr,
          textAnchor: "middle",
          verticalAnchor: "start"
        };
        if ("centerBottom" === pr) return {
          x: Kr,
          y: Cr,
          textAnchor: "middle",
          verticalAnchor: "end"
        };
        var yr = (br + kr) / 2,
          qr = (0, Br.i)(Kr, Cr, yr, Sr);
        return {
          x: qr.x,
          y: qr.y,
          textAnchor: "middle",
          verticalAnchor: "middle"
        }
      },
      Hr = function(rr) {
        var Lr = rr.viewBox,
          tr = rr.parentViewBox,
          pr = rr.offset,
          sr = rr.position,
          Kr = Lr,
          Cr = Kr.x,
          br = Kr.y,
          kr = Kr.width,
          Rr = Kr.height,
          Nr = Rr >= 0 ? 1 : -1,
          yr = Nr * pr,
          Br = Nr > 0 ? "end" : "start",
          ar = Nr > 0 ? "start" : "end",
          er = kr >= 0 ? 1 : -1,
          Zr = er * pr,
          vr = er > 0 ? "end" : "start",
          wr = er > 0 ? "start" : "end";
        if ("top" === sr) return jr(jr({}, {
          x: Cr + kr / 2,
          y: br - Nr * pr,
          textAnchor: "middle",
          verticalAnchor: Br
        }), tr ? {
          height: Math.max(br - tr.y, 0),
          width: kr
        } : {});
        if ("bottom" === sr) return jr(jr({}, {
          x: Cr + kr / 2,
          y: br + Rr + yr,
          textAnchor: "middle",
          verticalAnchor: ar
        }), tr ? {
          height: Math.max(tr.y + tr.height - (br + Rr), 0),
          width: kr
        } : {});
        if ("left" === sr) {
          var xr = {
            x: Cr - Zr,
            y: br + Rr / 2,
            textAnchor: vr,
            verticalAnchor: "middle"
          };
          return jr(jr({}, xr), tr ? {
            width: Math.max(xr.x - tr.x, 0),
            height: Rr
          } : {})
        }
        if ("right" === sr) {
          var gr = {
            x: Cr + kr + Zr,
            y: br + Rr / 2,
            textAnchor: wr,
            verticalAnchor: "middle"
          };
          return jr(jr({}, gr), tr ? {
            width: Math.max(tr.x + tr.width - gr.x, 0),
            height: Rr
          } : {})
        }
        var cr = tr ? {
          width: kr,
          height: Rr
        } : {};
        return "insideLeft" === sr ? jr({
          x: Cr + Zr,
          y: br + Rr / 2,
          textAnchor: wr,
          verticalAnchor: "middle"
        }, cr) : "insideRight" === sr ? jr({
          x: Cr + kr - Zr,
          y: br + Rr / 2,
          textAnchor: vr,
          verticalAnchor: "middle"
        }, cr) : "insideTop" === sr ? jr({
          x: Cr + kr / 2,
          y: br + yr,
          textAnchor: "middle",
          verticalAnchor: ar
        }, cr) : "insideBottom" === sr ? jr({
          x: Cr + kr / 2,
          y: br + Rr - yr,
          textAnchor: "middle",
          verticalAnchor: Br
        }, cr) : "insideTopLeft" === sr ? jr({
          x: Cr + Zr,
          y: br + yr,
          textAnchor: wr,
          verticalAnchor: ar
        }, cr) : "insideTopRight" === sr ? jr({
          x: Cr + kr - Zr,
          y: br + yr,
          textAnchor: vr,
          verticalAnchor: ar
        }, cr) : "insideBottomLeft" === sr ? jr({
          x: Cr + Zr,
          y: br + Rr - yr,
          textAnchor: wr,
          verticalAnchor: Br
        }, cr) : "insideBottomRight" === sr ? jr({
          x: Cr + kr - Zr,
          y: br + Rr - yr,
          textAnchor: vr,
          verticalAnchor: Br
        }, cr) : Sr()(sr) && ((0, qr.w)(sr.x) || (0, qr.x)(sr.x)) && ((0, qr.w)(sr.y) || (0, qr.x)(sr.y)) ? jr({
          x: Cr + (0, qr.j)(sr.x, kr),
          y: br + (0, qr.j)(sr.y, Rr),
          textAnchor: "end",
          verticalAnchor: "end"
        }, cr) : jr({
          x: Cr + kr / 2,
          y: br + Rr / 2,
          textAnchor: "middle",
          verticalAnchor: "middle"
        }, cr)
      },
      Er = function(rr) {
        return "cx" in rr && (0, qr.w)(rr.cx)
      };

    function Yr(rr) {
      var Lr, tr = rr.offset,
        sr = jr({
          offset: void 0 === tr ? 5 : tr
        }, wr(rr, er)),
        Cr = sr.viewBox,
        kr = sr.position,
        Sr = sr.value,
        qr = sr.children,
        Br = sr.content,
        ar = sr.className,
        Zr = void 0 === ar ? "" : ar,
        vr = sr.textBreakAll;
      if (!Cr || Kr()(Sr) && Kr()(qr) && !(0, pr.isValidElement)(Br) && !br()(Br)) return null;
      if ((0, pr.isValidElement)(Br)) return (0, pr.cloneElement)(Br, sr);
      if (br()(Br)) {
        if (Lr = (0, pr.createElement)(Br, sr), (0, pr.isValidElement)(Lr)) return Lr
      } else Lr = lr(sr);
      var xr = Er(Cr),
        gr = (0, yr.e)(sr, !0);
      if (xr && ("insideStart" === kr || "insideEnd" === kr || "end" === kr)) return fr(sr, Lr, gr);
      var Yr = xr ? ur(sr) : Hr(sr);
      return pr.createElement(Nr.e, cr({
        className: (0, Rr.d)("recharts-label", Zr)
      }, gr, Yr, {
        breakAll: vr
      }), Lr)
    }
    Yr.displayName = "Label";
    var Fr = function(rr) {
      var Lr = rr.cx,
        tr = rr.cy,
        pr = rr.angle,
        sr = rr.startAngle,
        Kr = rr.endAngle,
        Cr = rr.r,
        br = rr.radius,
        kr = rr.innerRadius,
        Sr = rr.outerRadius,
        Rr = rr.x,
        Nr = rr.y,
        yr = rr.top,
        Br = rr.left,
        ar = rr.width,
        er = rr.height,
        Zr = rr.clockWise,
        vr = rr.labelViewBox;
      if (vr) return vr;
      if ((0, qr.w)(ar) && (0, qr.w)(er)) {
        if ((0, qr.w)(Rr) && (0, qr.w)(Nr)) return {
          x: Rr,
          y: Nr,
          width: ar,
          height: er
        };
        if ((0, qr.w)(yr) && (0, qr.w)(Br)) return {
          x: yr,
          y: Br,
          width: ar,
          height: er
        }
      }
      return (0, qr.w)(Rr) && (0, qr.w)(Nr) ? {
        x: Rr,
        y: Nr,
        width: 0,
        height: 0
      } : (0, qr.w)(Lr) && (0, qr.w)(tr) ? {
        cx: Lr,
        cy: tr,
        startAngle: sr || pr || 0,
        endAngle: Kr || pr || 0,
        innerRadius: kr || 0,
        outerRadius: Sr || br || Cr || 0,
        clockWise: Zr
      } : rr.viewBox ? rr.viewBox : {}
    };
    Yr.parseViewBox = Fr, Yr.renderCallByParent = function(rr, Lr) {
      var tr = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!rr || !rr.children && tr && !rr.label) return null;
      var sr = rr.children,
        Kr = Fr(rr),
        Cr = (0, yr.g)(sr, Yr).map((function(rr, tr) {
          return (0, pr.cloneElement)(rr, {
            viewBox: Lr || Kr,
            key: "label-".concat(tr)
          })
        }));
      if (!tr) return Cr;
      var kr = function(rr, Lr) {
        return rr ? !0 === rr ? pr.createElement(Yr, {
          key: "label-implicit",
          viewBox: Lr
        }) : (0, qr.t)(rr) ? pr.createElement(Yr, {
          key: "label-implicit",
          viewBox: Lr,
          value: rr
        }) : (0, pr.isValidElement)(rr) ? rr.type === Yr ? (0, pr.cloneElement)(rr, {
          key: "label-implicit",
          viewBox: Lr
        }) : pr.createElement(Yr, {
          key: "label-implicit",
          content: rr,
          viewBox: Lr
        }) : br()(rr) ? pr.createElement(Yr, {
          key: "label-implicit",
          content: rr,
          viewBox: Lr
        }) : Sr()(rr) ? pr.createElement(Yr, cr({
          viewBox: Lr
        }, rr, {
          key: "label-implicit"
        })) : null : null
      }(rr.label, Lr || Kr);
      return [kr].concat(Zr(Cr))
    }
  },
  7549: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Hr
    });
    var pr = tr(72),
      sr = tr(6685),
      Kr = tr.n(sr),
      Cr = tr(6354),
      br = tr.n(Cr),
      kr = tr(6541),
      Sr = tr.n(kr),
      Rr = tr(7553),
      Nr = tr.n(Rr),
      yr = tr(7506),
      qr = tr(7244),
      Br = tr(6701),
      ar = tr(7422);

    function er(rr) {
      return er = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, er(rr)
    }
    var Zr = ["valueAccessor"],
      vr = ["data", "dataKey", "clockWise", "id", "textBreakAll"];

    function wr(rr) {
      return function(rr) {
        if (Array.isArray(rr)) return xr(rr)
      }(rr) || function(rr) {
        if ("undefined" !== typeof Symbol && null != rr[Symbol.iterator] || null != rr["@@iterator"]) return Array.from(rr)
      }(rr) || function(rr, Lr) {
        if (!rr) return;
        if ("string" === typeof rr) return xr(rr, Lr);
        var tr = Object.prototype.toString.call(rr).slice(8, -1);
        "Object" === tr && rr.constructor && (tr = rr.constructor.name);
        if ("Map" === tr || "Set" === tr) return Array.from(rr);
        if ("Arguments" === tr || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(tr)) return xr(rr, Lr)
      }(rr) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function xr(rr, Lr) {
      (null == Lr || Lr > rr.length) && (Lr = rr.length);
      for (var tr = 0, pr = new Array(Lr); tr < Lr; tr++) pr[tr] = rr[tr];
      return pr
    }

    function jr() {
      return jr = Object.assign ? Object.assign.bind() : function(rr) {
        for (var Lr = 1; Lr < arguments.length; Lr++) {
          var tr = arguments[Lr];
          for (var pr in tr) Object.prototype.hasOwnProperty.call(tr, pr) && (rr[pr] = tr[pr])
        }
        return rr
      }, jr.apply(this, arguments)
    }

    function gr(rr, Lr) {
      var tr = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var pr = Object.getOwnPropertySymbols(rr);
        Lr && (pr = pr.filter((function(Lr) {
          return Object.getOwnPropertyDescriptor(rr, Lr).enumerable
        }))), tr.push.apply(tr, pr)
      }
      return tr
    }

    function cr(rr) {
      for (var Lr = 1; Lr < arguments.length; Lr++) {
        var tr = null != arguments[Lr] ? arguments[Lr] : {};
        Lr % 2 ? gr(Object(tr), !0).forEach((function(Lr) {
          lr(rr, Lr, tr[Lr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(tr)) : gr(Object(tr)).forEach((function(Lr) {
          Object.defineProperty(rr, Lr, Object.getOwnPropertyDescriptor(tr, Lr))
        }))
      }
      return rr
    }

    function lr(rr, Lr, tr) {
      return (Lr = function(rr) {
        var Lr = function(rr, Lr) {
          if ("object" != er(rr) || !rr) return rr;
          var tr = rr[Symbol.toPrimitive];
          if (void 0 !== tr) {
            var pr = tr.call(rr, Lr || "default");
            if ("object" != er(pr)) return pr;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Lr ? String : Number)(rr)
        }(rr, "string");
        return "symbol" == er(Lr) ? Lr : Lr + ""
      }(Lr)) in rr ? Object.defineProperty(rr, Lr, {
        value: tr,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Lr] = tr, rr
    }

    function fr(rr, Lr) {
      if (null == rr) return {};
      var tr, pr, sr = function(rr, Lr) {
        if (null == rr) return {};
        var tr = {};
        for (var pr in rr)
          if (Object.prototype.hasOwnProperty.call(rr, pr)) {
            if (Lr.indexOf(pr) >= 0) continue;
            tr[pr] = rr[pr]
          } return tr
      }(rr, Lr);
      if (Object.getOwnPropertySymbols) {
        var Kr = Object.getOwnPropertySymbols(rr);
        for (pr = 0; pr < Kr.length; pr++) tr = Kr[pr], Lr.indexOf(tr) >= 0 || Object.prototype.propertyIsEnumerable.call(rr, tr) && (sr[tr] = rr[tr])
      }
      return sr
    }
    var ur = function(rr) {
      return Array.isArray(rr.value) ? Nr()(rr.value) : rr.value
    };

    function Hr(rr) {
      var Lr = rr.valueAccessor,
        tr = void 0 === Lr ? ur : Lr,
        sr = fr(rr, Zr),
        Cr = sr.data,
        br = sr.dataKey,
        kr = sr.clockWise,
        Sr = sr.id,
        Rr = sr.textBreakAll,
        Nr = fr(sr, vr);
      return Cr && Cr.length ? pr.createElement(qr.c, {
        className: "recharts-label-list"
      }, Cr.map((function(rr, Lr) {
        var sr = Kr()(br) ? tr(rr, Lr) : (0, ar.ob)(rr && rr.payload, br),
          Cr = Kr()(Sr) ? {} : {
            id: "".concat(Sr, "-").concat(Lr)
          };
        return pr.createElement(yr.d, jr({}, (0, Br.e)(rr, !0), Nr, Cr, {
          parentViewBox: rr.parentViewBox,
          value: sr,
          textBreakAll: Rr,
          viewBox: yr.d.parseViewBox(Kr()(kr) ? rr : cr(cr({}, rr), {}, {
            clockWise: kr
          })),
          key: "label-".concat(Lr),
          index: Lr
        }))
      }))) : null
    }
    Hr.displayName = "LabelList", Hr.renderCallByParent = function(rr, Lr) {
      var tr = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!rr || !rr.children && tr && !rr.label) return null;
      var sr = rr.children,
        Kr = (0, Br.g)(sr, Hr).map((function(rr, tr) {
          return (0, pr.cloneElement)(rr, {
            data: Lr,
            key: "labelList-".concat(tr)
          })
        }));
      return tr ? [function(rr, Lr) {
        return rr ? !0 === rr ? pr.createElement(Hr, {
          key: "labelList-implicit",
          data: Lr
        }) : pr.isValidElement(rr) || Sr()(rr) ? pr.createElement(Hr, {
          key: "labelList-implicit",
          data: Lr,
          content: rr
        }) : br()(rr) ? pr.createElement(Hr, jr({
          data: Lr
        }, rr, {
          key: "labelList-implicit"
        })) : null : null
      }(rr.label, Lr)].concat(wr(Kr)) : Kr
    }
  },
  7325: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => or
    });
    var pr = tr(72),
      sr = tr(6541),
      Kr = tr.n(sr),
      Cr = tr(6344),
      br = tr(6694),
      kr = tr(7240),
      Sr = tr(7333),
      Rr = tr(6726);

    function Nr(rr) {
      return Nr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, Nr(rr)
    }

    function yr() {
      return yr = Object.assign ? Object.assign.bind() : function(rr) {
        for (var Lr = 1; Lr < arguments.length; Lr++) {
          var tr = arguments[Lr];
          for (var pr in tr) Object.prototype.hasOwnProperty.call(tr, pr) && (rr[pr] = tr[pr])
        }
        return rr
      }, yr.apply(this, arguments)
    }

    function qr(rr, Lr) {
      var tr = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var pr = Object.getOwnPropertySymbols(rr);
        Lr && (pr = pr.filter((function(Lr) {
          return Object.getOwnPropertyDescriptor(rr, Lr).enumerable
        }))), tr.push.apply(tr, pr)
      }
      return tr
    }

    function Br(rr, Lr) {
      for (var tr = 0; tr < Lr.length; tr++) {
        var pr = Lr[tr];
        pr.enumerable = pr.enumerable || !1, pr.configurable = !0, "value" in pr && (pr.writable = !0), Object.defineProperty(rr, xr(pr.key), pr)
      }
    }

    function ar(rr, Lr, tr) {
      return Lr = Zr(Lr),
        function(rr, Lr) {
          if (Lr && ("object" === Nr(Lr) || "function" === typeof Lr)) return Lr;
          if (void 0 !== Lr) throw new TypeError("Derived constructors may only return object or undefined");
          return function(rr) {
            if (void 0 === rr) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return rr
          }(rr)
        }(rr, er() ? Reflect.construct(Lr, tr || [], Zr(rr).constructor) : Lr.apply(rr, tr))
    }

    function er() {
      try {
        var rr = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (rr) {}
      return (er = function() {
        return !!rr
      })()
    }

    function Zr(rr) {
      return Zr = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(rr) {
        return rr.__proto__ || Object.getPrototypeOf(rr)
      }, Zr(rr)
    }

    function vr(rr, Lr) {
      return vr = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(rr, Lr) {
        return rr.__proto__ = Lr, rr
      }, vr(rr, Lr)
    }

    function wr(rr, Lr, tr) {
      return (Lr = xr(Lr)) in rr ? Object.defineProperty(rr, Lr, {
        value: tr,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Lr] = tr, rr
    }

    function xr(rr) {
      var Lr = function(rr, Lr) {
        if ("object" != Nr(rr) || !rr) return rr;
        var tr = rr[Symbol.toPrimitive];
        if (void 0 !== tr) {
          var pr = tr.call(rr, Lr || "default");
          if ("object" != Nr(pr)) return pr;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Lr ? String : Number)(rr)
      }(rr, "string");
      return "symbol" == Nr(Lr) ? Lr : Lr + ""
    }
    var jr = 32,
      gr = function(rr) {
        function Lr() {
          return function(rr, Lr) {
            if (!(rr instanceof Lr)) throw new TypeError("Cannot call a class as a function")
          }(this, Lr), ar(this, Lr, arguments)
        }
        return function(rr, Lr) {
          if ("function" !== typeof Lr && null !== Lr) throw new TypeError("Super expression must either be null or a function");
          rr.prototype = Object.create(Lr && Lr.prototype, {
            constructor: {
              value: rr,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(rr, "prototype", {
            writable: !1
          }), Lr && vr(rr, Lr)
        }(Lr, rr), tr = Lr, sr = [{
          key: "renderIcon",
          value: function(rr) {
            var Lr = this.props.inactiveColor,
              tr = 16,
              sr = jr / 6,
              Kr = jr / 3,
              Cr = rr.inactive ? Lr : rr.color;
            if ("plainline" === rr.type) return pr.createElement("line", {
              strokeWidth: 4,
              fill: "none",
              stroke: Cr,
              strokeDasharray: rr.payload.strokeDasharray,
              x1: 0,
              y1: tr,
              x2: jr,
              y2: tr,
              className: "recharts-legend-icon"
            });
            if ("line" === rr.type) return pr.createElement("path", {
              strokeWidth: 4,
              fill: "none",
              stroke: Cr,
              d: "M0,".concat(tr, "h").concat(Kr, "\n            A").concat(sr, ",").concat(sr, ",0,1,1,").concat(2 * Kr, ",").concat(tr, "\n            H").concat(jr, "M").concat(2 * Kr, ",").concat(tr, "\n            A").concat(sr, ",").concat(sr, ",0,1,1,").concat(Kr, ",").concat(tr),
              className: "recharts-legend-icon"
            });
            if ("rect" === rr.type) return pr.createElement("path", {
              stroke: "none",
              fill: Cr,
              d: "M0,".concat(4, "h").concat(jr, "v").concat(24, "h").concat(-32, "z"),
              className: "recharts-legend-icon"
            });
            if (pr.isValidElement(rr.legendIcon)) {
              var br = function(rr) {
                for (var Lr = 1; Lr < arguments.length; Lr++) {
                  var tr = null != arguments[Lr] ? arguments[Lr] : {};
                  Lr % 2 ? qr(Object(tr), !0).forEach((function(Lr) {
                    wr(rr, Lr, tr[Lr])
                  })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(tr)) : qr(Object(tr)).forEach((function(Lr) {
                    Object.defineProperty(rr, Lr, Object.getOwnPropertyDescriptor(tr, Lr))
                  }))
                }
                return rr
              }({}, rr);
              return delete br.legendIcon, pr.cloneElement(rr.legendIcon, br)
            }
            return pr.createElement(Sr.e, {
              fill: Cr,
              cx: tr,
              cy: tr,
              size: jr,
              sizeType: "diameter",
              type: rr.type
            })
          }
        }, {
          key: "renderItems",
          value: function() {
            var rr = this,
              Lr = this.props,
              tr = Lr.payload,
              sr = Lr.iconSize,
              Sr = Lr.layout,
              Nr = Lr.formatter,
              qr = Lr.inactiveColor,
              Br = {
                x: 0,
                y: 0,
                width: jr,
                height: jr
              },
              ar = {
                display: "horizontal" === Sr ? "inline-block" : "block",
                marginRight: 10
              },
              er = {
                display: "inline-block",
                verticalAlign: "middle",
                marginRight: 4
              };
            return tr.map((function(Lr, tr) {
              var Sr = Lr.formatter || Nr,
                Zr = (0, Cr.d)(wr(wr({
                  "recharts-legend-item": !0
                }, "legend-item-".concat(tr), !0), "inactive", Lr.inactive));
              if ("none" === Lr.type) return null;
              var vr = Kr()(Lr.value) ? null : Lr.value;
              (0, br.e)(!Kr()(Lr.value), 'The name property is also required when using a function for the dataKey of a chart\'s cartesian components. Ex: <Bar name="Name of my Data"/>');
              var xr = Lr.inactive ? qr : Lr.color;
              return pr.createElement("li", yr({
                className: Zr,
                style: ar,
                key: "legend-item-".concat(tr)
              }, (0, Rr.l)(rr.props, Lr, tr)), pr.createElement(kr.d, {
                width: sr,
                height: sr,
                viewBox: Br,
                style: er
              }, rr.renderIcon(Lr)), pr.createElement("span", {
                className: "recharts-legend-item-text",
                style: {
                  color: xr
                }
              }, Sr ? Sr(vr, Lr, tr) : vr))
            }))
          }
        }, {
          key: "render",
          value: function() {
            var rr = this.props,
              Lr = rr.payload,
              tr = rr.layout,
              sr = rr.align;
            if (!Lr || !Lr.length) return null;
            var Kr = {
              padding: 0,
              margin: 0,
              textAlign: "horizontal" === tr ? sr : "left"
            };
            return pr.createElement("ul", {
              className: "recharts-default-legend",
              style: Kr
            }, this.renderItems())
          }
        }], sr && Br(tr.prototype, sr), Nr && Br(tr, Nr), Object.defineProperty(tr, "prototype", {
          writable: !1
        }), tr;
        var tr, sr, Nr
      }(pr.PureComponent);
    wr(gr, "displayName", "Legend"), wr(gr, "defaultProps", {
      iconSize: 14,
      layout: "horizontal",
      align: "center",
      verticalAlign: "middle",
      inactiveColor: "#ccc"
    });
    var cr = tr(6420),
      lr = tr(7268);

    function fr(rr) {
      return fr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, fr(rr)
    }
    var ur = ["ref"];

    function Hr(rr, Lr) {
      var tr = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var pr = Object.getOwnPropertySymbols(rr);
        Lr && (pr = pr.filter((function(Lr) {
          return Object.getOwnPropertyDescriptor(rr, Lr).enumerable
        }))), tr.push.apply(tr, pr)
      }
      return tr
    }

    function Er(rr) {
      for (var Lr = 1; Lr < arguments.length; Lr++) {
        var tr = null != arguments[Lr] ? arguments[Lr] : {};
        Lr % 2 ? Hr(Object(tr), !0).forEach((function(Lr) {
          Tr(rr, Lr, tr[Lr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(tr)) : Hr(Object(tr)).forEach((function(Lr) {
          Object.defineProperty(rr, Lr, Object.getOwnPropertyDescriptor(tr, Lr))
        }))
      }
      return rr
    }

    function Yr(rr, Lr) {
      for (var tr = 0; tr < Lr.length; tr++) {
        var pr = Lr[tr];
        pr.enumerable = pr.enumerable || !1, pr.configurable = !0, "value" in pr && (pr.writable = !0), Object.defineProperty(rr, Jr(pr.key), pr)
      }
    }

    function Fr(rr, Lr, tr) {
      return Lr = nr(Lr),
        function(rr, Lr) {
          if (Lr && ("object" === fr(Lr) || "function" === typeof Lr)) return Lr;
          if (void 0 !== Lr) throw new TypeError("Derived constructors may only return object or undefined");
          return function(rr) {
            if (void 0 === rr) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return rr
          }(rr)
        }(rr, ir() ? Reflect.construct(Lr, tr || [], nr(rr).constructor) : Lr.apply(rr, tr))
    }

    function ir() {
      try {
        var rr = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (rr) {}
      return (ir = function() {
        return !!rr
      })()
    }

    function nr(rr) {
      return nr = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(rr) {
        return rr.__proto__ || Object.getPrototypeOf(rr)
      }, nr(rr)
    }

    function Dr(rr, Lr) {
      return Dr = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(rr, Lr) {
        return rr.__proto__ = Lr, rr
      }, Dr(rr, Lr)
    }

    function Tr(rr, Lr, tr) {
      return (Lr = Jr(Lr)) in rr ? Object.defineProperty(rr, Lr, {
        value: tr,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Lr] = tr, rr
    }

    function Jr(rr) {
      var Lr = function(rr, Lr) {
        if ("object" != fr(rr) || !rr) return rr;
        var tr = rr[Symbol.toPrimitive];
        if (void 0 !== tr) {
          var pr = tr.call(rr, Lr || "default");
          if ("object" != fr(pr)) return pr;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Lr ? String : Number)(rr)
      }(rr, "string");
      return "symbol" == fr(Lr) ? Lr : Lr + ""
    }

    function Wr(rr, Lr) {
      if (null == rr) return {};
      var tr, pr, sr = function(rr, Lr) {
        if (null == rr) return {};
        var tr = {};
        for (var pr in rr)
          if (Object.prototype.hasOwnProperty.call(rr, pr)) {
            if (Lr.indexOf(pr) >= 0) continue;
            tr[pr] = rr[pr]
          } return tr
      }(rr, Lr);
      if (Object.getOwnPropertySymbols) {
        var Kr = Object.getOwnPropertySymbols(rr);
        for (pr = 0; pr < Kr.length; pr++) tr = Kr[pr], Lr.indexOf(tr) >= 0 || Object.prototype.propertyIsEnumerable.call(rr, tr) && (sr[tr] = rr[tr])
      }
      return sr
    }

    function Pr(rr) {
      return rr.value
    }
    var or = function(rr) {
      function Lr() {
        var rr;
        ! function(rr, Lr) {
          if (!(rr instanceof Lr)) throw new TypeError("Cannot call a class as a function")
        }(this, Lr);
        for (var tr = arguments.length, pr = new Array(tr), sr = 0; sr < tr; sr++) pr[sr] = arguments[sr];
        return Tr(rr = Fr(this, Lr, [].concat(pr)), "lastBoundingBox", {
          width: -1,
          height: -1
        }), rr
      }
      return function(rr, Lr) {
        if ("function" !== typeof Lr && null !== Lr) throw new TypeError("Super expression must either be null or a function");
        rr.prototype = Object.create(Lr && Lr.prototype, {
          constructor: {
            value: rr,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(rr, "prototype", {
          writable: !1
        }), Lr && Dr(rr, Lr)
      }(Lr, rr), tr = Lr, Kr = [{
        key: "getWithHeight",
        value: function(rr, Lr) {
          var tr = Er(Er({}, this.defaultProps), rr.props).layout;
          return "vertical" === tr && (0, cr.w)(rr.props.height) ? {
            height: rr.props.height
          } : "horizontal" === tr ? {
            width: rr.props.width || Lr
          } : null
        }
      }], (sr = [{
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
            var rr = this.wrapperNode.getBoundingClientRect();
            return rr.height = this.wrapperNode.offsetHeight, rr.width = this.wrapperNode.offsetWidth, rr
          }
          return null
        }
      }, {
        key: "updateBBox",
        value: function() {
          var rr = this.props.onBBoxUpdate,
            Lr = this.getBBox();
          Lr ? (Math.abs(Lr.width - this.lastBoundingBox.width) > 1 || Math.abs(Lr.height - this.lastBoundingBox.height) > 1) && (this.lastBoundingBox.width = Lr.width, this.lastBoundingBox.height = Lr.height, rr && rr(Lr)) : -1 === this.lastBoundingBox.width && -1 === this.lastBoundingBox.height || (this.lastBoundingBox.width = -1, this.lastBoundingBox.height = -1, rr && rr(null))
        }
      }, {
        key: "getBBoxSnapshot",
        value: function() {
          return this.lastBoundingBox.width >= 0 && this.lastBoundingBox.height >= 0 ? Er({}, this.lastBoundingBox) : {
            width: 0,
            height: 0
          }
        }
      }, {
        key: "getDefaultPosition",
        value: function(rr) {
          var Lr, tr, pr = this.props,
            sr = pr.layout,
            Kr = pr.align,
            Cr = pr.verticalAlign,
            br = pr.margin,
            kr = pr.chartWidth,
            Sr = pr.chartHeight;
          return rr && (void 0 !== rr.left && null !== rr.left || void 0 !== rr.right && null !== rr.right) || (Lr = "center" === Kr && "vertical" === sr ? {
            left: ((kr || 0) - this.getBBoxSnapshot().width) / 2
          } : "right" === Kr ? {
            right: br && br.right || 0
          } : {
            left: br && br.left || 0
          }), rr && (void 0 !== rr.top && null !== rr.top || void 0 !== rr.bottom && null !== rr.bottom) || (tr = "middle" === Cr ? {
            top: ((Sr || 0) - this.getBBoxSnapshot().height) / 2
          } : "bottom" === Cr ? {
            bottom: br && br.bottom || 0
          } : {
            top: br && br.top || 0
          }), Er(Er({}, Lr), tr)
        }
      }, {
        key: "render",
        value: function() {
          var rr = this,
            Lr = this.props,
            tr = Lr.content,
            sr = Lr.width,
            Kr = Lr.height,
            Cr = Lr.wrapperStyle,
            br = Lr.payloadUniqBy,
            kr = Lr.payload,
            Sr = Er(Er({
              position: "absolute",
              width: sr || "auto",
              height: Kr || "auto"
            }, this.getDefaultPosition(Cr)), Cr);
          return pr.createElement("div", {
            className: "recharts-legend-wrapper",
            style: Sr,
            ref: function(Lr) {
              rr.wrapperNode = Lr
            }
          }, function(rr, Lr) {
            if (pr.isValidElement(rr)) return pr.cloneElement(rr, Lr);
            if ("function" === typeof rr) return pr.createElement(rr, Lr);
            Lr.ref;
            var tr = Wr(Lr, ur);
            return pr.createElement(gr, tr)
          }(tr, Er(Er({}, this.props), {}, {
            payload: (0, lr.c)(kr, br, Pr)
          })))
        }
      }]) && Yr(tr.prototype, sr), Kr && Yr(tr, Kr), Object.defineProperty(tr, "prototype", {
        writable: !1
      }), tr;
      var tr, sr, Kr
    }(pr.PureComponent);
    Tr(or, "displayName", "Legend"), Tr(or, "defaultProps", {
      iconSize: 14,
      layout: "horizontal",
      align: "center",
      verticalAlign: "bottom"
    })
  },
  6335: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => er
    });
    var pr = tr(6344),
      sr = tr(72),
      Kr = tr(6348),
      Cr = tr.n(Kr),
      br = tr(6420),
      kr = tr(6694),
      Sr = tr(6701);

    function Rr(rr) {
      return Rr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, Rr(rr)
    }

    function Nr(rr, Lr) {
      var tr = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var pr = Object.getOwnPropertySymbols(rr);
        Lr && (pr = pr.filter((function(Lr) {
          return Object.getOwnPropertyDescriptor(rr, Lr).enumerable
        }))), tr.push.apply(tr, pr)
      }
      return tr
    }

    function yr(rr) {
      for (var Lr = 1; Lr < arguments.length; Lr++) {
        var tr = null != arguments[Lr] ? arguments[Lr] : {};
        Lr % 2 ? Nr(Object(tr), !0).forEach((function(Lr) {
          qr(rr, Lr, tr[Lr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(tr)) : Nr(Object(tr)).forEach((function(Lr) {
          Object.defineProperty(rr, Lr, Object.getOwnPropertyDescriptor(tr, Lr))
        }))
      }
      return rr
    }

    function qr(rr, Lr, tr) {
      return (Lr = function(rr) {
        var Lr = function(rr, Lr) {
          if ("object" != Rr(rr) || !rr) return rr;
          var tr = rr[Symbol.toPrimitive];
          if (void 0 !== tr) {
            var pr = tr.call(rr, Lr || "default");
            if ("object" != Rr(pr)) return pr;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Lr ? String : Number)(rr)
        }(rr, "string");
        return "symbol" == Rr(Lr) ? Lr : Lr + ""
      }(Lr)) in rr ? Object.defineProperty(rr, Lr, {
        value: tr,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Lr] = tr, rr
    }

    function Br(rr, Lr) {
      return function(rr) {
        if (Array.isArray(rr)) return rr
      }(rr) || function(rr, Lr) {
        var tr = null == rr ? null : "undefined" != typeof Symbol && rr[Symbol.iterator] || rr["@@iterator"];
        if (null != tr) {
          var pr, sr, Kr, Cr, br = [],
            kr = !0,
            Sr = !1;
          try {
            if (Kr = (tr = tr.call(rr)).next, 0 === Lr) {
              if (Object(tr) !== tr) return;
              kr = !1
            } else
              for (; !(kr = (pr = Kr.call(tr)).done) && (br.push(pr.value), br.length !== Lr); kr = !0);
          } catch (rr) {
            Sr = !0, sr = rr
          } finally {
            try {
              if (!kr && null != tr.return && (Cr = tr.return(), Object(Cr) !== Cr)) return
            } finally {
              if (Sr) throw sr
            }
          }
          return br
        }
      }(rr, Lr) || function(rr, Lr) {
        if (!rr) return;
        if ("string" === typeof rr) return ar(rr, Lr);
        var tr = Object.prototype.toString.call(rr).slice(8, -1);
        "Object" === tr && rr.constructor && (tr = rr.constructor.name);
        if ("Map" === tr || "Set" === tr) return Array.from(rr);
        if ("Arguments" === tr || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(tr)) return ar(rr, Lr)
      }(rr, Lr) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function ar(rr, Lr) {
      (null == Lr || Lr > rr.length) && (Lr = rr.length);
      for (var tr = 0, pr = new Array(Lr); tr < Lr; tr++) pr[tr] = rr[tr];
      return pr
    }
    var er = (0, sr.forwardRef)((function(rr, Lr) {
      var tr = rr.aspect,
        Kr = rr.initialDimension,
        Rr = void 0 === Kr ? {
          width: -1,
          height: -1
        } : Kr,
        Nr = rr.width,
        qr = void 0 === Nr ? "100%" : Nr,
        ar = rr.height,
        er = void 0 === ar ? "100%" : ar,
        Zr = rr.minWidth,
        vr = void 0 === Zr ? 0 : Zr,
        wr = rr.minHeight,
        xr = rr.maxHeight,
        jr = rr.children,
        gr = rr.debounce,
        cr = void 0 === gr ? 0 : gr,
        lr = rr.id,
        fr = rr.className,
        ur = rr.vx,
        Hr = rr.style,
        Er = void 0 === Hr ? {} : Hr,
        Yr = (0, sr.useRef)(null),
        Fr = (0, sr.useRef)();
      Fr.current = ur, (0, sr.useImperativeHandle)(Lr, (function() {
        return Object.defineProperty(Yr.current, "current", {
          get: function() {
            return console.warn("The usage of ref.current.current is deprecated and will no longer be supported."), Yr.current
          },
          configurable: !0
        })
      }));
      var ir = Br((0, sr.useState)({
          containerWidth: Rr.width,
          containerHeight: Rr.height
        }), 2),
        nr = ir[0],
        Dr = ir[1],
        Tr = (0, sr.useCallback)((function(rr, Lr) {
          Dr((function(tr) {
            var pr = Math.round(rr),
              sr = Math.round(Lr);
            return tr.containerWidth === pr && tr.containerHeight === sr ? tr : {
              containerWidth: pr,
              containerHeight: sr
            }
          }))
        }), []);
      (0, sr.useEffect)((function() {
        var rr = function(rr) {
          var Lr, tr = rr[0].contentRect,
            pr = tr.width,
            sr = tr.height;
          Tr(pr, sr), null === (Lr = Fr.current) || void 0 === Lr || Lr.call(Fr, pr, sr)
        };
        cr > 0 && (rr = Cr()(rr, cr, {
          trailing: !0,
          leading: !1
        }));
        var Lr = new ResizeObserver(rr),
          tr = Yr.current.getBoundingClientRect(),
          pr = tr.width,
          sr = tr.height;
        return Tr(pr, sr), Lr.observe(Yr.current),
          function() {
            Lr.disconnect()
          }
      }), [Tr, cr]);
      var Jr = (0, sr.useMemo)((function() {
        var rr = nr.containerWidth,
          Lr = nr.containerHeight;
        if (rr < 0 || Lr < 0) return null;
        (0, kr.e)((0, br.x)(qr) || (0, br.x)(er), "The width(%s) and height(%s) are both fixed numbers,\n       maybe you don't need to use a ResponsiveContainer.", qr, er), (0, kr.e)(!tr || tr > 0, "The aspect(%s) must be greater than zero.", tr);
        var pr = (0, br.x)(qr) ? rr : qr,
          Kr = (0, br.x)(er) ? Lr : er;
        tr && tr > 0 && (pr ? Kr = pr / tr : Kr && (pr = Kr * tr), xr && Kr > xr && (Kr = xr)), (0, kr.e)(pr > 0 || Kr > 0, "The width(%s) and height(%s) of chart should be greater than 0,\n       please check the style of container, or the props width(%s) and height(%s),\n       or add a minWidth(%s) or minHeight(%s) or use aspect(%s) to control the\n       height and width.", pr, Kr, qr, er, vr, wr, tr);
        var Cr = !Array.isArray(jr) && (0, Sr.l)(jr.type).endsWith("Chart");
        return sr.Children.map(jr, (function(rr) {
          return sr.isValidElement(rr) ? (0, sr.cloneElement)(rr, yr({
            width: pr,
            height: Kr
          }, Cr ? {
            style: yr({
              height: "100%",
              width: "100%",
              maxHeight: Kr,
              maxWidth: pr
            }, rr.props.style)
          } : {})) : rr
        }))
      }), [tr, jr, er, xr, wr, vr, nr, qr]);
      return sr.createElement("div", {
        id: lr ? "".concat(lr) : void 0,
        className: (0, pr.d)("recharts-responsive-container", fr),
        style: yr(yr({}, Er), {}, {
          width: qr,
          height: er,
          minWidth: vr,
          minHeight: wr,
          maxHeight: xr
        }),
        ref: Yr
      }, Jr)
    }))
  },
  7405: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Or
    });
    var pr = tr(72),
      sr = tr(6685),
      Kr = tr.n(sr),
      Cr = tr(6344),
      br = tr(6420),
      kr = tr(7259),
      Sr = tr(6701),
      Rr = tr(7414);

    function Nr(rr) {
      return Nr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, Nr(rr)
    }

    function yr(rr, Lr) {
      return function(rr) {
        if (Array.isArray(rr)) return rr
      }(rr) || function(rr, Lr) {
        var tr = null == rr ? null : "undefined" != typeof Symbol && rr[Symbol.iterator] || rr["@@iterator"];
        if (null != tr) {
          var pr, sr, Kr, Cr, br = [],
            kr = !0,
            Sr = !1;
          try {
            if (Kr = (tr = tr.call(rr)).next, 0 === Lr) {
              if (Object(tr) !== tr) return;
              kr = !1
            } else
              for (; !(kr = (pr = Kr.call(tr)).done) && (br.push(pr.value), br.length !== Lr); kr = !0);
          } catch (rr) {
            Sr = !0, sr = rr
          } finally {
            try {
              if (!kr && null != tr.return && (Cr = tr.return(), Object(Cr) !== Cr)) return
            } finally {
              if (Sr) throw sr
            }
          }
          return br
        }
      }(rr, Lr) || function(rr, Lr) {
        if (!rr) return;
        if ("string" === typeof rr) return qr(rr, Lr);
        var tr = Object.prototype.toString.call(rr).slice(8, -1);
        "Object" === tr && rr.constructor && (tr = rr.constructor.name);
        if ("Map" === tr || "Set" === tr) return Array.from(rr);
        if ("Arguments" === tr || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(tr)) return qr(rr, Lr)
      }(rr, Lr) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function qr(rr, Lr) {
      (null == Lr || Lr > rr.length) && (Lr = rr.length);
      for (var tr = 0, pr = new Array(Lr); tr < Lr; tr++) pr[tr] = rr[tr];
      return pr
    }

    function Br(rr, Lr) {
      for (var tr = 0; tr < Lr.length; tr++) {
        var pr = Lr[tr];
        pr.enumerable = pr.enumerable || !1, pr.configurable = !0, "value" in pr && (pr.writable = !0), Object.defineProperty(rr, ar(pr.key), pr)
      }
    }

    function ar(rr) {
      var Lr = function(rr, Lr) {
        if ("object" != Nr(rr) || !rr) return rr;
        var tr = rr[Symbol.toPrimitive];
        if (void 0 !== tr) {
          var pr = tr.call(rr, Lr || "default");
          if ("object" != Nr(pr)) return pr;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Lr ? String : Number)(rr)
      }(rr, "string");
      return "symbol" == Nr(Lr) ? Lr : Lr + ""
    }
    var er = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([*/])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,
      Zr = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([+-])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,
      vr = /^px|cm|vh|vw|em|rem|%|mm|in|pt|pc|ex|ch|vmin|vmax|Q$/,
      wr = /(-?\d+(?:\.\d+)?)([a-zA-Z%]+)?/,
      xr = {
        cm: 96 / 2.54,
        mm: 96 / 25.4,
        pt: 96 / 72,
        pc: 16,
        in: 96,
        Q: 96 / 101.6,
        px: 1
      },
      jr = Object.keys(xr),
      gr = "NaN";
    var cr = function() {
      function rr(Lr, tr) {
        ! function(rr, Lr) {
          if (!(rr instanceof Lr)) throw new TypeError("Cannot call a class as a function")
        }(this, rr), this.num = Lr, this.unit = tr, this.num = Lr, this.unit = tr, Number.isNaN(Lr) && (this.unit = ""), "" === tr || vr.test(tr) || (this.num = NaN, this.unit = ""), jr.includes(tr) && (this.num = function(rr, Lr) {
          return rr * xr[Lr]
        }(Lr, tr), this.unit = "px")
      }
      return Lr = rr, pr = [{
        key: "parse",
        value: function(Lr) {
          var tr, pr = yr(null !== (tr = wr.exec(Lr)) && void 0 !== tr ? tr : [], 3),
            sr = pr[1],
            Kr = pr[2];
          return new rr(parseFloat(sr), null !== Kr && void 0 !== Kr ? Kr : "")
        }
      }], (tr = [{
        key: "add",
        value: function(Lr) {
          return this.unit !== Lr.unit ? new rr(NaN, "") : new rr(this.num + Lr.num, this.unit)
        }
      }, {
        key: "subtract",
        value: function(Lr) {
          return this.unit !== Lr.unit ? new rr(NaN, "") : new rr(this.num - Lr.num, this.unit)
        }
      }, {
        key: "multiply",
        value: function(Lr) {
          return "" !== this.unit && "" !== Lr.unit && this.unit !== Lr.unit ? new rr(NaN, "") : new rr(this.num * Lr.num, this.unit || Lr.unit)
        }
      }, {
        key: "divide",
        value: function(Lr) {
          return "" !== this.unit && "" !== Lr.unit && this.unit !== Lr.unit ? new rr(NaN, "") : new rr(this.num / Lr.num, this.unit || Lr.unit)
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
      }]) && Br(Lr.prototype, tr), pr && Br(Lr, pr), Object.defineProperty(Lr, "prototype", {
        writable: !1
      }), Lr;
      var Lr, tr, pr
    }();

    function lr(rr) {
      if (rr.includes(gr)) return gr;
      for (var Lr = rr; Lr.includes("*") || Lr.includes("/");) {
        var tr, pr = yr(null !== (tr = er.exec(Lr)) && void 0 !== tr ? tr : [], 4),
          sr = pr[1],
          Kr = pr[2],
          Cr = pr[3],
          br = cr.parse(null !== sr && void 0 !== sr ? sr : ""),
          kr = cr.parse(null !== Cr && void 0 !== Cr ? Cr : ""),
          Sr = "*" === Kr ? br.multiply(kr) : br.divide(kr);
        if (Sr.isNaN()) return gr;
        Lr = Lr.replace(er, Sr.toString())
      }
      for (; Lr.includes("+") || /.-\d+(?:\.\d+)?/.test(Lr);) {
        var Rr, Nr = yr(null !== (Rr = Zr.exec(Lr)) && void 0 !== Rr ? Rr : [], 4),
          qr = Nr[1],
          Br = Nr[2],
          ar = Nr[3],
          vr = cr.parse(null !== qr && void 0 !== qr ? qr : ""),
          wr = cr.parse(null !== ar && void 0 !== ar ? ar : ""),
          xr = "+" === Br ? vr.add(wr) : vr.subtract(wr);
        if (xr.isNaN()) return gr;
        Lr = Lr.replace(Zr, xr.toString())
      }
      return Lr
    }
    var fr = /\(([^()]*)\)/;

    function ur(rr) {
      var Lr = rr.replace(/\s+/g, "");
      return Lr = function(rr) {
        for (var Lr = rr; Lr.includes("(");) {
          var tr = yr(fr.exec(Lr), 2)[1];
          Lr = Lr.replace(fr, lr(tr))
        }
        return Lr
      }(Lr), Lr = lr(Lr)
    }

    function Hr(rr) {
      var Lr = function(rr) {
        try {
          return ur(rr)
        } catch (Lr) {
          return gr
        }
      }(rr.slice(5, -1));
      return Lr === gr ? "" : Lr
    }
    var Er = ["x", "y", "lineHeight", "capHeight", "scaleToFit", "textAnchor", "verticalAnchor", "fill"],
      Yr = ["dx", "dy", "angle", "className", "breakAll"];

    function Fr() {
      return Fr = Object.assign ? Object.assign.bind() : function(rr) {
        for (var Lr = 1; Lr < arguments.length; Lr++) {
          var tr = arguments[Lr];
          for (var pr in tr) Object.prototype.hasOwnProperty.call(tr, pr) && (rr[pr] = tr[pr])
        }
        return rr
      }, Fr.apply(this, arguments)
    }

    function ir(rr, Lr) {
      if (null == rr) return {};
      var tr, pr, sr = function(rr, Lr) {
        if (null == rr) return {};
        var tr = {};
        for (var pr in rr)
          if (Object.prototype.hasOwnProperty.call(rr, pr)) {
            if (Lr.indexOf(pr) >= 0) continue;
            tr[pr] = rr[pr]
          } return tr
      }(rr, Lr);
      if (Object.getOwnPropertySymbols) {
        var Kr = Object.getOwnPropertySymbols(rr);
        for (pr = 0; pr < Kr.length; pr++) tr = Kr[pr], Lr.indexOf(tr) >= 0 || Object.prototype.propertyIsEnumerable.call(rr, tr) && (sr[tr] = rr[tr])
      }
      return sr
    }

    function nr(rr, Lr) {
      return function(rr) {
        if (Array.isArray(rr)) return rr
      }(rr) || function(rr, Lr) {
        var tr = null == rr ? null : "undefined" != typeof Symbol && rr[Symbol.iterator] || rr["@@iterator"];
        if (null != tr) {
          var pr, sr, Kr, Cr, br = [],
            kr = !0,
            Sr = !1;
          try {
            if (Kr = (tr = tr.call(rr)).next, 0 === Lr) {
              if (Object(tr) !== tr) return;
              kr = !1
            } else
              for (; !(kr = (pr = Kr.call(tr)).done) && (br.push(pr.value), br.length !== Lr); kr = !0);
          } catch (rr) {
            Sr = !0, sr = rr
          } finally {
            try {
              if (!kr && null != tr.return && (Cr = tr.return(), Object(Cr) !== Cr)) return
            } finally {
              if (Sr) throw sr
            }
          }
          return br
        }
      }(rr, Lr) || function(rr, Lr) {
        if (!rr) return;
        if ("string" === typeof rr) return Dr(rr, Lr);
        var tr = Object.prototype.toString.call(rr).slice(8, -1);
        "Object" === tr && rr.constructor && (tr = rr.constructor.name);
        if ("Map" === tr || "Set" === tr) return Array.from(rr);
        if ("Arguments" === tr || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(tr)) return Dr(rr, Lr)
      }(rr, Lr) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Dr(rr, Lr) {
      (null == Lr || Lr > rr.length) && (Lr = rr.length);
      for (var tr = 0, pr = new Array(Lr); tr < Lr; tr++) pr[tr] = rr[tr];
      return pr
    }
    var Tr = /[ \f\n\r\t\v\u2028\u2029]+/,
      Jr = function(rr) {
        var Lr = rr.children,
          tr = rr.breakAll,
          pr = rr.style;
        try {
          var sr = [];
          return Kr()(Lr) || (sr = tr ? Lr.toString().split("") : Lr.toString().split(Tr)), {
            wordsWithComputedWidth: sr.map((function(rr) {
              return {
                word: rr,
                width: (0, Rr.g)(rr, pr).width
              }
            })),
            spaceWidth: tr ? 0 : (0, Rr.g)("\xa0", pr).width
          }
        } catch (Cr) {
          return null
        }
      },
      Wr = function(rr) {
        return [{
          words: Kr()(rr) ? [] : rr.toString().split(Tr)
        }]
      },
      Pr = function(rr) {
        var Lr = rr.width,
          tr = rr.scaleToFit,
          pr = rr.children,
          sr = rr.style,
          Kr = rr.breakAll,
          Cr = rr.maxLines;
        if ((Lr || tr) && !kr.d.isSsr) {
          var Sr = Jr({
            breakAll: Kr,
            children: pr,
            style: sr
          });
          return Sr ? function(rr, Lr, tr, pr, sr) {
            var Kr = rr.maxLines,
              Cr = rr.children,
              kr = rr.style,
              Sr = rr.breakAll,
              Rr = (0, br.w)(Kr),
              Nr = Cr,
              yr = function() {
                return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : []).reduce((function(rr, Lr) {
                  var Kr = Lr.word,
                    Cr = Lr.width,
                    br = rr[rr.length - 1];
                  if (br && (null == pr || sr || br.width + Cr + tr < Number(pr))) br.words.push(Kr), br.width += Cr + tr;
                  else {
                    var kr = {
                      words: [Kr],
                      width: Cr
                    };
                    rr.push(kr)
                  }
                  return rr
                }), [])
              },
              qr = yr(Lr);
            if (!Rr) return qr;
            for (var Br, ar = function(rr) {
                var Lr = Nr.slice(0, rr),
                  tr = Jr({
                    breakAll: Sr,
                    style: kr,
                    children: Lr + "\u2026"
                  }).wordsWithComputedWidth,
                  sr = yr(tr),
                  Cr = sr.length > Kr || function(rr) {
                    return rr.reduce((function(rr, Lr) {
                      return rr.width > Lr.width ? rr : Lr
                    }))
                  }(sr).width > Number(pr);
                return [Cr, sr]
              }, er = 0, Zr = Nr.length - 1, vr = 0; er <= Zr && vr <= Nr.length - 1;) {
              var wr = Math.floor((er + Zr) / 2),
                xr = nr(ar(wr - 1), 2),
                jr = xr[0],
                gr = xr[1],
                cr = nr(ar(wr), 1)[0];
              if (jr || cr || (er = wr + 1), jr && cr && (Zr = wr - 1), !jr && cr) {
                Br = gr;
                break
              }
              vr++
            }
            return Br || qr
          }({
            breakAll: Kr,
            children: pr,
            maxLines: Cr,
            style: sr
          }, Sr.wordsWithComputedWidth, Sr.spaceWidth, Lr, tr) : Wr(pr)
        }
        return Wr(pr)
      },
      or = "#808080",
      Or = function(rr) {
        var Lr = rr.x,
          tr = void 0 === Lr ? 0 : Lr,
          sr = rr.y,
          Kr = void 0 === sr ? 0 : sr,
          kr = rr.lineHeight,
          Rr = void 0 === kr ? "1em" : kr,
          Nr = rr.capHeight,
          yr = void 0 === Nr ? "0.71em" : Nr,
          qr = rr.scaleToFit,
          Br = void 0 !== qr && qr,
          ar = rr.textAnchor,
          er = void 0 === ar ? "start" : ar,
          Zr = rr.verticalAnchor,
          vr = void 0 === Zr ? "end" : Zr,
          wr = rr.fill,
          xr = void 0 === wr ? or : wr,
          jr = ir(rr, Er),
          gr = (0, pr.useMemo)((function() {
            return Pr({
              breakAll: jr.breakAll,
              children: jr.children,
              maxLines: jr.maxLines,
              scaleToFit: Br,
              style: jr.style,
              width: jr.width
            })
          }), [jr.breakAll, jr.children, jr.maxLines, Br, jr.style, jr.width]),
          cr = jr.dx,
          lr = jr.dy,
          fr = jr.angle,
          ur = jr.className,
          nr = jr.breakAll,
          Dr = ir(jr, Yr);
        if (!(0, br.t)(tr) || !(0, br.t)(Kr)) return null;
        var Tr, Jr = tr + ((0, br.w)(cr) ? cr : 0),
          Wr = Kr + ((0, br.w)(lr) ? lr : 0);
        switch (vr) {
          case "start":
            Tr = Hr("calc(".concat(yr, ")"));
            break;
          case "middle":
            Tr = Hr("calc(".concat((gr.length - 1) / 2, " * -").concat(Rr, " + (").concat(yr, " / 2))"));
            break;
          default:
            Tr = Hr("calc(".concat(gr.length - 1, " * -").concat(Rr, ")"))
        }
        var Or = [];
        if (Br) {
          var Ar = gr[0].width,
            dr = jr.width;
          Or.push("scale(".concat(((0, br.w)(dr) ? dr / Ar : 1) / Ar, ")"))
        }
        return fr && Or.push("rotate(".concat(fr, ", ").concat(Jr, ", ").concat(Wr, ")")), Or.length && (Dr.transform = Or.join(" ")), pr.createElement("text", Fr({}, (0, Sr.e)(Dr, !0), {
          x: Jr,
          y: Wr,
          className: (0, Cr.d)("recharts-text", ur),
          textAnchor: er,
          fill: xr.includes("url") ? or : xr
        }), gr.map((function(rr, Lr) {
          var tr = rr.words.join(nr ? "" : " ");
          return pr.createElement("tspan", {
            x: Jr,
            dy: 0 === Lr ? Tr : Rr,
            key: "".concat(tr, "-").concat(Lr)
          }, tr)
        })))
      }
  },
  7250: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Vr
    });
    var pr = tr(72),
      sr = tr(6782),
      Kr = tr.n(sr),
      Cr = tr(6685),
      br = tr.n(Cr),
      kr = tr(6344),
      Sr = tr(6420);

    function Rr(rr) {
      return Rr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, Rr(rr)
    }

    function Nr() {
      return Nr = Object.assign ? Object.assign.bind() : function(rr) {
        for (var Lr = 1; Lr < arguments.length; Lr++) {
          var tr = arguments[Lr];
          for (var pr in tr) Object.prototype.hasOwnProperty.call(tr, pr) && (rr[pr] = tr[pr])
        }
        return rr
      }, Nr.apply(this, arguments)
    }

    function yr(rr, Lr) {
      return function(rr) {
        if (Array.isArray(rr)) return rr
      }(rr) || function(rr, Lr) {
        var tr = null == rr ? null : "undefined" != typeof Symbol && rr[Symbol.iterator] || rr["@@iterator"];
        if (null != tr) {
          var pr, sr, Kr, Cr, br = [],
            kr = !0,
            Sr = !1;
          try {
            if (Kr = (tr = tr.call(rr)).next, 0 === Lr) {
              if (Object(tr) !== tr) return;
              kr = !1
            } else
              for (; !(kr = (pr = Kr.call(tr)).done) && (br.push(pr.value), br.length !== Lr); kr = !0);
          } catch (rr) {
            Sr = !0, sr = rr
          } finally {
            try {
              if (!kr && null != tr.return && (Cr = tr.return(), Object(Cr) !== Cr)) return
            } finally {
              if (Sr) throw sr
            }
          }
          return br
        }
      }(rr, Lr) || function(rr, Lr) {
        if (!rr) return;
        if ("string" === typeof rr) return qr(rr, Lr);
        var tr = Object.prototype.toString.call(rr).slice(8, -1);
        "Object" === tr && rr.constructor && (tr = rr.constructor.name);
        if ("Map" === tr || "Set" === tr) return Array.from(rr);
        if ("Arguments" === tr || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(tr)) return qr(rr, Lr)
      }(rr, Lr) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function qr(rr, Lr) {
      (null == Lr || Lr > rr.length) && (Lr = rr.length);
      for (var tr = 0, pr = new Array(Lr); tr < Lr; tr++) pr[tr] = rr[tr];
      return pr
    }

    function Br(rr, Lr) {
      var tr = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var pr = Object.getOwnPropertySymbols(rr);
        Lr && (pr = pr.filter((function(Lr) {
          return Object.getOwnPropertyDescriptor(rr, Lr).enumerable
        }))), tr.push.apply(tr, pr)
      }
      return tr
    }

    function ar(rr) {
      for (var Lr = 1; Lr < arguments.length; Lr++) {
        var tr = null != arguments[Lr] ? arguments[Lr] : {};
        Lr % 2 ? Br(Object(tr), !0).forEach((function(Lr) {
          er(rr, Lr, tr[Lr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(tr)) : Br(Object(tr)).forEach((function(Lr) {
          Object.defineProperty(rr, Lr, Object.getOwnPropertyDescriptor(tr, Lr))
        }))
      }
      return rr
    }

    function er(rr, Lr, tr) {
      return (Lr = function(rr) {
        var Lr = function(rr, Lr) {
          if ("object" != Rr(rr) || !rr) return rr;
          var tr = rr[Symbol.toPrimitive];
          if (void 0 !== tr) {
            var pr = tr.call(rr, Lr || "default");
            if ("object" != Rr(pr)) return pr;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Lr ? String : Number)(rr)
        }(rr, "string");
        return "symbol" == Rr(Lr) ? Lr : Lr + ""
      }(Lr)) in rr ? Object.defineProperty(rr, Lr, {
        value: tr,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Lr] = tr, rr
    }

    function Zr(rr) {
      return Array.isArray(rr) && (0, Sr.t)(rr[0]) && (0, Sr.t)(rr[1]) ? rr.join(" ~ ") : rr
    }
    var vr = function(rr) {
      var Lr = rr.separator,
        tr = void 0 === Lr ? " : " : Lr,
        sr = rr.contentStyle,
        Cr = void 0 === sr ? {} : sr,
        Rr = rr.itemStyle,
        qr = void 0 === Rr ? {} : Rr,
        Br = rr.labelStyle,
        er = void 0 === Br ? {} : Br,
        vr = rr.payload,
        wr = rr.formatter,
        xr = rr.itemSorter,
        jr = rr.wrapperClassName,
        gr = rr.labelClassName,
        cr = rr.label,
        lr = rr.labelFormatter,
        fr = rr.accessibilityLayer,
        ur = void 0 !== fr && fr,
        Hr = ar({
          margin: 0,
          padding: 10,
          backgroundColor: "#fff",
          border: "1px solid #ccc",
          whiteSpace: "nowrap"
        }, Cr),
        Er = ar({
          margin: 0
        }, er),
        Yr = !br()(cr),
        Fr = Yr ? cr : "",
        ir = (0, kr.d)("recharts-default-tooltip", jr),
        nr = (0, kr.d)("recharts-tooltip-label", gr);
      Yr && lr && void 0 !== vr && null !== vr && (Fr = lr(cr, vr));
      var Dr = ur ? {
        role: "status",
        "aria-live": "assertive"
      } : {};
      return pr.createElement("div", Nr({
        className: ir,
        style: Hr
      }, Dr), pr.createElement("p", {
        className: nr,
        style: Er
      }, pr.isValidElement(Fr) ? Fr : "".concat(Fr)), function() {
        if (vr && vr.length) {
          var rr = (xr ? Kr()(vr, xr) : vr).map((function(rr, Lr) {
            if ("none" === rr.type) return null;
            var sr = ar({
                display: "block",
                paddingTop: 4,
                paddingBottom: 4,
                color: rr.color || "#000"
              }, qr),
              Kr = rr.formatter || wr || Zr,
              Cr = rr.value,
              br = rr.name,
              kr = Cr,
              Rr = br;
            if (Kr && null != kr && null != Rr) {
              var Nr = Kr(Cr, br, rr, Lr, vr);
              if (Array.isArray(Nr)) {
                var Br = yr(Nr, 2);
                kr = Br[0], Rr = Br[1]
              } else kr = Nr
            }
            return pr.createElement("li", {
              className: "recharts-tooltip-item",
              key: "tooltip-item-".concat(Lr),
              style: sr
            }, (0, Sr.t)(Rr) ? pr.createElement("span", {
              className: "recharts-tooltip-item-name"
            }, Rr) : null, (0, Sr.t)(Rr) ? pr.createElement("span", {
              className: "recharts-tooltip-item-separator"
            }, tr) : null, pr.createElement("span", {
              className: "recharts-tooltip-item-value"
            }, kr), pr.createElement("span", {
              className: "recharts-tooltip-item-unit"
            }, rr.unit || ""))
          }));
          return pr.createElement("ul", {
            className: "recharts-tooltip-item-list",
            style: {
              padding: 0,
              margin: 0
            }
          }, rr)
        }
        return null
      }())
    };

    function wr(rr) {
      return wr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, wr(rr)
    }

    function xr(rr, Lr, tr) {
      return (Lr = function(rr) {
        var Lr = function(rr, Lr) {
          if ("object" != wr(rr) || !rr) return rr;
          var tr = rr[Symbol.toPrimitive];
          if (void 0 !== tr) {
            var pr = tr.call(rr, Lr || "default");
            if ("object" != wr(pr)) return pr;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Lr ? String : Number)(rr)
        }(rr, "string");
        return "symbol" == wr(Lr) ? Lr : Lr + ""
      }(Lr)) in rr ? Object.defineProperty(rr, Lr, {
        value: tr,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Lr] = tr, rr
    }
    var jr = "recharts-tooltip-wrapper",
      gr = {
        visibility: "hidden"
      };

    function cr(rr) {
      var Lr = rr.coordinate,
        tr = rr.translateX,
        pr = rr.translateY;
      return (0, kr.d)(jr, xr(xr(xr(xr({}, "".concat(jr, "-right"), (0, Sr.w)(tr) && Lr && (0, Sr.w)(Lr.x) && tr >= Lr.x), "".concat(jr, "-left"), (0, Sr.w)(tr) && Lr && (0, Sr.w)(Lr.x) && tr < Lr.x), "".concat(jr, "-bottom"), (0, Sr.w)(pr) && Lr && (0, Sr.w)(Lr.y) && pr >= Lr.y), "".concat(jr, "-top"), (0, Sr.w)(pr) && Lr && (0, Sr.w)(Lr.y) && pr < Lr.y))
    }

    function lr(rr) {
      var Lr = rr.allowEscapeViewBox,
        tr = rr.coordinate,
        pr = rr.key,
        sr = rr.offsetTopLeft,
        Kr = rr.position,
        Cr = rr.reverseDirection,
        br = rr.tooltipDimension,
        kr = rr.viewBox,
        Rr = rr.viewBoxDimension;
      if (Kr && (0, Sr.w)(Kr[pr])) return Kr[pr];
      var Nr = tr[pr] - br - sr,
        yr = tr[pr] + sr;
      return Lr[pr] ? Cr[pr] ? Nr : yr : Cr[pr] ? Nr < kr[pr] ? Math.max(yr, kr[pr]) : Math.max(Nr, kr[pr]) : yr + br > kr[pr] + Rr ? Math.max(Nr, kr[pr]) : Math.max(yr, kr[pr])
    }

    function fr(rr) {
      return fr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, fr(rr)
    }

    function ur(rr, Lr) {
      var tr = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var pr = Object.getOwnPropertySymbols(rr);
        Lr && (pr = pr.filter((function(Lr) {
          return Object.getOwnPropertyDescriptor(rr, Lr).enumerable
        }))), tr.push.apply(tr, pr)
      }
      return tr
    }

    function Hr(rr) {
      for (var Lr = 1; Lr < arguments.length; Lr++) {
        var tr = null != arguments[Lr] ? arguments[Lr] : {};
        Lr % 2 ? ur(Object(tr), !0).forEach((function(Lr) {
          Dr(rr, Lr, tr[Lr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(tr)) : ur(Object(tr)).forEach((function(Lr) {
          Object.defineProperty(rr, Lr, Object.getOwnPropertyDescriptor(tr, Lr))
        }))
      }
      return rr
    }

    function Er(rr, Lr) {
      for (var tr = 0; tr < Lr.length; tr++) {
        var pr = Lr[tr];
        pr.enumerable = pr.enumerable || !1, pr.configurable = !0, "value" in pr && (pr.writable = !0), Object.defineProperty(rr, Tr(pr.key), pr)
      }
    }

    function Yr(rr, Lr, tr) {
      return Lr = ir(Lr),
        function(rr, Lr) {
          if (Lr && ("object" === fr(Lr) || "function" === typeof Lr)) return Lr;
          if (void 0 !== Lr) throw new TypeError("Derived constructors may only return object or undefined");
          return function(rr) {
            if (void 0 === rr) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return rr
          }(rr)
        }(rr, Fr() ? Reflect.construct(Lr, tr || [], ir(rr).constructor) : Lr.apply(rr, tr))
    }

    function Fr() {
      try {
        var rr = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (rr) {}
      return (Fr = function() {
        return !!rr
      })()
    }

    function ir(rr) {
      return ir = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(rr) {
        return rr.__proto__ || Object.getPrototypeOf(rr)
      }, ir(rr)
    }

    function nr(rr, Lr) {
      return nr = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(rr, Lr) {
        return rr.__proto__ = Lr, rr
      }, nr(rr, Lr)
    }

    function Dr(rr, Lr, tr) {
      return (Lr = Tr(Lr)) in rr ? Object.defineProperty(rr, Lr, {
        value: tr,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Lr] = tr, rr
    }

    function Tr(rr) {
      var Lr = function(rr, Lr) {
        if ("object" != fr(rr) || !rr) return rr;
        var tr = rr[Symbol.toPrimitive];
        if (void 0 !== tr) {
          var pr = tr.call(rr, Lr || "default");
          if ("object" != fr(pr)) return pr;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Lr ? String : Number)(rr)
      }(rr, "string");
      return "symbol" == fr(Lr) ? Lr : Lr + ""
    }
    var Jr = function(rr) {
        function Lr() {
          var rr;
          ! function(rr, Lr) {
            if (!(rr instanceof Lr)) throw new TypeError("Cannot call a class as a function")
          }(this, Lr);
          for (var tr = arguments.length, pr = new Array(tr), sr = 0; sr < tr; sr++) pr[sr] = arguments[sr];
          return Dr(rr = Yr(this, Lr, [].concat(pr)), "state", {
            dismissed: !1,
            dismissedAtCoordinate: {
              x: 0,
              y: 0
            },
            lastBoundingBox: {
              width: -1,
              height: -1
            }
          }), Dr(rr, "handleKeyDown", (function(Lr) {
            var tr, pr, sr, Kr;
            "Escape" === Lr.key && rr.setState({
              dismissed: !0,
              dismissedAtCoordinate: {
                x: null !== (tr = null === (pr = rr.props.coordinate) || void 0 === pr ? void 0 : pr.x) && void 0 !== tr ? tr : 0,
                y: null !== (sr = null === (Kr = rr.props.coordinate) || void 0 === Kr ? void 0 : Kr.y) && void 0 !== sr ? sr : 0
              }
            })
          })), rr
        }
        return function(rr, Lr) {
          if ("function" !== typeof Lr && null !== Lr) throw new TypeError("Super expression must either be null or a function");
          rr.prototype = Object.create(Lr && Lr.prototype, {
            constructor: {
              value: rr,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(rr, "prototype", {
            writable: !1
          }), Lr && nr(rr, Lr)
        }(Lr, rr), tr = Lr, (sr = [{
          key: "updateBBox",
          value: function() {
            if (this.wrapperNode && this.wrapperNode.getBoundingClientRect) {
              var rr = this.wrapperNode.getBoundingClientRect();
              (Math.abs(rr.width - this.state.lastBoundingBox.width) > 1 || Math.abs(rr.height - this.state.lastBoundingBox.height) > 1) && this.setState({
                lastBoundingBox: {
                  width: rr.width,
                  height: rr.height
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
            var rr, Lr;
            this.props.active && this.updateBBox(), this.state.dismissed && ((null === (rr = this.props.coordinate) || void 0 === rr ? void 0 : rr.x) === this.state.dismissedAtCoordinate.x && (null === (Lr = this.props.coordinate) || void 0 === Lr ? void 0 : Lr.y) === this.state.dismissedAtCoordinate.y || (this.state.dismissed = !1))
          }
        }, {
          key: "render",
          value: function() {
            var rr = this,
              Lr = this.props,
              tr = Lr.active,
              sr = Lr.allowEscapeViewBox,
              Kr = Lr.animationDuration,
              Cr = Lr.animationEasing,
              br = Lr.children,
              kr = Lr.coordinate,
              Sr = Lr.hasPayload,
              Rr = Lr.isAnimationActive,
              Nr = Lr.offset,
              yr = Lr.position,
              qr = Lr.reverseDirection,
              Br = Lr.useTranslate3d,
              ar = Lr.viewBox,
              er = Lr.wrapperStyle,
              Zr = function(rr) {
                var Lr, tr, pr = rr.allowEscapeViewBox,
                  sr = rr.coordinate,
                  Kr = rr.offsetTopLeft,
                  Cr = rr.position,
                  br = rr.reverseDirection,
                  kr = rr.tooltipBox,
                  Sr = rr.useTranslate3d,
                  Rr = rr.viewBox;
                return {
                  cssProperties: kr.height > 0 && kr.width > 0 && sr ? function(rr) {
                    var Lr = rr.translateX,
                      tr = rr.translateY;
                    return {
                      transform: rr.useTranslate3d ? "translate3d(".concat(Lr, "px, ").concat(tr, "px, 0)") : "translate(".concat(Lr, "px, ").concat(tr, "px)")
                    }
                  }({
                    translateX: Lr = lr({
                      allowEscapeViewBox: pr,
                      coordinate: sr,
                      key: "x",
                      offsetTopLeft: Kr,
                      position: Cr,
                      reverseDirection: br,
                      tooltipDimension: kr.width,
                      viewBox: Rr,
                      viewBoxDimension: Rr.width
                    }),
                    translateY: tr = lr({
                      allowEscapeViewBox: pr,
                      coordinate: sr,
                      key: "y",
                      offsetTopLeft: Kr,
                      position: Cr,
                      reverseDirection: br,
                      tooltipDimension: kr.height,
                      viewBox: Rr,
                      viewBoxDimension: Rr.height
                    }),
                    useTranslate3d: Sr
                  }) : gr,
                  cssClasses: cr({
                    translateX: Lr,
                    translateY: tr,
                    coordinate: sr
                  })
                }
              }({
                allowEscapeViewBox: sr,
                coordinate: kr,
                offsetTopLeft: Nr,
                position: yr,
                reverseDirection: qr,
                tooltipBox: this.state.lastBoundingBox,
                useTranslate3d: Br,
                viewBox: ar
              }),
              vr = Zr.cssClasses,
              wr = Zr.cssProperties,
              xr = Hr(Hr({
                transition: Rr && tr ? "transform ".concat(Kr, "ms ").concat(Cr) : void 0
              }, wr), {}, {
                pointerEvents: "none",
                visibility: !this.state.dismissed && tr && Sr ? "visible" : "hidden",
                position: "absolute",
                top: 0,
                left: 0
              }, er);
            return pr.createElement("div", {
              tabIndex: -1,
              className: vr,
              style: xr,
              ref: function(Lr) {
                rr.wrapperNode = Lr
              }
            }, br)
          }
        }]) && Er(tr.prototype, sr), Kr && Er(tr, Kr), Object.defineProperty(tr, "prototype", {
          writable: !1
        }), tr;
        var tr, sr, Kr
      }(pr.PureComponent),
      Wr = tr(7259),
      Pr = tr(7268);

    function or(rr) {
      return or = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, or(rr)
    }

    function Or(rr, Lr) {
      var tr = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var pr = Object.getOwnPropertySymbols(rr);
        Lr && (pr = pr.filter((function(Lr) {
          return Object.getOwnPropertyDescriptor(rr, Lr).enumerable
        }))), tr.push.apply(tr, pr)
      }
      return tr
    }

    function Ar(rr) {
      for (var Lr = 1; Lr < arguments.length; Lr++) {
        var tr = null != arguments[Lr] ? arguments[Lr] : {};
        Lr % 2 ? Or(Object(tr), !0).forEach((function(Lr) {
          mr(rr, Lr, tr[Lr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(tr)) : Or(Object(tr)).forEach((function(Lr) {
          Object.defineProperty(rr, Lr, Object.getOwnPropertyDescriptor(tr, Lr))
        }))
      }
      return rr
    }

    function dr(rr, Lr) {
      for (var tr = 0; tr < Lr.length; tr++) {
        var pr = Lr[tr];
        pr.enumerable = pr.enumerable || !1, pr.configurable = !0, "value" in pr && (pr.writable = !0), Object.defineProperty(rr, Gr(pr.key), pr)
      }
    }

    function Ir(rr, Lr, tr) {
      return Lr = Mr(Lr),
        function(rr, Lr) {
          if (Lr && ("object" === or(Lr) || "function" === typeof Lr)) return Lr;
          if (void 0 !== Lr) throw new TypeError("Derived constructors may only return object or undefined");
          return function(rr) {
            if (void 0 === rr) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return rr
          }(rr)
        }(rr, Xr() ? Reflect.construct(Lr, tr || [], Mr(rr).constructor) : Lr.apply(rr, tr))
    }

    function Xr() {
      try {
        var rr = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (rr) {}
      return (Xr = function() {
        return !!rr
      })()
    }

    function Mr(rr) {
      return Mr = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(rr) {
        return rr.__proto__ || Object.getPrototypeOf(rr)
      }, Mr(rr)
    }

    function hr(rr, Lr) {
      return hr = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(rr, Lr) {
        return rr.__proto__ = Lr, rr
      }, hr(rr, Lr)
    }

    function mr(rr, Lr, tr) {
      return (Lr = Gr(Lr)) in rr ? Object.defineProperty(rr, Lr, {
        value: tr,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Lr] = tr, rr
    }

    function Gr(rr) {
      var Lr = function(rr, Lr) {
        if ("object" != or(rr) || !rr) return rr;
        var tr = rr[Symbol.toPrimitive];
        if (void 0 !== tr) {
          var pr = tr.call(rr, Lr || "default");
          if ("object" != or(pr)) return pr;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Lr ? String : Number)(rr)
      }(rr, "string");
      return "symbol" == or(Lr) ? Lr : Lr + ""
    }

    function Qr(rr) {
      return rr.dataKey
    }
    var Vr = function(rr) {
      function Lr() {
        return function(rr, Lr) {
          if (!(rr instanceof Lr)) throw new TypeError("Cannot call a class as a function")
        }(this, Lr), Ir(this, Lr, arguments)
      }
      return function(rr, Lr) {
        if ("function" !== typeof Lr && null !== Lr) throw new TypeError("Super expression must either be null or a function");
        rr.prototype = Object.create(Lr && Lr.prototype, {
          constructor: {
            value: rr,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(rr, "prototype", {
          writable: !1
        }), Lr && hr(rr, Lr)
      }(Lr, rr), tr = Lr, (sr = [{
        key: "render",
        value: function() {
          var rr = this,
            Lr = this.props,
            tr = Lr.active,
            sr = Lr.allowEscapeViewBox,
            Kr = Lr.animationDuration,
            Cr = Lr.animationEasing,
            br = Lr.content,
            kr = Lr.coordinate,
            Sr = Lr.filterNull,
            Rr = Lr.isAnimationActive,
            Nr = Lr.offset,
            yr = Lr.payload,
            qr = Lr.payloadUniqBy,
            Br = Lr.position,
            ar = Lr.reverseDirection,
            er = Lr.useTranslate3d,
            Zr = Lr.viewBox,
            wr = Lr.wrapperStyle,
            xr = null !== yr && void 0 !== yr ? yr : [];
          Sr && xr.length && (xr = (0, Pr.c)(yr.filter((function(Lr) {
            return null != Lr.value && (!0 !== Lr.hide || rr.props.includeHidden)
          })), qr, Qr));
          var jr = xr.length > 0;
          return pr.createElement(Jr, {
            allowEscapeViewBox: sr,
            animationDuration: Kr,
            animationEasing: Cr,
            isAnimationActive: Rr,
            active: tr,
            coordinate: kr,
            hasPayload: jr,
            offset: Nr,
            position: Br,
            reverseDirection: ar,
            useTranslate3d: er,
            viewBox: Zr,
            wrapperStyle: wr
          }, function(rr, Lr) {
            return pr.isValidElement(rr) ? pr.cloneElement(rr, Lr) : "function" === typeof rr ? pr.createElement(rr, Lr) : pr.createElement(vr, Lr)
          }(br, Ar(Ar({}, this.props), {}, {
            payload: xr
          })))
        }
      }]) && dr(tr.prototype, sr), Kr && dr(tr, Kr), Object.defineProperty(tr, "prototype", {
        writable: !1
      }), tr;
      var tr, sr, Kr
    }(pr.PureComponent);
    mr(Vr, "displayName", "Tooltip"), mr(Vr, "defaultProps", {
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
      isAnimationActive: !Wr.d.isSsr,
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
  7244: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Sr
    });
    var pr = tr(72),
      sr = tr(6344),
      Kr = tr(6701),
      Cr = ["children", "className"];

    function br() {
      return br = Object.assign ? Object.assign.bind() : function(rr) {
        for (var Lr = 1; Lr < arguments.length; Lr++) {
          var tr = arguments[Lr];
          for (var pr in tr) Object.prototype.hasOwnProperty.call(tr, pr) && (rr[pr] = tr[pr])
        }
        return rr
      }, br.apply(this, arguments)
    }

    function kr(rr, Lr) {
      if (null == rr) return {};
      var tr, pr, sr = function(rr, Lr) {
        if (null == rr) return {};
        var tr = {};
        for (var pr in rr)
          if (Object.prototype.hasOwnProperty.call(rr, pr)) {
            if (Lr.indexOf(pr) >= 0) continue;
            tr[pr] = rr[pr]
          } return tr
      }(rr, Lr);
      if (Object.getOwnPropertySymbols) {
        var Kr = Object.getOwnPropertySymbols(rr);
        for (pr = 0; pr < Kr.length; pr++) tr = Kr[pr], Lr.indexOf(tr) >= 0 || Object.prototype.propertyIsEnumerable.call(rr, tr) && (sr[tr] = rr[tr])
      }
      return sr
    }
    var Sr = pr.forwardRef((function(rr, Lr) {
      var tr = rr.children,
        Sr = rr.className,
        Rr = kr(rr, Cr),
        Nr = (0, sr.d)("recharts-layer", Sr);
      return pr.createElement("g", br({
        className: Nr
      }, (0, Kr.e)(Rr, !0), {
        ref: Lr
      }), tr)
    }))
  },
  7240: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Sr
    });
    var pr = tr(72),
      sr = tr(6344),
      Kr = tr(6701),
      Cr = ["children", "width", "height", "viewBox", "className", "style", "title", "desc"];

    function br() {
      return br = Object.assign ? Object.assign.bind() : function(rr) {
        for (var Lr = 1; Lr < arguments.length; Lr++) {
          var tr = arguments[Lr];
          for (var pr in tr) Object.prototype.hasOwnProperty.call(tr, pr) && (rr[pr] = tr[pr])
        }
        return rr
      }, br.apply(this, arguments)
    }

    function kr(rr, Lr) {
      if (null == rr) return {};
      var tr, pr, sr = function(rr, Lr) {
        if (null == rr) return {};
        var tr = {};
        for (var pr in rr)
          if (Object.prototype.hasOwnProperty.call(rr, pr)) {
            if (Lr.indexOf(pr) >= 0) continue;
            tr[pr] = rr[pr]
          } return tr
      }(rr, Lr);
      if (Object.getOwnPropertySymbols) {
        var Kr = Object.getOwnPropertySymbols(rr);
        for (pr = 0; pr < Kr.length; pr++) tr = Kr[pr], Lr.indexOf(tr) >= 0 || Object.prototype.propertyIsEnumerable.call(rr, tr) && (sr[tr] = rr[tr])
      }
      return sr
    }

    function Sr(rr) {
      var Lr = rr.children,
        tr = rr.width,
        Sr = rr.height,
        Rr = rr.viewBox,
        Nr = rr.className,
        yr = rr.style,
        qr = rr.title,
        Br = rr.desc,
        ar = kr(rr, Cr),
        er = Rr || {
          width: tr,
          height: Sr,
          x: 0,
          y: 0
        },
        Zr = (0, sr.d)("recharts-surface", Nr);
      return pr.createElement("svg", br({}, (0, Kr.e)(ar, !0, "svg"), {
        className: Zr,
        width: tr,
        height: Sr,
        style: yr,
        viewBox: "".concat(er.x, " ").concat(er.y, " ").concat(er.width, " ").concat(er.height)
      }), pr.createElement("title", null, qr), pr.createElement("desc", null, Br), Lr)
    }
  },
  7598: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => wr,
      d: () => gr,
      h: () => Er,
      l: () => Hr,
      m: () => xr,
      o: () => ur,
      s: () => fr,
      t: () => jr,
      u: () => lr,
      x: () => cr
    });
    var pr = tr(72),
      sr = tr(7232),
      Kr = tr(7601),
      Cr = tr.n(Kr),
      br = tr(7531),
      kr = tr.n(br),
      Sr = tr(6489),
      Rr = tr.n(Sr)()((function(rr) {
        return {
          x: rr.left,
          y: rr.top,
          width: rr.width,
          height: rr.height
        }
      }), (function(rr) {
        return ["l", rr.left, "t", rr.top, "w", rr.width, "h", rr.height].join("")
      })),
      Nr = tr(6420);
    var yr = (0, pr.createContext)(void 0),
      qr = (0, pr.createContext)(void 0),
      Br = (0, pr.createContext)(void 0),
      ar = (0, pr.createContext)({}),
      er = (0, pr.createContext)(void 0),
      Zr = (0, pr.createContext)(0),
      vr = (0, pr.createContext)(0),
      wr = function(rr) {
        var Lr = rr.state,
          tr = Lr.xAxisMap,
          sr = Lr.yAxisMap,
          Kr = Lr.offset,
          Cr = rr.clipPathId,
          br = rr.children,
          kr = rr.width,
          Sr = rr.height,
          Nr = Rr(Kr);
        return pr.createElement(yr.Provider, {
          value: tr
        }, pr.createElement(qr.Provider, {
          value: sr
        }, pr.createElement(ar.Provider, {
          value: Kr
        }, pr.createElement(Br.Provider, {
          value: Nr
        }, pr.createElement(er.Provider, {
          value: Cr
        }, pr.createElement(Zr.Provider, {
          value: Sr
        }, pr.createElement(vr.Provider, {
          value: kr
        }, br)))))))
      },
      xr = function() {
        return (0, pr.useContext)(er)
      };
    var jr = function(rr) {
        var Lr = (0, pr.useContext)(yr);
        null == Lr && (0, sr.d)(!1);
        var tr = Lr[rr];
        return null == tr && (0, sr.d)(!1), tr
      },
      gr = function() {
        var rr = (0, pr.useContext)(yr);
        return (0, Nr.e)(rr)
      },
      cr = function() {
        var rr = (0, pr.useContext)(qr);
        return Cr()(rr, (function(rr) {
          return kr()(rr.domain, Number.isFinite)
        })) || (0, Nr.e)(rr)
      },
      lr = function(rr) {
        var Lr = (0, pr.useContext)(qr);
        null == Lr && (0, sr.d)(!1);
        var tr = Lr[rr];
        return null == tr && (0, sr.d)(!1), tr
      },
      fr = function() {
        return (0, pr.useContext)(Br)
      },
      ur = function() {
        return (0, pr.useContext)(ar)
      },
      Hr = function() {
        return (0, pr.useContext)(vr)
      },
      Er = function() {
        return (0, pr.useContext)(Zr)
      }
  },
  7618: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Qr
    });
    var pr = tr(72);

    function sr() {}

    function Kr(rr, Lr, tr) {
      rr._context.bezierCurveTo((2 * rr._x0 + rr._x1) / 3, (2 * rr._y0 + rr._y1) / 3, (rr._x0 + 2 * rr._x1) / 3, (rr._y0 + 2 * rr._y1) / 3, (rr._x0 + 4 * rr._x1 + Lr) / 6, (rr._y0 + 4 * rr._y1 + tr) / 6)
    }

    function Cr(rr) {
      this._context = rr
    }

    function br(rr) {
      this._context = rr
    }

    function kr(rr) {
      this._context = rr
    }
    Cr.prototype = {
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
            Kr(this, this._x1, this._y1);
          case 2:
            this._context.lineTo(this._x1, this._y1)
        }(this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line
      },
      point: function(rr, Lr) {
        switch (rr = +rr, Lr = +Lr, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(rr, Lr) : this._context.moveTo(rr, Lr);
            break;
          case 1:
            this._point = 2;
            break;
          case 2:
            this._point = 3, this._context.lineTo((5 * this._x0 + this._x1) / 6, (5 * this._y0 + this._y1) / 6);
          default:
            Kr(this, rr, Lr)
        }
        this._x0 = this._x1, this._x1 = rr, this._y0 = this._y1, this._y1 = Lr
      }
    }, br.prototype = {
      areaStart: sr,
      areaEnd: sr,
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
      point: function(rr, Lr) {
        switch (rr = +rr, Lr = +Lr, this._point) {
          case 0:
            this._point = 1, this._x2 = rr, this._y2 = Lr;
            break;
          case 1:
            this._point = 2, this._x3 = rr, this._y3 = Lr;
            break;
          case 2:
            this._point = 3, this._x4 = rr, this._y4 = Lr, this._context.moveTo((this._x0 + 4 * this._x1 + rr) / 6, (this._y0 + 4 * this._y1 + Lr) / 6);
            break;
          default:
            Kr(this, rr, Lr)
        }
        this._x0 = this._x1, this._x1 = rr, this._y0 = this._y1, this._y1 = Lr
      }
    }, kr.prototype = {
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
      point: function(rr, Lr) {
        switch (rr = +rr, Lr = +Lr, this._point) {
          case 0:
            this._point = 1;
            break;
          case 1:
            this._point = 2;
            break;
          case 2:
            this._point = 3;
            var tr = (this._x0 + 4 * this._x1 + rr) / 6,
              pr = (this._y0 + 4 * this._y1 + Lr) / 6;
            this._line ? this._context.lineTo(tr, pr) : this._context.moveTo(tr, pr);
            break;
          case 3:
            this._point = 4;
          default:
            Kr(this, rr, Lr)
        }
        this._x0 = this._x1, this._x1 = rr, this._y0 = this._y1, this._y1 = Lr
      }
    };
    class Sr {
      constructor(rr, Lr) {
        this._context = rr, this._x = Lr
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
      point(rr, Lr) {
        switch (rr = +rr, Lr = +Lr, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(rr, Lr) : this._context.moveTo(rr, Lr);
            break;
          case 1:
            this._point = 2;
          default:
            this._x ? this._context.bezierCurveTo(this._x0 = (this._x0 + rr) / 2, this._y0, this._x0, Lr, rr, Lr) : this._context.bezierCurveTo(this._x0, this._y0 = (this._y0 + Lr) / 2, rr, this._y0, rr, Lr)
        }
        this._x0 = rr, this._y0 = Lr
      }
    }

    function Rr(rr) {
      this._context = rr
    }

    function Nr(rr) {
      this._context = rr
    }

    function yr(rr) {
      return new Nr(rr)
    }

    function qr(rr) {
      return rr < 0 ? -1 : 1
    }

    function Br(rr, Lr, tr) {
      var pr = rr._x1 - rr._x0,
        sr = Lr - rr._x1,
        Kr = (rr._y1 - rr._y0) / (pr || sr < 0 && -0),
        Cr = (tr - rr._y1) / (sr || pr < 0 && -0),
        br = (Kr * sr + Cr * pr) / (pr + sr);
      return (qr(Kr) + qr(Cr)) * Math.min(Math.abs(Kr), Math.abs(Cr), .5 * Math.abs(br)) || 0
    }

    function ar(rr, Lr) {
      var tr = rr._x1 - rr._x0;
      return tr ? (3 * (rr._y1 - rr._y0) / tr - Lr) / 2 : Lr
    }

    function er(rr, Lr, tr) {
      var pr = rr._x0,
        sr = rr._y0,
        Kr = rr._x1,
        Cr = rr._y1,
        br = (Kr - pr) / 3;
      rr._context.bezierCurveTo(pr + br, sr + br * Lr, Kr - br, Cr - br * tr, Kr, Cr)
    }

    function Zr(rr) {
      this._context = rr
    }

    function vr(rr) {
      this._context = new wr(rr)
    }

    function wr(rr) {
      this._context = rr
    }

    function xr(rr) {
      this._context = rr
    }

    function jr(rr) {
      var Lr, tr, pr = rr.length - 1,
        sr = new Array(pr),
        Kr = new Array(pr),
        Cr = new Array(pr);
      for (sr[0] = 0, Kr[0] = 2, Cr[0] = rr[0] + 2 * rr[1], Lr = 1; Lr < pr - 1; ++Lr) sr[Lr] = 1, Kr[Lr] = 4, Cr[Lr] = 4 * rr[Lr] + 2 * rr[Lr + 1];
      for (sr[pr - 1] = 2, Kr[pr - 1] = 7, Cr[pr - 1] = 8 * rr[pr - 1] + rr[pr], Lr = 1; Lr < pr; ++Lr) tr = sr[Lr] / Kr[Lr - 1], Kr[Lr] -= tr, Cr[Lr] -= tr * Cr[Lr - 1];
      for (sr[pr - 1] = Cr[pr - 1] / Kr[pr - 1], Lr = pr - 2; Lr >= 0; --Lr) sr[Lr] = (Cr[Lr] - sr[Lr + 1]) / Kr[Lr];
      for (Kr[pr - 1] = (rr[pr] + sr[pr - 1]) / 2, Lr = 0; Lr < pr - 1; ++Lr) Kr[Lr] = 2 * rr[Lr + 1] - sr[Lr + 1];
      return [sr, Kr]
    }

    function gr(rr, Lr) {
      this._context = rr, this._t = Lr
    }
    Rr.prototype = {
      areaStart: sr,
      areaEnd: sr,
      lineStart: function() {
        this._point = 0
      },
      lineEnd: function() {
        this._point && this._context.closePath()
      },
      point: function(rr, Lr) {
        rr = +rr, Lr = +Lr, this._point ? this._context.lineTo(rr, Lr) : (this._point = 1, this._context.moveTo(rr, Lr))
      }
    }, Nr.prototype = {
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
      point: function(rr, Lr) {
        switch (rr = +rr, Lr = +Lr, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(rr, Lr) : this._context.moveTo(rr, Lr);
            break;
          case 1:
            this._point = 2;
          default:
            this._context.lineTo(rr, Lr)
        }
      }
    }, Zr.prototype = {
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
            er(this, this._t0, ar(this, this._t0))
        }(this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line
      },
      point: function(rr, Lr) {
        var tr = NaN;
        if (Lr = +Lr, (rr = +rr) !== this._x1 || Lr !== this._y1) {
          switch (this._point) {
            case 0:
              this._point = 1, this._line ? this._context.lineTo(rr, Lr) : this._context.moveTo(rr, Lr);
              break;
            case 1:
              this._point = 2;
              break;
            case 2:
              this._point = 3, er(this, ar(this, tr = Br(this, rr, Lr)), tr);
              break;
            default:
              er(this, this._t0, tr = Br(this, rr, Lr))
          }
          this._x0 = this._x1, this._x1 = rr, this._y0 = this._y1, this._y1 = Lr, this._t0 = tr
        }
      }
    }, (vr.prototype = Object.create(Zr.prototype)).point = function(rr, Lr) {
      Zr.prototype.point.call(this, Lr, rr)
    }, wr.prototype = {
      moveTo: function(rr, Lr) {
        this._context.moveTo(Lr, rr)
      },
      closePath: function() {
        this._context.closePath()
      },
      lineTo: function(rr, Lr) {
        this._context.lineTo(Lr, rr)
      },
      bezierCurveTo: function(rr, Lr, tr, pr, sr, Kr) {
        this._context.bezierCurveTo(Lr, rr, pr, tr, Kr, sr)
      }
    }, xr.prototype = {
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
        var rr = this._x,
          Lr = this._y,
          tr = rr.length;
        if (tr)
          if (this._line ? this._context.lineTo(rr[0], Lr[0]) : this._context.moveTo(rr[0], Lr[0]), 2 === tr) this._context.lineTo(rr[1], Lr[1]);
          else
            for (var pr = jr(rr), sr = jr(Lr), Kr = 0, Cr = 1; Cr < tr; ++Kr, ++Cr) this._context.bezierCurveTo(pr[0][Kr], sr[0][Kr], pr[1][Kr], sr[1][Kr], rr[Cr], Lr[Cr]);
        (this._line || 0 !== this._line && 1 === tr) && this._context.closePath(), this._line = 1 - this._line, this._x = this._y = null
      },
      point: function(rr, Lr) {
        this._x.push(+rr), this._y.push(+Lr)
      }
    }, gr.prototype = {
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
      point: function(rr, Lr) {
        switch (rr = +rr, Lr = +Lr, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(rr, Lr) : this._context.moveTo(rr, Lr);
            break;
          case 1:
            this._point = 2;
          default:
            if (this._t <= 0) this._context.lineTo(this._x, Lr), this._context.lineTo(rr, Lr);
            else {
              var tr = this._x * (1 - this._t) + rr * this._t;
              this._context.lineTo(tr, this._y), this._context.lineTo(tr, Lr)
            }
        }
        this._x = rr, this._y = Lr
      }
    };
    var cr = tr(7503),
      lr = tr(7372),
      fr = tr(7381);

    function ur(rr) {
      return rr[0]
    }

    function Hr(rr) {
      return rr[1]
    }

    function Er(rr, Lr) {
      var tr = (0, lr.c)(!0),
        pr = null,
        sr = yr,
        Kr = null,
        Cr = (0, fr.d)(br);

      function br(br) {
        var kr, Sr, Rr, Nr = (br = (0, cr.b)(br)).length,
          yr = !1;
        for (null == pr && (Kr = sr(Rr = Cr())), kr = 0; kr <= Nr; ++kr) !(kr < Nr && tr(Sr = br[kr], kr, br)) === yr && ((yr = !yr) ? Kr.lineStart() : Kr.lineEnd()), yr && Kr.point(+rr(Sr, kr, br), +Lr(Sr, kr, br));
        if (Rr) return Kr = null, Rr + "" || null
      }
      return rr = "function" === typeof rr ? rr : void 0 === rr ? ur : (0, lr.c)(rr), Lr = "function" === typeof Lr ? Lr : void 0 === Lr ? Hr : (0, lr.c)(Lr), br.x = function(Lr) {
        return arguments.length ? (rr = "function" === typeof Lr ? Lr : (0, lr.c)(+Lr), br) : rr
      }, br.y = function(rr) {
        return arguments.length ? (Lr = "function" === typeof rr ? rr : (0, lr.c)(+rr), br) : Lr
      }, br.defined = function(rr) {
        return arguments.length ? (tr = "function" === typeof rr ? rr : (0, lr.c)(!!rr), br) : tr
      }, br.curve = function(rr) {
        return arguments.length ? (sr = rr, null != pr && (Kr = sr(pr)), br) : sr
      }, br.context = function(rr) {
        return arguments.length ? (null == rr ? pr = Kr = null : Kr = sr(pr = rr), br) : pr
      }, br
    }

    function Yr(rr, Lr, tr) {
      var pr = null,
        sr = (0, lr.c)(!0),
        Kr = null,
        Cr = yr,
        br = null,
        kr = (0, fr.d)(Sr);

      function Sr(Sr) {
        var Rr, Nr, yr, qr, Br, ar = (Sr = (0, cr.b)(Sr)).length,
          er = !1,
          Zr = new Array(ar),
          vr = new Array(ar);
        for (null == Kr && (br = Cr(Br = kr())), Rr = 0; Rr <= ar; ++Rr) {
          if (!(Rr < ar && sr(qr = Sr[Rr], Rr, Sr)) === er)
            if (er = !er) Nr = Rr, br.areaStart(), br.lineStart();
            else {
              for (br.lineEnd(), br.lineStart(), yr = Rr - 1; yr >= Nr; --yr) br.point(Zr[yr], vr[yr]);
              br.lineEnd(), br.areaEnd()
            } er && (Zr[Rr] = +rr(qr, Rr, Sr), vr[Rr] = +Lr(qr, Rr, Sr), br.point(pr ? +pr(qr, Rr, Sr) : Zr[Rr], tr ? +tr(qr, Rr, Sr) : vr[Rr]))
        }
        if (Br) return br = null, Br + "" || null
      }

      function Rr() {
        return Er().defined(sr).curve(Cr).context(Kr)
      }
      return rr = "function" === typeof rr ? rr : void 0 === rr ? ur : (0, lr.c)(+rr), Lr = "function" === typeof Lr ? Lr : void 0 === Lr ? (0, lr.c)(0) : (0, lr.c)(+Lr), tr = "function" === typeof tr ? tr : void 0 === tr ? Hr : (0, lr.c)(+tr), Sr.x = function(Lr) {
        return arguments.length ? (rr = "function" === typeof Lr ? Lr : (0, lr.c)(+Lr), pr = null, Sr) : rr
      }, Sr.x0 = function(Lr) {
        return arguments.length ? (rr = "function" === typeof Lr ? Lr : (0, lr.c)(+Lr), Sr) : rr
      }, Sr.x1 = function(rr) {
        return arguments.length ? (pr = null == rr ? null : "function" === typeof rr ? rr : (0, lr.c)(+rr), Sr) : pr
      }, Sr.y = function(rr) {
        return arguments.length ? (Lr = "function" === typeof rr ? rr : (0, lr.c)(+rr), tr = null, Sr) : Lr
      }, Sr.y0 = function(rr) {
        return arguments.length ? (Lr = "function" === typeof rr ? rr : (0, lr.c)(+rr), Sr) : Lr
      }, Sr.y1 = function(rr) {
        return arguments.length ? (tr = null == rr ? null : "function" === typeof rr ? rr : (0, lr.c)(+rr), Sr) : tr
      }, Sr.lineX0 = Sr.lineY0 = function() {
        return Rr().x(rr).y(Lr)
      }, Sr.lineY1 = function() {
        return Rr().x(rr).y(tr)
      }, Sr.lineX1 = function() {
        return Rr().x(pr).y(Lr)
      }, Sr.defined = function(rr) {
        return arguments.length ? (sr = "function" === typeof rr ? rr : (0, lr.c)(!!rr), Sr) : sr
      }, Sr.curve = function(rr) {
        return arguments.length ? (Cr = rr, null != Kr && (br = Cr(Kr)), Sr) : Cr
      }, Sr.context = function(rr) {
        return arguments.length ? (null == rr ? Kr = br = null : br = Cr(Kr = rr), Sr) : Kr
      }, Sr
    }
    var Fr = tr(7338),
      ir = tr.n(Fr),
      nr = tr(6541),
      Dr = tr.n(nr),
      Tr = tr(6344),
      Jr = tr(6726),
      Wr = tr(6701),
      Pr = tr(6420);

    function or(rr) {
      return or = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, or(rr)
    }

    function Or() {
      return Or = Object.assign ? Object.assign.bind() : function(rr) {
        for (var Lr = 1; Lr < arguments.length; Lr++) {
          var tr = arguments[Lr];
          for (var pr in tr) Object.prototype.hasOwnProperty.call(tr, pr) && (rr[pr] = tr[pr])
        }
        return rr
      }, Or.apply(this, arguments)
    }

    function Ar(rr, Lr) {
      var tr = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var pr = Object.getOwnPropertySymbols(rr);
        Lr && (pr = pr.filter((function(Lr) {
          return Object.getOwnPropertyDescriptor(rr, Lr).enumerable
        }))), tr.push.apply(tr, pr)
      }
      return tr
    }

    function dr(rr) {
      for (var Lr = 1; Lr < arguments.length; Lr++) {
        var tr = null != arguments[Lr] ? arguments[Lr] : {};
        Lr % 2 ? Ar(Object(tr), !0).forEach((function(Lr) {
          Ir(rr, Lr, tr[Lr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(tr)) : Ar(Object(tr)).forEach((function(Lr) {
          Object.defineProperty(rr, Lr, Object.getOwnPropertyDescriptor(tr, Lr))
        }))
      }
      return rr
    }

    function Ir(rr, Lr, tr) {
      return (Lr = function(rr) {
        var Lr = function(rr, Lr) {
          if ("object" != or(rr) || !rr) return rr;
          var tr = rr[Symbol.toPrimitive];
          if (void 0 !== tr) {
            var pr = tr.call(rr, Lr || "default");
            if ("object" != or(pr)) return pr;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Lr ? String : Number)(rr)
        }(rr, "string");
        return "symbol" == or(Lr) ? Lr : Lr + ""
      }(Lr)) in rr ? Object.defineProperty(rr, Lr, {
        value: tr,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Lr] = tr, rr
    }
    var Xr = {
        curveBasisClosed: function(rr) {
          return new br(rr)
        },
        curveBasisOpen: function(rr) {
          return new kr(rr)
        },
        curveBasis: function(rr) {
          return new Cr(rr)
        },
        curveBumpX: function(rr) {
          return new Sr(rr, !0)
        },
        curveBumpY: function(rr) {
          return new Sr(rr, !1)
        },
        curveLinearClosed: function(rr) {
          return new Rr(rr)
        },
        curveLinear: yr,
        curveMonotoneX: function(rr) {
          return new Zr(rr)
        },
        curveMonotoneY: function(rr) {
          return new vr(rr)
        },
        curveNatural: function(rr) {
          return new xr(rr)
        },
        curveStep: function(rr) {
          return new gr(rr, .5)
        },
        curveStepAfter: function(rr) {
          return new gr(rr, 1)
        },
        curveStepBefore: function(rr) {
          return new gr(rr, 0)
        }
      },
      Mr = function(rr) {
        return rr.x === +rr.x && rr.y === +rr.y
      },
      hr = function(rr) {
        return rr.x
      },
      mr = function(rr) {
        return rr.y
      },
      Gr = function(rr) {
        var Lr, tr = rr.type,
          pr = void 0 === tr ? "linear" : tr,
          sr = rr.points,
          Kr = void 0 === sr ? [] : sr,
          Cr = rr.baseLine,
          br = rr.layout,
          kr = rr.connectNulls,
          Sr = void 0 !== kr && kr,
          Rr = function(rr, Lr) {
            if (Dr()(rr)) return rr;
            var tr = "curve".concat(ir()(rr));
            return "curveMonotone" !== tr && "curveBump" !== tr || !Lr ? Xr[tr] || yr : Xr["".concat(tr).concat("vertical" === Lr ? "Y" : "X")]
          }(pr, br),
          Nr = Sr ? Kr.filter((function(rr) {
            return Mr(rr)
          })) : Kr;
        if (Array.isArray(Cr)) {
          var qr = Sr ? Cr.filter((function(rr) {
              return Mr(rr)
            })) : Cr,
            Br = Nr.map((function(rr, Lr) {
              return dr(dr({}, rr), {}, {
                base: qr[Lr]
              })
            }));
          return (Lr = "vertical" === br ? Yr().y(mr).x1(hr).x0((function(rr) {
            return rr.base.x
          })) : Yr().x(hr).y1(mr).y0((function(rr) {
            return rr.base.y
          }))).defined(Mr).curve(Rr), Lr(Br)
        }
        return (Lr = "vertical" === br && (0, Pr.w)(Cr) ? Yr().y(mr).x1(hr).x0(Cr) : (0, Pr.w)(Cr) ? Yr().x(hr).y1(mr).y0(Cr) : Er().x(hr).y(mr)).defined(Mr).curve(Rr), Lr(Nr)
      },
      Qr = function(rr) {
        var Lr = rr.className,
          tr = rr.points,
          sr = rr.path,
          Kr = rr.pathRef;
        if ((!tr || !tr.length) && !sr) return null;
        var Cr = tr && tr.length ? Gr(rr) : sr;
        return pr.createElement("path", Or({}, (0, Wr.e)(rr, !1), (0, Jr.i)(rr), {
          className: (0, Tr.d)("recharts-curve", Lr),
          d: Cr,
          ref: Kr
        }))
      }
  },
  7384: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => kr
    });
    var pr = tr(72),
      sr = tr(6344),
      Kr = tr(6726),
      Cr = tr(6701);

    function br() {
      return br = Object.assign ? Object.assign.bind() : function(rr) {
        for (var Lr = 1; Lr < arguments.length; Lr++) {
          var tr = arguments[Lr];
          for (var pr in tr) Object.prototype.hasOwnProperty.call(tr, pr) && (rr[pr] = tr[pr])
        }
        return rr
      }, br.apply(this, arguments)
    }
    var kr = function(rr) {
      var Lr = rr.cx,
        tr = rr.cy,
        kr = rr.r,
        Sr = rr.className,
        Rr = (0, sr.d)("recharts-dot", Sr);
      return Lr === +Lr && tr === +tr && kr === +kr ? pr.createElement("circle", br({}, (0, Cr.e)(rr, !1), (0, Kr.i)(rr), {
        className: Rr,
        cx: Lr,
        cy: tr,
        r: kr
      })) : null
    }
  },
  7392: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Zr,
      d: () => ar
    });
    var pr = tr(72),
      sr = tr(6344),
      Kr = tr(7400),
      Cr = tr(6701);

    function br(rr) {
      return br = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, br(rr)
    }

    function kr() {
      return kr = Object.assign ? Object.assign.bind() : function(rr) {
        for (var Lr = 1; Lr < arguments.length; Lr++) {
          var tr = arguments[Lr];
          for (var pr in tr) Object.prototype.hasOwnProperty.call(tr, pr) && (rr[pr] = tr[pr])
        }
        return rr
      }, kr.apply(this, arguments)
    }

    function Sr(rr, Lr) {
      return function(rr) {
        if (Array.isArray(rr)) return rr
      }(rr) || function(rr, Lr) {
        var tr = null == rr ? null : "undefined" != typeof Symbol && rr[Symbol.iterator] || rr["@@iterator"];
        if (null != tr) {
          var pr, sr, Kr, Cr, br = [],
            kr = !0,
            Sr = !1;
          try {
            if (Kr = (tr = tr.call(rr)).next, 0 === Lr) {
              if (Object(tr) !== tr) return;
              kr = !1
            } else
              for (; !(kr = (pr = Kr.call(tr)).done) && (br.push(pr.value), br.length !== Lr); kr = !0);
          } catch (rr) {
            Sr = !0, sr = rr
          } finally {
            try {
              if (!kr && null != tr.return && (Cr = tr.return(), Object(Cr) !== Cr)) return
            } finally {
              if (Sr) throw sr
            }
          }
          return br
        }
      }(rr, Lr) || function(rr, Lr) {
        if (!rr) return;
        if ("string" === typeof rr) return Rr(rr, Lr);
        var tr = Object.prototype.toString.call(rr).slice(8, -1);
        "Object" === tr && rr.constructor && (tr = rr.constructor.name);
        if ("Map" === tr || "Set" === tr) return Array.from(rr);
        if ("Arguments" === tr || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(tr)) return Rr(rr, Lr)
      }(rr, Lr) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Rr(rr, Lr) {
      (null == Lr || Lr > rr.length) && (Lr = rr.length);
      for (var tr = 0, pr = new Array(Lr); tr < Lr; tr++) pr[tr] = rr[tr];
      return pr
    }

    function Nr(rr, Lr) {
      var tr = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var pr = Object.getOwnPropertySymbols(rr);
        Lr && (pr = pr.filter((function(Lr) {
          return Object.getOwnPropertyDescriptor(rr, Lr).enumerable
        }))), tr.push.apply(tr, pr)
      }
      return tr
    }

    function yr(rr) {
      for (var Lr = 1; Lr < arguments.length; Lr++) {
        var tr = null != arguments[Lr] ? arguments[Lr] : {};
        Lr % 2 ? Nr(Object(tr), !0).forEach((function(Lr) {
          qr(rr, Lr, tr[Lr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(tr)) : Nr(Object(tr)).forEach((function(Lr) {
          Object.defineProperty(rr, Lr, Object.getOwnPropertyDescriptor(tr, Lr))
        }))
      }
      return rr
    }

    function qr(rr, Lr, tr) {
      return (Lr = function(rr) {
        var Lr = function(rr, Lr) {
          if ("object" != br(rr) || !rr) return rr;
          var tr = rr[Symbol.toPrimitive];
          if (void 0 !== tr) {
            var pr = tr.call(rr, Lr || "default");
            if ("object" != br(pr)) return pr;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Lr ? String : Number)(rr)
        }(rr, "string");
        return "symbol" == br(Lr) ? Lr : Lr + ""
      }(Lr)) in rr ? Object.defineProperty(rr, Lr, {
        value: tr,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Lr] = tr, rr
    }
    var Br = function(rr, Lr, tr, pr, sr) {
        var Kr, Cr = Math.min(Math.abs(tr) / 2, Math.abs(pr) / 2),
          br = pr >= 0 ? 1 : -1,
          kr = tr >= 0 ? 1 : -1,
          Sr = pr >= 0 && tr >= 0 || pr < 0 && tr < 0 ? 1 : 0;
        if (Cr > 0 && sr instanceof Array) {
          for (var Rr = [0, 0, 0, 0], Nr = 0; Nr < 4; Nr++) Rr[Nr] = sr[Nr] > Cr ? Cr : sr[Nr];
          Kr = "M".concat(rr, ",").concat(Lr + br * Rr[0]), Rr[0] > 0 && (Kr += "A ".concat(Rr[0], ",").concat(Rr[0], ",0,0,").concat(Sr, ",").concat(rr + kr * Rr[0], ",").concat(Lr)), Kr += "L ".concat(rr + tr - kr * Rr[1], ",").concat(Lr), Rr[1] > 0 && (Kr += "A ".concat(Rr[1], ",").concat(Rr[1], ",0,0,").concat(Sr, ",\n        ").concat(rr + tr, ",").concat(Lr + br * Rr[1])), Kr += "L ".concat(rr + tr, ",").concat(Lr + pr - br * Rr[2]), Rr[2] > 0 && (Kr += "A ".concat(Rr[2], ",").concat(Rr[2], ",0,0,").concat(Sr, ",\n        ").concat(rr + tr - kr * Rr[2], ",").concat(Lr + pr)), Kr += "L ".concat(rr + kr * Rr[3], ",").concat(Lr + pr), Rr[3] > 0 && (Kr += "A ".concat(Rr[3], ",").concat(Rr[3], ",0,0,").concat(Sr, ",\n        ").concat(rr, ",").concat(Lr + pr - br * Rr[3])), Kr += "Z"
        } else if (Cr > 0 && sr === +sr && sr > 0) {
          var yr = Math.min(Cr, sr);
          Kr = "M ".concat(rr, ",").concat(Lr + br * yr, "\n            A ").concat(yr, ",").concat(yr, ",0,0,").concat(Sr, ",").concat(rr + kr * yr, ",").concat(Lr, "\n            L ").concat(rr + tr - kr * yr, ",").concat(Lr, "\n            A ").concat(yr, ",").concat(yr, ",0,0,").concat(Sr, ",").concat(rr + tr, ",").concat(Lr + br * yr, "\n            L ").concat(rr + tr, ",").concat(Lr + pr - br * yr, "\n            A ").concat(yr, ",").concat(yr, ",0,0,").concat(Sr, ",").concat(rr + tr - kr * yr, ",").concat(Lr + pr, "\n            L ").concat(rr + kr * yr, ",").concat(Lr + pr, "\n            A ").concat(yr, ",").concat(yr, ",0,0,").concat(Sr, ",").concat(rr, ",").concat(Lr + pr - br * yr, " Z")
        } else Kr = "M ".concat(rr, ",").concat(Lr, " h ").concat(tr, " v ").concat(pr, " h ").concat(-tr, " Z");
        return Kr
      },
      ar = function(rr, Lr) {
        if (!rr || !Lr) return !1;
        var tr = rr.x,
          pr = rr.y,
          sr = Lr.x,
          Kr = Lr.y,
          Cr = Lr.width,
          br = Lr.height;
        if (Math.abs(Cr) > 0 && Math.abs(br) > 0) {
          var kr = Math.min(sr, sr + Cr),
            Sr = Math.max(sr, sr + Cr),
            Rr = Math.min(Kr, Kr + br),
            Nr = Math.max(Kr, Kr + br);
          return tr >= kr && tr <= Sr && pr >= Rr && pr <= Nr
        }
        return !1
      },
      er = {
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
      Zr = function(rr) {
        var Lr = yr(yr({}, er), rr),
          tr = (0, pr.useRef)(),
          br = Sr((0, pr.useState)(-1), 2),
          Rr = br[0],
          Nr = br[1];
        (0, pr.useEffect)((function() {
          if (tr.current && tr.current.getTotalLength) try {
            var rr = tr.current.getTotalLength();
            rr && Nr(rr)
          } catch (Lr) {}
        }), []);
        var qr = Lr.x,
          ar = Lr.y,
          Zr = Lr.width,
          vr = Lr.height,
          wr = Lr.radius,
          xr = Lr.className,
          jr = Lr.animationEasing,
          gr = Lr.animationDuration,
          cr = Lr.animationBegin,
          lr = Lr.isAnimationActive,
          fr = Lr.isUpdateAnimationActive;
        if (qr !== +qr || ar !== +ar || Zr !== +Zr || vr !== +vr || 0 === Zr || 0 === vr) return null;
        var ur = (0, sr.d)("recharts-rectangle", xr);
        return fr ? pr.createElement(Kr.e, {
          canBegin: Rr > 0,
          from: {
            width: Zr,
            height: vr,
            x: qr,
            y: ar
          },
          to: {
            width: Zr,
            height: vr,
            x: qr,
            y: ar
          },
          duration: gr,
          animationEasing: jr,
          isActive: fr
        }, (function(rr) {
          var sr = rr.width,
            br = rr.height,
            Sr = rr.x,
            Nr = rr.y;
          return pr.createElement(Kr.e, {
            canBegin: Rr > 0,
            from: "0px ".concat(-1 === Rr ? 1 : Rr, "px"),
            to: "".concat(Rr, "px 0px"),
            attributeName: "strokeDasharray",
            FN: cr,
            duration: gr,
            isActive: lr,
            easing: jr
          }, pr.createElement("path", kr({}, (0, Cr.e)(Lr, !0), {
            className: ur,
            d: Br(Sr, Nr, sr, br, wr),
            ref: tr
          })))
        })) : pr.createElement("path", kr({}, (0, Cr.e)(Lr, !0), {
          className: ur,
          d: Br(qr, ar, Zr, vr, wr)
        }))
      }
  },
  7582: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => er
    });
    var pr = tr(72),
      sr = tr(6344),
      Kr = tr(6701),
      Cr = tr(7513),
      br = tr(6420);

    function kr(rr) {
      return kr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, kr(rr)
    }

    function Sr() {
      return Sr = Object.assign ? Object.assign.bind() : function(rr) {
        for (var Lr = 1; Lr < arguments.length; Lr++) {
          var tr = arguments[Lr];
          for (var pr in tr) Object.prototype.hasOwnProperty.call(tr, pr) && (rr[pr] = tr[pr])
        }
        return rr
      }, Sr.apply(this, arguments)
    }

    function Rr(rr, Lr) {
      var tr = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var pr = Object.getOwnPropertySymbols(rr);
        Lr && (pr = pr.filter((function(Lr) {
          return Object.getOwnPropertyDescriptor(rr, Lr).enumerable
        }))), tr.push.apply(tr, pr)
      }
      return tr
    }

    function Nr(rr) {
      for (var Lr = 1; Lr < arguments.length; Lr++) {
        var tr = null != arguments[Lr] ? arguments[Lr] : {};
        Lr % 2 ? Rr(Object(tr), !0).forEach((function(Lr) {
          yr(rr, Lr, tr[Lr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(tr)) : Rr(Object(tr)).forEach((function(Lr) {
          Object.defineProperty(rr, Lr, Object.getOwnPropertyDescriptor(tr, Lr))
        }))
      }
      return rr
    }

    function yr(rr, Lr, tr) {
      return (Lr = function(rr) {
        var Lr = function(rr, Lr) {
          if ("object" != kr(rr) || !rr) return rr;
          var tr = rr[Symbol.toPrimitive];
          if (void 0 !== tr) {
            var pr = tr.call(rr, Lr || "default");
            if ("object" != kr(pr)) return pr;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Lr ? String : Number)(rr)
        }(rr, "string");
        return "symbol" == kr(Lr) ? Lr : Lr + ""
      }(Lr)) in rr ? Object.defineProperty(rr, Lr, {
        value: tr,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Lr] = tr, rr
    }
    var qr = function(rr) {
        var Lr = rr.cx,
          tr = rr.cy,
          pr = rr.radius,
          sr = rr.angle,
          Kr = rr.sign,
          br = rr.isExternal,
          kr = rr.cornerRadius,
          Sr = rr.cornerIsExternal,
          Rr = kr * (br ? 1 : -1) + pr,
          Nr = Math.asin(kr / Rr) / Cr.d,
          yr = Sr ? sr : sr + Kr * Nr,
          qr = Sr ? sr - Kr * Nr : sr;
        return {
          center: (0, Cr.i)(Lr, tr, Rr, yr),
          circleTangency: (0, Cr.i)(Lr, tr, pr, yr),
          lineTangency: (0, Cr.i)(Lr, tr, Rr * Math.cos(Nr * Cr.d), qr),
          vN: Nr
        }
      },
      Br = function(rr) {
        var Lr = rr.cx,
          tr = rr.cy,
          pr = rr.innerRadius,
          sr = rr.outerRadius,
          Kr = rr.startAngle,
          kr = function(rr, Lr) {
            return (0, br.A)(Lr - rr) * Math.min(Math.abs(Lr - rr), 359.999)
          }(Kr, rr.endAngle),
          Sr = Kr + kr,
          Rr = (0, Cr.i)(Lr, tr, sr, Kr),
          Nr = (0, Cr.i)(Lr, tr, sr, Sr),
          yr = "M ".concat(Rr.x, ",").concat(Rr.y, "\n    A ").concat(sr, ",").concat(sr, ",0,\n    ").concat(+(Math.abs(kr) > 180), ",").concat(+(Kr > Sr), ",\n    ").concat(Nr.x, ",").concat(Nr.y, "\n  ");
        if (pr > 0) {
          var qr = (0, Cr.i)(Lr, tr, pr, Kr),
            Br = (0, Cr.i)(Lr, tr, pr, Sr);
          yr += "L ".concat(Br.x, ",").concat(Br.y, "\n            A ").concat(pr, ",").concat(pr, ",0,\n            ").concat(+(Math.abs(kr) > 180), ",").concat(+(Kr <= Sr), ",\n            ").concat(qr.x, ",").concat(qr.y, " Z")
        } else yr += "L ".concat(Lr, ",").concat(tr, " Z");
        return yr
      },
      ar = {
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
      er = function(rr) {
        var Lr = Nr(Nr({}, ar), rr),
          tr = Lr.cx,
          Cr = Lr.cy,
          kr = Lr.innerRadius,
          Rr = Lr.outerRadius,
          yr = Lr.cornerRadius,
          er = Lr.forceCornerRadius,
          Zr = Lr.cornerIsExternal,
          vr = Lr.startAngle,
          wr = Lr.endAngle,
          xr = Lr.className;
        if (Rr < kr || vr === wr) return null;
        var jr, gr = (0, sr.d)("recharts-sector", xr),
          cr = Rr - kr,
          lr = (0, br.j)(yr, cr, 0, !0);
        return jr = lr > 0 && Math.abs(vr - wr) < 360 ? function(rr) {
          var Lr = rr.cx,
            tr = rr.cy,
            pr = rr.innerRadius,
            sr = rr.outerRadius,
            Kr = rr.cornerRadius,
            Cr = rr.forceCornerRadius,
            kr = rr.cornerIsExternal,
            Sr = rr.startAngle,
            Rr = rr.endAngle,
            Nr = (0, br.A)(Rr - Sr),
            yr = qr({
              cx: Lr,
              cy: tr,
              radius: sr,
              angle: Sr,
              sign: Nr,
              cornerRadius: Kr,
              cornerIsExternal: kr
            }),
            ar = yr.circleTangency,
            er = yr.lineTangency,
            Zr = yr.vN,
            vr = qr({
              cx: Lr,
              cy: tr,
              radius: sr,
              angle: Rr,
              sign: -Nr,
              cornerRadius: Kr,
              cornerIsExternal: kr
            }),
            wr = vr.circleTangency,
            xr = vr.lineTangency,
            jr = vr.vN,
            gr = kr ? Math.abs(Sr - Rr) : Math.abs(Sr - Rr) - Zr - jr;
          if (gr < 0) return Cr ? "M ".concat(er.x, ",").concat(er.y, "\n        a").concat(Kr, ",").concat(Kr, ",0,0,1,").concat(2 * Kr, ",0\n        a").concat(Kr, ",").concat(Kr, ",0,0,1,").concat(2 * -Kr, ",0\n      ") : Br({
            cx: Lr,
            cy: tr,
            innerRadius: pr,
            outerRadius: sr,
            startAngle: Sr,
            endAngle: Rr
          });
          var cr = "M ".concat(er.x, ",").concat(er.y, "\n    A").concat(Kr, ",").concat(Kr, ",0,0,").concat(+(Nr < 0), ",").concat(ar.x, ",").concat(ar.y, "\n    A").concat(sr, ",").concat(sr, ",0,").concat(+(gr > 180), ",").concat(+(Nr < 0), ",").concat(wr.x, ",").concat(wr.y, "\n    A").concat(Kr, ",").concat(Kr, ",0,0,").concat(+(Nr < 0), ",").concat(xr.x, ",").concat(xr.y, "\n  ");
          if (pr > 0) {
            var lr = qr({
                cx: Lr,
                cy: tr,
                radius: pr,
                angle: Sr,
                sign: Nr,
                isExternal: !0,
                cornerRadius: Kr,
                cornerIsExternal: kr
              }),
              fr = lr.circleTangency,
              ur = lr.lineTangency,
              Hr = lr.vN,
              Er = qr({
                cx: Lr,
                cy: tr,
                radius: pr,
                angle: Rr,
                sign: -Nr,
                isExternal: !0,
                cornerRadius: Kr,
                cornerIsExternal: kr
              }),
              Yr = Er.circleTangency,
              Fr = Er.lineTangency,
              ir = Er.vN,
              nr = kr ? Math.abs(Sr - Rr) : Math.abs(Sr - Rr) - Hr - ir;
            if (nr < 0 && 0 === Kr) return "".concat(cr, "L").concat(Lr, ",").concat(tr, "Z");
            cr += "L".concat(Fr.x, ",").concat(Fr.y, "\n      A").concat(Kr, ",").concat(Kr, ",0,0,").concat(+(Nr < 0), ",").concat(Yr.x, ",").concat(Yr.y, "\n      A").concat(pr, ",").concat(pr, ",0,").concat(+(nr > 180), ",").concat(+(Nr > 0), ",").concat(fr.x, ",").concat(fr.y, "\n      A").concat(Kr, ",").concat(Kr, ",0,0,").concat(+(Nr < 0), ",").concat(ur.x, ",").concat(ur.y, "Z")
          } else cr += "L".concat(Lr, ",").concat(tr, "Z");
          return cr
        }({
          cx: tr,
          cy: Cr,
          innerRadius: kr,
          outerRadius: Rr,
          cornerRadius: Math.min(lr, cr / 2),
          forceCornerRadius: er,
          cornerIsExternal: Zr,
          startAngle: vr,
          endAngle: wr
        }) : Br({
          cx: tr,
          cy: Cr,
          innerRadius: kr,
          outerRadius: Rr,
          startAngle: vr,
          endAngle: wr
        }), pr.createElement("path", Sr({}, (0, Kr.e)(Lr, !0), {
          className: gr,
          d: jr,
          role: "img"
        }))
      }
  },
  7333: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => dr
    });
    var pr = tr(72),
      sr = tr(7338),
      Kr = tr.n(sr);
    Math.abs, Math.atan2;
    const Cr = Math.cos,
      br = (Math.max, Math.min, Math.sin),
      kr = Math.sqrt,
      Sr = Math.PI,
      Rr = 2 * Sr;
    const Nr = {
        draw(rr, Lr) {
          const tr = kr(Lr / Sr);
          rr.moveTo(tr, 0), rr.arc(0, 0, tr, 0, Rr)
        }
      },
      yr = {
        draw(rr, Lr) {
          const tr = kr(Lr / 5) / 2;
          rr.moveTo(-3 * tr, -tr), rr.lineTo(-tr, -tr), rr.lineTo(-tr, -3 * tr), rr.lineTo(tr, -3 * tr), rr.lineTo(tr, -tr), rr.lineTo(3 * tr, -tr), rr.lineTo(3 * tr, tr), rr.lineTo(tr, tr), rr.lineTo(tr, 3 * tr), rr.lineTo(-tr, 3 * tr), rr.lineTo(-tr, tr), rr.lineTo(-3 * tr, tr), rr.closePath()
        }
      },
      qr = kr(1 / 3),
      Br = 2 * qr,
      ar = {
        draw(rr, Lr) {
          const tr = kr(Lr / Br),
            pr = tr * qr;
          rr.moveTo(0, -tr), rr.lineTo(pr, 0), rr.lineTo(0, tr), rr.lineTo(-pr, 0), rr.closePath()
        }
      },
      er = {
        draw(rr, Lr) {
          const tr = kr(Lr),
            pr = -tr / 2;
          rr.rect(pr, pr, tr, tr)
        }
      },
      Zr = br(Sr / 10) / br(7 * Sr / 10),
      vr = br(Rr / 10) * Zr,
      wr = -Cr(Rr / 10) * Zr,
      xr = {
        draw(rr, Lr) {
          const tr = kr(.8908130915292852 * Lr),
            pr = vr * tr,
            sr = wr * tr;
          rr.moveTo(0, -tr), rr.lineTo(pr, sr);
          for (let Kr = 1; Kr < 5; ++Kr) {
            const Lr = Rr * Kr / 5,
              kr = Cr(Lr),
              Sr = br(Lr);
            rr.lineTo(Sr * tr, -kr * tr), rr.lineTo(kr * pr - Sr * sr, Sr * pr + kr * sr)
          }
          rr.closePath()
        }
      },
      jr = kr(3),
      gr = {
        draw(rr, Lr) {
          const tr = -kr(Lr / (3 * jr));
          rr.moveTo(0, 2 * tr), rr.lineTo(-jr * tr, -tr), rr.lineTo(jr * tr, -tr), rr.closePath()
        }
      },
      cr = -.5,
      lr = kr(3) / 2,
      fr = 1 / kr(12),
      ur = 3 * (fr / 2 + 1),
      Hr = {
        draw(rr, Lr) {
          const tr = kr(Lr / ur),
            pr = tr / 2,
            sr = tr * fr,
            Kr = pr,
            Cr = tr * fr + tr,
            br = -Kr,
            Sr = Cr;
          rr.moveTo(pr, sr), rr.lineTo(Kr, Cr), rr.lineTo(br, Sr), rr.lineTo(cr * pr - lr * sr, lr * pr + cr * sr), rr.lineTo(cr * Kr - lr * Cr, lr * Kr + cr * Cr), rr.lineTo(cr * br - lr * Sr, lr * br + cr * Sr), rr.lineTo(cr * pr + lr * sr, cr * sr - lr * pr), rr.lineTo(cr * Kr + lr * Cr, cr * Cr - lr * Kr), rr.lineTo(cr * br + lr * Sr, cr * Sr - lr * br), rr.closePath()
        }
      };
    var Er = tr(7372),
      Yr = tr(7381);
    kr(3), kr(3);
    var Fr = tr(6344),
      ir = tr(6701);

    function nr(rr) {
      return nr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, nr(rr)
    }
    var Dr = ["type", "size", "sizeType"];

    function Tr() {
      return Tr = Object.assign ? Object.assign.bind() : function(rr) {
        for (var Lr = 1; Lr < arguments.length; Lr++) {
          var tr = arguments[Lr];
          for (var pr in tr) Object.prototype.hasOwnProperty.call(tr, pr) && (rr[pr] = tr[pr])
        }
        return rr
      }, Tr.apply(this, arguments)
    }

    function Jr(rr, Lr) {
      var tr = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var pr = Object.getOwnPropertySymbols(rr);
        Lr && (pr = pr.filter((function(Lr) {
          return Object.getOwnPropertyDescriptor(rr, Lr).enumerable
        }))), tr.push.apply(tr, pr)
      }
      return tr
    }

    function Wr(rr) {
      for (var Lr = 1; Lr < arguments.length; Lr++) {
        var tr = null != arguments[Lr] ? arguments[Lr] : {};
        Lr % 2 ? Jr(Object(tr), !0).forEach((function(Lr) {
          Pr(rr, Lr, tr[Lr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(tr)) : Jr(Object(tr)).forEach((function(Lr) {
          Object.defineProperty(rr, Lr, Object.getOwnPropertyDescriptor(tr, Lr))
        }))
      }
      return rr
    }

    function Pr(rr, Lr, tr) {
      return (Lr = function(rr) {
        var Lr = function(rr, Lr) {
          if ("object" != nr(rr) || !rr) return rr;
          var tr = rr[Symbol.toPrimitive];
          if (void 0 !== tr) {
            var pr = tr.call(rr, Lr || "default");
            if ("object" != nr(pr)) return pr;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Lr ? String : Number)(rr)
        }(rr, "string");
        return "symbol" == nr(Lr) ? Lr : Lr + ""
      }(Lr)) in rr ? Object.defineProperty(rr, Lr, {
        value: tr,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Lr] = tr, rr
    }

    function or(rr, Lr) {
      if (null == rr) return {};
      var tr, pr, sr = function(rr, Lr) {
        if (null == rr) return {};
        var tr = {};
        for (var pr in rr)
          if (Object.prototype.hasOwnProperty.call(rr, pr)) {
            if (Lr.indexOf(pr) >= 0) continue;
            tr[pr] = rr[pr]
          } return tr
      }(rr, Lr);
      if (Object.getOwnPropertySymbols) {
        var Kr = Object.getOwnPropertySymbols(rr);
        for (pr = 0; pr < Kr.length; pr++) tr = Kr[pr], Lr.indexOf(tr) >= 0 || Object.prototype.propertyIsEnumerable.call(rr, tr) && (sr[tr] = rr[tr])
      }
      return sr
    }
    var Or = {
        symbolCircle: Nr,
        symbolCross: yr,
        symbolDiamond: ar,
        symbolSquare: er,
        symbolStar: xr,
        symbolTriangle: gr,
        symbolWye: Hr
      },
      Ar = Math.PI / 180,
      dr = function(rr) {
        var Lr = rr.type,
          tr = void 0 === Lr ? "circle" : Lr,
          sr = rr.size,
          Cr = void 0 === sr ? 64 : sr,
          br = rr.sizeType,
          kr = void 0 === br ? "area" : br,
          Sr = Wr(Wr({}, or(rr, Dr)), {}, {
            type: tr,
            size: Cr,
            sizeType: kr
          }),
          Rr = Sr.className,
          yr = Sr.cx,
          qr = Sr.cy,
          Br = (0, ir.e)(Sr, !0);
        return yr === +yr && qr === +qr && Cr === +Cr ? pr.createElement("path", Tr({}, Br, {
          className: (0, Fr.d)("recharts-symbols", Rr),
          transform: "translate(".concat(yr, ", ").concat(qr, ")"),
          d: function() {
            var rr = function(rr) {
                var Lr = "symbol".concat(Kr()(rr));
                return Or[Lr] || Nr
              }(tr),
              Lr = function(rr, Lr) {
                let tr = null,
                  pr = (0, Yr.d)(sr);

                function sr() {
                  let sr;
                  if (tr || (tr = sr = pr()), rr.apply(this, arguments).draw(tr, +Lr.apply(this, arguments)), sr) return tr = null, sr + "" || null
                }
                return rr = "function" === typeof rr ? rr : (0, Er.c)(rr || Nr), Lr = "function" === typeof Lr ? Lr : (0, Er.c)(void 0 === Lr ? 64 : +Lr), sr.type = function(Lr) {
                  return arguments.length ? (rr = "function" === typeof Lr ? Lr : (0, Er.c)(Lr), sr) : rr
                }, sr.size = function(rr) {
                  return arguments.length ? (Lr = "function" === typeof rr ? rr : (0, Er.c)(+rr), sr) : Lr
                }, sr.context = function(rr) {
                  return arguments.length ? (tr = null == rr ? null : rr, sr) : tr
                }, sr
              }().type(rr).size(function(rr, Lr, tr) {
                if ("area" === Lr) return rr;
                switch (tr) {
                  case "cross":
                    return 5 * rr * rr / 9;
                  case "diamond":
                    return .5 * rr * rr / Math.sqrt(3);
                  case "square":
                    return rr * rr;
                  case "star":
                    var pr = 18 * Ar;
                    return 1.25 * rr * rr * (Math.tan(pr) - Math.tan(2 * pr) * Math.pow(Math.tan(pr), 2));
                  case "triangle":
                    return Math.sqrt(3) * rr * rr / 4;
                  case "wye":
                    return (21 - 10 * Math.sqrt(3)) * rr * rr / 8;
                  default:
                    return Math.PI * rr * rr / 4
                }
              }(Cr, kr, tr));
            return Lr()
          }()
        })) : null
      };
    dr.registerSymbol = function(rr, Lr) {
      Or["symbol".concat(Kr()(rr))] = Lr
    }
  },
  7555: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Pr,
      h: () => Mr,
      l: () => or,
      p: () => Or,
      s: () => Ar
    });
    var pr = tr(72),
      sr = tr(6541),
      Kr = tr.n(sr),
      Cr = tr(7561),
      br = tr.n(Cr),
      kr = tr(7574),
      Sr = tr.n(kr),
      Rr = tr(7483),
      Nr = tr.n(Rr),
      yr = tr(7392),
      qr = tr(6344),
      Br = tr(7400),
      ar = tr(6701);

    function er(rr) {
      return er = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, er(rr)
    }

    function Zr() {
      return Zr = Object.assign ? Object.assign.bind() : function(rr) {
        for (var Lr = 1; Lr < arguments.length; Lr++) {
          var tr = arguments[Lr];
          for (var pr in tr) Object.prototype.hasOwnProperty.call(tr, pr) && (rr[pr] = tr[pr])
        }
        return rr
      }, Zr.apply(this, arguments)
    }

    function vr(rr, Lr) {
      return function(rr) {
        if (Array.isArray(rr)) return rr
      }(rr) || function(rr, Lr) {
        var tr = null == rr ? null : "undefined" != typeof Symbol && rr[Symbol.iterator] || rr["@@iterator"];
        if (null != tr) {
          var pr, sr, Kr, Cr, br = [],
            kr = !0,
            Sr = !1;
          try {
            if (Kr = (tr = tr.call(rr)).next, 0 === Lr) {
              if (Object(tr) !== tr) return;
              kr = !1
            } else
              for (; !(kr = (pr = Kr.call(tr)).done) && (br.push(pr.value), br.length !== Lr); kr = !0);
          } catch (rr) {
            Sr = !0, sr = rr
          } finally {
            try {
              if (!kr && null != tr.return && (Cr = tr.return(), Object(Cr) !== Cr)) return
            } finally {
              if (Sr) throw sr
            }
          }
          return br
        }
      }(rr, Lr) || function(rr, Lr) {
        if (!rr) return;
        if ("string" === typeof rr) return wr(rr, Lr);
        var tr = Object.prototype.toString.call(rr).slice(8, -1);
        "Object" === tr && rr.constructor && (tr = rr.constructor.name);
        if ("Map" === tr || "Set" === tr) return Array.from(rr);
        if ("Arguments" === tr || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(tr)) return wr(rr, Lr)
      }(rr, Lr) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function wr(rr, Lr) {
      (null == Lr || Lr > rr.length) && (Lr = rr.length);
      for (var tr = 0, pr = new Array(Lr); tr < Lr; tr++) pr[tr] = rr[tr];
      return pr
    }

    function xr(rr, Lr) {
      var tr = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var pr = Object.getOwnPropertySymbols(rr);
        Lr && (pr = pr.filter((function(Lr) {
          return Object.getOwnPropertyDescriptor(rr, Lr).enumerable
        }))), tr.push.apply(tr, pr)
      }
      return tr
    }

    function jr(rr) {
      for (var Lr = 1; Lr < arguments.length; Lr++) {
        var tr = null != arguments[Lr] ? arguments[Lr] : {};
        Lr % 2 ? xr(Object(tr), !0).forEach((function(Lr) {
          gr(rr, Lr, tr[Lr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(tr)) : xr(Object(tr)).forEach((function(Lr) {
          Object.defineProperty(rr, Lr, Object.getOwnPropertyDescriptor(tr, Lr))
        }))
      }
      return rr
    }

    function gr(rr, Lr, tr) {
      return (Lr = function(rr) {
        var Lr = function(rr, Lr) {
          if ("object" != er(rr) || !rr) return rr;
          var tr = rr[Symbol.toPrimitive];
          if (void 0 !== tr) {
            var pr = tr.call(rr, Lr || "default");
            if ("object" != er(pr)) return pr;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Lr ? String : Number)(rr)
        }(rr, "string");
        return "symbol" == er(Lr) ? Lr : Lr + ""
      }(Lr)) in rr ? Object.defineProperty(rr, Lr, {
        value: tr,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Lr] = tr, rr
    }
    var cr = function(rr, Lr, tr, pr, sr) {
        var Kr, Cr = tr - pr;
        return Kr = "M ".concat(rr, ",").concat(Lr), Kr += "L ".concat(rr + tr, ",").concat(Lr), Kr += "L ".concat(rr + tr - Cr / 2, ",").concat(Lr + sr), Kr += "L ".concat(rr + tr - Cr / 2 - pr, ",").concat(Lr + sr), Kr += "L ".concat(rr, ",").concat(Lr, " Z")
      },
      lr = {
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
      fr = function(rr) {
        var Lr = jr(jr({}, lr), rr),
          tr = (0, pr.useRef)(),
          sr = vr((0, pr.useState)(-1), 2),
          Kr = sr[0],
          Cr = sr[1];
        (0, pr.useEffect)((function() {
          if (tr.current && tr.current.getTotalLength) try {
            var rr = tr.current.getTotalLength();
            rr && Cr(rr)
          } catch (Lr) {}
        }), []);
        var br = Lr.x,
          kr = Lr.y,
          Sr = Lr.upperWidth,
          Rr = Lr.lowerWidth,
          Nr = Lr.height,
          yr = Lr.className,
          er = Lr.animationEasing,
          wr = Lr.animationDuration,
          xr = Lr.animationBegin,
          gr = Lr.isUpdateAnimationActive;
        if (br !== +br || kr !== +kr || Sr !== +Sr || Rr !== +Rr || Nr !== +Nr || 0 === Sr && 0 === Rr || 0 === Nr) return null;
        var fr = (0, qr.d)("recharts-trapezoid", yr);
        return gr ? pr.createElement(Br.e, {
          canBegin: Kr > 0,
          from: {
            upperWidth: 0,
            lowerWidth: 0,
            height: Nr,
            x: br,
            y: kr
          },
          to: {
            upperWidth: Sr,
            lowerWidth: Rr,
            height: Nr,
            x: br,
            y: kr
          },
          duration: wr,
          animationEasing: er,
          isActive: gr
        }, (function(rr) {
          var sr = rr.upperWidth,
            Cr = rr.lowerWidth,
            br = rr.height,
            kr = rr.x,
            Sr = rr.y;
          return pr.createElement(Br.e, {
            canBegin: Kr > 0,
            from: "0px ".concat(-1 === Kr ? 1 : Kr, "px"),
            to: "".concat(Kr, "px 0px"),
            attributeName: "strokeDasharray",
            FN: xr,
            duration: wr,
            easing: er
          }, pr.createElement("path", Zr({}, (0, ar.e)(Lr, !0), {
            className: fr,
            d: cr(kr, Sr, sr, Cr, br),
            ref: tr
          })))
        })) : pr.createElement("g", null, pr.createElement("path", Zr({}, (0, ar.e)(Lr, !0), {
          className: fr,
          d: cr(br, kr, Sr, Rr, Nr)
        })))
      },
      ur = tr(7582),
      Hr = tr(7244),
      Er = tr(7333),
      Yr = ["option", "shapeType", "propTransformer", "activeClassName", "isActive"];

    function Fr(rr) {
      return Fr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, Fr(rr)
    }

    function ir(rr, Lr) {
      if (null == rr) return {};
      var tr, pr, sr = function(rr, Lr) {
        if (null == rr) return {};
        var tr = {};
        for (var pr in rr)
          if (Object.prototype.hasOwnProperty.call(rr, pr)) {
            if (Lr.indexOf(pr) >= 0) continue;
            tr[pr] = rr[pr]
          } return tr
      }(rr, Lr);
      if (Object.getOwnPropertySymbols) {
        var Kr = Object.getOwnPropertySymbols(rr);
        for (pr = 0; pr < Kr.length; pr++) tr = Kr[pr], Lr.indexOf(tr) >= 0 || Object.prototype.propertyIsEnumerable.call(rr, tr) && (sr[tr] = rr[tr])
      }
      return sr
    }

    function nr(rr, Lr) {
      var tr = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var pr = Object.getOwnPropertySymbols(rr);
        Lr && (pr = pr.filter((function(Lr) {
          return Object.getOwnPropertyDescriptor(rr, Lr).enumerable
        }))), tr.push.apply(tr, pr)
      }
      return tr
    }

    function Dr(rr) {
      for (var Lr = 1; Lr < arguments.length; Lr++) {
        var tr = null != arguments[Lr] ? arguments[Lr] : {};
        Lr % 2 ? nr(Object(tr), !0).forEach((function(Lr) {
          Tr(rr, Lr, tr[Lr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(tr)) : nr(Object(tr)).forEach((function(Lr) {
          Object.defineProperty(rr, Lr, Object.getOwnPropertyDescriptor(tr, Lr))
        }))
      }
      return rr
    }

    function Tr(rr, Lr, tr) {
      return (Lr = function(rr) {
        var Lr = function(rr, Lr) {
          if ("object" != Fr(rr) || !rr) return rr;
          var tr = rr[Symbol.toPrimitive];
          if (void 0 !== tr) {
            var pr = tr.call(rr, Lr || "default");
            if ("object" != Fr(pr)) return pr;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Lr ? String : Number)(rr)
        }(rr, "string");
        return "symbol" == Fr(Lr) ? Lr : Lr + ""
      }(Lr)) in rr ? Object.defineProperty(rr, Lr, {
        value: tr,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Lr] = tr, rr
    }

    function Jr(rr, Lr) {
      return Dr(Dr({}, Lr), rr)
    }

    function Wr(rr) {
      var Lr = rr.shapeType,
        tr = rr.elementProps;
      switch (Lr) {
        case "rectangle":
          return pr.createElement(yr.c, tr);
        case "trapezoid":
          return pr.createElement(fr, tr);
        case "sector":
          return pr.createElement(ur.c, tr);
        case "symbols":
          if (function(rr) {
              return "symbols" === rr
            }(Lr)) return pr.createElement(Er.e, tr);
          break;
        default:
          return null
      }
    }

    function Pr(rr) {
      var Lr, tr = rr.option,
        sr = rr.shapeType,
        Cr = rr.propTransformer,
        kr = void 0 === Cr ? Jr : Cr,
        Rr = rr.activeClassName,
        Nr = void 0 === Rr ? "recharts-active-shape" : Rr,
        yr = rr.isActive,
        qr = ir(rr, Yr);
      if ((0, pr.isValidElement)(tr)) Lr = (0, pr.cloneElement)(tr, Dr(Dr({}, qr), function(rr) {
        return (0, pr.isValidElement)(rr) ? rr.props : rr
      }(tr)));
      else if (Kr()(tr)) Lr = tr(qr);
      else if (br()(tr) && !Sr()(tr)) {
        var Br = kr(tr, qr);
        Lr = pr.createElement(Wr, {
          shapeType: sr,
          elementProps: Br
        })
      } else {
        var ar = qr;
        Lr = pr.createElement(Wr, {
          shapeType: sr,
          elementProps: ar
        })
      }
      return yr ? pr.createElement(Hr.c, {
        className: Nr
      }, Lr) : Lr
    }

    function or(rr, Lr) {
      return null != Lr && "trapezoids" in rr.props
    }

    function Or(rr, Lr) {
      return null != Lr && "sectors" in rr.props
    }

    function Ar(rr, Lr) {
      return null != Lr && "points" in rr.props
    }

    function dr(rr, Lr) {
      var tr, pr, sr = rr.x === (null === Lr || void 0 === Lr || null === (tr = Lr.labelViewBox) || void 0 === tr ? void 0 : tr.x) || rr.x === Lr.x,
        Kr = rr.y === (null === Lr || void 0 === Lr || null === (pr = Lr.labelViewBox) || void 0 === pr ? void 0 : pr.y) || rr.y === Lr.y;
      return sr && Kr
    }

    function Ir(rr, Lr) {
      var tr = rr.endAngle === Lr.endAngle,
        pr = rr.startAngle === Lr.startAngle;
      return tr && pr
    }

    function Xr(rr, Lr) {
      var tr = rr.x === Lr.x,
        pr = rr.y === Lr.y,
        sr = rr.z === Lr.z;
      return tr && pr && sr
    }

    function Mr(rr) {
      var Lr = rr.activeTooltipItem,
        tr = rr.graphicalItem,
        pr = rr.itemData,
        sr = function(rr, Lr) {
          var tr;
          return or(rr, Lr) ? tr = "trapezoids" : Or(rr, Lr) ? tr = "sectors" : Ar(rr, Lr) && (tr = "points"), tr
        }(tr, Lr),
        Kr = function(rr, Lr) {
          var tr, pr;
          return or(rr, Lr) ? null === (tr = Lr.tooltipPayload) || void 0 === tr || null === (tr = tr[0]) || void 0 === tr || null === (tr = tr.payload) || void 0 === tr ? void 0 : tr.payload : Or(rr, Lr) ? null === (pr = Lr.tooltipPayload) || void 0 === pr || null === (pr = pr[0]) || void 0 === pr || null === (pr = pr.payload) || void 0 === pr ? void 0 : pr.payload : Ar(rr, Lr) ? Lr.payload : {}
        }(tr, Lr),
        Cr = pr.filter((function(rr, pr) {
          var Cr = Nr()(Kr, rr),
            br = tr.props[sr].filter((function(rr) {
              var pr = function(rr, Lr) {
                var tr;
                return or(rr, Lr) ? tr = dr : Or(rr, Lr) ? tr = Ir : Ar(rr, Lr) && (tr = Xr), tr
              }(tr, Lr);
              return pr(rr, Lr)
            })),
            kr = tr.props[sr].indexOf(br[br.length - 1]);
          return Cr && pr === kr
        }));
      return pr.indexOf(Cr[Cr.length - 1])
    }
  },
  7519: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => jr,
      h: () => Zr,
      i: () => gr,
      k: () => wr,
      l: () => vr
    });
    var pr = tr(7522),
      sr = tr.n(pr),
      Kr = tr(7531),
      Cr = tr.n(Kr),
      br = tr(7422),
      kr = tr(6701),
      Sr = tr(6420),
      Rr = tr(7544);

    function Nr(rr) {
      return Nr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, Nr(rr)
    }

    function yr(rr, Lr) {
      for (var tr = 0; tr < Lr.length; tr++) {
        var pr = Lr[tr];
        pr.enumerable = pr.enumerable || !1, pr.configurable = !0, "value" in pr && (pr.writable = !0), Object.defineProperty(rr, er(pr.key), pr)
      }
    }

    function qr(rr, Lr) {
      var tr = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var pr = Object.getOwnPropertySymbols(rr);
        Lr && (pr = pr.filter((function(Lr) {
          return Object.getOwnPropertyDescriptor(rr, Lr).enumerable
        }))), tr.push.apply(tr, pr)
      }
      return tr
    }

    function Br(rr) {
      for (var Lr = 1; Lr < arguments.length; Lr++) {
        var tr = null != arguments[Lr] ? arguments[Lr] : {};
        Lr % 2 ? qr(Object(tr), !0).forEach((function(Lr) {
          ar(rr, Lr, tr[Lr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(tr)) : qr(Object(tr)).forEach((function(Lr) {
          Object.defineProperty(rr, Lr, Object.getOwnPropertyDescriptor(tr, Lr))
        }))
      }
      return rr
    }

    function ar(rr, Lr, tr) {
      return (Lr = er(Lr)) in rr ? Object.defineProperty(rr, Lr, {
        value: tr,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Lr] = tr, rr
    }

    function er(rr) {
      var Lr = function(rr, Lr) {
        if ("object" != Nr(rr) || !rr) return rr;
        var tr = rr[Symbol.toPrimitive];
        if (void 0 !== tr) {
          var pr = tr.call(rr, Lr || "default");
          if ("object" != Nr(pr)) return pr;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Lr ? String : Number)(rr)
      }(rr, "string");
      return "symbol" == Nr(Lr) ? Lr : Lr + ""
    }
    var Zr = function(rr, Lr, tr, pr, sr) {
        var Kr = rr.width,
          Cr = rr.height,
          Nr = rr.layout,
          yr = rr.children,
          qr = Object.keys(Lr),
          er = {
            left: tr.left,
            leftMirror: tr.left,
            right: Kr - tr.right,
            rightMirror: Kr - tr.right,
            top: tr.top,
            topMirror: tr.top,
            bottom: Cr - tr.bottom,
            bottomMirror: Cr - tr.bottom
          },
          Zr = !!(0, kr.k)(yr, Rr.d);
        return qr.reduce((function(Kr, Cr) {
          var kr, Rr, yr, qr, vr, wr = Lr[Cr],
            xr = wr.orientation,
            jr = wr.domain,
            gr = wr.padding,
            cr = void 0 === gr ? {} : gr,
            lr = wr.mirror,
            fr = wr.reversed,
            ur = "".concat(xr).concat(lr ? "Mirror" : "");
          if ("number" === wr.type && ("gap" === wr.padding || "no-gap" === wr.padding)) {
            var Hr = jr[1] - jr[0],
              Er = 1 / 0,
              Yr = wr.categoricalDomain.sort(Sr.b);
            if (Yr.forEach((function(rr, Lr) {
                Lr > 0 && (Er = Math.min((rr || 0) - (Yr[Lr - 1] || 0), Er))
              })), Number.isFinite(Er)) {
              var Fr = Er / Hr,
                ir = "vertical" === wr.layout ? tr.height : tr.width;
              if ("gap" === wr.padding && (kr = Fr * ir / 2), "no-gap" === wr.padding) {
                var nr = (0, Sr.j)(rr.barCategoryGap, Fr * ir),
                  Dr = Fr * ir / 2;
                kr = Dr - nr - (Dr - nr) / ir * nr
              }
            }
          }
          Rr = "xAxis" === pr ? [tr.left + (cr.left || 0) + (kr || 0), tr.left + tr.width - (cr.right || 0) - (kr || 0)] : "yAxis" === pr ? "horizontal" === Nr ? [tr.top + tr.height - (cr.bottom || 0), tr.top + (cr.top || 0)] : [tr.top + (cr.top || 0) + (kr || 0), tr.top + tr.height - (cr.bottom || 0) - (kr || 0)] : wr.range, fr && (Rr = [Rr[1], Rr[0]]);
          var Tr = (0, br.yb)(wr, sr, Zr),
            Jr = Tr.scale,
            Wr = Tr.realScaleType;
          Jr.domain(jr).range(Rr), (0, br.l)(Jr);
          var Pr = (0, br.gb)(Jr, Br(Br({}, wr), {}, {
            realScaleType: Wr
          }));
          "xAxis" === pr ? (vr = "top" === xr && !lr || "bottom" === xr && lr, yr = tr.left, qr = er[ur] - vr * wr.height) : "yAxis" === pr && (vr = "left" === xr && !lr || "right" === xr && lr, yr = er[ur] - vr * wr.width, qr = tr.top);
          var or = Br(Br(Br({}, wr), Pr), {}, {
            realScaleType: Wr,
            x: yr,
            y: qr,
            scale: Jr,
            width: "xAxis" === pr ? tr.width : wr.width,
            height: "yAxis" === pr ? tr.height : wr.height
          });
          return or.bandSize = (0, br.u)(or, Pr), wr.hide || "xAxis" !== pr ? wr.hide || (er[ur] += (vr ? -1 : 1) * or.width) : er[ur] += (vr ? -1 : 1) * or.height, Br(Br({}, Kr), {}, ar({}, Cr, or))
        }), {})
      },
      vr = function(rr, Lr) {
        var tr = rr.x,
          pr = rr.y,
          sr = Lr.x,
          Kr = Lr.y;
        return {
          x: Math.min(tr, sr),
          y: Math.min(pr, Kr),
          width: Math.abs(sr - tr),
          height: Math.abs(Kr - pr)
        }
      },
      wr = function(rr) {
        var Lr = rr.x1,
          tr = rr.y1,
          pr = rr.x2,
          sr = rr.y2;
        return vr({
          x: Lr,
          y: tr
        }, {
          x: pr,
          y: sr
        })
      },
      xr = function() {
        function rr(Lr) {
          ! function(rr, Lr) {
            if (!(rr instanceof Lr)) throw new TypeError("Cannot call a class as a function")
          }(this, rr), this.scale = Lr
        }
        return Lr = rr, tr = [{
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
          value: function(rr) {
            var Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              tr = Lr.bandAware,
              pr = Lr.position;
            if (void 0 !== rr) {
              if (pr) switch (pr) {
                case "start":
                default:
                  return this.scale(rr);
                case "middle":
                  var sr = this.bandwidth ? this.bandwidth() / 2 : 0;
                  return this.scale(rr) + sr;
                case "end":
                  var Kr = this.bandwidth ? this.bandwidth() : 0;
                  return this.scale(rr) + Kr
              }
              if (tr) {
                var Cr = this.bandwidth ? this.bandwidth() / 2 : 0;
                return this.scale(rr) + Cr
              }
              return this.scale(rr)
            }
          }
        }, {
          key: "isInRange",
          value: function(rr) {
            var Lr = this.range(),
              tr = Lr[0],
              pr = Lr[Lr.length - 1];
            return tr <= pr ? rr >= tr && rr <= pr : rr >= pr && rr <= tr
          }
        }], pr = [{
          key: "create",
          value: function(Lr) {
            return new rr(Lr)
          }
        }], tr && yr(Lr.prototype, tr), pr && yr(Lr, pr), Object.defineProperty(Lr, "prototype", {
          writable: !1
        }), Lr;
        var Lr, tr, pr
      }();
    ar(xr, "EPS", 1e-4);
    var jr = function(rr) {
      var Lr = Object.keys(rr).reduce((function(Lr, tr) {
        return Br(Br({}, Lr), {}, ar({}, tr, xr.create(rr[tr])))
      }), {});
      return Br(Br({}, Lr), {}, {
        apply: function(rr) {
          var tr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            pr = tr.bandAware,
            Kr = tr.position;
          return sr()(rr, (function(rr, tr) {
            return Lr[tr].apply(rr, {
              bandAware: pr,
              position: Kr
            })
          }))
        },
        isInRange: function(rr) {
          return Cr()(rr, (function(rr, tr) {
            return Lr[tr].isInRange(rr)
          }))
        }
      })
    };
    var gr = function(rr) {
      var Lr = rr.width,
        tr = rr.height,
        pr = function(rr) {
          return (rr % 180 + 180) % 180
        }(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0),
        sr = pr * Math.PI / 180,
        Kr = Math.atan(tr / Lr),
        Cr = sr > Kr && sr < Math.PI - Kr ? tr / Math.sin(sr) : Lr / Math.cos(sr);
      return Math.abs(Cr)
    }
  },
  7422: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => JC,
      i: () => iC,
      l: () => mC,
      o: () => XC,
      s: () => GC,
      u: () => Sb,
      w: () => TC,
      A: () => DC,
      C: () => pb,
      G: () => tb,
      I: () => Lb,
      K: () => AC,
      N: () => FC,
      R: () => oC,
      T: () => Kb,
      W: () => nC,
      _: () => UC,
      bb: () => sb,
      db: () => dC,
      gb: () => rb,
      kb: () => Nb,
      ob: () => YC,
      pb: () => OC,
      sb: () => Rb,
      vb: () => PC,
      yb: () => MC,
      Bb: () => kb,
      Fb: () => QC
    });
    var pr = {};
    tr.r(pr), tr.d(pr, {
      scaleBand: () => sr.c,
      scaleDiverging: () => yK,
      scaleDivergingLog: () => qK,
      scaleDivergingPow: () => aK,
      scaleDivergingSqrt: () => eK,
      scaleDivergingSymlog: () => BK,
      scaleIdentity: () => GL,
      scaleImplicit: () => St.f,
      scaleLinear: () => mL,
      scaleLog: () => st,
      scaleOrdinal: () => St.c,
      scalePoint: () => sr.f,
      scalePow: () => Bt,
      scaleQuantile: () => Ht,
      scaleQuantize: () => Et,
      scaleRadial: () => vt,
      scaleSequential: () => KK,
      scaleSequentialLog: () => CK,
      scaleSequentialPow: () => kK,
      scaleSequentialQuantile: () => RK,
      scaleSequentialSqrt: () => SK,
      scaleSequentialSymlog: () => bK,
      scaleSqrt: () => et,
      scaleSymlog: () => kt,
      scaleThreshold: () => Yt,
      scaleTime: () => LK,
      scaleUtc: () => tK,
      tickFormat: () => ML
    });
    var sr = tr(7429);
    const Kr = Math.sqrt(50),
      Cr = Math.sqrt(10),
      br = Math.sqrt(2);

    function kr(rr, Lr, tr) {
      const pr = (Lr - rr) / Math.max(0, tr),
        sr = Math.floor(Math.log10(pr)),
        Sr = pr / Math.pow(10, sr),
        Rr = Sr >= Kr ? 10 : Sr >= Cr ? 5 : Sr >= br ? 2 : 1;
      let Nr, yr, qr;
      return sr < 0 ? (qr = Math.pow(10, -sr) / Rr, Nr = Math.round(rr * qr), yr = Math.round(Lr * qr), Nr / qr < rr && ++Nr, yr / qr > Lr && --yr, qr = -qr) : (qr = Math.pow(10, sr) * Rr, Nr = Math.round(rr / qr), yr = Math.round(Lr / qr), Nr * qr < rr && ++Nr, yr * qr > Lr && --yr), yr < Nr && .5 <= tr && tr < 2 ? kr(rr, Lr, 2 * tr) : [Nr, yr, qr]
    }

    function Sr(rr, Lr, tr) {
      if (!((tr = +tr) > 0)) return [];
      if ((rr = +rr) === (Lr = +Lr)) return [rr];
      const pr = Lr < rr,
        [sr, Kr, Cr] = pr ? kr(Lr, rr, tr) : kr(rr, Lr, tr);
      if (!(Kr >= sr)) return [];
      const br = Kr - sr + 1,
        Sr = new Array(br);
      if (pr)
        if (Cr < 0)
          for (let kr = 0; kr < br; ++kr) Sr[kr] = (Kr - kr) / -Cr;
        else
          for (let kr = 0; kr < br; ++kr) Sr[kr] = (Kr - kr) * Cr;
      else if (Cr < 0)
        for (let kr = 0; kr < br; ++kr) Sr[kr] = (sr + kr) / -Cr;
      else
        for (let kr = 0; kr < br; ++kr) Sr[kr] = (sr + kr) * Cr;
      return Sr
    }

    function Rr(rr, Lr, tr) {
      return kr(rr = +rr, Lr = +Lr, tr = +tr)[2]
    }

    function Nr(rr, Lr, tr) {
      tr = +tr;
      const pr = (Lr = +Lr) < (rr = +rr),
        sr = pr ? Rr(Lr, rr, tr) : Rr(rr, Lr, tr);
      return (pr ? -1 : 1) * (sr < 0 ? 1 / -sr : sr)
    }

    function yr(rr, Lr) {
      return null == rr || null == Lr ? NaN : rr < Lr ? -1 : rr > Lr ? 1 : rr >= Lr ? 0 : NaN
    }

    function qr(rr, Lr) {
      return null == rr || null == Lr ? NaN : Lr < rr ? -1 : Lr > rr ? 1 : Lr >= rr ? 0 : NaN
    }

    function Br(rr) {
      let Lr, tr, pr;

      function sr(rr, pr) {
        let sr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Kr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : rr.length;
        if (sr < Kr) {
          if (0 !== Lr(pr, pr)) return Kr;
          do {
            const Lr = sr + Kr >>> 1;
            tr(rr[Lr], pr) < 0 ? sr = Lr + 1 : Kr = Lr
          } while (sr < Kr)
        }
        return sr
      }
      return 2 !== rr.length ? (Lr = yr, tr = (Lr, tr) => yr(rr(Lr), tr), pr = (Lr, tr) => rr(Lr) - tr) : (Lr = rr === yr || rr === qr ? rr : ar, tr = rr, pr = rr), {
        left: sr,
        center: function(rr, Lr) {
          let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
          const Kr = sr(rr, Lr, tr, (arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : rr.length) - 1);
          return Kr > tr && pr(rr[Kr - 1], Lr) > -pr(rr[Kr], Lr) ? Kr - 1 : Kr
        },
        right: function(rr, pr) {
          let sr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            Kr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : rr.length;
          if (sr < Kr) {
            if (0 !== Lr(pr, pr)) return Kr;
            do {
              const Lr = sr + Kr >>> 1;
              tr(rr[Lr], pr) <= 0 ? sr = Lr + 1 : Kr = Lr
            } while (sr < Kr)
          }
          return sr
        }
      }
    }

    function ar() {
      return 0
    }

    function er(rr) {
      return null === rr ? NaN : +rr
    }
    const Zr = Br(yr),
      vr = Zr.right,
      wr = (Zr.left, Br(er).center, vr);

    function xr(rr, Lr, tr) {
      rr.prototype = Lr.prototype = tr, tr.constructor = rr
    }

    function jr(rr, Lr) {
      var tr = Object.create(rr.prototype);
      for (var pr in Lr) tr[pr] = Lr[pr];
      return tr
    }

    function gr() {}
    var cr = .7,
      lr = 1 / cr,
      fr = "\\s*([+-]?\\d+)\\s*",
      ur = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",
      Hr = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",
      Er = /^#([0-9a-f]{3,8})$/,
      Yr = new RegExp(`^rgb\\(${fr},${fr},${fr}\\)$`),
      Fr = new RegExp(`^rgb\\(${Hr},${Hr},${Hr}\\)$`),
      ir = new RegExp(`^rgba\\(${fr},${fr},${fr},${ur}\\)$`),
      nr = new RegExp(`^rgba\\(${Hr},${Hr},${Hr},${ur}\\)$`),
      Dr = new RegExp(`^hsl\\(${ur},${Hr},${Hr}\\)$`),
      Tr = new RegExp(`^hsla\\(${ur},${Hr},${Hr},${ur}\\)$`),
      Jr = {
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

    function Wr() {
      return this.rgb().formatHex()
    }

    function Pr() {
      return this.rgb().formatRgb()
    }

    function or(rr) {
      var Lr, tr;
      return rr = (rr + "").trim().toLowerCase(), (Lr = Er.exec(rr)) ? (tr = Lr[1].length, Lr = parseInt(Lr[1], 16), 6 === tr ? Or(Lr) : 3 === tr ? new Ir(Lr >> 8 & 15 | Lr >> 4 & 240, Lr >> 4 & 15 | 240 & Lr, (15 & Lr) << 4 | 15 & Lr, 1) : 8 === tr ? Ar(Lr >> 24 & 255, Lr >> 16 & 255, Lr >> 8 & 255, (255 & Lr) / 255) : 4 === tr ? Ar(Lr >> 12 & 15 | Lr >> 8 & 240, Lr >> 8 & 15 | Lr >> 4 & 240, Lr >> 4 & 15 | 240 & Lr, ((15 & Lr) << 4 | 15 & Lr) / 255) : null) : (Lr = Yr.exec(rr)) ? new Ir(Lr[1], Lr[2], Lr[3], 1) : (Lr = Fr.exec(rr)) ? new Ir(255 * Lr[1] / 100, 255 * Lr[2] / 100, 255 * Lr[3] / 100, 1) : (Lr = ir.exec(rr)) ? Ar(Lr[1], Lr[2], Lr[3], Lr[4]) : (Lr = nr.exec(rr)) ? Ar(255 * Lr[1] / 100, 255 * Lr[2] / 100, 255 * Lr[3] / 100, Lr[4]) : (Lr = Dr.exec(rr)) ? Qr(Lr[1], Lr[2] / 100, Lr[3] / 100, 1) : (Lr = Tr.exec(rr)) ? Qr(Lr[1], Lr[2] / 100, Lr[3] / 100, Lr[4]) : Jr.hasOwnProperty(rr) ? Or(Jr[rr]) : "transparent" === rr ? new Ir(NaN, NaN, NaN, 0) : null
    }

    function Or(rr) {
      return new Ir(rr >> 16 & 255, rr >> 8 & 255, 255 & rr, 1)
    }

    function Ar(rr, Lr, tr, pr) {
      return pr <= 0 && (rr = Lr = tr = NaN), new Ir(rr, Lr, tr, pr)
    }

    function dr(rr, Lr, tr, pr) {
      return 1 === arguments.length ? ((sr = rr) instanceof gr || (sr = or(sr)), sr ? new Ir((sr = sr.rgb()).r, sr.g, sr.b, sr.opacity) : new Ir) : new Ir(rr, Lr, tr, null == pr ? 1 : pr);
      var sr
    }

    function Ir(rr, Lr, tr, pr) {
      this.r = +rr, this.g = +Lr, this.b = +tr, this.opacity = +pr
    }

    function Xr() {
      return `#${Gr(this.r)}${Gr(this.g)}${Gr(this.b)}`
    }

    function Mr() {
      const rr = hr(this.opacity);
      return `${1===rr?"rgb(":"rgba("}${mr(this.r)}, ${mr(this.g)}, ${mr(this.b)}${1===rr?")":`, ${rr})`}`
    }

    function hr(rr) {
      return isNaN(rr) ? 1 : Math.max(0, Math.min(1, rr))
    }

    function mr(rr) {
      return Math.max(0, Math.min(255, Math.round(rr) || 0))
    }

    function Gr(rr) {
      return ((rr = mr(rr)) < 16 ? "0" : "") + rr.toString(16)
    }

    function Qr(rr, Lr, tr, pr) {
      return pr <= 0 ? rr = Lr = tr = NaN : tr <= 0 || tr >= 1 ? rr = Lr = NaN : Lr <= 0 && (rr = NaN), new zr(rr, Lr, tr, pr)
    }

    function Vr(rr) {
      if (rr instanceof zr) return new zr(rr.h, rr.s, rr.l, rr.opacity);
      if (rr instanceof gr || (rr = or(rr)), !rr) return new zr;
      if (rr instanceof zr) return rr;
      var Lr = (rr = rr.rgb()).r / 255,
        tr = rr.g / 255,
        pr = rr.b / 255,
        sr = Math.min(Lr, tr, pr),
        Kr = Math.max(Lr, tr, pr),
        Cr = NaN,
        br = Kr - sr,
        kr = (Kr + sr) / 2;
      return br ? (Cr = Lr === Kr ? (tr - pr) / br + 6 * (tr < pr) : tr === Kr ? (pr - Lr) / br + 2 : (Lr - tr) / br + 4, br /= kr < .5 ? Kr + sr : 2 - Kr - sr, Cr *= 60) : br = kr > 0 && kr < 1 ? 0 : Cr, new zr(Cr, br, kr, rr.opacity)
    }

    function zr(rr, Lr, tr, pr) {
      this.h = +rr, this.s = +Lr, this.l = +tr, this.opacity = +pr
    }

    function Ur(rr) {
      return (rr = (rr || 0) % 360) < 0 ? rr + 360 : rr
    }

    function rL(rr) {
      return Math.max(0, Math.min(1, rr || 0))
    }

    function LL(rr, Lr, tr) {
      return 255 * (rr < 60 ? Lr + (tr - Lr) * rr / 60 : rr < 180 ? tr : rr < 240 ? Lr + (tr - Lr) * (240 - rr) / 60 : Lr)
    }

    function tL(rr, Lr, tr, pr, sr) {
      var Kr = rr * rr,
        Cr = Kr * rr;
      return ((1 - 3 * rr + 3 * Kr - Cr) * Lr + (4 - 6 * Kr + 3 * Cr) * tr + (1 + 3 * rr + 3 * Kr - 3 * Cr) * pr + Cr * sr) / 6
    }
    xr(gr, or, {
      copy(rr) {
        return Object.assign(new this.constructor, this, rr)
      },
      displayable() {
        return this.rgb().displayable()
      },
      hex: Wr,
      formatHex: Wr,
      formatHex8: function() {
        return this.rgb().formatHex8()
      },
      formatHsl: function() {
        return Vr(this).formatHsl()
      },
      formatRgb: Pr,
      toString: Pr
    }), xr(Ir, dr, jr(gr, {
      brighter(rr) {
        return rr = null == rr ? lr : Math.pow(lr, rr), new Ir(this.r * rr, this.g * rr, this.b * rr, this.opacity)
      },
      darker(rr) {
        return rr = null == rr ? cr : Math.pow(cr, rr), new Ir(this.r * rr, this.g * rr, this.b * rr, this.opacity)
      },
      rgb() {
        return this
      },
      clamp() {
        return new Ir(mr(this.r), mr(this.g), mr(this.b), hr(this.opacity))
      },
      displayable() {
        return -.5 <= this.r && this.r < 255.5 && -.5 <= this.g && this.g < 255.5 && -.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1
      },
      hex: Xr,
      formatHex: Xr,
      formatHex8: function() {
        return `#${Gr(this.r)}${Gr(this.g)}${Gr(this.b)}${Gr(255*(isNaN(this.opacity)?1:this.opacity))}`
      },
      formatRgb: Mr,
      toString: Mr
    })), xr(zr, (function(rr, Lr, tr, pr) {
      return 1 === arguments.length ? Vr(rr) : new zr(rr, Lr, tr, null == pr ? 1 : pr)
    }), jr(gr, {
      brighter(rr) {
        return rr = null == rr ? lr : Math.pow(lr, rr), new zr(this.h, this.s, this.l * rr, this.opacity)
      },
      darker(rr) {
        return rr = null == rr ? cr : Math.pow(cr, rr), new zr(this.h, this.s, this.l * rr, this.opacity)
      },
      rgb() {
        var rr = this.h % 360 + 360 * (this.h < 0),
          Lr = isNaN(rr) || isNaN(this.s) ? 0 : this.s,
          tr = this.l,
          pr = tr + (tr < .5 ? tr : 1 - tr) * Lr,
          sr = 2 * tr - pr;
        return new Ir(LL(rr >= 240 ? rr - 240 : rr + 120, sr, pr), LL(rr, sr, pr), LL(rr < 120 ? rr + 240 : rr - 120, sr, pr), this.opacity)
      },
      clamp() {
        return new zr(Ur(this.h), rL(this.s), rL(this.l), hr(this.opacity))
      },
      displayable() {
        return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1
      },
      formatHsl() {
        const rr = hr(this.opacity);
        return `${1===rr?"hsl(":"hsla("}${Ur(this.h)}, ${100*rL(this.s)}%, ${100*rL(this.l)}%${1===rr?")":`, ${rr})`}`
      }
    }));
    const pL = rr => () => rr;

    function sL(rr, Lr) {
      return function(tr) {
        return rr + tr * Lr
      }
    }

    function KL(rr) {
      return 1 === (rr = +rr) ? CL : function(Lr, tr) {
        return tr - Lr ? function(rr, Lr, tr) {
          return rr = Math.pow(rr, tr), Lr = Math.pow(Lr, tr) - rr, tr = 1 / tr,
            function(pr) {
              return Math.pow(rr + pr * Lr, tr)
            }
        }(Lr, tr, rr) : pL(isNaN(Lr) ? tr : Lr)
      }
    }

    function CL(rr, Lr) {
      var tr = Lr - rr;
      return tr ? sL(rr, tr) : pL(isNaN(rr) ? Lr : rr)
    }
    const bL = function rr(Lr) {
      var tr = KL(Lr);

      function pr(rr, Lr) {
        var pr = tr((rr = dr(rr)).r, (Lr = dr(Lr)).r),
          sr = tr(rr.g, Lr.g),
          Kr = tr(rr.b, Lr.b),
          Cr = CL(rr.opacity, Lr.opacity);
        return function(Lr) {
          return rr.r = pr(Lr), rr.g = sr(Lr), rr.b = Kr(Lr), rr.opacity = Cr(Lr), rr + ""
        }
      }
      return pr.gamma = rr, pr
    }(1);

    function kL(rr) {
      return function(Lr) {
        var tr, pr, sr = Lr.length,
          Kr = new Array(sr),
          Cr = new Array(sr),
          br = new Array(sr);
        for (tr = 0; tr < sr; ++tr) pr = dr(Lr[tr]), Kr[tr] = pr.r || 0, Cr[tr] = pr.g || 0, br[tr] = pr.b || 0;
        return Kr = rr(Kr), Cr = rr(Cr), br = rr(br), pr.opacity = 1,
          function(rr) {
            return pr.r = Kr(rr), pr.g = Cr(rr), pr.b = br(rr), pr + ""
          }
      }
    }
    kL((function(rr) {
      var Lr = rr.length - 1;
      return function(tr) {
        var pr = tr <= 0 ? tr = 0 : tr >= 1 ? (tr = 1, Lr - 1) : Math.floor(tr * Lr),
          sr = rr[pr],
          Kr = rr[pr + 1],
          Cr = pr > 0 ? rr[pr - 1] : 2 * sr - Kr,
          br = pr < Lr - 1 ? rr[pr + 2] : 2 * Kr - sr;
        return tL((tr - pr / Lr) * Lr, Cr, sr, Kr, br)
      }
    })), kL((function(rr) {
      var Lr = rr.length;
      return function(tr) {
        var pr = Math.floor(((tr %= 1) < 0 ? ++tr : tr) * Lr),
          sr = rr[(pr + Lr - 1) % Lr],
          Kr = rr[pr % Lr],
          Cr = rr[(pr + 1) % Lr],
          br = rr[(pr + 2) % Lr];
        return tL((tr - pr / Lr) * Lr, sr, Kr, Cr, br)
      }
    }));

    function SL(rr, Lr) {
      var tr, pr = Lr ? Lr.length : 0,
        sr = rr ? Math.min(pr, rr.length) : 0,
        Kr = new Array(sr),
        Cr = new Array(pr);
      for (tr = 0; tr < sr; ++tr) Kr[tr] = ZL(rr[tr], Lr[tr]);
      for (; tr < pr; ++tr) Cr[tr] = Lr[tr];
      return function(rr) {
        for (tr = 0; tr < sr; ++tr) Cr[tr] = Kr[tr](rr);
        return Cr
      }
    }

    function RL(rr, Lr) {
      var tr = new Date;
      return rr = +rr, Lr = +Lr,
        function(pr) {
          return tr.setTime(rr * (1 - pr) + Lr * pr), tr
        }
    }

    function NL(rr, Lr) {
      return rr = +rr, Lr = +Lr,
        function(tr) {
          return rr * (1 - tr) + Lr * tr
        }
    }

    function yL(rr, Lr) {
      var tr, pr = {},
        sr = {};
      for (tr in null !== rr && "object" === typeof rr || (rr = {}), null !== Lr && "object" === typeof Lr || (Lr = {}), Lr) tr in rr ? pr[tr] = ZL(rr[tr], Lr[tr]) : sr[tr] = Lr[tr];
      return function(rr) {
        for (tr in pr) sr[tr] = pr[tr](rr);
        return sr
      }
    }
    var qL = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,
      BL = new RegExp(qL.source, "g");

    function aL(rr, Lr) {
      var tr, pr, sr, Kr = qL.lastIndex = BL.lastIndex = 0,
        Cr = -1,
        br = [],
        kr = [];
      for (rr += "", Lr += "";
        (tr = qL.exec(rr)) && (pr = BL.exec(Lr));)(sr = pr.index) > Kr && (sr = Lr.slice(Kr, sr), br[Cr] ? br[Cr] += sr : br[++Cr] = sr), (tr = tr[0]) === (pr = pr[0]) ? br[Cr] ? br[Cr] += pr : br[++Cr] = pr : (br[++Cr] = null, kr.push({
        i: Cr,
        x: NL(tr, pr)
      })), Kr = BL.lastIndex;
      return Kr < Lr.length && (sr = Lr.slice(Kr), br[Cr] ? br[Cr] += sr : br[++Cr] = sr), br.length < 2 ? kr[0] ? function(rr) {
        return function(Lr) {
          return rr(Lr) + ""
        }
      }(kr[0].x) : function(rr) {
        return function() {
          return rr
        }
      }(Lr) : (Lr = kr.length, function(rr) {
        for (var tr, pr = 0; pr < Lr; ++pr) br[(tr = kr[pr]).i] = tr.x(rr);
        return br.join("")
      })
    }

    function eL(rr, Lr) {
      Lr || (Lr = []);
      var tr, pr = rr ? Math.min(Lr.length, rr.length) : 0,
        sr = Lr.slice();
      return function(Kr) {
        for (tr = 0; tr < pr; ++tr) sr[tr] = rr[tr] * (1 - Kr) + Lr[tr] * Kr;
        return sr
      }
    }

    function ZL(rr, Lr) {
      var tr, pr, sr = typeof Lr;
      return null == Lr || "boolean" === sr ? pL(Lr) : ("number" === sr ? NL : "string" === sr ? (tr = or(Lr)) ? (Lr = tr, bL) : aL : Lr instanceof or ? bL : Lr instanceof Date ? RL : (pr = Lr, !ArrayBuffer.isView(pr) || pr instanceof DataView ? Array.isArray(Lr) ? SL : "function" !== typeof Lr.valueOf && "function" !== typeof Lr.toString || isNaN(Lr) ? yL : NL : eL))(rr, Lr)
    }

    function vL(rr, Lr) {
      return rr = +rr, Lr = +Lr,
        function(tr) {
          return Math.round(rr * (1 - tr) + Lr * tr)
        }
    }

    function wL(rr) {
      return +rr
    }
    var xL = [0, 1];

    function jL(rr) {
      return rr
    }

    function gL(rr, Lr) {
      return (Lr -= rr = +rr) ? function(tr) {
        return (tr - rr) / Lr
      } : (tr = isNaN(Lr) ? NaN : .5, function() {
        return tr
      });
      var tr
    }

    function cL(rr, Lr, tr) {
      var pr = rr[0],
        sr = rr[1],
        Kr = Lr[0],
        Cr = Lr[1];
      return sr < pr ? (pr = gL(sr, pr), Kr = tr(Cr, Kr)) : (pr = gL(pr, sr), Kr = tr(Kr, Cr)),
        function(rr) {
          return Kr(pr(rr))
        }
    }

    function lL(rr, Lr, tr) {
      var pr = Math.min(rr.length, Lr.length) - 1,
        sr = new Array(pr),
        Kr = new Array(pr),
        Cr = -1;
      for (rr[pr] < rr[0] && (rr = rr.slice().reverse(), Lr = Lr.slice().reverse()); ++Cr < pr;) sr[Cr] = gL(rr[Cr], rr[Cr + 1]), Kr[Cr] = tr(Lr[Cr], Lr[Cr + 1]);
      return function(Lr) {
        var tr = wr(rr, Lr, 1, pr) - 1;
        return Kr[tr](sr[tr](Lr))
      }
    }

    function fL(rr, Lr) {
      return Lr.domain(rr.domain()).range(rr.range()).interpolate(rr.interpolate()).clamp(rr.clamp()).unknown(rr.unknown())
    }

    function uL() {
      var rr, Lr, tr, pr, sr, Kr, Cr = xL,
        br = xL,
        kr = ZL,
        Sr = jL;

      function Rr() {
        var rr = Math.min(Cr.length, br.length);
        return Sr !== jL && (Sr = function(rr, Lr) {
          var tr;
          return rr > Lr && (tr = rr, rr = Lr, Lr = tr),
            function(tr) {
              return Math.max(rr, Math.min(Lr, tr))
            }
        }(Cr[0], Cr[rr - 1])), pr = rr > 2 ? lL : cL, sr = Kr = null, Nr
      }

      function Nr(Lr) {
        return null == Lr || isNaN(Lr = +Lr) ? tr : (sr || (sr = pr(Cr.map(rr), br, kr)))(rr(Sr(Lr)))
      }
      return Nr.invert = function(tr) {
          return Sr(Lr((Kr || (Kr = pr(br, Cr.map(rr), NL)))(tr)))
        }, Nr.domain = function(rr) {
          return arguments.length ? (Cr = Array.from(rr, wL), Rr()) : Cr.slice()
        }, Nr.range = function(rr) {
          return arguments.length ? (br = Array.from(rr), Rr()) : br.slice()
        }, Nr.rangeRound = function(rr) {
          return br = Array.from(rr), kr = vL, Rr()
        }, Nr.clamp = function(rr) {
          return arguments.length ? (Sr = !!rr || jL, Rr()) : Sr !== jL
        }, Nr.interpolate = function(rr) {
          return arguments.length ? (kr = rr, Rr()) : kr
        }, Nr.unknown = function(rr) {
          return arguments.length ? (tr = rr, Nr) : tr
        },
        function(tr, pr) {
          return rr = tr, Lr = pr, Rr()
        }
    }

    function HL() {
      return uL()(jL, jL)
    }
    var EL, YL = tr(7433),
      FL = /^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;

    function iL(rr) {
      if (!(Lr = FL.exec(rr))) throw new Error("invalid format: " + rr);
      var Lr;
      return new nL({
        fill: Lr[1],
        align: Lr[2],
        sign: Lr[3],
        symbol: Lr[4],
        zero: Lr[5],
        width: Lr[6],
        comma: Lr[7],
        precision: Lr[8] && Lr[8].slice(1),
        trim: Lr[9],
        type: Lr[10]
      })
    }

    function nL(rr) {
      this.fill = void 0 === rr.fill ? " " : rr.fill + "", this.align = void 0 === rr.align ? ">" : rr.align + "", this.sign = void 0 === rr.sign ? "-" : rr.sign + "", this.symbol = void 0 === rr.symbol ? "" : rr.symbol + "", this.zero = !!rr.zero, this.width = void 0 === rr.width ? void 0 : +rr.width, this.comma = !!rr.comma, this.precision = void 0 === rr.precision ? void 0 : +rr.precision, this.trim = !!rr.trim, this.type = void 0 === rr.type ? "" : rr.type + ""
    }

    function DL(rr, Lr) {
      if (!isFinite(rr) || 0 === rr) return null;
      var tr = (rr = Lr ? rr.toExponential(Lr - 1) : rr.toExponential()).indexOf("e"),
        pr = rr.slice(0, tr);
      return [pr.length > 1 ? pr[0] + pr.slice(2) : pr, +rr.slice(tr + 1)]
    }

    function TL(rr) {
      return (rr = DL(Math.abs(rr))) ? rr[1] : NaN
    }

    function JL(rr, Lr) {
      var tr = DL(rr, Lr);
      if (!tr) return rr + "";
      var pr = tr[0],
        sr = tr[1];
      return sr < 0 ? "0." + new Array(-sr).join("0") + pr : pr.length > sr + 1 ? pr.slice(0, sr + 1) + "." + pr.slice(sr + 1) : pr + new Array(sr - pr.length + 2).join("0")
    }
    iL.prototype = nL.prototype, nL.prototype.toString = function() {
      return this.fill + this.align + this.sign + this.symbol + (this.zero ? "0" : "") + (void 0 === this.width ? "" : Math.max(1, 0 | this.width)) + (this.comma ? "," : "") + (void 0 === this.precision ? "" : "." + Math.max(0, 0 | this.precision)) + (this.trim ? "~" : "") + this.type
    };
    const WL = {
      "%": (rr, Lr) => (100 * rr).toFixed(Lr),
      b: rr => Math.round(rr).toString(2),
      c: rr => rr + "",
      d: function(rr) {
        return Math.abs(rr = Math.round(rr)) >= 1e21 ? rr.toLocaleString("en").replace(/,/g, "") : rr.toString(10)
      },
      e: (rr, Lr) => rr.toExponential(Lr),
      f: (rr, Lr) => rr.toFixed(Lr),
      g: (rr, Lr) => rr.toPrecision(Lr),
      o: rr => Math.round(rr).toString(8),
      p: (rr, Lr) => JL(100 * rr, Lr),
      r: JL,
      s: function(rr, Lr) {
        var tr = DL(rr, Lr);
        if (!tr) return EL = void 0, rr.toPrecision(Lr);
        var pr = tr[0],
          sr = tr[1],
          Kr = sr - (EL = 3 * Math.max(-8, Math.min(8, Math.floor(sr / 3)))) + 1,
          Cr = pr.length;
        return Kr === Cr ? pr : Kr > Cr ? pr + new Array(Kr - Cr + 1).join("0") : Kr > 0 ? pr.slice(0, Kr) + "." + pr.slice(Kr) : "0." + new Array(1 - Kr).join("0") + DL(rr, Math.max(0, Lr + Kr - 1))[0]
      },
      X: rr => Math.round(rr).toString(16).toUpperCase(),
      x: rr => Math.round(rr).toString(16)
    };

    function PL(rr) {
      return rr
    }
    var oL, OL, AL, dL = Array.prototype.map,
      IL = ["y", "z", "a", "f", "p", "n", "\xb5", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"];

    function XL(rr) {
      var Lr, tr, pr = void 0 === rr.grouping || void 0 === rr.thousands ? PL : (Lr = dL.call(rr.grouping, Number), tr = rr.thousands + "", function(rr, pr) {
          for (var sr = rr.length, Kr = [], Cr = 0, br = Lr[0], kr = 0; sr > 0 && br > 0 && (kr + br + 1 > pr && (br = Math.max(1, pr - kr)), Kr.push(rr.substring(sr -= br, sr + br)), !((kr += br + 1) > pr));) br = Lr[Cr = (Cr + 1) % Lr.length];
          return Kr.reverse().join(tr)
        }),
        sr = void 0 === rr.currency ? "" : rr.currency[0] + "",
        Kr = void 0 === rr.currency ? "" : rr.currency[1] + "",
        Cr = void 0 === rr.decimal ? "." : rr.decimal + "",
        br = void 0 === rr.numerals ? PL : function(rr) {
          return function(Lr) {
            return Lr.replace(/[0-9]/g, (function(Lr) {
              return rr[+Lr]
            }))
          }
        }(dL.call(rr.numerals, String)),
        kr = void 0 === rr.percent ? "%" : rr.percent + "",
        Sr = void 0 === rr.minus ? "\u2212" : rr.minus + "",
        Rr = void 0 === rr.nan ? "NaN" : rr.nan + "";

      function Nr(rr, Lr) {
        var tr = (rr = iL(rr)).fill,
          Nr = rr.align,
          yr = rr.sign,
          qr = rr.symbol,
          Br = rr.zero,
          ar = rr.width,
          er = rr.comma,
          Zr = rr.precision,
          vr = rr.trim,
          wr = rr.type;
        "n" === wr ? (er = !0, wr = "g") : WL[wr] || (void 0 === Zr && (Zr = 12), vr = !0, wr = "g"), (Br || "0" === tr && "=" === Nr) && (Br = !0, tr = "0", Nr = "=");
        var xr = (Lr && void 0 !== Lr.prefix ? Lr.prefix : "") + ("$" === qr ? sr : "#" === qr && /[boxX]/.test(wr) ? "0" + wr.toLowerCase() : ""),
          jr = ("$" === qr ? Kr : /[%p]/.test(wr) ? kr : "") + (Lr && void 0 !== Lr.suffix ? Lr.suffix : ""),
          gr = WL[wr],
          cr = /[defgprs%]/.test(wr);

        function lr(rr) {
          var Lr, sr, Kr, kr = xr,
            qr = jr;
          if ("c" === wr) qr = gr(rr) + qr, rr = "";
          else {
            var lr = (rr = +rr) < 0 || 1 / rr < 0;
            if (rr = isNaN(rr) ? Rr : gr(Math.abs(rr), Zr), vr && (rr = function(rr) {
                rr: for (var Lr, tr = rr.length, pr = 1, sr = -1; pr < tr; ++pr) switch (rr[pr]) {
                  case ".":
                    sr = Lr = pr;
                    break;
                  case "0":
                    0 === sr && (sr = pr), Lr = pr;
                    break;
                  default:
                    if (!+rr[pr]) break rr;
                    sr > 0 && (sr = 0)
                }
                return sr > 0 ? rr.slice(0, sr) + rr.slice(Lr + 1) : rr
              }(rr)), lr && 0 === +rr && "+" !== yr && (lr = !1), kr = (lr ? "(" === yr ? yr : Sr : "-" === yr || "(" === yr ? "" : yr) + kr, qr = ("s" !== wr || isNaN(rr) || void 0 === EL ? "" : IL[8 + EL / 3]) + qr + (lr && "(" === yr ? ")" : ""), cr)
              for (Lr = -1, sr = rr.length; ++Lr < sr;)
                if (48 > (Kr = rr.charCodeAt(Lr)) || Kr > 57) {
                  qr = (46 === Kr ? Cr + rr.slice(Lr + 1) : rr.slice(Lr)) + qr, rr = rr.slice(0, Lr);
                  break
                }
          }
          er && !Br && (rr = pr(rr, 1 / 0));
          var fr = kr.length + rr.length + qr.length,
            ur = fr < ar ? new Array(ar - fr + 1).join(tr) : "";
          switch (er && Br && (rr = pr(ur + rr, ur.length ? ar - qr.length : 1 / 0), ur = ""), Nr) {
            case "<":
              rr = kr + rr + qr + ur;
              break;
            case "=":
              rr = kr + ur + rr + qr;
              break;
            case "^":
              rr = ur.slice(0, fr = ur.length >> 1) + kr + rr + qr + ur.slice(fr);
              break;
            default:
              rr = ur + kr + rr + qr
          }
          return br(rr)
        }
        return Zr = void 0 === Zr ? 6 : /[gprs]/.test(wr) ? Math.max(1, Math.min(21, Zr)) : Math.max(0, Math.min(20, Zr)), lr.toString = function() {
          return rr + ""
        }, lr
      }
      return {
        format: Nr,
        formatPrefix: function(rr, Lr) {
          var tr = 3 * Math.max(-8, Math.min(8, Math.floor(TL(Lr) / 3))),
            pr = Math.pow(10, -tr),
            sr = Nr(((rr = iL(rr)).type = "f", rr), {
              suffix: IL[8 + tr / 3]
            });
          return function(rr) {
            return sr(pr * rr)
          }
        }
      }
    }

    function ML(rr, Lr, tr, pr) {
      var sr, Kr = Nr(rr, Lr, tr);
      switch ((pr = iL(null == pr ? ",f" : pr)).type) {
        case "s":
          var Cr = Math.max(Math.abs(rr), Math.abs(Lr));
          return null != pr.precision || isNaN(sr = function(rr, Lr) {
            return Math.max(0, 3 * Math.max(-8, Math.min(8, Math.floor(TL(Lr) / 3))) - TL(Math.abs(rr)))
          }(Kr, Cr)) || (pr.precision = sr), AL(pr, Cr);
        case "":
        case "e":
        case "g":
        case "p":
        case "r":
          null != pr.precision || isNaN(sr = function(rr, Lr) {
            return rr = Math.abs(rr), Lr = Math.abs(Lr) - rr, Math.max(0, TL(Lr) - TL(rr)) + 1
          }(Kr, Math.max(Math.abs(rr), Math.abs(Lr)))) || (pr.precision = sr - ("e" === pr.type));
          break;
        case "f":
        case "%":
          null != pr.precision || isNaN(sr = function(rr) {
            return Math.max(0, -TL(Math.abs(rr)))
          }(Kr)) || (pr.precision = sr - 2 * ("%" === pr.type))
      }
      return OL(pr)
    }

    function hL(rr) {
      var Lr = rr.domain;
      return rr.ticks = function(rr) {
        var tr = Lr();
        return Sr(tr[0], tr[tr.length - 1], null == rr ? 10 : rr)
      }, rr.tickFormat = function(rr, tr) {
        var pr = Lr();
        return ML(pr[0], pr[pr.length - 1], null == rr ? 10 : rr, tr)
      }, rr.nice = function(tr) {
        null == tr && (tr = 10);
        var pr, sr, Kr = Lr(),
          Cr = 0,
          br = Kr.length - 1,
          kr = Kr[Cr],
          Sr = Kr[br],
          Nr = 10;
        for (Sr < kr && (sr = kr, kr = Sr, Sr = sr, sr = Cr, Cr = br, br = sr); Nr-- > 0;) {
          if ((sr = Rr(kr, Sr, tr)) === pr) return Kr[Cr] = kr, Kr[br] = Sr, Lr(Kr);
          if (sr > 0) kr = Math.floor(kr / sr) * sr, Sr = Math.ceil(Sr / sr) * sr;
          else {
            if (!(sr < 0)) break;
            kr = Math.ceil(kr * sr) / sr, Sr = Math.floor(Sr * sr) / sr
          }
          pr = sr
        }
        return rr
      }, rr
    }

    function mL() {
      var rr = HL();
      return rr.copy = function() {
        return fL(rr, mL())
      }, YL.c.apply(rr, arguments), hL(rr)
    }

    function GL(rr) {
      var Lr;

      function tr(rr) {
        return null == rr || isNaN(rr = +rr) ? Lr : rr
      }
      return tr.invert = tr, tr.domain = tr.range = function(Lr) {
        return arguments.length ? (rr = Array.from(Lr, wL), tr) : rr.slice()
      }, tr.unknown = function(rr) {
        return arguments.length ? (Lr = rr, tr) : Lr
      }, tr.copy = function() {
        return GL(rr).unknown(Lr)
      }, rr = arguments.length ? Array.from(rr, wL) : [0, 1], hL(tr)
    }

    function QL(rr, Lr) {
      var tr, pr = 0,
        sr = (rr = rr.slice()).length - 1,
        Kr = rr[pr],
        Cr = rr[sr];
      return Cr < Kr && (tr = pr, pr = sr, sr = tr, tr = Kr, Kr = Cr, Cr = tr), rr[pr] = Lr.floor(Kr), rr[sr] = Lr.ceil(Cr), rr
    }

    function VL(rr) {
      return Math.log(rr)
    }

    function zL(rr) {
      return Math.exp(rr)
    }

    function UL(rr) {
      return -Math.log(-rr)
    }

    function rt(rr) {
      return -Math.exp(-rr)
    }

    function Lt(rr) {
      return isFinite(rr) ? +("1e" + rr) : rr < 0 ? 0 : rr
    }

    function tt(rr) {
      return (Lr, tr) => -rr(-Lr, tr)
    }

    function pt(rr) {
      const Lr = rr(VL, zL),
        tr = Lr.domain;
      let pr, sr, Kr = 10;

      function Cr() {
        return pr = function(rr) {
          return rr === Math.E ? Math.log : 10 === rr && Math.log10 || 2 === rr && Math.log2 || (rr = Math.log(rr), Lr => Math.log(Lr) / rr)
        }(Kr), sr = function(rr) {
          return 10 === rr ? Lt : rr === Math.E ? Math.exp : Lr => Math.pow(rr, Lr)
        }(Kr), tr()[0] < 0 ? (pr = tt(pr), sr = tt(sr), rr(UL, rt)) : rr(VL, zL), Lr
      }
      return Lr.base = function(rr) {
        return arguments.length ? (Kr = +rr, Cr()) : Kr
      }, Lr.domain = function(rr) {
        return arguments.length ? (tr(rr), Cr()) : tr()
      }, Lr.ticks = rr => {
        const Lr = tr();
        let Cr = Lr[0],
          br = Lr[Lr.length - 1];
        const kr = br < Cr;
        kr && ([Cr, br] = [br, Cr]);
        let Rr, Nr, yr = pr(Cr),
          qr = pr(br);
        const Br = null == rr ? 10 : +rr;
        let ar = [];
        if (!(Kr % 1) && qr - yr < Br) {
          if (yr = Math.floor(yr), qr = Math.ceil(qr), Cr > 0) {
            for (; yr <= qr; ++yr)
              for (Rr = 1; Rr < Kr; ++Rr)
                if (Nr = yr < 0 ? Rr / sr(-yr) : Rr * sr(yr), !(Nr < Cr)) {
                  if (Nr > br) break;
                  ar.push(Nr)
                }
          } else
            for (; yr <= qr; ++yr)
              for (Rr = Kr - 1; Rr >= 1; --Rr)
                if (Nr = yr > 0 ? Rr / sr(-yr) : Rr * sr(yr), !(Nr < Cr)) {
                  if (Nr > br) break;
                  ar.push(Nr)
                } 2 * ar.length < Br && (ar = Sr(Cr, br, Br))
        } else ar = Sr(yr, qr, Math.min(qr - yr, Br)).map(sr);
        return kr ? ar.reverse() : ar
      }, Lr.tickFormat = (rr, tr) => {
        if (null == rr && (rr = 10), null == tr && (tr = 10 === Kr ? "s" : ","), "function" !== typeof tr && (Kr % 1 || null != (tr = iL(tr)).precision || (tr.trim = !0), tr = OL(tr)), rr === 1 / 0) return tr;
        const Cr = Math.max(1, Kr * rr / Lr.ticks().length);
        return rr => {
          let Lr = rr / sr(Math.round(pr(rr)));
          return Lr * Kr < Kr - .5 && (Lr *= Kr), Lr <= Cr ? tr(rr) : ""
        }
      }, Lr.nice = () => tr(QL(tr(), {
        floor: rr => sr(Math.floor(pr(rr))),
        ceil: rr => sr(Math.ceil(pr(rr)))
      })), Lr
    }

    function st() {
      const rr = pt(uL()).domain([1, 10]);
      return rr.copy = () => fL(rr, st()).base(rr.base()), YL.c.apply(rr, arguments), rr
    }

    function Kt(rr) {
      return function(Lr) {
        return Math.sign(Lr) * Math.log1p(Math.abs(Lr / rr))
      }
    }

    function Ct(rr) {
      return function(Lr) {
        return Math.sign(Lr) * Math.expm1(Math.abs(Lr)) * rr
      }
    }

    function bt(rr) {
      var Lr = 1,
        tr = rr(Kt(Lr), Ct(Lr));
      return tr.constant = function(tr) {
        return arguments.length ? rr(Kt(Lr = +tr), Ct(Lr)) : Lr
      }, hL(tr)
    }

    function kt() {
      var rr = bt(uL());
      return rr.copy = function() {
        return fL(rr, kt()).constant(rr.constant())
      }, YL.c.apply(rr, arguments)
    }
    oL = XL({
      thousands: ",",
      grouping: [3],
      currency: ["$", ""]
    }), OL = oL.format, AL = oL.formatPrefix;
    var St = tr(7435);

    function Rt(rr) {
      return function(Lr) {
        return Lr < 0 ? -Math.pow(-Lr, rr) : Math.pow(Lr, rr)
      }
    }

    function Nt(rr) {
      return rr < 0 ? -Math.sqrt(-rr) : Math.sqrt(rr)
    }

    function yt(rr) {
      return rr < 0 ? -rr * rr : rr * rr
    }

    function qt(rr) {
      var Lr = rr(jL, jL),
        tr = 1;
      return Lr.exponent = function(Lr) {
        return arguments.length ? 1 === (tr = +Lr) ? rr(jL, jL) : .5 === tr ? rr(Nt, yt) : rr(Rt(tr), Rt(1 / tr)) : tr
      }, hL(Lr)
    }

    function Bt() {
      var rr = qt(uL());
      return rr.copy = function() {
        return fL(rr, Bt()).exponent(rr.exponent())
      }, YL.c.apply(rr, arguments), rr
    }

    function et() {
      return Bt.apply(null, arguments).exponent(.5)
    }

    function Zt(rr) {
      return Math.sign(rr) * rr * rr
    }

    function vt() {
      var rr, Lr = HL(),
        tr = [0, 1],
        pr = !1;

      function sr(tr) {
        var sr = function(rr) {
          return Math.sign(rr) * Math.sqrt(Math.abs(rr))
        }(Lr(tr));
        return isNaN(sr) ? rr : pr ? Math.round(sr) : sr
      }
      return sr.invert = function(rr) {
        return Lr.invert(Zt(rr))
      }, sr.domain = function(rr) {
        return arguments.length ? (Lr.domain(rr), sr) : Lr.domain()
      }, sr.range = function(rr) {
        return arguments.length ? (Lr.range((tr = Array.from(rr, wL)).map(Zt)), sr) : tr.slice()
      }, sr.rangeRound = function(rr) {
        return sr.range(rr).round(!0)
      }, sr.round = function(rr) {
        return arguments.length ? (pr = !!rr, sr) : pr
      }, sr.clamp = function(rr) {
        return arguments.length ? (Lr.clamp(rr), sr) : Lr.clamp()
      }, sr.unknown = function(Lr) {
        return arguments.length ? (rr = Lr, sr) : rr
      }, sr.copy = function() {
        return vt(Lr.domain(), tr).round(pr).clamp(Lr.clamp()).unknown(rr)
      }, YL.c.apply(sr, arguments), hL(sr)
    }

    function wt(rr, Lr) {
      let tr;
      if (void 0 === Lr)
        for (const pr of rr) null != pr && (tr < pr || void 0 === tr && pr >= pr) && (tr = pr);
      else {
        let pr = -1;
        for (let sr of rr) null != (sr = Lr(sr, ++pr, rr)) && (tr < sr || void 0 === tr && sr >= sr) && (tr = sr)
      }
      return tr
    }

    function xt(rr, Lr) {
      let tr;
      if (void 0 === Lr)
        for (const pr of rr) null != pr && (tr > pr || void 0 === tr && pr >= pr) && (tr = pr);
      else {
        let pr = -1;
        for (let sr of rr) null != (sr = Lr(sr, ++pr, rr)) && (tr > sr || void 0 === tr && sr >= sr) && (tr = sr)
      }
      return tr
    }

    function jt() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : yr;
      if (rr === yr) return gt;
      if ("function" !== typeof rr) throw new TypeError("compare is not a function");
      return (Lr, tr) => {
        const pr = rr(Lr, tr);
        return pr || 0 === pr ? pr : (0 === rr(tr, tr)) - (0 === rr(Lr, Lr))
      }
    }

    function gt(rr, Lr) {
      return (null == rr || !(rr >= rr)) - (null == Lr || !(Lr >= Lr)) || (rr < Lr ? -1 : rr > Lr ? 1 : 0)
    }

    function ct(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1 / 0,
        sr = arguments.length > 4 ? arguments[4] : void 0;
      if (Lr = Math.floor(Lr), tr = Math.floor(Math.max(0, tr)), pr = Math.floor(Math.min(rr.length - 1, pr)), !(tr <= Lr && Lr <= pr)) return rr;
      for (sr = void 0 === sr ? gt : jt(sr); pr > tr;) {
        if (pr - tr > 600) {
          const Kr = pr - tr + 1,
            Cr = Lr - tr + 1,
            br = Math.log(Kr),
            kr = .5 * Math.exp(2 * br / 3),
            Sr = .5 * Math.sqrt(br * kr * (Kr - kr) / Kr) * (Cr - Kr / 2 < 0 ? -1 : 1);
          ct(rr, Lr, Math.max(tr, Math.floor(Lr - Cr * kr / Kr + Sr)), Math.min(pr, Math.floor(Lr + (Kr - Cr) * kr / Kr + Sr)), sr)
        }
        const Kr = rr[Lr];
        let Cr = tr,
          br = pr;
        for (lt(rr, tr, Lr), sr(rr[pr], Kr) > 0 && lt(rr, tr, pr); Cr < br;) {
          for (lt(rr, Cr, br), ++Cr, --br; sr(rr[Cr], Kr) < 0;) ++Cr;
          for (; sr(rr[br], Kr) > 0;) --br
        }
        0 === sr(rr[tr], Kr) ? lt(rr, tr, br) : (++br, lt(rr, br, pr)), br <= Lr && (tr = br + 1), Lr <= br && (pr = br - 1)
      }
      return rr
    }

    function lt(rr, Lr, tr) {
      const pr = rr[Lr];
      rr[Lr] = rr[tr], rr[tr] = pr
    }

    function ft(rr, Lr, tr) {
      if (rr = Float64Array.from(function*(rr, Lr) {
          if (void 0 === Lr)
            for (let tr of rr) null != tr && (tr = +tr) >= tr && (yield tr);
          else {
            let tr = -1;
            for (let pr of rr) null != (pr = Lr(pr, ++tr, rr)) && (pr = +pr) >= pr && (yield pr)
          }
        }(rr, tr)), (pr = rr.length) && !isNaN(Lr = +Lr)) {
        if (Lr <= 0 || pr < 2) return xt(rr);
        if (Lr >= 1) return wt(rr);
        var pr, sr = (pr - 1) * Lr,
          Kr = Math.floor(sr),
          Cr = wt(ct(rr, Kr).subarray(0, Kr + 1));
        return Cr + (xt(rr.subarray(Kr + 1)) - Cr) * (sr - Kr)
      }
    }

    function ut(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : er;
      if ((pr = rr.length) && !isNaN(Lr = +Lr)) {
        if (Lr <= 0 || pr < 2) return +tr(rr[0], 0, rr);
        if (Lr >= 1) return +tr(rr[pr - 1], pr - 1, rr);
        var pr, sr = (pr - 1) * Lr,
          Kr = Math.floor(sr),
          Cr = +tr(rr[Kr], Kr, rr);
        return Cr + (+tr(rr[Kr + 1], Kr + 1, rr) - Cr) * (sr - Kr)
      }
    }

    function Ht() {
      var rr, Lr = [],
        tr = [],
        pr = [];

      function sr() {
        var rr = 0,
          sr = Math.max(1, tr.length);
        for (pr = new Array(sr - 1); ++rr < sr;) pr[rr - 1] = ut(Lr, rr / sr);
        return Kr
      }

      function Kr(Lr) {
        return null == Lr || isNaN(Lr = +Lr) ? rr : tr[wr(pr, Lr)]
      }
      return Kr.invertExtent = function(rr) {
        var sr = tr.indexOf(rr);
        return sr < 0 ? [NaN, NaN] : [sr > 0 ? pr[sr - 1] : Lr[0], sr < pr.length ? pr[sr] : Lr[Lr.length - 1]]
      }, Kr.domain = function(rr) {
        if (!arguments.length) return Lr.slice();
        Lr = [];
        for (let tr of rr) null == tr || isNaN(tr = +tr) || Lr.push(tr);
        return Lr.sort(yr), sr()
      }, Kr.range = function(rr) {
        return arguments.length ? (tr = Array.from(rr), sr()) : tr.slice()
      }, Kr.unknown = function(Lr) {
        return arguments.length ? (rr = Lr, Kr) : rr
      }, Kr.quantiles = function() {
        return pr.slice()
      }, Kr.copy = function() {
        return Ht().domain(Lr).range(tr).unknown(rr)
      }, YL.c.apply(Kr, arguments)
    }

    function Et() {
      var rr, Lr = 0,
        tr = 1,
        pr = 1,
        sr = [.5],
        Kr = [0, 1];

      function Cr(Lr) {
        return null != Lr && Lr <= Lr ? Kr[wr(sr, Lr, 0, pr)] : rr
      }

      function br() {
        var rr = -1;
        for (sr = new Array(pr); ++rr < pr;) sr[rr] = ((rr + 1) * tr - (rr - pr) * Lr) / (pr + 1);
        return Cr
      }
      return Cr.domain = function(rr) {
        return arguments.length ? ([Lr, tr] = rr, Lr = +Lr, tr = +tr, br()) : [Lr, tr]
      }, Cr.range = function(rr) {
        return arguments.length ? (pr = (Kr = Array.from(rr)).length - 1, br()) : Kr.slice()
      }, Cr.invertExtent = function(rr) {
        var Cr = Kr.indexOf(rr);
        return Cr < 0 ? [NaN, NaN] : Cr < 1 ? [Lr, sr[0]] : Cr >= pr ? [sr[pr - 1], tr] : [sr[Cr - 1], sr[Cr]]
      }, Cr.unknown = function(Lr) {
        return arguments.length ? (rr = Lr, Cr) : Cr
      }, Cr.thresholds = function() {
        return sr.slice()
      }, Cr.copy = function() {
        return Et().domain([Lr, tr]).range(Kr).unknown(rr)
      }, YL.c.apply(hL(Cr), arguments)
    }

    function Yt() {
      var rr, Lr = [.5],
        tr = [0, 1],
        pr = 1;

      function sr(sr) {
        return null != sr && sr <= sr ? tr[wr(Lr, sr, 0, pr)] : rr
      }
      return sr.domain = function(rr) {
        return arguments.length ? (Lr = Array.from(rr), pr = Math.min(Lr.length, tr.length - 1), sr) : Lr.slice()
      }, sr.range = function(rr) {
        return arguments.length ? (tr = Array.from(rr), pr = Math.min(Lr.length, tr.length - 1), sr) : tr.slice()
      }, sr.invertExtent = function(rr) {
        var pr = tr.indexOf(rr);
        return [Lr[pr - 1], Lr[pr]]
      }, sr.unknown = function(Lr) {
        return arguments.length ? (rr = Lr, sr) : rr
      }, sr.copy = function() {
        return Yt().domain(Lr).range(tr).unknown(rr)
      }, YL.c.apply(sr, arguments)
    }
    const Ft = 1e3,
      it = 6e4,
      nt = 36e5,
      Dt = 864e5,
      Tt = 6048e5,
      Jt = 2592e6,
      Wt = 31536e6,
      Pt = new Date,
      ot = new Date;

    function Ot(rr, Lr, tr, pr) {
      function sr(Lr) {
        return rr(Lr = 0 === arguments.length ? new Date : new Date(+Lr)), Lr
      }
      return sr.floor = Lr => (rr(Lr = new Date(+Lr)), Lr), sr.ceil = tr => (rr(tr = new Date(tr - 1)), Lr(tr, 1), rr(tr), tr), sr.round = rr => {
        const Lr = sr(rr),
          tr = sr.ceil(rr);
        return rr - Lr < tr - rr ? Lr : tr
      }, sr.offset = (rr, tr) => (Lr(rr = new Date(+rr), null == tr ? 1 : Math.floor(tr)), rr), sr.range = (tr, pr, Kr) => {
        const Cr = [];
        if (tr = sr.ceil(tr), Kr = null == Kr ? 1 : Math.floor(Kr), !(tr < pr) || !(Kr > 0)) return Cr;
        let br;
        do {
          Cr.push(br = new Date(+tr)), Lr(tr, Kr), rr(tr)
        } while (br < tr && tr < pr);
        return Cr
      }, sr.filter = tr => Ot((Lr => {
        if (Lr >= Lr)
          for (; rr(Lr), !tr(Lr);) Lr.setTime(Lr - 1)
      }), ((rr, pr) => {
        if (rr >= rr)
          if (pr < 0)
            for (; ++pr <= 0;)
              for (; Lr(rr, -1), !tr(rr););
          else
            for (; --pr >= 0;)
              for (; Lr(rr, 1), !tr(rr););
      })), tr && (sr.count = (Lr, pr) => (Pt.setTime(+Lr), ot.setTime(+pr), rr(Pt), rr(ot), Math.floor(tr(Pt, ot))), sr.every = rr => (rr = Math.floor(rr), isFinite(rr) && rr > 0 ? rr > 1 ? sr.filter(pr ? Lr => pr(Lr) % rr === 0 : Lr => sr.count(0, Lr) % rr === 0) : sr : null)), sr
    }
    const At = Ot((() => {}), ((rr, Lr) => {
      rr.setTime(+rr + Lr)
    }), ((rr, Lr) => Lr - rr));
    At.every = rr => (rr = Math.floor(rr), isFinite(rr) && rr > 0 ? rr > 1 ? Ot((Lr => {
      Lr.setTime(Math.floor(Lr / rr) * rr)
    }), ((Lr, tr) => {
      Lr.setTime(+Lr + tr * rr)
    }), ((Lr, tr) => (tr - Lr) / rr)) : At : null);
    At.range;
    const dt = Ot((rr => {
        rr.setTime(rr - rr.getMilliseconds())
      }), ((rr, Lr) => {
        rr.setTime(+rr + Lr * Ft)
      }), ((rr, Lr) => (Lr - rr) / Ft), (rr => rr.getUTCSeconds())),
      It = (dt.range, Ot((rr => {
        rr.setTime(rr - rr.getMilliseconds() - rr.getSeconds() * Ft)
      }), ((rr, Lr) => {
        rr.setTime(+rr + Lr * it)
      }), ((rr, Lr) => (Lr - rr) / it), (rr => rr.getMinutes()))),
      Xt = (It.range, Ot((rr => {
        rr.setUTCSeconds(0, 0)
      }), ((rr, Lr) => {
        rr.setTime(+rr + Lr * it)
      }), ((rr, Lr) => (Lr - rr) / it), (rr => rr.getUTCMinutes()))),
      Mt = (Xt.range, Ot((rr => {
        rr.setTime(rr - rr.getMilliseconds() - rr.getSeconds() * Ft - rr.getMinutes() * it)
      }), ((rr, Lr) => {
        rr.setTime(+rr + Lr * nt)
      }), ((rr, Lr) => (Lr - rr) / nt), (rr => rr.getHours()))),
      ht = (Mt.range, Ot((rr => {
        rr.setUTCMinutes(0, 0, 0)
      }), ((rr, Lr) => {
        rr.setTime(+rr + Lr * nt)
      }), ((rr, Lr) => (Lr - rr) / nt), (rr => rr.getUTCHours()))),
      mt = (ht.range, Ot((rr => rr.setHours(0, 0, 0, 0)), ((rr, Lr) => rr.setDate(rr.getDate() + Lr)), ((rr, Lr) => (Lr - rr - (Lr.getTimezoneOffset() - rr.getTimezoneOffset()) * it) / Dt), (rr => rr.getDate() - 1))),
      Gt = (mt.range, Ot((rr => {
        rr.setUTCHours(0, 0, 0, 0)
      }), ((rr, Lr) => {
        rr.setUTCDate(rr.getUTCDate() + Lr)
      }), ((rr, Lr) => (Lr - rr) / Dt), (rr => rr.getUTCDate() - 1))),
      Qt = (Gt.range, Ot((rr => {
        rr.setUTCHours(0, 0, 0, 0)
      }), ((rr, Lr) => {
        rr.setUTCDate(rr.getUTCDate() + Lr)
      }), ((rr, Lr) => (Lr - rr) / Dt), (rr => Math.floor(rr / Dt))));
    Qt.range;

    function Vt(rr) {
      return Ot((Lr => {
        Lr.setDate(Lr.getDate() - (Lr.getDay() + 7 - rr) % 7), Lr.setHours(0, 0, 0, 0)
      }), ((rr, Lr) => {
        rr.setDate(rr.getDate() + 7 * Lr)
      }), ((rr, Lr) => (Lr - rr - (Lr.getTimezoneOffset() - rr.getTimezoneOffset()) * it) / Tt))
    }
    const zt = Vt(0),
      Ut = Vt(1),
      rp = Vt(2),
      Lp = Vt(3),
      tp = Vt(4),
      pp = Vt(5),
      sp = Vt(6);
    zt.range, Ut.range, rp.range, Lp.range, tp.range, pp.range, sp.range;

    function Kp(rr) {
      return Ot((Lr => {
        Lr.setUTCDate(Lr.getUTCDate() - (Lr.getUTCDay() + 7 - rr) % 7), Lr.setUTCHours(0, 0, 0, 0)
      }), ((rr, Lr) => {
        rr.setUTCDate(rr.getUTCDate() + 7 * Lr)
      }), ((rr, Lr) => (Lr - rr) / Tt))
    }
    const Cp = Kp(0),
      bp = Kp(1),
      kp = Kp(2),
      Sp = Kp(3),
      Rp = Kp(4),
      Np = Kp(5),
      yp = Kp(6),
      qp = (Cp.range, bp.range, kp.range, Sp.range, Rp.range, Np.range, yp.range, Ot((rr => {
        rr.setDate(1), rr.setHours(0, 0, 0, 0)
      }), ((rr, Lr) => {
        rr.setMonth(rr.getMonth() + Lr)
      }), ((rr, Lr) => Lr.getMonth() - rr.getMonth() + 12 * (Lr.getFullYear() - rr.getFullYear())), (rr => rr.getMonth()))),
      Bp = (qp.range, Ot((rr => {
        rr.setUTCDate(1), rr.setUTCHours(0, 0, 0, 0)
      }), ((rr, Lr) => {
        rr.setUTCMonth(rr.getUTCMonth() + Lr)
      }), ((rr, Lr) => Lr.getUTCMonth() - rr.getUTCMonth() + 12 * (Lr.getUTCFullYear() - rr.getUTCFullYear())), (rr => rr.getUTCMonth()))),
      ap = (Bp.range, Ot((rr => {
        rr.setMonth(0, 1), rr.setHours(0, 0, 0, 0)
      }), ((rr, Lr) => {
        rr.setFullYear(rr.getFullYear() + Lr)
      }), ((rr, Lr) => Lr.getFullYear() - rr.getFullYear()), (rr => rr.getFullYear())));
    ap.every = rr => isFinite(rr = Math.floor(rr)) && rr > 0 ? Ot((Lr => {
      Lr.setFullYear(Math.floor(Lr.getFullYear() / rr) * rr), Lr.setMonth(0, 1), Lr.setHours(0, 0, 0, 0)
    }), ((Lr, tr) => {
      Lr.setFullYear(Lr.getFullYear() + tr * rr)
    })) : null;
    ap.range;
    const ep = Ot((rr => {
      rr.setUTCMonth(0, 1), rr.setUTCHours(0, 0, 0, 0)
    }), ((rr, Lr) => {
      rr.setUTCFullYear(rr.getUTCFullYear() + Lr)
    }), ((rr, Lr) => Lr.getUTCFullYear() - rr.getUTCFullYear()), (rr => rr.getUTCFullYear()));
    ep.every = rr => isFinite(rr = Math.floor(rr)) && rr > 0 ? Ot((Lr => {
      Lr.setUTCFullYear(Math.floor(Lr.getUTCFullYear() / rr) * rr), Lr.setUTCMonth(0, 1), Lr.setUTCHours(0, 0, 0, 0)
    }), ((Lr, tr) => {
      Lr.setUTCFullYear(Lr.getUTCFullYear() + tr * rr)
    })) : null;
    ep.range;

    function Zp(rr, Lr, tr, pr, sr, Kr) {
      const Cr = [
        [dt, 1, Ft],
        [dt, 5, 5e3],
        [dt, 15, 15e3],
        [dt, 30, 3e4],
        [Kr, 1, it],
        [Kr, 5, 3e5],
        [Kr, 15, 9e5],
        [Kr, 30, 18e5],
        [sr, 1, nt],
        [sr, 3, 108e5],
        [sr, 6, 216e5],
        [sr, 12, 432e5],
        [pr, 1, Dt],
        [pr, 2, 1728e5],
        [tr, 1, Tt],
        [Lr, 1, Jt],
        [Lr, 3, 7776e6],
        [rr, 1, Wt]
      ];

      function br(Lr, tr, pr) {
        const sr = Math.abs(tr - Lr) / pr,
          Kr = Br((rr => {
            let [, , Lr] = rr;
            return Lr
          })).right(Cr, sr);
        if (Kr === Cr.length) return rr.every(Nr(Lr / Wt, tr / Wt, pr));
        if (0 === Kr) return At.every(Math.max(Nr(Lr, tr, pr), 1));
        const [br, kr] = Cr[sr / Cr[Kr - 1][2] < Cr[Kr][2] / sr ? Kr - 1 : Kr];
        return br.every(kr)
      }
      return [function(rr, Lr, tr) {
        const pr = Lr < rr;
        pr && ([rr, Lr] = [Lr, rr]);
        const sr = tr && "function" === typeof tr.range ? tr : br(rr, Lr, tr),
          Kr = sr ? sr.range(rr, +Lr + 1) : [];
        return pr ? Kr.reverse() : Kr
      }, br]
    }
    const [vp, wp] = Zp(ep, Bp, Cp, Qt, ht, Xt), [xp, jp] = Zp(ap, qp, zt, mt, Mt, It);

    function gp(rr) {
      if (0 <= rr.y && rr.y < 100) {
        var Lr = new Date(-1, rr.m, rr.d, rr.H, rr.M, rr.S, rr.L);
        return Lr.setFullYear(rr.y), Lr
      }
      return new Date(rr.y, rr.m, rr.d, rr.H, rr.M, rr.S, rr.L)
    }

    function cp(rr) {
      if (0 <= rr.y && rr.y < 100) {
        var Lr = new Date(Date.UTC(-1, rr.m, rr.d, rr.H, rr.M, rr.S, rr.L));
        return Lr.setUTCFullYear(rr.y), Lr
      }
      return new Date(Date.UTC(rr.y, rr.m, rr.d, rr.H, rr.M, rr.S, rr.L))
    }

    function lp(rr, Lr, tr) {
      return {
        y: rr,
        m: Lr,
        d: tr,
        H: 0,
        M: 0,
        S: 0,
        L: 0
      }
    }
    var fp, Hp, Ep, Yp = {
        "-": "",
        _: " ",
        0: "0"
      },
      Fp = /^\s*\d+/,
      ip = /^%/,
      np = /[\\^$*+?|[\]().{}]/g;

    function Dp(rr, Lr, tr) {
      var pr = rr < 0 ? "-" : "",
        sr = (pr ? -rr : rr) + "",
        Kr = sr.length;
      return pr + (Kr < tr ? new Array(tr - Kr + 1).join(Lr) + sr : sr)
    }

    function Tp(rr) {
      return rr.replace(np, "\\$&")
    }

    function Jp(rr) {
      return new RegExp("^(?:" + rr.map(Tp).join("|") + ")", "i")
    }

    function Wp(rr) {
      return new Map(rr.map(((rr, Lr) => [rr.toLowerCase(), Lr])))
    }

    function Pp(rr, Lr, tr) {
      var pr = Fp.exec(Lr.slice(tr, tr + 1));
      return pr ? (rr.w = +pr[0], tr + pr[0].length) : -1
    }

    function op(rr, Lr, tr) {
      var pr = Fp.exec(Lr.slice(tr, tr + 1));
      return pr ? (rr.u = +pr[0], tr + pr[0].length) : -1
    }

    function Op(rr, Lr, tr) {
      var pr = Fp.exec(Lr.slice(tr, tr + 2));
      return pr ? (rr.U = +pr[0], tr + pr[0].length) : -1
    }

    function Ap(rr, Lr, tr) {
      var pr = Fp.exec(Lr.slice(tr, tr + 2));
      return pr ? (rr.V = +pr[0], tr + pr[0].length) : -1
    }

    function dp(rr, Lr, tr) {
      var pr = Fp.exec(Lr.slice(tr, tr + 2));
      return pr ? (rr.W = +pr[0], tr + pr[0].length) : -1
    }

    function Ip(rr, Lr, tr) {
      var pr = Fp.exec(Lr.slice(tr, tr + 4));
      return pr ? (rr.y = +pr[0], tr + pr[0].length) : -1
    }

    function Xp(rr, Lr, tr) {
      var pr = Fp.exec(Lr.slice(tr, tr + 2));
      return pr ? (rr.y = +pr[0] + (+pr[0] > 68 ? 1900 : 2e3), tr + pr[0].length) : -1
    }

    function Mp(rr, Lr, tr) {
      var pr = /^(Z)|([+-]\d\d)(?::?(\d\d))?/.exec(Lr.slice(tr, tr + 6));
      return pr ? (rr.Z = pr[1] ? 0 : -(pr[2] + (pr[3] || "00")), tr + pr[0].length) : -1
    }

    function hp(rr, Lr, tr) {
      var pr = Fp.exec(Lr.slice(tr, tr + 1));
      return pr ? (rr.q = 3 * pr[0] - 3, tr + pr[0].length) : -1
    }

    function mp(rr, Lr, tr) {
      var pr = Fp.exec(Lr.slice(tr, tr + 2));
      return pr ? (rr.m = pr[0] - 1, tr + pr[0].length) : -1
    }

    function Gp(rr, Lr, tr) {
      var pr = Fp.exec(Lr.slice(tr, tr + 2));
      return pr ? (rr.d = +pr[0], tr + pr[0].length) : -1
    }

    function Qp(rr, Lr, tr) {
      var pr = Fp.exec(Lr.slice(tr, tr + 3));
      return pr ? (rr.m = 0, rr.d = +pr[0], tr + pr[0].length) : -1
    }

    function Vp(rr, Lr, tr) {
      var pr = Fp.exec(Lr.slice(tr, tr + 2));
      return pr ? (rr.H = +pr[0], tr + pr[0].length) : -1
    }

    function zp(rr, Lr, tr) {
      var pr = Fp.exec(Lr.slice(tr, tr + 2));
      return pr ? (rr.M = +pr[0], tr + pr[0].length) : -1
    }

    function Up(rr, Lr, tr) {
      var pr = Fp.exec(Lr.slice(tr, tr + 2));
      return pr ? (rr.S = +pr[0], tr + pr[0].length) : -1
    }

    function rs(rr, Lr, tr) {
      var pr = Fp.exec(Lr.slice(tr, tr + 3));
      return pr ? (rr.L = +pr[0], tr + pr[0].length) : -1
    }

    function Ls(rr, Lr, tr) {
      var pr = Fp.exec(Lr.slice(tr, tr + 6));
      return pr ? (rr.L = Math.floor(pr[0] / 1e3), tr + pr[0].length) : -1
    }

    function ts(rr, Lr, tr) {
      var pr = ip.exec(Lr.slice(tr, tr + 1));
      return pr ? tr + pr[0].length : -1
    }

    function ps(rr, Lr, tr) {
      var pr = Fp.exec(Lr.slice(tr));
      return pr ? (rr.Q = +pr[0], tr + pr[0].length) : -1
    }

    function ss(rr, Lr, tr) {
      var pr = Fp.exec(Lr.slice(tr));
      return pr ? (rr.s = +pr[0], tr + pr[0].length) : -1
    }

    function Ks(rr, Lr) {
      return Dp(rr.getDate(), Lr, 2)
    }

    function Cs(rr, Lr) {
      return Dp(rr.getHours(), Lr, 2)
    }

    function bs(rr, Lr) {
      return Dp(rr.getHours() % 12 || 12, Lr, 2)
    }

    function ks(rr, Lr) {
      return Dp(1 + mt.count(ap(rr), rr), Lr, 3)
    }

    function Ss(rr, Lr) {
      return Dp(rr.getMilliseconds(), Lr, 3)
    }

    function Rs(rr, Lr) {
      return Ss(rr, Lr) + "000"
    }

    function Ns(rr, Lr) {
      return Dp(rr.getMonth() + 1, Lr, 2)
    }

    function ys(rr, Lr) {
      return Dp(rr.getMinutes(), Lr, 2)
    }

    function qs(rr, Lr) {
      return Dp(rr.getSeconds(), Lr, 2)
    }

    function Bs(rr) {
      var Lr = rr.getDay();
      return 0 === Lr ? 7 : Lr
    }

    function as(rr, Lr) {
      return Dp(zt.count(ap(rr) - 1, rr), Lr, 2)
    }

    function es(rr) {
      var Lr = rr.getDay();
      return Lr >= 4 || 0 === Lr ? tp(rr) : tp.ceil(rr)
    }

    function Zs(rr, Lr) {
      return rr = es(rr), Dp(tp.count(ap(rr), rr) + (4 === ap(rr).getDay()), Lr, 2)
    }

    function vs(rr) {
      return rr.getDay()
    }

    function ws(rr, Lr) {
      return Dp(Ut.count(ap(rr) - 1, rr), Lr, 2)
    }

    function xs(rr, Lr) {
      return Dp(rr.getFullYear() % 100, Lr, 2)
    }

    function gs(rr, Lr) {
      return Dp((rr = es(rr)).getFullYear() % 100, Lr, 2)
    }

    function cs(rr, Lr) {
      return Dp(rr.getFullYear() % 1e4, Lr, 4)
    }

    function ls(rr, Lr) {
      var tr = rr.getDay();
      return Dp((rr = tr >= 4 || 0 === tr ? tp(rr) : tp.ceil(rr)).getFullYear() % 1e4, Lr, 4)
    }

    function fs(rr) {
      var Lr = rr.getTimezoneOffset();
      return (Lr > 0 ? "-" : (Lr *= -1, "+")) + Dp(Lr / 60 | 0, "0", 2) + Dp(Lr % 60, "0", 2)
    }

    function us(rr, Lr) {
      return Dp(rr.getUTCDate(), Lr, 2)
    }

    function Hs(rr, Lr) {
      return Dp(rr.getUTCHours(), Lr, 2)
    }

    function Es(rr, Lr) {
      return Dp(rr.getUTCHours() % 12 || 12, Lr, 2)
    }

    function Ys(rr, Lr) {
      return Dp(1 + Gt.count(ep(rr), rr), Lr, 3)
    }

    function Fs(rr, Lr) {
      return Dp(rr.getUTCMilliseconds(), Lr, 3)
    }

    function is(rr, Lr) {
      return Fs(rr, Lr) + "000"
    }

    function ns(rr, Lr) {
      return Dp(rr.getUTCMonth() + 1, Lr, 2)
    }

    function Ds(rr, Lr) {
      return Dp(rr.getUTCMinutes(), Lr, 2)
    }

    function Ts(rr, Lr) {
      return Dp(rr.getUTCSeconds(), Lr, 2)
    }

    function Ws(rr) {
      var Lr = rr.getUTCDay();
      return 0 === Lr ? 7 : Lr
    }

    function Ps(rr, Lr) {
      return Dp(Cp.count(ep(rr) - 1, rr), Lr, 2)
    }

    function os(rr) {
      var Lr = rr.getUTCDay();
      return Lr >= 4 || 0 === Lr ? Rp(rr) : Rp.ceil(rr)
    }

    function Os(rr, Lr) {
      return rr = os(rr), Dp(Rp.count(ep(rr), rr) + (4 === ep(rr).getUTCDay()), Lr, 2)
    }

    function As(rr) {
      return rr.getUTCDay()
    }

    function ds(rr, Lr) {
      return Dp(bp.count(ep(rr) - 1, rr), Lr, 2)
    }

    function Is(rr, Lr) {
      return Dp(rr.getUTCFullYear() % 100, Lr, 2)
    }

    function Xs(rr, Lr) {
      return Dp((rr = os(rr)).getUTCFullYear() % 100, Lr, 2)
    }

    function Ms(rr, Lr) {
      return Dp(rr.getUTCFullYear() % 1e4, Lr, 4)
    }

    function hs(rr, Lr) {
      var tr = rr.getUTCDay();
      return Dp((rr = tr >= 4 || 0 === tr ? Rp(rr) : Rp.ceil(rr)).getUTCFullYear() % 1e4, Lr, 4)
    }

    function ms() {
      return "+0000"
    }

    function Gs() {
      return "%"
    }

    function Qs(rr) {
      return +rr
    }

    function Vs(rr) {
      return Math.floor(+rr / 1e3)
    }

    function zs(rr) {
      return new Date(rr)
    }

    function Us(rr) {
      return rr instanceof Date ? +rr : +new Date(+rr)
    }

    function rK(rr, Lr, tr, pr, sr, Kr, Cr, br, kr, Sr) {
      var Rr = HL(),
        Nr = Rr.invert,
        yr = Rr.domain,
        qr = Sr(".%L"),
        Br = Sr(":%S"),
        ar = Sr("%I:%M"),
        er = Sr("%I %p"),
        Zr = Sr("%a %d"),
        vr = Sr("%b %d"),
        wr = Sr("%B"),
        xr = Sr("%Y");

      function jr(rr) {
        return (kr(rr) < rr ? qr : br(rr) < rr ? Br : Cr(rr) < rr ? ar : Kr(rr) < rr ? er : pr(rr) < rr ? sr(rr) < rr ? Zr : vr : tr(rr) < rr ? wr : xr)(rr)
      }
      return Rr.invert = function(rr) {
        return new Date(Nr(rr))
      }, Rr.domain = function(rr) {
        return arguments.length ? yr(Array.from(rr, Us)) : yr().map(zs)
      }, Rr.ticks = function(Lr) {
        var tr = yr();
        return rr(tr[0], tr[tr.length - 1], null == Lr ? 10 : Lr)
      }, Rr.tickFormat = function(rr, Lr) {
        return null == Lr ? jr : Sr(Lr)
      }, Rr.nice = function(rr) {
        var tr = yr();
        return rr && "function" === typeof rr.range || (rr = Lr(tr[0], tr[tr.length - 1], null == rr ? 10 : rr)), rr ? yr(QL(tr, rr)) : Rr
      }, Rr.copy = function() {
        return fL(Rr, rK(rr, Lr, tr, pr, sr, Kr, Cr, br, kr, Sr))
      }, Rr
    }

    function LK() {
      return YL.c.apply(rK(xp, jp, ap, qp, zt, mt, Mt, It, dt, Hp).domain([new Date(2e3, 0, 1), new Date(2e3, 0, 2)]), arguments)
    }

    function tK() {
      return YL.c.apply(rK(vp, wp, ep, Bp, Cp, Gt, ht, Xt, dt, Ep).domain([Date.UTC(2e3, 0, 1), Date.UTC(2e3, 0, 2)]), arguments)
    }

    function pK() {
      var rr, Lr, tr, pr, sr, Kr = 0,
        Cr = 1,
        br = jL,
        kr = !1;

      function Sr(Lr) {
        return null == Lr || isNaN(Lr = +Lr) ? sr : br(0 === tr ? .5 : (Lr = (pr(Lr) - rr) * tr, kr ? Math.max(0, Math.min(1, Lr)) : Lr))
      }

      function Rr(rr) {
        return function(Lr) {
          var tr, pr;
          return arguments.length ? ([tr, pr] = Lr, br = rr(tr, pr), Sr) : [br(0), br(1)]
        }
      }
      return Sr.domain = function(sr) {
          return arguments.length ? ([Kr, Cr] = sr, rr = pr(Kr = +Kr), Lr = pr(Cr = +Cr), tr = rr === Lr ? 0 : 1 / (Lr - rr), Sr) : [Kr, Cr]
        }, Sr.clamp = function(rr) {
          return arguments.length ? (kr = !!rr, Sr) : kr
        }, Sr.interpolator = function(rr) {
          return arguments.length ? (br = rr, Sr) : br
        }, Sr.range = Rr(ZL), Sr.rangeRound = Rr(vL), Sr.unknown = function(rr) {
          return arguments.length ? (sr = rr, Sr) : sr
        },
        function(sr) {
          return pr = sr, rr = sr(Kr), Lr = sr(Cr), tr = rr === Lr ? 0 : 1 / (Lr - rr), Sr
        }
    }

    function sK(rr, Lr) {
      return Lr.domain(rr.domain()).interpolator(rr.interpolator()).clamp(rr.clamp()).unknown(rr.unknown())
    }

    function KK() {
      var rr = hL(pK()(jL));
      return rr.copy = function() {
        return sK(rr, KK())
      }, YL.b.apply(rr, arguments)
    }

    function CK() {
      var rr = pt(pK()).domain([1, 10]);
      return rr.copy = function() {
        return sK(rr, CK()).base(rr.base())
      }, YL.b.apply(rr, arguments)
    }

    function bK() {
      var rr = bt(pK());
      return rr.copy = function() {
        return sK(rr, bK()).constant(rr.constant())
      }, YL.b.apply(rr, arguments)
    }

    function kK() {
      var rr = qt(pK());
      return rr.copy = function() {
        return sK(rr, kK()).exponent(rr.exponent())
      }, YL.b.apply(rr, arguments)
    }

    function SK() {
      return kK.apply(null, arguments).exponent(.5)
    }

    function RK() {
      var rr = [],
        Lr = jL;

      function tr(tr) {
        if (null != tr && !isNaN(tr = +tr)) return Lr((wr(rr, tr, 1) - 1) / (rr.length - 1))
      }
      return tr.domain = function(Lr) {
        if (!arguments.length) return rr.slice();
        rr = [];
        for (let tr of Lr) null == tr || isNaN(tr = +tr) || rr.push(tr);
        return rr.sort(yr), tr
      }, tr.interpolator = function(rr) {
        return arguments.length ? (Lr = rr, tr) : Lr
      }, tr.range = function() {
        return rr.map(((tr, pr) => Lr(pr / (rr.length - 1))))
      }, tr.quantiles = function(Lr) {
        return Array.from({
          length: Lr + 1
        }, ((tr, pr) => ft(rr, pr / Lr)))
      }, tr.copy = function() {
        return RK(Lr).domain(rr)
      }, YL.b.apply(tr, arguments)
    }

    function NK() {
      var rr, Lr, tr, pr, sr, Kr, Cr, br = 0,
        kr = .5,
        Sr = 1,
        Rr = 1,
        Nr = jL,
        yr = !1;

      function qr(rr) {
        return isNaN(rr = +rr) ? Cr : (rr = .5 + ((rr = +Kr(rr)) - Lr) * (Rr * rr < Rr * Lr ? pr : sr), Nr(yr ? Math.max(0, Math.min(1, rr)) : rr))
      }

      function Br(rr) {
        return function(Lr) {
          var tr, pr, sr;
          return arguments.length ? ([tr, pr, sr] = Lr, Nr = function(rr, Lr) {
            void 0 === Lr && (Lr = rr, rr = ZL);
            for (var tr = 0, pr = Lr.length - 1, sr = Lr[0], Kr = new Array(pr < 0 ? 0 : pr); tr < pr;) Kr[tr] = rr(sr, sr = Lr[++tr]);
            return function(rr) {
              var Lr = Math.max(0, Math.min(pr - 1, Math.floor(rr *= pr)));
              return Kr[Lr](rr - Lr)
            }
          }(rr, [tr, pr, sr]), qr) : [Nr(0), Nr(.5), Nr(1)]
        }
      }
      return qr.domain = function(Cr) {
          return arguments.length ? ([br, kr, Sr] = Cr, rr = Kr(br = +br), Lr = Kr(kr = +kr), tr = Kr(Sr = +Sr), pr = rr === Lr ? 0 : .5 / (Lr - rr), sr = Lr === tr ? 0 : .5 / (tr - Lr), Rr = Lr < rr ? -1 : 1, qr) : [br, kr, Sr]
        }, qr.clamp = function(rr) {
          return arguments.length ? (yr = !!rr, qr) : yr
        }, qr.interpolator = function(rr) {
          return arguments.length ? (Nr = rr, qr) : Nr
        }, qr.range = Br(ZL), qr.rangeRound = Br(vL), qr.unknown = function(rr) {
          return arguments.length ? (Cr = rr, qr) : Cr
        },
        function(Cr) {
          return Kr = Cr, rr = Cr(br), Lr = Cr(kr), tr = Cr(Sr), pr = rr === Lr ? 0 : .5 / (Lr - rr), sr = Lr === tr ? 0 : .5 / (tr - Lr), Rr = Lr < rr ? -1 : 1, qr
        }
    }

    function yK() {
      var rr = hL(NK()(jL));
      return rr.copy = function() {
        return sK(rr, yK())
      }, YL.b.apply(rr, arguments)
    }

    function qK() {
      var rr = pt(NK()).domain([.1, 1, 10]);
      return rr.copy = function() {
        return sK(rr, qK()).base(rr.base())
      }, YL.b.apply(rr, arguments)
    }

    function BK() {
      var rr = bt(NK());
      return rr.copy = function() {
        return sK(rr, BK()).constant(rr.constant())
      }, YL.b.apply(rr, arguments)
    }

    function aK() {
      var rr = qt(NK());
      return rr.copy = function() {
        return sK(rr, aK()).exponent(rr.exponent())
      }, YL.b.apply(rr, arguments)
    }

    function eK() {
      return aK.apply(null, arguments).exponent(.5)
    }

    function ZK(rr, Lr) {
      if ((sr = rr.length) > 1)
        for (var tr, pr, sr, Kr = 1, Cr = rr[Lr[0]], br = Cr.length; Kr < sr; ++Kr)
          for (pr = Cr, Cr = rr[Lr[Kr]], tr = 0; tr < br; ++tr) Cr[tr][1] += Cr[tr][0] = isNaN(pr[tr][1]) ? pr[tr][0] : pr[tr][1]
    }! function(rr) {
      fp = function(rr) {
        var Lr = rr.dateTime,
          tr = rr.date,
          pr = rr.time,
          sr = rr.periods,
          Kr = rr.days,
          Cr = rr.shortDays,
          br = rr.months,
          kr = rr.shortMonths,
          Sr = Jp(sr),
          Rr = Wp(sr),
          Nr = Jp(Kr),
          yr = Wp(Kr),
          qr = Jp(Cr),
          Br = Wp(Cr),
          ar = Jp(br),
          er = Wp(br),
          Zr = Jp(kr),
          vr = Wp(kr),
          wr = {
            a: function(rr) {
              return Cr[rr.getDay()]
            },
            A: function(rr) {
              return Kr[rr.getDay()]
            },
            b: function(rr) {
              return kr[rr.getMonth()]
            },
            B: function(rr) {
              return br[rr.getMonth()]
            },
            c: null,
            d: Ks,
            e: Ks,
            f: Rs,
            g: gs,
            G: ls,
            H: Cs,
            I: bs,
            j: ks,
            L: Ss,
            m: Ns,
            M: ys,
            p: function(rr) {
              return sr[+(rr.getHours() >= 12)]
            },
            q: function(rr) {
              return 1 + ~~(rr.getMonth() / 3)
            },
            Q: Qs,
            s: Vs,
            S: qs,
            u: Bs,
            U: as,
            V: Zs,
            w: vs,
            W: ws,
            x: null,
            X: null,
            y: xs,
            Y: cs,
            Z: fs,
            "%": Gs
          },
          xr = {
            a: function(rr) {
              return Cr[rr.getUTCDay()]
            },
            A: function(rr) {
              return Kr[rr.getUTCDay()]
            },
            b: function(rr) {
              return kr[rr.getUTCMonth()]
            },
            B: function(rr) {
              return br[rr.getUTCMonth()]
            },
            c: null,
            d: us,
            e: us,
            f: is,
            g: Xs,
            G: hs,
            H: Hs,
            I: Es,
            j: Ys,
            L: Fs,
            m: ns,
            M: Ds,
            p: function(rr) {
              return sr[+(rr.getUTCHours() >= 12)]
            },
            q: function(rr) {
              return 1 + ~~(rr.getUTCMonth() / 3)
            },
            Q: Qs,
            s: Vs,
            S: Ts,
            u: Ws,
            U: Ps,
            V: Os,
            w: As,
            W: ds,
            x: null,
            X: null,
            y: Is,
            Y: Ms,
            Z: ms,
            "%": Gs
          },
          jr = {
            a: function(rr, Lr, tr) {
              var pr = qr.exec(Lr.slice(tr));
              return pr ? (rr.w = Br.get(pr[0].toLowerCase()), tr + pr[0].length) : -1
            },
            A: function(rr, Lr, tr) {
              var pr = Nr.exec(Lr.slice(tr));
              return pr ? (rr.w = yr.get(pr[0].toLowerCase()), tr + pr[0].length) : -1
            },
            b: function(rr, Lr, tr) {
              var pr = Zr.exec(Lr.slice(tr));
              return pr ? (rr.m = vr.get(pr[0].toLowerCase()), tr + pr[0].length) : -1
            },
            B: function(rr, Lr, tr) {
              var pr = ar.exec(Lr.slice(tr));
              return pr ? (rr.m = er.get(pr[0].toLowerCase()), tr + pr[0].length) : -1
            },
            c: function(rr, tr, pr) {
              return lr(rr, Lr, tr, pr)
            },
            d: Gp,
            e: Gp,
            f: Ls,
            g: Xp,
            G: Ip,
            H: Vp,
            I: Vp,
            j: Qp,
            L: rs,
            m: mp,
            M: zp,
            p: function(rr, Lr, tr) {
              var pr = Sr.exec(Lr.slice(tr));
              return pr ? (rr.p = Rr.get(pr[0].toLowerCase()), tr + pr[0].length) : -1
            },
            q: hp,
            Q: ps,
            s: ss,
            S: Up,
            u: op,
            U: Op,
            V: Ap,
            w: Pp,
            W: dp,
            x: function(rr, Lr, pr) {
              return lr(rr, tr, Lr, pr)
            },
            X: function(rr, Lr, tr) {
              return lr(rr, pr, Lr, tr)
            },
            y: Xp,
            Y: Ip,
            Z: Mp,
            "%": ts
          };

        function gr(rr, Lr) {
          return function(tr) {
            var pr, sr, Kr, Cr = [],
              br = -1,
              kr = 0,
              Sr = rr.length;
            for (tr instanceof Date || (tr = new Date(+tr)); ++br < Sr;) 37 === rr.charCodeAt(br) && (Cr.push(rr.slice(kr, br)), null != (sr = Yp[pr = rr.charAt(++br)]) ? pr = rr.charAt(++br) : sr = "e" === pr ? " " : "0", (Kr = Lr[pr]) && (pr = Kr(tr, sr)), Cr.push(pr), kr = br + 1);
            return Cr.push(rr.slice(kr, br)), Cr.join("")
          }
        }

        function cr(rr, Lr) {
          return function(tr) {
            var pr, sr, Kr = lp(1900, void 0, 1);
            if (lr(Kr, rr, tr += "", 0) != tr.length) return null;
            if ("Q" in Kr) return new Date(Kr.Q);
            if ("s" in Kr) return new Date(1e3 * Kr.s + ("L" in Kr ? Kr.L : 0));
            if (Lr && !("Z" in Kr) && (Kr.Z = 0), "p" in Kr && (Kr.H = Kr.H % 12 + 12 * Kr.p), void 0 === Kr.m && (Kr.m = "q" in Kr ? Kr.q : 0), "V" in Kr) {
              if (Kr.V < 1 || Kr.V > 53) return null;
              "w" in Kr || (Kr.w = 1), "Z" in Kr ? (sr = (pr = cp(lp(Kr.y, 0, 1))).getUTCDay(), pr = sr > 4 || 0 === sr ? bp.ceil(pr) : bp(pr), pr = Gt.offset(pr, 7 * (Kr.V - 1)), Kr.y = pr.getUTCFullYear(), Kr.m = pr.getUTCMonth(), Kr.d = pr.getUTCDate() + (Kr.w + 6) % 7) : (sr = (pr = gp(lp(Kr.y, 0, 1))).getDay(), pr = sr > 4 || 0 === sr ? Ut.ceil(pr) : Ut(pr), pr = mt.offset(pr, 7 * (Kr.V - 1)), Kr.y = pr.getFullYear(), Kr.m = pr.getMonth(), Kr.d = pr.getDate() + (Kr.w + 6) % 7)
            } else("W" in Kr || "U" in Kr) && ("w" in Kr || (Kr.w = "u" in Kr ? Kr.u % 7 : "W" in Kr ? 1 : 0), sr = "Z" in Kr ? cp(lp(Kr.y, 0, 1)).getUTCDay() : gp(lp(Kr.y, 0, 1)).getDay(), Kr.m = 0, Kr.d = "W" in Kr ? (Kr.w + 6) % 7 + 7 * Kr.W - (sr + 5) % 7 : Kr.w + 7 * Kr.U - (sr + 6) % 7);
            return "Z" in Kr ? (Kr.H += Kr.Z / 100 | 0, Kr.M += Kr.Z % 100, cp(Kr)) : gp(Kr)
          }
        }

        function lr(rr, Lr, tr, pr) {
          for (var sr, Kr, Cr = 0, br = Lr.length, kr = tr.length; Cr < br;) {
            if (pr >= kr) return -1;
            if (37 === (sr = Lr.charCodeAt(Cr++))) {
              if (sr = Lr.charAt(Cr++), !(Kr = jr[sr in Yp ? Lr.charAt(Cr++) : sr]) || (pr = Kr(rr, tr, pr)) < 0) return -1
            } else if (sr != tr.charCodeAt(pr++)) return -1
          }
          return pr
        }
        return wr.x = gr(tr, wr), wr.X = gr(pr, wr), wr.c = gr(Lr, wr), xr.x = gr(tr, xr), xr.X = gr(pr, xr), xr.c = gr(Lr, xr), {
          format: function(rr) {
            var Lr = gr(rr += "", wr);
            return Lr.toString = function() {
              return rr
            }, Lr
          },
          parse: function(rr) {
            var Lr = cr(rr += "", !1);
            return Lr.toString = function() {
              return rr
            }, Lr
          },
          utcFormat: function(rr) {
            var Lr = gr(rr += "", xr);
            return Lr.toString = function() {
              return rr
            }, Lr
          },
          utcParse: function(rr) {
            var Lr = cr(rr += "", !0);
            return Lr.toString = function() {
              return rr
            }, Lr
          }
        }
      }(rr), Hp = fp.format, fp.parse, Ep = fp.utcFormat, fp.utcParse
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
    var vK = tr(7503),
      wK = tr(7372);

    function xK(rr) {
      for (var Lr = rr.length, tr = new Array(Lr); --Lr >= 0;) tr[Lr] = Lr;
      return tr
    }

    function jK(rr, Lr) {
      return rr[Lr]
    }

    function gK(rr) {
      const Lr = [];
      return Lr.key = rr, Lr
    }
    var cK = tr(7444),
      lK = tr.n(cK),
      fK = tr(7460),
      uK = tr.n(fK),
      HK = tr(6685),
      EK = tr.n(HK),
      YK = tr(6541),
      FK = tr.n(YK),
      iK = tr(6428),
      nK = tr.n(iK),
      DK = tr(6446),
      TK = tr.n(DK),
      JK = tr(7472),
      WK = tr.n(JK),
      PK = tr(6434),
      oK = tr.n(PK),
      OK = tr(7338),
      AK = tr.n(OK),
      dK = tr(7483),
      IK = tr.n(dK),
      XK = tr(6782),
      MK = tr.n(XK),
      hK = tr(7486),
      mK = tr.n(hK);

    function GK(rr) {
      return function(rr) {
        if (Array.isArray(rr)) return QK(rr)
      }(rr) || function(rr) {
        if ("undefined" !== typeof Symbol && Symbol.iterator in Object(rr)) return Array.from(rr)
      }(rr) || function(rr, Lr) {
        if (!rr) return;
        if ("string" === typeof rr) return QK(rr, Lr);
        var tr = Object.prototype.toString.call(rr).slice(8, -1);
        "Object" === tr && rr.constructor && (tr = rr.constructor.name);
        if ("Map" === tr || "Set" === tr) return Array.from(rr);
        if ("Arguments" === tr || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(tr)) return QK(rr, Lr)
      }(rr) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function QK(rr, Lr) {
      (null == Lr || Lr > rr.length) && (Lr = rr.length);
      for (var tr = 0, pr = new Array(Lr); tr < Lr; tr++) pr[tr] = rr[tr];
      return pr
    }
    var VK = function(rr) {
        return rr
      },
      zK = {
        "@@functional/placeholder": !0
      },
      UK = function(rr) {
        return rr === zK
      },
      rC = function(rr) {
        return function Lr() {
          return 0 === arguments.length || 1 === arguments.length && UK(arguments.length <= 0 ? void 0 : arguments[0]) ? Lr : rr.apply(void 0, arguments)
        }
      },
      LC = function rr(Lr, tr) {
        return 1 === Lr ? tr : rC((function() {
          for (var pr = arguments.length, sr = new Array(pr), Kr = 0; Kr < pr; Kr++) sr[Kr] = arguments[Kr];
          var Cr = sr.filter((function(rr) {
            return rr !== zK
          })).length;
          return Cr >= Lr ? tr.apply(void 0, sr) : rr(Lr - Cr, rC((function() {
            for (var rr = arguments.length, Lr = new Array(rr), pr = 0; pr < rr; pr++) Lr[pr] = arguments[pr];
            var Kr = sr.map((function(rr) {
              return UK(rr) ? Lr.shift() : rr
            }));
            return tr.apply(void 0, GK(Kr).concat(Lr))
          })))
        }))
      },
      tC = function(rr) {
        return LC(rr.length, rr)
      },
      pC = function(rr, Lr) {
        for (var tr = [], pr = rr; pr < Lr; ++pr) tr[pr - rr] = pr;
        return tr
      },
      sC = tC((function(rr, Lr) {
        return Array.isArray(Lr) ? Lr.map(rr) : Object.keys(Lr).map((function(rr) {
          return Lr[rr]
        })).map(rr)
      })),
      KC = function() {
        for (var rr = arguments.length, Lr = new Array(rr), tr = 0; tr < rr; tr++) Lr[tr] = arguments[tr];
        if (!Lr.length) return VK;
        var pr = Lr.reverse(),
          sr = pr[0],
          Kr = pr.slice(1);
        return function() {
          return Kr.reduce((function(rr, Lr) {
            return Lr(rr)
          }), sr.apply(void 0, arguments))
        }
      },
      CC = function(rr) {
        return Array.isArray(rr) ? rr.reverse() : rr.split("").reverse.join("")
      },
      bC = function(rr) {
        var Lr = null,
          tr = null;
        return function() {
          for (var pr = arguments.length, sr = new Array(pr), Kr = 0; Kr < pr; Kr++) sr[Kr] = arguments[Kr];
          return Lr && sr.every((function(rr, tr) {
            return rr === Lr[tr]
          })) ? tr : (Lr = sr, tr = rr.apply(void 0, sr))
        }
      };
    const kC = {
      rangeStep: function(rr, Lr, tr) {
        for (var pr = new(mK())(rr), sr = 0, Kr = []; pr.lt(Lr) && sr < 1e5;) Kr.push(pr.toNumber()), pr = pr.add(tr), sr++;
        return Kr
      },
      getDigitCount: function(rr) {
        return 0 === rr ? 1 : Math.floor(new(mK())(rr).abs().log(10).toNumber()) + 1
      },
      interpolateNumber: tC((function(rr, Lr, tr) {
        var pr = +rr;
        return pr + tr * (+Lr - pr)
      })),
      uninterpolateNumber: tC((function(rr, Lr, tr) {
        var pr = Lr - +rr;
        return (tr - rr) / (pr = pr || 1 / 0)
      })),
      uninterpolateTruncation: tC((function(rr, Lr, tr) {
        var pr = Lr - +rr;
        return pr = pr || 1 / 0, Math.max(0, Math.min(1, (tr - rr) / pr))
      }))
    };

    function SC(rr) {
      return function(rr) {
        if (Array.isArray(rr)) return yC(rr)
      }(rr) || function(rr) {
        if ("undefined" !== typeof Symbol && Symbol.iterator in Object(rr)) return Array.from(rr)
      }(rr) || NC(rr) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function RC(rr, Lr) {
      return function(rr) {
        if (Array.isArray(rr)) return rr
      }(rr) || function(rr, Lr) {
        if ("undefined" === typeof Symbol || !(Symbol.iterator in Object(rr))) return;
        var tr = [],
          pr = !0,
          sr = !1,
          Kr = void 0;
        try {
          for (var Cr, br = rr[Symbol.iterator](); !(pr = (Cr = br.next()).done) && (tr.push(Cr.value), !Lr || tr.length !== Lr); pr = !0);
        } catch (kr) {
          sr = !0, Kr = kr
        } finally {
          try {
            pr || null == br.return || br.return()
          } finally {
            if (sr) throw Kr
          }
        }
        return tr
      }(rr, Lr) || NC(rr, Lr) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function NC(rr, Lr) {
      if (rr) {
        if ("string" === typeof rr) return yC(rr, Lr);
        var tr = Object.prototype.toString.call(rr).slice(8, -1);
        return "Object" === tr && rr.constructor && (tr = rr.constructor.name), "Map" === tr || "Set" === tr ? Array.from(rr) : "Arguments" === tr || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(tr) ? yC(rr, Lr) : void 0
      }
    }

    function yC(rr, Lr) {
      (null == Lr || Lr > rr.length) && (Lr = rr.length);
      for (var tr = 0, pr = new Array(Lr); tr < Lr; tr++) pr[tr] = rr[tr];
      return pr
    }

    function qC(rr) {
      var Lr = RC(rr, 2),
        tr = Lr[0],
        pr = Lr[1],
        sr = tr,
        Kr = pr;
      return tr > pr && (sr = pr, Kr = tr), [sr, Kr]
    }

    function BC(rr, Lr, tr) {
      if (rr.lte(0)) return new(mK())(0);
      var pr = kC.getDigitCount(rr.toNumber()),
        sr = new(mK())(10).pow(pr),
        Kr = rr.div(sr),
        Cr = 1 !== pr ? .05 : .1,
        br = new(mK())(Math.ceil(Kr.div(Cr).toNumber())).add(tr).mul(Cr).mul(sr);
      return Lr ? br : new(mK())(Math.ceil(br))
    }

    function aC(rr, Lr, tr) {
      var pr = 1,
        sr = new(mK())(rr);
      if (!sr.isint() && tr) {
        var Kr = Math.abs(rr);
        Kr < 1 ? (pr = new(mK())(10).pow(kC.getDigitCount(rr) - 1), sr = new(mK())(Math.floor(sr.div(pr).toNumber())).mul(pr)) : Kr > 1 && (sr = new(mK())(Math.floor(rr)))
      } else 0 === rr ? sr = new(mK())(Math.floor((Lr - 1) / 2)) : tr || (sr = new(mK())(Math.floor(rr)));
      var Cr = Math.floor((Lr - 1) / 2);
      return KC(sC((function(rr) {
        return sr.add(new(mK())(rr - Cr).mul(pr)).toNumber()
      })), pC)(0, Lr)
    }

    function eC(rr, Lr, tr, pr) {
      var sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      if (!Number.isFinite((Lr - rr) / (tr - 1))) return {
        step: new(mK())(0),
        tickMin: new(mK())(0),
        tickMax: new(mK())(0)
      };
      var Kr, Cr = BC(new(mK())(Lr).sub(rr).div(tr - 1), pr, sr);
      Kr = rr <= 0 && Lr >= 0 ? new(mK())(0) : (Kr = new(mK())(rr).add(Lr).div(2)).sub(new(mK())(Kr).mod(Cr));
      var br = Math.ceil(Kr.sub(rr).div(Cr).toNumber()),
        kr = Math.ceil(new(mK())(Lr).sub(Kr).div(Cr).toNumber()),
        Sr = br + kr + 1;
      return Sr > tr ? eC(rr, Lr, tr, pr, sr + 1) : (Sr < tr && (kr = Lr > 0 ? kr + (tr - Sr) : kr, br = Lr > 0 ? br : br + (tr - Sr)), {
        step: Cr,
        tickMin: Kr.sub(new(mK())(br).mul(Cr)),
        tickMax: Kr.add(new(mK())(kr).mul(Cr))
      })
    }
    var ZC = bC((function(rr) {
        var Lr = RC(rr, 2),
          tr = Lr[0],
          pr = Lr[1],
          sr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6,
          Kr = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          Cr = Math.max(sr, 2),
          br = RC(qC([tr, pr]), 2),
          kr = br[0],
          Sr = br[1];
        if (kr === -1 / 0 || Sr === 1 / 0) {
          var Rr = Sr === 1 / 0 ? [kr].concat(SC(pC(0, sr - 1).map((function() {
            return 1 / 0
          })))) : [].concat(SC(pC(0, sr - 1).map((function() {
            return -1 / 0
          }))), [Sr]);
          return tr > pr ? CC(Rr) : Rr
        }
        if (kr === Sr) return aC(kr, sr, Kr);
        var Nr = eC(kr, Sr, Cr, Kr),
          yr = Nr.step,
          qr = Nr.tickMin,
          Br = Nr.tickMax,
          ar = kC.rangeStep(qr, Br.add(new(mK())(.1).mul(yr)), yr);
        return tr > pr ? CC(ar) : ar
      })),
      vC = (bC((function(rr) {
        var Lr = RC(rr, 2),
          tr = Lr[0],
          pr = Lr[1],
          sr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6,
          Kr = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          Cr = Math.max(sr, 2),
          br = RC(qC([tr, pr]), 2),
          kr = br[0],
          Sr = br[1];
        if (kr === -1 / 0 || Sr === 1 / 0) return [tr, pr];
        if (kr === Sr) return aC(kr, sr, Kr);
        var Rr = BC(new(mK())(Sr).sub(kr).div(Cr - 1), Kr, 0),
          Nr = KC(sC((function(rr) {
            return new(mK())(kr).add(new(mK())(rr).mul(Rr)).toNumber()
          })), pC)(0, Cr).filter((function(rr) {
            return rr >= kr && rr <= Sr
          }));
        return tr > pr ? CC(Nr) : Nr
      })), bC((function(rr, Lr) {
        var tr = RC(rr, 2),
          pr = tr[0],
          sr = tr[1],
          Kr = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          Cr = RC(qC([pr, sr]), 2),
          br = Cr[0],
          kr = Cr[1];
        if (br === -1 / 0 || kr === 1 / 0) return [pr, sr];
        if (br === kr) return [br];
        var Sr = Math.max(Lr, 2),
          Rr = BC(new(mK())(kr).sub(br).div(Sr - 1), Kr, 0),
          Nr = [].concat(SC(kC.rangeStep(new(mK())(br), new(mK())(kr).sub(new(mK())(.99).mul(Rr)), Rr)), [kr]);
        return pr > sr ? CC(Nr) : Nr
      }))),
      wC = tr(7489),
      xC = tr(6420),
      jC = tr(6701),
      gC = tr(7496);

    function cC(rr) {
      return cC = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, cC(rr)
    }

    function lC(rr) {
      return function(rr) {
        if (Array.isArray(rr)) return fC(rr)
      }(rr) || function(rr) {
        if ("undefined" !== typeof Symbol && null != rr[Symbol.iterator] || null != rr["@@iterator"]) return Array.from(rr)
      }(rr) || function(rr, Lr) {
        if (!rr) return;
        if ("string" === typeof rr) return fC(rr, Lr);
        var tr = Object.prototype.toString.call(rr).slice(8, -1);
        "Object" === tr && rr.constructor && (tr = rr.constructor.name);
        if ("Map" === tr || "Set" === tr) return Array.from(rr);
        if ("Arguments" === tr || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(tr)) return fC(rr, Lr)
      }(rr) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function fC(rr, Lr) {
      (null == Lr || Lr > rr.length) && (Lr = rr.length);
      for (var tr = 0, pr = new Array(Lr); tr < Lr; tr++) pr[tr] = rr[tr];
      return pr
    }

    function uC(rr, Lr) {
      var tr = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var pr = Object.getOwnPropertySymbols(rr);
        Lr && (pr = pr.filter((function(Lr) {
          return Object.getOwnPropertyDescriptor(rr, Lr).enumerable
        }))), tr.push.apply(tr, pr)
      }
      return tr
    }

    function HC(rr) {
      for (var Lr = 1; Lr < arguments.length; Lr++) {
        var tr = null != arguments[Lr] ? arguments[Lr] : {};
        Lr % 2 ? uC(Object(tr), !0).forEach((function(Lr) {
          EC(rr, Lr, tr[Lr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(tr)) : uC(Object(tr)).forEach((function(Lr) {
          Object.defineProperty(rr, Lr, Object.getOwnPropertyDescriptor(tr, Lr))
        }))
      }
      return rr
    }

    function EC(rr, Lr, tr) {
      return (Lr = function(rr) {
        var Lr = function(rr, Lr) {
          if ("object" != cC(rr) || !rr) return rr;
          var tr = rr[Symbol.toPrimitive];
          if (void 0 !== tr) {
            var pr = tr.call(rr, Lr || "default");
            if ("object" != cC(pr)) return pr;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Lr ? String : Number)(rr)
        }(rr, "string");
        return "symbol" == cC(Lr) ? Lr : Lr + ""
      }(Lr)) in rr ? Object.defineProperty(rr, Lr, {
        value: tr,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Lr] = tr, rr
    }

    function YC(rr, Lr, tr) {
      return EK()(rr) || EK()(Lr) ? tr : (0, xC.t)(Lr) ? TK()(rr, Lr, tr) : FK()(Lr) ? Lr(rr) : tr
    }

    function FC(rr, Lr, tr, pr) {
      var sr = WK()(rr, (function(rr) {
        return YC(rr, Lr)
      }));
      if ("number" === tr) {
        var Kr = sr.filter((function(rr) {
          return (0, xC.w)(rr) || parseFloat(rr)
        }));
        return Kr.length ? [uK()(Kr), lK()(Kr)] : [1 / 0, -1 / 0]
      }
      return (pr ? sr.filter((function(rr) {
        return !EK()(rr)
      })) : sr).map((function(rr) {
        return (0, xC.t)(rr) || rr instanceof Date ? rr : ""
      }))
    }
    var iC = function(rr) {
        var Lr, tr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          pr = arguments.length > 2 ? arguments[2] : void 0,
          sr = arguments.length > 3 ? arguments[3] : void 0,
          Kr = -1,
          Cr = null !== (Lr = null === tr || void 0 === tr ? void 0 : tr.length) && void 0 !== Lr ? Lr : 0;
        if (Cr <= 1) return 0;
        if (sr && "angleAxis" === sr.axisType && Math.abs(Math.abs(sr.range[1] - sr.range[0]) - 360) <= 1e-6)
          for (var br = sr.range, kr = 0; kr < Cr; kr++) {
            var Sr = kr > 0 ? pr[kr - 1].coordinate : pr[Cr - 1].coordinate,
              Rr = pr[kr].coordinate,
              Nr = kr >= Cr - 1 ? pr[0].coordinate : pr[kr + 1].coordinate,
              yr = void 0;
            if ((0, xC.A)(Rr - Sr) !== (0, xC.A)(Nr - Rr)) {
              var qr = [];
              if ((0, xC.A)(Nr - Rr) === (0, xC.A)(br[1] - br[0])) {
                yr = Nr;
                var Br = Rr + br[1] - br[0];
                qr[0] = Math.min(Br, (Br + Sr) / 2), qr[1] = Math.max(Br, (Br + Sr) / 2)
              } else {
                yr = Sr;
                var ar = Nr + br[1] - br[0];
                qr[0] = Math.min(Rr, (ar + Rr) / 2), qr[1] = Math.max(Rr, (ar + Rr) / 2)
              }
              var er = [Math.min(Rr, (yr + Rr) / 2), Math.max(Rr, (yr + Rr) / 2)];
              if (rr > er[0] && rr <= er[1] || rr >= qr[0] && rr <= qr[1]) {
                Kr = pr[kr].index;
                break
              }
            } else {
              var Zr = Math.min(Sr, Nr),
                vr = Math.max(Sr, Nr);
              if (rr > (Zr + Rr) / 2 && rr <= (vr + Rr) / 2) {
                Kr = pr[kr].index;
                break
              }
            }
          } else
            for (var wr = 0; wr < Cr; wr++)
              if (0 === wr && rr <= (tr[wr].coordinate + tr[wr + 1].coordinate) / 2 || wr > 0 && wr < Cr - 1 && rr > (tr[wr].coordinate + tr[wr - 1].coordinate) / 2 && rr <= (tr[wr].coordinate + tr[wr + 1].coordinate) / 2 || wr === Cr - 1 && rr > (tr[wr].coordinate + tr[wr - 1].coordinate) / 2) {
                Kr = tr[wr].index;
                break
              } return Kr
      },
      nC = function(rr) {
        var Lr, tr, pr = rr.type.displayName,
          sr = null !== (Lr = rr.type) && void 0 !== Lr && Lr.defaultProps ? HC(HC({}, rr.type.defaultProps), rr.props) : rr.props,
          Kr = sr.stroke,
          Cr = sr.fill;
        switch (pr) {
          case "Line":
            tr = Kr;
            break;
          case "Area":
          case "Radar":
            tr = Kr && "none" !== Kr ? Kr : Cr;
            break;
          default:
            tr = Cr
        }
        return tr
      },
      DC = function(rr) {
        var Lr = rr.barSize,
          tr = rr.totalSize,
          pr = rr.stackGroups,
          sr = void 0 === pr ? {} : pr;
        if (!sr) return {};
        for (var Kr = {}, Cr = Object.keys(sr), br = 0, kr = Cr.length; br < kr; br++)
          for (var Sr = sr[Cr[br]].stackGroups, Rr = Object.keys(Sr), Nr = 0, yr = Rr.length; Nr < yr; Nr++) {
            var qr = Sr[Rr[Nr]],
              Br = qr.items,
              ar = qr.cateAxisId,
              er = Br.filter((function(rr) {
                return (0, jC.l)(rr.type).indexOf("Bar") >= 0
              }));
            if (er && er.length) {
              var Zr = er[0].type.defaultProps,
                vr = void 0 !== Zr ? HC(HC({}, Zr), er[0].props) : er[0].props,
                wr = vr.barSize,
                xr = vr[ar];
              Kr[xr] || (Kr[xr] = []);
              var jr = EK()(wr) ? Lr : wr;
              Kr[xr].push({
                item: er[0],
                stackList: er.slice(1),
                barSize: EK()(jr) ? void 0 : (0, xC.j)(jr, tr, 0)
              })
            }
          }
        return Kr
      },
      TC = function(rr) {
        var Lr = rr.barGap,
          tr = rr.barCategoryGap,
          pr = rr.bandSize,
          sr = rr.sizeList,
          Kr = void 0 === sr ? [] : sr,
          Cr = rr.maxBarSize,
          br = Kr.length;
        if (br < 1) return null;
        var kr, Sr = (0, xC.j)(Lr, pr, 0, !0),
          Rr = [];
        if (Kr[0].barSize === +Kr[0].barSize) {
          var Nr = !1,
            yr = pr / br,
            qr = Kr.reduce((function(rr, Lr) {
              return rr + Lr.barSize || 0
            }), 0);
          (qr += (br - 1) * Sr) >= pr && (qr -= (br - 1) * Sr, Sr = 0), qr >= pr && yr > 0 && (Nr = !0, qr = br * (yr *= .9));
          var Br = {
            offset: ((pr - qr) / 2 | 0) - Sr,
            size: 0
          };
          kr = Kr.reduce((function(rr, Lr) {
            var tr = {
                item: Lr.item,
                position: {
                  offset: Br.offset + Br.size + Sr,
                  size: Nr ? yr : Lr.barSize
                }
              },
              pr = [].concat(lC(rr), [tr]);
            return Br = pr[pr.length - 1].position, Lr.stackList && Lr.stackList.length && Lr.stackList.forEach((function(rr) {
              pr.push({
                item: rr,
                position: Br
              })
            })), pr
          }), Rr)
        } else {
          var ar = (0, xC.j)(tr, pr, 0, !0);
          pr - 2 * ar - (br - 1) * Sr <= 0 && (Sr = 0);
          var er = (pr - 2 * ar - (br - 1) * Sr) / br;
          er > 1 && (er >>= 0);
          var Zr = Cr === +Cr ? Math.min(er, Cr) : er;
          kr = Kr.reduce((function(rr, Lr, tr) {
            var pr = [].concat(lC(rr), [{
              item: Lr.item,
              position: {
                offset: ar + (er + Sr) * tr + (er - Zr) / 2,
                size: Zr
              }
            }]);
            return Lr.stackList && Lr.stackList.length && Lr.stackList.forEach((function(rr) {
              pr.push({
                item: rr,
                position: pr[pr.length - 1].position
              })
            })), pr
          }), Rr)
        }
        return kr
      },
      JC = function(rr, Lr, tr, pr) {
        var sr = tr.children,
          Kr = tr.width,
          Cr = tr.margin,
          br = Kr - (Cr.left || 0) - (Cr.right || 0),
          kr = (0, gC.b)({
            children: sr,
            legendWidth: br
          });
        if (kr) {
          var Sr = pr || {},
            Rr = Sr.width,
            Nr = Sr.height,
            yr = kr.align,
            qr = kr.verticalAlign,
            Br = kr.layout;
          if (("vertical" === Br || "horizontal" === Br && "middle" === qr) && "center" !== yr && (0, xC.w)(rr[yr])) return HC(HC({}, rr), {}, EC({}, yr, rr[yr] + (Rr || 0)));
          if (("horizontal" === Br || "vertical" === Br && "center" === yr) && "middle" !== qr && (0, xC.w)(rr[qr])) return HC(HC({}, rr), {}, EC({}, qr, rr[qr] + (Nr || 0)))
        }
        return rr
      },
      WC = function(rr, Lr, tr, pr, sr) {
        var Kr = Lr.props.children,
          Cr = (0, jC.g)(Kr, wC.b).filter((function(rr) {
            return function(rr, Lr, tr) {
              return !!EK()(Lr) || ("horizontal" === rr ? "yAxis" === Lr : "vertical" === rr || "x" === tr ? "xAxis" === Lr : "y" !== tr || "yAxis" === Lr)
            }(pr, sr, rr.props.direction)
          }));
        if (Cr && Cr.length) {
          var br = Cr.map((function(rr) {
            return rr.props.dataKey
          }));
          return rr.reduce((function(rr, Lr) {
            var pr = YC(Lr, tr);
            if (EK()(pr)) return rr;
            var sr = Array.isArray(pr) ? [uK()(pr), lK()(pr)] : [pr, pr],
              Kr = br.reduce((function(rr, tr) {
                var pr = YC(Lr, tr, 0),
                  Kr = sr[0] - Math.abs(Array.isArray(pr) ? pr[0] : pr),
                  Cr = sr[1] + Math.abs(Array.isArray(pr) ? pr[1] : pr);
                return [Math.min(Kr, rr[0]), Math.max(Cr, rr[1])]
              }), [1 / 0, -1 / 0]);
            return [Math.min(Kr[0], rr[0]), Math.max(Kr[1], rr[1])]
          }), [1 / 0, -1 / 0])
        }
        return null
      },
      PC = function(rr, Lr, tr, pr, sr) {
        var Kr = Lr.map((function(Lr) {
          return WC(rr, Lr, tr, sr, pr)
        })).filter((function(rr) {
          return !EK()(rr)
        }));
        return Kr && Kr.length ? Kr.reduce((function(rr, Lr) {
          return [Math.min(rr[0], Lr[0]), Math.max(rr[1], Lr[1])]
        }), [1 / 0, -1 / 0]) : null
      },
      oC = function(rr, Lr, tr, pr, sr) {
        var Kr = Lr.map((function(Lr) {
          var Kr = Lr.props.dataKey;
          return "number" === tr && Kr && WC(rr, Lr, Kr, pr) || FC(rr, Kr, tr, sr)
        }));
        if ("number" === tr) return Kr.reduce((function(rr, Lr) {
          return [Math.min(rr[0], Lr[0]), Math.max(rr[1], Lr[1])]
        }), [1 / 0, -1 / 0]);
        var Cr = {};
        return Kr.reduce((function(rr, Lr) {
          for (var tr = 0, pr = Lr.length; tr < pr; tr++) Cr[Lr[tr]] || (Cr[Lr[tr]] = !0, rr.push(Lr[tr]));
          return rr
        }), [])
      },
      OC = function(rr, Lr) {
        return "horizontal" === rr && "xAxis" === Lr || "vertical" === rr && "yAxis" === Lr || "centric" === rr && "angleAxis" === Lr || "radial" === rr && "radiusAxis" === Lr
      },
      AC = function(rr, Lr, tr, pr) {
        if (pr) return rr.map((function(rr) {
          return rr.coordinate
        }));
        var sr, Kr, Cr = rr.map((function(rr) {
          return rr.coordinate === Lr && (sr = !0), rr.coordinate === tr && (Kr = !0), rr.coordinate
        }));
        return sr || Cr.push(Lr), Kr || Cr.push(tr), Cr
      },
      dC = function(rr, Lr, tr) {
        if (!rr) return null;
        var pr = rr.scale,
          sr = rr.duplicateDomain,
          Kr = rr.type,
          Cr = rr.range,
          br = "scaleBand" === rr.realScaleType ? pr.bandwidth() / 2 : 2,
          kr = (Lr || tr) && "category" === Kr && pr.bandwidth ? pr.bandwidth() / br : 0;
        return kr = "angleAxis" === rr.axisType && (null === Cr || void 0 === Cr ? void 0 : Cr.length) >= 2 ? 2 * (0, xC.A)(Cr[0] - Cr[1]) * kr : kr, Lr && (rr.ticks || rr.niceTicks) ? (rr.ticks || rr.niceTicks).map((function(rr) {
          var Lr = sr ? sr.indexOf(rr) : rr;
          return {
            coordinate: pr(Lr) + kr,
            value: rr,
            offset: kr
          }
        })).filter((function(rr) {
          return !oK()(rr.coordinate)
        })) : rr.isCategorical && rr.categoricalDomain ? rr.categoricalDomain.map((function(rr, Lr) {
          return {
            coordinate: pr(rr) + kr,
            value: rr,
            index: Lr,
            offset: kr
          }
        })) : pr.ticks && !tr ? pr.ticks(rr.tickCount).map((function(rr) {
          return {
            coordinate: pr(rr) + kr,
            value: rr,
            offset: kr
          }
        })) : pr.domain().map((function(rr, Lr) {
          return {
            coordinate: pr(rr) + kr,
            value: sr ? sr[rr] : rr,
            index: Lr,
            offset: kr
          }
        }))
      },
      IC = new WeakMap,
      XC = function(rr, Lr) {
        if ("function" !== typeof Lr) return rr;
        IC.has(rr) || IC.set(rr, new WeakMap);
        var tr = IC.get(rr);
        if (tr.has(Lr)) return tr.get(Lr);
        var pr = function() {
          rr.apply(void 0, arguments), Lr.apply(void 0, arguments)
        };
        return tr.set(Lr, pr), pr
      },
      MC = function(rr, Lr, tr) {
        var Kr = rr.scale,
          Cr = rr.type,
          br = rr.layout,
          kr = rr.axisType;
        if ("auto" === Kr) return "radial" === br && "radiusAxis" === kr ? {
          scale: sr.c(),
          realScaleType: "band"
        } : "radial" === br && "angleAxis" === kr ? {
          scale: mL(),
          realScaleType: "linear"
        } : "category" === Cr && Lr && (Lr.indexOf("LineChart") >= 0 || Lr.indexOf("AreaChart") >= 0 || Lr.indexOf("ComposedChart") >= 0 && !tr) ? {
          scale: sr.f(),
          realScaleType: "point"
        } : "category" === Cr ? {
          scale: sr.c(),
          realScaleType: "band"
        } : {
          scale: mL(),
          realScaleType: "linear"
        };
        if (nK()(Kr)) {
          var Sr = "scale".concat(AK()(Kr));
          return {
            scale: (pr[Sr] || sr.f)(),
            realScaleType: pr[Sr] ? Sr : "point"
          }
        }
        return FK()(Kr) ? {
          scale: Kr
        } : {
          scale: sr.f(),
          realScaleType: "point"
        }
      },
      hC = 1e-4,
      mC = function(rr) {
        var Lr = rr.domain();
        if (Lr && !(Lr.length <= 2)) {
          var tr = Lr.length,
            pr = rr.range(),
            sr = Math.min(pr[0], pr[1]) - hC,
            Kr = Math.max(pr[0], pr[1]) + hC,
            Cr = rr(Lr[0]),
            br = rr(Lr[tr - 1]);
          (Cr < sr || Cr > Kr || br < sr || br > Kr) && rr.domain([Lr[0], Lr[tr - 1]])
        }
      },
      GC = function(rr, Lr) {
        if (!rr) return null;
        for (var tr = 0, pr = rr.length; tr < pr; tr++)
          if (rr[tr].item === Lr) return rr[tr].position;
        return null
      },
      QC = function(rr, Lr) {
        if (!Lr || 2 !== Lr.length || !(0, xC.w)(Lr[0]) || !(0, xC.w)(Lr[1])) return rr;
        var tr = Math.min(Lr[0], Lr[1]),
          pr = Math.max(Lr[0], Lr[1]),
          sr = [rr[0], rr[1]];
        return (!(0, xC.w)(rr[0]) || rr[0] < tr) && (sr[0] = tr), (!(0, xC.w)(rr[1]) || rr[1] > pr) && (sr[1] = pr), sr[0] > pr && (sr[0] = pr), sr[1] < tr && (sr[1] = tr), sr
      },
      VC = {
        sign: function(rr) {
          var Lr = rr.length;
          if (!(Lr <= 0))
            for (var tr = 0, pr = rr[0].length; tr < pr; ++tr)
              for (var sr = 0, Kr = 0, Cr = 0; Cr < Lr; ++Cr) {
                var br = oK()(rr[Cr][tr][1]) ? rr[Cr][tr][0] : rr[Cr][tr][1];
                br >= 0 ? (rr[Cr][tr][0] = sr, rr[Cr][tr][1] = sr + br, sr = rr[Cr][tr][1]) : (rr[Cr][tr][0] = Kr, rr[Cr][tr][1] = Kr + br, Kr = rr[Cr][tr][1])
              }
        },
        expand: function(rr, Lr) {
          if ((pr = rr.length) > 0) {
            for (var tr, pr, sr, Kr = 0, Cr = rr[0].length; Kr < Cr; ++Kr) {
              for (sr = tr = 0; tr < pr; ++tr) sr += rr[tr][Kr][1] || 0;
              if (sr)
                for (tr = 0; tr < pr; ++tr) rr[tr][Kr][1] /= sr
            }
            ZK(rr, Lr)
          }
        },
        none: ZK,
        silhouette: function(rr, Lr) {
          if ((tr = rr.length) > 0) {
            for (var tr, pr = 0, sr = rr[Lr[0]], Kr = sr.length; pr < Kr; ++pr) {
              for (var Cr = 0, br = 0; Cr < tr; ++Cr) br += rr[Cr][pr][1] || 0;
              sr[pr][1] += sr[pr][0] = -br / 2
            }
            ZK(rr, Lr)
          }
        },
        wiggle: function(rr, Lr) {
          if ((sr = rr.length) > 0 && (pr = (tr = rr[Lr[0]]).length) > 0) {
            for (var tr, pr, sr, Kr = 0, Cr = 1; Cr < pr; ++Cr) {
              for (var br = 0, kr = 0, Sr = 0; br < sr; ++br) {
                for (var Rr = rr[Lr[br]], Nr = Rr[Cr][1] || 0, yr = (Nr - (Rr[Cr - 1][1] || 0)) / 2, qr = 0; qr < br; ++qr) {
                  var Br = rr[Lr[qr]];
                  yr += (Br[Cr][1] || 0) - (Br[Cr - 1][1] || 0)
                }
                kr += Nr, Sr += yr * Nr
              }
              tr[Cr - 1][1] += tr[Cr - 1][0] = Kr, kr && (Kr -= Sr / kr)
            }
            tr[Cr - 1][1] += tr[Cr - 1][0] = Kr, ZK(rr, Lr)
          }
        },
        positive: function(rr) {
          var Lr = rr.length;
          if (!(Lr <= 0))
            for (var tr = 0, pr = rr[0].length; tr < pr; ++tr)
              for (var sr = 0, Kr = 0; Kr < Lr; ++Kr) {
                var Cr = oK()(rr[Kr][tr][1]) ? rr[Kr][tr][0] : rr[Kr][tr][1];
                Cr >= 0 ? (rr[Kr][tr][0] = sr, rr[Kr][tr][1] = sr + Cr, sr = rr[Kr][tr][1]) : (rr[Kr][tr][0] = 0, rr[Kr][tr][1] = 0)
              }
        }
      },
      zC = function(rr, Lr, tr) {
        var pr = Lr.map((function(rr) {
            return rr.props.dataKey
          })),
          sr = VC[tr],
          Kr = function() {
            var rr = (0, wK.c)([]),
              Lr = xK,
              tr = ZK,
              pr = jK;

            function sr(sr) {
              var Kr, Cr, br = Array.from(rr.apply(this, arguments), gK),
                kr = br.length,
                Sr = -1;
              for (const rr of sr)
                for (Kr = 0, ++Sr; Kr < kr; ++Kr)(br[Kr][Sr] = [0, +pr(rr, br[Kr].key, Sr, sr)]).data = rr;
              for (Kr = 0, Cr = (0, vK.b)(Lr(br)); Kr < kr; ++Kr) br[Cr[Kr]].index = Kr;
              return tr(br, Cr), br
            }
            return sr.keys = function(Lr) {
              return arguments.length ? (rr = "function" === typeof Lr ? Lr : (0, wK.c)(Array.from(Lr)), sr) : rr
            }, sr.value = function(rr) {
              return arguments.length ? (pr = "function" === typeof rr ? rr : (0, wK.c)(+rr), sr) : pr
            }, sr.order = function(rr) {
              return arguments.length ? (Lr = null == rr ? xK : "function" === typeof rr ? rr : (0, wK.c)(Array.from(rr)), sr) : Lr
            }, sr.offset = function(rr) {
              return arguments.length ? (tr = null == rr ? ZK : rr, sr) : tr
            }, sr
          }().keys(pr).value((function(rr, Lr) {
            return +YC(rr, Lr, 0)
          })).order(xK).offset(sr);
        return Kr(rr)
      },
      UC = function(rr, Lr, tr, pr, sr, Kr) {
        if (!rr) return null;
        var Cr = (Kr ? Lr.reverse() : Lr).reduce((function(rr, Lr) {
          var sr, Kr = null !== (sr = Lr.type) && void 0 !== sr && sr.defaultProps ? HC(HC({}, Lr.type.defaultProps), Lr.props) : Lr.props,
            Cr = Kr.stackId;
          if (Kr.hide) return rr;
          var br = Kr[tr],
            kr = rr[br] || {
              hasStack: !1,
              stackGroups: {}
            };
          if ((0, xC.t)(Cr)) {
            var Sr = kr.stackGroups[Cr] || {
              numericAxisId: tr,
              cateAxisId: pr,
              items: []
            };
            Sr.items.push(Lr), kr.hasStack = !0, kr.stackGroups[Cr] = Sr
          } else kr.stackGroups[(0, xC.D)("_stackId_")] = {
            numericAxisId: tr,
            cateAxisId: pr,
            items: [Lr]
          };
          return HC(HC({}, rr), {}, EC({}, br, kr))
        }), {});
        return Object.keys(Cr).reduce((function(Lr, Kr) {
          var br = Cr[Kr];
          if (br.hasStack) {
            br.stackGroups = Object.keys(br.stackGroups).reduce((function(Lr, Kr) {
              var Cr = br.stackGroups[Kr];
              return HC(HC({}, Lr), {}, EC({}, Kr, {
                numericAxisId: tr,
                cateAxisId: pr,
                items: Cr.items,
                stackedData: zC(rr, Cr.items, sr)
              }))
            }), {})
          }
          return HC(HC({}, Lr), {}, EC({}, Kr, br))
        }), {})
      },
      rb = function(rr, Lr) {
        var tr = Lr.realScaleType,
          pr = Lr.type,
          sr = Lr.tickCount,
          Kr = Lr.originalDomain,
          Cr = Lr.allowDecimals,
          br = tr || Lr.scale;
        if ("auto" !== br && "linear" !== br) return null;
        if (sr && "number" === pr && Kr && ("auto" === Kr[0] || "auto" === Kr[1])) {
          var kr = rr.domain();
          if (!kr.length) return null;
          var Sr = ZC(kr, sr, Cr);
          return rr.domain([uK()(Sr), lK()(Sr)]), {
            niceTicks: Sr
          }
        }
        if (sr && "number" === pr) {
          var Rr = rr.domain();
          return {
            niceTicks: vC(Rr, sr, Cr)
          }
        }
        return null
      };

    function Lb(rr) {
      var Lr = rr.axis,
        tr = rr.ticks,
        pr = rr.bandSize,
        sr = rr.entry,
        Kr = rr.index,
        Cr = rr.dataKey;
      if ("category" === Lr.type) {
        if (!Lr.allowDuplicatedCategory && Lr.dataKey && !EK()(sr[Lr.dataKey])) {
          var br = (0, xC.c)(tr, "value", sr[Lr.dataKey]);
          if (br) return br.coordinate + pr / 2
        }
        return tr[Kr] ? tr[Kr].coordinate + pr / 2 : null
      }
      var kr = YC(sr, EK()(Cr) ? Lr.dataKey : Cr);
      return EK()(kr) ? null : Lr.scale(kr)
    }
    var tb = function(rr) {
        var Lr = rr.axis,
          tr = rr.ticks,
          pr = rr.offset,
          sr = rr.bandSize,
          Kr = rr.entry,
          Cr = rr.index;
        if ("category" === Lr.type) return tr[Cr] ? tr[Cr].coordinate + pr : null;
        var br = YC(Kr, Lr.dataKey, Lr.domain[Cr]);
        return EK()(br) ? null : Lr.scale(br) - sr / 2 + pr
      },
      pb = function(rr) {
        var Lr = rr.numericAxis,
          tr = Lr.scale.domain();
        if ("number" === Lr.type) {
          var pr = Math.min(tr[0], tr[1]),
            sr = Math.max(tr[0], tr[1]);
          return pr <= 0 && sr >= 0 ? 0 : sr < 0 ? sr : pr
        }
        return tr[0]
      },
      sb = function(rr, Lr) {
        var tr, pr = (null !== (tr = rr.type) && void 0 !== tr && tr.defaultProps ? HC(HC({}, rr.type.defaultProps), rr.props) : rr.props).stackId;
        if ((0, xC.t)(pr)) {
          var sr = Lr[pr];
          if (sr) {
            var Kr = sr.items.indexOf(rr);
            return Kr >= 0 ? sr.stackedData[Kr] : null
          }
        }
        return null
      },
      Kb = function(rr, Lr, tr) {
        return Object.keys(rr).reduce((function(pr, sr) {
          var Kr = rr[sr].stackedData.reduce((function(rr, pr) {
            var sr = pr.slice(Lr, tr + 1).reduce((function(rr, Lr) {
              return [uK()(Lr.concat([rr[0]]).filter(xC.w)), lK()(Lr.concat([rr[1]]).filter(xC.w))]
            }), [1 / 0, -1 / 0]);
            return [Math.min(rr[0], sr[0]), Math.max(rr[1], sr[1])]
          }), [1 / 0, -1 / 0]);
          return [Math.min(Kr[0], pr[0]), Math.max(Kr[1], pr[1])]
        }), [1 / 0, -1 / 0]).map((function(rr) {
          return rr === 1 / 0 || rr === -1 / 0 ? 0 : rr
        }))
      },
      Cb = /^dataMin[\s]*-[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,
      bb = /^dataMax[\s]*\+[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,
      kb = function(rr, Lr, tr) {
        if (FK()(rr)) return rr(Lr, tr);
        if (!Array.isArray(rr)) return Lr;
        var pr = [];
        if ((0, xC.w)(rr[0])) pr[0] = tr ? rr[0] : Math.min(rr[0], Lr[0]);
        else if (Cb.test(rr[0])) {
          var sr = +Cb.exec(rr[0])[1];
          pr[0] = Lr[0] - sr
        } else FK()(rr[0]) ? pr[0] = rr[0](Lr[0]) : pr[0] = Lr[0];
        if ((0, xC.w)(rr[1])) pr[1] = tr ? rr[1] : Math.max(rr[1], Lr[1]);
        else if (bb.test(rr[1])) {
          var Kr = +bb.exec(rr[1])[1];
          pr[1] = Lr[1] + Kr
        } else FK()(rr[1]) ? pr[1] = rr[1](Lr[1]) : pr[1] = Lr[1];
        return pr
      },
      Sb = function(rr, Lr, tr) {
        if (rr && rr.scale && rr.scale.bandwidth) {
          var pr = rr.scale.bandwidth();
          if (!tr || pr > 0) return pr
        }
        if (rr && Lr && Lr.length >= 2) {
          for (var sr = MK()(Lr, (function(rr) {
              return rr.coordinate
            })), Kr = 1 / 0, Cr = 1, br = sr.length; Cr < br; Cr++) {
            var kr = sr[Cr],
              Sr = sr[Cr - 1];
            Kr = Math.min((kr.coordinate || 0) - (Sr.coordinate || 0), Kr)
          }
          return Kr === 1 / 0 ? 0 : Kr
        }
        return tr ? void 0 : 0
      },
      Rb = function(rr, Lr, tr) {
        return rr && rr.length ? IK()(rr, TK()(tr, "type.defaultProps.domain")) ? Lr : rr : Lr
      },
      Nb = function(rr, Lr) {
        var tr = rr.type.defaultProps ? HC(HC({}, rr.type.defaultProps), rr.props) : rr.props,
          pr = tr.dataKey,
          sr = tr.name,
          Kr = tr.unit,
          Cr = tr.formatter,
          br = tr.tooltipType,
          kr = tr.chartType,
          Sr = tr.hide;
        return HC(HC({}, (0, jC.e)(rr, !1)), {}, {
          dataKey: pr,
          unit: Kr,
          formatter: Cr,
          name: sr || pr,
          color: nC(rr),
          value: YC(Lr, pr),
          type: br,
          payload: Lr,
          chartType: kr,
          hide: Sr
        })
      }
  },
  7414: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => yr,
      g: () => Nr
    });
    var pr = tr(7259);

    function sr(rr) {
      return sr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, sr(rr)
    }

    function Kr(rr, Lr) {
      var tr = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var pr = Object.getOwnPropertySymbols(rr);
        Lr && (pr = pr.filter((function(Lr) {
          return Object.getOwnPropertyDescriptor(rr, Lr).enumerable
        }))), tr.push.apply(tr, pr)
      }
      return tr
    }

    function Cr(rr) {
      for (var Lr = 1; Lr < arguments.length; Lr++) {
        var tr = null != arguments[Lr] ? arguments[Lr] : {};
        Lr % 2 ? Kr(Object(tr), !0).forEach((function(Lr) {
          br(rr, Lr, tr[Lr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(tr)) : Kr(Object(tr)).forEach((function(Lr) {
          Object.defineProperty(rr, Lr, Object.getOwnPropertyDescriptor(tr, Lr))
        }))
      }
      return rr
    }

    function br(rr, Lr, tr) {
      return (Lr = function(rr) {
        var Lr = function(rr, Lr) {
          if ("object" != sr(rr) || !rr) return rr;
          var tr = rr[Symbol.toPrimitive];
          if (void 0 !== tr) {
            var pr = tr.call(rr, Lr || "default");
            if ("object" != sr(pr)) return pr;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Lr ? String : Number)(rr)
        }(rr, "string");
        return "symbol" == sr(Lr) ? Lr : Lr + ""
      }(Lr)) in rr ? Object.defineProperty(rr, Lr, {
        value: tr,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Lr] = tr, rr
    }
    var kr = {
        widthCache: {},
        cacheCount: 0
      },
      Sr = {
        position: "absolute",
        top: "-20000px",
        left: 0,
        padding: 0,
        margin: 0,
        border: "none",
        whiteSpace: "pre"
      },
      Rr = "recharts_measurement_span";
    var Nr = function(rr) {
        var Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (void 0 === rr || null === rr || pr.d.isSsr) return {
          width: 0,
          height: 0
        };
        var tr = function(rr) {
            var Lr = Cr({}, rr);
            return Object.keys(Lr).forEach((function(rr) {
              Lr[rr] || delete Lr[rr]
            })), Lr
          }(Lr),
          sr = JSON.stringify({
            text: rr,
            copyStyle: tr
          });
        if (kr.widthCache[sr]) return kr.widthCache[sr];
        try {
          var Kr = document.getElementById(Rr);
          Kr || ((Kr = document.createElement("span")).setAttribute("id", Rr), Kr.setAttribute("aria-hidden", "true"), document.body.appendChild(Kr));
          var br = Cr(Cr({}, Sr), tr);
          Object.assign(Kr.style, br), Kr.textContent = "".concat(rr);
          var Nr = Kr.getBoundingClientRect(),
            yr = {
              width: Nr.width,
              height: Nr.height
            };
          return kr.widthCache[sr] = yr, ++kr.cacheCount > 2e3 && (kr.cacheCount = 0, kr.widthCache = {}), yr
        } catch (qr) {
          return {
            width: 0,
            height: 0
          }
        }
      },
      yr = function(rr) {
        return {
          top: rr.top + window.scrollY - document.documentElement.clientTop,
          left: rr.left + window.scrollX - document.documentElement.clientLeft
        }
      }
  },
  6420: (rr, Lr, tr) => {
    tr.d(Lr, {
      A: () => qr,
      D: () => wr,
      b: () => ur,
      c: () => lr,
      e: () => jr,
      g: () => fr,
      j: () => xr,
      m: () => gr,
      o: () => cr,
      q: () => er,
      t: () => Zr,
      w: () => ar,
      x: () => Br
    });
    var pr = tr(6428),
      sr = tr.n(pr),
      Kr = tr(6434),
      Cr = tr.n(Kr),
      br = tr(6446),
      kr = tr.n(br),
      Sr = tr(6441),
      Rr = tr.n(Sr),
      Nr = tr(6685),
      yr = tr.n(Nr),
      qr = function(rr) {
        return 0 === rr ? 0 : rr > 0 ? 1 : -1
      },
      Br = function(rr) {
        return sr()(rr) && rr.indexOf("%") === rr.length - 1
      },
      ar = function(rr) {
        return Rr()(rr) && !Cr()(rr)
      },
      er = function(rr) {
        return yr()(rr)
      },
      Zr = function(rr) {
        return ar(rr) || sr()(rr)
      },
      vr = 0,
      wr = function(rr) {
        var Lr = ++vr;
        return "".concat(rr || "").concat(Lr)
      },
      xr = function(rr, Lr) {
        var tr, pr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Kr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (!ar(rr) && !sr()(rr)) return pr;
        if (Br(rr)) {
          var br = rr.indexOf("%");
          tr = Lr * parseFloat(rr.slice(0, br)) / 100
        } else tr = +rr;
        return Cr()(tr) && (tr = pr), Kr && tr > Lr && (tr = Lr), tr
      },
      jr = function(rr) {
        if (!rr) return null;
        var Lr = Object.keys(rr);
        return Lr && Lr.length ? rr[Lr[0]] : null
      },
      gr = function(rr) {
        if (!Array.isArray(rr)) return !1;
        for (var Lr = rr.length, tr = {}, pr = 0; pr < Lr; pr++) {
          if (tr[rr[pr]]) return !0;
          tr[rr[pr]] = !0
        }
        return !1
      },
      cr = function(rr, Lr) {
        return ar(rr) && ar(Lr) ? function(tr) {
          return rr + tr * (Lr - rr)
        } : function() {
          return Lr
        }
      };

    function lr(rr, Lr, tr) {
      return rr && rr.length ? rr.find((function(rr) {
        return rr && ("function" === typeof Lr ? Lr(rr) : kr()(rr, Lr)) === tr
      })) : null
    }
    var fr = function(rr) {
        if (!rr || !rr.length) return null;
        for (var Lr = rr.length, tr = 0, pr = 0, sr = 0, Kr = 0, Cr = 1 / 0, br = -1 / 0, kr = 0, Sr = 0, Rr = 0; Rr < Lr; Rr++) tr += kr = rr[Rr].cx || 0, pr += Sr = rr[Rr].cy || 0, sr += kr * Sr, Kr += kr * kr, Cr = Math.min(Cr, kr), br = Math.max(br, kr);
        var Nr = Lr * Kr !== tr * tr ? (Lr * sr - tr * pr) / (Lr * Kr - tr * tr) : 0;
        return {
          xmin: Cr,
          xmax: br,
          a: Nr,
          b: (pr - Nr * tr) / Lr
        }
      },
      ur = function(rr, Lr) {
        return ar(rr) && ar(Lr) ? rr - Lr : sr()(rr) && sr()(Lr) ? rr.localeCompare(Lr) : rr instanceof Date && Lr instanceof Date ? rr.getTime() - Lr.getTime() : String(rr).localeCompare(String(Lr))
      }
  },
  7259: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => pr
    });
    var pr = {
      isSsr: !("undefined" !== typeof window && window.document && window.document.createElement && window.setTimeout),
      get: function(rr) {
        return pr[rr]
      },
      set: function(rr, Lr) {
        if ("string" === typeof rr) pr[rr] = Lr;
        else {
          var tr = Object.keys(rr);
          tr && tr.length && tr.forEach((function(Lr) {
            pr[Lr] = rr[Lr]
          }))
        }
      }
    }
  },
  7516: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => pr
    });
    var pr = function(rr, Lr) {
      var tr = rr.alwaysShow,
        pr = rr.ifOverflow;
      return tr && (pr = "extendDomain"), pr === Lr
    }
  },
  6694: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => pr
    });
    var pr = function(rr, Lr) {
      for (var tr = arguments.length, pr = new Array(tr > 2 ? tr - 2 : 0), sr = 2; sr < tr; sr++) pr[sr - 2] = arguments[sr]
    }
  },
  7513: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => br,
      h: () => yr,
      i: () => Sr
    });
    tr(6685), tr(72), tr(6541);

    function pr(rr) {
      return pr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, pr(rr)
    }

    function sr(rr, Lr) {
      var tr = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var pr = Object.getOwnPropertySymbols(rr);
        Lr && (pr = pr.filter((function(Lr) {
          return Object.getOwnPropertyDescriptor(rr, Lr).enumerable
        }))), tr.push.apply(tr, pr)
      }
      return tr
    }

    function Kr(rr) {
      for (var Lr = 1; Lr < arguments.length; Lr++) {
        var tr = null != arguments[Lr] ? arguments[Lr] : {};
        Lr % 2 ? sr(Object(tr), !0).forEach((function(Lr) {
          Cr(rr, Lr, tr[Lr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(tr)) : sr(Object(tr)).forEach((function(Lr) {
          Object.defineProperty(rr, Lr, Object.getOwnPropertyDescriptor(tr, Lr))
        }))
      }
      return rr
    }

    function Cr(rr, Lr, tr) {
      return (Lr = function(rr) {
        var Lr = function(rr, Lr) {
          if ("object" != pr(rr) || !rr) return rr;
          var tr = rr[Symbol.toPrimitive];
          if (void 0 !== tr) {
            var sr = tr.call(rr, Lr || "default");
            if ("object" != pr(sr)) return sr;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Lr ? String : Number)(rr)
        }(rr, "string");
        return "symbol" == pr(Lr) ? Lr : Lr + ""
      }(Lr)) in rr ? Object.defineProperty(rr, Lr, {
        value: tr,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Lr] = tr, rr
    }
    var br = Math.PI / 180,
      kr = function(rr) {
        return 180 * rr / Math.PI
      },
      Sr = function(rr, Lr, tr, pr) {
        return {
          x: rr + Math.cos(-br * pr) * tr,
          y: Lr + Math.sin(-br * pr) * tr
        }
      },
      Rr = function(rr, Lr) {
        var tr = rr.x,
          pr = rr.y,
          sr = Lr.cx,
          Kr = Lr.cy,
          Cr = function(rr, Lr) {
            var tr = rr.x,
              pr = rr.y,
              sr = Lr.x,
              Kr = Lr.y;
            return Math.sqrt(Math.pow(tr - sr, 2) + Math.pow(pr - Kr, 2))
          }({
            x: tr,
            y: pr
          }, {
            x: sr,
            y: Kr
          });
        if (Cr <= 0) return {
          radius: Cr
        };
        var br = (tr - sr) / Cr,
          Sr = Math.acos(br);
        return pr > Kr && (Sr = 2 * Math.PI - Sr), {
          radius: Cr,
          angle: kr(Sr),
          angleInRadian: Sr
        }
      },
      Nr = function(rr, Lr) {
        var tr = Lr.startAngle,
          pr = Lr.endAngle,
          sr = Math.floor(tr / 360),
          Kr = Math.floor(pr / 360);
        return rr + 360 * Math.min(sr, Kr)
      },
      yr = function(rr, Lr) {
        var tr = rr.x,
          pr = rr.y,
          sr = Rr({
            x: tr,
            y: pr
          }, Lr),
          Cr = sr.radius,
          br = sr.angle,
          kr = Lr.innerRadius,
          Sr = Lr.outerRadius;
        if (Cr < kr || Cr > Sr) return !1;
        if (0 === Cr) return !0;
        var yr, qr = function(rr) {
            var Lr = rr.startAngle,
              tr = rr.endAngle,
              pr = Math.floor(Lr / 360),
              sr = Math.floor(tr / 360),
              Kr = Math.min(pr, sr);
            return {
              startAngle: Lr - 360 * Kr,
              endAngle: tr - 360 * Kr
            }
          }(Lr),
          Br = qr.startAngle,
          ar = qr.endAngle,
          er = br;
        if (Br <= ar) {
          for (; er > ar;) er -= 360;
          for (; er < Br;) er += 360;
          yr = er >= Br && er <= ar
        } else {
          for (; er > Br;) er -= 360;
          for (; er < ar;) er += 360;
          yr = er >= ar && er <= Br
        }
        return yr ? Kr(Kr({}, Lr), {}, {
          radius: Cr,
          angle: Nr(er, Lr)
        }) : null
      }
  },
  6701: (rr, Lr, tr) => {
    tr.d(Lr, {
      B: () => Yr,
      e: () => Dr,
      g: () => Hr,
      k: () => Er,
      l: () => cr,
      o: () => Pr,
      s: () => nr,
      v: () => Tr,
      w: () => or,
      x: () => Wr
    });
    var pr = tr(6446),
      sr = tr.n(pr),
      Kr = tr(6685),
      Cr = tr.n(Kr),
      br = tr(6428),
      kr = tr.n(br),
      Sr = tr(6541),
      Rr = tr.n(Sr),
      Nr = tr(6354),
      yr = tr.n(Nr),
      qr = tr(72),
      Br = tr(6709),
      ar = tr(6420),
      er = tr(6718),
      Zr = tr(6726),
      vr = ["children"],
      wr = ["children"];

    function xr(rr, Lr) {
      if (null == rr) return {};
      var tr, pr, sr = function(rr, Lr) {
        if (null == rr) return {};
        var tr = {};
        for (var pr in rr)
          if (Object.prototype.hasOwnProperty.call(rr, pr)) {
            if (Lr.indexOf(pr) >= 0) continue;
            tr[pr] = rr[pr]
          } return tr
      }(rr, Lr);
      if (Object.getOwnPropertySymbols) {
        var Kr = Object.getOwnPropertySymbols(rr);
        for (pr = 0; pr < Kr.length; pr++) tr = Kr[pr], Lr.indexOf(tr) >= 0 || Object.prototype.propertyIsEnumerable.call(rr, tr) && (sr[tr] = rr[tr])
      }
      return sr
    }

    function jr(rr) {
      return jr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, jr(rr)
    }
    var gr = {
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
      cr = function(rr) {
        return "string" === typeof rr ? rr : rr ? rr.displayName || rr.name || "Component" : ""
      },
      lr = null,
      fr = null,
      ur = function rr(Lr) {
        if (Lr === lr && Array.isArray(fr)) return fr;
        var tr = [];
        return qr.Children.forEach(Lr, (function(Lr) {
          Cr()(Lr) || ((0, Br.isFragment)(Lr) ? tr = tr.concat(rr(Lr.props.children)) : tr.push(Lr))
        })), fr = tr, lr = Lr, tr
      };

    function Hr(rr, Lr) {
      var tr = [],
        pr = [];
      return pr = Array.isArray(Lr) ? Lr.map((function(rr) {
        return cr(rr)
      })) : [cr(Lr)], ur(rr).forEach((function(rr) {
        var Lr = sr()(rr, "type.displayName") || sr()(rr, "type.name"); - 1 !== pr.indexOf(Lr) && tr.push(rr)
      })), tr
    }

    function Er(rr, Lr) {
      var tr = Hr(rr, Lr);
      return tr && tr[0]
    }
    var Yr = function(rr) {
        if (!rr || !rr.props) return !1;
        var Lr = rr.props,
          tr = Lr.width,
          pr = Lr.height;
        return !(!(0, ar.w)(tr) || tr <= 0 || !(0, ar.w)(pr) || pr <= 0)
      },
      Fr = ["a", "altGlyph", "altGlyphDef", "altGlyphItem", "animate", "animateColor", "animateMotion", "animateTransform", "circle", "clipPath", "color-profile", "cursor", "defs", "desc", "ellipse", "feBlend", "feColormatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence", "filter", "font", "font-face", "font-face-format", "font-face-name", "font-face-url", "foreignObject", "g", "glyph", "glyphRef", "hkern", "image", "line", "lineGradient", "marker", "mask", "metadata", "missing-glyph", "mpath", "path", "pattern", "polygon", "polyline", "radialGradient", "rect", "script", "set", "stop", "style", "svg", "switch", "symbol", "text", "textPath", "title", "tref", "tspan", "use", "view", "vkern"],
      ir = function(rr) {
        return rr && rr.type && kr()(rr.type) && Fr.indexOf(rr.type) >= 0
      },
      nr = function(rr) {
        return rr && "object" === jr(rr) && "clipDot" in rr
      },
      Dr = function(rr, Lr, tr) {
        if (!rr || "function" === typeof rr || "boolean" === typeof rr) return null;
        var pr = rr;
        if ((0, qr.isValidElement)(rr) && (pr = rr.props), !yr()(pr)) return null;
        var sr = {};
        return Object.keys(pr).forEach((function(rr) {
          var Kr;
          (function(rr, Lr, tr, pr) {
            var sr, Kr = null !== (sr = null === Zr.f || void 0 === Zr.f ? void 0 : Zr.f[pr]) && void 0 !== sr ? sr : [];
            return Lr.startsWith("data-") || !Rr()(rr) && (pr && Kr.includes(Lr) || Zr.g.includes(Lr)) || tr && Zr.e.includes(Lr)
          })(null === (Kr = pr) || void 0 === Kr ? void 0 : Kr[rr], rr, Lr, tr) && (sr[rr] = pr[rr])
        })), sr
      },
      Tr = function rr(Lr, tr) {
        if (Lr === tr) return !0;
        var pr = qr.Children.count(Lr);
        if (pr !== qr.Children.count(tr)) return !1;
        if (0 === pr) return !0;
        if (1 === pr) return Jr(Array.isArray(Lr) ? Lr[0] : Lr, Array.isArray(tr) ? tr[0] : tr);
        for (var sr = 0; sr < pr; sr++) {
          var Kr = Lr[sr],
            Cr = tr[sr];
          if (Array.isArray(Kr) || Array.isArray(Cr)) {
            if (!rr(Kr, Cr)) return !1
          } else if (!Jr(Kr, Cr)) return !1
        }
        return !0
      },
      Jr = function(rr, Lr) {
        if (Cr()(rr) && Cr()(Lr)) return !0;
        if (!Cr()(rr) && !Cr()(Lr)) {
          var tr = rr.props || {},
            pr = tr.children,
            sr = xr(tr, vr),
            Kr = Lr.props || {},
            br = Kr.children,
            kr = xr(Kr, wr);
          return pr && br ? (0, er.c)(sr, kr) && Tr(pr, br) : !pr && !br && (0, er.c)(sr, kr)
        }
        return !1
      },
      Wr = function(rr, Lr) {
        var tr = [],
          pr = {};
        return ur(rr).forEach((function(rr, sr) {
          if (ir(rr)) tr.push(rr);
          else if (rr) {
            var Kr = cr(rr.type),
              Cr = Lr[Kr] || {},
              br = Cr.handler,
              kr = Cr.once;
            if (br && (!kr || !pr[Kr])) {
              var Sr = br(rr, Kr, sr);
              tr.push(Sr), pr[Kr] = !0
            }
          }
        })), tr
      },
      Pr = function(rr) {
        var Lr = rr && rr.type;
        return Lr && gr[Lr] ? gr[Lr] : null
      },
      or = function(rr, Lr) {
        return ur(Lr).indexOf(rr)
      }
  },
  6718: (rr, Lr, tr) => {
    function pr(rr, Lr) {
      for (var tr in rr)
        if ({}.hasOwnProperty.call(rr, tr) && (!{}.hasOwnProperty.call(Lr, tr) || rr[tr] !== Lr[tr])) return !1;
      for (var pr in Lr)
        if ({}.hasOwnProperty.call(Lr, pr) && !{}.hasOwnProperty.call(rr, pr)) return !1;
      return !0
    }
    tr.d(Lr, {
      c: () => pr
    })
  },
  7496: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Rr
    });
    var pr = tr(7325),
      sr = tr(7422),
      Kr = tr(6701);

    function Cr(rr) {
      return Cr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, Cr(rr)
    }

    function br(rr, Lr) {
      var tr = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var pr = Object.getOwnPropertySymbols(rr);
        Lr && (pr = pr.filter((function(Lr) {
          return Object.getOwnPropertyDescriptor(rr, Lr).enumerable
        }))), tr.push.apply(tr, pr)
      }
      return tr
    }

    function kr(rr) {
      for (var Lr = 1; Lr < arguments.length; Lr++) {
        var tr = null != arguments[Lr] ? arguments[Lr] : {};
        Lr % 2 ? br(Object(tr), !0).forEach((function(Lr) {
          Sr(rr, Lr, tr[Lr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(tr)) : br(Object(tr)).forEach((function(Lr) {
          Object.defineProperty(rr, Lr, Object.getOwnPropertyDescriptor(tr, Lr))
        }))
      }
      return rr
    }

    function Sr(rr, Lr, tr) {
      return (Lr = function(rr) {
        var Lr = function(rr, Lr) {
          if ("object" != Cr(rr) || !rr) return rr;
          var tr = rr[Symbol.toPrimitive];
          if (void 0 !== tr) {
            var pr = tr.call(rr, Lr || "default");
            if ("object" != Cr(pr)) return pr;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Lr ? String : Number)(rr)
        }(rr, "string");
        return "symbol" == Cr(Lr) ? Lr : Lr + ""
      }(Lr)) in rr ? Object.defineProperty(rr, Lr, {
        value: tr,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Lr] = tr, rr
    }
    var Rr = function(rr) {
      var Lr = rr.children,
        tr = rr.formattedGraphicalItems,
        Cr = rr.legendWidth,
        br = rr.legendContent,
        Sr = (0, Kr.k)(Lr, pr.e);
      if (!Sr) return null;
      var Rr, Nr = pr.e.defaultProps,
        yr = void 0 !== Nr ? kr(kr({}, Nr), Sr.props) : {};
      return Rr = Sr.props && Sr.props.payload ? Sr.props && Sr.props.payload : "children" === br ? (tr || []).reduce((function(rr, Lr) {
        var tr = Lr.item,
          pr = Lr.props,
          sr = pr.sectors || pr.data || [];
        return rr.concat(sr.map((function(rr) {
          return {
            type: Sr.props.iconType || tr.props.legendType,
            value: rr.name,
            color: rr.fill,
            payload: rr
          }
        })))
      }), []) : (tr || []).map((function(rr) {
        var Lr = rr.item,
          tr = Lr.type.defaultProps,
          pr = void 0 !== tr ? kr(kr({}, tr), Lr.props) : {},
          Kr = pr.dataKey,
          Cr = pr.name,
          br = pr.legendType;
        return {
          inactive: pr.hide,
          dataKey: Kr,
          type: yr.iconType || br || "square",
          color: (0, sr.W)(Lr),
          value: Cr || Kr,
          payload: pr
        }
      })), kr(kr(kr({}, yr), pr.e.getWithHeight(Sr, Cr)), {}, {
        payload: Rr,
        item: Sr
      })
    }
  },
  7268: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => br
    });
    var pr = tr(7273),
      sr = tr.n(pr),
      Kr = tr(6541),
      Cr = tr.n(Kr);

    function br(rr, Lr, tr) {
      return !0 === Lr ? sr()(rr, tr) : Cr()(Lr) ? sr()(rr, Lr) : rr
    }
  },
  6726: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Rr,
      f: () => Sr,
      g: () => br,
      i: () => Nr,
      l: () => yr
    });
    var pr = tr(72),
      sr = tr(6354),
      Kr = tr.n(sr);

    function Cr(rr) {
      return Cr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, Cr(rr)
    }
    var br = ["aria-activedescendant", "aria-atomic", "aria-autocomplete", "aria-busy", "aria-checked", "aria-colcount", "aria-colindex", "aria-colspan", "aria-controls", "aria-current", "aria-describedby", "aria-details", "aria-disabled", "aria-errormessage", "aria-expanded", "aria-flowto", "aria-haspopup", "aria-hidden", "aria-invalid", "aria-keyshortcuts", "aria-label", "aria-labelledby", "aria-level", "aria-live", "aria-modal", "aria-multiline", "aria-multiselectable", "aria-orientation", "aria-owns", "aria-placeholder", "aria-posinset", "aria-pressed", "aria-readonly", "aria-relevant", "aria-required", "aria-roledescription", "aria-rowcount", "aria-rowindex", "aria-rowspan", "aria-selected", "aria-setsize", "aria-sort", "aria-valuemax", "aria-valuemin", "aria-valuenow", "aria-valuetext", "className", "color", "height", "id", "lang", "max", "media", "method", "min", "name", "style", "target", "width", "role", "tabIndex", "accentHeight", "accumulate", "additive", "alignmentBaseline", "allowReorder", "alphabetic", "amplitude", "arabicForm", "ascent", "attributeName", "attributeType", "autoReverse", "azimuth", "baseFrequency", "baselineShift", "baseProfile", "bbox", "FN", "bias", "by", "calcMode", "capHeight", "clip", "clipPath", "clipPathUnits", "clipRule", "colorInterpolation", "colorInterpolationFilters", "colorProfile", "colorRendering", "contentScriptType", "contentStyleType", "cursor", "cx", "cy", "d", "decelerate", "descent", "diffuseConstant", "direction", "display", "divisor", "dominantBaseline", "dur", "dx", "dy", "edgeMode", "elevation", "enableBackground", "end", "exponent", "externalResourcesRequired", "fill", "fillOpacity", "fillRule", "filter", "filterRes", "filterUnits", "floodColor", "floodOpacity", "focusable", "fontFamily", "fontSize", "fontSizeAdjust", "fontStretch", "fontStyle", "fontVariant", "fontWeight", "format", "from", "fx", "fy", "g1", "g2", "glyphName", "glyphOrientationHorizontal", "glyphOrientationVertical", "glyphRef", "gradientTransform", "gradientUnits", "hanging", "horizAdvX", "horizOriginX", "href", "ideographic", "imageRendering", "in2", "in", "intercept", "k1", "k2", "k3", "k4", "k", "kernelMatrix", "kernelUnitLength", "kerning", "keyPoints", "keySplines", "keyTimes", "lengthAdjust", "letterSpacing", "lightingColor", "limitingConeAngle", "local", "markerEnd", "markerHeight", "markerMid", "markerStart", "markerUnits", "markerWidth", "mask", "maskContentUnits", "maskUnits", "mathematical", "mode", "numOctaves", "offset", "opacity", "operator", "order", "orient", "orientation", "origin", "overflow", "overlinePosition", "overlineThickness", "paintOrder", "panose1", "pathLength", "patternContentUnits", "patternTransform", "patternUnits", "pointerEvents", "pointsAtX", "pointsAtY", "pointsAtZ", "preserveAlpha", "preserveAspectRatio", "primitiveUnits", "r", "radius", "refX", "refY", "renderingIntent", "repeatCount", "repeatDur", "requiredExtensions", "requiredFeatures", "restart", "result", "rotate", "rx", "ry", "seed", "shapeRendering", "slope", "spacing", "specularConstant", "specularExponent", "speed", "spreadMethod", "startOffset", "stdDeviation", "stemh", "stemv", "stitchTiles", "stopColor", "stopOpacity", "strikethroughPosition", "strikethroughThickness", "string", "stroke", "strokeDasharray", "strokeDashoffset", "strokeLinecap", "strokeLinejoin", "strokeMiterlimit", "strokeOpacity", "strokeWidth", "surfaceScale", "systemLanguage", "tableValues", "targetX", "targetY", "textAnchor", "textDecoration", "textLength", "textRendering", "to", "transform", "u1", "u2", "underlinePosition", "underlineThickness", "unicode", "unicodeBidi", "unicodeRange", "unitsPerEm", "vAlphabetic", "values", "vectorEffect", "version", "vertAdvY", "vertOriginX", "vertOriginY", "vHanging", "vIdeographic", "viewTarget", "visibility", "vMathematical", "widths", "wordSpacing", "writingMode", "x1", "x2", "x", "xChannelSelector", "xHeight", "xlinkActuate", "xlinkArcrole", "xlinkHref", "xlinkRole", "xlinkShow", "xlinkTitle", "xlinkType", "xmlBase", "xmlLang", "xmlns", "xmlnsXlink", "xmlSpace", "y1", "y2", "y", "yChannelSelector", "z", "zoomAndPan", "ref", "key", "angle"],
      kr = ["points", "pathLength"],
      Sr = {
        svg: ["viewBox", "children"],
        polygon: kr,
        polyline: kr
      },
      Rr = ["dangerouslySetInnerHTML", "onCopy", "onCopyCapture", "onCut", "onCutCapture", "onPaste", "onPasteCapture", "onCompositionEnd", "onCompositionEndCapture", "onCompositionStart", "onCompositionStartCapture", "onCompositionUpdate", "onCompositionUpdateCapture", "onFocus", "onFocusCapture", "onBlur", "onBlurCapture", "onChange", "onChangeCapture", "onBeforeInput", "onBeforeInputCapture", "onInput", "onInputCapture", "onReset", "onResetCapture", "onSubmit", "onSubmitCapture", "onInvalid", "onInvalidCapture", "onLoad", "onLoadCapture", "onError", "onErrorCapture", "onKeyDown", "onKeyDownCapture", "onKeyPress", "onKeyPressCapture", "onKeyUp", "onKeyUpCapture", "onAbort", "onAbortCapture", "onCanPlay", "onCanPlayCapture", "onCanPlayThrough", "onCanPlayThroughCapture", "onDurationChange", "onDurationChangeCapture", "onEmptied", "onEmptiedCapture", "onEncrypted", "onEncryptedCapture", "onEnded", "onEndedCapture", "onLoadedData", "onLoadedDataCapture", "onLoadedMetadata", "onLoadedMetadataCapture", "onLoadStart", "onLoadStartCapture", "onPause", "onPauseCapture", "onPlay", "onPlayCapture", "onPlaying", "onPlayingCapture", "onProgress", "onProgressCapture", "onRateChange", "onRateChangeCapture", "onSeeked", "onSeekedCapture", "onSeeking", "onSeekingCapture", "onStalled", "onStalledCapture", "onSuspend", "onSuspendCapture", "onTimeUpdate", "onTimeUpdateCapture", "onVolumeChange", "onVolumeChangeCapture", "onWaiting", "onWaitingCapture", "onAuxClick", "onAuxClickCapture", "onClick", "onClickCapture", "onContextMenu", "onContextMenuCapture", "onDoubleClick", "onDoubleClickCapture", "onDrag", "onDragCapture", "onDragEnd", "onDragEndCapture", "onDragEnter", "onDragEnterCapture", "onDragExit", "onDragExitCapture", "onDragLeave", "onDragLeaveCapture", "onDragOver", "onDragOverCapture", "onDragStart", "onDragStartCapture", "onDrop", "onDropCapture", "onMouseDown", "onMouseDownCapture", "onMouseEnter", "onMouseLeave", "onMouseMove", "onMouseMoveCapture", "onMouseOut", "onMouseOutCapture", "onMouseOver", "onMouseOverCapture", "onMouseUp", "onMouseUpCapture", "onSelect", "onSelectCapture", "onTouchCancel", "onTouchCancelCapture", "onTouchEnd", "onTouchEndCapture", "onTouchMove", "onTouchMoveCapture", "onTouchStart", "onTouchStartCapture", "onPointerDown", "onPointerDownCapture", "onPointerMove", "onPointerMoveCapture", "onPointerUp", "onPointerUpCapture", "onPointerCancel", "onPointerCancelCapture", "onPointerEnter", "onPointerEnterCapture", "onPointerLeave", "onPointerLeaveCapture", "onPointerOver", "onPointerOverCapture", "onPointerOut", "onPointerOutCapture", "onGotPointerCapture", "onGotPointerCaptureCapture", "onLostPointerCapture", "onLostPointerCaptureCapture", "onScroll", "onScrollCapture", "onWheel", "onWheelCapture", "onAnimationStart", "onAnimationStartCapture", "onAnimationEnd", "onAnimationEndCapture", "onAnimationIteration", "onAnimationIterationCapture", "onTransitionEnd", "onTransitionEndCapture"],
      Nr = function(rr, Lr) {
        if (!rr || "function" === typeof rr || "boolean" === typeof rr) return null;
        var tr = rr;
        if ((0, pr.isValidElement)(rr) && (tr = rr.props), !Kr()(tr)) return null;
        var sr = {};
        return Object.keys(tr).forEach((function(rr) {
          Rr.includes(rr) && (sr[rr] = Lr || function(Lr) {
            return tr[rr](tr, Lr)
          })
        })), sr
      },
      yr = function(rr, Lr, tr) {
        if (!Kr()(rr) || "object" !== Cr(rr)) return null;
        var pr = null;
        return Object.keys(rr).forEach((function(sr) {
          var Kr = rr[sr];
          Rr.includes(sr) && "function" === typeof Kr && (pr || (pr = {}), pr[sr] = function(rr, Lr, tr) {
            return function(pr) {
              return rr(Lr, tr, pr), null
            }
          }(Kr, Lr, tr))
        })), pr
      }
  },
  6713: (rr, Lr) => {
    var tr, pr = Symbol.for("react.element"),
      sr = Symbol.for("react.portal"),
      Kr = Symbol.for("react.fragment"),
      Cr = Symbol.for("react.strict_mode"),
      br = Symbol.for("react.profiler"),
      kr = Symbol.for("react.provider"),
      Sr = Symbol.for("react.context"),
      Rr = Symbol.for("react.server_context"),
      Nr = Symbol.for("react.forward_ref"),
      yr = Symbol.for("react.suspense"),
      qr = Symbol.for("react.suspense_list"),
      Br = Symbol.for("react.memo"),
      ar = Symbol.for("react.lazy"),
      er = Symbol.for("react.offscreen");

    function Zr(rr) {
      if ("object" === typeof rr && null !== rr) {
        var Lr = rr.$$typeof;
        switch (Lr) {
          case pr:
            switch (rr = rr.type) {
              case Kr:
              case br:
              case Cr:
              case yr:
              case qr:
                return rr;
              default:
                switch (rr = rr && rr.$$typeof) {
                  case Rr:
                  case Sr:
                  case Nr:
                  case ar:
                  case Br:
                  case kr:
                    return rr;
                  default:
                    return Lr
                }
            }
          case sr:
            return Lr
        }
      }
    }
    tr = Symbol.for("react.module.reference"), Lr.isFragment = function(rr) {
      return Zr(rr) === Kr
    }
  },
  6709: (rr, Lr, tr) => {
    rr.exports = tr(6713)
  },
  6344: (rr, Lr, tr) => {
    function pr(rr) {
      var Lr, tr, sr = "";
      if ("string" == typeof rr || "number" == typeof rr) sr += rr;
      else if ("object" == typeof rr)
        if (Array.isArray(rr)) {
          var Kr = rr.length;
          for (Lr = 0; Lr < Kr; Lr++) rr[Lr] && (tr = pr(rr[Lr])) && (sr && (sr += " "), sr += tr)
        } else
          for (tr in rr) rr[tr] && (sr && (sr += " "), sr += tr);
      return sr
    }
    tr.d(Lr, {
      d: () => sr
    });
    const sr = function() {
      for (var rr, Lr, tr = 0, sr = "", Kr = arguments.length; tr < Kr; tr++)(rr = arguments[tr]) && (Lr = pr(rr)) && (sr && (sr += " "), sr += Lr);
      return sr
    }
  },
  7429: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Kr,
      f: () => br
    });
    var pr = tr(7433),
      sr = tr(7435);

    function Kr() {
      var rr, Lr, tr = (0, sr.c)().unknown(void 0),
        Cr = tr.domain,
        br = tr.range,
        kr = 0,
        Sr = 1,
        Rr = !1,
        Nr = 0,
        yr = 0,
        qr = .5;

      function Br() {
        var tr = Cr().length,
          pr = Sr < kr,
          sr = pr ? Sr : kr,
          Kr = pr ? kr : Sr;
        rr = (Kr - sr) / Math.max(1, tr - Nr + 2 * yr), Rr && (rr = Math.floor(rr)), sr += (Kr - sr - rr * (tr - Nr)) * qr, Lr = rr * (1 - Nr), Rr && (sr = Math.round(sr), Lr = Math.round(Lr));
        var Br = function(rr, Lr, tr) {
          rr = +rr, Lr = +Lr, tr = (sr = arguments.length) < 2 ? (Lr = rr, rr = 0, 1) : sr < 3 ? 1 : +tr;
          for (var pr = -1, sr = 0 | Math.max(0, Math.ceil((Lr - rr) / tr)), Kr = new Array(sr); ++pr < sr;) Kr[pr] = rr + pr * tr;
          return Kr
        }(tr).map((function(Lr) {
          return sr + rr * Lr
        }));
        return br(pr ? Br.reverse() : Br)
      }
      return delete tr.unknown, tr.domain = function(rr) {
        return arguments.length ? (Cr(rr), Br()) : Cr()
      }, tr.range = function(rr) {
        return arguments.length ? ([kr, Sr] = rr, kr = +kr, Sr = +Sr, Br()) : [kr, Sr]
      }, tr.rangeRound = function(rr) {
        return [kr, Sr] = rr, kr = +kr, Sr = +Sr, Rr = !0, Br()
      }, tr.bandwidth = function() {
        return Lr
      }, tr.step = function() {
        return rr
      }, tr.round = function(rr) {
        return arguments.length ? (Rr = !!rr, Br()) : Rr
      }, tr.padding = function(rr) {
        return arguments.length ? (Nr = Math.min(1, yr = +rr), Br()) : Nr
      }, tr.paddingInner = function(rr) {
        return arguments.length ? (Nr = Math.min(1, rr), Br()) : Nr
      }, tr.paddingOuter = function(rr) {
        return arguments.length ? (yr = +rr, Br()) : yr
      }, tr.align = function(rr) {
        return arguments.length ? (qr = Math.max(0, Math.min(1, rr)), Br()) : qr
      }, tr.copy = function() {
        return Kr(Cr(), [kr, Sr]).round(Rr).paddingInner(Nr).paddingOuter(yr).align(qr)
      }, pr.c.apply(Br(), arguments)
    }

    function Cr(rr) {
      var Lr = rr.copy;
      return rr.padding = rr.paddingOuter, delete rr.paddingInner, delete rr.paddingOuter, rr.copy = function() {
        return Cr(Lr())
      }, rr
    }

    function br() {
      return Cr(Kr.apply(null, arguments).paddingInner(1))
    }
  },
  7433: (rr, Lr, tr) => {
    function pr(rr, Lr) {
      switch (arguments.length) {
        case 0:
          break;
        case 1:
          this.range(rr);
          break;
        default:
          this.range(Lr).domain(rr)
      }
      return this
    }

    function sr(rr, Lr) {
      switch (arguments.length) {
        case 0:
          break;
        case 1:
          "function" === typeof rr ? this.interpolator(rr) : this.range(rr);
          break;
        default:
          this.domain(rr), "function" === typeof Lr ? this.interpolator(Lr) : this.range(Lr)
      }
      return this
    }
    tr.d(Lr, {
      b: () => sr,
      c: () => pr
    })
  },
  7435: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Rr,
      f: () => Sr
    });
    class pr extends Map {
      constructor(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : br;
        if (super(), Object.defineProperties(this, {
            _intern: {
              value: new Map
            },
            _key: {
              value: Lr
            }
          }), null != rr)
          for (const [tr, pr] of rr) this.set(tr, pr)
      }
      get(rr) {
        return super.get(sr(this, rr))
      }
      has(rr) {
        return super.has(sr(this, rr))
      }
      set(rr, Lr) {
        return super.set(Kr(this, rr), Lr)
      }
      delete(rr) {
        return super.delete(Cr(this, rr))
      }
    }
    Set;

    function sr(rr, Lr) {
      let {
        _intern: tr,
        _key: pr
      } = rr;
      const sr = pr(Lr);
      return tr.has(sr) ? tr.get(sr) : Lr
    }

    function Kr(rr, Lr) {
      let {
        _intern: tr,
        _key: pr
      } = rr;
      const sr = pr(Lr);
      return tr.has(sr) ? tr.get(sr) : (tr.set(sr, Lr), Lr)
    }

    function Cr(rr, Lr) {
      let {
        _intern: tr,
        _key: pr
      } = rr;
      const sr = pr(Lr);
      return tr.has(sr) && (Lr = tr.get(sr), tr.delete(sr)), Lr
    }

    function br(rr) {
      return null !== rr && "object" === typeof rr ? rr.valueOf() : rr
    }
    var kr = tr(7433);
    const Sr = Symbol("implicit");

    function Rr() {
      var rr = new pr,
        Lr = [],
        tr = [],
        sr = Sr;

      function Kr(pr) {
        let Kr = rr.get(pr);
        if (void 0 === Kr) {
          if (sr !== Sr) return sr;
          rr.set(pr, Kr = Lr.push(pr) - 1)
        }
        return tr[Kr % tr.length]
      }
      return Kr.domain = function(tr) {
        if (!arguments.length) return Lr.slice();
        Lr = [], rr = new pr;
        for (const pr of tr) rr.has(pr) || rr.set(pr, Lr.push(pr) - 1);
        return Kr
      }, Kr.range = function(rr) {
        return arguments.length ? (tr = Array.from(rr), Kr) : tr.slice()
      }, Kr.unknown = function(rr) {
        return arguments.length ? (sr = rr, Kr) : sr
      }, Kr.copy = function() {
        return Rr(Lr, tr).unknown(sr)
      }, kr.c.apply(Kr, arguments), Kr
    }
  },
  7503: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => pr
    });
    Array.prototype.slice;

    function pr(rr) {
      return "object" === typeof rr && "length" in rr ? rr : Array.from(rr)
    }
  },
  7372: (rr, Lr, tr) => {
    function pr(rr) {
      return function() {
        return rr
      }
    }
    tr.d(Lr, {
      c: () => pr
    })
  },
  7381: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Sr
    });
    const pr = Math.PI,
      sr = 2 * pr,
      Kr = 1e-6,
      Cr = sr - Kr;

    function br(rr) {
      this._ += rr[0];
      for (let Lr = 1, tr = rr.length; Lr < tr; ++Lr) this._ += arguments[Lr] + rr[Lr]
    }
    class kr {
      constructor(rr) {
        this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == rr ? br : function(rr) {
          let Lr = Math.floor(rr);
          if (!(Lr >= 0)) throw new Error(`invalid digits: ${rr}`);
          if (Lr > 15) return br;
          const tr = 10 ** Lr;
          return function(rr) {
            this._ += rr[0];
            for (let Lr = 1, pr = rr.length; Lr < pr; ++Lr) this._ += Math.round(arguments[Lr] * tr) / tr + rr[Lr]
          }
        }(rr)
      }
      moveTo(rr, Lr) {
        this._append`M${this._x0=this._x1=+rr},${this._y0=this._y1=+Lr}`
      }
      closePath() {
        null !== this._x1 && (this._x1 = this._x0, this._y1 = this._y0, this._append`Z`)
      }
      lineTo(rr, Lr) {
        this._append`L${this._x1=+rr},${this._y1=+Lr}`
      }
      quadraticCurveTo(rr, Lr, tr, pr) {
        this._append`Q${+rr},${+Lr},${this._x1=+tr},${this._y1=+pr}`
      }
      bezierCurveTo(rr, Lr, tr, pr, sr, Kr) {
        this._append`C${+rr},${+Lr},${+tr},${+pr},${this._x1=+sr},${this._y1=+Kr}`
      }
      arcTo(rr, Lr, tr, sr, Cr) {
        if (rr = +rr, Lr = +Lr, tr = +tr, sr = +sr, (Cr = +Cr) < 0) throw new Error(`negative radius: ${Cr}`);
        let br = this._x1,
          kr = this._y1,
          Sr = tr - rr,
          Rr = sr - Lr,
          Nr = br - rr,
          yr = kr - Lr,
          qr = Nr * Nr + yr * yr;
        if (null === this._x1) this._append`M${this._x1=rr},${this._y1=Lr}`;
        else if (qr > Kr)
          if (Math.abs(yr * Sr - Rr * Nr) > Kr && Cr) {
            let Br = tr - br,
              ar = sr - kr,
              er = Sr * Sr + Rr * Rr,
              Zr = Br * Br + ar * ar,
              vr = Math.sqrt(er),
              wr = Math.sqrt(qr),
              xr = Cr * Math.tan((pr - Math.acos((er + qr - Zr) / (2 * vr * wr))) / 2),
              jr = xr / wr,
              gr = xr / vr;
            Math.abs(jr - 1) > Kr && this._append`L${rr+jr*Nr},${Lr+jr*yr}`, this._append`A${Cr},${Cr},0,0,${+(yr*Br>Nr*ar)},${this._x1=rr+gr*Sr},${this._y1=Lr+gr*Rr}`
          } else this._append`L${this._x1=rr},${this._y1=Lr}`;
        else;
      }
      arc(rr, Lr, tr, br, kr, Sr) {
        if (rr = +rr, Lr = +Lr, Sr = !!Sr, (tr = +tr) < 0) throw new Error(`negative radius: ${tr}`);
        let Rr = tr * Math.cos(br),
          Nr = tr * Math.sin(br),
          yr = rr + Rr,
          qr = Lr + Nr,
          Br = 1 ^ Sr,
          ar = Sr ? br - kr : kr - br;
        null === this._x1 ? this._append`M${yr},${qr}` : (Math.abs(this._x1 - yr) > Kr || Math.abs(this._y1 - qr) > Kr) && this._append`L${yr},${qr}`, tr && (ar < 0 && (ar = ar % sr + sr), ar > Cr ? this._append`A${tr},${tr},0,1,${Br},${rr-Rr},${Lr-Nr}A${tr},${tr},0,1,${Br},${this._x1=yr},${this._y1=qr}` : ar > Kr && this._append`A${tr},${tr},0,${+(ar>=pr)},${Br},${this._x1=rr+tr*Math.cos(kr)},${this._y1=Lr+tr*Math.sin(kr)}`)
      }
      rect(rr, Lr, tr, pr) {
        this._append`M${this._x0=this._x1=+rr},${this._y0=this._y1=+Lr}h${tr=+tr}v${+pr}h${-tr}Z`
      }
      toString() {
        return this._
      }
    }

    function Sr(rr) {
      let Lr = 3;
      return rr.digits = function(tr) {
        if (!arguments.length) return Lr;
        if (null == tr) Lr = null;
        else {
          const rr = Math.floor(tr);
          if (!(rr >= 0)) throw new RangeError(`invalid digits: ${tr}`);
          Lr = rr
        }
        return rr
      }, () => new kr(Lr)
    }
    kr.prototype
  },
  7232: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Kr
    });
    var pr = !0,
      sr = "Invariant failed";

    function Kr(rr, Lr) {
      if (!rr) {
        if (pr) throw new Error(sr);
        var tr = "function" === typeof Lr ? Lr() : Lr,
          Kr = tr ? "".concat(sr, ": ").concat(tr) : sr;
        throw new Error(Kr)
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);