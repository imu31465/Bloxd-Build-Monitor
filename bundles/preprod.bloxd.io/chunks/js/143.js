/*! For license information please see u5xdw.143.aacd9637.chunk.js.LICENSE.txt */
export const id = 143;
export const ids = [143];
export const modules = {
  8421: function(rr, Wr, or) {
    var mr;
    ! function() {
      var xr, Vr = 1e9,
        Zr = {
          precision: 20,
          rounding: 4,
          toExpNeg: -7,
          toExpPos: 21,
          LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
        },
        dr = !0,
        Rr = "[DecimalError] ",
        gr = Rr + "Invalid argument: ",
        Xr = Rr + "Exponent out of range: ",
        nr = Math.floor,
        Sr = Math.pow,
        Er = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
        Br = 1e7,
        Nr = 9007199254740991,
        Ur = nr(1286742750677284.5),
        zr = {};

      function Dr(rr, Wr) {
        var or, mr, xr, Vr, Zr, Rr, gr, Xr, nr = rr.constructor,
          Sr = nr.precision;
        if (!rr.s || !Wr.s) return Wr.s || (Wr = new nr(rr)), dr ? fr(Wr, Sr) : Wr;
        if (gr = rr.d, Xr = Wr.d, Zr = rr.e, xr = Wr.e, gr = gr.slice(), Vr = Zr - xr) {
          for (Vr < 0 ? (mr = gr, Vr = -Vr, Rr = Xr.length) : (mr = Xr, xr = Zr, Rr = gr.length), Vr > (Rr = (Zr = Math.ceil(Sr / 7)) > Rr ? Zr + 1 : Rr + 1) && (Vr = Rr, mr.length = 1), mr.reverse(); Vr--;) mr.push(0);
          mr.reverse()
        }
        for ((Rr = gr.length) - (Vr = Xr.length) < 0 && (Vr = Rr, mr = Xr, Xr = gr, gr = mr), or = 0; Vr;) or = (gr[--Vr] = gr[Vr] + Xr[Vr] + or) / Br | 0, gr[Vr] %= Br;
        for (or && (gr.unshift(or), ++xr), Rr = gr.length; 0 == gr[--Rr];) gr.pop();
        return Wr.d = gr, Wr.e = xr, dr ? fr(Wr, Sr) : Wr
      }

      function pr(rr, Wr, or) {
        if (rr !== ~~rr || rr < Wr || rr > or) throw Error(gr + rr)
      }

      function Kr(rr) {
        var Wr, or, mr, xr = rr.length - 1,
          Vr = "",
          Zr = rr[0];
        if (xr > 0) {
          for (Vr += Zr, Wr = 1; Wr < xr; Wr++)(or = 7 - (mr = rr[Wr] + "").length) && (Vr += ar(or)), Vr += mr;
          (or = 7 - (mr = (Zr = rr[Wr]) + "").length) && (Vr += ar(or))
        } else if (0 === Zr) return "0";
        for (; Zr % 10 === 0;) Zr /= 10;
        return Vr + Zr
      }
      zr.absoluteValue = zr.abs = function() {
        var rr = new this.constructor(this);
        return rr.s && (rr.s = 1), rr
      }, zr.comparedTo = zr.cmp = function(rr) {
        var Wr, or, mr, xr, Vr = this;
        if (rr = new Vr.constructor(rr), Vr.s !== rr.s) return Vr.s || -rr.s;
        if (Vr.e !== rr.e) return Vr.e > rr.e ^ Vr.s < 0 ? 1 : -1;
        for (Wr = 0, or = (mr = Vr.d.length) < (xr = rr.d.length) ? mr : xr; Wr < or; ++Wr)
          if (Vr.d[Wr] !== rr.d[Wr]) return Vr.d[Wr] > rr.d[Wr] ^ Vr.s < 0 ? 1 : -1;
        return mr === xr ? 0 : mr > xr ^ Vr.s < 0 ? 1 : -1
      }, zr.decimalPlaces = zr.dp = function() {
        var rr = this,
          Wr = rr.d.length - 1,
          or = 7 * (Wr - rr.e);
        if (Wr = rr.d[Wr])
          for (; Wr % 10 == 0; Wr /= 10) or--;
        return or < 0 ? 0 : or
      }, zr.dividedBy = zr.div = function(rr) {
        return Lr(this, new this.constructor(rr))
      }, zr.dividedToIntegerBy = zr.idiv = function(rr) {
        var Wr = this.constructor;
        return fr(Lr(this, new Wr(rr), 0, 1), Wr.precision)
      }, zr.equals = zr.eq = function(rr) {
        return !this.cmp(rr)
      }, zr.exponent = function() {
        return Qr(this)
      }, zr.greaterThan = zr.gt = function(rr) {
        return this.cmp(rr) > 0
      }, zr.greaterThanOrEqualTo = zr.gte = function(rr) {
        return this.cmp(rr) >= 0
      }, zr.isInteger = zr.isint = function() {
        return this.e > this.d.length - 2
      }, zr.isNegative = zr.isneg = function() {
        return this.s < 0
      }, zr.isPositive = zr.ispos = function() {
        return this.s > 0
      }, zr.isZero = function() {
        return 0 === this.s
      }, zr.lessThan = zr.lt = function(rr) {
        return this.cmp(rr) < 0
      }, zr.lessThanOrEqualTo = zr.lte = function(rr) {
        return this.cmp(rr) < 1
      }, zr.logarithm = zr.log = function(rr) {
        var Wr, or = this,
          mr = or.constructor,
          Vr = mr.precision,
          Zr = Vr + 5;
        if (void 0 === rr) rr = new mr(10);
        else if ((rr = new mr(rr)).s < 1 || rr.eq(xr)) throw Error(Rr + "NaN");
        if (or.s < 1) throw Error(Rr + (or.s ? "NaN" : "-Infinity"));
        return or.eq(xr) ? new mr(0) : (dr = !1, Wr = Lr(Cr(or, Zr), Cr(rr, Zr), Zr), dr = !0, fr(Wr, Vr))
      }, zr.minus = zr.sub = function(rr) {
        var Wr = this;
        return rr = new Wr.constructor(rr), Wr.s == rr.s ? wr(Wr, rr) : Dr(Wr, (rr.s = -rr.s, rr))
      }, zr.modulo = zr.mod = function(rr) {
        var Wr, or = this,
          mr = or.constructor,
          xr = mr.precision;
        if (!(rr = new mr(rr)).s) throw Error(Rr + "NaN");
        return or.s ? (dr = !1, Wr = Lr(or, rr, 0, 1).times(rr), dr = !0, or.minus(Wr)) : fr(new mr(or), xr)
      }, zr.naturalExponential = zr.exp = function() {
        return lr(this)
      }, zr.naturalLogarithm = zr.ln = function() {
        return Cr(this)
      }, zr.negated = zr.neg = function() {
        var rr = new this.constructor(this);
        return rr.s = -rr.s || 0, rr
      }, zr.plus = zr.add = function(rr) {
        var Wr = this;
        return rr = new Wr.constructor(rr), Wr.s == rr.s ? Dr(Wr, rr) : wr(Wr, (rr.s = -rr.s, rr))
      }, zr.precision = zr.sd = function(rr) {
        var Wr, or, mr, xr = this;
        if (void 0 !== rr && rr !== !!rr && 1 !== rr && 0 !== rr) throw Error(gr + rr);
        if (Wr = Qr(xr) + 1, or = 7 * (mr = xr.d.length - 1) + 1, mr = xr.d[mr]) {
          for (; mr % 10 == 0; mr /= 10) or--;
          for (mr = xr.d[0]; mr >= 10; mr /= 10) or++
        }
        return rr && Wr > or ? Wr : or
      }, zr.squareRoot = zr.sqrt = function() {
        var rr, Wr, or, mr, xr, Vr, Zr, gr = this,
          Xr = gr.constructor;
        if (gr.s < 1) {
          if (!gr.s) return new Xr(0);
          throw Error(Rr + "NaN")
        }
        for (rr = Qr(gr), dr = !1, 0 == (xr = Math.sqrt(+gr)) || xr == 1 / 0 ? (((Wr = Kr(gr.d)).length + rr) % 2 == 0 && (Wr += "0"), xr = Math.sqrt(Wr), rr = nr((rr + 1) / 2) - (rr < 0 || rr % 2), mr = new Xr(Wr = xr == 1 / 0 ? "1e" + rr : (Wr = xr.toExponential()).slice(0, Wr.indexOf("e") + 1) + rr)) : mr = new Xr(xr.toString()), xr = Zr = (or = Xr.precision) + 3;;)
          if (mr = (Vr = mr).plus(Lr(gr, Vr, Zr + 2)).times(.5), Kr(Vr.d).slice(0, Zr) === (Wr = Kr(mr.d)).slice(0, Zr)) {
            if (Wr = Wr.slice(Zr - 3, Zr + 1), xr == Zr && "4999" == Wr) {
              if (fr(Vr, or + 1, 0), Vr.times(Vr).eq(gr)) {
                mr = Vr;
                break
              }
            } else if ("9999" != Wr) break;
            Zr += 4
          } return dr = !0, fr(mr, or)
      }, zr.times = zr.mul = function(rr) {
        var Wr, or, mr, xr, Vr, Zr, Rr, gr, Xr, nr = this,
          Sr = nr.constructor,
          Er = nr.d,
          Nr = (rr = new Sr(rr)).d;
        if (!nr.s || !rr.s) return new Sr(0);
        for (rr.s *= nr.s, or = nr.e + rr.e, (gr = Er.length) < (Xr = Nr.length) && (Vr = Er, Er = Nr, Nr = Vr, Zr = gr, gr = Xr, Xr = Zr), Vr = [], mr = Zr = gr + Xr; mr--;) Vr.push(0);
        for (mr = Xr; --mr >= 0;) {
          for (Wr = 0, xr = gr + mr; xr > mr;) Rr = Vr[xr] + Nr[mr] * Er[xr - mr - 1] + Wr, Vr[xr--] = Rr % Br | 0, Wr = Rr / Br | 0;
          Vr[xr] = (Vr[xr] + Wr) % Br | 0
        }
        for (; !Vr[--Zr];) Vr.pop();
        return Wr ? ++or : Vr.shift(), rr.d = Vr, rr.e = or, dr ? fr(rr, Sr.precision) : rr
      }, zr.toDecimalPlaces = zr.todp = function(rr, Wr) {
        var or = this,
          mr = or.constructor;
        return or = new mr(or), void 0 === rr ? or : (pr(rr, 0, Vr), void 0 === Wr ? Wr = mr.rounding : pr(Wr, 0, 8), fr(or, rr + Qr(or) + 1, Wr))
      }, zr.toExponential = function(rr, Wr) {
        var or, mr = this,
          xr = mr.constructor;
        return void 0 === rr ? or = Or(mr, !0) : (pr(rr, 0, Vr), void 0 === Wr ? Wr = xr.rounding : pr(Wr, 0, 8), or = Or(mr = fr(new xr(mr), rr + 1, Wr), !0, rr + 1)), or
      }, zr.toFixed = function(rr, Wr) {
        var or, mr, xr = this,
          Zr = xr.constructor;
        return void 0 === rr ? Or(xr) : (pr(rr, 0, Vr), void 0 === Wr ? Wr = Zr.rounding : pr(Wr, 0, 8), or = Or((mr = fr(new Zr(xr), rr + Qr(xr) + 1, Wr)).abs(), !1, rr + Qr(mr) + 1), xr.isneg() && !xr.isZero() ? "-" + or : or)
      }, zr.toInteger = zr.toint = function() {
        var rr = this,
          Wr = rr.constructor;
        return fr(new Wr(rr), Qr(rr) + 1, Wr.rounding)
      }, zr.toNumber = function() {
        return +this
      }, zr.toPower = zr.pow = function(rr) {
        var Wr, or, mr, Vr, Zr, gr, Xr = this,
          Sr = Xr.constructor,
          Er = +(rr = new Sr(rr));
        if (!rr.s) return new Sr(xr);
        if (!(Xr = new Sr(Xr)).s) {
          if (rr.s < 1) throw Error(Rr + "Infinity");
          return Xr
        }
        if (Xr.eq(xr)) return Xr;
        if (mr = Sr.precision, rr.eq(xr)) return fr(Xr, mr);
        if (gr = (Wr = rr.e) >= (or = rr.d.length - 1), Zr = Xr.s, gr) {
          if ((or = Er < 0 ? -Er : Er) <= Nr) {
            for (Vr = new Sr(xr), Wr = Math.ceil(mr / 7 + 4), dr = !1; or % 2 && kr((Vr = Vr.times(Xr)).d, Wr), 0 !== (or = nr(or / 2));) kr((Xr = Xr.times(Xr)).d, Wr);
            return dr = !0, rr.s < 0 ? new Sr(xr).div(Vr) : fr(Vr, mr)
          }
        } else if (Zr < 0) throw Error(Rr + "NaN");
        return Zr = Zr < 0 && 1 & rr.d[Math.max(Wr, or)] ? -1 : 1, Xr.s = 1, dr = !1, Vr = rr.times(Cr(Xr, mr + 12)), dr = !0, (Vr = lr(Vr)).s = Zr, Vr
      }, zr.toPrecision = function(rr, Wr) {
        var or, mr, xr = this,
          Zr = xr.constructor;
        return void 0 === rr ? mr = Or(xr, (or = Qr(xr)) <= Zr.toExpNeg || or >= Zr.toExpPos) : (pr(rr, 1, Vr), void 0 === Wr ? Wr = Zr.rounding : pr(Wr, 0, 8), mr = Or(xr = fr(new Zr(xr), rr, Wr), rr <= (or = Qr(xr)) || or <= Zr.toExpNeg, rr)), mr
      }, zr.toSignificantDigits = zr.tosd = function(rr, Wr) {
        var or = this.constructor;
        return void 0 === rr ? (rr = or.precision, Wr = or.rounding) : (pr(rr, 1, Vr), void 0 === Wr ? Wr = or.rounding : pr(Wr, 0, 8)), fr(new or(this), rr, Wr)
      }, zr.toString = zr.valueOf = zr.val = zr.toJSON = function() {
        var rr = this,
          Wr = Qr(rr),
          or = rr.constructor;
        return Or(rr, Wr <= or.toExpNeg || Wr >= or.toExpPos)
      };
      var Lr = function() {
        function rr(rr, Wr) {
          var or, mr = 0,
            xr = rr.length;
          for (rr = rr.slice(); xr--;) or = rr[xr] * Wr + mr, rr[xr] = or % Br | 0, mr = or / Br | 0;
          return mr && rr.unshift(mr), rr
        }

        function Wr(rr, Wr, or, mr) {
          var xr, Vr;
          if (or != mr) Vr = or > mr ? 1 : -1;
          else
            for (xr = Vr = 0; xr < or; xr++)
              if (rr[xr] != Wr[xr]) {
                Vr = rr[xr] > Wr[xr] ? 1 : -1;
                break
              } return Vr
        }

        function or(rr, Wr, or) {
          for (var mr = 0; or--;) rr[or] -= mr, mr = rr[or] < Wr[or] ? 1 : 0, rr[or] = mr * Br + rr[or] - Wr[or];
          for (; !rr[0] && rr.length > 1;) rr.shift()
        }
        return function(mr, xr, Vr, Zr) {
          var dr, gr, Xr, nr, Sr, Er, Nr, Ur, zr, Dr, pr, Kr, Lr, lr, Fr, ar, Cr, Ar, wr = mr.constructor,
            Or = mr.s == xr.s ? 1 : -1,
            kr = mr.d,
            hr = xr.d;
          if (!mr.s) return new wr(mr);
          if (!xr.s) throw Error(Rr + "Division by zero");
          for (gr = mr.e - xr.e, Cr = hr.length, Fr = kr.length, Ur = (Nr = new wr(Or)).d = [], Xr = 0; hr[Xr] == (kr[Xr] || 0);) ++Xr;
          if (hr[Xr] > (kr[Xr] || 0) && --gr, (Kr = null == Vr ? Vr = wr.precision : Zr ? Vr + (Qr(mr) - Qr(xr)) + 1 : Vr) < 0) return new wr(0);
          if (Kr = Kr / 7 + 2 | 0, Xr = 0, 1 == Cr)
            for (nr = 0, hr = hr[0], Kr++;
              (Xr < Fr || nr) && Kr--; Xr++) Lr = nr * Br + (kr[Xr] || 0), Ur[Xr] = Lr / hr | 0, nr = Lr % hr | 0;
          else {
            for ((nr = Br / (hr[0] + 1) | 0) > 1 && (hr = rr(hr, nr), kr = rr(kr, nr), Cr = hr.length, Fr = kr.length), lr = Cr, Dr = (zr = kr.slice(0, Cr)).length; Dr < Cr;) zr[Dr++] = 0;
            (Ar = hr.slice()).unshift(0), ar = hr[0], hr[1] >= Br / 2 && ++ar;
            do {
              nr = 0, (dr = Wr(hr, zr, Cr, Dr)) < 0 ? (pr = zr[0], Cr != Dr && (pr = pr * Br + (zr[1] || 0)), (nr = pr / ar | 0) > 1 ? (nr >= Br && (nr = Br - 1), 1 == (dr = Wr(Sr = rr(hr, nr), zr, Er = Sr.length, Dr = zr.length)) && (nr--, or(Sr, Cr < Er ? Ar : hr, Er))) : (0 == nr && (dr = nr = 1), Sr = hr.slice()), (Er = Sr.length) < Dr && Sr.unshift(0), or(zr, Sr, Dr), -1 == dr && (dr = Wr(hr, zr, Cr, Dr = zr.length)) < 1 && (nr++, or(zr, Cr < Dr ? Ar : hr, Dr)), Dr = zr.length) : 0 === dr && (nr++, zr = [0]), Ur[Xr++] = nr, dr && zr[0] ? zr[Dr++] = kr[lr] || 0 : (zr = [kr[lr]], Dr = 1)
            } while ((lr++ < Fr || void 0 !== zr[0]) && Kr--)
          }
          return Ur[0] || Ur.shift(), Nr.e = gr, fr(Nr, Zr ? Vr + Qr(Nr) + 1 : Vr)
        }
      }();

      function lr(rr, Wr) {
        var or, mr, Vr, Zr, Rr, gr = 0,
          nr = 0,
          Er = rr.constructor,
          Br = Er.precision;
        if (Qr(rr) > 16) throw Error(Xr + Qr(rr));
        if (!rr.s) return new Er(xr);
        for (null == Wr ? (dr = !1, Rr = Br) : Rr = Wr, Zr = new Er(.03125); rr.abs().gte(.1);) rr = rr.times(Zr), nr += 5;
        for (Rr += Math.log(Sr(2, nr)) / Math.LN10 * 2 + 5 | 0, or = mr = Vr = new Er(xr), Er.precision = Rr;;) {
          if (mr = fr(mr.times(rr), Rr), or = or.times(++gr), Kr((Zr = Vr.plus(Lr(mr, or, Rr))).d).slice(0, Rr) === Kr(Vr.d).slice(0, Rr)) {
            for (; nr--;) Vr = fr(Vr.times(Vr), Rr);
            return Er.precision = Br, null == Wr ? (dr = !0, fr(Vr, Br)) : Vr
          }
          Vr = Zr
        }
      }

      function Qr(rr) {
        for (var Wr = 7 * rr.e, or = rr.d[0]; or >= 10; or /= 10) Wr++;
        return Wr
      }

      function Fr(rr, Wr, or) {
        if (Wr > rr.LN10.sd()) throw dr = !0, or && (rr.precision = or), Error(Rr + "LN10 precision limit exceeded");
        return fr(new rr(rr.LN10), Wr)
      }

      function ar(rr) {
        for (var Wr = ""; rr--;) Wr += "0";
        return Wr
      }

      function Cr(rr, Wr) {
        var or, mr, Vr, Zr, gr, Xr, nr, Sr, Er, Br = 1,
          Nr = rr,
          Ur = Nr.d,
          zr = Nr.constructor,
          Dr = zr.precision;
        if (Nr.s < 1) throw Error(Rr + (Nr.s ? "NaN" : "-Infinity"));
        if (Nr.eq(xr)) return new zr(0);
        if (null == Wr ? (dr = !1, Sr = Dr) : Sr = Wr, Nr.eq(10)) return null == Wr && (dr = !0), Fr(zr, Sr);
        if (Sr += 10, zr.precision = Sr, mr = (or = Kr(Ur)).charAt(0), Zr = Qr(Nr), !(Math.abs(Zr) < 15e14)) return nr = Fr(zr, Sr + 2, Dr).times(Zr + ""), Nr = Cr(new zr(mr + "." + or.slice(1)), Sr - 10).plus(nr), zr.precision = Dr, null == Wr ? (dr = !0, fr(Nr, Dr)) : Nr;
        for (; mr < 7 && 1 != mr || 1 == mr && or.charAt(1) > 3;) mr = (or = Kr((Nr = Nr.times(rr)).d)).charAt(0), Br++;
        for (Zr = Qr(Nr), mr > 1 ? (Nr = new zr("0." + or), Zr++) : Nr = new zr(mr + "." + or.slice(1)), Xr = gr = Nr = Lr(Nr.minus(xr), Nr.plus(xr), Sr), Er = fr(Nr.times(Nr), Sr), Vr = 3;;) {
          if (gr = fr(gr.times(Er), Sr), Kr((nr = Xr.plus(Lr(gr, new zr(Vr), Sr))).d).slice(0, Sr) === Kr(Xr.d).slice(0, Sr)) return Xr = Xr.times(2), 0 !== Zr && (Xr = Xr.plus(Fr(zr, Sr + 2, Dr).times(Zr + ""))), Xr = Lr(Xr, new zr(Br), Sr), zr.precision = Dr, null == Wr ? (dr = !0, fr(Xr, Dr)) : Xr;
          Xr = nr, Vr += 2
        }
      }

      function Ar(rr, Wr) {
        var or, mr, xr;
        for ((or = Wr.indexOf(".")) > -1 && (Wr = Wr.replace(".", "")), (mr = Wr.search(/e/i)) > 0 ? (or < 0 && (or = mr), or += +Wr.slice(mr + 1), Wr = Wr.substring(0, mr)) : or < 0 && (or = Wr.length), mr = 0; 48 === Wr.charCodeAt(mr);) ++mr;
        for (xr = Wr.length; 48 === Wr.charCodeAt(xr - 1);) --xr;
        if (Wr = Wr.slice(mr, xr)) {
          if (xr -= mr, or = or - mr - 1, rr.e = nr(or / 7), rr.d = [], mr = (or + 1) % 7, or < 0 && (mr += 7), mr < xr) {
            for (mr && rr.d.push(+Wr.slice(0, mr)), xr -= 7; mr < xr;) rr.d.push(+Wr.slice(mr, mr += 7));
            mr = 7 - (Wr = Wr.slice(mr)).length
          } else mr -= xr;
          for (; mr--;) Wr += "0";
          if (rr.d.push(+Wr), dr && (rr.e > Ur || rr.e < -Ur)) throw Error(Xr + or)
        } else rr.s = 0, rr.e = 0, rr.d = [0];
        return rr
      }

      function fr(rr, Wr, or) {
        var mr, xr, Vr, Zr, Rr, gr, Er, Nr, zr = rr.d;
        for (Zr = 1, Vr = zr[0]; Vr >= 10; Vr /= 10) Zr++;
        if ((mr = Wr - Zr) < 0) mr += 7, xr = Wr, Er = zr[Nr = 0];
        else {
          if ((Nr = Math.ceil((mr + 1) / 7)) >= (Vr = zr.length)) return rr;
          for (Er = Vr = zr[Nr], Zr = 1; Vr >= 10; Vr /= 10) Zr++;
          xr = (mr %= 7) - 7 + Zr
        }
        if (void 0 !== or && (Rr = Er / (Vr = Sr(10, Zr - xr - 1)) % 10 | 0, gr = Wr < 0 || void 0 !== zr[Nr + 1] || Er % Vr, gr = or < 4 ? (Rr || gr) && (0 == or || or == (rr.s < 0 ? 3 : 2)) : Rr > 5 || 5 == Rr && (4 == or || gr || 6 == or && (mr > 0 ? xr > 0 ? Er / Sr(10, Zr - xr) : 0 : zr[Nr - 1]) % 10 & 1 || or == (rr.s < 0 ? 8 : 7))), Wr < 1 || !zr[0]) return gr ? (Vr = Qr(rr), zr.length = 1, Wr = Wr - Vr - 1, zr[0] = Sr(10, (7 - Wr % 7) % 7), rr.e = nr(-Wr / 7) || 0) : (zr.length = 1, zr[0] = rr.e = rr.s = 0), rr;
        if (0 == mr ? (zr.length = Nr, Vr = 1, Nr--) : (zr.length = Nr + 1, Vr = Sr(10, 7 - mr), zr[Nr] = xr > 0 ? (Er / Sr(10, Zr - xr) % Sr(10, xr) | 0) * Vr : 0), gr)
          for (;;) {
            if (0 == Nr) {
              (zr[0] += Vr) == Br && (zr[0] = 1, ++rr.e);
              break
            }
            if (zr[Nr] += Vr, zr[Nr] != Br) break;
            zr[Nr--] = 0, Vr = 1
          }
        for (mr = zr.length; 0 === zr[--mr];) zr.pop();
        if (dr && (rr.e > Ur || rr.e < -Ur)) throw Error(Xr + Qr(rr));
        return rr
      }

      function wr(rr, Wr) {
        var or, mr, xr, Vr, Zr, Rr, gr, Xr, nr, Sr, Er = rr.constructor,
          Nr = Er.precision;
        if (!rr.s || !Wr.s) return Wr.s ? Wr.s = -Wr.s : Wr = new Er(rr), dr ? fr(Wr, Nr) : Wr;
        if (gr = rr.d, Sr = Wr.d, mr = Wr.e, Xr = rr.e, gr = gr.slice(), Zr = Xr - mr) {
          for ((nr = Zr < 0) ? (or = gr, Zr = -Zr, Rr = Sr.length) : (or = Sr, mr = Xr, Rr = gr.length), Zr > (xr = Math.max(Math.ceil(Nr / 7), Rr) + 2) && (Zr = xr, or.length = 1), or.reverse(), xr = Zr; xr--;) or.push(0);
          or.reverse()
        } else {
          for ((nr = (xr = gr.length) < (Rr = Sr.length)) && (Rr = xr), xr = 0; xr < Rr; xr++)
            if (gr[xr] != Sr[xr]) {
              nr = gr[xr] < Sr[xr];
              break
            } Zr = 0
        }
        for (nr && (or = gr, gr = Sr, Sr = or, Wr.s = -Wr.s), Rr = gr.length, xr = Sr.length - Rr; xr > 0; --xr) gr[Rr++] = 0;
        for (xr = Sr.length; xr > Zr;) {
          if (gr[--xr] < Sr[xr]) {
            for (Vr = xr; Vr && 0 === gr[--Vr];) gr[Vr] = Br - 1;
            --gr[Vr], gr[xr] += Br
          }
          gr[xr] -= Sr[xr]
        }
        for (; 0 === gr[--Rr];) gr.pop();
        for (; 0 === gr[0]; gr.shift()) --mr;
        return gr[0] ? (Wr.d = gr, Wr.e = mr, dr ? fr(Wr, Nr) : Wr) : new Er(0)
      }

      function Or(rr, Wr, or) {
        var mr, xr = Qr(rr),
          Vr = Kr(rr.d),
          Zr = Vr.length;
        return Wr ? (or && (mr = or - Zr) > 0 ? Vr = Vr.charAt(0) + "." + Vr.slice(1) + ar(mr) : Zr > 1 && (Vr = Vr.charAt(0) + "." + Vr.slice(1)), Vr = Vr + (xr < 0 ? "e" : "e+") + xr) : xr < 0 ? (Vr = "0." + ar(-xr - 1) + Vr, or && (mr = or - Zr) > 0 && (Vr += ar(mr))) : xr >= Zr ? (Vr += ar(xr + 1 - Zr), or && (mr = or - xr - 1) > 0 && (Vr = Vr + "." + ar(mr))) : ((mr = xr + 1) < Zr && (Vr = Vr.slice(0, mr) + "." + Vr.slice(mr)), or && (mr = or - Zr) > 0 && (xr + 1 === Zr && (Vr += "."), Vr += ar(mr))), rr.s < 0 ? "-" + Vr : Vr
      }

      function kr(rr, Wr) {
        if (rr.length > Wr) return rr.length = Wr, !0
      }

      function hr(rr) {
        if (!rr || "object" !== typeof rr) throw Error(Rr + "Object expected");
        var Wr, or, mr, xr = ["precision", 1, Vr, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
        for (Wr = 0; Wr < xr.length; Wr += 3)
          if (void 0 !== (mr = rr[or = xr[Wr]])) {
            if (!(nr(mr) === mr && mr >= xr[Wr + 1] && mr <= xr[Wr + 2])) throw Error(gr + or + ": " + mr);
            this[or] = mr
          } if (void 0 !== (mr = rr[or = "LN10"])) {
          if (mr != Math.LN10) throw Error(gr + or + ": " + mr);
          this[or] = new this(mr)
        }
        return this
      }
      Zr = function rr(Wr) {
        var or, mr, xr;

        function Vr(rr) {
          var Wr = this;
          if (!(Wr instanceof Vr)) return new Vr(rr);
          if (Wr.constructor = Vr, rr instanceof Vr) return Wr.s = rr.s, Wr.e = rr.e, void(Wr.d = (rr = rr.d) ? rr.slice() : rr);
          if ("number" === typeof rr) {
            if (0 * rr !== 0) throw Error(gr + rr);
            if (rr > 0) Wr.s = 1;
            else {
              if (!(rr < 0)) return Wr.s = 0, Wr.e = 0, void(Wr.d = [0]);
              rr = -rr, Wr.s = -1
            }
            return rr === ~~rr && rr < 1e7 ? (Wr.e = 0, void(Wr.d = [rr])) : Ar(Wr, rr.toString())
          }
          if ("string" !== typeof rr) throw Error(gr + rr);
          if (45 === rr.charCodeAt(0) ? (rr = rr.slice(1), Wr.s = -1) : Wr.s = 1, !Er.test(rr)) throw Error(gr + rr);
          Ar(Wr, rr)
        }
        if (Vr.prototype = zr, Vr.ROUND_UP = 0, Vr.ROUND_DOWN = 1, Vr.ROUND_CEIL = 2, Vr.ROUND_FLOOR = 3, Vr.ROUND_HALF_UP = 4, Vr.ROUND_HALF_DOWN = 5, Vr.ROUND_HALF_EVEN = 6, Vr.ROUND_HALF_CEIL = 7, Vr.ROUND_HALF_FLOOR = 8, Vr.clone = rr, Vr.config = Vr.set = hr, void 0 === Wr && (Wr = {}), Wr)
          for (xr = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], or = 0; or < xr.length;) Wr.hasOwnProperty(mr = xr[or++]) || (Wr[mr] = this[mr]);
        return Vr.config(Wr), Vr
      }(Zr), Zr.default = Zr.Decimal = Zr, xr = new Zr(1), void 0 === (mr = function() {
        return Zr
      }.call(Wr, or, Wr, rr)) || (rr.exports = mr)
    }()
  },
  7984: (rr, Wr, or) => {
    var mr = or(7444)(or(7297), "DataView");
    rr.exports = mr
  },
  7432: (rr, Wr, or) => {
    var mr = or(7438),
      xr = or(7484),
      Vr = or(7486),
      Zr = or(7495),
      dr = or(7501);

    function Rr(rr) {
      var Wr = -1,
        or = null == rr ? 0 : rr.length;
      for (this.clear(); ++Wr < or;) {
        var mr = rr[Wr];
        this.set(mr[0], mr[1])
      }
    }
    Rr.prototype.clear = mr, Rr.prototype.delete = xr, Rr.prototype.get = Vr, Rr.prototype.has = Zr, Rr.prototype.set = dr, rr.exports = Rr
  },
  7509: (rr, Wr, or) => {
    var mr = or(7518),
      xr = or(7522),
      Vr = or(7540),
      Zr = or(7544),
      dr = or(7551);

    function Rr(rr) {
      var Wr = -1,
        or = null == rr ? 0 : rr.length;
      for (this.clear(); ++Wr < or;) {
        var mr = rr[Wr];
        this.set(mr[0], mr[1])
      }
    }
    Rr.prototype.clear = mr, Rr.prototype.delete = xr, Rr.prototype.get = Vr, Rr.prototype.has = Zr, Rr.prototype.set = dr, rr.exports = Rr
  },
  7553: (rr, Wr, or) => {
    var mr = or(7444)(or(7297), "Map");
    rr.exports = mr
  },
  7417: (rr, Wr, or) => {
    var mr = or(7423),
      xr = or(7555),
      Vr = or(7575),
      Zr = or(7581),
      dr = or(7590);

    function Rr(rr) {
      var Wr = -1,
        or = null == rr ? 0 : rr.length;
      for (this.clear(); ++Wr < or;) {
        var mr = rr[Wr];
        this.set(mr[0], mr[1])
      }
    }
    Rr.prototype.clear = mr, Rr.prototype.delete = xr, Rr.prototype.get = Vr, Rr.prototype.has = Zr, Rr.prototype.set = dr, rr.exports = Rr
  },
  7989: (rr, Wr, or) => {
    var mr = or(7444)(or(7297), "Promise");
    rr.exports = mr
  },
  7992: (rr, Wr, or) => {
    var mr = or(7444)(or(7297), "Set");
    rr.exports = mr
  },
  7820: (rr, Wr, or) => {
    var mr = or(7417),
      xr = or(7826),
      Vr = or(7828);

    function Zr(rr) {
      var Wr = -1,
        or = null == rr ? 0 : rr.length;
      for (this.__data__ = new mr; ++Wr < or;) this.add(rr[Wr])
    }
    Zr.prototype.add = Zr.prototype.push = xr, Zr.prototype.has = Vr, rr.exports = Zr
  },
  7769: (rr, Wr, or) => {
    var mr = or(7509),
      xr = or(7772),
      Vr = or(7775),
      Zr = or(7779),
      dr = or(7787),
      Rr = or(7792);

    function gr(rr) {
      var Wr = this.__data__ = new mr(rr);
      this.size = Wr.size
    }
    gr.prototype.clear = xr, gr.prototype.delete = Vr, gr.prototype.get = Zr, gr.prototype.has = dr, gr.prototype.set = Rr, rr.exports = gr
  },
  7338: (rr, Wr, or) => {
    var mr = or(7297).Symbol;
    rr.exports = mr
  },
  7850: (rr, Wr, or) => {
    var mr = or(7297).Uint8Array;
    rr.exports = mr
  },
  7994: (rr, Wr, or) => {
    var mr = or(7444)(or(7297), "WeakMap");
    rr.exports = mr
  },
  8122: rr => {
    rr.exports = function(rr, Wr, or) {
      switch (or.length) {
        case 0:
          return rr.call(Wr);
        case 1:
          return rr.call(Wr, or[0]);
        case 2:
          return rr.call(Wr, or[0], or[1]);
        case 3:
          return rr.call(Wr, or[0], or[1], or[2])
      }
      return rr.apply(Wr, or)
    }
  },
  8476: rr => {
    rr.exports = function(rr, Wr) {
      for (var or = -1, mr = null == rr ? 0 : rr.length; ++or < mr;)
        if (!Wr(rr[or], or, rr)) return !1;
      return !0
    }
  },
  7900: rr => {
    rr.exports = function(rr, Wr) {
      for (var or = -1, mr = null == rr ? 0 : rr.length, xr = 0, Vr = []; ++or < mr;) {
        var Zr = rr[or];
        Wr(Zr, or, rr) && (Vr[xr++] = Zr)
      }
      return Vr
    }
  },
  8196: (rr, Wr, or) => {
    var mr = or(8200);
    rr.exports = function(rr, Wr) {
      return !!(null == rr ? 0 : rr.length) && mr(rr, Wr, 0) > -1
    }
  },
  8215: rr => {
    rr.exports = function(rr, Wr, or) {
      for (var mr = -1, xr = null == rr ? 0 : rr.length; ++mr < xr;)
        if (or(Wr, rr[mr])) return !0;
      return !1
    }
  },
  7911: (rr, Wr, or) => {
    var mr = or(7917),
      xr = or(7745),
      Vr = or(7368),
      Zr = or(7922),
      dr = or(7708),
      Rr = or(7926),
      gr = Object.prototype.hasOwnProperty;
    rr.exports = function(rr, Wr) {
      var or = Vr(rr),
        Xr = !or && xr(rr),
        nr = !or && !Xr && Zr(rr),
        Sr = !or && !Xr && !nr && Rr(rr),
        Er = or || Xr || nr || Sr,
        Br = Er ? mr(rr.length, String) : [],
        Nr = Br.length;
      for (var Ur in rr) !Wr && !gr.call(rr, Ur) || Er && ("length" == Ur || nr && ("offset" == Ur || "parent" == Ur) || Sr && ("buffer" == Ur || "byteLength" == Ur || "byteOffset" == Ur) || dr(Ur, Nr)) || Br.push(Ur);
      return Br
    }
  },
  7606: rr => {
    rr.exports = function(rr, Wr) {
      for (var or = -1, mr = null == rr ? 0 : rr.length, xr = Array(mr); ++or < mr;) xr[or] = Wr(rr[or], or, rr);
      return xr
    }
  },
  7732: rr => {
    rr.exports = function(rr, Wr) {
      for (var or = -1, mr = Wr.length, xr = rr.length; ++or < mr;) rr[xr + or] = Wr[or];
      return rr
    }
  },
  7837: rr => {
    rr.exports = function(rr, Wr) {
      for (var or = -1, mr = null == rr ? 0 : rr.length; ++or < mr;)
        if (Wr(rr[or], or, rr)) return !0;
      return !1
    }
  },
  8290: rr => {
    rr.exports = function(rr) {
      return rr.split("")
    }
  },
  7525: (rr, Wr, or) => {
    var mr = or(7533);
    rr.exports = function(rr, Wr) {
      for (var or = rr.length; or--;)
        if (mr(rr[or][0], Wr)) return or;
      return -1
    }
  },
  8462: (rr, Wr, or) => {
    var mr = or(8143);
    rr.exports = function(rr, Wr, or) {
      "__proto__" == Wr && mr ? mr(rr, Wr, {
        configurable: !0,
        enumerable: !0,
        value: or,
        writable: !0
      }) : rr[Wr] = or
    }
  },
  8069: (rr, Wr, or) => {
    var mr = or(8078),
      xr = or(8092)(mr);
    rr.exports = xr
  },
  8478: (rr, Wr, or) => {
    var mr = or(8069);
    rr.exports = function(rr, Wr) {
      var or = !0;
      return mr(rr, (function(rr, mr, xr) {
        return or = !!Wr(rr, mr, xr)
      })), or
    }
  },
  8369: (rr, Wr, or) => {
    var mr = or(7322);
    rr.exports = function(rr, Wr, or) {
      for (var xr = -1, Vr = rr.length; ++xr < Vr;) {
        var Zr = rr[xr],
          dr = Wr(Zr);
        if (null != dr && (void 0 === Rr ? dr === dr && !mr(dr) : or(dr, Rr))) var Rr = dr,
          gr = Zr
      }
      return gr
    }
  },
  8203: rr => {
    rr.exports = function(rr, Wr, or, mr) {
      for (var xr = rr.length, Vr = or + (mr ? 1 : -1); mr ? Vr-- : ++Vr < xr;)
        if (Wr(rr[Vr], Vr, rr)) return Vr;
      return -1
    }
  },
  7725: (rr, Wr, or) => {
    var mr = or(7732),
      xr = or(7741);
    rr.exports = function rr(Wr, or, Vr, Zr, dr) {
      var Rr = -1,
        gr = Wr.length;
      for (Vr || (Vr = xr), dr || (dr = []); ++Rr < gr;) {
        var Xr = Wr[Rr];
        or > 0 && Vr(Xr) ? or > 1 ? rr(Xr, or - 1, Vr, Zr, dr) : mr(dr, Xr) : Zr || (dr[dr.length] = Xr)
      }
      return dr
    }
  },
  8085: (rr, Wr, or) => {
    var mr = or(8089)();
    rr.exports = mr
  },
  8078: (rr, Wr, or) => {
    var mr = or(8085),
      xr = or(7908);
    rr.exports = function(rr, Wr) {
      return rr && mr(rr, Wr, xr)
    }
  },
  7383: (rr, Wr, or) => {
    var mr = or(7390),
      xr = or(7613);
    rr.exports = function(rr, Wr) {
      for (var or = 0, Vr = (Wr = mr(Wr, rr)).length; null != rr && or < Vr;) rr = rr[xr(Wr[or++])];
      return or && or == Vr ? rr : void 0
    }
  },
  7888: (rr, Wr, or) => {
    var mr = or(7732),
      xr = or(7368);
    rr.exports = function(rr, Wr, or) {
      var Vr = Wr(rr);
      return xr(rr) ? Vr : mr(Vr, or(rr))
    }
  },
  7329: (rr, Wr, or) => {
    var mr = or(7338),
      xr = or(7340),
      Vr = or(7347),
      Zr = mr ? mr.toStringTag : void 0;
    rr.exports = function(rr) {
      return null == rr ? void 0 === rr ? "[object Undefined]" : "[object Null]" : Zr && Zr in Object(rr) ? xr(rr) : Vr(rr)
    }
  },
  8373: rr => {
    rr.exports = function(rr, Wr) {
      return rr > Wr
    }
  },
  8023: rr => {
    rr.exports = function(rr, Wr) {
      return null != rr && Wr in Object(rr)
    }
  },
  8200: (rr, Wr, or) => {
    var mr = or(8203),
      xr = or(8205),
      Vr = or(8207);
    rr.exports = function(rr, Wr, or) {
      return Wr === Wr ? Vr(rr, Wr, or) : mr(rr, xr, or)
    }
  },
  7752: (rr, Wr, or) => {
    var mr = or(7329),
      xr = or(7355);
    rr.exports = function(rr) {
      return xr(rr) && "[object Arguments]" == mr(rr)
    }
  },
  7799: (rr, Wr, or) => {
    var mr = or(7807),
      xr = or(7355);
    rr.exports = function rr(Wr, or, Vr, Zr, dr) {
      return Wr === or || (null == Wr || null == or || !xr(Wr) && !xr(or) ? Wr !== Wr && or !== or : mr(Wr, or, Vr, Zr, rr, dr))
    }
  },
  7807: (rr, Wr, or) => {
    var mr = or(7769),
      xr = or(7815),
      Vr = or(7846),
      Zr = or(7873),
      dr = or(7980),
      Rr = or(7368),
      gr = or(7922),
      Xr = or(7926),
      nr = "[object Arguments]",
      Sr = "[object Array]",
      Er = "[object Object]",
      Br = Object.prototype.hasOwnProperty;
    rr.exports = function(rr, Wr, or, Nr, Ur, zr) {
      var Dr = Rr(rr),
        pr = Rr(Wr),
        Kr = Dr ? Sr : dr(rr),
        Lr = pr ? Sr : dr(Wr),
        lr = (Kr = Kr == nr ? Er : Kr) == Er,
        Qr = (Lr = Lr == nr ? Er : Lr) == Er,
        Fr = Kr == Lr;
      if (Fr && gr(rr)) {
        if (!gr(Wr)) return !1;
        Dr = !0, lr = !1
      }
      if (Fr && !lr) return zr || (zr = new mr), Dr || Xr(rr) ? xr(rr, Wr, or, Nr, Ur, zr) : Vr(rr, Wr, Kr, or, Nr, Ur, zr);
      if (!(1 & or)) {
        var ar = lr && Br.call(rr, "__wrapped__"),
          Cr = Qr && Br.call(Wr, "__wrapped__");
        if (ar || Cr) {
          var Ar = ar ? rr.value() : rr,
            fr = Cr ? Wr.value() : Wr;
          return zr || (zr = new mr), Ur(Ar, fr, or, Nr, zr)
        }
      }
      return !!Fr && (zr || (zr = new mr), Zr(rr, Wr, or, Nr, Ur, zr))
    }
  },
  7766: (rr, Wr, or) => {
    var mr = or(7769),
      xr = or(7799);
    rr.exports = function(rr, Wr, or, Vr) {
      var Zr = or.length,
        dr = Zr,
        Rr = !Vr;
      if (null == rr) return !dr;
      for (rr = Object(rr); Zr--;) {
        var gr = or[Zr];
        if (Rr && gr[2] ? gr[1] !== rr[gr[0]] : !(gr[0] in rr)) return !1
      }
      for (; ++Zr < dr;) {
        var Xr = (gr = or[Zr])[0],
          nr = rr[Xr],
          Sr = gr[1];
        if (Rr && gr[2]) {
          if (void 0 === nr && !(Xr in rr)) return !1
        } else {
          var Er = new mr;
          if (Vr) var Br = Vr(nr, Sr, Xr, rr, Wr, Er);
          if (!(void 0 === Br ? xr(Sr, nr, 3, Vr, Er) : Br)) return !1
        }
      }
      return !0
    }
  },
  8205: rr => {
    rr.exports = function(rr) {
      return rr !== rr
    }
  },
  7452: (rr, Wr, or) => {
    var mr = or(7460),
      xr = or(7469),
      Vr = or(7282),
      Zr = or(7473),
      dr = /^\[object .+?Constructor\]$/,
      Rr = Function.prototype,
      gr = Object.prototype,
      Xr = Rr.toString,
      nr = gr.hasOwnProperty,
      Sr = RegExp("^" + Xr.call(nr).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
    rr.exports = function(rr) {
      return !(!Vr(rr) || xr(rr)) && (mr(rr) ? Sr : dr).test(Zr(rr))
    }
  },
  7933: (rr, Wr, or) => {
    var mr = or(7329),
      xr = or(7702),
      Vr = or(7355),
      Zr = {};
    Zr["[object Float32Array]"] = Zr["[object Float64Array]"] = Zr["[object Int8Array]"] = Zr["[object Int16Array]"] = Zr["[object Int32Array]"] = Zr["[object Uint8Array]"] = Zr["[object Uint8ClampedArray]"] = Zr["[object Uint16Array]"] = Zr["[object Uint32Array]"] = !0, Zr["[object Arguments]"] = Zr["[object Array]"] = Zr["[object ArrayBuffer]"] = Zr["[object Boolean]"] = Zr["[object DataView]"] = Zr["[object Date]"] = Zr["[object Error]"] = Zr["[object Function]"] = Zr["[object Map]"] = Zr["[object Number]"] = Zr["[object Object]"] = Zr["[object RegExp]"] = Zr["[object Set]"] = Zr["[object String]"] = Zr["[object WeakMap]"] = !1, rr.exports = function(rr) {
      return Vr(rr) && xr(rr.length) && !!Zr[mr(rr)]
    }
  },
  7757: (rr, Wr, or) => {
    var mr = or(7761),
      xr = or(8011),
      Vr = or(8035),
      Zr = or(7368),
      dr = or(8044);
    rr.exports = function(rr) {
      return "function" == typeof rr ? rr : null == rr ? Vr : "object" == typeof rr ? Zr(rr) ? xr(rr[0], rr[1]) : mr(rr) : dr(rr)
    }
  },
  7951: (rr, Wr, or) => {
    var mr = or(7954),
      xr = or(7963),
      Vr = Object.prototype.hasOwnProperty;
    rr.exports = function(rr) {
      if (!mr(rr)) return xr(rr);
      var Wr = [];
      for (var or in Object(rr)) Vr.call(rr, or) && "constructor" != or && Wr.push(or);
      return Wr
    }
  },
  8391: rr => {
    rr.exports = function(rr, Wr) {
      return rr < Wr
    }
  },
  8060: (rr, Wr, or) => {
    var mr = or(8069),
      xr = or(7698);
    rr.exports = function(rr, Wr) {
      var or = -1,
        Vr = xr(rr) ? Array(rr.length) : [];
      return mr(rr, (function(rr, mr, xr) {
        Vr[++or] = Wr(rr, mr, xr)
      })), Vr
    }
  },
  7761: (rr, Wr, or) => {
    var mr = or(7766),
      xr = or(8e3),
      Vr = or(8005);
    rr.exports = function(rr) {
      var Wr = xr(rr);
      return 1 == Wr.length && Wr[0][2] ? Vr(Wr[0][0], Wr[0][1]) : function(or) {
        return or === rr || mr(or, rr, Wr)
      }
    }
  },
  8011: (rr, Wr, or) => {
    var mr = or(7799),
      xr = or(7381),
      Vr = or(8017),
      Zr = or(7394),
      dr = or(8002),
      Rr = or(8005),
      gr = or(7613);
    rr.exports = function(rr, Wr) {
      return Zr(rr) && dr(Wr) ? Rr(gr(rr), Wr) : function(or) {
        var Zr = xr(or, rr);
        return void 0 === Zr && Zr === Wr ? Vr(or, rr) : mr(Wr, Zr, 3)
      }
    }
  },
  7755: (rr, Wr, or) => {
    var mr = or(7606),
      xr = or(7383),
      Vr = or(7757),
      Zr = or(8060),
      dr = or(8098),
      Rr = or(7940),
      gr = or(8107),
      Xr = or(8035),
      nr = or(7368);
    rr.exports = function(rr, Wr, or) {
      Wr = Wr.length ? mr(Wr, (function(rr) {
        return nr(rr) ? function(Wr) {
          return xr(Wr, 1 === rr.length ? rr[0] : rr)
        } : rr
      })) : [Xr];
      var Sr = -1;
      Wr = mr(Wr, Rr(Vr));
      var Er = Zr(rr, (function(rr, or, xr) {
        return {
          criteria: mr(Wr, (function(Wr) {
            return Wr(rr)
          })),
          index: ++Sr,
          value: rr
        }
      }));
      return dr(Er, (function(rr, Wr) {
        return gr(rr, Wr, or)
      }))
    }
  },
  8049: rr => {
    rr.exports = function(rr) {
      return function(Wr) {
        return null == Wr ? void 0 : Wr[rr]
      }
    }
  },
  8058: (rr, Wr, or) => {
    var mr = or(7383);
    rr.exports = function(rr) {
      return function(Wr) {
        return mr(Wr, rr)
      }
    }
  },
  7685: rr => {
    var Wr = Math.ceil,
      or = Math.max;
    rr.exports = function(rr, mr, xr, Vr) {
      for (var Zr = -1, dr = or(Wr((mr - rr) / (xr || 1)), 0), Rr = Array(dr); dr--;) Rr[Vr ? dr : ++Zr] = rr, rr += xr;
      return Rr
    }
  },
  8115: (rr, Wr, or) => {
    var mr = or(8035),
      xr = or(8120),
      Vr = or(8124);
    rr.exports = function(rr, Wr) {
      return Vr(xr(rr, Wr, mr), rr + "")
    }
  },
  8133: (rr, Wr, or) => {
    var mr = or(8140),
      xr = or(8143),
      Vr = or(8035),
      Zr = xr ? function(rr, Wr) {
        return xr(rr, "toString", {
          configurable: !0,
          enumerable: !1,
          value: mr(Wr),
          writable: !0
        })
      } : Vr;
    rr.exports = Zr
  },
  8272: rr => {
    rr.exports = function(rr, Wr, or) {
      var mr = -1,
        xr = rr.length;
      Wr < 0 && (Wr = -Wr > xr ? 0 : xr + Wr), (or = or > xr ? xr : or) < 0 && (or += xr), xr = Wr > or ? 0 : or - Wr >>> 0, Wr >>>= 0;
      for (var Vr = Array(xr); ++mr < xr;) Vr[mr] = rr[mr + Wr];
      return Vr
    }
  },
  8543: (rr, Wr, or) => {
    var mr = or(8069);
    rr.exports = function(rr, Wr) {
      var or;
      return mr(rr, (function(rr, mr, xr) {
        return !(or = Wr(rr, mr, xr))
      })), !!or
    }
  },
  8098: rr => {
    rr.exports = function(rr, Wr) {
      var or = rr.length;
      for (rr.sort(Wr); or--;) rr[or] = rr[or].value;
      return rr
    }
  },
  7917: rr => {
    rr.exports = function(rr, Wr) {
      for (var or = -1, mr = Array(rr); ++or < rr;) mr[or] = Wr(or);
      return mr
    }
  },
  7598: (rr, Wr, or) => {
    var mr = or(7338),
      xr = or(7606),
      Vr = or(7368),
      Zr = or(7322),
      dr = mr ? mr.prototype : void 0,
      Rr = dr ? dr.toString : void 0;
    rr.exports = function rr(Wr) {
      if ("string" == typeof Wr) return Wr;
      if (Vr(Wr)) return xr(Wr, rr) + "";
      if (Zr(Wr)) return Rr ? Rr.call(Wr) : "";
      var or = Wr + "";
      return "0" == or && 1 / Wr == -1 / 0 ? "-0" : or
    }
  },
  7312: (rr, Wr, or) => {
    var mr = or(7319),
      xr = /^\s+/;
    rr.exports = function(rr) {
      return rr ? rr.slice(0, mr(rr) + 1).replace(xr, "") : rr
    }
  },
  7940: rr => {
    rr.exports = function(rr) {
      return function(Wr) {
        return rr(Wr)
      }
    }
  },
  8194: (rr, Wr, or) => {
    var mr = or(7820),
      xr = or(8196),
      Vr = or(8215),
      Zr = or(7844),
      dr = or(8223),
      Rr = or(7866);
    rr.exports = function(rr, Wr, or) {
      var gr = -1,
        Xr = xr,
        nr = rr.length,
        Sr = !0,
        Er = [],
        Br = Er;
      if (or) Sr = !1, Xr = Vr;
      else if (nr >= 200) {
        var Nr = Wr ? null : dr(rr);
        if (Nr) return Rr(Nr);
        Sr = !1, Xr = Zr, Br = new mr
      } else Br = Wr ? [] : Er;
      rr: for (; ++gr < nr;) {
        var Ur = rr[gr],
          zr = Wr ? Wr(Ur) : Ur;
        if (Ur = or || 0 !== Ur ? Ur : 0, Sr && zr === zr) {
          for (var Dr = Br.length; Dr--;)
            if (Br[Dr] === zr) continue rr;
          Wr && Br.push(zr), Er.push(Ur)
        } else Xr(Br, zr, or) || (Br !== Er && Br.push(zr), Er.push(Ur))
      }
      return Er
    }
  },
  7844: rr => {
    rr.exports = function(rr, Wr) {
      return rr.has(Wr)
    }
  },
  7390: (rr, Wr, or) => {
    var mr = or(7368),
      xr = or(7394),
      Vr = or(7402),
      Zr = or(7596);
    rr.exports = function(rr, Wr) {
      return mr(rr) ? rr : xr(rr, Wr) ? [rr] : Vr(Zr(rr))
    }
  },
  8264: (rr, Wr, or) => {
    var mr = or(8272);
    rr.exports = function(rr, Wr, or) {
      var xr = rr.length;
      return or = void 0 === or ? xr : or, !Wr && or >= xr ? rr : mr(rr, Wr, or)
    }
  },
  8109: (rr, Wr, or) => {
    var mr = or(7322);
    rr.exports = function(rr, Wr) {
      if (rr !== Wr) {
        var or = void 0 !== rr,
          xr = null === rr,
          Vr = rr === rr,
          Zr = mr(rr),
          dr = void 0 !== Wr,
          Rr = null === Wr,
          gr = Wr === Wr,
          Xr = mr(Wr);
        if (!Rr && !Xr && !Zr && rr > Wr || Zr && dr && gr && !Rr && !Xr || xr && dr && gr || !or && gr || !Vr) return 1;
        if (!xr && !Zr && !Xr && rr < Wr || Xr && or && Vr && !xr && !Zr || Rr && or && Vr || !dr && Vr || !gr) return -1
      }
      return 0
    }
  },
  8107: (rr, Wr, or) => {
    var mr = or(8109);
    rr.exports = function(rr, Wr, or) {
      for (var xr = -1, Vr = rr.criteria, Zr = Wr.criteria, dr = Vr.length, Rr = or.length; ++xr < dr;) {
        var gr = mr(Vr[xr], Zr[xr]);
        if (gr) return xr >= Rr ? gr : gr * ("desc" == or[xr] ? -1 : 1)
      }
      return rr.index - Wr.index
    }
  },
  7471: (rr, Wr, or) => {
    var mr = or(7297)["__core-js_shared__"];
    rr.exports = mr
  },
  8092: (rr, Wr, or) => {
    var mr = or(7698);
    rr.exports = function(rr, Wr) {
      return function(or, xr) {
        if (null == or) return or;
        if (!mr(or)) return rr(or, xr);
        for (var Vr = or.length, Zr = Wr ? Vr : -1, dr = Object(or);
          (Wr ? Zr-- : ++Zr < Vr) && !1 !== xr(dr[Zr], Zr, dr););
        return or
      }
    }
  },
  8089: rr => {
    rr.exports = function(rr) {
      return function(Wr, or, mr) {
        for (var xr = -1, Vr = Object(Wr), Zr = mr(Wr), dr = Zr.length; dr--;) {
          var Rr = Zr[rr ? dr : ++xr];
          if (!1 === or(Vr[Rr], Rr, Vr)) break
        }
        return Wr
      }
    }
  },
  8255: (rr, Wr, or) => {
    var mr = or(8264),
      xr = or(8279),
      Vr = or(8284),
      Zr = or(7596);
    rr.exports = function(rr) {
      return function(Wr) {
        Wr = Zr(Wr);
        var or = xr(Wr) ? Vr(Wr) : void 0,
          dr = or ? or[0] : Wr.charAt(0),
          Rr = or ? mr(or, 1).join("") : Wr.slice(1);
        return dr[rr]() + Rr
      }
    }
  },
  8559: (rr, Wr, or) => {
    var mr = or(7757),
      xr = or(7698),
      Vr = or(7908);
    rr.exports = function(rr) {
      return function(Wr, or, Zr) {
        var dr = Object(Wr);
        if (!xr(Wr)) {
          var Rr = mr(or, 3);
          Wr = Vr(Wr), or = function(rr) {
            return Rr(dr[rr], rr, dr)
          }
        }
        var gr = rr(Wr, or, Zr);
        return gr > -1 ? dr[Rr ? Wr[gr] : gr] : void 0
      }
    }
  },
  7680: (rr, Wr, or) => {
    var mr = or(7685),
      xr = or(7690),
      Vr = or(7717);
    rr.exports = function(rr) {
      return function(Wr, or, Zr) {
        return Zr && "number" != typeof Zr && xr(Wr, or, Zr) && (or = Zr = void 0), Wr = Vr(Wr), void 0 === or ? (or = Wr, Wr = 0) : or = Vr(or), Zr = void 0 === Zr ? Wr < or ? 1 : -1 : Vr(Zr), mr(Wr, or, Zr, rr)
      }
    }
  },
  8223: (rr, Wr, or) => {
    var mr = or(7992),
      xr = or(8225),
      Vr = or(7866),
      Zr = mr && 1 / Vr(new mr([, -0]))[1] == 1 / 0 ? function(rr) {
        return new mr(rr)
      } : xr;
    rr.exports = Zr
  },
  8143: (rr, Wr, or) => {
    var mr = or(7444),
      xr = function() {
        try {
          var rr = mr(Object, "defineProperty");
          return rr({}, "", {}), rr
        } catch (Wr) {}
      }();
    rr.exports = xr
  },
  7815: (rr, Wr, or) => {
    var mr = or(7820),
      xr = or(7837),
      Vr = or(7844);
    rr.exports = function(rr, Wr, or, Zr, dr, Rr) {
      var gr = 1 & or,
        Xr = rr.length,
        nr = Wr.length;
      if (Xr != nr && !(gr && nr > Xr)) return !1;
      var Sr = Rr.get(rr),
        Er = Rr.get(Wr);
      if (Sr && Er) return Sr == Wr && Er == rr;
      var Br = -1,
        Nr = !0,
        Ur = 2 & or ? new mr : void 0;
      for (Rr.set(rr, Wr), Rr.set(Wr, rr); ++Br < Xr;) {
        var zr = rr[Br],
          Dr = Wr[Br];
        if (Zr) var pr = gr ? Zr(Dr, zr, Br, Wr, rr, Rr) : Zr(zr, Dr, Br, rr, Wr, Rr);
        if (void 0 !== pr) {
          if (pr) continue;
          Nr = !1;
          break
        }
        if (Ur) {
          if (!xr(Wr, (function(rr, Wr) {
              if (!Vr(Ur, Wr) && (zr === rr || dr(zr, rr, or, Zr, Rr))) return Ur.push(Wr)
            }))) {
            Nr = !1;
            break
          }
        } else if (zr !== Dr && !dr(zr, Dr, or, Zr, Rr)) {
          Nr = !1;
          break
        }
      }
      return Rr.delete(rr), Rr.delete(Wr), Nr
    }
  },
  7846: (rr, Wr, or) => {
    var mr = or(7338),
      xr = or(7850),
      Vr = or(7533),
      Zr = or(7815),
      dr = or(7857),
      Rr = or(7866),
      gr = mr ? mr.prototype : void 0,
      Xr = gr ? gr.valueOf : void 0;
    rr.exports = function(rr, Wr, or, mr, gr, nr, Sr) {
      switch (or) {
        case "[object DataView]":
          if (rr.byteLength != Wr.byteLength || rr.byteOffset != Wr.byteOffset) return !1;
          rr = rr.buffer, Wr = Wr.buffer;
        case "[object ArrayBuffer]":
          return !(rr.byteLength != Wr.byteLength || !nr(new xr(rr), new xr(Wr)));
        case "[object Boolean]":
        case "[object Date]":
        case "[object Number]":
          return Vr(+rr, +Wr);
        case "[object Error]":
          return rr.name == Wr.name && rr.message == Wr.message;
        case "[object RegExp]":
        case "[object String]":
          return rr == Wr + "";
        case "[object Map]":
          var Er = dr;
        case "[object Set]":
          var Br = 1 & mr;
          if (Er || (Er = Rr), rr.size != Wr.size && !Br) return !1;
          var Nr = Sr.get(rr);
          if (Nr) return Nr == Wr;
          mr |= 2, Sr.set(rr, Wr);
          var Ur = Zr(Er(rr), Er(Wr), mr, gr, nr, Sr);
          return Sr.delete(rr), Ur;
        case "[object Symbol]":
          if (Xr) return Xr.call(rr) == Xr.call(Wr)
      }
      return !1
    }
  },
  7873: (rr, Wr, or) => {
    var mr = or(7881),
      xr = Object.prototype.hasOwnProperty;
    rr.exports = function(rr, Wr, or, Vr, Zr, dr) {
      var Rr = 1 & or,
        gr = mr(rr),
        Xr = gr.length;
      if (Xr != mr(Wr).length && !Rr) return !1;
      for (var nr = Xr; nr--;) {
        var Sr = gr[nr];
        if (!(Rr ? Sr in Wr : xr.call(Wr, Sr))) return !1
      }
      var Er = dr.get(rr),
        Br = dr.get(Wr);
      if (Er && Br) return Er == Wr && Br == rr;
      var Nr = !0;
      dr.set(rr, Wr), dr.set(Wr, rr);
      for (var Ur = Rr; ++nr < Xr;) {
        var zr = rr[Sr = gr[nr]],
          Dr = Wr[Sr];
        if (Vr) var pr = Rr ? Vr(Dr, zr, Sr, Wr, rr, dr) : Vr(zr, Dr, Sr, rr, Wr, dr);
        if (!(void 0 === pr ? zr === Dr || Zr(zr, Dr, or, Vr, dr) : pr)) {
          Nr = !1;
          break
        }
        Ur || (Ur = "constructor" == Sr)
      }
      if (Nr && !Ur) {
        var Kr = rr.constructor,
          Lr = Wr.constructor;
        Kr == Lr || !("constructor" in rr) || !("constructor" in Wr) || "function" == typeof Kr && Kr instanceof Kr && "function" == typeof Lr && Lr instanceof Lr || (Nr = !1)
      }
      return dr.delete(rr), dr.delete(Wr), Nr
    }
  },
  7304: (rr, Wr, or) => {
    var mr = "object" == typeof or.g && or.g && or.g.Object === Object && or.g;
    rr.exports = mr
  },
  7881: (rr, Wr, or) => {
    var mr = or(7888),
      xr = or(7896),
      Vr = or(7908);
    rr.exports = function(rr) {
      return mr(rr, Vr, xr)
    }
  },
  7561: (rr, Wr, or) => {
    var mr = or(7567);
    rr.exports = function(rr, Wr) {
      var or = rr.__data__;
      return mr(Wr) ? or["string" == typeof Wr ? "string" : "hash"] : or.map
    }
  },
  8e3: (rr, Wr, or) => {
    var mr = or(8002),
      xr = or(7908);
    rr.exports = function(rr) {
      for (var Wr = xr(rr), or = Wr.length; or--;) {
        var Vr = Wr[or],
          Zr = rr[Vr];
        Wr[or] = [Vr, Zr, mr(Zr)]
      }
      return Wr
    }
  },
  7444: (rr, Wr, or) => {
    var mr = or(7452),
      xr = or(7481);
    rr.exports = function(rr, Wr) {
      var or = xr(rr, Wr);
      return mr(or) ? or : void 0
    }
  },
  8513: (rr, Wr, or) => {
    var mr = or(7971)(Object.getPrototypeOf, Object);
    rr.exports = mr
  },
  7340: (rr, Wr, or) => {
    var mr = or(7338),
      xr = Object.prototype,
      Vr = xr.hasOwnProperty,
      Zr = xr.toString,
      dr = mr ? mr.toStringTag : void 0;
    rr.exports = function(rr) {
      var Wr = Vr.call(rr, dr),
        or = rr[dr];
      try {
        rr[dr] = void 0;
        var mr = !0
      } catch (Rr) {}
      var xr = Zr.call(rr);
      return mr && (Wr ? rr[dr] = or : delete rr[dr]), xr
    }
  },
  7896: (rr, Wr, or) => {
    var mr = or(7900),
      xr = or(7903),
      Vr = Object.prototype.propertyIsEnumerable,
      Zr = Object.getOwnPropertySymbols,
      dr = Zr ? function(rr) {
        return null == rr ? [] : (rr = Object(rr), mr(Zr(rr), (function(Wr) {
          return Vr.call(rr, Wr)
        })))
      } : xr;
    rr.exports = dr
  },
  7980: (rr, Wr, or) => {
    var mr = or(7984),
      xr = or(7553),
      Vr = or(7989),
      Zr = or(7992),
      dr = or(7994),
      Rr = or(7329),
      gr = or(7473),
      Xr = "[object Map]",
      nr = "[object Promise]",
      Sr = "[object Set]",
      Er = "[object WeakMap]",
      Br = "[object DataView]",
      Nr = gr(mr),
      Ur = gr(xr),
      zr = gr(Vr),
      Dr = gr(Zr),
      pr = gr(dr),
      Kr = Rr;
    (mr && Kr(new mr(new ArrayBuffer(1))) != Br || xr && Kr(new xr) != Xr || Vr && Kr(Vr.resolve()) != nr || Zr && Kr(new Zr) != Sr || dr && Kr(new dr) != Er) && (Kr = function(rr) {
      var Wr = Rr(rr),
        or = "[object Object]" == Wr ? rr.constructor : void 0,
        mr = or ? gr(or) : "";
      if (mr) switch (mr) {
        case Nr:
          return Br;
        case Ur:
          return Xr;
        case zr:
          return nr;
        case Dr:
          return Sr;
        case pr:
          return Er
      }
      return Wr
    }), rr.exports = Kr
  },
  7481: rr => {
    rr.exports = function(rr, Wr) {
      return null == rr ? void 0 : rr[Wr]
    }
  },
  8031: (rr, Wr, or) => {
    var mr = or(7390),
      xr = or(7745),
      Vr = or(7368),
      Zr = or(7708),
      dr = or(7702),
      Rr = or(7613);
    rr.exports = function(rr, Wr, or) {
      for (var gr = -1, Xr = (Wr = mr(Wr, rr)).length, nr = !1; ++gr < Xr;) {
        var Sr = Rr(Wr[gr]);
        if (!(nr = null != rr && or(rr, Sr))) break;
        rr = rr[Sr]
      }
      return nr || ++gr != Xr ? nr : !!(Xr = null == rr ? 0 : rr.length) && dr(Xr) && Zr(Sr, Xr) && (Vr(rr) || xr(rr))
    }
  },
  8279: rr => {
    var Wr = RegExp("[\\u200d\\ud800-\\udfff\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff\\ufe0e\\ufe0f]");
    rr.exports = function(rr) {
      return Wr.test(rr)
    }
  },
  7438: (rr, Wr, or) => {
    var mr = or(7440);
    rr.exports = function() {
      this.__data__ = mr ? mr(null) : {}, this.size = 0
    }
  },
  7484: rr => {
    rr.exports = function(rr) {
      var Wr = this.has(rr) && delete this.__data__[rr];
      return this.size -= Wr ? 1 : 0, Wr
    }
  },
  7486: (rr, Wr, or) => {
    var mr = or(7440),
      xr = Object.prototype.hasOwnProperty;
    rr.exports = function(rr) {
      var Wr = this.__data__;
      if (mr) {
        var or = Wr[rr];
        return "__lodash_hash_undefined__" === or ? void 0 : or
      }
      return xr.call(Wr, rr) ? Wr[rr] : void 0
    }
  },
  7495: (rr, Wr, or) => {
    var mr = or(7440),
      xr = Object.prototype.hasOwnProperty;
    rr.exports = function(rr) {
      var Wr = this.__data__;
      return mr ? void 0 !== Wr[rr] : xr.call(Wr, rr)
    }
  },
  7501: (rr, Wr, or) => {
    var mr = or(7440);
    rr.exports = function(rr, Wr) {
      var or = this.__data__;
      return this.size += this.has(rr) ? 0 : 1, or[rr] = mr && void 0 === Wr ? "__lodash_hash_undefined__" : Wr, this
    }
  },
  7741: (rr, Wr, or) => {
    var mr = or(7338),
      xr = or(7745),
      Vr = or(7368),
      Zr = mr ? mr.isConcatSpreadable : void 0;
    rr.exports = function(rr) {
      return Vr(rr) || xr(rr) || !!(Zr && rr && rr[Zr])
    }
  },
  7708: rr => {
    var Wr = /^(?:0|[1-9]\d*)$/;
    rr.exports = function(rr, or) {
      var mr = typeof rr;
      return !!(or = null == or ? 9007199254740991 : or) && ("number" == mr || "symbol" != mr && Wr.test(rr)) && rr > -1 && rr % 1 == 0 && rr < or
    }
  },
  7690: (rr, Wr, or) => {
    var mr = or(7533),
      xr = or(7698),
      Vr = or(7708),
      Zr = or(7282);
    rr.exports = function(rr, Wr, or) {
      if (!Zr(or)) return !1;
      var dr = typeof Wr;
      return !!("number" == dr ? xr(or) && Vr(Wr, or.length) : "string" == dr && Wr in or) && mr(or[Wr], rr)
    }
  },
  7394: (rr, Wr, or) => {
    var mr = or(7368),
      xr = or(7322),
      Vr = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
      Zr = /^\w*$/;
    rr.exports = function(rr, Wr) {
      if (mr(rr)) return !1;
      var or = typeof rr;
      return !("number" != or && "symbol" != or && "boolean" != or && null != rr && !xr(rr)) || (Zr.test(rr) || !Vr.test(rr) || null != Wr && rr in Object(Wr))
    }
  },
  7567: rr => {
    rr.exports = function(rr) {
      var Wr = typeof rr;
      return "string" == Wr || "number" == Wr || "symbol" == Wr || "boolean" == Wr ? "__proto__" !== rr : null === rr
    }
  },
  7469: (rr, Wr, or) => {
    var mr = or(7471),
      xr = function() {
        var rr = /[^.]+$/.exec(mr && mr.keys && mr.keys.IE_PROTO || "");
        return rr ? "Symbol(src)_1." + rr : ""
      }();
    rr.exports = function(rr) {
      return !!xr && xr in rr
    }
  },
  7954: rr => {
    var Wr = Object.prototype;
    rr.exports = function(rr) {
      var or = rr && rr.constructor;
      return rr === ("function" == typeof or && or.prototype || Wr)
    }
  },
  8002: (rr, Wr, or) => {
    var mr = or(7282);
    rr.exports = function(rr) {
      return rr === rr && !mr(rr)
    }
  },
  7518: rr => {
    rr.exports = function() {
      this.__data__ = [], this.size = 0
    }
  },
  7522: (rr, Wr, or) => {
    var mr = or(7525),
      xr = Array.prototype.splice;
    rr.exports = function(rr) {
      var Wr = this.__data__,
        or = mr(Wr, rr);
      return !(or < 0) && (or == Wr.length - 1 ? Wr.pop() : xr.call(Wr, or, 1), --this.size, !0)
    }
  },
  7540: (rr, Wr, or) => {
    var mr = or(7525);
    rr.exports = function(rr) {
      var Wr = this.__data__,
        or = mr(Wr, rr);
      return or < 0 ? void 0 : Wr[or][1]
    }
  },
  7544: (rr, Wr, or) => {
    var mr = or(7525);
    rr.exports = function(rr) {
      return mr(this.__data__, rr) > -1
    }
  },
  7551: (rr, Wr, or) => {
    var mr = or(7525);
    rr.exports = function(rr, Wr) {
      var or = this.__data__,
        xr = mr(or, rr);
      return xr < 0 ? (++this.size, or.push([rr, Wr])) : or[xr][1] = Wr, this
    }
  },
  7423: (rr, Wr, or) => {
    var mr = or(7432),
      xr = or(7509),
      Vr = or(7553);
    rr.exports = function() {
      this.size = 0, this.__data__ = {
        hash: new mr,
        map: new(Vr || xr),
        string: new mr
      }
    }
  },
  7555: (rr, Wr, or) => {
    var mr = or(7561);
    rr.exports = function(rr) {
      var Wr = mr(this, rr).delete(rr);
      return this.size -= Wr ? 1 : 0, Wr
    }
  },
  7575: (rr, Wr, or) => {
    var mr = or(7561);
    rr.exports = function(rr) {
      return mr(this, rr).get(rr)
    }
  },
  7581: (rr, Wr, or) => {
    var mr = or(7561);
    rr.exports = function(rr) {
      return mr(this, rr).has(rr)
    }
  },
  7590: (rr, Wr, or) => {
    var mr = or(7561);
    rr.exports = function(rr, Wr) {
      var or = mr(this, rr),
        xr = or.size;
      return or.set(rr, Wr), this.size += or.size == xr ? 0 : 1, this
    }
  },
  7857: rr => {
    rr.exports = function(rr) {
      var Wr = -1,
        or = Array(rr.size);
      return rr.forEach((function(rr, mr) {
        or[++Wr] = [mr, rr]
      })), or
    }
  },
  8005: rr => {
    rr.exports = function(rr, Wr) {
      return function(or) {
        return null != or && (or[rr] === Wr && (void 0 !== Wr || rr in Object(or)))
      }
    }
  },
  7407: (rr, Wr, or) => {
    var mr = or(7414);
    rr.exports = function(rr) {
      var Wr = mr(rr, (function(rr) {
          return 500 === or.size && or.clear(), rr
        })),
        or = Wr.cache;
      return Wr
    }
  },
  7440: (rr, Wr, or) => {
    var mr = or(7444)(Object, "create");
    rr.exports = mr
  },
  7963: (rr, Wr, or) => {
    var mr = or(7971)(Object.keys, Object);
    rr.exports = mr
  },
  7943: (rr, Wr, or) => {
    rr = or.nmd(rr);
    var mr = or(7304),
      xr = Wr && !Wr.nodeType && Wr,
      Vr = xr && rr && !rr.nodeType && rr,
      Zr = Vr && Vr.exports === xr && mr.process,
      dr = function() {
        try {
          var rr = Vr && Vr.require && Vr.require("util").types;
          return rr || Zr && Zr.binding && Zr.binding("util")
        } catch (Wr) {}
      }();
    rr.exports = dr
  },
  7347: rr => {
    var Wr = Object.prototype.toString;
    rr.exports = function(rr) {
      return Wr.call(rr)
    }
  },
  7971: rr => {
    rr.exports = function(rr, Wr) {
      return function(or) {
        return rr(Wr(or))
      }
    }
  },
  8120: (rr, Wr, or) => {
    var mr = or(8122),
      xr = Math.max;
    rr.exports = function(rr, Wr, or) {
      return Wr = xr(void 0 === Wr ? rr.length - 1 : Wr, 0),
        function() {
          for (var Vr = arguments, Zr = -1, dr = xr(Vr.length - Wr, 0), Rr = Array(dr); ++Zr < dr;) Rr[Zr] = Vr[Wr + Zr];
          Zr = -1;
          for (var gr = Array(Wr + 1); ++Zr < Wr;) gr[Zr] = Vr[Zr];
          return gr[Wr] = or(Rr), mr(rr, this, gr)
        }
    }
  },
  7297: (rr, Wr, or) => {
    var mr = or(7304),
      xr = "object" == typeof self && self && self.Object === Object && self,
      Vr = mr || xr || Function("return this")();
    rr.exports = Vr
  },
  7826: rr => {
    rr.exports = function(rr) {
      return this.__data__.set(rr, "__lodash_hash_undefined__"), this
    }
  },
  7828: rr => {
    rr.exports = function(rr) {
      return this.__data__.has(rr)
    }
  },
  7866: rr => {
    rr.exports = function(rr) {
      var Wr = -1,
        or = Array(rr.size);
      return rr.forEach((function(rr) {
        or[++Wr] = rr
      })), or
    }
  },
  8124: (rr, Wr, or) => {
    var mr = or(8133),
      xr = or(8149)(mr);
    rr.exports = xr
  },
  8149: rr => {
    var Wr = Date.now;
    rr.exports = function(rr) {
      var or = 0,
        mr = 0;
      return function() {
        var xr = Wr(),
          Vr = 16 - (xr - mr);
        if (mr = xr, Vr > 0) {
          if (++or >= 800) return arguments[0]
        } else or = 0;
        return rr.apply(void 0, arguments)
      }
    }
  },
  7772: (rr, Wr, or) => {
    var mr = or(7509);
    rr.exports = function() {
      this.__data__ = new mr, this.size = 0
    }
  },
  7775: rr => {
    rr.exports = function(rr) {
      var Wr = this.__data__,
        or = Wr.delete(rr);
      return this.size = Wr.size, or
    }
  },
  7779: rr => {
    rr.exports = function(rr) {
      return this.__data__.get(rr)
    }
  },
  7787: rr => {
    rr.exports = function(rr) {
      return this.__data__.has(rr)
    }
  },
  7792: (rr, Wr, or) => {
    var mr = or(7509),
      xr = or(7553),
      Vr = or(7417);
    rr.exports = function(rr, Wr) {
      var or = this.__data__;
      if (or instanceof mr) {
        var Zr = or.__data__;
        if (!xr || Zr.length < 199) return Zr.push([rr, Wr]), this.size = ++or.size, this;
        or = this.__data__ = new Vr(Zr)
      }
      return or.set(rr, Wr), this.size = or.size, this
    }
  },
  8207: rr => {
    rr.exports = function(rr, Wr, or) {
      for (var mr = or - 1, xr = rr.length; ++mr < xr;)
        if (rr[mr] === Wr) return mr;
      return -1
    }
  },
  8284: (rr, Wr, or) => {
    var mr = or(8290),
      xr = or(8279),
      Vr = or(8296);
    rr.exports = function(rr) {
      return xr(rr) ? Vr(rr) : mr(rr)
    }
  },
  7402: (rr, Wr, or) => {
    var mr = or(7407),
      xr = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
      Vr = /\\(\\)?/g,
      Zr = mr((function(rr) {
        var Wr = [];
        return 46 === rr.charCodeAt(0) && Wr.push(""), rr.replace(xr, (function(rr, or, mr, xr) {
          Wr.push(mr ? xr.replace(Vr, "$1") : or || rr)
        })), Wr
      }));
    rr.exports = Zr
  },
  7613: (rr, Wr, or) => {
    var mr = or(7322);
    rr.exports = function(rr) {
      if ("string" == typeof rr || mr(rr)) return rr;
      var Wr = rr + "";
      return "0" == Wr && 1 / rr == -1 / 0 ? "-0" : Wr
    }
  },
  7473: rr => {
    var Wr = Function.prototype.toString;
    rr.exports = function(rr) {
      if (null != rr) {
        try {
          return Wr.call(rr)
        } catch (or) {}
        try {
          return rr + ""
        } catch (or) {}
      }
      return ""
    }
  },
  7319: rr => {
    var Wr = /\s/;
    rr.exports = function(rr) {
      for (var or = rr.length; or-- && Wr.test(rr.charAt(or)););
      return or
    }
  },
  8296: rr => {
    var Wr = "\\ud800-\\udfff",
      or = "[" + Wr + "]",
      mr = "[\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff]",
      xr = "\\ud83c[\\udffb-\\udfff]",
      Vr = "[^" + Wr + "]",
      Zr = "(?:\\ud83c[\\udde6-\\uddff]){2}",
      dr = "[\\ud800-\\udbff][\\udc00-\\udfff]",
      Rr = "(?:" + mr + "|" + xr + ")" + "?",
      gr = "[\\ufe0e\\ufe0f]?",
      Xr = gr + Rr + ("(?:\\u200d(?:" + [Vr, Zr, dr].join("|") + ")" + gr + Rr + ")*"),
      nr = "(?:" + [Vr + mr + "?", mr, Zr, dr, or].join("|") + ")",
      Sr = RegExp(xr + "(?=" + xr + ")|" + nr + Xr, "g");
    rr.exports = function(rr) {
      return rr.match(Sr) || []
    }
  },
  8140: rr => {
    rr.exports = function(rr) {
      return function() {
        return rr
      }
    }
  },
  7277: (rr, Wr, or) => {
    var mr = or(7282),
      xr = or(7291),
      Vr = or(7309),
      Zr = Math.max,
      dr = Math.min;
    rr.exports = function(rr, Wr, or) {
      var Rr, gr, Xr, nr, Sr, Er, Br = 0,
        Nr = !1,
        Ur = !1,
        zr = !0;
      if ("function" != typeof rr) throw new TypeError("Expected a function");

      function Dr(Wr) {
        var or = Rr,
          mr = gr;
        return Rr = gr = void 0, Br = Wr, nr = rr.apply(mr, or)
      }

      function pr(rr) {
        var or = rr - Er;
        return void 0 === Er || or >= Wr || or < 0 || Ur && rr - Br >= Xr
      }

      function Kr() {
        var rr = xr();
        if (pr(rr)) return Lr(rr);
        Sr = setTimeout(Kr, function(rr) {
          var or = Wr - (rr - Er);
          return Ur ? dr(or, Xr - (rr - Br)) : or
        }(rr))
      }

      function Lr(rr) {
        return Sr = void 0, zr && Rr ? Dr(rr) : (Rr = gr = void 0, nr)
      }

      function lr() {
        var rr = xr(),
          or = pr(rr);
        if (Rr = arguments, gr = this, Er = rr, or) {
          if (void 0 === Sr) return function(rr) {
            return Br = rr, Sr = setTimeout(Kr, Wr), Nr ? Dr(rr) : nr
          }(Er);
          if (Ur) return clearTimeout(Sr), Sr = setTimeout(Kr, Wr), Dr(Er)
        }
        return void 0 === Sr && (Sr = setTimeout(Kr, Wr)), nr
      }
      return Wr = Vr(Wr) || 0, mr(or) && (Nr = !!or.leading, Xr = (Ur = "maxWait" in or) ? Zr(Vr(or.maxWait) || 0, Wr) : Xr, zr = "trailing" in or ? !!or.trailing : zr), lr.cancel = function() {
        void 0 !== Sr && clearTimeout(Sr), Br = 0, Rr = Er = gr = Sr = void 0
      }, lr.flush = function() {
        return void 0 === Sr ? nr : Lr(xr())
      }, lr
    }
  },
  7533: rr => {
    rr.exports = function(rr, Wr) {
      return rr === Wr || rr !== rr && Wr !== Wr
    }
  },
  8471: (rr, Wr, or) => {
    var mr = or(8476),
      xr = or(8478),
      Vr = or(7757),
      Zr = or(7368),
      dr = or(7690);
    rr.exports = function(rr, Wr, or) {
      var Rr = Zr(rr) ? mr : xr;
      return or && dr(rr, Wr, or) && (Wr = void 0), Rr(rr, Vr(Wr, 3))
    }
  },
  8555: (rr, Wr, or) => {
    var mr = or(8559)(or(8565));
    rr.exports = mr
  },
  8565: (rr, Wr, or) => {
    var mr = or(8203),
      xr = or(7757),
      Vr = or(8573),
      Zr = Math.max;
    rr.exports = function(rr, Wr, or) {
      var dr = null == rr ? 0 : rr.length;
      if (!dr) return -1;
      var Rr = null == or ? 0 : Vr(or);
      return Rr < 0 && (Rr = Zr(dr + Rr, 0)), mr(rr, xr(Wr, 3), Rr)
    }
  },
  8398: (rr, Wr, or) => {
    var mr = or(7725),
      xr = or(8406);
    rr.exports = function(rr, Wr) {
      return mr(xr(rr, Wr), 1)
    }
  },
  7381: (rr, Wr, or) => {
    var mr = or(7383);
    rr.exports = function(rr, Wr, or) {
      var xr = null == rr ? void 0 : mr(rr, Wr);
      return void 0 === xr ? or : xr
    }
  },
  8017: (rr, Wr, or) => {
    var mr = or(8023),
      xr = or(8031);
    rr.exports = function(rr, Wr) {
      return null != rr && xr(rr, Wr, mr)
    }
  },
  8035: rr => {
    rr.exports = function(rr) {
      return rr
    }
  },
  7745: (rr, Wr, or) => {
    var mr = or(7752),
      xr = or(7355),
      Vr = Object.prototype,
      Zr = Vr.hasOwnProperty,
      dr = Vr.propertyIsEnumerable,
      Rr = mr(function() {
        return arguments
      }()) ? mr : function(rr) {
        return xr(rr) && Zr.call(rr, "callee") && !dr.call(rr, "callee")
      };
    rr.exports = Rr
  },
  7368: rr => {
    var Wr = Array.isArray;
    rr.exports = Wr
  },
  7698: (rr, Wr, or) => {
    var mr = or(7460),
      xr = or(7702);
    rr.exports = function(rr) {
      return null != rr && xr(rr.length) && !mr(rr)
    }
  },
  8520: (rr, Wr, or) => {
    var mr = or(7329),
      xr = or(7355);
    rr.exports = function(rr) {
      return !0 === rr || !1 === rr || xr(rr) && "[object Boolean]" == mr(rr)
    }
  },
  7922: (rr, Wr, or) => {
    rr = or.nmd(rr);
    var mr = or(7297),
      xr = or(7924),
      Vr = Wr && !Wr.nodeType && Wr,
      Zr = Vr && rr && !rr.nodeType && rr,
      dr = Zr && Zr.exports === Vr ? mr.zn : void 0,
      Rr = (dr ? dr.isBuffer : void 0) || xr;
    rr.exports = Rr
  },
  8414: (rr, Wr, or) => {
    var mr = or(7799);
    rr.exports = function(rr, Wr) {
      return mr(rr, Wr)
    }
  },
  7460: (rr, Wr, or) => {
    var mr = or(7329),
      xr = or(7282);
    rr.exports = function(rr) {
      if (!xr(rr)) return !1;
      var Wr = mr(rr);
      return "[object Function]" == Wr || "[object GeneratorFunction]" == Wr || "[object AsyncFunction]" == Wr || "[object Proxy]" == Wr
    }
  },
  7702: rr => {
    rr.exports = function(rr) {
      return "number" == typeof rr && rr > -1 && rr % 1 == 0 && rr <= 9007199254740991
    }
  },
  7376: (rr, Wr, or) => {
    var mr = or(7378);
    rr.exports = function(rr) {
      return mr(rr) && rr != +rr
    }
  },
  7622: rr => {
    rr.exports = function(rr) {
      return null == rr
    }
  },
  7378: (rr, Wr, or) => {
    var mr = or(7329),
      xr = or(7355);
    rr.exports = function(rr) {
      return "number" == typeof rr || xr(rr) && "[object Number]" == mr(rr)
    }
  },
  7282: rr => {
    rr.exports = function(rr) {
      var Wr = typeof rr;
      return null != rr && ("object" == Wr || "function" == Wr)
    }
  },
  7355: rr => {
    rr.exports = function(rr) {
      return null != rr && "object" == typeof rr
    }
  },
  8510: (rr, Wr, or) => {
    var mr = or(7329),
      xr = or(8513),
      Vr = or(7355),
      Zr = Function.prototype,
      dr = Object.prototype,
      Rr = Zr.toString,
      gr = dr.hasOwnProperty,
      Xr = Rr.call(Object);
    rr.exports = function(rr) {
      if (!Vr(rr) || "[object Object]" != mr(rr)) return !1;
      var Wr = xr(rr);
      if (null === Wr) return !0;
      var or = gr.call(Wr, "constructor") && Wr.constructor;
      return "function" == typeof or && or instanceof or && Rr.call(or) == Xr
    }
  },
  7364: (rr, Wr, or) => {
    var mr = or(7329),
      xr = or(7368),
      Vr = or(7355);
    rr.exports = function(rr) {
      return "string" == typeof rr || !xr(rr) && Vr(rr) && "[object String]" == mr(rr)
    }
  },
  7322: (rr, Wr, or) => {
    var mr = or(7329),
      xr = or(7355);
    rr.exports = function(rr) {
      return "symbol" == typeof rr || xr(rr) && "[object Symbol]" == mr(rr)
    }
  },
  7926: (rr, Wr, or) => {
    var mr = or(7933),
      xr = or(7940),
      Vr = or(7943),
      Zr = Vr && Vr.isTypedArray,
      dr = Zr ? xr(Zr) : mr;
    rr.exports = dr
  },
  7908: (rr, Wr, or) => {
    var mr = or(7911),
      xr = or(7951),
      Vr = or(7698);
    rr.exports = function(rr) {
      return Vr(rr) ? mr(rr) : xr(rr)
    }
  },
  8501: rr => {
    rr.exports = function(rr) {
      var Wr = null == rr ? 0 : rr.length;
      return Wr ? rr[Wr - 1] : void 0
    }
  },
  8406: (rr, Wr, or) => {
    var mr = or(7606),
      xr = or(7757),
      Vr = or(8060),
      Zr = or(7368);
    rr.exports = function(rr, Wr) {
      return (Zr(rr) ? mr : Vr)(rr, xr(Wr, 3))
    }
  },
  8459: (rr, Wr, or) => {
    var mr = or(8462),
      xr = or(8078),
      Vr = or(7757);
    rr.exports = function(rr, Wr) {
      var or = {};
      return Wr = Vr(Wr, 3), xr(rr, (function(rr, xr, Vr) {
        mr(or, xr, Wr(rr, xr, Vr))
      })), or
    }
  },
  8361: (rr, Wr, or) => {
    var mr = or(8369),
      xr = or(8373),
      Vr = or(8035);
    rr.exports = function(rr) {
      return rr && rr.length ? mr(rr, Vr, xr) : void 0
    }
  },
  7414: (rr, Wr, or) => {
    var mr = or(7417);

    function xr(rr, Wr) {
      if ("function" != typeof rr || null != Wr && "function" != typeof Wr) throw new TypeError("Expected a function");
      var or = function() {
        var mr = arguments,
          xr = Wr ? Wr.apply(this, mr) : mr[0],
          Vr = or.cache;
        if (Vr.has(xr)) return Vr.get(xr);
        var Zr = rr.apply(this, mr);
        return or.cache = Vr.set(xr, Zr) || Vr, Zr
      };
      return or.cache = new(xr.Cache || mr), or
    }
    xr.Cache = mr, rr.exports = xr
  },
  8382: (rr, Wr, or) => {
    var mr = or(8369),
      xr = or(8391),
      Vr = or(8035);
    rr.exports = function(rr) {
      return rr && rr.length ? mr(rr, Vr, xr) : void 0
    }
  },
  8225: rr => {
    rr.exports = function() {}
  },
  7291: (rr, Wr, or) => {
    var mr = or(7297);
    rr.exports = function() {
      return mr.Date.now()
    }
  },
  8044: (rr, Wr, or) => {
    var mr = or(8049),
      xr = or(8058),
      Vr = or(7394),
      Zr = or(7613);
    rr.exports = function(rr) {
      return Vr(rr) ? mr(Zr(rr)) : xr(rr)
    }
  },
  7673: (rr, Wr, or) => {
    var mr = or(7680)();
    rr.exports = mr
  },
  8536: (rr, Wr, or) => {
    var mr = or(7837),
      xr = or(7757),
      Vr = or(8543),
      Zr = or(7368),
      dr = or(7690);
    rr.exports = function(rr, Wr, or) {
      var Rr = Zr(rr) ? mr : Vr;
      return or && dr(rr, Wr, or) && (Wr = void 0), Rr(rr, xr(Wr, 3))
    }
  },
  7723: (rr, Wr, or) => {
    var mr = or(7725),
      xr = or(7755),
      Vr = or(8115),
      Zr = or(7690),
      dr = Vr((function(rr, Wr) {
        if (null == rr) return [];
        var or = Wr.length;
        return or > 1 && Zr(rr, Wr[0], Wr[1]) ? Wr = [] : or > 2 && Zr(Wr[0], Wr[1], Wr[2]) && (Wr = [Wr[0]]), xr(rr, mr(Wr, 1), [])
      }));
    rr.exports = dr
  },
  7903: rr => {
    rr.exports = function() {
      return []
    }
  },
  7924: rr => {
    rr.exports = function() {
      return !1
    }
  },
  7268: (rr, Wr, or) => {
    var mr = or(7277),
      xr = or(7282);
    rr.exports = function(rr, Wr, or) {
      var Vr = !0,
        Zr = !0;
      if ("function" != typeof rr) throw new TypeError("Expected a function");
      return xr(or) && (Vr = "leading" in or ? !!or.leading : Vr, Zr = "trailing" in or ? !!or.trailing : Zr), mr(rr, Wr, {
        leading: Vr,
        maxWait: Wr,
        trailing: Zr
      })
    }
  },
  7717: (rr, Wr, or) => {
    var mr = or(7309),
      xr = 1 / 0;
    rr.exports = function(rr) {
      return rr ? (rr = mr(rr)) === xr || rr === -1 / 0 ? 17976931348623157e292 * (rr < 0 ? -1 : 1) : rr === rr ? rr : 0 : 0 === rr ? rr : 0
    }
  },
  8573: (rr, Wr, or) => {
    var mr = or(7717);
    rr.exports = function(rr) {
      var Wr = mr(rr),
        or = Wr % 1;
      return Wr === Wr ? or ? Wr - or : Wr : 0
    }
  },
  7309: (rr, Wr, or) => {
    var mr = or(7312),
      xr = or(7282),
      Vr = or(7322),
      Zr = /^[-+]0x[0-9a-f]+$/i,
      dr = /^0b[01]+$/i,
      Rr = /^0o[0-7]+$/i,
      gr = parseInt;
    rr.exports = function(rr) {
      if ("number" == typeof rr) return rr;
      if (Vr(rr)) return NaN;
      if (xr(rr)) {
        var Wr = "function" == typeof rr.valueOf ? rr.valueOf() : rr;
        rr = xr(Wr) ? Wr + "" : Wr
      }
      if ("string" != typeof rr) return 0 === rr ? rr : +rr;
      rr = mr(rr);
      var or = dr.test(rr);
      return or || Rr.test(rr) ? gr(rr.slice(2), or ? 2 : 8) : Zr.test(rr) ? NaN : +rr
    }
  },
  7596: (rr, Wr, or) => {
    var mr = or(7598);
    rr.exports = function(rr) {
      return null == rr ? "" : mr(rr)
    }
  },
  8190: (rr, Wr, or) => {
    var mr = or(7757),
      xr = or(8194);
    rr.exports = function(rr, Wr) {
      return rr && rr.length ? xr(rr, mr(Wr, 2)) : []
    }
  },
  8246: (rr, Wr, or) => {
    var mr = or(8255)("toUpperCase");
    rr.exports = mr
  },
  7176: (rr, Wr, or) => {
    var mr = or(7179);

    function xr() {}

    function Vr() {}
    Vr.resetWarningCache = xr, rr.exports = function() {
      function rr(rr, Wr, or, xr, Vr, Zr) {
        if (Zr !== mr) {
          var dr = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw dr.name = "Invariant Violation", dr
        }
      }

      function Wr() {
        return rr
      }
      rr.isRequired = rr;
      var or = {
        array: rr,
        bigint: rr,
        bool: rr,
        func: rr,
        number: rr,
        object: rr,
        string: rr,
        symbol: rr,
        any: rr,
        arrayOf: Wr,
        element: rr,
        elementType: rr,
        instanceOf: Wr,
        node: rr,
        objectOf: Wr,
        oneOf: Wr,
        oneOfType: Wr,
        shape: Wr,
        exact: Wr,
        checkPropTypes: Vr,
        resetWarningCache: xr
      };
      return or.PropTypes = or, or
    }
  },
  7174: (rr, Wr, or) => {
    rr.exports = or(7176)()
  },
  7179: rr => {
    rr.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  8313: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => GW
    });
    var mr = or(68),
      xr = or(7174),
      Vr = or.n(xr);
    const {
      getOwnPropertyNames: Zr,
      getOwnPropertySymbols: dr
    } = Object, {
      hasOwnProperty: Rr
    } = Object.prototype;

    function gr(rr, Wr) {
      return function(or, mr, xr) {
        return rr(or, mr, xr) && Wr(or, mr, xr)
      }
    }

    function Xr(rr) {
      return function(Wr, or, mr) {
        if (!Wr || !or || "object" !== typeof Wr || "object" !== typeof or) return rr(Wr, or, mr);
        const {
          cache: xr
        } = mr, Vr = xr.get(Wr), Zr = xr.get(or);
        if (Vr && Zr) return Vr === or && Zr === Wr;
        xr.set(Wr, or), xr.set(or, Wr);
        const dr = rr(Wr, or, mr);
        return xr.delete(Wr), xr.delete(or), dr
      }
    }

    function nr(rr) {
      return Zr(rr).concat(dr(rr))
    }
    const Sr = Object.hasOwn || ((rr, Wr) => Rr.call(rr, Wr));

    function Er(rr, Wr) {
      return rr === Wr || !rr && !Wr && rr !== rr && Wr !== Wr
    }
    const {
      getOwnPropertyDescriptor: Br,
      keys: Nr
    } = Object;

    function Ur(rr, Wr) {
      return rr.byteLength === Wr.byteLength && wr(new Uint8Array(rr), new Uint8Array(Wr))
    }

    function zr(rr, Wr, or) {
      let mr = rr.length;
      if (Wr.length !== mr) return !1;
      for (; mr-- > 0;)
        if (!or.equals(rr[mr], Wr[mr], mr, mr, rr, Wr, or)) return !1;
      return !0
    }

    function Dr(rr, Wr) {
      return rr.byteLength === Wr.byteLength && wr(new Uint8Array(rr.buffer, rr.byteOffset, rr.byteLength), new Uint8Array(Wr.buffer, Wr.byteOffset, Wr.byteLength))
    }

    function pr(rr, Wr) {
      return Er(rr.getTime(), Wr.getTime())
    }

    function Kr(rr, Wr) {
      return rr.name === Wr.name && rr.message === Wr.message && rr.cause === Wr.cause && rr.stack === Wr.stack
    }

    function Lr(rr, Wr) {
      return rr === Wr
    }

    function lr(rr, Wr, or) {
      const mr = rr.size;
      if (mr !== Wr.size) return !1;
      if (!mr) return !0;
      const xr = new Array(mr),
        Vr = rr.entries();
      let Zr, dr, Rr = 0;
      for (;
        (Zr = Vr.next()) && !Zr.done;) {
        const mr = Wr.entries();
        let Vr = !1,
          gr = 0;
        for (;
          (dr = mr.next()) && !dr.done;) {
          if (xr[gr]) {
            gr++;
            continue
          }
          const mr = Zr.value,
            Xr = dr.value;
          if (or.equals(mr[0], Xr[0], Rr, gr, rr, Wr, or) && or.equals(mr[1], Xr[1], mr[0], Xr[0], rr, Wr, or)) {
            Vr = xr[gr] = !0;
            break
          }
          gr++
        }
        if (!Vr) return !1;
        Rr++
      }
      return !0
    }
    const Qr = Er;

    function Fr(rr, Wr, or) {
      const mr = Nr(rr);
      let xr = mr.length;
      if (Nr(Wr).length !== xr) return !1;
      for (; xr-- > 0;)
        if (!kr(rr, Wr, or, mr[xr])) return !1;
      return !0
    }

    function ar(rr, Wr, or) {
      const mr = nr(rr);
      let xr, Vr, Zr, dr = mr.length;
      if (nr(Wr).length !== dr) return !1;
      for (; dr-- > 0;) {
        if (xr = mr[dr], !kr(rr, Wr, or, xr)) return !1;
        if (Vr = Br(rr, xr), Zr = Br(Wr, xr), (Vr || Zr) && (!Vr || !Zr || Vr.configurable !== Zr.configurable || Vr.enumerable !== Zr.enumerable || Vr.writable !== Zr.writable)) return !1
      }
      return !0
    }

    function Cr(rr, Wr) {
      return Er(rr.valueOf(), Wr.valueOf())
    }

    function Ar(rr, Wr) {
      return rr.source === Wr.source && rr.flags === Wr.flags
    }

    function fr(rr, Wr, or) {
      const mr = rr.size;
      if (mr !== Wr.size) return !1;
      if (!mr) return !0;
      const xr = new Array(mr),
        Vr = rr.values();
      let Zr, dr;
      for (;
        (Zr = Vr.next()) && !Zr.done;) {
        const mr = Wr.values();
        let Vr = !1,
          Rr = 0;
        for (;
          (dr = mr.next()) && !dr.done;) {
          if (!xr[Rr] && or.equals(Zr.value, dr.value, Zr.value, dr.value, rr, Wr, or)) {
            Vr = xr[Rr] = !0;
            break
          }
          Rr++
        }
        if (!Vr) return !1
      }
      return !0
    }

    function wr(rr, Wr) {
      let or = rr.byteLength;
      if (Wr.byteLength !== or || rr.byteOffset !== Wr.byteOffset) return !1;
      for (; or-- > 0;)
        if (rr[or] !== Wr[or]) return !1;
      return !0
    }

    function Or(rr, Wr) {
      return rr.hostname === Wr.hostname && rr.pathname === Wr.pathname && rr.protocol === Wr.protocol && rr.port === Wr.port && rr.hash === Wr.hash && rr.username === Wr.username && rr.password === Wr.password
    }

    function kr(rr, Wr, or, mr) {
      return !("_owner" !== mr && "__o" !== mr && "__v" !== mr || !rr.$$typeof && !Wr.$$typeof) || Sr(Wr, mr) && or.equals(rr[mr], Wr[mr], mr, mr, rr, Wr, or)
    }
    const hr = {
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
      cr = Object.prototype.toString;

    function br(rr) {
      let {
        areArrayBuffersEqual: Wr,
        areArraysEqual: or,
        areDataViewsEqual: mr,
        areDatesEqual: xr,
        areErrorsEqual: Vr,
        areFunctionsEqual: Zr,
        areMapsEqual: dr,
        areNumbersEqual: Rr,
        areObjectsEqual: gr,
        arePrimitiveWrappersEqual: Xr,
        areRegExpsEqual: nr,
        areSetsEqual: Sr,
        areTypedArraysEqual: Er,
        areUrlsEqual: Br,
        unknownTagComparators: Nr
      } = rr;
      return function(rr, Ur, zr) {
        if (rr === Ur) return !0;
        if (null == rr || null == Ur) return !1;
        const Dr = typeof rr;
        if (Dr !== typeof Ur) return !1;
        if ("object" !== Dr) return "number" === Dr ? Rr(rr, Ur, zr) : "function" === Dr && Zr(rr, Ur, zr);
        const pr = rr.constructor;
        if (pr !== Ur.constructor) return !1;
        if (pr === Object) return gr(rr, Ur, zr);
        if (Array.isArray(rr)) return or(rr, Ur, zr);
        if (pr === Date) return xr(rr, Ur, zr);
        if (pr === RegExp) return nr(rr, Ur, zr);
        if (pr === Map) return dr(rr, Ur, zr);
        if (pr === Set) return Sr(rr, Ur, zr);
        const Kr = cr.call(rr);
        if ("[object Date]" === Kr) return xr(rr, Ur, zr);
        if ("[object RegExp]" === Kr) return nr(rr, Ur, zr);
        if ("[object Map]" === Kr) return dr(rr, Ur, zr);
        if ("[object Set]" === Kr) return Sr(rr, Ur, zr);
        if ("[object Object]" === Kr) return "function" !== typeof rr.then && "function" !== typeof Ur.then && gr(rr, Ur, zr);
        if ("[object URL]" === Kr) return Br(rr, Ur, zr);
        if ("[object Error]" === Kr) return Vr(rr, Ur, zr);
        if ("[object Arguments]" === Kr) return gr(rr, Ur, zr);
        if (hr[Kr]) return Er(rr, Ur, zr);
        if ("[object ArrayBuffer]" === Kr) return Wr(rr, Ur, zr);
        if ("[object DataView]" === Kr) return mr(rr, Ur, zr);
        if ("[object Boolean]" === Kr || "[object Number]" === Kr || "[object String]" === Kr) return Xr(rr, Ur, zr);
        if (Nr) {
          let Wr = Nr[Kr];
          if (!Wr) {
            const or = null != (Lr = rr) ? Lr[Symbol.toStringTag] : void 0;
            or && (Wr = Nr[or])
          }
          if (Wr) return Wr(rr, Ur, zr)
        }
        var Lr;
        return !1
      }
    }
    const Gr = tr();
    tr({
      strict: !0
    }), tr({
      circular: !0
    }), tr({
      circular: !0,
      strict: !0
    }), tr({
      createInternalComparator: () => Er
    }), tr({
      strict: !0,
      createInternalComparator: () => Er
    }), tr({
      circular: !0,
      createInternalComparator: () => Er
    }), tr({
      circular: !0,
      createInternalComparator: () => Er,
      strict: !0
    });

    function tr() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        circular: Wr = !1,
        createInternalComparator: or,
        createState: mr,
        strict: xr = !1
      } = rr, Vr = function(rr) {
        let {
          circular: Wr,
          createCustomConfig: or,
          strict: mr
        } = rr, xr = {
          areArrayBuffersEqual: Ur,
          areArraysEqual: mr ? ar : zr,
          areDataViewsEqual: Dr,
          areDatesEqual: pr,
          areErrorsEqual: Kr,
          areFunctionsEqual: Lr,
          areMapsEqual: mr ? gr(lr, ar) : lr,
          areNumbersEqual: Qr,
          areObjectsEqual: mr ? ar : Fr,
          arePrimitiveWrappersEqual: Cr,
          areRegExpsEqual: Ar,
          areSetsEqual: mr ? gr(fr, ar) : fr,
          areTypedArraysEqual: mr ? gr(wr, ar) : wr,
          areUrlsEqual: Or,
          unknownTagComparators: void 0
        };
        if (or && (xr = Object.assign({}, xr, or(xr))), Wr) {
          const rr = Xr(xr.areArraysEqual),
            Wr = Xr(xr.areMapsEqual),
            or = Xr(xr.areObjectsEqual),
            mr = Xr(xr.areSetsEqual);
          xr = Object.assign({}, xr, {
            areArraysEqual: rr,
            areMapsEqual: Wr,
            areObjectsEqual: or,
            areSetsEqual: mr
          })
        }
        return xr
      }(rr), Zr = br(Vr);
      var dr;
      return function(rr) {
        let {
          circular: Wr,
          comparator: or,
          createState: mr,
          equals: xr,
          strict: Vr
        } = rr;
        if (mr) return function(rr, Zr) {
          const {
            cache: dr = (Wr ? new WeakMap : void 0),
            meta: Rr
          } = mr();
          return or(rr, Zr, {
            cache: dr,
            equals: xr,
            meta: Rr,
            strict: Vr
          })
        };
        if (Wr) return function(rr, Wr) {
          return or(rr, Wr, {
            cache: new WeakMap,
            equals: xr,
            meta: void 0,
            strict: Vr
          })
        };
        const Zr = {
          cache: void 0,
          equals: xr,
          meta: void 0,
          strict: Vr
        };
        return function(rr, Wr) {
          return or(rr, Wr, Zr)
        }
      }({
        circular: Wr,
        comparator: Zr,
        createState: mr,
        equals: or ? or(Zr) : (dr = Zr, function(rr, Wr, or, mr, xr, Vr, Zr) {
          return dr(rr, Wr, Zr)
        }),
        strict: xr
      })
    }

    function er(rr) {
      var Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        or = -1;
      requestAnimationFrame((function mr(xr) {
        or < 0 && (or = xr), xr - or > Wr ? (rr(xr), or = -1) : function(rr) {
          "undefined" !== typeof requestAnimationFrame && requestAnimationFrame(rr)
        }(mr)
      }))
    }

    function Ir(rr) {
      return Ir = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, Ir(rr)
    }

    function vr(rr) {
      return function(rr) {
        if (Array.isArray(rr)) return rr
      }(rr) || function(rr) {
        if ("undefined" !== typeof Symbol && null != rr[Symbol.iterator] || null != rr["@@iterator"]) return Array.from(rr)
      }(rr) || function(rr, Wr) {
        if (!rr) return;
        if ("string" === typeof rr) return Mr(rr, Wr);
        var or = Object.prototype.toString.call(rr).slice(8, -1);
        "Object" === or && rr.constructor && (or = rr.constructor.name);
        if ("Map" === or || "Set" === or) return Array.from(rr);
        if ("Arguments" === or || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(or)) return Mr(rr, Wr)
      }(rr) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Mr(rr, Wr) {
      (null == Wr || Wr > rr.length) && (Wr = rr.length);
      for (var or = 0, mr = new Array(Wr); or < Wr; or++) mr[or] = rr[or];
      return mr
    }

    function Jr() {
      var rr = function() {
          return null
        },
        Wr = !1,
        or = function or(mr) {
          if (!Wr) {
            if (Array.isArray(mr)) {
              if (!mr.length) return;
              var xr = vr(mr),
                Vr = xr[0],
                Zr = xr.slice(1);
              return "number" === typeof Vr ? void er(or.bind(null, Zr), Vr) : (or(Vr), void er(or.bind(null, Zr)))
            }
            "object" === Ir(mr) && rr(mr), "function" === typeof mr && mr()
          }
        };
      return {
        stop: function() {
          Wr = !0
        },
        start: function(rr) {
          Wr = !1, or(rr)
        },
        subscribe: function(Wr) {
          return rr = Wr,
            function() {
              rr = function() {
                return null
              }
            }
        }
      }
    }

    function qr(rr) {
      return qr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, qr(rr)
    }

    function Hr(rr, Wr) {
      var or = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var mr = Object.getOwnPropertySymbols(rr);
        Wr && (mr = mr.filter((function(Wr) {
          return Object.getOwnPropertyDescriptor(rr, Wr).enumerable
        }))), or.push.apply(or, mr)
      }
      return or
    }

    function ur(rr) {
      for (var Wr = 1; Wr < arguments.length; Wr++) {
        var or = null != arguments[Wr] ? arguments[Wr] : {};
        Wr % 2 ? Hr(Object(or), !0).forEach((function(Wr) {
          Tr(rr, Wr, or[Wr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(or)) : Hr(Object(or)).forEach((function(Wr) {
          Object.defineProperty(rr, Wr, Object.getOwnPropertyDescriptor(or, Wr))
        }))
      }
      return rr
    }

    function Tr(rr, Wr, or) {
      return (Wr = function(rr) {
        var Wr = function(rr, Wr) {
          if ("object" !== qr(rr) || null === rr) return rr;
          var or = rr[Symbol.toPrimitive];
          if (void 0 !== or) {
            var mr = or.call(rr, Wr || "default");
            if ("object" !== qr(mr)) return mr;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Wr ? String : Number)(rr)
        }(rr, "string");
        return "symbol" === qr(Wr) ? Wr : String(Wr)
      }(Wr)) in rr ? Object.defineProperty(rr, Wr, {
        value: or,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Wr] = or, rr
    }
    var Yr = function(rr) {
        return rr
      },
      sr = function(rr, Wr) {
        return Object.keys(Wr).reduce((function(or, mr) {
          return ur(ur({}, or), {}, Tr({}, mr, rr(mr, Wr[mr])))
        }), {})
      },
      yr = function(rr, Wr, or) {
        return rr.map((function(rr) {
          return "".concat((mr = rr, mr.replace(/([A-Z])/g, (function(rr) {
            return "-".concat(rr.toLowerCase())
          }))), " ").concat(Wr, "ms ").concat(or);
          var mr
        })).join(",")
      };

    function ir(rr, Wr) {
      return function(rr) {
        if (Array.isArray(rr)) return rr
      }(rr) || function(rr, Wr) {
        var or = null == rr ? null : "undefined" != typeof Symbol && rr[Symbol.iterator] || rr["@@iterator"];
        if (null != or) {
          var mr, xr, Vr, Zr, dr = [],
            Rr = !0,
            gr = !1;
          try {
            if (Vr = (or = or.call(rr)).next, 0 === Wr) {
              if (Object(or) !== or) return;
              Rr = !1
            } else
              for (; !(Rr = (mr = Vr.call(or)).done) && (dr.push(mr.value), dr.length !== Wr); Rr = !0);
          } catch (rr) {
            gr = !0, xr = rr
          } finally {
            try {
              if (!Rr && null != or.return && (Zr = or.return(), Object(Zr) !== Zr)) return
            } finally {
              if (gr) throw xr
            }
          }
          return dr
        }
      }(rr, Wr) || jr(rr, Wr) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Pr(rr) {
      return function(rr) {
        if (Array.isArray(rr)) return rW(rr)
      }(rr) || function(rr) {
        if ("undefined" !== typeof Symbol && null != rr[Symbol.iterator] || null != rr["@@iterator"]) return Array.from(rr)
      }(rr) || jr(rr) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function jr(rr, Wr) {
      if (rr) {
        if ("string" === typeof rr) return rW(rr, Wr);
        var or = Object.prototype.toString.call(rr).slice(8, -1);
        return "Object" === or && rr.constructor && (or = rr.constructor.name), "Map" === or || "Set" === or ? Array.from(rr) : "Arguments" === or || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(or) ? rW(rr, Wr) : void 0
      }
    }

    function rW(rr, Wr) {
      (null == Wr || Wr > rr.length) && (Wr = rr.length);
      for (var or = 0, mr = new Array(Wr); or < Wr; or++) mr[or] = rr[or];
      return mr
    }
    var WW = 1e-4,
      oW = function(rr, Wr) {
        return [0, 3 * rr, 3 * Wr - 6 * rr, 3 * rr - 3 * Wr + 1]
      },
      mW = function(rr, Wr) {
        return rr.map((function(rr, or) {
          return rr * Math.pow(Wr, or)
        })).reduce((function(rr, Wr) {
          return rr + Wr
        }))
      },
      xW = function(rr, Wr) {
        return function(or) {
          var mr = oW(rr, Wr);
          return mW(mr, or)
        }
      },
      VW = function() {
        for (var rr = arguments.length, Wr = new Array(rr), or = 0; or < rr; or++) Wr[or] = arguments[or];
        var mr = Wr[0],
          xr = Wr[1],
          Vr = Wr[2],
          Zr = Wr[3];
        if (1 === Wr.length) switch (Wr[0]) {
          case "linear":
            mr = 0, xr = 0, Vr = 1, Zr = 1;
            break;
          case "ease":
            mr = .25, xr = .1, Vr = .25, Zr = 1;
            break;
          case "ease-in":
            mr = .42, xr = 0, Vr = 1, Zr = 1;
            break;
          case "ease-out":
            mr = .42, xr = 0, Vr = .58, Zr = 1;
            break;
          case "ease-in-out":
            mr = 0, xr = 0, Vr = .58, Zr = 1;
            break;
          default:
            var dr = Wr[0].split("(");
            if ("cubic-bezier" === dr[0] && 4 === dr[1].split(")")[0].split(",").length) {
              var Rr = ir(dr[1].split(")")[0].split(",").map((function(rr) {
                return parseFloat(rr)
              })), 4);
              mr = Rr[0], xr = Rr[1], Vr = Rr[2], Zr = Rr[3]
            }
        } [mr, Vr, xr, Zr].every((function(rr) {
          return "number" === typeof rr && rr >= 0 && rr <= 1
        }));
        var gr, Xr, nr = xW(mr, Vr),
          Sr = xW(xr, Zr),
          Er = (gr = mr, Xr = Vr, function(rr) {
            var Wr = oW(gr, Xr),
              or = [].concat(Pr(Wr.map((function(rr, Wr) {
                return rr * Wr
              })).slice(1)), [0]);
            return mW(or, rr)
          }),
          Br = function(rr) {
            for (var Wr, or = rr > 1 ? 1 : rr, mr = or, xr = 0; xr < 8; ++xr) {
              var Vr = nr(mr) - or,
                Zr = Er(mr);
              if (Math.abs(Vr - or) < WW || Zr < WW) return Sr(mr);
              mr = (Wr = mr - Vr / Zr) > 1 ? 1 : Wr < 0 ? 0 : Wr
            }
            return Sr(mr)
          };
        return Br.isStepper = !1, Br
      },
      ZW = function() {
        for (var rr = arguments.length, Wr = new Array(rr), or = 0; or < rr; or++) Wr[or] = arguments[or];
        var mr = Wr[0];
        if ("string" === typeof mr) switch (mr) {
          case "ease":
          case "ease-in-out":
          case "ease-out":
          case "ease-in":
          case "linear":
            return VW(mr);
          case "spring":
            return function() {
              var rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                Wr = rr.stiff,
                or = void 0 === Wr ? 100 : Wr,
                mr = rr.damping,
                xr = void 0 === mr ? 8 : mr,
                Vr = rr.dt,
                Zr = void 0 === Vr ? 17 : Vr,
                dr = function(rr, Wr, mr) {
                  var Vr = mr + (-(rr - Wr) * or - mr * xr) * Zr / 1e3,
                    dr = mr * Zr / 1e3 + rr;
                  return Math.abs(dr - Wr) < WW && Math.abs(Vr) < WW ? [Wr, 0] : [dr, Vr]
                };
              return dr.isStepper = !0, dr.dt = Zr, dr
            }();
          default:
            if ("cubic-bezier" === mr.split("(")[0]) return VW(mr)
        }
        return "function" === typeof mr ? mr : null
      };

    function dW(rr) {
      return dW = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, dW(rr)
    }

    function RW(rr) {
      return function(rr) {
        if (Array.isArray(rr)) return BW(rr)
      }(rr) || function(rr) {
        if ("undefined" !== typeof Symbol && null != rr[Symbol.iterator] || null != rr["@@iterator"]) return Array.from(rr)
      }(rr) || EW(rr) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function gW(rr, Wr) {
      var or = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var mr = Object.getOwnPropertySymbols(rr);
        Wr && (mr = mr.filter((function(Wr) {
          return Object.getOwnPropertyDescriptor(rr, Wr).enumerable
        }))), or.push.apply(or, mr)
      }
      return or
    }

    function XW(rr) {
      for (var Wr = 1; Wr < arguments.length; Wr++) {
        var or = null != arguments[Wr] ? arguments[Wr] : {};
        Wr % 2 ? gW(Object(or), !0).forEach((function(Wr) {
          nW(rr, Wr, or[Wr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(or)) : gW(Object(or)).forEach((function(Wr) {
          Object.defineProperty(rr, Wr, Object.getOwnPropertyDescriptor(or, Wr))
        }))
      }
      return rr
    }

    function nW(rr, Wr, or) {
      return (Wr = function(rr) {
        var Wr = function(rr, Wr) {
          if ("object" !== dW(rr) || null === rr) return rr;
          var or = rr[Symbol.toPrimitive];
          if (void 0 !== or) {
            var mr = or.call(rr, Wr || "default");
            if ("object" !== dW(mr)) return mr;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Wr ? String : Number)(rr)
        }(rr, "string");
        return "symbol" === dW(Wr) ? Wr : String(Wr)
      }(Wr)) in rr ? Object.defineProperty(rr, Wr, {
        value: or,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Wr] = or, rr
    }

    function SW(rr, Wr) {
      return function(rr) {
        if (Array.isArray(rr)) return rr
      }(rr) || function(rr, Wr) {
        var or = null == rr ? null : "undefined" != typeof Symbol && rr[Symbol.iterator] || rr["@@iterator"];
        if (null != or) {
          var mr, xr, Vr, Zr, dr = [],
            Rr = !0,
            gr = !1;
          try {
            if (Vr = (or = or.call(rr)).next, 0 === Wr) {
              if (Object(or) !== or) return;
              Rr = !1
            } else
              for (; !(Rr = (mr = Vr.call(or)).done) && (dr.push(mr.value), dr.length !== Wr); Rr = !0);
          } catch (rr) {
            gr = !0, xr = rr
          } finally {
            try {
              if (!Rr && null != or.return && (Zr = or.return(), Object(Zr) !== Zr)) return
            } finally {
              if (gr) throw xr
            }
          }
          return dr
        }
      }(rr, Wr) || EW(rr, Wr) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function EW(rr, Wr) {
      if (rr) {
        if ("string" === typeof rr) return BW(rr, Wr);
        var or = Object.prototype.toString.call(rr).slice(8, -1);
        return "Object" === or && rr.constructor && (or = rr.constructor.name), "Map" === or || "Set" === or ? Array.from(rr) : "Arguments" === or || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(or) ? BW(rr, Wr) : void 0
      }
    }

    function BW(rr, Wr) {
      (null == Wr || Wr > rr.length) && (Wr = rr.length);
      for (var or = 0, mr = new Array(Wr); or < Wr; or++) mr[or] = rr[or];
      return mr
    }
    var NW = function(rr, Wr, or) {
        return rr + (Wr - rr) * or
      },
      UW = function(rr) {
        return rr.from !== rr.to
      },
      zW = function rr(Wr, or, mr) {
        var xr = sr((function(rr, or) {
          if (UW(or)) {
            var mr = SW(Wr(or.from, or.to, or.nU), 2),
              xr = mr[0],
              Vr = mr[1];
            return XW(XW({}, or), {}, {
              from: xr,
              nU: Vr
            })
          }
          return or
        }), or);
        return mr < 1 ? sr((function(rr, Wr) {
          return UW(Wr) ? XW(XW({}, Wr), {}, {
            nU: NW(Wr.nU, xr[rr].nU, mr),
            from: NW(Wr.from, xr[rr].from, mr)
          }) : Wr
        }), or) : rr(Wr, xr, mr - 1)
      };
    const DW = function(rr, Wr, or, mr, xr) {
      var Vr, Zr, dr, Rr, gr = (Vr = rr, Zr = Wr, [Object.keys(Vr), Object.keys(Zr)].reduce((function(rr, Wr) {
          return rr.filter((function(rr) {
            return Wr.includes(rr)
          }))
        }))),
        Xr = gr.reduce((function(or, mr) {
          return XW(XW({}, or), {}, nW({}, mr, [rr[mr], Wr[mr]]))
        }), {}),
        nr = gr.reduce((function(or, mr) {
          return XW(XW({}, or), {}, nW({}, mr, {
            from: rr[mr],
            nU: 0,
            to: Wr[mr]
          }))
        }), {}),
        Sr = -1,
        Er = function() {
          return null
        };
      return Er = or.isStepper ? function(mr) {
          dr || (dr = mr);
          var Vr = (mr - dr) / or.dt;
          nr = zW(or, nr, Vr), xr(XW(XW(XW({}, rr), Wr), sr((function(rr, Wr) {
            return Wr.from
          }), nr))), dr = mr, Object.values(nr).filter(UW).length && (Sr = requestAnimationFrame(Er))
        } : function(Vr) {
          Rr || (Rr = Vr);
          var Zr = (Vr - Rr) / mr,
            dr = sr((function(rr, Wr) {
              return NW.apply(void 0, RW(Wr).concat([or(Zr)]))
            }), Xr);
          if (xr(XW(XW(XW({}, rr), Wr), dr)), Zr < 1) Sr = requestAnimationFrame(Er);
          else {
            var gr = sr((function(rr, Wr) {
              return NW.apply(void 0, RW(Wr).concat([or(1)]))
            }), Xr);
            xr(XW(XW(XW({}, rr), Wr), gr))
          }
        },
        function() {
          return requestAnimationFrame(Er),
            function() {
              cancelAnimationFrame(Sr)
            }
        }
    };

    function pW(rr) {
      return pW = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, pW(rr)
    }
    var KW = ["children", "vn", "duration", "attributeName", "easing", "isActive", "steps", "from", "to", "canBegin", "onAnimationEnd", "shouldReAnimate", "onAnimationReStart"];

    function LW(rr, Wr) {
      if (null == rr) return {};
      var or, mr, xr = function(rr, Wr) {
        if (null == rr) return {};
        var or, mr, xr = {},
          Vr = Object.keys(rr);
        for (mr = 0; mr < Vr.length; mr++) or = Vr[mr], Wr.indexOf(or) >= 0 || (xr[or] = rr[or]);
        return xr
      }(rr, Wr);
      if (Object.getOwnPropertySymbols) {
        var Vr = Object.getOwnPropertySymbols(rr);
        for (mr = 0; mr < Vr.length; mr++) or = Vr[mr], Wr.indexOf(or) >= 0 || Object.prototype.propertyIsEnumerable.call(rr, or) && (xr[or] = rr[or])
      }
      return xr
    }

    function lW(rr) {
      return function(rr) {
        if (Array.isArray(rr)) return QW(rr)
      }(rr) || function(rr) {
        if ("undefined" !== typeof Symbol && null != rr[Symbol.iterator] || null != rr["@@iterator"]) return Array.from(rr)
      }(rr) || function(rr, Wr) {
        if (!rr) return;
        if ("string" === typeof rr) return QW(rr, Wr);
        var or = Object.prototype.toString.call(rr).slice(8, -1);
        "Object" === or && rr.constructor && (or = rr.constructor.name);
        if ("Map" === or || "Set" === or) return Array.from(rr);
        if ("Arguments" === or || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(or)) return QW(rr, Wr)
      }(rr) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function QW(rr, Wr) {
      (null == Wr || Wr > rr.length) && (Wr = rr.length);
      for (var or = 0, mr = new Array(Wr); or < Wr; or++) mr[or] = rr[or];
      return mr
    }

    function FW(rr, Wr) {
      var or = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var mr = Object.getOwnPropertySymbols(rr);
        Wr && (mr = mr.filter((function(Wr) {
          return Object.getOwnPropertyDescriptor(rr, Wr).enumerable
        }))), or.push.apply(or, mr)
      }
      return or
    }

    function aW(rr) {
      for (var Wr = 1; Wr < arguments.length; Wr++) {
        var or = null != arguments[Wr] ? arguments[Wr] : {};
        Wr % 2 ? FW(Object(or), !0).forEach((function(Wr) {
          CW(rr, Wr, or[Wr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(or)) : FW(Object(or)).forEach((function(Wr) {
          Object.defineProperty(rr, Wr, Object.getOwnPropertyDescriptor(or, Wr))
        }))
      }
      return rr
    }

    function CW(rr, Wr, or) {
      return (Wr = fW(Wr)) in rr ? Object.defineProperty(rr, Wr, {
        value: or,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Wr] = or, rr
    }

    function AW(rr, Wr) {
      for (var or = 0; or < Wr.length; or++) {
        var mr = Wr[or];
        mr.enumerable = mr.enumerable || !1, mr.configurable = !0, "value" in mr && (mr.writable = !0), Object.defineProperty(rr, fW(mr.key), mr)
      }
    }

    function fW(rr) {
      var Wr = function(rr, Wr) {
        if ("object" !== pW(rr) || null === rr) return rr;
        var or = rr[Symbol.toPrimitive];
        if (void 0 !== or) {
          var mr = or.call(rr, Wr || "default");
          if ("object" !== pW(mr)) return mr;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Wr ? String : Number)(rr)
      }(rr, "string");
      return "symbol" === pW(Wr) ? Wr : String(Wr)
    }

    function wW(rr, Wr) {
      return wW = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(rr, Wr) {
        return rr.__proto__ = Wr, rr
      }, wW(rr, Wr)
    }

    function OW(rr) {
      var Wr = function() {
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
        var or, mr = cW(rr);
        if (Wr) {
          var xr = cW(this).constructor;
          or = Reflect.construct(mr, arguments, xr)
        } else or = mr.apply(this, arguments);
        return kW(this, or)
      }
    }

    function kW(rr, Wr) {
      if (Wr && ("object" === pW(Wr) || "function" === typeof Wr)) return Wr;
      if (void 0 !== Wr) throw new TypeError("Derived constructors may only return object or undefined");
      return hW(rr)
    }

    function hW(rr) {
      if (void 0 === rr) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return rr
    }

    function cW(rr) {
      return cW = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(rr) {
        return rr.__proto__ || Object.getPrototypeOf(rr)
      }, cW(rr)
    }
    var bW = function(rr) {
      ! function(rr, Wr) {
        if ("function" !== typeof Wr && null !== Wr) throw new TypeError("Super expression must either be null or a function");
        rr.prototype = Object.create(Wr && Wr.prototype, {
          constructor: {
            value: rr,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(rr, "prototype", {
          writable: !1
        }), Wr && wW(rr, Wr)
      }(Zr, rr);
      var Wr, or, xr, Vr = OW(Zr);

      function Zr(rr, Wr) {
        var or;
        ! function(rr, Wr) {
          if (!(rr instanceof Wr)) throw new TypeError("Cannot call a class as a function")
        }(this, Zr);
        var mr = (or = Vr.call(this, rr, Wr)).props,
          xr = mr.isActive,
          dr = mr.attributeName,
          Rr = mr.from,
          gr = mr.to,
          Xr = mr.steps,
          nr = mr.children,
          Sr = mr.duration;
        if (or.handleStyleChange = or.handleStyleChange.bind(hW(or)), or.changeStyle = or.changeStyle.bind(hW(or)), !xr || Sr <= 0) return or.state = {
          style: {}
        }, "function" === typeof nr && (or.state = {
          style: gr
        }), kW(or);
        if (Xr && Xr.length) or.state = {
          style: Xr[0].style
        };
        else if (Rr) {
          if ("function" === typeof nr) return or.state = {
            style: Rr
          }, kW(or);
          or.state = {
            style: dr ? CW({}, dr, Rr) : Rr
          }
        } else or.state = {
          style: {}
        };
        return or
      }
      return Wr = Zr, (or = [{
        key: "componentDidMount",
        value: function() {
          var rr = this.props,
            Wr = rr.isActive,
            or = rr.canBegin;
          this.mounted = !0, Wr && or && this.runAnimation(this.props)
        }
      }, {
        key: "componentDidUpdate",
        value: function(rr) {
          var Wr = this.props,
            or = Wr.isActive,
            mr = Wr.canBegin,
            xr = Wr.attributeName,
            Vr = Wr.shouldReAnimate,
            Zr = Wr.to,
            dr = Wr.from,
            Rr = this.state.style;
          if (mr)
            if (or) {
              if (!(Gr(rr.to, Zr) && rr.canBegin && rr.isActive)) {
                var gr = !rr.canBegin || !rr.isActive;
                this.manager && this.manager.stop(), this.stopJSAnimation && this.stopJSAnimation();
                var Xr = gr || Vr ? dr : rr.to;
                if (this.state && Rr) {
                  var nr = {
                    style: xr ? CW({}, xr, Xr) : Xr
                  };
                  (xr && Rr[xr] !== Xr || !xr && Rr !== Xr) && this.setState(nr)
                }
                this.runAnimation(aW(aW({}, this.props), {}, {
                  from: Xr,
                  vn: 0
                }))
              }
            } else {
              var Sr = {
                style: xr ? CW({}, xr, Zr) : Zr
              };
              this.state && Rr && (xr && Rr[xr] !== Zr || !xr && Rr !== Zr) && this.setState(Sr)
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
          var Wr = this,
            or = rr.from,
            mr = rr.to,
            xr = rr.duration,
            Vr = rr.easing,
            Zr = rr.vn,
            dr = rr.onAnimationEnd,
            Rr = rr.onAnimationStart,
            gr = DW(or, mr, ZW(Vr), xr, this.changeStyle);
          this.manager.start([Rr, Zr, function() {
            Wr.stopJSAnimation = gr()
          }, xr, dr])
        }
      }, {
        key: "runStepAnimation",
        value: function(rr) {
          var Wr = this,
            or = rr.steps,
            mr = rr.vn,
            xr = rr.onAnimationStart,
            Vr = or[0],
            Zr = Vr.style,
            dr = Vr.duration,
            Rr = void 0 === dr ? 0 : dr;
          return this.manager.start([xr].concat(lW(or.reduce((function(rr, mr, xr) {
            if (0 === xr) return rr;
            var Vr = mr.duration,
              Zr = mr.easing,
              dr = void 0 === Zr ? "ease" : Zr,
              Rr = mr.style,
              gr = mr.properties,
              Xr = mr.onAnimationEnd,
              nr = xr > 0 ? or[xr - 1] : mr,
              Sr = gr || Object.keys(Rr);
            if ("function" === typeof dr || "spring" === dr) return [].concat(lW(rr), [Wr.runJSAnimation.bind(Wr, {
              from: nr.style,
              to: Rr,
              duration: Vr,
              easing: dr
            }), Vr]);
            var Er = yr(Sr, Vr, dr),
              Br = aW(aW(aW({}, nr.style), Rr), {}, {
                transition: Er
              });
            return [].concat(lW(rr), [Br, Vr, Xr]).filter(Yr)
          }), [Zr, Math.max(Rr, mr)])), [rr.onAnimationEnd]))
        }
      }, {
        key: "runAnimation",
        value: function(rr) {
          this.manager || (this.manager = Jr());
          var Wr = rr.vn,
            or = rr.duration,
            mr = rr.attributeName,
            xr = rr.to,
            Vr = rr.easing,
            Zr = rr.onAnimationStart,
            dr = rr.onAnimationEnd,
            Rr = rr.steps,
            gr = rr.children,
            Xr = this.manager;
          if (this.unSubscribe = Xr.subscribe(this.handleStyleChange), "function" !== typeof Vr && "function" !== typeof gr && "spring" !== Vr)
            if (Rr.length > 1) this.runStepAnimation(rr);
            else {
              var nr = mr ? CW({}, mr, xr) : xr,
                Sr = yr(Object.keys(nr), or, Vr);
              Xr.start([Zr, Wr, aW(aW({}, nr), {}, {
                transition: Sr
              }), or, dr])
            }
          else this.runJSAnimation(rr)
        }
      }, {
        key: "render",
        value: function() {
          var rr = this.props,
            Wr = rr.children,
            or = (rr.vn, rr.duration),
            xr = (rr.attributeName, rr.easing, rr.isActive),
            Vr = (rr.steps, rr.from, rr.to, rr.canBegin, rr.onAnimationEnd, rr.shouldReAnimate, rr.onAnimationReStart, LW(rr, KW)),
            Zr = mr.Children.count(Wr),
            dr = this.state.style;
          if ("function" === typeof Wr) return Wr(dr);
          if (!xr || 0 === Zr || or <= 0) return Wr;
          var Rr = function(rr) {
            var Wr = rr.props,
              or = Wr.style,
              xr = void 0 === or ? {} : or,
              Zr = Wr.className;
            return (0, mr.cloneElement)(rr, aW(aW({}, Vr), {}, {
              style: aW(aW({}, xr), dr),
              className: Zr
            }))
          };
          return 1 === Zr ? Rr(mr.Children.only(Wr)) : mr.createElement("div", null, mr.Children.map(Wr, (function(rr) {
            return Rr(rr)
          })))
        }
      }]) && AW(Wr.prototype, or), xr && AW(Wr, xr), Object.defineProperty(Wr, "prototype", {
        writable: !1
      }), Zr
    }(mr.PureComponent);
    bW.displayName = "Animate", bW.defaultProps = {
      vn: 0,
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
    }, bW.propTypes = {
      from: Vr().oneOfType([Vr().object, Vr().string]),
      to: Vr().oneOfType([Vr().object, Vr().string]),
      attributeName: Vr().string,
      duration: Vr().number,
      vn: Vr().number,
      easing: Vr().oneOfType([Vr().string, Vr().func]),
      steps: Vr().arrayOf(Vr().shape({
        duration: Vr().number.isRequired,
        style: Vr().object.isRequired,
        easing: Vr().oneOfType([Vr().oneOf(["ease", "ease-in", "ease-out", "ease-in-out", "linear"]), Vr().func]),
        properties: Vr().arrayOf("string"),
        onAnimationEnd: Vr().func
      })),
      children: Vr().oneOfType([Vr().node, Vr().func]),
      isActive: Vr().bool,
      canBegin: Vr().bool,
      onAnimationEnd: Vr().func,
      shouldReAnimate: Vr().bool,
      onAnimationStart: Vr().func,
      onAnimationReStart: Vr().func
    };
    const GW = bW
  },
  8582: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => vr
    });
    var mr, xr = or(68),
      Vr = or(7261),
      Zr = or(8313),
      dr = or(7460),
      Rr = or.n(dr),
      gr = or(8361),
      Xr = or.n(gr),
      nr = or(7622),
      Sr = or.n(nr),
      Er = or(7376),
      Br = or.n(Er),
      Nr = or(8414),
      Ur = or.n(Nr),
      zr = or(8575),
      Dr = or(8306),
      pr = or(8170),
      Kr = or(8495),
      Lr = or(8183),
      lr = or(7361),
      Qr = or(8335),
      Fr = or(7632),
      ar = ["layout", "type", "stroke", "connectNulls", "isRange", "ref"],
      Cr = ["key"];

    function Ar(rr) {
      return Ar = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, Ar(rr)
    }

    function fr(rr, Wr) {
      if (null == rr) return {};
      var or, mr, xr = function(rr, Wr) {
        if (null == rr) return {};
        var or = {};
        for (var mr in rr)
          if (Object.prototype.hasOwnProperty.call(rr, mr)) {
            if (Wr.indexOf(mr) >= 0) continue;
            or[mr] = rr[mr]
          } return or
      }(rr, Wr);
      if (Object.getOwnPropertySymbols) {
        var Vr = Object.getOwnPropertySymbols(rr);
        for (mr = 0; mr < Vr.length; mr++) or = Vr[mr], Wr.indexOf(or) >= 0 || Object.prototype.propertyIsEnumerable.call(rr, or) && (xr[or] = rr[or])
      }
      return xr
    }

    function wr() {
      return wr = Object.assign ? Object.assign.bind() : function(rr) {
        for (var Wr = 1; Wr < arguments.length; Wr++) {
          var or = arguments[Wr];
          for (var mr in or) Object.prototype.hasOwnProperty.call(or, mr) && (rr[mr] = or[mr])
        }
        return rr
      }, wr.apply(this, arguments)
    }

    function Or(rr, Wr) {
      var or = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var mr = Object.getOwnPropertySymbols(rr);
        Wr && (mr = mr.filter((function(Wr) {
          return Object.getOwnPropertyDescriptor(rr, Wr).enumerable
        }))), or.push.apply(or, mr)
      }
      return or
    }

    function kr(rr) {
      for (var Wr = 1; Wr < arguments.length; Wr++) {
        var or = null != arguments[Wr] ? arguments[Wr] : {};
        Wr % 2 ? Or(Object(or), !0).forEach((function(Wr) {
          er(rr, Wr, or[Wr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(or)) : Or(Object(or)).forEach((function(Wr) {
          Object.defineProperty(rr, Wr, Object.getOwnPropertyDescriptor(or, Wr))
        }))
      }
      return rr
    }

    function hr(rr, Wr) {
      for (var or = 0; or < Wr.length; or++) {
        var mr = Wr[or];
        mr.enumerable = mr.enumerable || !1, mr.configurable = !0, "value" in mr && (mr.writable = !0), Object.defineProperty(rr, Ir(mr.key), mr)
      }
    }

    function cr(rr, Wr, or) {
      return Wr = Gr(Wr),
        function(rr, Wr) {
          if (Wr && ("object" === Ar(Wr) || "function" === typeof Wr)) return Wr;
          if (void 0 !== Wr) throw new TypeError("Derived constructors may only return object or undefined");
          return function(rr) {
            if (void 0 === rr) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return rr
          }(rr)
        }(rr, br() ? Reflect.construct(Wr, or || [], Gr(rr).constructor) : Wr.apply(rr, or))
    }

    function br() {
      try {
        var rr = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (rr) {}
      return (br = function() {
        return !!rr
      })()
    }

    function Gr(rr) {
      return Gr = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(rr) {
        return rr.__proto__ || Object.getPrototypeOf(rr)
      }, Gr(rr)
    }

    function tr(rr, Wr) {
      return tr = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(rr, Wr) {
        return rr.__proto__ = Wr, rr
      }, tr(rr, Wr)
    }

    function er(rr, Wr, or) {
      return (Wr = Ir(Wr)) in rr ? Object.defineProperty(rr, Wr, {
        value: or,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Wr] = or, rr
    }

    function Ir(rr) {
      var Wr = function(rr, Wr) {
        if ("object" != Ar(rr) || !rr) return rr;
        var or = rr[Symbol.toPrimitive];
        if (void 0 !== or) {
          var mr = or.call(rr, Wr || "default");
          if ("object" != Ar(mr)) return mr;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Wr ? String : Number)(rr)
      }(rr, "string");
      return "symbol" == Ar(Wr) ? Wr : Wr + ""
    }
    var vr = function(rr) {
      function Wr() {
        var rr;
        ! function(rr, Wr) {
          if (!(rr instanceof Wr)) throw new TypeError("Cannot call a class as a function")
        }(this, Wr);
        for (var or = arguments.length, mr = new Array(or), xr = 0; xr < or; xr++) mr[xr] = arguments[xr];
        return er(rr = cr(this, Wr, [].concat(mr)), "state", {
          isAnimationFinished: !0
        }), er(rr, "id", (0, lr.B)("recharts-area-")), er(rr, "handleAnimationEnd", (function() {
          var Wr = rr.props.onAnimationEnd;
          rr.setState({
            isAnimationFinished: !0
          }), Rr()(Wr) && Wr()
        })), er(rr, "handleAnimationStart", (function() {
          var Wr = rr.props.onAnimationStart;
          rr.setState({
            isAnimationFinished: !1
          }), Rr()(Wr) && Wr()
        })), rr
      }
      return function(rr, Wr) {
        if ("function" !== typeof Wr && null !== Wr) throw new TypeError("Super expression must either be null or a function");
        rr.prototype = Object.create(Wr && Wr.prototype, {
          constructor: {
            value: rr,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(rr, "prototype", {
          writable: !1
        }), Wr && tr(rr, Wr)
      }(Wr, rr), or = Wr, mr = [{
        key: "renderDots",
        value: function(rr, or, mr) {
          var Vr = this.props.isAnimationActive,
            Zr = this.state.isAnimationFinished;
          if (Vr && !Zr) return null;
          var dr = this.props,
            Rr = dr.dot,
            gr = dr.points,
            Xr = dr.dataKey,
            nr = (0, Fr.c)(this.props, !1),
            Sr = (0, Fr.c)(Rr, !0),
            Er = gr.map((function(rr, or) {
              var mr = kr(kr(kr({
                key: "dot-".concat(or),
                r: 3
              }, nr), Sr), {}, {
                index: or,
                cx: rr.x,
                cy: rr.y,
                dataKey: Xr,
                value: rr.value,
                payload: rr.payload,
                points: gr
              });
              return Wr.renderDotItem(Rr, mr)
            })),
            Br = {
              clipPath: rr ? "url(#clipPath-".concat(or ? "" : "dots-").concat(mr, ")") : null
            };
          return xr.createElement(pr.c, wr({
            className: "recharts-area-dots"
          }, Br), Er)
        }
      }, {
        key: "renderHorizontalRect",
        value: function(rr) {
          var Wr = this.props,
            or = Wr.baseLine,
            mr = Wr.points,
            Vr = Wr.strokeWidth,
            Zr = mr[0].x,
            dr = mr[mr.length - 1].x,
            Rr = rr * Math.abs(Zr - dr),
            gr = Xr()(mr.map((function(rr) {
              return rr.y || 0
            })));
          return (0, lr.w)(or) && "number" === typeof or ? gr = Math.max(or, gr) : or && Array.isArray(or) && or.length && (gr = Math.max(Xr()(or.map((function(rr) {
            return rr.y || 0
          }))), gr)), (0, lr.w)(gr) ? xr.createElement("rect", {
            x: Zr < dr ? Zr : Zr - Rr,
            y: 0,
            width: Rr,
            height: Math.floor(gr + (Vr ? parseInt("".concat(Vr), 10) : 1))
          }) : null
        }
      }, {
        key: "renderVerticalRect",
        value: function(rr) {
          var Wr = this.props,
            or = Wr.baseLine,
            mr = Wr.points,
            Vr = Wr.strokeWidth,
            Zr = mr[0].y,
            dr = mr[mr.length - 1].y,
            Rr = rr * Math.abs(Zr - dr),
            gr = Xr()(mr.map((function(rr) {
              return rr.x || 0
            })));
          return (0, lr.w)(or) && "number" === typeof or ? gr = Math.max(or, gr) : or && Array.isArray(or) && or.length && (gr = Math.max(Xr()(or.map((function(rr) {
            return rr.x || 0
          }))), gr)), (0, lr.w)(gr) ? xr.createElement("rect", {
            x: 0,
            y: Zr < dr ? Zr : Zr - Rr,
            width: gr + (Vr ? parseInt("".concat(Vr), 10) : 1),
            height: Math.floor(Rr)
          }) : null
        }
      }, {
        key: "renderClipRect",
        value: function(rr) {
          return "vertical" === this.props.layout ? this.renderVerticalRect(rr) : this.renderHorizontalRect(rr)
        }
      }, {
        key: "renderAreaStatically",
        value: function(rr, Wr, or, mr) {
          var Vr = this.props,
            Zr = Vr.layout,
            dr = Vr.type,
            Rr = Vr.stroke,
            gr = Vr.connectNulls,
            Xr = Vr.isRange,
            nr = (Vr.ref, fr(Vr, ar));
          return xr.createElement(pr.c, {
            clipPath: or ? "url(#clipPath-".concat(mr, ")") : null
          }, xr.createElement(zr.e, wr({}, (0, Fr.c)(nr, !0), {
            points: rr,
            connectNulls: gr,
            type: dr,
            baseLine: Wr,
            layout: Zr,
            stroke: "none",
            className: "recharts-area-area"
          })), "none" !== Rr && xr.createElement(zr.e, wr({}, (0, Fr.c)(this.props, !1), {
            className: "recharts-area-curve",
            layout: Zr,
            type: dr,
            connectNulls: gr,
            fill: "none",
            points: rr
          })), "none" !== Rr && Xr && xr.createElement(zr.e, wr({}, (0, Fr.c)(this.props, !1), {
            className: "recharts-area-curve",
            layout: Zr,
            type: dr,
            connectNulls: gr,
            fill: "none",
            points: Wr
          })))
        }
      }, {
        key: "renderAreaWithAnimation",
        value: function(rr, Wr) {
          var or = this,
            mr = this.props,
            Vr = mr.points,
            dr = mr.baseLine,
            Rr = mr.isAnimationActive,
            gr = mr.animationBegin,
            Xr = mr.animationDuration,
            nr = mr.animationEasing,
            Er = mr.animationId,
            Nr = this.state,
            Ur = Nr.prevPoints,
            zr = Nr.prevBaseLine;
          return xr.createElement(Zr.b, {
            vn: gr,
            duration: Xr,
            isActive: Rr,
            easing: nr,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "area-".concat(Er),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(mr) {
            var Zr = mr.t;
            if (Ur) {
              var Rr, gr = Ur.length / Vr.length,
                Xr = Vr.map((function(rr, Wr) {
                  var or = Math.floor(Wr * gr);
                  if (Ur[or]) {
                    var mr = Ur[or],
                      xr = (0, lr.q)(mr.x, rr.x),
                      Vr = (0, lr.q)(mr.y, rr.y);
                    return kr(kr({}, rr), {}, {
                      x: xr(Zr),
                      y: Vr(Zr)
                    })
                  }
                  return rr
                }));
              return Rr = (0, lr.w)(dr) && "number" === typeof dr ? (0, lr.q)(zr, dr)(Zr) : Sr()(dr) || Br()(dr) ? (0, lr.q)(zr, 0)(Zr) : dr.map((function(rr, Wr) {
                var or = Math.floor(Wr * gr);
                if (zr[or]) {
                  var mr = zr[or],
                    xr = (0, lr.q)(mr.x, rr.x),
                    Vr = (0, lr.q)(mr.y, rr.y);
                  return kr(kr({}, rr), {}, {
                    x: xr(Zr),
                    y: Vr(Zr)
                  })
                }
                return rr
              })), or.renderAreaStatically(Xr, Rr, rr, Wr)
            }
            return xr.createElement(pr.c, null, xr.createElement("defs", null, xr.createElement("clipPath", {
              id: "animationClipPath-".concat(Wr)
            }, or.renderClipRect(Zr))), xr.createElement(pr.c, {
              clipPath: "url(#animationClipPath-".concat(Wr, ")")
            }, or.renderAreaStatically(Vr, dr, rr, Wr)))
          }))
        }
      }, {
        key: "renderArea",
        value: function(rr, Wr) {
          var or = this.props,
            mr = or.points,
            xr = or.baseLine,
            Vr = or.isAnimationActive,
            Zr = this.state,
            dr = Zr.prevPoints,
            Rr = Zr.prevBaseLine,
            gr = Zr.totalLength;
          return Vr && mr && mr.length && (!dr && gr > 0 || !Ur()(dr, mr) || !Ur()(Rr, xr)) ? this.renderAreaWithAnimation(rr, Wr) : this.renderAreaStatically(mr, xr, rr, Wr)
        }
      }, {
        key: "render",
        value: function() {
          var rr, Wr = this.props,
            or = Wr.hide,
            mr = Wr.dot,
            Zr = Wr.points,
            dr = Wr.className,
            Rr = Wr.top,
            gr = Wr.left,
            Xr = Wr.xAxis,
            nr = Wr.yAxis,
            Er = Wr.width,
            Br = Wr.height,
            Nr = Wr.isAnimationActive,
            Ur = Wr.id;
          if (or || !Zr || !Zr.length) return null;
          var zr = this.state.isAnimationFinished,
            Dr = 1 === Zr.length,
            Lr = (0, Vr.d)("recharts-area", dr),
            lr = Xr && Xr.allowDataOverflow,
            Qr = nr && nr.allowDataOverflow,
            ar = lr || Qr,
            Cr = Sr()(Ur) ? this.id : Ur,
            Ar = null !== (rr = (0, Fr.c)(mr, !1)) && void 0 !== rr ? rr : {
              r: 3,
              strokeWidth: 2
            },
            fr = Ar.r,
            wr = void 0 === fr ? 3 : fr,
            Or = Ar.strokeWidth,
            kr = void 0 === Or ? 2 : Or,
            hr = ((0, Fr.s)(mr) ? mr : {}).clipDot,
            cr = void 0 === hr || hr,
            br = 2 * wr + kr;
          return xr.createElement(pr.c, {
            className: Lr
          }, lr || Qr ? xr.createElement("defs", null, xr.createElement("clipPath", {
            id: "clipPath-".concat(Cr)
          }, xr.createElement("rect", {
            x: lr ? gr : gr - Er / 2,
            y: Qr ? Rr : Rr - Br / 2,
            width: lr ? Er : 2 * Er,
            height: Qr ? Br : 2 * Br
          })), !cr && xr.createElement("clipPath", {
            id: "clipPath-dots-".concat(Cr)
          }, xr.createElement("rect", {
            x: gr - br / 2,
            y: Rr - br / 2,
            width: Er + br,
            height: Br + br
          }))) : null, Dr ? null : this.renderArea(ar, Cr), (mr || Dr) && this.renderDots(ar, cr, Cr), (!Nr || zr) && Kr.e.renderCallByParent(this.props, Zr))
        }
      }], dr = [{
        key: "getDerivedStateFromProps",
        value: function(rr, Wr) {
          return rr.animationId !== Wr.prevAnimationId ? {
            prevAnimationId: rr.animationId,
            curPoints: rr.points,
            curBaseLine: rr.baseLine,
            prevPoints: Wr.curPoints,
            prevBaseLine: Wr.curBaseLine
          } : rr.points !== Wr.curPoints || rr.baseLine !== Wr.curBaseLine ? {
            curPoints: rr.points,
            curBaseLine: rr.baseLine
          } : null
        }
      }], mr && hr(or.prototype, mr), dr && hr(or, dr), Object.defineProperty(or, "prototype", {
        writable: !1
      }), or;
      var or, mr, dr
    }(xr.PureComponent);
    mr = vr, er(vr, "displayName", "Area"), er(vr, "defaultProps", {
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
      isAnimationActive: !Lr.c.isSsr,
      animationBegin: 0,
      animationDuration: 1500,
      animationEasing: "ease"
    }), er(vr, "getBaseValue", (function(rr, Wr, or, mr) {
      var xr = rr.layout,
        Vr = rr.baseValue,
        Zr = Wr.props.baseValue,
        dr = null !== Zr && void 0 !== Zr ? Zr : Vr;
      if ((0, lr.w)(dr) && "number" === typeof dr) return dr;
      var Rr = "horizontal" === xr ? mr : or,
        gr = Rr.scale.domain();
      if ("number" === Rr.type) {
        var Xr = Math.max(gr[0], gr[1]),
          nr = Math.min(gr[0], gr[1]);
        return "dataMin" === dr ? nr : "dataMax" === dr || Xr < 0 ? Xr : Math.max(Math.min(gr[0], gr[1]), 0)
      }
      return "dataMin" === dr ? gr[0] : "dataMax" === dr ? gr[1] : gr[0]
    })), er(vr, "getComposedData", (function(rr) {
      var Wr, or = rr.props,
        xr = rr.item,
        Vr = rr.xAxis,
        Zr = rr.yAxis,
        dr = rr.xAxisTicks,
        Rr = rr.yAxisTicks,
        gr = rr.bandSize,
        Xr = rr.dataKey,
        nr = rr.stackedData,
        Sr = rr.dataStartIndex,
        Er = rr.displayedData,
        Br = rr.offset,
        Nr = or.layout,
        Ur = nr && nr.length,
        zr = mr.getBaseValue(or, xr, Vr, Zr),
        Dr = "horizontal" === Nr,
        pr = !1,
        Kr = Er.map((function(rr, Wr) {
          var or;
          Ur ? or = nr[Sr + Wr] : (or = (0, Qr.W)(rr, Xr), Array.isArray(or) ? pr = !0 : or = [zr, or]);
          var mr = null == or[1] || Ur && null == (0, Qr.W)(rr, Xr);
          return Dr ? {
            x: (0, Qr.D)({
              axis: Vr,
              ticks: dr,
              bandSize: gr,
              entry: rr,
              index: Wr
            }),
            y: mr ? null : Zr.scale(or[1]),
            value: or,
            payload: rr
          } : {
            x: mr ? null : Vr.scale(or[1]),
            y: (0, Qr.D)({
              axis: Zr,
              ticks: Rr,
              bandSize: gr,
              entry: rr,
              index: Wr
            }),
            value: or,
            payload: rr
          }
        }));
      return Wr = Ur || pr ? Kr.map((function(rr) {
        var Wr = Array.isArray(rr.value) ? rr.value[0] : null;
        return Dr ? {
          x: rr.x,
          y: null != Wr && null != rr.y ? Zr.scale(Wr) : null
        } : {
          x: null != Wr ? Vr.scale(Wr) : null,
          y: rr.y
        }
      })) : Dr ? Zr.scale(zr) : Vr.scale(zr), kr({
        points: Kr,
        baseLine: Wr,
        layout: Nr,
        isRange: pr
      }, Br)
    })), er(vr, "renderDotItem", (function(rr, Wr) {
      var or;
      if (xr.isValidElement(rr)) or = xr.cloneElement(rr, Wr);
      else if (Rr()(rr)) or = rr(Wr);
      else {
        var mr = (0, Vr.d)("recharts-area-dot", "boolean" !== typeof rr ? rr.className : ""),
          Zr = Wr.key,
          dr = fr(Wr, Cr);
        or = xr.createElement(Dr.d, wr({}, dr, {
          key: Zr,
          className: mr
        }))
      }
      return or
    }))
  },
  8483: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => ur
    });
    var mr = or(68),
      xr = or(7261),
      Vr = or(8313),
      Zr = or(8414),
      dr = or.n(Zr),
      Rr = or(7622),
      gr = or.n(Rr),
      Xr = or(8170),
      nr = or(8428),
      Sr = or(8490),
      Er = or(8495),
      Br = or(7361),
      Nr = or(7632),
      Ur = or(8183),
      zr = or(8335),
      Dr = or(7655),
      pr = or(8154),
      Kr = or(8504),
      Lr = ["x", "y"];

    function lr(rr) {
      return lr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, lr(rr)
    }

    function Qr() {
      return Qr = Object.assign ? Object.assign.bind() : function(rr) {
        for (var Wr = 1; Wr < arguments.length; Wr++) {
          var or = arguments[Wr];
          for (var mr in or) Object.prototype.hasOwnProperty.call(or, mr) && (rr[mr] = or[mr])
        }
        return rr
      }, Qr.apply(this, arguments)
    }

    function Fr(rr, Wr) {
      var or = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var mr = Object.getOwnPropertySymbols(rr);
        Wr && (mr = mr.filter((function(Wr) {
          return Object.getOwnPropertyDescriptor(rr, Wr).enumerable
        }))), or.push.apply(or, mr)
      }
      return or
    }

    function ar(rr) {
      for (var Wr = 1; Wr < arguments.length; Wr++) {
        var or = null != arguments[Wr] ? arguments[Wr] : {};
        Wr % 2 ? Fr(Object(or), !0).forEach((function(Wr) {
          Cr(rr, Wr, or[Wr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(or)) : Fr(Object(or)).forEach((function(Wr) {
          Object.defineProperty(rr, Wr, Object.getOwnPropertyDescriptor(or, Wr))
        }))
      }
      return rr
    }

    function Cr(rr, Wr, or) {
      return (Wr = function(rr) {
        var Wr = function(rr, Wr) {
          if ("object" != lr(rr) || !rr) return rr;
          var or = rr[Symbol.toPrimitive];
          if (void 0 !== or) {
            var mr = or.call(rr, Wr || "default");
            if ("object" != lr(mr)) return mr;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Wr ? String : Number)(rr)
        }(rr, "string");
        return "symbol" == lr(Wr) ? Wr : Wr + ""
      }(Wr)) in rr ? Object.defineProperty(rr, Wr, {
        value: or,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Wr] = or, rr
    }

    function Ar(rr, Wr) {
      if (null == rr) return {};
      var or, mr, xr = function(rr, Wr) {
        if (null == rr) return {};
        var or = {};
        for (var mr in rr)
          if (Object.prototype.hasOwnProperty.call(rr, mr)) {
            if (Wr.indexOf(mr) >= 0) continue;
            or[mr] = rr[mr]
          } return or
      }(rr, Wr);
      if (Object.getOwnPropertySymbols) {
        var Vr = Object.getOwnPropertySymbols(rr);
        for (mr = 0; mr < Vr.length; mr++) or = Vr[mr], Wr.indexOf(or) >= 0 || Object.prototype.propertyIsEnumerable.call(rr, or) && (xr[or] = rr[or])
      }
      return xr
    }

    function fr(rr, Wr) {
      var or = rr.x,
        mr = rr.y,
        xr = Ar(rr, Lr),
        Vr = "".concat(or),
        Zr = parseInt(Vr, 10),
        dr = "".concat(mr),
        Rr = parseInt(dr, 10),
        gr = "".concat(Wr.height || xr.height),
        Xr = parseInt(gr, 10),
        nr = "".concat(Wr.width || xr.width),
        Sr = parseInt(nr, 10);
      return ar(ar(ar(ar(ar({}, Wr), xr), Zr ? {
        x: Zr
      } : {}), Rr ? {
        y: Rr
      } : {}), {}, {
        height: Xr,
        width: Sr,
        name: Wr.name,
        radius: Wr.radius
      })
    }

    function wr(rr) {
      return mr.createElement(Kr.b, Qr({
        shapeType: "rectangle",
        propTransformer: fr,
        activeClassName: "recharts-active-bar"
      }, rr))
    }
    var Or, kr = ["value", "background"];

    function hr(rr) {
      return hr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, hr(rr)
    }

    function cr(rr, Wr) {
      if (null == rr) return {};
      var or, mr, xr = function(rr, Wr) {
        if (null == rr) return {};
        var or = {};
        for (var mr in rr)
          if (Object.prototype.hasOwnProperty.call(rr, mr)) {
            if (Wr.indexOf(mr) >= 0) continue;
            or[mr] = rr[mr]
          } return or
      }(rr, Wr);
      if (Object.getOwnPropertySymbols) {
        var Vr = Object.getOwnPropertySymbols(rr);
        for (mr = 0; mr < Vr.length; mr++) or = Vr[mr], Wr.indexOf(or) >= 0 || Object.prototype.propertyIsEnumerable.call(rr, or) && (xr[or] = rr[or])
      }
      return xr
    }

    function br() {
      return br = Object.assign ? Object.assign.bind() : function(rr) {
        for (var Wr = 1; Wr < arguments.length; Wr++) {
          var or = arguments[Wr];
          for (var mr in or) Object.prototype.hasOwnProperty.call(or, mr) && (rr[mr] = or[mr])
        }
        return rr
      }, br.apply(this, arguments)
    }

    function Gr(rr, Wr) {
      var or = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var mr = Object.getOwnPropertySymbols(rr);
        Wr && (mr = mr.filter((function(Wr) {
          return Object.getOwnPropertyDescriptor(rr, Wr).enumerable
        }))), or.push.apply(or, mr)
      }
      return or
    }

    function tr(rr) {
      for (var Wr = 1; Wr < arguments.length; Wr++) {
        var or = null != arguments[Wr] ? arguments[Wr] : {};
        Wr % 2 ? Gr(Object(or), !0).forEach((function(Wr) {
          qr(rr, Wr, or[Wr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(or)) : Gr(Object(or)).forEach((function(Wr) {
          Object.defineProperty(rr, Wr, Object.getOwnPropertyDescriptor(or, Wr))
        }))
      }
      return rr
    }

    function er(rr, Wr) {
      for (var or = 0; or < Wr.length; or++) {
        var mr = Wr[or];
        mr.enumerable = mr.enumerable || !1, mr.configurable = !0, "value" in mr && (mr.writable = !0), Object.defineProperty(rr, Hr(mr.key), mr)
      }
    }

    function Ir(rr, Wr, or) {
      return Wr = Mr(Wr),
        function(rr, Wr) {
          if (Wr && ("object" === hr(Wr) || "function" === typeof Wr)) return Wr;
          if (void 0 !== Wr) throw new TypeError("Derived constructors may only return object or undefined");
          return function(rr) {
            if (void 0 === rr) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return rr
          }(rr)
        }(rr, vr() ? Reflect.construct(Wr, or || [], Mr(rr).constructor) : Wr.apply(rr, or))
    }

    function vr() {
      try {
        var rr = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (rr) {}
      return (vr = function() {
        return !!rr
      })()
    }

    function Mr(rr) {
      return Mr = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(rr) {
        return rr.__proto__ || Object.getPrototypeOf(rr)
      }, Mr(rr)
    }

    function Jr(rr, Wr) {
      return Jr = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(rr, Wr) {
        return rr.__proto__ = Wr, rr
      }, Jr(rr, Wr)
    }

    function qr(rr, Wr, or) {
      return (Wr = Hr(Wr)) in rr ? Object.defineProperty(rr, Wr, {
        value: or,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Wr] = or, rr
    }

    function Hr(rr) {
      var Wr = function(rr, Wr) {
        if ("object" != hr(rr) || !rr) return rr;
        var or = rr[Symbol.toPrimitive];
        if (void 0 !== or) {
          var mr = or.call(rr, Wr || "default");
          if ("object" != hr(mr)) return mr;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Wr ? String : Number)(rr)
      }(rr, "string");
      return "symbol" == hr(Wr) ? Wr : Wr + ""
    }
    var ur = function(rr) {
      function Wr() {
        var rr;
        ! function(rr, Wr) {
          if (!(rr instanceof Wr)) throw new TypeError("Cannot call a class as a function")
        }(this, Wr);
        for (var or = arguments.length, mr = new Array(or), xr = 0; xr < or; xr++) mr[xr] = arguments[xr];
        return qr(rr = Ir(this, Wr, [].concat(mr)), "state", {
          isAnimationFinished: !1
        }), qr(rr, "id", (0, Br.B)("recharts-bar-")), qr(rr, "handleAnimationEnd", (function() {
          var Wr = rr.props.onAnimationEnd;
          rr.setState({
            isAnimationFinished: !0
          }), Wr && Wr()
        })), qr(rr, "handleAnimationStart", (function() {
          var Wr = rr.props.onAnimationStart;
          rr.setState({
            isAnimationFinished: !1
          }), Wr && Wr()
        })), rr
      }
      return function(rr, Wr) {
        if ("function" !== typeof Wr && null !== Wr) throw new TypeError("Super expression must either be null or a function");
        rr.prototype = Object.create(Wr && Wr.prototype, {
          constructor: {
            value: rr,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(rr, "prototype", {
          writable: !1
        }), Wr && Jr(rr, Wr)
      }(Wr, rr), or = Wr, Zr = [{
        key: "renderRectanglesStatically",
        value: function(rr) {
          var Wr = this,
            or = this.props,
            xr = or.shape,
            Vr = or.dataKey,
            Zr = or.activeIndex,
            dr = or.activeBar,
            Rr = (0, Nr.c)(this.props, !1);
          return rr && rr.map((function(rr, or) {
            var gr = or === Zr,
              nr = gr ? dr : xr,
              Sr = tr(tr(tr({}, Rr), rr), {}, {
                isActive: gr,
                option: nr,
                index: or,
                dataKey: Vr,
                onAnimationStart: Wr.handleAnimationStart,
                onAnimationEnd: Wr.handleAnimationEnd
              });
            return mr.createElement(Xr.c, br({
              className: "recharts-bar-rectangle"
            }, (0, Dr.p)(Wr.props, rr, or), {
              key: "rectangle-".concat(null === rr || void 0 === rr ? void 0 : rr.x, "-").concat(null === rr || void 0 === rr ? void 0 : rr.y, "-").concat(null === rr || void 0 === rr ? void 0 : rr.value, "-").concat(or)
            }), mr.createElement(wr, Sr))
          }))
        }
      }, {
        key: "renderRectanglesWithAnimation",
        value: function() {
          var rr = this,
            Wr = this.props,
            or = Wr.data,
            xr = Wr.layout,
            Zr = Wr.isAnimationActive,
            dr = Wr.animationBegin,
            Rr = Wr.animationDuration,
            gr = Wr.animationEasing,
            nr = Wr.animationId,
            Sr = this.state.prevData;
          return mr.createElement(Vr.b, {
            vn: dr,
            duration: Rr,
            isActive: Zr,
            easing: gr,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "bar-".concat(nr),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(Wr) {
            var Vr = Wr.t,
              Zr = or.map((function(rr, Wr) {
                var or = Sr && Sr[Wr];
                if (or) {
                  var mr = (0, Br.q)(or.x, rr.x),
                    Zr = (0, Br.q)(or.y, rr.y),
                    dr = (0, Br.q)(or.width, rr.width),
                    Rr = (0, Br.q)(or.height, rr.height);
                  return tr(tr({}, rr), {}, {
                    x: mr(Vr),
                    y: Zr(Vr),
                    width: dr(Vr),
                    height: Rr(Vr)
                  })
                }
                if ("horizontal" === xr) {
                  var gr = (0, Br.q)(0, rr.height)(Vr);
                  return tr(tr({}, rr), {}, {
                    y: rr.y + rr.height - gr,
                    height: gr
                  })
                }
                var Xr = (0, Br.q)(0, rr.width)(Vr);
                return tr(tr({}, rr), {}, {
                  width: Xr
                })
              }));
            return mr.createElement(Xr.c, null, rr.renderRectanglesStatically(Zr))
          }))
        }
      }, {
        key: "renderRectangles",
        value: function() {
          var rr = this.props,
            Wr = rr.data,
            or = rr.isAnimationActive,
            mr = this.state.prevData;
          return !(or && Wr && Wr.length) || mr && dr()(mr, Wr) ? this.renderRectanglesStatically(Wr) : this.renderRectanglesWithAnimation()
        }
      }, {
        key: "renderBackground",
        value: function() {
          var rr = this,
            Wr = this.props,
            or = Wr.data,
            xr = Wr.dataKey,
            Vr = Wr.activeIndex,
            Zr = (0, Nr.c)(this.props.background, !1);
          return or.map((function(Wr, or) {
            Wr.value;
            var dr = Wr.background,
              Rr = cr(Wr, kr);
            if (!dr) return null;
            var gr = tr(tr(tr(tr(tr({}, Rr), {}, {
              fill: "#eee"
            }, dr), Zr), (0, Dr.p)(rr.props, Wr, or)), {}, {
              onAnimationStart: rr.handleAnimationStart,
              onAnimationEnd: rr.handleAnimationEnd,
              dataKey: xr,
              index: or,
              className: "recharts-bar-background-rectangle"
            });
            return mr.createElement(wr, br({
              key: "background-bar-".concat(or),
              option: rr.props.background,
              isActive: or === Vr
            }, gr))
          }))
        }
      }, {
        key: "renderErrorBar",
        value: function(rr, Wr) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var or = this.props,
            xr = or.data,
            Vr = or.xAxis,
            Zr = or.yAxis,
            dr = or.layout,
            Rr = or.children,
            gr = (0, Nr.g)(Rr, nr.d);
          if (!gr) return null;
          var Sr = "vertical" === dr ? xr[0].height / 2 : xr[0].width / 2,
            Er = function(rr, Wr) {
              var or = Array.isArray(rr.value) ? rr.value[1] : rr.value;
              return {
                x: rr.x,
                y: rr.y,
                value: or,
                errorVal: (0, zr.W)(rr, Wr)
              }
            },
            Br = {
              clipPath: rr ? "url(#clipPath-".concat(Wr, ")") : null
            };
          return mr.createElement(Xr.c, Br, gr.map((function(rr) {
            return mr.cloneElement(rr, {
              key: "error-bar-".concat(Wr, "-").concat(rr.props.dataKey),
              data: xr,
              xAxis: Vr,
              yAxis: Zr,
              layout: dr,
              offset: Sr,
              dataPointFormatter: Er
            })
          })))
        }
      }, {
        key: "render",
        value: function() {
          var rr = this.props,
            Wr = rr.hide,
            or = rr.data,
            Vr = rr.className,
            Zr = rr.xAxis,
            dr = rr.yAxis,
            Rr = rr.left,
            nr = rr.top,
            Sr = rr.width,
            Br = rr.height,
            Nr = rr.isAnimationActive,
            Ur = rr.background,
            zr = rr.id;
          if (Wr || !or || !or.length) return null;
          var Dr = this.state.isAnimationFinished,
            pr = (0, xr.d)("recharts-bar", Vr),
            Kr = Zr && Zr.allowDataOverflow,
            Lr = dr && dr.allowDataOverflow,
            lr = Kr || Lr,
            Qr = gr()(zr) ? this.id : zr;
          return mr.createElement(Xr.c, {
            className: pr
          }, Kr || Lr ? mr.createElement("defs", null, mr.createElement("clipPath", {
            id: "clipPath-".concat(Qr)
          }, mr.createElement("rect", {
            x: Kr ? Rr : Rr - Sr / 2,
            y: Lr ? nr : nr - Br / 2,
            width: Kr ? Sr : 2 * Sr,
            height: Lr ? Br : 2 * Br
          }))) : null, mr.createElement(Xr.c, {
            className: "recharts-bar-rectangles",
            clipPath: lr ? "url(#clipPath-".concat(Qr, ")") : null
          }, Ur ? this.renderBackground() : null, this.renderRectangles()), this.renderErrorBar(lr, Qr), (!Nr || Dr) && Er.e.renderCallByParent(this.props, or))
        }
      }], Rr = [{
        key: "getDerivedStateFromProps",
        value: function(rr, Wr) {
          return rr.animationId !== Wr.prevAnimationId ? {
            prevAnimationId: rr.animationId,
            curData: rr.data,
            prevData: Wr.curData
          } : rr.data !== Wr.curData ? {
            curData: rr.data
          } : null
        }
      }], Zr && er(or.prototype, Zr), Rr && er(or, Rr), Object.defineProperty(or, "prototype", {
        writable: !1
      }), or;
      var or, Zr, Rr
    }(mr.PureComponent);
    Or = ur, qr(ur, "displayName", "Bar"), qr(ur, "defaultProps", {
      xAxisId: 0,
      yAxisId: 0,
      legendType: "rect",
      minPointSize: 0,
      hide: !1,
      data: [],
      layout: "vertical",
      activeBar: !1,
      isAnimationActive: !Ur.c.isSsr,
      animationBegin: 0,
      animationDuration: 400,
      animationEasing: "ease"
    }), qr(ur, "getComposedData", (function(rr) {
      var Wr = rr.props,
        or = rr.item,
        mr = rr.barPosition,
        xr = rr.bandSize,
        Vr = rr.xAxis,
        Zr = rr.yAxis,
        dr = rr.xAxisTicks,
        Rr = rr.yAxisTicks,
        gr = rr.stackedData,
        Xr = rr.dataStartIndex,
        nr = rr.displayedData,
        Er = rr.offset,
        Ur = (0, zr.o)(mr, or);
      if (!Ur) return null;
      var Dr = Wr.layout,
        Kr = or.type.defaultProps,
        Lr = void 0 !== Kr ? tr(tr({}, Kr), or.props) : or.props,
        lr = Lr.dataKey,
        Qr = Lr.children,
        Fr = Lr.minPointSize,
        ar = "horizontal" === Dr ? Zr : Vr,
        Cr = gr ? ar.scale.domain() : null,
        Ar = (0, zr.x)({
          numericAxis: ar
        }),
        fr = (0, Nr.g)(Qr, Sr.d),
        wr = nr.map((function(rr, Wr) {
          var mr, nr, Sr, Er, Nr, Kr;
          gr ? mr = (0, zr.ib)(gr[Xr + Wr], Cr) : (mr = (0, zr.W)(rr, lr), Array.isArray(mr) || (mr = [Ar, mr]));
          var Lr = function(rr) {
            var Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return function(or, mr) {
              if ("number" === typeof rr) return rr;
              var xr = (0, Br.w)(or) || (0, Br.t)(or);
              return xr ? rr(or, mr) : (xr || (0, pr.d)(!1), Wr)
            }
          }(Fr, Or.defaultProps.minPointSize)(mr[1], Wr);
          if ("horizontal" === Dr) {
            var Qr, ar = [Zr.scale(mr[0]), Zr.scale(mr[1])],
              wr = ar[0],
              kr = ar[1];
            nr = (0, zr.z)({
              axis: Vr,
              ticks: dr,
              bandSize: xr,
              offset: Ur.offset,
              entry: rr,
              index: Wr
            }), Sr = null !== (Qr = null !== kr && void 0 !== kr ? kr : wr) && void 0 !== Qr ? Qr : void 0, Er = Ur.size;
            var hr = wr - kr;
            if (Nr = Number.isNaN(hr) ? 0 : hr, Kr = {
                x: nr,
                y: Zr.y,
                width: Er,
                height: Zr.height
              }, Math.abs(Lr) > 0 && Math.abs(Nr) < Math.abs(Lr)) {
              var cr = (0, Br.y)(Nr || Lr) * (Math.abs(Lr) - Math.abs(Nr));
              Sr -= cr, Nr += cr
            }
          } else {
            var br = [Vr.scale(mr[0]), Vr.scale(mr[1])],
              Gr = br[0],
              er = br[1];
            if (nr = Gr, Sr = (0, zr.z)({
                axis: Zr,
                ticks: Rr,
                bandSize: xr,
                offset: Ur.offset,
                entry: rr,
                index: Wr
              }), Er = er - Gr, Nr = Ur.size, Kr = {
                x: Vr.x,
                y: Sr,
                width: Vr.width,
                height: Nr
              }, Math.abs(Lr) > 0 && Math.abs(Er) < Math.abs(Lr)) Er += (0, Br.y)(Er || Lr) * (Math.abs(Lr) - Math.abs(Er))
          }
          return tr(tr(tr({}, rr), {}, {
            x: nr,
            y: Sr,
            width: Er,
            height: Nr,
            value: gr ? mr : mr[1],
            payload: rr,
            background: Kr
          }, fr && fr[Wr] && fr[Wr].props), {}, {
            tooltipPayload: [(0, zr.T)(or, rr)],
            tooltipPosition: {
              x: nr + Er / 2,
              y: Sr + Nr / 2
            }
          })
        }));
      return tr({
        data: wr,
        layout: Dr
      }, Er)
    }))
  },
  8599: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => hr
    });
    var mr = or(68),
      xr = or(7460),
      Vr = or.n(xr),
      Zr = or(7381),
      dr = or.n(Zr),
      Rr = or(7261),
      gr = or(7649),
      Xr = or(8170),
      nr = or(8322),
      Sr = or(8442),
      Er = or(7361),
      Br = or(7655),
      Nr = or(7632),
      Ur = or(8601),
      zr = ["viewBox"],
      Dr = ["viewBox"],
      pr = ["ticks"];

    function Kr(rr) {
      return Kr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, Kr(rr)
    }

    function Lr() {
      return Lr = Object.assign ? Object.assign.bind() : function(rr) {
        for (var Wr = 1; Wr < arguments.length; Wr++) {
          var or = arguments[Wr];
          for (var mr in or) Object.prototype.hasOwnProperty.call(or, mr) && (rr[mr] = or[mr])
        }
        return rr
      }, Lr.apply(this, arguments)
    }

    function lr(rr, Wr) {
      var or = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var mr = Object.getOwnPropertySymbols(rr);
        Wr && (mr = mr.filter((function(Wr) {
          return Object.getOwnPropertyDescriptor(rr, Wr).enumerable
        }))), or.push.apply(or, mr)
      }
      return or
    }

    function Qr(rr) {
      for (var Wr = 1; Wr < arguments.length; Wr++) {
        var or = null != arguments[Wr] ? arguments[Wr] : {};
        Wr % 2 ? lr(Object(or), !0).forEach((function(Wr) {
          Or(rr, Wr, or[Wr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(or)) : lr(Object(or)).forEach((function(Wr) {
          Object.defineProperty(rr, Wr, Object.getOwnPropertyDescriptor(or, Wr))
        }))
      }
      return rr
    }

    function Fr(rr, Wr) {
      if (null == rr) return {};
      var or, mr, xr = function(rr, Wr) {
        if (null == rr) return {};
        var or = {};
        for (var mr in rr)
          if (Object.prototype.hasOwnProperty.call(rr, mr)) {
            if (Wr.indexOf(mr) >= 0) continue;
            or[mr] = rr[mr]
          } return or
      }(rr, Wr);
      if (Object.getOwnPropertySymbols) {
        var Vr = Object.getOwnPropertySymbols(rr);
        for (mr = 0; mr < Vr.length; mr++) or = Vr[mr], Wr.indexOf(or) >= 0 || Object.prototype.propertyIsEnumerable.call(rr, or) && (xr[or] = rr[or])
      }
      return xr
    }

    function ar(rr, Wr) {
      for (var or = 0; or < Wr.length; or++) {
        var mr = Wr[or];
        mr.enumerable = mr.enumerable || !1, mr.configurable = !0, "value" in mr && (mr.writable = !0), Object.defineProperty(rr, kr(mr.key), mr)
      }
    }

    function Cr(rr, Wr, or) {
      return Wr = fr(Wr),
        function(rr, Wr) {
          if (Wr && ("object" === Kr(Wr) || "function" === typeof Wr)) return Wr;
          if (void 0 !== Wr) throw new TypeError("Derived constructors may only return object or undefined");
          return function(rr) {
            if (void 0 === rr) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return rr
          }(rr)
        }(rr, Ar() ? Reflect.construct(Wr, or || [], fr(rr).constructor) : Wr.apply(rr, or))
    }

    function Ar() {
      try {
        var rr = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (rr) {}
      return (Ar = function() {
        return !!rr
      })()
    }

    function fr(rr) {
      return fr = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(rr) {
        return rr.__proto__ || Object.getPrototypeOf(rr)
      }, fr(rr)
    }

    function wr(rr, Wr) {
      return wr = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(rr, Wr) {
        return rr.__proto__ = Wr, rr
      }, wr(rr, Wr)
    }

    function Or(rr, Wr, or) {
      return (Wr = kr(Wr)) in rr ? Object.defineProperty(rr, Wr, {
        value: or,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Wr] = or, rr
    }

    function kr(rr) {
      var Wr = function(rr, Wr) {
        if ("object" != Kr(rr) || !rr) return rr;
        var or = rr[Symbol.toPrimitive];
        if (void 0 !== or) {
          var mr = or.call(rr, Wr || "default");
          if ("object" != Kr(mr)) return mr;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Wr ? String : Number)(rr)
      }(rr, "string");
      return "symbol" == Kr(Wr) ? Wr : Wr + ""
    }
    var hr = function(rr) {
      function Wr(rr) {
        var or;
        return function(rr, Wr) {
          if (!(rr instanceof Wr)) throw new TypeError("Cannot call a class as a function")
        }(this, Wr), (or = Cr(this, Wr, [rr])).state = {
          fontSize: "",
          letterSpacing: ""
        }, or
      }
      return function(rr, Wr) {
        if ("function" !== typeof Wr && null !== Wr) throw new TypeError("Super expression must either be null or a function");
        rr.prototype = Object.create(Wr && Wr.prototype, {
          constructor: {
            value: rr,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(rr, "prototype", {
          writable: !1
        }), Wr && wr(rr, Wr)
      }(Wr, rr), or = Wr, Zr = [{
        key: "renderTickItem",
        value: function(rr, Wr, or) {
          var xr = (0, Rr.d)(Wr.className, "recharts-cartesian-axis-tick-value");
          return mr.isValidElement(rr) ? mr.cloneElement(rr, Qr(Qr({}, Wr), {}, {
            className: xr
          })) : Vr()(rr) ? rr(Qr(Qr({}, Wr), {}, {
            className: xr
          })) : mr.createElement(nr.c, Lr({}, Wr, {
            className: "recharts-cartesian-axis-tick-value"
          }), or)
        }
      }], (xr = [{
        key: "shouldComponentUpdate",
        value: function(rr, Wr) {
          var or = rr.viewBox,
            mr = Fr(rr, zr),
            xr = this.props,
            Vr = xr.viewBox,
            Zr = Fr(xr, Dr);
          return !(0, gr.b)(or, Vr) || !(0, gr.b)(mr, Zr) || !(0, gr.b)(Wr, this.state)
        }
      }, {
        key: "componentDidMount",
        value: function() {
          var rr = this.layerReference;
          if (rr) {
            var Wr = rr.getElementsByClassName("recharts-cartesian-axis-tick-value")[0];
            Wr && this.setState({
              fontSize: window.getComputedStyle(Wr).fontSize,
              letterSpacing: window.getComputedStyle(Wr).letterSpacing
            })
          }
        }
      }, {
        key: "getTickLineCoord",
        value: function(rr) {
          var Wr, or, mr, xr, Vr, Zr, dr = this.props,
            Rr = dr.x,
            gr = dr.y,
            Xr = dr.width,
            nr = dr.height,
            Sr = dr.orientation,
            Br = dr.tickSize,
            Nr = dr.mirror,
            Ur = dr.tickMargin,
            zr = Nr ? -1 : 1,
            Dr = rr.tickSize || Br,
            pr = (0, Er.w)(rr.tickCoord) ? rr.tickCoord : rr.coordinate;
          switch (Sr) {
            case "top":
              Wr = or = rr.coordinate, Zr = (mr = (xr = gr + +!Nr * nr) - zr * Dr) - zr * Ur, Vr = pr;
              break;
            case "left":
              mr = xr = rr.coordinate, Vr = (Wr = (or = Rr + +!Nr * Xr) - zr * Dr) - zr * Ur, Zr = pr;
              break;
            case "right":
              mr = xr = rr.coordinate, Vr = (Wr = (or = Rr + +Nr * Xr) + zr * Dr) + zr * Ur, Zr = pr;
              break;
            default:
              Wr = or = rr.coordinate, Zr = (mr = (xr = gr + +Nr * nr) + zr * Dr) + zr * Ur, Vr = pr
          }
          return {
            line: {
              x1: Wr,
              y1: mr,
              x2: or,
              y2: xr
            },
            yn: {
              x: Vr,
              y: Zr
            }
          }
        }
      }, {
        key: "getTickTextAnchor",
        value: function() {
          var rr, Wr = this.props,
            or = Wr.orientation,
            mr = Wr.mirror;
          switch (or) {
            case "left":
              rr = mr ? "start" : "end";
              break;
            case "right":
              rr = mr ? "end" : "start";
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
            Wr = rr.orientation,
            or = rr.mirror,
            mr = "end";
          switch (Wr) {
            case "left":
            case "right":
              mr = "middle";
              break;
            case "top":
              mr = or ? "start" : "end";
              break;
            default:
              mr = or ? "end" : "start"
          }
          return mr
        }
      }, {
        key: "renderAxisLine",
        value: function() {
          var rr = this.props,
            Wr = rr.x,
            or = rr.y,
            xr = rr.width,
            Vr = rr.height,
            Zr = rr.orientation,
            gr = rr.mirror,
            Xr = rr.axisLine,
            nr = Qr(Qr(Qr({}, (0, Nr.c)(this.props, !1)), (0, Nr.c)(Xr, !1)), {}, {
              fill: "none"
            });
          if ("top" === Zr || "bottom" === Zr) {
            var Sr = +("top" === Zr && !gr || "bottom" === Zr && gr);
            nr = Qr(Qr({}, nr), {}, {
              x1: Wr,
              y1: or + Sr * Vr,
              x2: Wr + xr,
              y2: or + Sr * Vr
            })
          } else {
            var Er = +("left" === Zr && !gr || "right" === Zr && gr);
            nr = Qr(Qr({}, nr), {}, {
              x1: Wr + Er * xr,
              y1: or,
              x2: Wr + Er * xr,
              y2: or + Vr
            })
          }
          return mr.createElement("line", Lr({}, nr, {
            className: (0, Rr.d)("recharts-cartesian-axis-line", dr()(Xr, "className"))
          }))
        }
      }, {
        key: "renderTicks",
        value: function(rr, or, xr) {
          var Zr = this,
            gr = this.props,
            nr = gr.tickLine,
            Sr = gr.stroke,
            Er = gr.yn,
            zr = gr.tickFormatter,
            Dr = gr.unit,
            pr = (0, Ur.e)(Qr(Qr({}, this.props), {}, {
              ticks: rr
            }), or, xr),
            Kr = this.getTickTextAnchor(),
            lr = this.getTickVerticalAnchor(),
            Fr = (0, Nr.c)(this.props, !1),
            ar = (0, Nr.c)(Er, !1),
            Cr = Qr(Qr({}, Fr), {}, {
              fill: "none"
            }, (0, Nr.c)(nr, !1)),
            Ar = pr.map((function(rr, or) {
              var xr = Zr.getTickLineCoord(rr),
                gr = xr.line,
                Nr = xr.yn,
                Ur = Qr(Qr(Qr(Qr({
                  textAnchor: Kr,
                  verticalAnchor: lr
                }, Fr), {}, {
                  stroke: "none",
                  fill: Sr
                }, ar), Nr), {}, {
                  index: or,
                  payload: rr,
                  visibleTicksCount: pr.length,
                  tickFormatter: zr
                });
              return mr.createElement(Xr.c, Lr({
                className: "recharts-cartesian-axis-tick",
                key: "tick-".concat(rr.value, "-").concat(rr.coordinate, "-").concat(rr.tickCoord)
              }, (0, Br.p)(Zr.props, rr, or)), nr && mr.createElement("line", Lr({}, Cr, gr, {
                className: (0, Rr.d)("recharts-cartesian-axis-tick-line", dr()(nr, "className"))
              })), Er && Wr.renderTickItem(Er, Ur, "".concat(Vr()(zr) ? zr(rr.value, or) : rr.value).concat(Dr || "")))
            }));
          return mr.createElement("g", {
            className: "recharts-cartesian-axis-ticks"
          }, Ar)
        }
      }, {
        key: "render",
        value: function() {
          var rr = this,
            Wr = this.props,
            or = Wr.axisLine,
            xr = Wr.width,
            Zr = Wr.height,
            dr = Wr.ticksGenerator,
            gr = Wr.className;
          if (Wr.hide) return null;
          var nr = this.props,
            Er = nr.ticks,
            Br = Fr(nr, pr),
            Nr = Er;
          return Vr()(dr) && (Nr = Er && Er.length > 0 ? dr(this.props) : dr(Br)), xr <= 0 || Zr <= 0 || !Nr || !Nr.length ? null : mr.createElement(Xr.c, {
            className: (0, Rr.d)("recharts-cartesian-axis", gr),
            ref: function(Wr) {
              rr.layerReference = Wr
            }
          }, or && this.renderAxisLine(), this.renderTicks(Nr, this.state.fontSize, this.state.letterSpacing), Sr.b.renderCallByParent(this.props))
        }
      }]) && ar(or.prototype, xr), Zr && ar(or, Zr), Object.defineProperty(or, "prototype", {
        writable: !1
      }), or;
      var or, xr, Zr
    }(mr.Component);
    Or(hr, "displayName", "CartesianAxis"), Or(hr, "defaultProps", {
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
      yn: !0,
      mirror: !1,
      minTickGap: 5,
      tickSize: 6,
      tickMargin: 2,
      interval: "preserveEnd"
    })
  },
  8612: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Or
    });
    var mr = or(68),
      xr = or(7460),
      Vr = or.n(xr),
      Zr = or(7627),
      dr = or(7361),
      Rr = or(7632),
      gr = or(8335),
      Xr = or(8601),
      nr = or(8599),
      Sr = or(8549),
      Er = ["x1", "y1", "x2", "y2", "key"],
      Br = ["offset"];

    function Nr(rr) {
      return Nr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, Nr(rr)
    }

    function Ur(rr, Wr) {
      var or = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var mr = Object.getOwnPropertySymbols(rr);
        Wr && (mr = mr.filter((function(Wr) {
          return Object.getOwnPropertyDescriptor(rr, Wr).enumerable
        }))), or.push.apply(or, mr)
      }
      return or
    }

    function zr(rr) {
      for (var Wr = 1; Wr < arguments.length; Wr++) {
        var or = null != arguments[Wr] ? arguments[Wr] : {};
        Wr % 2 ? Ur(Object(or), !0).forEach((function(Wr) {
          Dr(rr, Wr, or[Wr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(or)) : Ur(Object(or)).forEach((function(Wr) {
          Object.defineProperty(rr, Wr, Object.getOwnPropertyDescriptor(or, Wr))
        }))
      }
      return rr
    }

    function Dr(rr, Wr, or) {
      return (Wr = function(rr) {
        var Wr = function(rr, Wr) {
          if ("object" != Nr(rr) || !rr) return rr;
          var or = rr[Symbol.toPrimitive];
          if (void 0 !== or) {
            var mr = or.call(rr, Wr || "default");
            if ("object" != Nr(mr)) return mr;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Wr ? String : Number)(rr)
        }(rr, "string");
        return "symbol" == Nr(Wr) ? Wr : Wr + ""
      }(Wr)) in rr ? Object.defineProperty(rr, Wr, {
        value: or,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Wr] = or, rr
    }

    function pr() {
      return pr = Object.assign ? Object.assign.bind() : function(rr) {
        for (var Wr = 1; Wr < arguments.length; Wr++) {
          var or = arguments[Wr];
          for (var mr in or) Object.prototype.hasOwnProperty.call(or, mr) && (rr[mr] = or[mr])
        }
        return rr
      }, pr.apply(this, arguments)
    }

    function Kr(rr, Wr) {
      if (null == rr) return {};
      var or, mr, xr = function(rr, Wr) {
        if (null == rr) return {};
        var or = {};
        for (var mr in rr)
          if (Object.prototype.hasOwnProperty.call(rr, mr)) {
            if (Wr.indexOf(mr) >= 0) continue;
            or[mr] = rr[mr]
          } return or
      }(rr, Wr);
      if (Object.getOwnPropertySymbols) {
        var Vr = Object.getOwnPropertySymbols(rr);
        for (mr = 0; mr < Vr.length; mr++) or = Vr[mr], Wr.indexOf(or) >= 0 || Object.prototype.propertyIsEnumerable.call(rr, or) && (xr[or] = rr[or])
      }
      return xr
    }
    var Lr = function(rr) {
      var Wr = rr.fill;
      if (!Wr || "none" === Wr) return null;
      var or = rr.fillOpacity,
        xr = rr.x,
        Vr = rr.y,
        Zr = rr.width,
        dr = rr.height,
        Rr = rr.ry;
      return mr.createElement("rect", {
        x: xr,
        y: Vr,
        ry: Rr,
        width: Zr,
        height: dr,
        stroke: "none",
        fill: Wr,
        fillOpacity: or,
        className: "recharts-cartesian-grid-bg"
      })
    };

    function lr(rr, Wr) {
      var or;
      if (mr.isValidElement(rr)) or = mr.cloneElement(rr, Wr);
      else if (Vr()(rr)) or = rr(Wr);
      else {
        var xr = Wr.x1,
          Zr = Wr.y1,
          dr = Wr.x2,
          gr = Wr.y2,
          Xr = Wr.key,
          nr = Kr(Wr, Er),
          Sr = (0, Rr.c)(nr, !1),
          Nr = (Sr.offset, Kr(Sr, Br));
        or = mr.createElement("line", pr({}, Nr, {
          x1: xr,
          y1: Zr,
          x2: dr,
          y2: gr,
          fill: "none",
          key: Xr
        }))
      }
      return or
    }

    function Qr(rr) {
      var Wr = rr.x,
        or = rr.width,
        xr = rr.horizontal,
        Vr = void 0 === xr || xr,
        Zr = rr.horizontalPoints;
      if (!Vr || !Zr || !Zr.length) return null;
      var dr = Zr.map((function(mr, xr) {
        var Zr = zr(zr({}, rr), {}, {
          x1: Wr,
          y1: mr,
          x2: Wr + or,
          y2: mr,
          key: "line-".concat(xr),
          index: xr
        });
        return lr(Vr, Zr)
      }));
      return mr.createElement("g", {
        className: "recharts-cartesian-grid-horizontal"
      }, dr)
    }

    function Fr(rr) {
      var Wr = rr.y,
        or = rr.height,
        xr = rr.vertical,
        Vr = void 0 === xr || xr,
        Zr = rr.verticalPoints;
      if (!Vr || !Zr || !Zr.length) return null;
      var dr = Zr.map((function(mr, xr) {
        var Zr = zr(zr({}, rr), {}, {
          x1: mr,
          y1: Wr,
          x2: mr,
          y2: Wr + or,
          key: "line-".concat(xr),
          index: xr
        });
        return lr(Vr, Zr)
      }));
      return mr.createElement("g", {
        className: "recharts-cartesian-grid-vertical"
      }, dr)
    }

    function ar(rr) {
      var Wr = rr.horizontalFill,
        or = rr.fillOpacity,
        xr = rr.x,
        Vr = rr.y,
        Zr = rr.width,
        dr = rr.height,
        Rr = rr.horizontalPoints,
        gr = rr.horizontal;
      if (!(void 0 === gr || gr) || !Wr || !Wr.length) return null;
      var Xr = Rr.map((function(rr) {
        return Math.round(rr + Vr - Vr)
      })).sort((function(rr, Wr) {
        return rr - Wr
      }));
      Vr !== Xr[0] && Xr.unshift(0);
      var nr = Xr.map((function(rr, Rr) {
        var gr = !Xr[Rr + 1] ? Vr + dr - rr : Xr[Rr + 1] - rr;
        if (gr <= 0) return null;
        var nr = Rr % Wr.length;
        return mr.createElement("rect", {
          key: "react-".concat(Rr),
          y: rr,
          x: xr,
          height: gr,
          width: Zr,
          stroke: "none",
          fill: Wr[nr],
          fillOpacity: or,
          className: "recharts-cartesian-grid-bg"
        })
      }));
      return mr.createElement("g", {
        className: "recharts-cartesian-gridstripes-horizontal"
      }, nr)
    }

    function Cr(rr) {
      var Wr = rr.vertical,
        or = void 0 === Wr || Wr,
        xr = rr.verticalFill,
        Vr = rr.fillOpacity,
        Zr = rr.x,
        dr = rr.y,
        Rr = rr.width,
        gr = rr.height,
        Xr = rr.verticalPoints;
      if (!or || !xr || !xr.length) return null;
      var nr = Xr.map((function(rr) {
        return Math.round(rr + Zr - Zr)
      })).sort((function(rr, Wr) {
        return rr - Wr
      }));
      Zr !== nr[0] && nr.unshift(0);
      var Sr = nr.map((function(rr, Wr) {
        var or = !nr[Wr + 1] ? Zr + Rr - rr : nr[Wr + 1] - rr;
        if (or <= 0) return null;
        var Xr = Wr % xr.length;
        return mr.createElement("rect", {
          key: "react-".concat(Wr),
          x: rr,
          y: dr,
          width: or,
          height: gr,
          stroke: "none",
          fill: xr[Xr],
          fillOpacity: Vr,
          className: "recharts-cartesian-grid-bg"
        })
      }));
      return mr.createElement("g", {
        className: "recharts-cartesian-gridstripes-vertical"
      }, Sr)
    }
    var Ar = function(rr, Wr) {
        var or = rr.xAxis,
          mr = rr.width,
          xr = rr.height,
          Vr = rr.offset;
        return (0, gr.E)((0, Xr.e)(zr(zr(zr({}, nr.e.defaultProps), or), {}, {
          ticks: (0, gr.R)(or, !0),
          viewBox: {
            x: 0,
            y: 0,
            width: mr,
            height: xr
          }
        })), Vr.left, Vr.left + Vr.width, Wr)
      },
      fr = function(rr, Wr) {
        var or = rr.yAxis,
          mr = rr.width,
          xr = rr.height,
          Vr = rr.offset;
        return (0, gr.E)((0, Xr.e)(zr(zr(zr({}, nr.e.defaultProps), or), {}, {
          ticks: (0, gr.R)(or, !0),
          viewBox: {
            x: 0,
            y: 0,
            width: mr,
            height: xr
          }
        })), Vr.top, Vr.top + Vr.height, Wr)
      },
      wr = {
        horizontal: !0,
        vertical: !0,
        horizontalPoints: [],
        verticalPoints: [],
        stroke: "#ccc",
        fill: "none",
        verticalFill: [],
        horizontalFill: []
      };

    function Or(rr) {
      var Wr, or, xr, Rr, gr, Xr, nr = (0, Sr.j)(),
        Er = (0, Sr.i)(),
        Br = (0, Sr.n)(),
        Ur = zr(zr({}, rr), {}, {
          stroke: null !== (Wr = rr.stroke) && void 0 !== Wr ? Wr : wr.stroke,
          fill: null !== (or = rr.fill) && void 0 !== or ? or : wr.fill,
          horizontal: null !== (xr = rr.horizontal) && void 0 !== xr ? xr : wr.horizontal,
          horizontalFill: null !== (Rr = rr.horizontalFill) && void 0 !== Rr ? Rr : wr.horizontalFill,
          vertical: null !== (gr = rr.vertical) && void 0 !== gr ? gr : wr.vertical,
          verticalFill: null !== (Xr = rr.verticalFill) && void 0 !== Xr ? Xr : wr.verticalFill,
          x: (0, dr.w)(rr.x) ? rr.x : Br.left,
          y: (0, dr.w)(rr.y) ? rr.y : Br.top,
          width: (0, dr.w)(rr.width) ? rr.width : Br.width,
          height: (0, dr.w)(rr.height) ? rr.height : Br.height
        }),
        Dr = Ur.x,
        Kr = Ur.y,
        lr = Ur.width,
        Or = Ur.height,
        kr = Ur.syncWithTicks,
        hr = Ur.horizontalValues,
        cr = Ur.verticalValues,
        br = (0, Sr.g)(),
        Gr = (0, Sr.t)();
      if (!(0, dr.w)(lr) || lr <= 0 || !(0, dr.w)(Or) || Or <= 0 || !(0, dr.w)(Dr) || Dr !== +Dr || !(0, dr.w)(Kr) || Kr !== +Kr) return null;
      var tr = Ur.verticalCoordinatesGenerator || Ar,
        er = Ur.horizontalCoordinatesGenerator || fr,
        Ir = Ur.horizontalPoints,
        vr = Ur.verticalPoints;
      if ((!Ir || !Ir.length) && Vr()(er)) {
        var Mr = hr && hr.length,
          Jr = er({
            yAxis: Gr ? zr(zr({}, Gr), {}, {
              ticks: Mr ? hr : Gr.ticks
            }) : void 0,
            width: nr,
            height: Er,
            offset: Br
          }, !!Mr || kr);
        (0, Zr.e)(Array.isArray(Jr), "horizontalCoordinatesGenerator should return Array but instead it returned [".concat(Nr(Jr), "]")), Array.isArray(Jr) && (Ir = Jr)
      }
      if ((!vr || !vr.length) && Vr()(tr)) {
        var qr = cr && cr.length,
          Hr = tr({
            xAxis: br ? zr(zr({}, br), {}, {
              ticks: qr ? cr : br.ticks
            }) : void 0,
            width: nr,
            height: Er,
            offset: Br
          }, !!qr || kr);
        (0, Zr.e)(Array.isArray(Hr), "verticalCoordinatesGenerator should return Array but instead it returned [".concat(Nr(Hr), "]")), Array.isArray(Hr) && (vr = Hr)
      }
      return mr.createElement("g", {
        className: "recharts-cartesian-grid"
      }, mr.createElement(Lr, {
        fill: Ur.fill,
        fillOpacity: Ur.fillOpacity,
        x: Ur.x,
        y: Ur.y,
        width: Ur.width,
        height: Ur.height,
        ry: Ur.ry
      }), mr.createElement(Qr, pr({}, Ur, {
        offset: Br,
        horizontalPoints: Ir,
        xAxis: br,
        yAxis: Gr
      })), mr.createElement(Fr, pr({}, Ur, {
        offset: Br,
        verticalPoints: vr,
        xAxis: br,
        yAxis: Gr
      })), mr.createElement(ar, pr({}, Ur, {
        horizontalPoints: Ir
      })), mr.createElement(Cr, pr({}, Ur, {
        verticalPoints: vr
      })))
    }
    Or.displayName = "CartesianGrid"
  },
  8428: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Kr
    });
    var mr = or(68),
      xr = or(8154),
      Vr = or(8170),
      Zr = or(7632),
      dr = ["offset", "layout", "width", "dataKey", "data", "dataPointFormatter", "xAxis", "yAxis"];

    function Rr(rr) {
      return Rr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, Rr(rr)
    }

    function gr() {
      return gr = Object.assign ? Object.assign.bind() : function(rr) {
        for (var Wr = 1; Wr < arguments.length; Wr++) {
          var or = arguments[Wr];
          for (var mr in or) Object.prototype.hasOwnProperty.call(or, mr) && (rr[mr] = or[mr])
        }
        return rr
      }, gr.apply(this, arguments)
    }

    function Xr(rr, Wr) {
      return function(rr) {
        if (Array.isArray(rr)) return rr
      }(rr) || function(rr, Wr) {
        var or = null == rr ? null : "undefined" != typeof Symbol && rr[Symbol.iterator] || rr["@@iterator"];
        if (null != or) {
          var mr, xr, Vr, Zr, dr = [],
            Rr = !0,
            gr = !1;
          try {
            if (Vr = (or = or.call(rr)).next, 0 === Wr) {
              if (Object(or) !== or) return;
              Rr = !1
            } else
              for (; !(Rr = (mr = Vr.call(or)).done) && (dr.push(mr.value), dr.length !== Wr); Rr = !0);
          } catch (rr) {
            gr = !0, xr = rr
          } finally {
            try {
              if (!Rr && null != or.return && (Zr = or.return(), Object(Zr) !== Zr)) return
            } finally {
              if (gr) throw xr
            }
          }
          return dr
        }
      }(rr, Wr) || function(rr, Wr) {
        if (!rr) return;
        if ("string" === typeof rr) return nr(rr, Wr);
        var or = Object.prototype.toString.call(rr).slice(8, -1);
        "Object" === or && rr.constructor && (or = rr.constructor.name);
        if ("Map" === or || "Set" === or) return Array.from(rr);
        if ("Arguments" === or || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(or)) return nr(rr, Wr)
      }(rr, Wr) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function nr(rr, Wr) {
      (null == Wr || Wr > rr.length) && (Wr = rr.length);
      for (var or = 0, mr = new Array(Wr); or < Wr; or++) mr[or] = rr[or];
      return mr
    }

    function Sr(rr, Wr) {
      if (null == rr) return {};
      var or, mr, xr = function(rr, Wr) {
        if (null == rr) return {};
        var or = {};
        for (var mr in rr)
          if (Object.prototype.hasOwnProperty.call(rr, mr)) {
            if (Wr.indexOf(mr) >= 0) continue;
            or[mr] = rr[mr]
          } return or
      }(rr, Wr);
      if (Object.getOwnPropertySymbols) {
        var Vr = Object.getOwnPropertySymbols(rr);
        for (mr = 0; mr < Vr.length; mr++) or = Vr[mr], Wr.indexOf(or) >= 0 || Object.prototype.propertyIsEnumerable.call(rr, or) && (xr[or] = rr[or])
      }
      return xr
    }

    function Er(rr, Wr) {
      for (var or = 0; or < Wr.length; or++) {
        var mr = Wr[or];
        mr.enumerable = mr.enumerable || !1, mr.configurable = !0, "value" in mr && (mr.writable = !0), Object.defineProperty(rr, pr(mr.key), mr)
      }
    }

    function Br(rr, Wr, or) {
      return Wr = Ur(Wr),
        function(rr, Wr) {
          if (Wr && ("object" === Rr(Wr) || "function" === typeof Wr)) return Wr;
          if (void 0 !== Wr) throw new TypeError("Derived constructors may only return object or undefined");
          return function(rr) {
            if (void 0 === rr) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return rr
          }(rr)
        }(rr, Nr() ? Reflect.construct(Wr, or || [], Ur(rr).constructor) : Wr.apply(rr, or))
    }

    function Nr() {
      try {
        var rr = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (rr) {}
      return (Nr = function() {
        return !!rr
      })()
    }

    function Ur(rr) {
      return Ur = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(rr) {
        return rr.__proto__ || Object.getPrototypeOf(rr)
      }, Ur(rr)
    }

    function zr(rr, Wr) {
      return zr = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(rr, Wr) {
        return rr.__proto__ = Wr, rr
      }, zr(rr, Wr)
    }

    function Dr(rr, Wr, or) {
      return (Wr = pr(Wr)) in rr ? Object.defineProperty(rr, Wr, {
        value: or,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Wr] = or, rr
    }

    function pr(rr) {
      var Wr = function(rr, Wr) {
        if ("object" != Rr(rr) || !rr) return rr;
        var or = rr[Symbol.toPrimitive];
        if (void 0 !== or) {
          var mr = or.call(rr, Wr || "default");
          if ("object" != Rr(mr)) return mr;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Wr ? String : Number)(rr)
      }(rr, "string");
      return "symbol" == Rr(Wr) ? Wr : Wr + ""
    }
    var Kr = function(rr) {
      function Wr() {
        return function(rr, Wr) {
          if (!(rr instanceof Wr)) throw new TypeError("Cannot call a class as a function")
        }(this, Wr), Br(this, Wr, arguments)
      }
      return function(rr, Wr) {
        if ("function" !== typeof Wr && null !== Wr) throw new TypeError("Super expression must either be null or a function");
        rr.prototype = Object.create(Wr && Wr.prototype, {
          constructor: {
            value: rr,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(rr, "prototype", {
          writable: !1
        }), Wr && zr(rr, Wr)
      }(Wr, rr), or = Wr, (Rr = [{
        key: "render",
        value: function() {
          var rr = this.props,
            Wr = rr.offset,
            or = rr.layout,
            Rr = rr.width,
            nr = rr.dataKey,
            Er = rr.data,
            Br = rr.dataPointFormatter,
            Nr = rr.xAxis,
            Ur = rr.yAxis,
            zr = Sr(rr, dr),
            Dr = (0, Zr.c)(zr, !1);
          "x" === this.props.direction && "number" !== Nr.type && (0, xr.d)(!1);
          var pr = Er.map((function(rr) {
            var xr = Br(rr, nr),
              Zr = xr.x,
              dr = xr.y,
              Sr = xr.value,
              Er = xr.errorVal;
            if (!Er) return null;
            var zr, pr, Kr = [];
            if (Array.isArray(Er)) {
              var Lr = Xr(Er, 2);
              zr = Lr[0], pr = Lr[1]
            } else zr = pr = Er;
            if ("vertical" === or) {
              var lr = Nr.scale,
                Qr = dr + Wr,
                Fr = Qr + Rr,
                ar = Qr - Rr,
                Cr = lr(Sr - zr),
                Ar = lr(Sr + pr);
              Kr.push({
                x1: Ar,
                y1: Fr,
                x2: Ar,
                y2: ar
              }), Kr.push({
                x1: Cr,
                y1: Qr,
                x2: Ar,
                y2: Qr
              }), Kr.push({
                x1: Cr,
                y1: Fr,
                x2: Cr,
                y2: ar
              })
            } else if ("horizontal" === or) {
              var fr = Ur.scale,
                wr = Zr + Wr,
                Or = wr - Rr,
                kr = wr + Rr,
                hr = fr(Sr - zr),
                cr = fr(Sr + pr);
              Kr.push({
                x1: Or,
                y1: cr,
                x2: kr,
                y2: cr
              }), Kr.push({
                x1: wr,
                y1: hr,
                x2: wr,
                y2: cr
              }), Kr.push({
                x1: Or,
                y1: hr,
                x2: kr,
                y2: hr
              })
            }
            return mr.createElement(Vr.c, gr({
              className: "recharts-errorBar",
              key: "bar-".concat(Kr.map((function(rr) {
                return "".concat(rr.x1, "-").concat(rr.x2, "-").concat(rr.y1, "-").concat(rr.y2)
              })))
            }, Dr), Kr.map((function(rr) {
              return mr.createElement("line", gr({}, rr, {
                key: "line-".concat(rr.x1, "-").concat(rr.x2, "-").concat(rr.y1, "-").concat(rr.y2)
              }))
            })))
          }));
          return mr.createElement(Vr.c, {
            className: "recharts-errorBars"
          }, pr)
        }
      }]) && Er(or.prototype, Rr), nr && Er(or, nr), Object.defineProperty(or, "prototype", {
        writable: !1
      }), or;
      var or, Rr, nr
    }(mr.Component);
    Dr(Kr, "defaultProps", {
      stroke: "black",
      strokeWidth: 1.5,
      width: 5,
      offset: 0,
      layout: "horizontal"
    }), Dr(Kr, "displayName", "ErrorBar")
  },
  8585: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => er
    });
    var mr = or(68),
      xr = or(8313),
      Vr = or(7460),
      Zr = or.n(Vr),
      dr = or(7622),
      Rr = or.n(dr),
      gr = or(8414),
      Xr = or.n(gr),
      nr = or(7261),
      Sr = or(8575),
      Er = or(8306),
      Br = or(8170),
      Nr = or(8495),
      Ur = or(8428),
      zr = or(7361),
      Dr = or(7632),
      pr = or(8183),
      Kr = or(8335),
      Lr = ["type", "layout", "connectNulls", "ref"],
      lr = ["key"];

    function Qr(rr) {
      return Qr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, Qr(rr)
    }

    function Fr(rr, Wr) {
      if (null == rr) return {};
      var or, mr, xr = function(rr, Wr) {
        if (null == rr) return {};
        var or = {};
        for (var mr in rr)
          if (Object.prototype.hasOwnProperty.call(rr, mr)) {
            if (Wr.indexOf(mr) >= 0) continue;
            or[mr] = rr[mr]
          } return or
      }(rr, Wr);
      if (Object.getOwnPropertySymbols) {
        var Vr = Object.getOwnPropertySymbols(rr);
        for (mr = 0; mr < Vr.length; mr++) or = Vr[mr], Wr.indexOf(or) >= 0 || Object.prototype.propertyIsEnumerable.call(rr, or) && (xr[or] = rr[or])
      }
      return xr
    }

    function ar() {
      return ar = Object.assign ? Object.assign.bind() : function(rr) {
        for (var Wr = 1; Wr < arguments.length; Wr++) {
          var or = arguments[Wr];
          for (var mr in or) Object.prototype.hasOwnProperty.call(or, mr) && (rr[mr] = or[mr])
        }
        return rr
      }, ar.apply(this, arguments)
    }

    function Cr(rr, Wr) {
      var or = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var mr = Object.getOwnPropertySymbols(rr);
        Wr && (mr = mr.filter((function(Wr) {
          return Object.getOwnPropertyDescriptor(rr, Wr).enumerable
        }))), or.push.apply(or, mr)
      }
      return or
    }

    function Ar(rr) {
      for (var Wr = 1; Wr < arguments.length; Wr++) {
        var or = null != arguments[Wr] ? arguments[Wr] : {};
        Wr % 2 ? Cr(Object(or), !0).forEach((function(Wr) {
          Gr(rr, Wr, or[Wr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(or)) : Cr(Object(or)).forEach((function(Wr) {
          Object.defineProperty(rr, Wr, Object.getOwnPropertyDescriptor(or, Wr))
        }))
      }
      return rr
    }

    function fr(rr) {
      return function(rr) {
        if (Array.isArray(rr)) return wr(rr)
      }(rr) || function(rr) {
        if ("undefined" !== typeof Symbol && null != rr[Symbol.iterator] || null != rr["@@iterator"]) return Array.from(rr)
      }(rr) || function(rr, Wr) {
        if (!rr) return;
        if ("string" === typeof rr) return wr(rr, Wr);
        var or = Object.prototype.toString.call(rr).slice(8, -1);
        "Object" === or && rr.constructor && (or = rr.constructor.name);
        if ("Map" === or || "Set" === or) return Array.from(rr);
        if ("Arguments" === or || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(or)) return wr(rr, Wr)
      }(rr) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function wr(rr, Wr) {
      (null == Wr || Wr > rr.length) && (Wr = rr.length);
      for (var or = 0, mr = new Array(Wr); or < Wr; or++) mr[or] = rr[or];
      return mr
    }

    function Or(rr, Wr) {
      for (var or = 0; or < Wr.length; or++) {
        var mr = Wr[or];
        mr.enumerable = mr.enumerable || !1, mr.configurable = !0, "value" in mr && (mr.writable = !0), Object.defineProperty(rr, tr(mr.key), mr)
      }
    }

    function kr(rr, Wr, or) {
      return Wr = cr(Wr),
        function(rr, Wr) {
          if (Wr && ("object" === Qr(Wr) || "function" === typeof Wr)) return Wr;
          if (void 0 !== Wr) throw new TypeError("Derived constructors may only return object or undefined");
          return function(rr) {
            if (void 0 === rr) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return rr
          }(rr)
        }(rr, hr() ? Reflect.construct(Wr, or || [], cr(rr).constructor) : Wr.apply(rr, or))
    }

    function hr() {
      try {
        var rr = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (rr) {}
      return (hr = function() {
        return !!rr
      })()
    }

    function cr(rr) {
      return cr = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(rr) {
        return rr.__proto__ || Object.getPrototypeOf(rr)
      }, cr(rr)
    }

    function br(rr, Wr) {
      return br = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(rr, Wr) {
        return rr.__proto__ = Wr, rr
      }, br(rr, Wr)
    }

    function Gr(rr, Wr, or) {
      return (Wr = tr(Wr)) in rr ? Object.defineProperty(rr, Wr, {
        value: or,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Wr] = or, rr
    }

    function tr(rr) {
      var Wr = function(rr, Wr) {
        if ("object" != Qr(rr) || !rr) return rr;
        var or = rr[Symbol.toPrimitive];
        if (void 0 !== or) {
          var mr = or.call(rr, Wr || "default");
          if ("object" != Qr(mr)) return mr;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Wr ? String : Number)(rr)
      }(rr, "string");
      return "symbol" == Qr(Wr) ? Wr : Wr + ""
    }
    var er = function(rr) {
      function Wr() {
        var rr;
        ! function(rr, Wr) {
          if (!(rr instanceof Wr)) throw new TypeError("Cannot call a class as a function")
        }(this, Wr);
        for (var or = arguments.length, mr = new Array(or), xr = 0; xr < or; xr++) mr[xr] = arguments[xr];
        return Gr(rr = kr(this, Wr, [].concat(mr)), "state", {
          isAnimationFinished: !0,
          totalLength: 0
        }), Gr(rr, "generateSimpleStrokeDasharray", (function(rr, Wr) {
          return "".concat(Wr, "px ").concat(rr - Wr, "px")
        })), Gr(rr, "getStrokeDasharray", (function(or, mr, xr) {
          var Vr = xr.reduce((function(rr, Wr) {
            return rr + Wr
          }));
          if (!Vr) return rr.generateSimpleStrokeDasharray(mr, or);
          for (var Zr = Math.floor(or / Vr), dr = or % Vr, Rr = mr - or, gr = [], Xr = 0, nr = 0; Xr < xr.length; nr += xr[Xr], ++Xr)
            if (nr + xr[Xr] > dr) {
              gr = [].concat(fr(xr.slice(0, Xr)), [dr - nr]);
              break
            } var Sr = gr.length % 2 === 0 ? [0, Rr] : [Rr];
          return [].concat(fr(Wr.repeat(xr, Zr)), fr(gr), Sr).map((function(rr) {
            return "".concat(rr, "px")
          })).join(", ")
        })), Gr(rr, "id", (0, zr.B)("recharts-line-")), Gr(rr, "pathRef", (function(Wr) {
          rr.mainCurve = Wr
        })), Gr(rr, "handleAnimationEnd", (function() {
          rr.setState({
            isAnimationFinished: !0
          }), rr.props.onAnimationEnd && rr.props.onAnimationEnd()
        })), Gr(rr, "handleAnimationStart", (function() {
          rr.setState({
            isAnimationFinished: !1
          }), rr.props.onAnimationStart && rr.props.onAnimationStart()
        })), rr
      }
      return function(rr, Wr) {
        if ("function" !== typeof Wr && null !== Wr) throw new TypeError("Super expression must either be null or a function");
        rr.prototype = Object.create(Wr && Wr.prototype, {
          constructor: {
            value: rr,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(rr, "prototype", {
          writable: !1
        }), Wr && br(rr, Wr)
      }(Wr, rr), or = Wr, Vr = [{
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
          } catch (Wr) {
            return 0
          }
        }
      }, {
        key: "renderErrorBar",
        value: function(rr, Wr) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var or = this.props,
            xr = or.points,
            Vr = or.xAxis,
            Zr = or.yAxis,
            dr = or.layout,
            Rr = or.children,
            gr = (0, Dr.g)(Rr, Ur.d);
          if (!gr) return null;
          var Xr = function(rr, Wr) {
              return {
                x: rr.x,
                y: rr.y,
                value: rr.value,
                errorVal: (0, Kr.W)(rr.payload, Wr)
              }
            },
            nr = {
              clipPath: rr ? "url(#clipPath-".concat(Wr, ")") : null
            };
          return mr.createElement(Br.c, nr, gr.map((function(rr) {
            return mr.cloneElement(rr, {
              key: "bar-".concat(rr.props.dataKey),
              data: xr,
              xAxis: Vr,
              yAxis: Zr,
              layout: dr,
              dataPointFormatter: Xr
            })
          })))
        }
      }, {
        key: "renderDots",
        value: function(rr, or, xr) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var Vr = this.props,
            Zr = Vr.dot,
            dr = Vr.points,
            Rr = Vr.dataKey,
            gr = (0, Dr.c)(this.props, !1),
            Xr = (0, Dr.c)(Zr, !0),
            nr = dr.map((function(rr, or) {
              var mr = Ar(Ar(Ar({
                key: "dot-".concat(or),
                r: 3
              }, gr), Xr), {}, {
                index: or,
                cx: rr.x,
                cy: rr.y,
                value: rr.value,
                dataKey: Rr,
                payload: rr.payload,
                points: dr
              });
              return Wr.renderDotItem(Zr, mr)
            })),
            Sr = {
              clipPath: rr ? "url(#clipPath-".concat(or ? "" : "dots-").concat(xr, ")") : null
            };
          return mr.createElement(Br.c, ar({
            className: "recharts-line-dots",
            key: "dots"
          }, Sr), nr)
        }
      }, {
        key: "renderCurveStatically",
        value: function(rr, Wr, or, xr) {
          var Vr = this.props,
            Zr = Vr.type,
            dr = Vr.layout,
            Rr = Vr.connectNulls,
            gr = (Vr.ref, Fr(Vr, Lr)),
            Xr = Ar(Ar(Ar({}, (0, Dr.c)(gr, !0)), {}, {
              fill: "none",
              className: "recharts-line-curve",
              clipPath: Wr ? "url(#clipPath-".concat(or, ")") : null,
              points: rr
            }, xr), {}, {
              type: Zr,
              layout: dr,
              connectNulls: Rr
            });
          return mr.createElement(Sr.e, ar({}, Xr, {
            pathRef: this.pathRef
          }))
        }
      }, {
        key: "renderCurveWithAnimation",
        value: function(rr, Wr) {
          var or = this,
            Vr = this.props,
            Zr = Vr.points,
            dr = Vr.strokeDasharray,
            Rr = Vr.isAnimationActive,
            gr = Vr.animationBegin,
            Xr = Vr.animationDuration,
            nr = Vr.animationEasing,
            Sr = Vr.animationId,
            Er = Vr.animateNewValues,
            Br = Vr.width,
            Nr = Vr.height,
            Ur = this.state,
            Dr = Ur.prevPoints,
            pr = Ur.totalLength;
          return mr.createElement(xr.b, {
            vn: gr,
            duration: Xr,
            isActive: Rr,
            easing: nr,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "line-".concat(Sr),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(mr) {
            var xr = mr.t;
            if (Dr) {
              var Vr = Dr.length / Zr.length,
                Rr = Zr.map((function(rr, Wr) {
                  var or = Math.floor(Wr * Vr);
                  if (Dr[or]) {
                    var mr = Dr[or],
                      Zr = (0, zr.q)(mr.x, rr.x),
                      dr = (0, zr.q)(mr.y, rr.y);
                    return Ar(Ar({}, rr), {}, {
                      x: Zr(xr),
                      y: dr(xr)
                    })
                  }
                  if (Er) {
                    var Rr = (0, zr.q)(2 * Br, rr.x),
                      gr = (0, zr.q)(Nr / 2, rr.y);
                    return Ar(Ar({}, rr), {}, {
                      x: Rr(xr),
                      y: gr(xr)
                    })
                  }
                  return Ar(Ar({}, rr), {}, {
                    x: rr.x,
                    y: rr.y
                  })
                }));
              return or.renderCurveStatically(Rr, rr, Wr)
            }
            var gr, Xr = (0, zr.q)(0, pr)(xr);
            if (dr) {
              var nr = "".concat(dr).split(/[,\s]+/gim).map((function(rr) {
                return parseFloat(rr)
              }));
              gr = or.getStrokeDasharray(Xr, pr, nr)
            } else gr = or.generateSimpleStrokeDasharray(pr, Xr);
            return or.renderCurveStatically(Zr, rr, Wr, {
              strokeDasharray: gr
            })
          }))
        }
      }, {
        key: "renderCurve",
        value: function(rr, Wr) {
          var or = this.props,
            mr = or.points,
            xr = or.isAnimationActive,
            Vr = this.state,
            Zr = Vr.prevPoints,
            dr = Vr.totalLength;
          return xr && mr && mr.length && (!Zr && dr > 0 || !Xr()(Zr, mr)) ? this.renderCurveWithAnimation(rr, Wr) : this.renderCurveStatically(mr, rr, Wr)
        }
      }, {
        key: "render",
        value: function() {
          var rr, Wr = this.props,
            or = Wr.hide,
            xr = Wr.dot,
            Vr = Wr.points,
            Zr = Wr.className,
            dr = Wr.xAxis,
            gr = Wr.yAxis,
            Xr = Wr.top,
            Sr = Wr.left,
            Er = Wr.width,
            Ur = Wr.height,
            zr = Wr.isAnimationActive,
            pr = Wr.id;
          if (or || !Vr || !Vr.length) return null;
          var Kr = this.state.isAnimationFinished,
            Lr = 1 === Vr.length,
            lr = (0, nr.d)("recharts-line", Zr),
            Qr = dr && dr.allowDataOverflow,
            Fr = gr && gr.allowDataOverflow,
            ar = Qr || Fr,
            Cr = Rr()(pr) ? this.id : pr,
            Ar = null !== (rr = (0, Dr.c)(xr, !1)) && void 0 !== rr ? rr : {
              r: 3,
              strokeWidth: 2
            },
            fr = Ar.r,
            wr = void 0 === fr ? 3 : fr,
            Or = Ar.strokeWidth,
            kr = void 0 === Or ? 2 : Or,
            hr = ((0, Dr.s)(xr) ? xr : {}).clipDot,
            cr = void 0 === hr || hr,
            br = 2 * wr + kr;
          return mr.createElement(Br.c, {
            className: lr
          }, Qr || Fr ? mr.createElement("defs", null, mr.createElement("clipPath", {
            id: "clipPath-".concat(Cr)
          }, mr.createElement("rect", {
            x: Qr ? Sr : Sr - Er / 2,
            y: Fr ? Xr : Xr - Ur / 2,
            width: Qr ? Er : 2 * Er,
            height: Fr ? Ur : 2 * Ur
          })), !cr && mr.createElement("clipPath", {
            id: "clipPath-dots-".concat(Cr)
          }, mr.createElement("rect", {
            x: Sr - br / 2,
            y: Xr - br / 2,
            width: Er + br,
            height: Ur + br
          }))) : null, !Lr && this.renderCurve(ar, Cr), this.renderErrorBar(ar, Cr), (Lr || xr) && this.renderDots(ar, cr, Cr), (!zr || Kr) && Nr.e.renderCallByParent(this.props, Vr))
        }
      }], dr = [{
        key: "getDerivedStateFromProps",
        value: function(rr, Wr) {
          return rr.animationId !== Wr.prevAnimationId ? {
            prevAnimationId: rr.animationId,
            curPoints: rr.points,
            prevPoints: Wr.curPoints
          } : rr.points !== Wr.curPoints ? {
            curPoints: rr.points
          } : null
        }
      }, {
        key: "repeat",
        value: function(rr, Wr) {
          for (var or = rr.length % 2 !== 0 ? [].concat(fr(rr), [0]) : rr, mr = [], xr = 0; xr < Wr; ++xr) mr = [].concat(fr(mr), fr(or));
          return mr
        }
      }, {
        key: "renderDotItem",
        value: function(rr, Wr) {
          var or;
          if (mr.isValidElement(rr)) or = mr.cloneElement(rr, Wr);
          else if (Zr()(rr)) or = rr(Wr);
          else {
            var xr = Wr.key,
              Vr = Fr(Wr, lr),
              dr = (0, nr.d)("recharts-line-dot", "boolean" !== typeof rr ? rr.className : "");
            or = mr.createElement(Er.d, ar({
              key: xr
            }, Vr, {
              className: dr
            }))
          }
          return or
        }
      }], Vr && Or(or.prototype, Vr), dr && Or(or, dr), Object.defineProperty(or, "prototype", {
        writable: !1
      }), or;
      var or, Vr, dr
    }(mr.PureComponent);
    Gr(er, "displayName", "Line"), Gr(er, "defaultProps", {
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
      isAnimationActive: !pr.c.isSsr,
      animateNewValues: !0,
      animationBegin: 0,
      animationDuration: 1500,
      animationEasing: "ease",
      hide: !1,
      label: !1
    }), Gr(er, "getComposedData", (function(rr) {
      var Wr = rr.props,
        or = rr.xAxis,
        mr = rr.yAxis,
        xr = rr.xAxisTicks,
        Vr = rr.yAxisTicks,
        Zr = rr.dataKey,
        dr = rr.bandSize,
        gr = rr.displayedData,
        Xr = rr.offset,
        nr = Wr.layout;
      return Ar({
        points: gr.map((function(rr, Wr) {
          var gr = (0, Kr.W)(rr, Zr);
          return "horizontal" === nr ? {
            x: (0, Kr.D)({
              axis: or,
              ticks: xr,
              bandSize: dr,
              entry: rr,
              index: Wr
            }),
            y: Rr()(gr) ? null : mr.scale(gr),
            value: gr,
            payload: rr
          } : {
            x: Rr()(gr) ? null : or.scale(gr),
            y: (0, Kr.D)({
              axis: mr,
              ticks: Vr,
              bandSize: dr,
              entry: rr,
              index: Wr
            }),
            value: gr,
            payload: rr
          }
        })),
        layout: nr
      }, Xr)
    }))
  },
  8529: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => kr
    });
    var mr = or(68),
      xr = or(7460),
      Vr = or.n(xr),
      Zr = or(8536),
      dr = or.n(Zr),
      Rr = or(7261),
      gr = or(8170),
      Xr = or(8442),
      nr = or(8448),
      Sr = or(7361),
      Er = or(8457),
      Br = or(7627),
      Nr = or(7632),
      Ur = or(8549);

    function zr(rr) {
      return zr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, zr(rr)
    }

    function Dr(rr, Wr) {
      for (var or = 0; or < Wr.length; or++) {
        var mr = Wr[or];
        mr.enumerable = mr.enumerable || !1, mr.configurable = !0, "value" in mr && (mr.writable = !0), Object.defineProperty(rr, Cr(mr.key), mr)
      }
    }

    function pr(rr, Wr, or) {
      return Wr = Lr(Wr),
        function(rr, Wr) {
          if (Wr && ("object" === zr(Wr) || "function" === typeof Wr)) return Wr;
          if (void 0 !== Wr) throw new TypeError("Derived constructors may only return object or undefined");
          return function(rr) {
            if (void 0 === rr) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return rr
          }(rr)
        }(rr, Kr() ? Reflect.construct(Wr, or || [], Lr(rr).constructor) : Wr.apply(rr, or))
    }

    function Kr() {
      try {
        var rr = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (rr) {}
      return (Kr = function() {
        return !!rr
      })()
    }

    function Lr(rr) {
      return Lr = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(rr) {
        return rr.__proto__ || Object.getPrototypeOf(rr)
      }, Lr(rr)
    }

    function lr(rr, Wr) {
      return lr = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(rr, Wr) {
        return rr.__proto__ = Wr, rr
      }, lr(rr, Wr)
    }

    function Qr(rr, Wr) {
      var or = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var mr = Object.getOwnPropertySymbols(rr);
        Wr && (mr = mr.filter((function(Wr) {
          return Object.getOwnPropertyDescriptor(rr, Wr).enumerable
        }))), or.push.apply(or, mr)
      }
      return or
    }

    function Fr(rr) {
      for (var Wr = 1; Wr < arguments.length; Wr++) {
        var or = null != arguments[Wr] ? arguments[Wr] : {};
        Wr % 2 ? Qr(Object(or), !0).forEach((function(Wr) {
          ar(rr, Wr, or[Wr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(or)) : Qr(Object(or)).forEach((function(Wr) {
          Object.defineProperty(rr, Wr, Object.getOwnPropertyDescriptor(or, Wr))
        }))
      }
      return rr
    }

    function ar(rr, Wr, or) {
      return (Wr = Cr(Wr)) in rr ? Object.defineProperty(rr, Wr, {
        value: or,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Wr] = or, rr
    }

    function Cr(rr) {
      var Wr = function(rr, Wr) {
        if ("object" != zr(rr) || !rr) return rr;
        var or = rr[Symbol.toPrimitive];
        if (void 0 !== or) {
          var mr = or.call(rr, Wr || "default");
          if ("object" != zr(mr)) return mr;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Wr ? String : Number)(rr)
      }(rr, "string");
      return "symbol" == zr(Wr) ? Wr : Wr + ""
    }

    function Ar(rr, Wr) {
      return function(rr) {
        if (Array.isArray(rr)) return rr
      }(rr) || function(rr, Wr) {
        var or = null == rr ? null : "undefined" != typeof Symbol && rr[Symbol.iterator] || rr["@@iterator"];
        if (null != or) {
          var mr, xr, Vr, Zr, dr = [],
            Rr = !0,
            gr = !1;
          try {
            if (Vr = (or = or.call(rr)).next, 0 === Wr) {
              if (Object(or) !== or) return;
              Rr = !1
            } else
              for (; !(Rr = (mr = Vr.call(or)).done) && (dr.push(mr.value), dr.length !== Wr); Rr = !0);
          } catch (rr) {
            gr = !0, xr = rr
          } finally {
            try {
              if (!Rr && null != or.return && (Zr = or.return(), Object(Zr) !== Zr)) return
            } finally {
              if (gr) throw xr
            }
          }
          return dr
        }
      }(rr, Wr) || function(rr, Wr) {
        if (!rr) return;
        if ("string" === typeof rr) return fr(rr, Wr);
        var or = Object.prototype.toString.call(rr).slice(8, -1);
        "Object" === or && rr.constructor && (or = rr.constructor.name);
        if ("Map" === or || "Set" === or) return Array.from(rr);
        if ("Arguments" === or || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(or)) return fr(rr, Wr)
      }(rr, Wr) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function fr(rr, Wr) {
      (null == Wr || Wr > rr.length) && (Wr = rr.length);
      for (var or = 0, mr = new Array(Wr); or < Wr; or++) mr[or] = rr[or];
      return mr
    }

    function wr() {
      return wr = Object.assign ? Object.assign.bind() : function(rr) {
        for (var Wr = 1; Wr < arguments.length; Wr++) {
          var or = arguments[Wr];
          for (var mr in or) Object.prototype.hasOwnProperty.call(or, mr) && (rr[mr] = or[mr])
        }
        return rr
      }, wr.apply(this, arguments)
    }

    function Or(rr) {
      var Wr = rr.x,
        or = rr.y,
        xr = rr.segment,
        Zr = rr.xAxisId,
        zr = rr.yAxisId,
        Dr = rr.shape,
        pr = rr.className,
        Kr = rr.alwaysShow,
        Lr = (0, Ur.l)(),
        lr = (0, Ur.q)(Zr),
        Qr = (0, Ur.s)(zr),
        ar = (0, Ur.p)();
      if (!Lr || !ar) return null;
      (0, Br.e)(void 0 === Kr, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.');
      var Cr = function(rr, Wr, or, mr, xr, Vr, Zr, Rr, gr) {
        var Xr = xr.x,
          Sr = xr.y,
          Er = xr.width,
          Br = xr.height;
        if (or) {
          var Nr = gr.y,
            Ur = rr.y.apply(Nr, {
              position: Vr
            });
          if ((0, nr.d)(gr, "discard") && !rr.y.isInRange(Ur)) return null;
          var zr = [{
            x: Xr + Er,
            y: Ur
          }, {
            x: Xr,
            y: Ur
          }];
          return "left" === Rr ? zr.reverse() : zr
        }
        if (Wr) {
          var Dr = gr.x,
            pr = rr.x.apply(Dr, {
              position: Vr
            });
          if ((0, nr.d)(gr, "discard") && !rr.x.isInRange(pr)) return null;
          var Kr = [{
            x: pr,
            y: Sr + Br
          }, {
            x: pr,
            y: Sr
          }];
          return "top" === Zr ? Kr.reverse() : Kr
        }
        if (mr) {
          var Lr = gr.segment.map((function(Wr) {
            return rr.apply(Wr, {
              position: Vr
            })
          }));
          return (0, nr.d)(gr, "discard") && dr()(Lr, (function(Wr) {
            return !rr.isInRange(Wr)
          })) ? null : Lr
        }
        return null
      }((0, Er.c)({
        x: lr.scale,
        y: Qr.scale
      }), (0, Sr.u)(Wr), (0, Sr.u)(or), xr && 2 === xr.length, ar, rr.position, lr.orientation, Qr.orientation, rr);
      if (!Cr) return null;
      var fr = Ar(Cr, 2),
        Or = fr[0],
        kr = Or.x,
        hr = Or.y,
        cr = fr[1],
        br = cr.x,
        Gr = cr.y,
        tr = Fr(Fr({
          clipPath: (0, nr.d)(rr, "hidden") ? "url(#".concat(Lr, ")") : void 0
        }, (0, Nr.c)(rr, !0)), {}, {
          x1: kr,
          y1: hr,
          x2: br,
          y2: Gr
        });
      return mr.createElement(gr.c, {
        className: (0, Rr.d)("recharts-reference-line", pr)
      }, function(rr, Wr) {
        return mr.isValidElement(rr) ? mr.cloneElement(rr, Wr) : Vr()(rr) ? rr(Wr) : mr.createElement("line", wr({}, Wr, {
          className: "recharts-reference-line-line"
        }))
      }(Dr, tr), Xr.b.renderCallByParent(rr, (0, Er.i)({
        x1: kr,
        y1: hr,
        x2: br,
        y2: Gr
      })))
    }
    var kr = function(rr) {
      function Wr() {
        return function(rr, Wr) {
          if (!(rr instanceof Wr)) throw new TypeError("Cannot call a class as a function")
        }(this, Wr), pr(this, Wr, arguments)
      }
      return function(rr, Wr) {
        if ("function" !== typeof Wr && null !== Wr) throw new TypeError("Super expression must either be null or a function");
        rr.prototype = Object.create(Wr && Wr.prototype, {
          constructor: {
            value: rr,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(rr, "prototype", {
          writable: !1
        }), Wr && lr(rr, Wr)
      }(Wr, rr), or = Wr, (xr = [{
        key: "render",
        value: function() {
          return mr.createElement(Or, this.props)
        }
      }]) && Dr(or.prototype, xr), Vr && Dr(or, Vr), Object.defineProperty(or, "prototype", {
        writable: !1
      }), or;
      var or, xr, Vr
    }(mr.Component);
    ar(kr, "displayName", "ReferenceLine"), ar(kr, "defaultProps", {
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
  8594: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Dr
    });
    var mr = or(68),
      xr = or(7261),
      Vr = or(8549),
      Zr = or(8599),
      dr = or(8335);

    function Rr(rr) {
      return Rr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, Rr(rr)
    }

    function gr(rr, Wr) {
      for (var or = 0; or < Wr.length; or++) {
        var mr = Wr[or];
        mr.enumerable = mr.enumerable || !1, mr.configurable = !0, "value" in mr && (mr.writable = !0), Object.defineProperty(rr, Nr(mr.key), mr)
      }
    }

    function Xr(rr, Wr, or) {
      return Wr = Sr(Wr),
        function(rr, Wr) {
          if (Wr && ("object" === Rr(Wr) || "function" === typeof Wr)) return Wr;
          if (void 0 !== Wr) throw new TypeError("Derived constructors may only return object or undefined");
          return function(rr) {
            if (void 0 === rr) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return rr
          }(rr)
        }(rr, nr() ? Reflect.construct(Wr, or || [], Sr(rr).constructor) : Wr.apply(rr, or))
    }

    function nr() {
      try {
        var rr = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (rr) {}
      return (nr = function() {
        return !!rr
      })()
    }

    function Sr(rr) {
      return Sr = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(rr) {
        return rr.__proto__ || Object.getPrototypeOf(rr)
      }, Sr(rr)
    }

    function Er(rr, Wr) {
      return Er = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(rr, Wr) {
        return rr.__proto__ = Wr, rr
      }, Er(rr, Wr)
    }

    function Br(rr, Wr, or) {
      return (Wr = Nr(Wr)) in rr ? Object.defineProperty(rr, Wr, {
        value: or,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Wr] = or, rr
    }

    function Nr(rr) {
      var Wr = function(rr, Wr) {
        if ("object" != Rr(rr) || !rr) return rr;
        var or = rr[Symbol.toPrimitive];
        if (void 0 !== or) {
          var mr = or.call(rr, Wr || "default");
          if ("object" != Rr(mr)) return mr;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Wr ? String : Number)(rr)
      }(rr, "string");
      return "symbol" == Rr(Wr) ? Wr : Wr + ""
    }

    function Ur() {
      return Ur = Object.assign ? Object.assign.bind() : function(rr) {
        for (var Wr = 1; Wr < arguments.length; Wr++) {
          var or = arguments[Wr];
          for (var mr in or) Object.prototype.hasOwnProperty.call(or, mr) && (rr[mr] = or[mr])
        }
        return rr
      }, Ur.apply(this, arguments)
    }

    function zr(rr) {
      var Wr = rr.xAxisId,
        or = (0, Vr.j)(),
        Rr = (0, Vr.i)(),
        gr = (0, Vr.q)(Wr);
      return null == gr ? null : mr.createElement(Zr.e, Ur({}, gr, {
        className: (0, xr.d)("recharts-".concat(gr.axisType, " ").concat(gr.axisType), gr.className),
        viewBox: {
          x: 0,
          y: 0,
          width: or,
          height: Rr
        },
        ticksGenerator: function(rr) {
          return (0, dr.R)(rr, !0)
        }
      }))
    }
    var Dr = function(rr) {
      function Wr() {
        return function(rr, Wr) {
          if (!(rr instanceof Wr)) throw new TypeError("Cannot call a class as a function")
        }(this, Wr), Xr(this, Wr, arguments)
      }
      return function(rr, Wr) {
        if ("function" !== typeof Wr && null !== Wr) throw new TypeError("Super expression must either be null or a function");
        rr.prototype = Object.create(Wr && Wr.prototype, {
          constructor: {
            value: rr,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(rr, "prototype", {
          writable: !1
        }), Wr && Er(rr, Wr)
      }(Wr, rr), or = Wr, (xr = [{
        key: "render",
        value: function() {
          return mr.createElement(zr, this.props)
        }
      }]) && gr(or.prototype, xr), Vr && gr(or, Vr), Object.defineProperty(or, "prototype", {
        writable: !1
      }), or;
      var or, xr, Vr
    }(mr.Component);
    Br(Dr, "displayName", "XAxis"), Br(Dr, "defaultProps", {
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
  8605: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Dr
    });
    var mr = or(68),
      xr = or(7261),
      Vr = or(8549),
      Zr = or(8599),
      dr = or(8335);

    function Rr(rr) {
      return Rr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, Rr(rr)
    }

    function gr(rr, Wr) {
      for (var or = 0; or < Wr.length; or++) {
        var mr = Wr[or];
        mr.enumerable = mr.enumerable || !1, mr.configurable = !0, "value" in mr && (mr.writable = !0), Object.defineProperty(rr, Nr(mr.key), mr)
      }
    }

    function Xr(rr, Wr, or) {
      return Wr = Sr(Wr),
        function(rr, Wr) {
          if (Wr && ("object" === Rr(Wr) || "function" === typeof Wr)) return Wr;
          if (void 0 !== Wr) throw new TypeError("Derived constructors may only return object or undefined");
          return function(rr) {
            if (void 0 === rr) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return rr
          }(rr)
        }(rr, nr() ? Reflect.construct(Wr, or || [], Sr(rr).constructor) : Wr.apply(rr, or))
    }

    function nr() {
      try {
        var rr = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (rr) {}
      return (nr = function() {
        return !!rr
      })()
    }

    function Sr(rr) {
      return Sr = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(rr) {
        return rr.__proto__ || Object.getPrototypeOf(rr)
      }, Sr(rr)
    }

    function Er(rr, Wr) {
      return Er = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(rr, Wr) {
        return rr.__proto__ = Wr, rr
      }, Er(rr, Wr)
    }

    function Br(rr, Wr, or) {
      return (Wr = Nr(Wr)) in rr ? Object.defineProperty(rr, Wr, {
        value: or,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Wr] = or, rr
    }

    function Nr(rr) {
      var Wr = function(rr, Wr) {
        if ("object" != Rr(rr) || !rr) return rr;
        var or = rr[Symbol.toPrimitive];
        if (void 0 !== or) {
          var mr = or.call(rr, Wr || "default");
          if ("object" != Rr(mr)) return mr;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Wr ? String : Number)(rr)
      }(rr, "string");
      return "symbol" == Rr(Wr) ? Wr : Wr + ""
    }

    function Ur() {
      return Ur = Object.assign ? Object.assign.bind() : function(rr) {
        for (var Wr = 1; Wr < arguments.length; Wr++) {
          var or = arguments[Wr];
          for (var mr in or) Object.prototype.hasOwnProperty.call(or, mr) && (rr[mr] = or[mr])
        }
        return rr
      }, Ur.apply(this, arguments)
    }
    var zr = function(rr) {
        var Wr = rr.yAxisId,
          or = (0, Vr.j)(),
          Rr = (0, Vr.i)(),
          gr = (0, Vr.s)(Wr);
        return null == gr ? null : mr.createElement(Zr.e, Ur({}, gr, {
          className: (0, xr.d)("recharts-".concat(gr.axisType, " ").concat(gr.axisType), gr.className),
          viewBox: {
            x: 0,
            y: 0,
            width: or,
            height: Rr
          },
          ticksGenerator: function(rr) {
            return (0, dr.R)(rr, !0)
          }
        }))
      },
      Dr = function(rr) {
        function Wr() {
          return function(rr, Wr) {
            if (!(rr instanceof Wr)) throw new TypeError("Cannot call a class as a function")
          }(this, Wr), Xr(this, Wr, arguments)
        }
        return function(rr, Wr) {
          if ("function" !== typeof Wr && null !== Wr) throw new TypeError("Super expression must either be null or a function");
          rr.prototype = Object.create(Wr && Wr.prototype, {
            constructor: {
              value: rr,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(rr, "prototype", {
            writable: !1
          }), Wr && Er(rr, Wr)
        }(Wr, rr), or = Wr, (xr = [{
          key: "render",
          value: function() {
            return mr.createElement(zr, this.props)
          }
        }]) && gr(or.prototype, xr), Vr && gr(or, Vr), Object.defineProperty(or, "prototype", {
          writable: !1
        }), or;
        var or, xr, Vr
      }(mr.Component);
    Br(Dr, "displayName", "YAxis"), Br(Dr, "defaultProps", {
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
  8601: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Nr
    });
    var mr = or(7460),
      xr = or.n(mr),
      Vr = or(7361),
      Zr = or(8328),
      dr = or(8183),
      Rr = or(8457);

    function gr(rr, Wr, or) {
      if (Wr < 1) return [];
      if (1 === Wr && void 0 === or) return rr;
      for (var mr = [], xr = 0; xr < rr.length; xr += Wr) {
        if (void 0 !== or && !0 !== or(rr[xr])) return;
        mr.push(rr[xr])
      }
      return mr
    }

    function Xr(rr, Wr, or, mr, xr) {
      if (rr * Wr < rr * mr || rr * Wr > rr * xr) return !1;
      var Vr = or();
      return rr * (Wr - rr * Vr / 2 - mr) >= 0 && rr * (Wr + rr * Vr / 2 - xr) <= 0
    }

    function nr(rr) {
      return nr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, nr(rr)
    }

    function Sr(rr, Wr) {
      var or = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var mr = Object.getOwnPropertySymbols(rr);
        Wr && (mr = mr.filter((function(Wr) {
          return Object.getOwnPropertyDescriptor(rr, Wr).enumerable
        }))), or.push.apply(or, mr)
      }
      return or
    }

    function Er(rr) {
      for (var Wr = 1; Wr < arguments.length; Wr++) {
        var or = null != arguments[Wr] ? arguments[Wr] : {};
        Wr % 2 ? Sr(Object(or), !0).forEach((function(Wr) {
          Br(rr, Wr, or[Wr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(or)) : Sr(Object(or)).forEach((function(Wr) {
          Object.defineProperty(rr, Wr, Object.getOwnPropertyDescriptor(or, Wr))
        }))
      }
      return rr
    }

    function Br(rr, Wr, or) {
      return (Wr = function(rr) {
        var Wr = function(rr, Wr) {
          if ("object" != nr(rr) || !rr) return rr;
          var or = rr[Symbol.toPrimitive];
          if (void 0 !== or) {
            var mr = or.call(rr, Wr || "default");
            if ("object" != nr(mr)) return mr;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Wr ? String : Number)(rr)
        }(rr, "string");
        return "symbol" == nr(Wr) ? Wr : Wr + ""
      }(Wr)) in rr ? Object.defineProperty(rr, Wr, {
        value: or,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Wr] = or, rr
    }

    function Nr(rr, Wr, or) {
      var mr = rr.yn,
        nr = rr.ticks,
        Sr = rr.viewBox,
        Br = rr.minTickGap,
        Nr = rr.orientation,
        Ur = rr.interval,
        zr = rr.tickFormatter,
        Dr = rr.unit,
        pr = rr.angle;
      if (!nr || !nr.length || !mr) return [];
      if ((0, Vr.w)(Ur) || dr.c.isSsr) return function(rr, Wr) {
        return gr(rr, Wr + 1)
      }(nr, "number" === typeof Ur && (0, Vr.w)(Ur) ? Ur : 0);
      var Kr = [],
        Lr = "top" === Nr || "bottom" === Nr ? "width" : "height",
        lr = Dr && "width" === Lr ? (0, Zr.h)(Dr, {
          fontSize: Wr,
          letterSpacing: or
        }) : {
          width: 0,
          height: 0
        },
        Qr = function(rr, mr) {
          var Vr = xr()(zr) ? zr(rr.value, mr) : rr.value;
          return "width" === Lr ? function(rr, Wr, or) {
            var mr = {
              width: rr.width + Wr.width,
              height: rr.height + Wr.height
            };
            return (0, Rr.g)(mr, or)
          }((0, Zr.h)(Vr, {
            fontSize: Wr,
            letterSpacing: or
          }), lr, pr) : (0, Zr.h)(Vr, {
            fontSize: Wr,
            letterSpacing: or
          })[Lr]
        },
        Fr = nr.length >= 2 ? (0, Vr.y)(nr[1].coordinate - nr[0].coordinate) : 1,
        ar = function(rr, Wr, or) {
          var mr = "width" === or,
            xr = rr.x,
            Vr = rr.y,
            Zr = rr.width,
            dr = rr.height;
          return 1 === Wr ? {
            start: mr ? xr : Vr,
            end: mr ? xr + Zr : Vr + dr
          } : {
            start: mr ? xr + Zr : Vr + dr,
            end: mr ? xr : Vr
          }
        }(Sr, Fr, Lr);
      return "equidistantPreserveStart" === Ur ? function(rr, Wr, or, mr, xr) {
        for (var Vr, Zr = (mr || []).slice(), dr = Wr.start, Rr = Wr.end, nr = 0, Sr = 1, Er = dr, Br = function() {
            var Wr = null === mr || void 0 === mr ? void 0 : mr[nr];
            if (void 0 === Wr) return {
              v: gr(mr, Sr)
            };
            var Vr, Zr = nr,
              Br = function() {
                return void 0 === Vr && (Vr = or(Wr, Zr)), Vr
              },
              Nr = Wr.coordinate,
              Ur = 0 === nr || Xr(rr, Nr, Br, Er, Rr);
            Ur || (nr = 0, Er = dr, Sr += 1), Ur && (Er = Nr + rr * (Br() / 2 + xr), nr += Sr)
          }; Sr <= Zr.length;)
          if (Vr = Br()) return Vr.v;
        return []
      }(Fr, ar, Qr, nr, Br) : (Kr = "preserveStart" === Ur || "preserveStartEnd" === Ur ? function(rr, Wr, or, mr, xr, Vr) {
        var Zr = (mr || []).slice(),
          dr = Zr.length,
          Rr = Wr.start,
          gr = Wr.end;
        if (Vr) {
          var nr = mr[dr - 1],
            Sr = or(nr, dr - 1),
            Br = rr * (nr.coordinate + rr * Sr / 2 - gr);
          Zr[dr - 1] = nr = Er(Er({}, nr), {}, {
            tickCoord: Br > 0 ? nr.coordinate - Br * rr : nr.coordinate
          }), Xr(rr, nr.tickCoord, (function() {
            return Sr
          }), Rr, gr) && (gr = nr.tickCoord - rr * (Sr / 2 + xr), Zr[dr - 1] = Er(Er({}, nr), {}, {
            isShow: !0
          }))
        }
        for (var Nr = Vr ? dr - 1 : dr, Ur = function(Wr) {
            var mr, Vr = Zr[Wr],
              dr = function() {
                return void 0 === mr && (mr = or(Vr, Wr)), mr
              };
            if (0 === Wr) {
              var nr = rr * (Vr.coordinate - rr * dr() / 2 - Rr);
              Zr[Wr] = Vr = Er(Er({}, Vr), {}, {
                tickCoord: nr < 0 ? Vr.coordinate - nr * rr : Vr.coordinate
              })
            } else Zr[Wr] = Vr = Er(Er({}, Vr), {}, {
              tickCoord: Vr.coordinate
            });
            Xr(rr, Vr.tickCoord, dr, Rr, gr) && (Rr = Vr.tickCoord + rr * (dr() / 2 + xr), Zr[Wr] = Er(Er({}, Vr), {}, {
              isShow: !0
            }))
          }, zr = 0; zr < Nr; zr++) Ur(zr);
        return Zr
      }(Fr, ar, Qr, nr, Br, "preserveStartEnd" === Ur) : function(rr, Wr, or, mr, xr) {
        for (var Vr = (mr || []).slice(), Zr = Vr.length, dr = Wr.start, Rr = Wr.end, gr = function(Wr) {
            var mr, gr = Vr[Wr],
              nr = function() {
                return void 0 === mr && (mr = or(gr, Wr)), mr
              };
            if (Wr === Zr - 1) {
              var Sr = rr * (gr.coordinate + rr * nr() / 2 - Rr);
              Vr[Wr] = gr = Er(Er({}, gr), {}, {
                tickCoord: Sr > 0 ? gr.coordinate - Sr * rr : gr.coordinate
              })
            } else Vr[Wr] = gr = Er(Er({}, gr), {}, {
              tickCoord: gr.coordinate
            });
            Xr(rr, gr.tickCoord, nr, dr, Rr) && (Rr = gr.tickCoord - rr * (nr() / 2 + xr), Vr[Wr] = Er(Er({}, gr), {}, {
              isShow: !0
            }))
          }, nr = Zr - 1; nr >= 0; nr--) gr(nr);
        return Vr
      }(Fr, ar, Qr, nr, Br), Kr.filter((function(rr) {
        return rr.isShow
      })))
    }
  },
  8616: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Rr
    });
    var mr = or(7669),
      xr = or(8483),
      Vr = or(8594),
      Zr = or(8605),
      dr = or(8457),
      Rr = (0, mr.b)({
        chartName: "BarChart",
        GraphicalChild: xr.d,
        defaultTooltipEventType: "axis",
        validateTooltipEventTypes: ["axis", "item"],
        axisComponents: [{
          axisType: "xAxis",
          AxisComp: Vr.e
        }, {
          axisType: "yAxis",
          AxisComp: Zr.b
        }],
        formatAxisMap: dr.f
      })
  },
  7663: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => xW
    });
    var mr = or(7669),
      xr = or(8582),
      Vr = or(8483),
      Zr = or(8585),
      dr = or(68),
      Rr = or(8313),
      gr = or(7622),
      Xr = or.n(gr),
      nr = or(8414),
      Sr = or.n(nr),
      Er = or(7460),
      Br = or.n(Er),
      Nr = or(7261),
      Ur = or(8170),
      zr = or(8495),
      Dr = or(7632),
      pr = or(8183);

    function Kr(rr) {
      return Kr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, Kr(rr)
    }

    function Lr(rr, Wr) {
      for (var or = 0; or < Wr.length; or++) {
        var mr = Wr[or];
        mr.enumerable = mr.enumerable || !1, mr.configurable = !0, "value" in mr && (mr.writable = !0), Object.defineProperty(rr, Ar(mr.key), mr)
      }
    }

    function lr(rr, Wr, or) {
      return Wr = Fr(Wr),
        function(rr, Wr) {
          if (Wr && ("object" === Kr(Wr) || "function" === typeof Wr)) return Wr;
          if (void 0 !== Wr) throw new TypeError("Derived constructors may only return object or undefined");
          return function(rr) {
            if (void 0 === rr) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return rr
          }(rr)
        }(rr, Qr() ? Reflect.construct(Wr, or || [], Fr(rr).constructor) : Wr.apply(rr, or))
    }

    function Qr() {
      try {
        var rr = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (rr) {}
      return (Qr = function() {
        return !!rr
      })()
    }

    function Fr(rr) {
      return Fr = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(rr) {
        return rr.__proto__ || Object.getPrototypeOf(rr)
      }, Fr(rr)
    }

    function ar(rr, Wr) {
      return ar = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(rr, Wr) {
        return rr.__proto__ = Wr, rr
      }, ar(rr, Wr)
    }

    function Cr(rr, Wr, or) {
      return (Wr = Ar(Wr)) in rr ? Object.defineProperty(rr, Wr, {
        value: or,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Wr] = or, rr
    }

    function Ar(rr) {
      var Wr = function(rr, Wr) {
        if ("object" != Kr(rr) || !rr) return rr;
        var or = rr[Symbol.toPrimitive];
        if (void 0 !== or) {
          var mr = or.call(rr, Wr || "default");
          if ("object" != Kr(mr)) return mr;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Wr ? String : Number)(rr)
      }(rr, "string");
      return "symbol" == Kr(Wr) ? Wr : Wr + ""
    }
    var fr = function(rr) {
      function Wr() {
        return function(rr, Wr) {
          if (!(rr instanceof Wr)) throw new TypeError("Cannot call a class as a function")
        }(this, Wr), lr(this, Wr, arguments)
      }
      return function(rr, Wr) {
        if ("function" !== typeof Wr && null !== Wr) throw new TypeError("Super expression must either be null or a function");
        rr.prototype = Object.create(Wr && Wr.prototype, {
          constructor: {
            value: rr,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(rr, "prototype", {
          writable: !1
        }), Wr && ar(rr, Wr)
      }(Wr, rr), or = Wr, (mr = [{
        key: "render",
        value: function() {
          return null
        }
      }]) && Lr(or.prototype, mr), xr && Lr(or, xr), Object.defineProperty(or, "prototype", {
        writable: !1
      }), or;
      var or, mr, xr
    }(dr.Component);
    Cr(fr, "displayName", "ZAxis"), Cr(fr, "defaultProps", {
      zAxisId: 0,
      range: [64, 64],
      scale: "auto",
      type: "number"
    });
    var wr = or(8575),
      Or = or(8428),
      kr = or(8490),
      hr = or(7361),
      cr = or(8335),
      br = or(7655),
      Gr = or(8240),
      tr = or(8504),
      er = ["option", "isActive"];

    function Ir() {
      return Ir = Object.assign ? Object.assign.bind() : function(rr) {
        for (var Wr = 1; Wr < arguments.length; Wr++) {
          var or = arguments[Wr];
          for (var mr in or) Object.prototype.hasOwnProperty.call(or, mr) && (rr[mr] = or[mr])
        }
        return rr
      }, Ir.apply(this, arguments)
    }

    function vr(rr, Wr) {
      if (null == rr) return {};
      var or, mr, xr = function(rr, Wr) {
        if (null == rr) return {};
        var or = {};
        for (var mr in rr)
          if (Object.prototype.hasOwnProperty.call(rr, mr)) {
            if (Wr.indexOf(mr) >= 0) continue;
            or[mr] = rr[mr]
          } return or
      }(rr, Wr);
      if (Object.getOwnPropertySymbols) {
        var Vr = Object.getOwnPropertySymbols(rr);
        for (mr = 0; mr < Vr.length; mr++) or = Vr[mr], Wr.indexOf(or) >= 0 || Object.prototype.propertyIsEnumerable.call(rr, or) && (xr[or] = rr[or])
      }
      return xr
    }

    function Mr(rr) {
      var Wr = rr.option,
        or = rr.isActive,
        mr = vr(rr, er);
      return "string" === typeof Wr ? dr.createElement(tr.b, Ir({
        option: dr.createElement(Gr.b, Ir({
          type: Wr
        }, mr)),
        isActive: or,
        shapeType: "symbols"
      }, mr)) : dr.createElement(tr.b, Ir({
        option: Wr,
        isActive: or,
        shapeType: "symbols"
      }, mr))
    }

    function Jr(rr) {
      return Jr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, Jr(rr)
    }

    function qr() {
      return qr = Object.assign ? Object.assign.bind() : function(rr) {
        for (var Wr = 1; Wr < arguments.length; Wr++) {
          var or = arguments[Wr];
          for (var mr in or) Object.prototype.hasOwnProperty.call(or, mr) && (rr[mr] = or[mr])
        }
        return rr
      }, qr.apply(this, arguments)
    }

    function Hr(rr, Wr) {
      var or = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var mr = Object.getOwnPropertySymbols(rr);
        Wr && (mr = mr.filter((function(Wr) {
          return Object.getOwnPropertyDescriptor(rr, Wr).enumerable
        }))), or.push.apply(or, mr)
      }
      return or
    }

    function ur(rr) {
      for (var Wr = 1; Wr < arguments.length; Wr++) {
        var or = null != arguments[Wr] ? arguments[Wr] : {};
        Wr % 2 ? Hr(Object(or), !0).forEach((function(Wr) {
          Pr(rr, Wr, or[Wr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(or)) : Hr(Object(or)).forEach((function(Wr) {
          Object.defineProperty(rr, Wr, Object.getOwnPropertyDescriptor(or, Wr))
        }))
      }
      return rr
    }

    function Tr(rr, Wr) {
      for (var or = 0; or < Wr.length; or++) {
        var mr = Wr[or];
        mr.enumerable = mr.enumerable || !1, mr.configurable = !0, "value" in mr && (mr.writable = !0), Object.defineProperty(rr, jr(mr.key), mr)
      }
    }

    function Yr(rr, Wr, or) {
      return Wr = yr(Wr),
        function(rr, Wr) {
          if (Wr && ("object" === Jr(Wr) || "function" === typeof Wr)) return Wr;
          if (void 0 !== Wr) throw new TypeError("Derived constructors may only return object or undefined");
          return function(rr) {
            if (void 0 === rr) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return rr
          }(rr)
        }(rr, sr() ? Reflect.construct(Wr, or || [], yr(rr).constructor) : Wr.apply(rr, or))
    }

    function sr() {
      try {
        var rr = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (rr) {}
      return (sr = function() {
        return !!rr
      })()
    }

    function yr(rr) {
      return yr = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(rr) {
        return rr.__proto__ || Object.getPrototypeOf(rr)
      }, yr(rr)
    }

    function ir(rr, Wr) {
      return ir = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(rr, Wr) {
        return rr.__proto__ = Wr, rr
      }, ir(rr, Wr)
    }

    function Pr(rr, Wr, or) {
      return (Wr = jr(Wr)) in rr ? Object.defineProperty(rr, Wr, {
        value: or,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Wr] = or, rr
    }

    function jr(rr) {
      var Wr = function(rr, Wr) {
        if ("object" != Jr(rr) || !rr) return rr;
        var or = rr[Symbol.toPrimitive];
        if (void 0 !== or) {
          var mr = or.call(rr, Wr || "default");
          if ("object" != Jr(mr)) return mr;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Wr ? String : Number)(rr)
      }(rr, "string");
      return "symbol" == Jr(Wr) ? Wr : Wr + ""
    }
    var rW = function(rr) {
      function Wr() {
        var rr;
        ! function(rr, Wr) {
          if (!(rr instanceof Wr)) throw new TypeError("Cannot call a class as a function")
        }(this, Wr);
        for (var or = arguments.length, mr = new Array(or), xr = 0; xr < or; xr++) mr[xr] = arguments[xr];
        return Pr(rr = Yr(this, Wr, [].concat(mr)), "state", {
          isAnimationFinished: !1
        }), Pr(rr, "handleAnimationEnd", (function() {
          rr.setState({
            isAnimationFinished: !0
          })
        })), Pr(rr, "handleAnimationStart", (function() {
          rr.setState({
            isAnimationFinished: !1
          })
        })), Pr(rr, "id", (0, hr.B)("recharts-scatter-")), rr
      }
      return function(rr, Wr) {
        if ("function" !== typeof Wr && null !== Wr) throw new TypeError("Super expression must either be null or a function");
        rr.prototype = Object.create(Wr && Wr.prototype, {
          constructor: {
            value: rr,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(rr, "prototype", {
          writable: !1
        }), Wr && ir(rr, Wr)
      }(Wr, rr), or = Wr, mr = [{
        key: "renderSymbolsStatically",
        value: function(rr) {
          var Wr = this,
            or = this.props,
            mr = or.shape,
            xr = or.activeShape,
            Vr = or.activeIndex,
            Zr = (0, Dr.c)(this.props, !1);
          return rr.map((function(rr, or) {
            var Rr = Vr === or,
              gr = Rr ? xr : mr,
              Xr = ur(ur({}, Zr), rr);
            return dr.createElement(Ur.c, qr({
              className: "recharts-scatter-symbol",
              key: "symbol-".concat(null === rr || void 0 === rr ? void 0 : rr.cx, "-").concat(null === rr || void 0 === rr ? void 0 : rr.cy, "-").concat(null === rr || void 0 === rr ? void 0 : rr.size, "-").concat(or)
            }, (0, br.p)(Wr.props, rr, or), {
              role: "img"
            }), dr.createElement(Mr, qr({
              option: gr,
              isActive: Rr,
              key: "symbol-".concat(or)
            }, Xr)))
          }))
        }
      }, {
        key: "renderSymbolsWithAnimation",
        value: function() {
          var rr = this,
            Wr = this.props,
            or = Wr.points,
            mr = Wr.isAnimationActive,
            xr = Wr.animationBegin,
            Vr = Wr.animationDuration,
            Zr = Wr.animationEasing,
            gr = Wr.animationId,
            Xr = this.state.prevPoints;
          return dr.createElement(Rr.b, {
            vn: xr,
            duration: Vr,
            isActive: mr,
            easing: Zr,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "pie-".concat(gr),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(Wr) {
            var mr = Wr.t,
              xr = or.map((function(rr, Wr) {
                var or = Xr && Xr[Wr];
                if (or) {
                  var xr = (0, hr.q)(or.cx, rr.cx),
                    Vr = (0, hr.q)(or.cy, rr.cy),
                    Zr = (0, hr.q)(or.size, rr.size);
                  return ur(ur({}, rr), {}, {
                    cx: xr(mr),
                    cy: Vr(mr),
                    size: Zr(mr)
                  })
                }
                var dr = (0, hr.q)(0, rr.size);
                return ur(ur({}, rr), {}, {
                  size: dr(mr)
                })
              }));
            return dr.createElement(Ur.c, null, rr.renderSymbolsStatically(xr))
          }))
        }
      }, {
        key: "renderSymbols",
        value: function() {
          var rr = this.props,
            Wr = rr.points,
            or = rr.isAnimationActive,
            mr = this.state.prevPoints;
          return !(or && Wr && Wr.length) || mr && Sr()(mr, Wr) ? this.renderSymbolsStatically(Wr) : this.renderSymbolsWithAnimation()
        }
      }, {
        key: "renderErrorBar",
        value: function() {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var rr = this.props,
            Wr = rr.points,
            or = rr.xAxis,
            mr = rr.yAxis,
            xr = rr.children,
            Vr = (0, Dr.g)(xr, Or.d);
          return Vr ? Vr.map((function(rr, xr) {
            var Vr = rr.props,
              Zr = Vr.direction,
              Rr = Vr.dataKey;
            return dr.cloneElement(rr, {
              key: "".concat(Zr, "-").concat(Rr, "-").concat(Wr[xr]),
              data: Wr,
              xAxis: or,
              yAxis: mr,
              layout: "x" === Zr ? "vertical" : "horizontal",
              dataPointFormatter: function(rr, Wr) {
                return {
                  x: rr.cx,
                  y: rr.cy,
                  value: "x" === Zr ? +rr.node.x : +rr.node.y,
                  errorVal: (0, cr.W)(rr, Wr)
                }
              }
            })
          })) : null
        }
      }, {
        key: "renderLine",
        value: function() {
          var rr, Wr, or = this.props,
            mr = or.points,
            xr = or.line,
            Vr = or.lineType,
            Zr = or.lineJointType,
            Rr = (0, Dr.c)(this.props, !1),
            gr = (0, Dr.c)(xr, !1);
          if ("joint" === Vr) rr = mr.map((function(rr) {
            return {
              x: rr.cx,
              y: rr.cy
            }
          }));
          else if ("fitting" === Vr) {
            var Xr = (0, hr.j)(mr),
              nr = Xr.xmin,
              Sr = Xr.xmax,
              Er = Xr.a,
              Nr = Xr.b,
              zr = function(rr) {
                return Er * rr + Nr
              };
            rr = [{
              x: nr,
              y: zr(nr)
            }, {
              x: Sr,
              y: zr(Sr)
            }]
          }
          var pr = ur(ur(ur({}, Rr), {}, {
            fill: "none",
            stroke: Rr && Rr.fill
          }, gr), {}, {
            points: rr
          });
          return Wr = dr.isValidElement(xr) ? dr.cloneElement(xr, pr) : Br()(xr) ? xr(pr) : dr.createElement(wr.e, qr({}, pr, {
            type: Zr
          })), dr.createElement(Ur.c, {
            className: "recharts-scatter-line",
            key: "recharts-scatter-line"
          }, Wr)
        }
      }, {
        key: "render",
        value: function() {
          var rr = this.props,
            Wr = rr.hide,
            or = rr.points,
            mr = rr.line,
            xr = rr.className,
            Vr = rr.xAxis,
            Zr = rr.yAxis,
            Rr = rr.left,
            gr = rr.top,
            nr = rr.width,
            Sr = rr.height,
            Er = rr.id,
            Br = rr.isAnimationActive;
          if (Wr || !or || !or.length) return null;
          var Dr = this.state.isAnimationFinished,
            pr = (0, Nr.d)("recharts-scatter", xr),
            Kr = Vr && Vr.allowDataOverflow,
            Lr = Zr && Zr.allowDataOverflow,
            lr = Kr || Lr,
            Qr = Xr()(Er) ? this.id : Er;
          return dr.createElement(Ur.c, {
            className: pr,
            clipPath: lr ? "url(#clipPath-".concat(Qr, ")") : null
          }, Kr || Lr ? dr.createElement("defs", null, dr.createElement("clipPath", {
            id: "clipPath-".concat(Qr)
          }, dr.createElement("rect", {
            x: Kr ? Rr : Rr - nr / 2,
            y: Lr ? gr : gr - Sr / 2,
            width: Kr ? nr : 2 * nr,
            height: Lr ? Sr : 2 * Sr
          }))) : null, mr && this.renderLine(), this.renderErrorBar(), dr.createElement(Ur.c, {
            key: "recharts-scatter-symbols"
          }, this.renderSymbols()), (!Br || Dr) && zr.e.renderCallByParent(this.props, or))
        }
      }], xr = [{
        key: "getDerivedStateFromProps",
        value: function(rr, Wr) {
          return rr.animationId !== Wr.prevAnimationId ? {
            prevAnimationId: rr.animationId,
            curPoints: rr.points,
            prevPoints: Wr.curPoints
          } : rr.points !== Wr.curPoints ? {
            curPoints: rr.points
          } : null
        }
      }], mr && Tr(or.prototype, mr), xr && Tr(or, xr), Object.defineProperty(or, "prototype", {
        writable: !1
      }), or;
      var or, mr, xr
    }(dr.PureComponent);
    Pr(rW, "displayName", "Scatter"), Pr(rW, "defaultProps", {
      xAxisId: 0,
      yAxisId: 0,
      zAxisId: 0,
      legendType: "circle",
      lineType: "joint",
      lineJointType: "linear",
      data: [],
      shape: "circle",
      hide: !1,
      isAnimationActive: !pr.c.isSsr,
      animationBegin: 0,
      animationDuration: 400,
      animationEasing: "linear"
    }), Pr(rW, "getComposedData", (function(rr) {
      var Wr = rr.xAxis,
        or = rr.yAxis,
        mr = rr.zAxis,
        xr = rr.item,
        Vr = rr.displayedData,
        Zr = rr.xAxisTicks,
        dr = rr.yAxisTicks,
        Rr = rr.offset,
        gr = xr.props.tooltipType,
        nr = (0, Dr.g)(xr.props.children, kr.d),
        Sr = Xr()(Wr.dataKey) ? xr.props.dataKey : Wr.dataKey,
        Er = Xr()(or.dataKey) ? xr.props.dataKey : or.dataKey,
        Br = mr && mr.dataKey,
        Nr = mr ? mr.range : fr.defaultProps.range,
        Ur = Nr && Nr[0],
        zr = Wr.scale.bandwidth ? Wr.scale.bandwidth() : 0,
        pr = or.scale.bandwidth ? or.scale.bandwidth() : 0,
        Kr = Vr.map((function(rr, Vr) {
          var Rr = (0, cr.W)(rr, Sr),
            Nr = (0, cr.W)(rr, Er),
            Dr = !Xr()(Br) && (0, cr.W)(rr, Br) || "-",
            Kr = [{
              name: Xr()(Wr.dataKey) ? xr.props.name : Wr.name || Wr.dataKey,
              unit: Wr.unit || "",
              value: Rr,
              payload: rr,
              dataKey: Sr,
              type: gr
            }, {
              name: Xr()(or.dataKey) ? xr.props.name : or.name || or.dataKey,
              unit: or.unit || "",
              value: Nr,
              payload: rr,
              dataKey: Er,
              type: gr
            }];
          "-" !== Dr && Kr.push({
            name: mr.name || mr.dataKey,
            unit: mr.unit || "",
            value: Dr,
            payload: rr,
            dataKey: Br,
            type: gr
          });
          var Lr = (0, cr.D)({
              axis: Wr,
              ticks: Zr,
              bandSize: zr,
              entry: rr,
              index: Vr,
              dataKey: Sr
            }),
            lr = (0, cr.D)({
              axis: or,
              ticks: dr,
              bandSize: pr,
              entry: rr,
              index: Vr,
              dataKey: Er
            }),
            Qr = "-" !== Dr ? mr.scale(Dr) : Ur,
            Fr = Math.sqrt(Math.max(Qr, 0) / Math.PI);
          return ur(ur({}, rr), {}, {
            cx: Lr,
            cy: lr,
            x: Lr - Fr,
            y: lr - Fr,
            xAxis: Wr,
            yAxis: or,
            zAxis: mr,
            width: 2 * Fr,
            height: 2 * Fr,
            size: Qr,
            node: {
              x: Rr,
              y: Nr,
              z: Dr
            },
            tooltipPayload: Kr,
            tooltipPosition: {
              x: Lr,
              y: lr
            },
            payload: rr
          }, nr && nr[Vr] && nr[Vr].props)
        }));
      return ur({
        points: Kr
      }, Rr)
    }));
    var WW = or(8594),
      oW = or(8605),
      mW = or(8457),
      xW = (0, mr.b)({
        chartName: "ComposedChart",
        GraphicalChild: [Zr.d, xr.b, Vr.d, rW],
        axisComponents: [{
          axisType: "xAxis",
          AxisComp: WW.e
        }, {
          axisType: "yAxis",
          AxisComp: oW.b
        }, {
          axisType: "zAxis",
          AxisComp: fr
        }],
        formatAxisMap: mW.f
      })
  },
  7669: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Mo
    });
    var mr = or(68),
      xr = or(7622),
      Vr = or.n(xr),
      Zr = or(7460),
      dr = or.n(Zr),
      Rr = or(7673),
      gr = or.n(Rr),
      Xr = or(7381),
      nr = or.n(Xr),
      Sr = or(7723),
      Er = or.n(Sr),
      Br = or(7268),
      Nr = or.n(Br),
      Ur = or(7261),
      zr = or(8154),
      Dr = or(8163),
      pr = or(8170),
      Kr = or(8175),
      Lr = or(8231),
      lr = or(8306),
      Qr = or(8310),
      Fr = or(7632),
      ar = or(8343),
      Cr = or(8322),
      Ar = or(8335),
      fr = or(7361);

    function wr(rr) {
      return wr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, wr(rr)
    }

    function Or(rr, Wr) {
      var or = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var mr = Object.getOwnPropertySymbols(rr);
        Wr && (mr = mr.filter((function(Wr) {
          return Object.getOwnPropertyDescriptor(rr, Wr).enumerable
        }))), or.push.apply(or, mr)
      }
      return or
    }

    function kr(rr) {
      for (var Wr = 1; Wr < arguments.length; Wr++) {
        var or = null != arguments[Wr] ? arguments[Wr] : {};
        Wr % 2 ? Or(Object(or), !0).forEach((function(Wr) {
          hr(rr, Wr, or[Wr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(or)) : Or(Object(or)).forEach((function(Wr) {
          Object.defineProperty(rr, Wr, Object.getOwnPropertyDescriptor(or, Wr))
        }))
      }
      return rr
    }

    function hr(rr, Wr, or) {
      return (Wr = function(rr) {
        var Wr = function(rr, Wr) {
          if ("object" != wr(rr) || !rr) return rr;
          var or = rr[Symbol.toPrimitive];
          if (void 0 !== or) {
            var mr = or.call(rr, Wr || "default");
            if ("object" != wr(mr)) return mr;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Wr ? String : Number)(rr)
        }(rr, "string");
        return "symbol" == wr(Wr) ? Wr : Wr + ""
      }(Wr)) in rr ? Object.defineProperty(rr, Wr, {
        value: or,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Wr] = or, rr
    }
    var cr = ["Webkit", "Moz", "O", "ms"];

    function br(rr) {
      return br = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, br(rr)
    }

    function Gr() {
      return Gr = Object.assign ? Object.assign.bind() : function(rr) {
        for (var Wr = 1; Wr < arguments.length; Wr++) {
          var or = arguments[Wr];
          for (var mr in or) Object.prototype.hasOwnProperty.call(or, mr) && (rr[mr] = or[mr])
        }
        return rr
      }, Gr.apply(this, arguments)
    }

    function tr(rr, Wr) {
      var or = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var mr = Object.getOwnPropertySymbols(rr);
        Wr && (mr = mr.filter((function(Wr) {
          return Object.getOwnPropertyDescriptor(rr, Wr).enumerable
        }))), or.push.apply(or, mr)
      }
      return or
    }

    function er(rr) {
      for (var Wr = 1; Wr < arguments.length; Wr++) {
        var or = null != arguments[Wr] ? arguments[Wr] : {};
        Wr % 2 ? tr(Object(or), !0).forEach((function(Wr) {
          Hr(rr, Wr, or[Wr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(or)) : tr(Object(or)).forEach((function(Wr) {
          Object.defineProperty(rr, Wr, Object.getOwnPropertyDescriptor(or, Wr))
        }))
      }
      return rr
    }

    function Ir(rr, Wr) {
      for (var or = 0; or < Wr.length; or++) {
        var mr = Wr[or];
        mr.enumerable = mr.enumerable || !1, mr.configurable = !0, "value" in mr && (mr.writable = !0), Object.defineProperty(rr, ur(mr.key), mr)
      }
    }

    function vr(rr, Wr, or) {
      return Wr = Jr(Wr),
        function(rr, Wr) {
          if (Wr && ("object" === br(Wr) || "function" === typeof Wr)) return Wr;
          if (void 0 !== Wr) throw new TypeError("Derived constructors may only return object or undefined");
          return function(rr) {
            if (void 0 === rr) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return rr
          }(rr)
        }(rr, Mr() ? Reflect.construct(Wr, or || [], Jr(rr).constructor) : Wr.apply(rr, or))
    }

    function Mr() {
      try {
        var rr = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (rr) {}
      return (Mr = function() {
        return !!rr
      })()
    }

    function Jr(rr) {
      return Jr = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(rr) {
        return rr.__proto__ || Object.getPrototypeOf(rr)
      }, Jr(rr)
    }

    function qr(rr, Wr) {
      return qr = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(rr, Wr) {
        return rr.__proto__ = Wr, rr
      }, qr(rr, Wr)
    }

    function Hr(rr, Wr, or) {
      return (Wr = ur(Wr)) in rr ? Object.defineProperty(rr, Wr, {
        value: or,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Wr] = or, rr
    }

    function ur(rr) {
      var Wr = function(rr, Wr) {
        if ("object" != br(rr) || !rr) return rr;
        var or = rr[Symbol.toPrimitive];
        if (void 0 !== or) {
          var mr = or.call(rr, Wr || "default");
          if ("object" != br(mr)) return mr;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Wr ? String : Number)(rr)
      }(rr, "string");
      return "symbol" == br(Wr) ? Wr : Wr + ""
    }
    var Tr = function(rr) {
        return rr.changedTouches && !!rr.changedTouches.length
      },
      Yr = function(rr) {
        function Wr(rr) {
          var or;
          return function(rr, Wr) {
            if (!(rr instanceof Wr)) throw new TypeError("Cannot call a class as a function")
          }(this, Wr), Hr(or = vr(this, Wr, [rr]), "handleDrag", (function(rr) {
            or.leaveTimer && (clearTimeout(or.leaveTimer), or.leaveTimer = null), or.state.isTravellerMoving ? or.handleTravellerMove(rr) : or.state.isSlideMoving && or.handleSlideDrag(rr)
          })), Hr(or, "handleTouchMove", (function(rr) {
            null != rr.changedTouches && rr.changedTouches.length > 0 && or.handleDrag(rr.changedTouches[0])
          })), Hr(or, "handleDragEnd", (function() {
            or.setState({
              isTravellerMoving: !1,
              isSlideMoving: !1
            }, (function() {
              var rr = or.props,
                Wr = rr.endIndex,
                mr = rr.onDragEnd,
                xr = rr.startIndex;
              null === mr || void 0 === mr || mr({
                endIndex: Wr,
                startIndex: xr
              })
            })), or.detachDragEndListener()
          })), Hr(or, "handleLeaveWrapper", (function() {
            (or.state.isTravellerMoving || or.state.isSlideMoving) && (or.leaveTimer = window.setTimeout(or.handleDragEnd, or.props.leaveTimeOut))
          })), Hr(or, "handleEnterSlideOrTraveller", (function() {
            or.setState({
              isTextActive: !0
            })
          })), Hr(or, "handleLeaveSlideOrTraveller", (function() {
            or.setState({
              isTextActive: !1
            })
          })), Hr(or, "handleSlideDragStart", (function(rr) {
            var Wr = Tr(rr) ? rr.changedTouches[0] : rr;
            or.setState({
              isTravellerMoving: !1,
              isSlideMoving: !0,
              slideMoveStartX: Wr.pageX
            }), or.attachDragEndListener()
          })), or.travellerDragStartHandlers = {
            startX: or.handleTravellerDragStart.bind(or, "startX"),
            endX: or.handleTravellerDragStart.bind(or, "endX")
          }, or.state = {}, or
        }
        return function(rr, Wr) {
          if ("function" !== typeof Wr && null !== Wr) throw new TypeError("Super expression must either be null or a function");
          rr.prototype = Object.create(Wr && Wr.prototype, {
            constructor: {
              value: rr,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(rr, "prototype", {
            writable: !1
          }), Wr && qr(rr, Wr)
        }(Wr, rr), or = Wr, xr = [{
          key: "componentWillUnmount",
          value: function() {
            this.leaveTimer && (clearTimeout(this.leaveTimer), this.leaveTimer = null), this.detachDragEndListener()
          }
        }, {
          key: "getIndex",
          value: function(rr) {
            var or = rr.startX,
              mr = rr.endX,
              xr = this.state.scaleValues,
              Vr = this.props,
              Zr = Vr.gap,
              dr = Vr.data.length - 1,
              Rr = Math.min(or, mr),
              gr = Math.max(or, mr),
              Xr = Wr.getIndexInRange(xr, Rr),
              nr = Wr.getIndexInRange(xr, gr);
            return {
              startIndex: Xr - Xr % Zr,
              endIndex: nr === dr ? dr : nr - nr % Zr
            }
          }
        }, {
          key: "getTextOfTick",
          value: function(rr) {
            var Wr = this.props,
              or = Wr.data,
              mr = Wr.tickFormatter,
              xr = Wr.dataKey,
              Vr = (0, Ar.W)(or[rr], xr, rr);
            return dr()(mr) ? mr(Vr, rr) : Vr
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
            var Wr = this.state,
              or = Wr.slideMoveStartX,
              mr = Wr.startX,
              xr = Wr.endX,
              Vr = this.props,
              Zr = Vr.x,
              dr = Vr.width,
              Rr = Vr.travellerWidth,
              gr = Vr.startIndex,
              Xr = Vr.endIndex,
              nr = Vr.onChange,
              Sr = rr.pageX - or;
            Sr > 0 ? Sr = Math.min(Sr, Zr + dr - Rr - xr, Zr + dr - Rr - mr) : Sr < 0 && (Sr = Math.max(Sr, Zr - mr, Zr - xr));
            var Er = this.getIndex({
              startX: mr + Sr,
              endX: xr + Sr
            });
            Er.startIndex === gr && Er.endIndex === Xr || !nr || nr(Er), this.setState({
              startX: mr + Sr,
              endX: xr + Sr,
              slideMoveStartX: rr.pageX
            })
          }
        }, {
          key: "handleTravellerDragStart",
          value: function(rr, Wr) {
            var or = Tr(Wr) ? Wr.changedTouches[0] : Wr;
            this.setState({
              isSlideMoving: !1,
              isTravellerMoving: !0,
              movingTravellerId: rr,
              brushMoveStartX: or.pageX
            }), this.attachDragEndListener()
          }
        }, {
          key: "handleTravellerMove",
          value: function(rr) {
            var Wr = this.state,
              or = Wr.brushMoveStartX,
              mr = Wr.movingTravellerId,
              xr = Wr.endX,
              Vr = Wr.startX,
              Zr = this.state[mr],
              dr = this.props,
              Rr = dr.x,
              gr = dr.width,
              Xr = dr.travellerWidth,
              nr = dr.onChange,
              Sr = dr.gap,
              Er = dr.data,
              Br = {
                startX: this.state.startX,
                endX: this.state.endX
              },
              Nr = rr.pageX - or;
            Nr > 0 ? Nr = Math.min(Nr, Rr + gr - Xr - Zr) : Nr < 0 && (Nr = Math.max(Nr, Rr - Zr)), Br[mr] = Zr + Nr;
            var Ur = this.getIndex(Br),
              zr = Ur.startIndex,
              Dr = Ur.endIndex;
            this.setState(Hr(Hr({}, mr, Zr + Nr), "brushMoveStartX", rr.pageX), (function() {
              nr && function() {
                var rr = Er.length - 1;
                return "startX" === mr && (xr > Vr ? zr % Sr === 0 : Dr % Sr === 0) || xr < Vr && Dr === rr || "endX" === mr && (xr > Vr ? Dr % Sr === 0 : zr % Sr === 0) || xr > Vr && Dr === rr
              }() && nr(Ur)
            }))
          }
        }, {
          key: "handleTravellerMoveKeyboard",
          value: function(rr, Wr) {
            var or = this,
              mr = this.state,
              xr = mr.scaleValues,
              Vr = mr.startX,
              Zr = mr.endX,
              dr = this.state[Wr],
              Rr = xr.indexOf(dr);
            if (-1 !== Rr) {
              var gr = Rr + rr;
              if (!(-1 === gr || gr >= xr.length)) {
                var Xr = xr[gr];
                "startX" === Wr && Xr >= Zr || "endX" === Wr && Xr <= Vr || this.setState(Hr({}, Wr, Xr), (function() {
                  or.props.onChange(or.getIndex({
                    startX: or.state.startX,
                    endX: or.state.endX
                  }))
                }))
              }
            }
          }
        }, {
          key: "renderBackground",
          value: function() {
            var rr = this.props,
              Wr = rr.x,
              or = rr.y,
              xr = rr.width,
              Vr = rr.height,
              Zr = rr.fill,
              dr = rr.stroke;
            return mr.createElement("rect", {
              stroke: dr,
              fill: Zr,
              x: Wr,
              y: or,
              width: xr,
              height: Vr
            })
          }
        }, {
          key: "renderPanorama",
          value: function() {
            var rr = this.props,
              Wr = rr.x,
              or = rr.y,
              xr = rr.width,
              Vr = rr.height,
              Zr = rr.data,
              dr = rr.children,
              Rr = rr.padding,
              gr = mr.Children.only(dr);
            return gr ? mr.cloneElement(gr, {
              x: Wr,
              y: or,
              width: xr,
              height: Vr,
              margin: Rr,
              compact: !0,
              data: Zr
            }) : null
          }
        }, {
          key: "renderTravellerLayer",
          value: function(rr, or) {
            var xr, Vr, Zr = this,
              dr = this.props,
              Rr = dr.y,
              gr = dr.travellerWidth,
              Xr = dr.height,
              nr = dr.traveller,
              Sr = dr.ariaLabel,
              Er = dr.data,
              Br = dr.startIndex,
              Nr = dr.endIndex,
              Ur = Math.max(rr, this.props.x),
              zr = er(er({}, (0, Fr.c)(this.props, !1)), {}, {
                x: Ur,
                y: Rr,
                width: gr,
                height: Xr
              }),
              Dr = Sr || "Min value: ".concat(null === (xr = Er[Br]) || void 0 === xr ? void 0 : xr.name, ", Max value: ").concat(null === (Vr = Er[Nr]) || void 0 === Vr ? void 0 : Vr.name);
            return mr.createElement(pr.c, {
              tabIndex: 0,
              role: "slider",
              "aria-label": Dr,
              "aria-valuenow": rr,
              className: "recharts-brush-traveller",
              onMouseEnter: this.handleEnterSlideOrTraveller,
              onMouseLeave: this.handleLeaveSlideOrTraveller,
              onMouseDown: this.travellerDragStartHandlers[or],
              onTouchStart: this.travellerDragStartHandlers[or],
              onKeyDown: function(rr) {
                ["ArrowLeft", "ArrowRight"].includes(rr.key) && (rr.preventDefault(), rr.stopPropagation(), Zr.handleTravellerMoveKeyboard("ArrowRight" === rr.key ? 1 : -1, or))
              },
              onFocus: function() {
                Zr.setState({
                  isTravellerFocused: !0
                })
              },
              onBlur: function() {
                Zr.setState({
                  isTravellerFocused: !1
                })
              },
              style: {
                cursor: "col-resize"
              }
            }, Wr.renderTraveller(nr, zr))
          }
        }, {
          key: "renderSlide",
          value: function(rr, Wr) {
            var or = this.props,
              xr = or.y,
              Vr = or.height,
              Zr = or.stroke,
              dr = or.travellerWidth,
              Rr = Math.min(rr, Wr) + dr,
              gr = Math.max(Math.abs(Wr - rr) - dr, 0);
            return mr.createElement("rect", {
              className: "recharts-brush-slide",
              onMouseEnter: this.handleEnterSlideOrTraveller,
              onMouseLeave: this.handleLeaveSlideOrTraveller,
              onMouseDown: this.handleSlideDragStart,
              onTouchStart: this.handleSlideDragStart,
              style: {
                cursor: "move"
              },
              stroke: "none",
              fill: Zr,
              fillOpacity: .2,
              x: Rr,
              y: xr,
              width: gr,
              height: Vr
            })
          }
        }, {
          key: "renderText",
          value: function() {
            var rr = this.props,
              Wr = rr.startIndex,
              or = rr.endIndex,
              xr = rr.y,
              Vr = rr.height,
              Zr = rr.travellerWidth,
              dr = rr.stroke,
              Rr = this.state,
              gr = Rr.startX,
              Xr = Rr.endX,
              nr = {
                pointerEvents: "none",
                fill: dr
              };
            return mr.createElement(pr.c, {
              className: "recharts-brush-texts"
            }, mr.createElement(Cr.c, Gr({
              textAnchor: "end",
              verticalAnchor: "middle",
              x: Math.min(gr, Xr) - 5,
              y: xr + Vr / 2
            }, nr), this.getTextOfTick(Wr)), mr.createElement(Cr.c, Gr({
              textAnchor: "start",
              verticalAnchor: "middle",
              x: Math.max(gr, Xr) + Zr + 5,
              y: xr + Vr / 2
            }, nr), this.getTextOfTick(or)))
          }
        }, {
          key: "render",
          value: function() {
            var rr = this.props,
              Wr = rr.data,
              or = rr.className,
              xr = rr.children,
              Vr = rr.x,
              Zr = rr.y,
              dr = rr.width,
              Rr = rr.height,
              gr = rr.alwaysShowText,
              Xr = this.state,
              nr = Xr.startX,
              Sr = Xr.endX,
              Er = Xr.isTextActive,
              Br = Xr.isSlideMoving,
              Nr = Xr.isTravellerMoving,
              zr = Xr.isTravellerFocused;
            if (!Wr || !Wr.length || !(0, fr.w)(Vr) || !(0, fr.w)(Zr) || !(0, fr.w)(dr) || !(0, fr.w)(Rr) || dr <= 0 || Rr <= 0) return null;
            var Dr = (0, Ur.d)("recharts-brush", or),
              Kr = 1 === mr.Children.count(xr),
              Lr = function(rr, Wr) {
                if (!rr) return null;
                var or = rr.replace(/(\w)/, (function(rr) {
                    return rr.toUpperCase()
                  })),
                  mr = cr.reduce((function(rr, mr) {
                    return kr(kr({}, rr), {}, hr({}, mr + or, Wr))
                  }), {});
                return mr[rr] = Wr, mr
              }("userSelect", "none");
            return mr.createElement(pr.c, {
              className: Dr,
              onMouseLeave: this.handleLeaveWrapper,
              onTouchMove: this.handleTouchMove,
              style: Lr
            }, this.renderBackground(), Kr && this.renderPanorama(), this.renderSlide(nr, Sr), this.renderTravellerLayer(nr, "startX"), this.renderTravellerLayer(Sr, "endX"), (Er || Br || Nr || zr || gr) && this.renderText())
          }
        }], Vr = [{
          key: "renderDefaultTraveller",
          value: function(rr) {
            var Wr = rr.x,
              or = rr.y,
              xr = rr.width,
              Vr = rr.height,
              Zr = rr.stroke,
              dr = Math.floor(or + Vr / 2) - 1;
            return mr.createElement(mr.Fragment, null, mr.createElement("rect", {
              x: Wr,
              y: or,
              width: xr,
              height: Vr,
              fill: Zr,
              stroke: "none"
            }), mr.createElement("line", {
              x1: Wr + 1,
              y1: dr,
              x2: Wr + xr - 1,
              y2: dr,
              fill: "none",
              stroke: "#fff"
            }), mr.createElement("line", {
              x1: Wr + 1,
              y1: dr + 2,
              x2: Wr + xr - 1,
              y2: dr + 2,
              fill: "none",
              stroke: "#fff"
            }))
          }
        }, {
          key: "renderTraveller",
          value: function(rr, or) {
            return mr.isValidElement(rr) ? mr.cloneElement(rr, or) : dr()(rr) ? rr(or) : Wr.renderDefaultTraveller(or)
          }
        }, {
          key: "getDerivedStateFromProps",
          value: function(rr, Wr) {
            var or = rr.data,
              mr = rr.width,
              xr = rr.x,
              Vr = rr.travellerWidth,
              Zr = rr.updateId,
              dr = rr.startIndex,
              Rr = rr.endIndex;
            if (or !== Wr.prevData || Zr !== Wr.prevUpdateId) return er({
              prevData: or,
              prevTravellerWidth: Vr,
              prevUpdateId: Zr,
              prevX: xr,
              prevWidth: mr
            }, or && or.length ? function(rr) {
              var Wr = rr.data,
                or = rr.startIndex,
                mr = rr.endIndex,
                xr = rr.x,
                Vr = rr.width,
                Zr = rr.travellerWidth;
              if (!Wr || !Wr.length) return {};
              var dr = Wr.length,
                Rr = (0, ar.g)().domain(gr()(0, dr)).range([xr, xr + Vr - Zr]),
                Xr = Rr.domain().map((function(rr) {
                  return Rr(rr)
                }));
              return {
                isTextActive: !1,
                isSlideMoving: !1,
                isTravellerMoving: !1,
                isTravellerFocused: !1,
                startX: Rr(or),
                endX: Rr(mr),
                scale: Rr,
                scaleValues: Xr
              }
            }({
              data: or,
              width: mr,
              x: xr,
              travellerWidth: Vr,
              startIndex: dr,
              endIndex: Rr
            }) : {
              scale: null,
              scaleValues: null
            });
            if (Wr.scale && (mr !== Wr.prevWidth || xr !== Wr.prevX || Vr !== Wr.prevTravellerWidth)) {
              Wr.scale.range([xr, xr + mr - Vr]);
              var Xr = Wr.scale.domain().map((function(rr) {
                return Wr.scale(rr)
              }));
              return {
                prevData: or,
                prevTravellerWidth: Vr,
                prevUpdateId: Zr,
                prevX: xr,
                prevWidth: mr,
                startX: Wr.scale(rr.startIndex),
                endX: Wr.scale(rr.endIndex),
                scaleValues: Xr
              }
            }
            return null
          }
        }, {
          key: "getIndexInRange",
          value: function(rr, Wr) {
            for (var or = 0, mr = rr.length - 1; mr - or > 1;) {
              var xr = Math.floor((or + mr) / 2);
              rr[xr] > Wr ? mr = xr : or = xr
            }
            return Wr >= rr[mr] ? mr : or
          }
        }], xr && Ir(or.prototype, xr), Vr && Ir(or, Vr), Object.defineProperty(or, "prototype", {
          writable: !1
        }), or;
        var or, xr, Vr
      }(mr.PureComponent);
    Hr(Yr, "displayName", "Brush"), Hr(Yr, "defaultProps", {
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
    var sr = or(8328),
      yr = or(8430),
      ir = or(8442),
      Pr = or(8448),
      jr = or(8457),
      rW = or(7627);

    function WW() {
      return WW = Object.assign ? Object.assign.bind() : function(rr) {
        for (var Wr = 1; Wr < arguments.length; Wr++) {
          var or = arguments[Wr];
          for (var mr in or) Object.prototype.hasOwnProperty.call(or, mr) && (rr[mr] = or[mr])
        }
        return rr
      }, WW.apply(this, arguments)
    }

    function oW(rr) {
      return oW = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, oW(rr)
    }

    function mW(rr, Wr) {
      var or = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var mr = Object.getOwnPropertySymbols(rr);
        Wr && (mr = mr.filter((function(Wr) {
          return Object.getOwnPropertyDescriptor(rr, Wr).enumerable
        }))), or.push.apply(or, mr)
      }
      return or
    }

    function xW(rr) {
      for (var Wr = 1; Wr < arguments.length; Wr++) {
        var or = null != arguments[Wr] ? arguments[Wr] : {};
        Wr % 2 ? mW(Object(or), !0).forEach((function(Wr) {
          XW(rr, Wr, or[Wr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(or)) : mW(Object(or)).forEach((function(Wr) {
          Object.defineProperty(rr, Wr, Object.getOwnPropertyDescriptor(or, Wr))
        }))
      }
      return rr
    }

    function VW(rr, Wr) {
      for (var or = 0; or < Wr.length; or++) {
        var mr = Wr[or];
        mr.enumerable = mr.enumerable || !1, mr.configurable = !0, "value" in mr && (mr.writable = !0), Object.defineProperty(rr, nW(mr.key), mr)
      }
    }

    function ZW(rr, Wr, or) {
      return Wr = RW(Wr),
        function(rr, Wr) {
          if (Wr && ("object" === oW(Wr) || "function" === typeof Wr)) return Wr;
          if (void 0 !== Wr) throw new TypeError("Derived constructors may only return object or undefined");
          return function(rr) {
            if (void 0 === rr) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return rr
          }(rr)
        }(rr, dW() ? Reflect.construct(Wr, or || [], RW(rr).constructor) : Wr.apply(rr, or))
    }

    function dW() {
      try {
        var rr = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (rr) {}
      return (dW = function() {
        return !!rr
      })()
    }

    function RW(rr) {
      return RW = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(rr) {
        return rr.__proto__ || Object.getPrototypeOf(rr)
      }, RW(rr)
    }

    function gW(rr, Wr) {
      return gW = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(rr, Wr) {
        return rr.__proto__ = Wr, rr
      }, gW(rr, Wr)
    }

    function XW(rr, Wr, or) {
      return (Wr = nW(Wr)) in rr ? Object.defineProperty(rr, Wr, {
        value: or,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Wr] = or, rr
    }

    function nW(rr) {
      var Wr = function(rr, Wr) {
        if ("object" != oW(rr) || !rr) return rr;
        var or = rr[Symbol.toPrimitive];
        if (void 0 !== or) {
          var mr = or.call(rr, Wr || "default");
          if ("object" != oW(mr)) return mr;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Wr ? String : Number)(rr)
      }(rr, "string");
      return "symbol" == oW(Wr) ? Wr : Wr + ""
    }
    var SW = function(rr) {
      function Wr() {
        return function(rr, Wr) {
          if (!(rr instanceof Wr)) throw new TypeError("Cannot call a class as a function")
        }(this, Wr), ZW(this, Wr, arguments)
      }
      return function(rr, Wr) {
        if ("function" !== typeof Wr && null !== Wr) throw new TypeError("Super expression must either be null or a function");
        rr.prototype = Object.create(Wr && Wr.prototype, {
          constructor: {
            value: rr,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(rr, "prototype", {
          writable: !1
        }), Wr && gW(rr, Wr)
      }(Wr, rr), or = Wr, (xr = [{
        key: "render",
        value: function() {
          var rr = this.props,
            or = rr.x,
            xr = rr.y,
            Vr = rr.r,
            Zr = rr.alwaysShow,
            dr = rr.clipPathId,
            Rr = (0, fr.u)(or),
            gr = (0, fr.u)(xr);
          if ((0, rW.e)(void 0 === Zr, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.'), !Rr || !gr) return null;
          var Xr = function(rr) {
            var Wr = rr.x,
              or = rr.y,
              mr = rr.xAxis,
              xr = rr.yAxis,
              Vr = (0, jr.c)({
                x: mr.scale,
                y: xr.scale
              }),
              Zr = Vr.apply({
                x: Wr,
                y: or
              }, {
                bandAware: !0
              });
            return (0, Pr.d)(rr, "discard") && !Vr.isInRange(Zr) ? null : Zr
          }(this.props);
          if (!Xr) return null;
          var nr = Xr.x,
            Sr = Xr.y,
            Er = this.props,
            Br = Er.shape,
            Nr = Er.className,
            zr = xW(xW({
              clipPath: (0, Pr.d)(this.props, "hidden") ? "url(#".concat(dr, ")") : void 0
            }, (0, Fr.c)(this.props, !0)), {}, {
              cx: nr,
              cy: Sr
            });
          return mr.createElement(pr.c, {
            className: (0, Ur.d)("recharts-reference-dot", Nr)
          }, Wr.renderDot(Br, zr), ir.b.renderCallByParent(this.props, {
            x: nr - Vr,
            y: Sr - Vr,
            width: 2 * Vr,
            height: 2 * Vr
          }))
        }
      }]) && VW(or.prototype, xr), Vr && VW(or, Vr), Object.defineProperty(or, "prototype", {
        writable: !1
      }), or;
      var or, xr, Vr
    }(mr.Component);
    XW(SW, "displayName", "ReferenceDot"), XW(SW, "defaultProps", {
      isFront: !1,
      ifOverflow: "discard",
      xAxisId: 0,
      yAxisId: 0,
      r: 10,
      fill: "#fff",
      stroke: "#ccc",
      fillOpacity: 1,
      strokeWidth: 1
    }), XW(SW, "renderDot", (function(rr, Wr) {
      return mr.isValidElement(rr) ? mr.cloneElement(rr, Wr) : dr()(rr) ? rr(Wr) : mr.createElement(lr.d, WW({}, Wr, {
        cx: Wr.cx,
        cy: Wr.cy,
        className: "recharts-reference-dot-dot"
      }))
    }));
    var EW = or(8529);

    function BW() {
      return BW = Object.assign ? Object.assign.bind() : function(rr) {
        for (var Wr = 1; Wr < arguments.length; Wr++) {
          var or = arguments[Wr];
          for (var mr in or) Object.prototype.hasOwnProperty.call(or, mr) && (rr[mr] = or[mr])
        }
        return rr
      }, BW.apply(this, arguments)
    }

    function NW(rr) {
      return NW = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, NW(rr)
    }

    function UW(rr, Wr) {
      var or = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var mr = Object.getOwnPropertySymbols(rr);
        Wr && (mr = mr.filter((function(Wr) {
          return Object.getOwnPropertyDescriptor(rr, Wr).enumerable
        }))), or.push.apply(or, mr)
      }
      return or
    }

    function zW(rr) {
      for (var Wr = 1; Wr < arguments.length; Wr++) {
        var or = null != arguments[Wr] ? arguments[Wr] : {};
        Wr % 2 ? UW(Object(or), !0).forEach((function(Wr) {
          QW(rr, Wr, or[Wr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(or)) : UW(Object(or)).forEach((function(Wr) {
          Object.defineProperty(rr, Wr, Object.getOwnPropertyDescriptor(or, Wr))
        }))
      }
      return rr
    }

    function DW(rr, Wr) {
      for (var or = 0; or < Wr.length; or++) {
        var mr = Wr[or];
        mr.enumerable = mr.enumerable || !1, mr.configurable = !0, "value" in mr && (mr.writable = !0), Object.defineProperty(rr, FW(mr.key), mr)
      }
    }

    function pW(rr, Wr, or) {
      return Wr = LW(Wr),
        function(rr, Wr) {
          if (Wr && ("object" === NW(Wr) || "function" === typeof Wr)) return Wr;
          if (void 0 !== Wr) throw new TypeError("Derived constructors may only return object or undefined");
          return function(rr) {
            if (void 0 === rr) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return rr
          }(rr)
        }(rr, KW() ? Reflect.construct(Wr, or || [], LW(rr).constructor) : Wr.apply(rr, or))
    }

    function KW() {
      try {
        var rr = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (rr) {}
      return (KW = function() {
        return !!rr
      })()
    }

    function LW(rr) {
      return LW = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(rr) {
        return rr.__proto__ || Object.getPrototypeOf(rr)
      }, LW(rr)
    }

    function lW(rr, Wr) {
      return lW = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(rr, Wr) {
        return rr.__proto__ = Wr, rr
      }, lW(rr, Wr)
    }

    function QW(rr, Wr, or) {
      return (Wr = FW(Wr)) in rr ? Object.defineProperty(rr, Wr, {
        value: or,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Wr] = or, rr
    }

    function FW(rr) {
      var Wr = function(rr, Wr) {
        if ("object" != NW(rr) || !rr) return rr;
        var or = rr[Symbol.toPrimitive];
        if (void 0 !== or) {
          var mr = or.call(rr, Wr || "default");
          if ("object" != NW(mr)) return mr;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Wr ? String : Number)(rr)
      }(rr, "string");
      return "symbol" == NW(Wr) ? Wr : Wr + ""
    }
    var aW = function(rr) {
      function Wr() {
        return function(rr, Wr) {
          if (!(rr instanceof Wr)) throw new TypeError("Cannot call a class as a function")
        }(this, Wr), pW(this, Wr, arguments)
      }
      return function(rr, Wr) {
        if ("function" !== typeof Wr && null !== Wr) throw new TypeError("Super expression must either be null or a function");
        rr.prototype = Object.create(Wr && Wr.prototype, {
          constructor: {
            value: rr,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(rr, "prototype", {
          writable: !1
        }), Wr && lW(rr, Wr)
      }(Wr, rr), or = Wr, (xr = [{
        key: "render",
        value: function() {
          var rr = this.props,
            or = rr.x1,
            xr = rr.x2,
            Vr = rr.y1,
            Zr = rr.y2,
            dr = rr.className,
            Rr = rr.alwaysShow,
            gr = rr.clipPathId;
          (0, rW.e)(void 0 === Rr, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.');
          var Xr = (0, fr.u)(or),
            nr = (0, fr.u)(xr),
            Sr = (0, fr.u)(Vr),
            Er = (0, fr.u)(Zr),
            Br = this.props.shape;
          if (!Xr && !nr && !Sr && !Er && !Br) return null;
          var Nr = function(rr, Wr, or, mr, xr) {
            var Vr = xr.x1,
              Zr = xr.x2,
              dr = xr.y1,
              Rr = xr.y2,
              gr = xr.xAxis,
              Xr = xr.yAxis;
            if (!gr || !Xr) return null;
            var nr = (0, jr.c)({
                x: gr.scale,
                y: Xr.scale
              }),
              Sr = {
                x: rr ? nr.x.apply(Vr, {
                  position: "start"
                }) : nr.x.rangeMin,
                y: or ? nr.y.apply(dr, {
                  position: "start"
                }) : nr.y.rangeMin
              },
              Er = {
                x: Wr ? nr.x.apply(Zr, {
                  position: "end"
                }) : nr.x.rangeMax,
                y: mr ? nr.y.apply(Rr, {
                  position: "end"
                }) : nr.y.rangeMax
              };
            return !(0, Pr.d)(xr, "discard") || nr.isInRange(Sr) && nr.isInRange(Er) ? (0, jr.k)(Sr, Er) : null
          }(Xr, nr, Sr, Er, this.props);
          if (!Nr && !Br) return null;
          var zr = (0, Pr.d)(this.props, "hidden") ? "url(#".concat(gr, ")") : void 0;
          return mr.createElement(pr.c, {
            className: (0, Ur.d)("recharts-reference-area", dr)
          }, Wr.renderRect(Br, zW(zW({
            clipPath: zr
          }, (0, Fr.c)(this.props, !0)), Nr)), ir.b.renderCallByParent(this.props, Nr))
        }
      }]) && DW(or.prototype, xr), Vr && DW(or, Vr), Object.defineProperty(or, "prototype", {
        writable: !1
      }), or;
      var or, xr, Vr
    }(mr.Component);

    function CW(rr) {
      return function(rr) {
        if (Array.isArray(rr)) return AW(rr)
      }(rr) || function(rr) {
        if ("undefined" !== typeof Symbol && null != rr[Symbol.iterator] || null != rr["@@iterator"]) return Array.from(rr)
      }(rr) || function(rr, Wr) {
        if (!rr) return;
        if ("string" === typeof rr) return AW(rr, Wr);
        var or = Object.prototype.toString.call(rr).slice(8, -1);
        "Object" === or && rr.constructor && (or = rr.constructor.name);
        if ("Map" === or || "Set" === or) return Array.from(rr);
        if ("Arguments" === or || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(or)) return AW(rr, Wr)
      }(rr) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function AW(rr, Wr) {
      (null == Wr || Wr > rr.length) && (Wr = rr.length);
      for (var or = 0, mr = new Array(Wr); or < Wr; or++) mr[or] = rr[or];
      return mr
    }
    QW(aW, "displayName", "ReferenceArea"), QW(aW, "defaultProps", {
      isFront: !1,
      ifOverflow: "discard",
      xAxisId: 0,
      yAxisId: 0,
      r: 10,
      fill: "#ccc",
      fillOpacity: .5,
      stroke: "none",
      strokeWidth: 1
    }), QW(aW, "renderRect", (function(rr, Wr) {
      return mr.isValidElement(rr) ? mr.cloneElement(rr, Wr) : dr()(rr) ? rr(Wr) : mr.createElement(Qr.b, BW({}, Wr, {
        className: "recharts-reference-area-rect"
      }))
    }));
    var fW = function(rr, Wr, or, mr, xr) {
        var Vr = (0, Fr.g)(rr, EW.e),
          Zr = (0, Fr.g)(rr, SW),
          dr = [].concat(CW(Vr), CW(Zr)),
          Rr = (0, Fr.g)(rr, aW),
          gr = "".concat(mr, "Id"),
          Xr = mr[0],
          nr = Wr;
        if (dr.length && (nr = dr.reduce((function(rr, Wr) {
            if (Wr.props[gr] === or && (0, Pr.d)(Wr.props, "extendDomain") && (0, fr.w)(Wr.props[Xr])) {
              var mr = Wr.props[Xr];
              return [Math.min(rr[0], mr), Math.max(rr[1], mr)]
            }
            return rr
          }), nr)), Rr.length) {
          var Sr = "".concat(Xr, "1"),
            Er = "".concat(Xr, "2");
          nr = Rr.reduce((function(rr, Wr) {
            if (Wr.props[gr] === or && (0, Pr.d)(Wr.props, "extendDomain") && (0, fr.w)(Wr.props[Sr]) && (0, fr.w)(Wr.props[Er])) {
              var mr = Wr.props[Sr],
                xr = Wr.props[Er];
              return [Math.min(rr[0], mr, xr), Math.max(rr[1], mr, xr)]
            }
            return rr
          }), nr)
        }
        return xr && xr.length && (nr = xr.reduce((function(rr, Wr) {
          return (0, fr.w)(Wr) ? [Math.min(rr[0], Wr), Math.max(rr[1], Wr)] : rr
        }), nr)), nr
      },
      wW = or(8445),
      OW = or(7649),
      kW = or(30),
      hW = new(or.n(kW)()),
      cW = "recharts.syncMouseEvents",
      bW = or(7655);

    function GW(rr) {
      return GW = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, GW(rr)
    }

    function tW(rr, Wr) {
      for (var or = 0; or < Wr.length; or++) {
        var mr = Wr[or];
        mr.enumerable = mr.enumerable || !1, mr.configurable = !0, "value" in mr && (mr.writable = !0), Object.defineProperty(rr, IW(mr.key), mr)
      }
    }

    function eW(rr, Wr, or) {
      return (Wr = IW(Wr)) in rr ? Object.defineProperty(rr, Wr, {
        value: or,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Wr] = or, rr
    }

    function IW(rr) {
      var Wr = function(rr, Wr) {
        if ("object" != GW(rr) || !rr) return rr;
        var or = rr[Symbol.toPrimitive];
        if (void 0 !== or) {
          var mr = or.call(rr, Wr || "default");
          if ("object" != GW(mr)) return mr;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Wr ? String : Number)(rr)
      }(rr, "string");
      return "symbol" == GW(Wr) ? Wr : Wr + ""
    }
    var vW = function() {
      return rr = function rr() {
        ! function(rr, Wr) {
          if (!(rr instanceof Wr)) throw new TypeError("Cannot call a class as a function")
        }(this, rr), eW(this, "activeIndex", 0), eW(this, "coordinateList", []), eW(this, "layout", "horizontal")
      }, (Wr = [{
        key: "setDetails",
        value: function(rr) {
          var Wr, or = rr.coordinateList,
            mr = void 0 === or ? null : or,
            xr = rr.container,
            Vr = void 0 === xr ? null : xr,
            Zr = rr.layout,
            dr = void 0 === Zr ? null : Zr,
            Rr = rr.offset,
            gr = void 0 === Rr ? null : Rr,
            Xr = rr.mouseHandlerCallback,
            nr = void 0 === Xr ? null : Xr;
          this.coordinateList = null !== (Wr = null !== mr && void 0 !== mr ? mr : this.coordinateList) && void 0 !== Wr ? Wr : [], this.container = null !== Vr && void 0 !== Vr ? Vr : this.container, this.layout = null !== dr && void 0 !== dr ? dr : this.layout, this.offset = null !== gr && void 0 !== gr ? gr : this.offset, this.mouseHandlerCallback = null !== nr && void 0 !== nr ? nr : this.mouseHandlerCallback, this.activeIndex = Math.min(Math.max(this.activeIndex, 0), this.coordinateList.length - 1)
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
          var rr, Wr;
          if ("horizontal" === this.layout && 0 !== this.coordinateList.length) {
            var or = this.container.getBoundingClientRect(),
              mr = or.x,
              xr = or.y,
              Vr = or.height,
              Zr = this.coordinateList[this.activeIndex].coordinate,
              dr = (null === (rr = window) || void 0 === rr ? void 0 : rr.scrollX) || 0,
              Rr = (null === (Wr = window) || void 0 === Wr ? void 0 : Wr.scrollY) || 0,
              gr = mr + Zr + dr,
              Xr = xr + this.offset.top + Vr / 2 + Rr;
            this.mouseHandlerCallback({
              pageX: gr,
              pageY: Xr
            })
          }
        }
      }]) && tW(rr.prototype, Wr), or && tW(rr, or), Object.defineProperty(rr, "prototype", {
        writable: !1
      }), rr;
      var rr, Wr, or
    }();
    var MW = or(8504),
      JW = or(8575);

    function qW(rr) {
      return qW = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, qW(rr)
    }
    var HW = ["x", "y", "top", "left", "width", "height", "className"];

    function uW() {
      return uW = Object.assign ? Object.assign.bind() : function(rr) {
        for (var Wr = 1; Wr < arguments.length; Wr++) {
          var or = arguments[Wr];
          for (var mr in or) Object.prototype.hasOwnProperty.call(or, mr) && (rr[mr] = or[mr])
        }
        return rr
      }, uW.apply(this, arguments)
    }

    function TW(rr, Wr) {
      var or = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var mr = Object.getOwnPropertySymbols(rr);
        Wr && (mr = mr.filter((function(Wr) {
          return Object.getOwnPropertyDescriptor(rr, Wr).enumerable
        }))), or.push.apply(or, mr)
      }
      return or
    }

    function YW(rr, Wr, or) {
      return (Wr = function(rr) {
        var Wr = function(rr, Wr) {
          if ("object" != qW(rr) || !rr) return rr;
          var or = rr[Symbol.toPrimitive];
          if (void 0 !== or) {
            var mr = or.call(rr, Wr || "default");
            if ("object" != qW(mr)) return mr;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Wr ? String : Number)(rr)
        }(rr, "string");
        return "symbol" == qW(Wr) ? Wr : Wr + ""
      }(Wr)) in rr ? Object.defineProperty(rr, Wr, {
        value: or,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Wr] = or, rr
    }

    function sW(rr, Wr) {
      if (null == rr) return {};
      var or, mr, xr = function(rr, Wr) {
        if (null == rr) return {};
        var or = {};
        for (var mr in rr)
          if (Object.prototype.hasOwnProperty.call(rr, mr)) {
            if (Wr.indexOf(mr) >= 0) continue;
            or[mr] = rr[mr]
          } return or
      }(rr, Wr);
      if (Object.getOwnPropertySymbols) {
        var Vr = Object.getOwnPropertySymbols(rr);
        for (mr = 0; mr < Vr.length; mr++) or = Vr[mr], Wr.indexOf(or) >= 0 || Object.prototype.propertyIsEnumerable.call(rr, or) && (xr[or] = rr[or])
      }
      return xr
    }
    var yW = function(rr, Wr, or, mr, xr, Vr) {
        return "M".concat(rr, ",").concat(xr, "v").concat(mr, "M").concat(Vr, ",").concat(Wr, "h").concat(or)
      },
      iW = function(rr) {
        var Wr = rr.x,
          or = void 0 === Wr ? 0 : Wr,
          xr = rr.y,
          Vr = void 0 === xr ? 0 : xr,
          Zr = rr.top,
          dr = void 0 === Zr ? 0 : Zr,
          Rr = rr.left,
          gr = void 0 === Rr ? 0 : Rr,
          Xr = rr.width,
          nr = void 0 === Xr ? 0 : Xr,
          Sr = rr.height,
          Er = void 0 === Sr ? 0 : Sr,
          Br = rr.className,
          Nr = function(rr) {
            for (var Wr = 1; Wr < arguments.length; Wr++) {
              var or = null != arguments[Wr] ? arguments[Wr] : {};
              Wr % 2 ? TW(Object(or), !0).forEach((function(Wr) {
                YW(rr, Wr, or[Wr])
              })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(or)) : TW(Object(or)).forEach((function(Wr) {
                Object.defineProperty(rr, Wr, Object.getOwnPropertyDescriptor(or, Wr))
              }))
            }
            return rr
          }({
            x: or,
            y: Vr,
            top: dr,
            left: gr,
            width: nr,
            height: Er
          }, sW(rr, HW));
        return (0, fr.w)(or) && (0, fr.w)(Vr) && (0, fr.w)(nr) && (0, fr.w)(Er) && (0, fr.w)(dr) && (0, fr.w)(gr) ? mr.createElement("path", uW({}, (0, Fr.c)(Nr, !0), {
          className: (0, Ur.d)("recharts-cross", Br),
          d: yW(or, Vr, nr, Er, dr, gr)
        })) : null
      };

    function PW(rr) {
      var Wr = rr.cx,
        or = rr.cy,
        mr = rr.radius,
        xr = rr.startAngle,
        Vr = rr.endAngle;
      return {
        points: [(0, wW.j)(Wr, or, mr, xr), (0, wW.j)(Wr, or, mr, Vr)],
        cx: Wr,
        cy: or,
        radius: mr,
        startAngle: xr,
        endAngle: Vr
      }
    }
    var jW = or(8522);

    function ro(rr, Wr, or) {
      var mr, xr, Vr, Zr;
      if ("horizontal" === rr) Vr = mr = Wr.x, xr = or.top, Zr = or.top + or.height;
      else if ("vertical" === rr) Zr = xr = Wr.y, mr = or.left, Vr = or.left + or.width;
      else if (null != Wr.cx && null != Wr.cy) {
        if ("centric" !== rr) return PW(Wr);
        var dr = Wr.cx,
          Rr = Wr.cy,
          gr = Wr.innerRadius,
          Xr = Wr.outerRadius,
          nr = Wr.angle,
          Sr = (0, wW.j)(dr, Rr, gr, nr),
          Er = (0, wW.j)(dr, Rr, Xr, nr);
        mr = Sr.x, xr = Sr.y, Vr = Er.x, Zr = Er.y
      }
      return [{
        x: mr,
        y: xr
      }, {
        x: Vr,
        y: Zr
      }]
    }

    function Wo(rr) {
      return Wo = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, Wo(rr)
    }

    function oo(rr, Wr) {
      var or = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var mr = Object.getOwnPropertySymbols(rr);
        Wr && (mr = mr.filter((function(Wr) {
          return Object.getOwnPropertyDescriptor(rr, Wr).enumerable
        }))), or.push.apply(or, mr)
      }
      return or
    }

    function mo(rr) {
      for (var Wr = 1; Wr < arguments.length; Wr++) {
        var or = null != arguments[Wr] ? arguments[Wr] : {};
        Wr % 2 ? oo(Object(or), !0).forEach((function(Wr) {
          xo(rr, Wr, or[Wr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(or)) : oo(Object(or)).forEach((function(Wr) {
          Object.defineProperty(rr, Wr, Object.getOwnPropertyDescriptor(or, Wr))
        }))
      }
      return rr
    }

    function xo(rr, Wr, or) {
      return (Wr = function(rr) {
        var Wr = function(rr, Wr) {
          if ("object" != Wo(rr) || !rr) return rr;
          var or = rr[Symbol.toPrimitive];
          if (void 0 !== or) {
            var mr = or.call(rr, Wr || "default");
            if ("object" != Wo(mr)) return mr;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Wr ? String : Number)(rr)
        }(rr, "string");
        return "symbol" == Wo(Wr) ? Wr : Wr + ""
      }(Wr)) in rr ? Object.defineProperty(rr, Wr, {
        value: or,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Wr] = or, rr
    }

    function Vo(rr) {
      var Wr, or, xr, Vr = rr.element,
        Zr = rr.tooltipEventType,
        dr = rr.isActive,
        Rr = rr.activeCoordinate,
        gr = rr.activePayload,
        Xr = rr.offset,
        nr = rr.activeTooltipIndex,
        Sr = rr.tooltipAxisBandSize,
        Er = rr.layout,
        Br = rr.chartName,
        Nr = null !== (Wr = Vr.props.cursor) && void 0 !== Wr ? Wr : null === (or = Vr.type.defaultProps) || void 0 === or ? void 0 : or.cursor;
      if (!Vr || !Nr || !dr || !Rr || "ScatterChart" !== Br && "axis" !== Zr) return null;
      var zr = JW.e;
      if ("ScatterChart" === Br) xr = Rr, zr = iW;
      else if ("BarChart" === Br) xr = function(rr, Wr, or, mr) {
        var xr = mr / 2;
        return {
          stroke: "none",
          fill: "#ccc",
          x: "horizontal" === rr ? Wr.x - xr : or.left + .5,
          y: "horizontal" === rr ? or.top + .5 : Wr.y - xr,
          width: "horizontal" === rr ? mr : or.width - 1,
          height: "horizontal" === rr ? or.height - 1 : mr
        }
      }(Er, Rr, Xr, Sr), zr = Qr.b;
      else if ("radial" === Er) {
        var Dr = PW(Rr),
          pr = Dr.cx,
          Kr = Dr.cy,
          Lr = Dr.radius;
        xr = {
          cx: pr,
          cy: Kr,
          startAngle: Dr.startAngle,
          endAngle: Dr.endAngle,
          innerRadius: Lr,
          outerRadius: Lr
        }, zr = jW.c
      } else xr = {
        points: ro(Er, Rr, Xr)
      }, zr = JW.e;
      var lr = mo(mo(mo(mo({
        stroke: "#ccc",
        pointerEvents: "none"
      }, Xr), xr), (0, Fr.c)(Nr, !1)), {}, {
        payload: gr,
        payloadIndex: nr,
        className: (0, Ur.d)("recharts-tooltip-cursor", Nr.className)
      });
      return (0, mr.isValidElement)(Nr) ? (0, mr.cloneElement)(Nr, lr) : (0, mr.createElement)(zr, lr)
    }
    var Zo = or(8549),
      Ro = ["item"],
      go = ["children", "className", "width", "height", "style", "compact", "title", "desc"];

    function Xo(rr) {
      return Xo = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, Xo(rr)
    }

    function no() {
      return no = Object.assign ? Object.assign.bind() : function(rr) {
        for (var Wr = 1; Wr < arguments.length; Wr++) {
          var or = arguments[Wr];
          for (var mr in or) Object.prototype.hasOwnProperty.call(or, mr) && (rr[mr] = or[mr])
        }
        return rr
      }, no.apply(this, arguments)
    }

    function So(rr, Wr) {
      return function(rr) {
        if (Array.isArray(rr)) return rr
      }(rr) || function(rr, Wr) {
        var or = null == rr ? null : "undefined" != typeof Symbol && rr[Symbol.iterator] || rr["@@iterator"];
        if (null != or) {
          var mr, xr, Vr, Zr, dr = [],
            Rr = !0,
            gr = !1;
          try {
            if (Vr = (or = or.call(rr)).next, 0 === Wr) {
              if (Object(or) !== or) return;
              Rr = !1
            } else
              for (; !(Rr = (mr = Vr.call(or)).done) && (dr.push(mr.value), dr.length !== Wr); Rr = !0);
          } catch (rr) {
            gr = !0, xr = rr
          } finally {
            try {
              if (!Rr && null != or.return && (Zr = or.return(), Object(Zr) !== Zr)) return
            } finally {
              if (gr) throw xr
            }
          }
          return dr
        }
      }(rr, Wr) || Ko(rr, Wr) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Eo(rr, Wr) {
      if (null == rr) return {};
      var or, mr, xr = function(rr, Wr) {
        if (null == rr) return {};
        var or = {};
        for (var mr in rr)
          if (Object.prototype.hasOwnProperty.call(rr, mr)) {
            if (Wr.indexOf(mr) >= 0) continue;
            or[mr] = rr[mr]
          } return or
      }(rr, Wr);
      if (Object.getOwnPropertySymbols) {
        var Vr = Object.getOwnPropertySymbols(rr);
        for (mr = 0; mr < Vr.length; mr++) or = Vr[mr], Wr.indexOf(or) >= 0 || Object.prototype.propertyIsEnumerable.call(rr, or) && (xr[or] = rr[or])
      }
      return xr
    }

    function Bo(rr, Wr) {
      for (var or = 0; or < Wr.length; or++) {
        var mr = Wr[or];
        mr.enumerable = mr.enumerable || !1, mr.configurable = !0, "value" in mr && (mr.writable = !0), Object.defineProperty(rr, Co(mr.key), mr)
      }
    }

    function No(rr, Wr, or) {
      return Wr = zo(Wr),
        function(rr, Wr) {
          if (Wr && ("object" === Xo(Wr) || "function" === typeof Wr)) return Wr;
          if (void 0 !== Wr) throw new TypeError("Derived constructors may only return object or undefined");
          return function(rr) {
            if (void 0 === rr) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return rr
          }(rr)
        }(rr, Uo() ? Reflect.construct(Wr, or || [], zo(rr).constructor) : Wr.apply(rr, or))
    }

    function Uo() {
      try {
        var rr = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (rr) {}
      return (Uo = function() {
        return !!rr
      })()
    }

    function zo(rr) {
      return zo = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(rr) {
        return rr.__proto__ || Object.getPrototypeOf(rr)
      }, zo(rr)
    }

    function Do(rr, Wr) {
      return Do = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(rr, Wr) {
        return rr.__proto__ = Wr, rr
      }, Do(rr, Wr)
    }

    function po(rr) {
      return function(rr) {
        if (Array.isArray(rr)) return Lo(rr)
      }(rr) || function(rr) {
        if ("undefined" !== typeof Symbol && null != rr[Symbol.iterator] || null != rr["@@iterator"]) return Array.from(rr)
      }(rr) || Ko(rr) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Ko(rr, Wr) {
      if (rr) {
        if ("string" === typeof rr) return Lo(rr, Wr);
        var or = Object.prototype.toString.call(rr).slice(8, -1);
        return "Object" === or && rr.constructor && (or = rr.constructor.name), "Map" === or || "Set" === or ? Array.from(rr) : "Arguments" === or || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(or) ? Lo(rr, Wr) : void 0
      }
    }

    function Lo(rr, Wr) {
      (null == Wr || Wr > rr.length) && (Wr = rr.length);
      for (var or = 0, mr = new Array(Wr); or < Wr; or++) mr[or] = rr[or];
      return mr
    }

    function Qo(rr, Wr) {
      var or = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var mr = Object.getOwnPropertySymbols(rr);
        Wr && (mr = mr.filter((function(Wr) {
          return Object.getOwnPropertyDescriptor(rr, Wr).enumerable
        }))), or.push.apply(or, mr)
      }
      return or
    }

    function Fo(rr) {
      for (var Wr = 1; Wr < arguments.length; Wr++) {
        var or = null != arguments[Wr] ? arguments[Wr] : {};
        Wr % 2 ? Qo(Object(or), !0).forEach((function(Wr) {
          ao(rr, Wr, or[Wr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(or)) : Qo(Object(or)).forEach((function(Wr) {
          Object.defineProperty(rr, Wr, Object.getOwnPropertyDescriptor(or, Wr))
        }))
      }
      return rr
    }

    function ao(rr, Wr, or) {
      return (Wr = Co(Wr)) in rr ? Object.defineProperty(rr, Wr, {
        value: or,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Wr] = or, rr
    }

    function Co(rr) {
      var Wr = function(rr, Wr) {
        if ("object" != Xo(rr) || !rr) return rr;
        var or = rr[Symbol.toPrimitive];
        if (void 0 !== or) {
          var mr = or.call(rr, Wr || "default");
          if ("object" != Xo(mr)) return mr;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Wr ? String : Number)(rr)
      }(rr, "string");
      return "symbol" == Xo(Wr) ? Wr : Wr + ""
    }
    var Ao = {
        xAxis: ["bottom", "top"],
        yAxis: ["left", "right"]
      },
      fo = {
        width: "100%",
        height: "100%"
      },
      wo = {
        x: 0,
        y: 0
      };

    function Oo(rr) {
      return rr
    }
    var ko = function(rr, Wr) {
      var or = Wr.graphicalItems,
        mr = Wr.dataStartIndex,
        xr = Wr.dataEndIndex,
        Vr = (null !== or && void 0 !== or ? or : []).reduce((function(rr, Wr) {
          var or = Wr.props.data;
          return or && or.length ? [].concat(po(rr), po(or)) : rr
        }), []);
      return Vr.length > 0 ? Vr : rr && rr.length && (0, fr.w)(mr) && (0, fr.w)(xr) ? rr.slice(mr, xr + 1) : []
    };

    function ho(rr) {
      return "number" === rr ? [0, "auto"] : void 0
    }
    var co = function(rr, Wr, or, mr) {
        var xr = rr.graphicalItems,
          Vr = rr.tooltipAxis,
          Zr = ko(Wr, rr);
        return or < 0 || !xr || !xr.length || or >= Zr.length ? null : xr.reduce((function(xr, dr) {
          var Rr, gr, Xr = null !== (Rr = dr.props.data) && void 0 !== Rr ? Rr : Wr;
          if (Xr && rr.dataStartIndex + rr.dataEndIndex !== 0 && rr.dataEndIndex - rr.dataStartIndex >= or && (Xr = Xr.slice(rr.dataStartIndex, rr.dataEndIndex + 1)), Vr.dataKey && !Vr.allowDuplicatedCategory) {
            var nr = void 0 === Xr ? Zr : Xr;
            gr = (0, fr.f)(nr, Vr.dataKey, mr)
          } else gr = Xr && Xr[or] || Zr[or];
          return gr ? [].concat(po(xr), [(0, Ar.T)(dr, gr)]) : xr
        }), [])
      },
      bo = function(rr, Wr, or, mr) {
        var xr = mr || {
            x: rr.chartX,
            y: rr.chartY
          },
          Vr = function(rr, Wr) {
            return "horizontal" === Wr ? rr.x : "vertical" === Wr ? rr.y : "centric" === Wr ? rr.angle : rr.radius
          }(xr, or),
          Zr = rr.orderedTooltipTicks,
          dr = rr.tooltipAxis,
          Rr = rr.tooltipTicks,
          gr = (0, Ar.e)(Vr, Zr, Rr, dr);
        if (gr >= 0 && Rr) {
          var Xr = Rr[gr] && Rr[gr].value,
            nr = co(rr, Wr, gr, Xr),
            Sr = function(rr, Wr, or, mr) {
              var xr = Wr.find((function(rr) {
                return rr && rr.index === or
              }));
              if (xr) {
                if ("horizontal" === rr) return {
                  x: xr.coordinate,
                  y: mr.y
                };
                if ("vertical" === rr) return {
                  x: mr.x,
                  y: xr.coordinate
                };
                if ("centric" === rr) {
                  var Vr = xr.coordinate,
                    Zr = mr.radius;
                  return Fo(Fo(Fo({}, mr), (0, wW.j)(mr.cx, mr.cy, Zr, Vr)), {}, {
                    angle: Vr,
                    radius: Zr
                  })
                }
                var dr = xr.coordinate,
                  Rr = mr.angle;
                return Fo(Fo(Fo({}, mr), (0, wW.j)(mr.cx, mr.cy, dr, Rr)), {}, {
                  angle: Rr,
                  radius: dr
                })
              }
              return wo
            }(or, Zr, gr, xr);
          return {
            activeTooltipIndex: gr,
            activeLabel: Xr,
            activePayload: nr,
            activeCoordinate: Sr
          }
        }
        return null
      },
      Go = function(rr, Wr) {
        var or = Wr.axes,
          mr = Wr.graphicalItems,
          xr = Wr.axisType,
          Zr = Wr.axisIdKey,
          dr = Wr.stackGroups,
          Rr = Wr.dataStartIndex,
          Xr = Wr.dataEndIndex,
          nr = rr.layout,
          Sr = rr.children,
          Er = rr.stackOffset,
          Br = (0, Ar.Z)(nr, xr);
        return or.reduce((function(Wr, or) {
          var Nr, Ur = void 0 !== or.type.defaultProps ? Fo(Fo({}, or.type.defaultProps), or.props) : or.props,
            zr = Ur.type,
            Dr = Ur.dataKey,
            pr = Ur.allowDataOverflow,
            Kr = Ur.allowDuplicatedCategory,
            Lr = Ur.scale,
            lr = Ur.ticks,
            Qr = Ur.includeHidden,
            Fr = Ur[Zr];
          if (Wr[Fr]) return Wr;
          var ar, Cr, wr, Or = ko(rr.data, {
              graphicalItems: mr.filter((function(rr) {
                var Wr;
                return (Zr in rr.props ? rr.props[Zr] : null === (Wr = rr.type.defaultProps) || void 0 === Wr ? void 0 : Wr[Zr]) === Fr
              })),
              dataStartIndex: Rr,
              dataEndIndex: Xr
            }),
            kr = Or.length;
          (function(rr, Wr, or) {
            if ("number" === or && !0 === Wr && Array.isArray(rr)) {
              var mr = null === rr || void 0 === rr ? void 0 : rr[0],
                xr = null === rr || void 0 === rr ? void 0 : rr[1];
              if (mr && xr && (0, fr.w)(mr) && (0, fr.w)(xr)) return !0
            }
            return !1
          })(Ur.domain, pr, zr) && (ar = (0, Ar.hb)(Ur.domain, null, pr), !Br || "number" !== zr && "auto" === Lr || (wr = (0, Ar.F)(Or, Dr, "category")));
          var hr = ho(zr);
          if (!ar || 0 === ar.length) {
            var cr, br = null !== (cr = Ur.domain) && void 0 !== cr ? cr : hr;
            if (Dr) {
              if (ar = (0, Ar.F)(Or, Dr, zr), "category" === zr && Br) {
                var Gr = (0, fr.n)(ar);
                Kr && Gr ? (Cr = ar, ar = gr()(0, kr)) : Kr || (ar = (0, Ar.ab)(br, ar, or).reduce((function(rr, Wr) {
                  return rr.indexOf(Wr) >= 0 ? rr : [].concat(po(rr), [Wr])
                }), []))
              } else if ("category" === zr) ar = Kr ? ar.filter((function(rr) {
                return "" !== rr && !Vr()(rr)
              })) : (0, Ar.ab)(br, ar, or).reduce((function(rr, Wr) {
                return rr.indexOf(Wr) >= 0 || "" === Wr || Vr()(Wr) ? rr : [].concat(po(rr), [Wr])
              }), []);
              else if ("number" === zr) {
                var tr = (0, Ar.db)(Or, mr.filter((function(rr) {
                  var Wr, or, mr = Zr in rr.props ? rr.props[Zr] : null === (Wr = rr.type.defaultProps) || void 0 === Wr ? void 0 : Wr[Zr],
                    xr = "hide" in rr.props ? rr.props.hide : null === (or = rr.type.defaultProps) || void 0 === or ? void 0 : or.hide;
                  return mr === Fr && (Qr || !xr)
                })), Dr, xr, nr);
                tr && (ar = tr)
              }!Br || "number" !== zr && "auto" === Lr || (wr = (0, Ar.F)(Or, Dr, "category"))
            } else ar = Br ? gr()(0, kr) : dr && dr[Fr] && dr[Fr].hasStack && "number" === zr ? "expand" === Er ? [0, 1] : (0, Ar.I)(dr[Fr].stackGroups, Rr, Xr) : (0, Ar.G)(Or, mr.filter((function(rr) {
              var Wr = Zr in rr.props ? rr.props[Zr] : rr.type.defaultProps[Zr],
                or = "hide" in rr.props ? rr.props.hide : rr.type.defaultProps.hide;
              return Wr === Fr && (Qr || !or)
            })), zr, nr, !0);
            if ("number" === zr) ar = fW(Sr, ar, Fr, xr, lr), br && (ar = (0, Ar.hb)(br, ar, pr));
            else if ("category" === zr && br) {
              var er = br;
              ar.every((function(rr) {
                return er.indexOf(rr) >= 0
              })) && (ar = er)
            }
          }
          return Fo(Fo({}, Wr), {}, ao({}, Fr, Fo(Fo({}, Ur), {}, {
            axisType: xr,
            domain: ar,
            categoricalDomain: wr,
            duplicateDomain: Cr,
            originalDomain: null !== (Nr = Ur.domain) && void 0 !== Nr ? Nr : hr,
            isCategorical: Br,
            layout: nr
          })))
        }), {})
      },
      to = function(rr, Wr) {
        var or = Wr.axisType,
          mr = void 0 === or ? "xAxis" : or,
          xr = Wr.AxisComp,
          Vr = Wr.graphicalItems,
          Zr = Wr.stackGroups,
          dr = Wr.dataStartIndex,
          Rr = Wr.dataEndIndex,
          Xr = rr.children,
          Sr = "".concat(mr, "Id"),
          Er = (0, Fr.g)(Xr, xr),
          Br = {};
        return Er && Er.length ? Br = Go(rr, {
          axes: Er,
          graphicalItems: Vr,
          axisType: mr,
          axisIdKey: Sr,
          stackGroups: Zr,
          dataStartIndex: dr,
          dataEndIndex: Rr
        }) : Vr && Vr.length && (Br = function(rr, Wr) {
          var or = Wr.graphicalItems,
            mr = Wr.Axis,
            xr = Wr.axisType,
            Vr = Wr.axisIdKey,
            Zr = Wr.stackGroups,
            dr = Wr.dataStartIndex,
            Rr = Wr.dataEndIndex,
            Xr = rr.layout,
            Sr = rr.children,
            Er = ko(rr.data, {
              graphicalItems: or,
              dataStartIndex: dr,
              dataEndIndex: Rr
            }),
            Br = Er.length,
            Nr = (0, Ar.Z)(Xr, xr),
            Ur = -1;
          return or.reduce((function(rr, Wr) {
            var zr, Dr = (void 0 !== Wr.type.defaultProps ? Fo(Fo({}, Wr.type.defaultProps), Wr.props) : Wr.props)[Vr],
              pr = ho("number");
            return rr[Dr] ? rr : (Ur++, Nr ? zr = gr()(0, Br) : Zr && Zr[Dr] && Zr[Dr].hasStack ? (zr = (0, Ar.I)(Zr[Dr].stackGroups, dr, Rr), zr = fW(Sr, zr, Dr, xr)) : (zr = (0, Ar.hb)(pr, (0, Ar.G)(Er, or.filter((function(rr) {
              var Wr, or, mr = Vr in rr.props ? rr.props[Vr] : null === (Wr = rr.type.defaultProps) || void 0 === Wr ? void 0 : Wr[Vr],
                xr = "hide" in rr.props ? rr.props.hide : null === (or = rr.type.defaultProps) || void 0 === or ? void 0 : or.hide;
              return mr === Dr && !xr
            })), "number", Xr), mr.defaultProps.allowDataOverflow), zr = fW(Sr, zr, Dr, xr)), Fo(Fo({}, rr), {}, ao({}, Dr, Fo(Fo({
              axisType: xr
            }, mr.defaultProps), {}, {
              hide: !0,
              orientation: nr()(Ao, "".concat(xr, ".").concat(Ur % 2), null),
              domain: zr,
              originalDomain: pr,
              isCategorical: Nr,
              layout: Xr
            }))))
          }), {})
        }(rr, {
          Axis: xr,
          graphicalItems: Vr,
          axisType: mr,
          axisIdKey: Sr,
          stackGroups: Zr,
          dataStartIndex: dr,
          dataEndIndex: Rr
        })), Br
      },
      eo = function(rr) {
        var Wr = rr.children,
          or = rr.defaultShowTooltip,
          mr = (0, Fr.j)(Wr, Yr),
          xr = 0,
          Vr = 0;
        return rr.data && 0 !== rr.data.length && (Vr = rr.data.length - 1), mr && mr.props && (mr.props.startIndex >= 0 && (xr = mr.props.startIndex), mr.props.endIndex >= 0 && (Vr = mr.props.endIndex)), {
          chartX: 0,
          chartY: 0,
          dataStartIndex: xr,
          dataEndIndex: Vr,
          activeTooltipIndex: -1,
          isTooltipActive: Boolean(or)
        }
      },
      Io = function(rr) {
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
      vo = function(rr, Wr) {
        return "xAxis" === Wr ? rr[Wr].width : "yAxis" === Wr ? rr[Wr].height : void 0
      },
      Mo = function(rr) {
        var Wr = rr.chartName,
          or = rr.GraphicalChild,
          xr = rr.defaultTooltipEventType,
          Zr = void 0 === xr ? "axis" : xr,
          Rr = rr.validateTooltipEventTypes,
          gr = void 0 === Rr ? ["axis"] : Rr,
          Xr = rr.axisComponents,
          Sr = rr.legendContent,
          Br = rr.formatAxisMap,
          ar = rr.defaultProps,
          Cr = function(rr, Wr) {
            var or = Wr.graphicalItems,
              mr = Wr.stackGroups,
              xr = Wr.offset,
              Zr = Wr.updateId,
              dr = Wr.dataStartIndex,
              Rr = Wr.dataEndIndex,
              gr = rr.barSize,
              nr = rr.layout,
              Sr = rr.barGap,
              Er = rr.barCategoryGap,
              Br = rr.maxBarSize,
              Nr = Io(nr),
              Ur = Nr.numericAxisName,
              Dr = Nr.cateAxisName,
              pr = function(rr) {
                return !(!rr || !rr.length) && rr.some((function(rr) {
                  var Wr = (0, Fr.m)(rr && rr.type);
                  return Wr && Wr.indexOf("Bar") >= 0
                }))
              }(or),
              Kr = [];
            return or.forEach((function(or, Nr) {
              var Lr = ko(rr.data, {
                  graphicalItems: [or],
                  dataStartIndex: dr,
                  dataEndIndex: Rr
                }),
                lr = void 0 !== or.type.defaultProps ? Fo(Fo({}, or.type.defaultProps), or.props) : or.props,
                Qr = lr.dataKey,
                ar = lr.maxBarSize,
                Cr = lr["".concat(Ur, "Id")],
                fr = lr["".concat(Dr, "Id")],
                wr = Xr.reduce((function(rr, or) {
                  var mr = Wr["".concat(or.axisType, "Map")],
                    xr = lr["".concat(or.axisType, "Id")];
                  mr && mr[xr] || "zAxis" === or.axisType || (0, zr.d)(!1);
                  var Vr = mr[xr];
                  return Fo(Fo({}, rr), {}, ao(ao({}, or.axisType, Vr), "".concat(or.axisType, "Ticks"), (0, Ar.R)(Vr)))
                }), {}),
                Or = wr[Dr],
                kr = wr["".concat(Dr, "Ticks")],
                hr = mr && mr[Cr] && mr[Cr].hasStack && (0, Ar.O)(or, mr[Cr].stackGroups),
                cr = (0, Fr.m)(or.type).indexOf("Bar") >= 0,
                br = (0, Ar.s)(Or, kr),
                Gr = [],
                tr = pr && (0, Ar.w)({
                  barSize: gr,
                  stackGroups: mr,
                  totalSize: vo(wr, Dr)
                });
              if (cr) {
                var er, Ir, vr = Vr()(ar) ? Br : ar,
                  Mr = null !== (er = null !== (Ir = (0, Ar.s)(Or, kr, !0)) && void 0 !== Ir ? Ir : vr) && void 0 !== er ? er : 0;
                Gr = (0, Ar.v)({
                  barGap: Sr,
                  barCategoryGap: Er,
                  bandSize: Mr !== br ? Mr : br,
                  sizeList: tr[fr],
                  maxBarSize: vr
                }), Mr !== br && (Gr = Gr.map((function(rr) {
                  return Fo(Fo({}, rr), {}, {
                    position: Fo(Fo({}, rr.position), {}, {
                      offset: rr.position.offset - Mr / 2
                    })
                  })
                })))
              }
              var Jr = or && or.type && or.type.getComposedData;
              Jr && Kr.push({
                props: Fo(Fo({}, Jr(Fo(Fo({}, wr), {}, {
                  displayedData: Lr,
                  props: rr,
                  dataKey: Qr,
                  item: or,
                  bandSize: br,
                  barPosition: Gr,
                  offset: xr,
                  stackedData: hr,
                  layout: nr,
                  dataStartIndex: dr,
                  dataEndIndex: Rr
                }))), {}, ao(ao(ao({
                  key: or.key || "item-".concat(Nr)
                }, Ur, wr[Ur]), Dr, wr[Dr]), "animationId", Zr)),
                childIndex: (0, Fr.w)(or, rr.children),
                item: or
              })
            })), Kr
          },
          wr = function(rr, mr) {
            var xr = rr.props,
              Vr = rr.dataStartIndex,
              Zr = rr.dataEndIndex,
              dr = rr.updateId;
            if (!(0, Fr.C)({
                props: xr
              })) return null;
            var Rr = xr.children,
              gr = xr.layout,
              Sr = xr.stackOffset,
              Nr = xr.data,
              Ur = xr.reverseStackOrder,
              zr = Io(gr),
              Dr = zr.numericAxisName,
              pr = zr.cateAxisName,
              Kr = (0, Fr.g)(Rr, or),
              lr = (0, Ar.M)(Nr, Kr, "".concat(Dr, "Id"), "".concat(pr, "Id"), Sr, Ur),
              Qr = Xr.reduce((function(rr, Wr) {
                var or = "".concat(Wr.axisType, "Map");
                return Fo(Fo({}, rr), {}, ao({}, or, to(xr, Fo(Fo({}, Wr), {}, {
                  graphicalItems: Kr,
                  stackGroups: Wr.axisType === Dr && lr,
                  dataStartIndex: Vr,
                  dataEndIndex: Zr
                }))))
              }), {}),
              ar = function(rr, Wr) {
                var or = rr.props,
                  mr = rr.graphicalItems,
                  xr = rr.xAxisMap,
                  Vr = void 0 === xr ? {} : xr,
                  Zr = rr.yAxisMap,
                  dr = void 0 === Zr ? {} : Zr,
                  Rr = or.width,
                  gr = or.height,
                  Xr = or.children,
                  Sr = or.margin || {},
                  Er = (0, Fr.j)(Xr, Yr),
                  Br = (0, Fr.j)(Xr, Lr.c),
                  Nr = Object.keys(dr).reduce((function(rr, Wr) {
                    var or = dr[Wr],
                      mr = or.orientation;
                    return or.mirror || or.hide ? rr : Fo(Fo({}, rr), {}, ao({}, mr, rr[mr] + or.width))
                  }), {
                    left: Sr.left || 0,
                    right: Sr.right || 0
                  }),
                  Ur = Object.keys(Vr).reduce((function(rr, Wr) {
                    var or = Vr[Wr],
                      mr = or.orientation;
                    return or.mirror || or.hide ? rr : Fo(Fo({}, rr), {}, ao({}, mr, nr()(rr, "".concat(mr)) + or.height))
                  }), {
                    top: Sr.top || 0,
                    bottom: Sr.bottom || 0
                  }),
                  zr = Fo(Fo({}, Ur), Nr),
                  Dr = zr.bottom;
                Er && (zr.bottom += Er.props.height || Yr.defaultProps.height), Br && Wr && (zr = (0, Ar.b)(zr, mr, or, Wr));
                var pr = Rr - zr.left - zr.right,
                  Kr = gr - zr.top - zr.bottom;
                return Fo(Fo({
                  brushBottom: Dr
                }, zr), {}, {
                  width: Math.max(pr, 0),
                  height: Math.max(Kr, 0)
                })
              }(Fo(Fo({}, Qr), {}, {
                props: xr,
                graphicalItems: Kr
              }), null === mr || void 0 === mr ? void 0 : mr.legendBBox);
            Object.keys(Qr).forEach((function(rr) {
              Qr[rr] = Br(xr, Qr[rr], ar, rr.replace("Map", ""), Wr)
            }));
            var wr = function(rr) {
                var Wr = (0, fr.h)(rr),
                  or = (0, Ar.R)(Wr, !1, !0);
                return {
                  tooltipTicks: or,
                  orderedTooltipTicks: Er()(or, (function(rr) {
                    return rr.coordinate
                  })),
                  tooltipAxis: Wr,
                  tooltipAxisBandSize: (0, Ar.s)(Wr, or)
                }
              }(Qr["".concat(pr, "Map")]),
              Or = Cr(xr, Fo(Fo({}, Qr), {}, {
                dataStartIndex: Vr,
                dataEndIndex: Zr,
                updateId: dr,
                graphicalItems: Kr,
                stackGroups: lr,
                offset: ar
              }));
            return Fo(Fo({
              formattedGraphicalItems: Or,
              graphicalItems: Kr,
              offset: ar,
              stackGroups: lr
            }, wr), Qr)
          },
          Or = function(rr) {
            function or(rr) {
              var xr, Zr, Rr;
              return function(rr, Wr) {
                if (!(rr instanceof Wr)) throw new TypeError("Cannot call a class as a function")
              }(this, or), ao(Rr = No(this, or, [rr]), "eventEmitterSymbol", Symbol("rechartsEventEmitter")), ao(Rr, "accessibilityManager", new vW), ao(Rr, "handleLegendBBoxUpdate", (function(rr) {
                if (rr) {
                  var Wr = Rr.state,
                    or = Wr.dataStartIndex,
                    mr = Wr.dataEndIndex,
                    xr = Wr.updateId;
                  Rr.setState(Fo({
                    legendBBox: rr
                  }, wr({
                    props: Rr.props,
                    dataStartIndex: or,
                    dataEndIndex: mr,
                    updateId: xr
                  }, Fo(Fo({}, Rr.state), {}, {
                    legendBBox: rr
                  }))))
                }
              })), ao(Rr, "handleReceiveSyncEvent", (function(rr, Wr, or) {
                if (Rr.props.syncId === rr) {
                  if (or === Rr.eventEmitterSymbol && "function" !== typeof Rr.props.syncMethod) return;
                  Rr.applySyncEvent(Wr)
                }
              })), ao(Rr, "handleBrushChange", (function(rr) {
                var Wr = rr.startIndex,
                  or = rr.endIndex;
                if (Wr !== Rr.state.dataStartIndex || or !== Rr.state.dataEndIndex) {
                  var mr = Rr.state.updateId;
                  Rr.setState((function() {
                    return Fo({
                      dataStartIndex: Wr,
                      dataEndIndex: or
                    }, wr({
                      props: Rr.props,
                      dataStartIndex: Wr,
                      dataEndIndex: or,
                      updateId: mr
                    }, Rr.state))
                  })), Rr.triggerSyncEvent({
                    dataStartIndex: Wr,
                    dataEndIndex: or
                  })
                }
              })), ao(Rr, "handleMouseEnter", (function(rr) {
                var Wr = Rr.getMouseInfo(rr);
                if (Wr) {
                  var or = Fo(Fo({}, Wr), {}, {
                    isTooltipActive: !0
                  });
                  Rr.setState(or), Rr.triggerSyncEvent(or);
                  var mr = Rr.props.onMouseEnter;
                  dr()(mr) && mr(or, rr)
                }
              })), ao(Rr, "triggeredAfterMouseMove", (function(rr) {
                var Wr = Rr.getMouseInfo(rr),
                  or = Wr ? Fo(Fo({}, Wr), {}, {
                    isTooltipActive: !0
                  }) : {
                    isTooltipActive: !1
                  };
                Rr.setState(or), Rr.triggerSyncEvent(or);
                var mr = Rr.props.onMouseMove;
                dr()(mr) && mr(or, rr)
              })), ao(Rr, "handleItemMouseEnter", (function(rr) {
                Rr.setState((function() {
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
              })), ao(Rr, "handleItemMouseLeave", (function() {
                Rr.setState((function() {
                  return {
                    isTooltipActive: !1
                  }
                }))
              })), ao(Rr, "handleMouseMove", (function(rr) {
                rr.persist(), Rr.throttleTriggeredAfterMouseMove(rr)
              })), ao(Rr, "handleMouseLeave", (function(rr) {
                Rr.throttleTriggeredAfterMouseMove.cancel();
                var Wr = {
                  isTooltipActive: !1
                };
                Rr.setState(Wr), Rr.triggerSyncEvent(Wr);
                var or = Rr.props.onMouseLeave;
                dr()(or) && or(Wr, rr)
              })), ao(Rr, "handleOuterEvent", (function(rr) {
                var Wr, or = (0, Fr.o)(rr),
                  mr = nr()(Rr.props, "".concat(or));
                or && dr()(mr) && mr(null !== (Wr = /.*touch.*/i.test(or) ? Rr.getMouseInfo(rr.changedTouches[0]) : Rr.getMouseInfo(rr)) && void 0 !== Wr ? Wr : {}, rr)
              })), ao(Rr, "handleClick", (function(rr) {
                var Wr = Rr.getMouseInfo(rr);
                if (Wr) {
                  var or = Fo(Fo({}, Wr), {}, {
                    isTooltipActive: !0
                  });
                  Rr.setState(or), Rr.triggerSyncEvent(or);
                  var mr = Rr.props.onClick;
                  dr()(mr) && mr(or, rr)
                }
              })), ao(Rr, "handleMouseDown", (function(rr) {
                var Wr = Rr.props.onMouseDown;
                dr()(Wr) && Wr(Rr.getMouseInfo(rr), rr)
              })), ao(Rr, "handleMouseUp", (function(rr) {
                var Wr = Rr.props.onMouseUp;
                dr()(Wr) && Wr(Rr.getMouseInfo(rr), rr)
              })), ao(Rr, "handleTouchMove", (function(rr) {
                null != rr.changedTouches && rr.changedTouches.length > 0 && Rr.throttleTriggeredAfterMouseMove(rr.changedTouches[0])
              })), ao(Rr, "handleTouchStart", (function(rr) {
                null != rr.changedTouches && rr.changedTouches.length > 0 && Rr.handleMouseDown(rr.changedTouches[0])
              })), ao(Rr, "handleTouchEnd", (function(rr) {
                null != rr.changedTouches && rr.changedTouches.length > 0 && Rr.handleMouseUp(rr.changedTouches[0])
              })), ao(Rr, "handleDoubleClick", (function(rr) {
                var Wr = Rr.props.onDoubleClick;
                dr()(Wr) && Wr(Rr.getMouseInfo(rr), rr)
              })), ao(Rr, "handleContextMenu", (function(rr) {
                var Wr = Rr.props.onContextMenu;
                dr()(Wr) && Wr(Rr.getMouseInfo(rr), rr)
              })), ao(Rr, "triggerSyncEvent", (function(rr) {
                void 0 !== Rr.props.syncId && hW.emit(cW, Rr.props.syncId, rr, Rr.eventEmitterSymbol)
              })), ao(Rr, "applySyncEvent", (function(rr) {
                var Wr = Rr.props,
                  or = Wr.layout,
                  mr = Wr.syncMethod,
                  xr = Rr.state.updateId,
                  Vr = rr.dataStartIndex,
                  Zr = rr.dataEndIndex;
                if (void 0 !== rr.dataStartIndex || void 0 !== rr.dataEndIndex) Rr.setState(Fo({
                  dataStartIndex: Vr,
                  dataEndIndex: Zr
                }, wr({
                  props: Rr.props,
                  dataStartIndex: Vr,
                  dataEndIndex: Zr,
                  updateId: xr
                }, Rr.state)));
                else if (void 0 !== rr.activeTooltipIndex) {
                  var dr = rr.chartX,
                    gr = rr.chartY,
                    Xr = rr.activeTooltipIndex,
                    nr = Rr.state,
                    Sr = nr.offset,
                    Er = nr.tooltipTicks;
                  if (!Sr) return;
                  if ("function" === typeof mr) Xr = mr(Er, rr);
                  else if ("value" === mr) {
                    Xr = -1;
                    for (var Br = 0; Br < Er.length; Br++)
                      if (Er[Br].value === rr.activeLabel) {
                        Xr = Br;
                        break
                      }
                  }
                  var Nr = Fo(Fo({}, Sr), {}, {
                      x: Sr.left,
                      y: Sr.top
                    }),
                    Ur = Math.min(dr, Nr.x + Nr.width),
                    zr = Math.min(gr, Nr.y + Nr.height),
                    Dr = Er[Xr] && Er[Xr].value,
                    pr = co(Rr.state, Rr.props.data, Xr),
                    Kr = Er[Xr] ? {
                      x: "horizontal" === or ? Er[Xr].coordinate : Ur,
                      y: "horizontal" === or ? zr : Er[Xr].coordinate
                    } : wo;
                  Rr.setState(Fo(Fo({}, rr), {}, {
                    activeLabel: Dr,
                    activeCoordinate: Kr,
                    activePayload: pr,
                    activeTooltipIndex: Xr
                  }))
                } else Rr.setState(rr)
              })), ao(Rr, "renderCursor", (function(rr) {
                var or, xr = Rr.state,
                  Vr = xr.isTooltipActive,
                  Zr = xr.activeCoordinate,
                  dr = xr.activePayload,
                  gr = xr.offset,
                  Xr = xr.activeTooltipIndex,
                  nr = xr.tooltipAxisBandSize,
                  Sr = Rr.getTooltipEventType(),
                  Er = null !== (or = rr.props.active) && void 0 !== or ? or : Vr,
                  Br = Rr.props.layout,
                  Nr = rr.key || "_recharts-cursor";
                return mr.createElement(Vo, {
                  key: Nr,
                  activeCoordinate: Zr,
                  activePayload: dr,
                  activeTooltipIndex: Xr,
                  chartName: Wr,
                  element: rr,
                  isActive: Er,
                  layout: Br,
                  offset: gr,
                  tooltipAxisBandSize: nr,
                  tooltipEventType: Sr
                })
              })), ao(Rr, "renderPolarAxis", (function(rr, Wr, or) {
                var xr = nr()(rr, "type.axisType"),
                  Vr = nr()(Rr.state, "".concat(xr, "Map")),
                  Zr = rr.type.defaultProps,
                  dr = void 0 !== Zr ? Fo(Fo({}, Zr), rr.props) : rr.props,
                  gr = Vr && Vr[dr["".concat(xr, "Id")]];
                return (0, mr.cloneElement)(rr, Fo(Fo({}, gr), {}, {
                  className: (0, Ur.d)(xr, gr.className),
                  key: rr.key || "".concat(Wr, "-").concat(or),
                  ticks: (0, Ar.R)(gr, !0)
                }))
              })), ao(Rr, "renderPolarGrid", (function(rr) {
                var Wr = rr.props,
                  or = Wr.radialLines,
                  xr = Wr.polarAngles,
                  Vr = Wr.polarRadius,
                  Zr = Rr.state,
                  dr = Zr.radiusAxisMap,
                  gr = Zr.angleAxisMap,
                  Xr = (0, fr.h)(dr),
                  nr = (0, fr.h)(gr),
                  Sr = nr.cx,
                  Er = nr.cy,
                  Br = nr.innerRadius,
                  Nr = nr.outerRadius;
                return (0, mr.cloneElement)(rr, {
                  polarAngles: Array.isArray(xr) ? xr : (0, Ar.R)(nr, !0).map((function(rr) {
                    return rr.coordinate
                  })),
                  polarRadius: Array.isArray(Vr) ? Vr : (0, Ar.R)(Xr, !0).map((function(rr) {
                    return rr.coordinate
                  })),
                  cx: Sr,
                  cy: Er,
                  innerRadius: Br,
                  outerRadius: Nr,
                  key: rr.key || "polar-grid",
                  radialLines: or
                })
              })), ao(Rr, "renderLegend", (function() {
                var rr = Rr.state.formattedGraphicalItems,
                  Wr = Rr.props,
                  or = Wr.children,
                  xr = Wr.width,
                  Vr = Wr.height,
                  Zr = Rr.props.margin || {},
                  dr = xr - (Zr.left || 0) - (Zr.right || 0),
                  gr = (0, yr.e)({
                    children: or,
                    formattedGraphicalItems: rr,
                    legendWidth: dr,
                    legendContent: Sr
                  });
                if (!gr) return null;
                var Xr = gr.item,
                  nr = Eo(gr, Ro);
                return (0, mr.cloneElement)(Xr, Fo(Fo({}, nr), {}, {
                  chartWidth: xr,
                  chartHeight: Vr,
                  margin: Zr,
                  onBBoxUpdate: Rr.handleLegendBBoxUpdate
                }))
              })), ao(Rr, "renderTooltip", (function() {
                var rr, Wr = Rr.props,
                  or = Wr.children,
                  xr = Wr.accessibilityLayer,
                  Vr = (0, Fr.j)(or, Kr.e);
                if (!Vr) return null;
                var Zr = Rr.state,
                  dr = Zr.isTooltipActive,
                  gr = Zr.activeCoordinate,
                  Xr = Zr.activePayload,
                  nr = Zr.activeLabel,
                  Sr = Zr.offset,
                  Er = null !== (rr = Vr.props.active) && void 0 !== rr ? rr : dr;
                return (0, mr.cloneElement)(Vr, {
                  viewBox: Fo(Fo({}, Sr), {}, {
                    x: Sr.left,
                    y: Sr.top
                  }),
                  active: Er,
                  label: nr,
                  payload: Er ? Xr : [],
                  coordinate: gr,
                  accessibilityLayer: xr
                })
              })), ao(Rr, "renderBrush", (function(rr) {
                var Wr = Rr.props,
                  or = Wr.margin,
                  xr = Wr.data,
                  Vr = Rr.state,
                  Zr = Vr.offset,
                  dr = Vr.dataStartIndex,
                  gr = Vr.dataEndIndex,
                  Xr = Vr.updateId;
                return (0, mr.cloneElement)(rr, {
                  key: rr.key || "_recharts-brush",
                  onChange: (0, Ar.l)(Rr.handleBrushChange, rr.props.onChange),
                  data: xr,
                  x: (0, fr.w)(rr.props.x) ? rr.props.x : Zr.left,
                  y: (0, fr.w)(rr.props.y) ? rr.props.y : Zr.top + Zr.height + Zr.brushBottom - (or.bottom || 0),
                  width: (0, fr.w)(rr.props.width) ? rr.props.width : Zr.width,
                  startIndex: dr,
                  endIndex: gr,
                  updateId: "brush-".concat(Xr)
                })
              })), ao(Rr, "renderReferenceElement", (function(rr, Wr, or) {
                if (!rr) return null;
                var xr = Rr.clipPathId,
                  Vr = Rr.state,
                  Zr = Vr.xAxisMap,
                  dr = Vr.yAxisMap,
                  gr = Vr.offset,
                  Xr = rr.type.defaultProps || {},
                  nr = rr.props,
                  Sr = nr.xAxisId,
                  Er = void 0 === Sr ? Xr.xAxisId : Sr,
                  Br = nr.yAxisId,
                  Nr = void 0 === Br ? Xr.yAxisId : Br;
                return (0, mr.cloneElement)(rr, {
                  key: rr.key || "".concat(Wr, "-").concat(or),
                  xAxis: Zr[Er],
                  yAxis: dr[Nr],
                  viewBox: {
                    x: gr.left,
                    y: gr.top,
                    width: gr.width,
                    height: gr.height
                  },
                  clipPathId: xr
                })
              })), ao(Rr, "renderActivePoints", (function(rr) {
                var Wr = rr.item,
                  mr = rr.activePoint,
                  xr = rr.basePoint,
                  Vr = rr.childIndex,
                  Zr = rr.isRange,
                  dr = [],
                  Rr = Wr.props.key,
                  gr = void 0 !== Wr.item.type.defaultProps ? Fo(Fo({}, Wr.item.type.defaultProps), Wr.item.props) : Wr.item.props,
                  Xr = gr.activeDot,
                  nr = Fo(Fo({
                    index: Vr,
                    dataKey: gr.dataKey,
                    cx: mr.x,
                    cy: mr.y,
                    r: 4,
                    fill: (0, Ar.J)(Wr.item),
                    strokeWidth: 2,
                    stroke: "#fff",
                    payload: mr.payload,
                    value: mr.value
                  }, (0, Fr.c)(Xr, !1)), (0, bW.n)(Xr));
                return dr.push(or.renderActiveDot(Xr, nr, "".concat(Rr, "-activePoint-").concat(Vr))), xr ? dr.push(or.renderActiveDot(Xr, Fo(Fo({}, nr), {}, {
                  cx: xr.x,
                  cy: xr.y
                }), "".concat(Rr, "-basePoint-").concat(Vr))) : Zr && dr.push(null), dr
              })), ao(Rr, "renderGraphicChild", (function(rr, Wr, or) {
                var xr = Rr.filterFormatItem(rr, Wr, or);
                if (!xr) return null;
                var Zr = Rr.getTooltipEventType(),
                  dr = Rr.state,
                  gr = dr.isTooltipActive,
                  Xr = dr.tooltipAxis,
                  nr = dr.activeTooltipIndex,
                  Sr = dr.activeLabel,
                  Er = Rr.props.children,
                  Br = (0, Fr.j)(Er, Kr.e),
                  Nr = xr.props,
                  Ur = Nr.points,
                  zr = Nr.isRange,
                  Dr = Nr.baseLine,
                  pr = void 0 !== xr.item.type.defaultProps ? Fo(Fo({}, xr.item.type.defaultProps), xr.item.props) : xr.item.props,
                  Lr = pr.activeDot,
                  lr = pr.hide,
                  Qr = pr.activeBar,
                  ar = pr.activeShape,
                  Cr = Boolean(!lr && gr && Br && (Lr || Qr || ar)),
                  wr = {};
                "axis" !== Zr && Br && "click" === Br.props.trigger ? wr = {
                  onClick: (0, Ar.l)(Rr.handleItemMouseEnter, rr.props.onClick)
                } : "axis" !== Zr && (wr = {
                  onMouseLeave: (0, Ar.l)(Rr.handleItemMouseLeave, rr.props.onMouseLeave),
                  onMouseEnter: (0, Ar.l)(Rr.handleItemMouseEnter, rr.props.onMouseEnter)
                });
                var Or = (0, mr.cloneElement)(rr, Fo(Fo({}, xr.props), wr));
                if (Cr) {
                  if (!(nr >= 0)) {
                    var kr, hr = (null !== (kr = Rr.getItemByXY(Rr.state.activeCoordinate)) && void 0 !== kr ? kr : {
                        graphicalItem: Or
                      }).graphicalItem,
                      cr = hr.item,
                      br = void 0 === cr ? rr : cr,
                      Gr = hr.childIndex,
                      tr = Fo(Fo(Fo({}, xr.props), wr), {}, {
                        activeIndex: Gr
                      });
                    return [(0, mr.cloneElement)(br, tr), null, null]
                  }
                  var er, Ir;
                  if (Xr.dataKey && !Xr.allowDuplicatedCategory) {
                    var vr = "function" === typeof Xr.dataKey ? function(rr) {
                      return "function" === typeof Xr.dataKey ? Xr.dataKey(rr.payload) : null
                    } : "payload.".concat(Xr.dataKey.toString());
                    er = (0, fr.f)(Ur, vr, Sr), Ir = zr && Dr && (0, fr.f)(Dr, vr, Sr)
                  } else er = null === Ur || void 0 === Ur ? void 0 : Ur[nr], Ir = zr && Dr && Dr[nr];
                  if (ar || Qr) {
                    var Mr = void 0 !== rr.props.activeIndex ? rr.props.activeIndex : nr;
                    return [(0, mr.cloneElement)(rr, Fo(Fo(Fo({}, xr.props), wr), {}, {
                      activeIndex: Mr
                    })), null, null]
                  }
                  if (!Vr()(er)) return [Or].concat(po(Rr.renderActivePoints({
                    item: xr,
                    activePoint: er,
                    basePoint: Ir,
                    childIndex: nr,
                    isRange: zr
                  })))
                }
                return zr ? [Or, null, null] : [Or, null]
              })), ao(Rr, "renderCustomized", (function(rr, Wr, or) {
                return (0, mr.cloneElement)(rr, Fo(Fo({
                  key: "recharts-customized-".concat(or)
                }, Rr.props), Rr.state))
              })), ao(Rr, "renderMap", {
                CartesianGrid: {
                  handler: Oo,
                  once: !0
                },
                ReferenceArea: {
                  handler: Rr.renderReferenceElement
                },
                ReferenceLine: {
                  handler: Oo
                },
                ReferenceDot: {
                  handler: Rr.renderReferenceElement
                },
                XAxis: {
                  handler: Oo
                },
                YAxis: {
                  handler: Oo
                },
                Brush: {
                  handler: Rr.renderBrush,
                  once: !0
                },
                Bar: {
                  handler: Rr.renderGraphicChild
                },
                Line: {
                  handler: Rr.renderGraphicChild
                },
                Area: {
                  handler: Rr.renderGraphicChild
                },
                Radar: {
                  handler: Rr.renderGraphicChild
                },
                RadialBar: {
                  handler: Rr.renderGraphicChild
                },
                Scatter: {
                  handler: Rr.renderGraphicChild
                },
                Pie: {
                  handler: Rr.renderGraphicChild
                },
                Funnel: {
                  handler: Rr.renderGraphicChild
                },
                Tooltip: {
                  handler: Rr.renderCursor,
                  once: !0
                },
                PolarGrid: {
                  handler: Rr.renderPolarGrid,
                  once: !0
                },
                PolarAngleAxis: {
                  handler: Rr.renderPolarAxis
                },
                PolarRadiusAxis: {
                  handler: Rr.renderPolarAxis
                },
                Customized: {
                  handler: Rr.renderCustomized
                }
              }), Rr.clipPathId = "".concat(null !== (xr = rr.id) && void 0 !== xr ? xr : (0, fr.B)("recharts"), "-clip"), Rr.throttleTriggeredAfterMouseMove = Nr()(Rr.triggeredAfterMouseMove, null !== (Zr = rr.throttleDelay) && void 0 !== Zr ? Zr : 1e3 / 60), Rr.state = {}, Rr
            }
            return function(rr, Wr) {
              if ("function" !== typeof Wr && null !== Wr) throw new TypeError("Super expression must either be null or a function");
              rr.prototype = Object.create(Wr && Wr.prototype, {
                constructor: {
                  value: rr,
                  writable: !0,
                  configurable: !0
                }
              }), Object.defineProperty(rr, "prototype", {
                writable: !1
              }), Wr && Do(rr, Wr)
            }(or, rr), xr = or, Rr = [{
              key: "componentDidMount",
              value: function() {
                var rr, Wr;
                this.addListener(), this.accessibilityManager.setDetails({
                  container: this.container,
                  offset: {
                    left: null !== (rr = this.props.margin.left) && void 0 !== rr ? rr : 0,
                    top: null !== (Wr = this.props.margin.top) && void 0 !== Wr ? Wr : 0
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
                  Wr = rr.children,
                  or = rr.data,
                  mr = rr.height,
                  xr = rr.layout,
                  Vr = (0, Fr.j)(Wr, Kr.e);
                if (Vr) {
                  var Zr = Vr.props.defaultIndex;
                  if (!("number" !== typeof Zr || Zr < 0 || Zr > this.state.tooltipTicks.length - 1)) {
                    var dr = this.state.tooltipTicks[Zr] && this.state.tooltipTicks[Zr].value,
                      Rr = co(this.state, or, Zr, dr),
                      gr = this.state.tooltipTicks[Zr].coordinate,
                      Xr = (this.state.offset.top + mr) / 2,
                      nr = "horizontal" === xr ? {
                        x: gr,
                        y: Xr
                      } : {
                        y: gr,
                        x: Xr
                      },
                      Sr = this.state.formattedGraphicalItems.find((function(rr) {
                        return "Scatter" === rr.item.type.name
                      }));
                    Sr && (nr = Fo(Fo({}, nr), Sr.props.points[Zr].tooltipPosition), Rr = Sr.props.points[Zr].tooltipPayload);
                    var Er = {
                      activeTooltipIndex: Zr,
                      isTooltipActive: !0,
                      activeLabel: dr,
                      activePayload: Rr,
                      activeCoordinate: nr
                    };
                    this.setState(Er), this.renderCursor(Vr), this.accessibilityManager.setIndex(Zr)
                  }
                }
              }
            }, {
              key: "getSnapshotBeforeUpdate",
              value: function(rr, Wr) {
                return this.props.accessibilityLayer ? (this.state.tooltipTicks !== Wr.tooltipTicks && this.accessibilityManager.setDetails({
                  coordinateList: this.state.tooltipTicks
                }), this.props.layout !== rr.layout && this.accessibilityManager.setDetails({
                  layout: this.props.layout
                }), this.props.margin !== rr.margin && this.accessibilityManager.setDetails({
                  offset: {
                    left: null !== (or = this.props.margin.left) && void 0 !== or ? or : 0,
                    top: null !== (mr = this.props.margin.top) && void 0 !== mr ? mr : 0
                  }
                }), null) : null;
                var or, mr
              }
            }, {
              key: "componentDidUpdate",
              value: function(rr) {
                (0, Fr.t)([(0, Fr.j)(rr.children, Kr.e)], [(0, Fr.j)(this.props.children, Kr.e)]) || this.displayDefaultTooltip()
              }
            }, {
              key: "componentWillUnmount",
              value: function() {
                this.removeListener(), this.throttleTriggeredAfterMouseMove.cancel()
              }
            }, {
              key: "getTooltipEventType",
              value: function() {
                var rr = (0, Fr.j)(this.props.children, Kr.e);
                if (rr && "boolean" === typeof rr.props.shared) {
                  var Wr = rr.props.shared ? "axis" : "item";
                  return gr.indexOf(Wr) >= 0 ? Wr : Zr
                }
                return Zr
              }
            }, {
              key: "getMouseInfo",
              value: function(rr) {
                if (!this.container) return null;
                var Wr = this.container,
                  or = Wr.getBoundingClientRect(),
                  mr = (0, sr.e)(or),
                  xr = {
                    chartX: Math.round(rr.pageX - mr.left),
                    chartY: Math.round(rr.pageY - mr.top)
                  },
                  Vr = or.width / Wr.offsetWidth || 1,
                  Zr = this.inRange(xr.chartX, xr.chartY, Vr);
                if (!Zr) return null;
                var dr = this.state,
                  Rr = dr.xAxisMap,
                  gr = dr.yAxisMap,
                  Xr = this.getTooltipEventType(),
                  nr = bo(this.state, this.props.data, this.props.layout, Zr);
                if ("axis" !== Xr && Rr && gr) {
                  var Sr = (0, fr.h)(Rr).scale,
                    Er = (0, fr.h)(gr).scale,
                    Br = Sr && Sr.invert ? Sr.invert(xr.chartX) : null,
                    Nr = Er && Er.invert ? Er.invert(xr.chartY) : null;
                  return Fo(Fo({}, xr), {}, {
                    xValue: Br,
                    yValue: Nr
                  }, nr)
                }
                return nr ? Fo(Fo({}, xr), nr) : null
              }
            }, {
              key: "inRange",
              value: function(rr, Wr) {
                var or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
                  mr = this.props.layout,
                  xr = rr / or,
                  Vr = Wr / or;
                if ("horizontal" === mr || "vertical" === mr) {
                  var Zr = this.state.offset;
                  return xr >= Zr.left && xr <= Zr.left + Zr.width && Vr >= Zr.top && Vr <= Zr.top + Zr.height ? {
                    x: xr,
                    y: Vr
                  } : null
                }
                var dr = this.state,
                  Rr = dr.angleAxisMap,
                  gr = dr.radiusAxisMap;
                if (Rr && gr) {
                  var Xr = (0, fr.h)(Rr);
                  return (0, wW.g)({
                    x: xr,
                    y: Vr
                  }, Xr)
                }
                return null
              }
            }, {
              key: "parseEventsOfWrapper",
              value: function() {
                var rr = this.props.children,
                  Wr = this.getTooltipEventType(),
                  or = (0, Fr.j)(rr, Kr.e),
                  mr = {};
                return or && "axis" === Wr && (mr = "click" === or.props.trigger ? {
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
                }), Fo(Fo({}, (0, bW.n)(this.props, this.handleOuterEvent)), mr)
              }
            }, {
              key: "addListener",
              value: function() {
                hW.on(cW, this.handleReceiveSyncEvent)
              }
            }, {
              key: "removeListener",
              value: function() {
                hW.removeListener(cW, this.handleReceiveSyncEvent)
              }
            }, {
              key: "filterFormatItem",
              value: function(rr, Wr, or) {
                for (var mr = this.state.formattedGraphicalItems, xr = 0, Vr = mr.length; xr < Vr; xr++) {
                  var Zr = mr[xr];
                  if (Zr.item === rr || Zr.props.key === rr.key || Wr === (0, Fr.m)(Zr.item.type) && or === Zr.childIndex) return Zr
                }
                return null
              }
            }, {
              key: "renderClipPath",
              value: function() {
                var rr = this.clipPathId,
                  Wr = this.state.offset,
                  or = Wr.left,
                  xr = Wr.top,
                  Vr = Wr.height,
                  Zr = Wr.width;
                return mr.createElement("defs", null, mr.createElement("clipPath", {
                  id: rr
                }, mr.createElement("rect", {
                  x: or,
                  y: xr,
                  height: Vr,
                  width: Zr
                })))
              }
            }, {
              key: "getXScales",
              value: function() {
                var rr = this.state.xAxisMap;
                return rr ? Object.entries(rr).reduce((function(rr, Wr) {
                  var or = So(Wr, 2),
                    mr = or[0],
                    xr = or[1];
                  return Fo(Fo({}, rr), {}, ao({}, mr, xr.scale))
                }), {}) : null
              }
            }, {
              key: "getYScales",
              value: function() {
                var rr = this.state.yAxisMap;
                return rr ? Object.entries(rr).reduce((function(rr, Wr) {
                  var or = So(Wr, 2),
                    mr = or[0],
                    xr = or[1];
                  return Fo(Fo({}, rr), {}, ao({}, mr, xr.scale))
                }), {}) : null
              }
            }, {
              key: "getXScaleByAxisId",
              value: function(rr) {
                var Wr;
                return null === (Wr = this.state.xAxisMap) || void 0 === Wr || null === (Wr = Wr[rr]) || void 0 === Wr ? void 0 : Wr.scale
              }
            }, {
              key: "getYScaleByAxisId",
              value: function(rr) {
                var Wr;
                return null === (Wr = this.state.yAxisMap) || void 0 === Wr || null === (Wr = Wr[rr]) || void 0 === Wr ? void 0 : Wr.scale
              }
            }, {
              key: "getItemByXY",
              value: function(rr) {
                var Wr = this.state,
                  or = Wr.formattedGraphicalItems,
                  mr = Wr.activeItem;
                if (or && or.length)
                  for (var xr = 0, Vr = or.length; xr < Vr; xr++) {
                    var Zr = or[xr],
                      dr = Zr.props,
                      Rr = Zr.item,
                      gr = void 0 !== Rr.type.defaultProps ? Fo(Fo({}, Rr.type.defaultProps), Rr.props) : Rr.props,
                      Xr = (0, Fr.m)(Rr.type);
                    if ("Bar" === Xr) {
                      var nr = (dr.data || []).find((function(Wr) {
                        return (0, Qr.e)(rr, Wr)
                      }));
                      if (nr) return {
                        graphicalItem: Zr,
                        payload: nr
                      }
                    } else if ("RadialBar" === Xr) {
                      var Sr = (dr.data || []).find((function(Wr) {
                        return (0, wW.g)(rr, Wr)
                      }));
                      if (Sr) return {
                        graphicalItem: Zr,
                        payload: Sr
                      }
                    } else if ((0, MW.f)(Zr, mr) || (0, MW.i)(Zr, mr) || (0, MW.j)(Zr, mr)) {
                      var Er = (0, MW.d)({
                          graphicalItem: Zr,
                          activeTooltipItem: mr,
                          itemData: gr.data
                        }),
                        Br = void 0 === gr.activeIndex ? Er : gr.activeIndex;
                      return {
                        graphicalItem: Fo(Fo({}, Zr), {}, {
                          childIndex: Br
                        }),
                        payload: (0, MW.j)(Zr, mr) ? gr.data[Er] : Zr.props.data[Er]
                      }
                    }
                  }
                return null
              }
            }, {
              key: "render",
              value: function() {
                var rr = this;
                if (!(0, Fr.C)(this)) return null;
                var Wr, or, xr = this.props,
                  Vr = xr.children,
                  Zr = xr.className,
                  dr = xr.width,
                  Rr = xr.height,
                  gr = xr.style,
                  Xr = xr.compact,
                  nr = xr.title,
                  Sr = xr.desc,
                  Er = Eo(xr, go),
                  Br = (0, Fr.c)(Er, !1);
                if (Xr) return mr.createElement(Zo.d, {
                  state: this.state,
                  width: this.props.width,
                  height: this.props.height,
                  clipPathId: this.clipPathId
                }, mr.createElement(Dr.e, no({}, Br, {
                  width: dr,
                  height: Rr,
                  title: nr,
                  desc: Sr
                }), this.renderClipPath(), (0, Fr.A)(Vr, this.renderMap)));
                this.props.accessibilityLayer && (Br.tabIndex = null !== (Wr = this.props.tabIndex) && void 0 !== Wr ? Wr : 0, Br.role = null !== (or = this.props.role) && void 0 !== or ? or : "application", Br.onKeyDown = function(Wr) {
                  rr.accessibilityManager.keyboardEvent(Wr)
                }, Br.onFocus = function() {
                  rr.accessibilityManager.focus()
                });
                var Nr = this.parseEventsOfWrapper();
                return mr.createElement(Zo.d, {
                  state: this.state,
                  width: this.props.width,
                  height: this.props.height,
                  clipPathId: this.clipPathId
                }, mr.createElement("div", no({
                  className: (0, Ur.d)("recharts-wrapper", Zr),
                  style: Fo({
                    position: "relative",
                    cursor: "default",
                    width: dr,
                    height: Rr
                  }, gr)
                }, Nr, {
                  ref: function(Wr) {
                    rr.container = Wr
                  }
                }), mr.createElement(Dr.e, no({}, Br, {
                  width: dr,
                  height: Rr,
                  title: nr,
                  desc: Sr,
                  style: fo
                }), this.renderClipPath(), (0, Fr.A)(Vr, this.renderMap)), this.renderLegend(), this.renderTooltip()))
              }
            }], Rr && Bo(xr.prototype, Rr), Xr && Bo(xr, Xr), Object.defineProperty(xr, "prototype", {
              writable: !1
            }), xr;
            var xr, Rr, Xr
          }(mr.Component);
        ao(Or, "displayName", Wr), ao(Or, "defaultProps", Fo({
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
        }, ar)), ao(Or, "getDerivedStateFromProps", (function(rr, Wr) {
          var or = rr.dataKey,
            mr = rr.data,
            xr = rr.children,
            Zr = rr.width,
            dr = rr.height,
            Rr = rr.layout,
            gr = rr.stackOffset,
            Xr = rr.margin,
            nr = Wr.dataStartIndex,
            Sr = Wr.dataEndIndex;
          if (void 0 === Wr.updateId) {
            var Er = eo(rr);
            return Fo(Fo(Fo({}, Er), {}, {
              updateId: 0
            }, wr(Fo(Fo({
              props: rr
            }, Er), {}, {
              updateId: 0
            }), Wr)), {}, {
              prevDataKey: or,
              prevData: mr,
              prevWidth: Zr,
              prevHeight: dr,
              prevLayout: Rr,
              prevStackOffset: gr,
              prevMargin: Xr,
              prevChildren: xr
            })
          }
          if (or !== Wr.prevDataKey || mr !== Wr.prevData || Zr !== Wr.prevWidth || dr !== Wr.prevHeight || Rr !== Wr.prevLayout || gr !== Wr.prevStackOffset || !(0, OW.b)(Xr, Wr.prevMargin)) {
            var Br = eo(rr),
              Nr = {
                chartX: Wr.chartX,
                chartY: Wr.chartY,
                isTooltipActive: Wr.isTooltipActive
              },
              Ur = Fo(Fo({}, bo(Wr, mr, Rr)), {}, {
                updateId: Wr.updateId + 1
              }),
              zr = Fo(Fo(Fo({}, Br), Nr), Ur);
            return Fo(Fo(Fo({}, zr), wr(Fo({
              props: rr
            }, zr), Wr)), {}, {
              prevDataKey: or,
              prevData: mr,
              prevWidth: Zr,
              prevHeight: dr,
              prevLayout: Rr,
              prevStackOffset: gr,
              prevMargin: Xr,
              prevChildren: xr
            })
          }
          if (!(0, Fr.t)(xr, Wr.prevChildren)) {
            var Dr, pr, Kr, Lr, lr = (0, Fr.j)(xr, Yr),
              Qr = lr && null !== (Dr = null === (pr = lr.props) || void 0 === pr ? void 0 : pr.startIndex) && void 0 !== Dr ? Dr : nr,
              ar = lr && null !== (Kr = null === (Lr = lr.props) || void 0 === Lr ? void 0 : Lr.endIndex) && void 0 !== Kr ? Kr : Sr,
              Cr = Qr !== nr || ar !== Sr,
              Ar = !Vr()(mr) && !Cr ? Wr.updateId : Wr.updateId + 1;
            return Fo(Fo({
              updateId: Ar
            }, wr(Fo(Fo({
              props: rr
            }, Wr), {}, {
              updateId: Ar,
              dataStartIndex: Qr,
              dataEndIndex: ar
            }), Wr)), {}, {
              prevChildren: xr,
              dataStartIndex: Qr,
              dataEndIndex: ar
            })
          }
          return null
        })), ao(Or, "renderActiveDot", (function(rr, Wr, or) {
          var xr;
          return xr = (0, mr.isValidElement)(rr) ? (0, mr.cloneElement)(rr, Wr) : dr()(rr) ? rr(Wr) : mr.createElement(lr.d, Wr), mr.createElement(pr.c, {
            className: "recharts-active-dot",
            key: or
          }, xr)
        }));
        var kr = (0, mr.forwardRef)((function(rr, Wr) {
          return mr.createElement(Or, no({}, rr, {
            ref: Wr
          }))
        }));
        return kr.displayName = Or.displayName, kr
      }
  },
  8490: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => mr
    });
    var mr = function(rr) {
      return null
    };
    mr.displayName = "Cell"
  },
  8442: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => wr
    });
    var mr = or(68),
      xr = or(7622),
      Vr = or.n(xr),
      Zr = or(7460),
      dr = or.n(Zr),
      Rr = or(7282),
      gr = or.n(Rr),
      Xr = or(7261),
      nr = or(8322),
      Sr = or(7632),
      Er = or(7361),
      Br = or(8445);

    function Nr(rr) {
      return Nr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, Nr(rr)
    }
    var Ur = ["offset"];

    function zr(rr) {
      return function(rr) {
        if (Array.isArray(rr)) return Dr(rr)
      }(rr) || function(rr) {
        if ("undefined" !== typeof Symbol && null != rr[Symbol.iterator] || null != rr["@@iterator"]) return Array.from(rr)
      }(rr) || function(rr, Wr) {
        if (!rr) return;
        if ("string" === typeof rr) return Dr(rr, Wr);
        var or = Object.prototype.toString.call(rr).slice(8, -1);
        "Object" === or && rr.constructor && (or = rr.constructor.name);
        if ("Map" === or || "Set" === or) return Array.from(rr);
        if ("Arguments" === or || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(or)) return Dr(rr, Wr)
      }(rr) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Dr(rr, Wr) {
      (null == Wr || Wr > rr.length) && (Wr = rr.length);
      for (var or = 0, mr = new Array(Wr); or < Wr; or++) mr[or] = rr[or];
      return mr
    }

    function pr(rr, Wr) {
      if (null == rr) return {};
      var or, mr, xr = function(rr, Wr) {
        if (null == rr) return {};
        var or = {};
        for (var mr in rr)
          if (Object.prototype.hasOwnProperty.call(rr, mr)) {
            if (Wr.indexOf(mr) >= 0) continue;
            or[mr] = rr[mr]
          } return or
      }(rr, Wr);
      if (Object.getOwnPropertySymbols) {
        var Vr = Object.getOwnPropertySymbols(rr);
        for (mr = 0; mr < Vr.length; mr++) or = Vr[mr], Wr.indexOf(or) >= 0 || Object.prototype.propertyIsEnumerable.call(rr, or) && (xr[or] = rr[or])
      }
      return xr
    }

    function Kr(rr, Wr) {
      var or = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var mr = Object.getOwnPropertySymbols(rr);
        Wr && (mr = mr.filter((function(Wr) {
          return Object.getOwnPropertyDescriptor(rr, Wr).enumerable
        }))), or.push.apply(or, mr)
      }
      return or
    }

    function Lr(rr) {
      for (var Wr = 1; Wr < arguments.length; Wr++) {
        var or = null != arguments[Wr] ? arguments[Wr] : {};
        Wr % 2 ? Kr(Object(or), !0).forEach((function(Wr) {
          lr(rr, Wr, or[Wr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(or)) : Kr(Object(or)).forEach((function(Wr) {
          Object.defineProperty(rr, Wr, Object.getOwnPropertyDescriptor(or, Wr))
        }))
      }
      return rr
    }

    function lr(rr, Wr, or) {
      return (Wr = function(rr) {
        var Wr = function(rr, Wr) {
          if ("object" != Nr(rr) || !rr) return rr;
          var or = rr[Symbol.toPrimitive];
          if (void 0 !== or) {
            var mr = or.call(rr, Wr || "default");
            if ("object" != Nr(mr)) return mr;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Wr ? String : Number)(rr)
        }(rr, "string");
        return "symbol" == Nr(Wr) ? Wr : Wr + ""
      }(Wr)) in rr ? Object.defineProperty(rr, Wr, {
        value: or,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Wr] = or, rr
    }

    function Qr() {
      return Qr = Object.assign ? Object.assign.bind() : function(rr) {
        for (var Wr = 1; Wr < arguments.length; Wr++) {
          var or = arguments[Wr];
          for (var mr in or) Object.prototype.hasOwnProperty.call(or, mr) && (rr[mr] = or[mr])
        }
        return rr
      }, Qr.apply(this, arguments)
    }
    var Fr = function(rr) {
        var Wr = rr.value,
          or = rr.formatter,
          mr = Vr()(rr.children) ? Wr : rr.children;
        return dr()(or) ? or(mr) : mr
      },
      ar = function(rr, Wr, or) {
        var xr, Zr, dr = rr.position,
          Rr = rr.viewBox,
          gr = rr.offset,
          nr = rr.className,
          Sr = Rr,
          Nr = Sr.cx,
          Ur = Sr.cy,
          zr = Sr.innerRadius,
          Dr = Sr.outerRadius,
          pr = Sr.startAngle,
          Kr = Sr.endAngle,
          Lr = Sr.clockWise,
          lr = (zr + Dr) / 2,
          Fr = function(rr, Wr) {
            return (0, Er.y)(Wr - rr) * Math.min(Math.abs(Wr - rr), 360)
          }(pr, Kr),
          ar = Fr >= 0 ? 1 : -1;
        "insideStart" === dr ? (xr = pr + ar * gr, Zr = Lr) : "insideEnd" === dr ? (xr = Kr - ar * gr, Zr = !Lr) : "end" === dr && (xr = Kr + ar * gr, Zr = Lr), Zr = Fr <= 0 ? Zr : !Zr;
        var Cr = (0, Br.j)(Nr, Ur, lr, xr),
          Ar = (0, Br.j)(Nr, Ur, lr, xr + 359 * (Zr ? 1 : -1)),
          fr = "M".concat(Cr.x, ",").concat(Cr.y, "\n    A").concat(lr, ",").concat(lr, ",0,1,").concat(Zr ? 0 : 1, ",\n    ").concat(Ar.x, ",").concat(Ar.y),
          wr = Vr()(rr.id) ? (0, Er.B)("recharts-radial-line-") : rr.id;
        return mr.createElement("text", Qr({}, or, {
          dominantBaseline: "central",
          className: (0, Xr.d)("recharts-radial-bar-label", nr)
        }), mr.createElement("defs", null, mr.createElement("path", {
          id: wr,
          d: fr
        })), mr.createElement("textPath", {
          xlinkHref: "#".concat(wr)
        }, Wr))
      },
      Cr = function(rr) {
        var Wr = rr.viewBox,
          or = rr.offset,
          mr = rr.position,
          xr = Wr,
          Vr = xr.cx,
          Zr = xr.cy,
          dr = xr.innerRadius,
          Rr = xr.outerRadius,
          gr = (xr.startAngle + xr.endAngle) / 2;
        if ("outside" === mr) {
          var Xr = (0, Br.j)(Vr, Zr, Rr + or, gr),
            nr = Xr.x;
          return {
            x: nr,
            y: Xr.y,
            textAnchor: nr >= Vr ? "start" : "end",
            verticalAnchor: "middle"
          }
        }
        if ("center" === mr) return {
          x: Vr,
          y: Zr,
          textAnchor: "middle",
          verticalAnchor: "middle"
        };
        if ("centerTop" === mr) return {
          x: Vr,
          y: Zr,
          textAnchor: "middle",
          verticalAnchor: "start"
        };
        if ("centerBottom" === mr) return {
          x: Vr,
          y: Zr,
          textAnchor: "middle",
          verticalAnchor: "end"
        };
        var Sr = (dr + Rr) / 2,
          Er = (0, Br.j)(Vr, Zr, Sr, gr);
        return {
          x: Er.x,
          y: Er.y,
          textAnchor: "middle",
          verticalAnchor: "middle"
        }
      },
      Ar = function(rr) {
        var Wr = rr.viewBox,
          or = rr.parentViewBox,
          mr = rr.offset,
          xr = rr.position,
          Vr = Wr,
          Zr = Vr.x,
          dr = Vr.y,
          Rr = Vr.width,
          Xr = Vr.height,
          nr = Xr >= 0 ? 1 : -1,
          Sr = nr * mr,
          Br = nr > 0 ? "end" : "start",
          Nr = nr > 0 ? "start" : "end",
          Ur = Rr >= 0 ? 1 : -1,
          zr = Ur * mr,
          Dr = Ur > 0 ? "end" : "start",
          pr = Ur > 0 ? "start" : "end";
        if ("top" === xr) return Lr(Lr({}, {
          x: Zr + Rr / 2,
          y: dr - nr * mr,
          textAnchor: "middle",
          verticalAnchor: Br
        }), or ? {
          height: Math.max(dr - or.y, 0),
          width: Rr
        } : {});
        if ("bottom" === xr) return Lr(Lr({}, {
          x: Zr + Rr / 2,
          y: dr + Xr + Sr,
          textAnchor: "middle",
          verticalAnchor: Nr
        }), or ? {
          height: Math.max(or.y + or.height - (dr + Xr), 0),
          width: Rr
        } : {});
        if ("left" === xr) {
          var Kr = {
            x: Zr - zr,
            y: dr + Xr / 2,
            textAnchor: Dr,
            verticalAnchor: "middle"
          };
          return Lr(Lr({}, Kr), or ? {
            width: Math.max(Kr.x - or.x, 0),
            height: Xr
          } : {})
        }
        if ("right" === xr) {
          var lr = {
            x: Zr + Rr + zr,
            y: dr + Xr / 2,
            textAnchor: pr,
            verticalAnchor: "middle"
          };
          return Lr(Lr({}, lr), or ? {
            width: Math.max(or.x + or.width - lr.x, 0),
            height: Xr
          } : {})
        }
        var Qr = or ? {
          width: Rr,
          height: Xr
        } : {};
        return "insideLeft" === xr ? Lr({
          x: Zr + zr,
          y: dr + Xr / 2,
          textAnchor: pr,
          verticalAnchor: "middle"
        }, Qr) : "insideRight" === xr ? Lr({
          x: Zr + Rr - zr,
          y: dr + Xr / 2,
          textAnchor: Dr,
          verticalAnchor: "middle"
        }, Qr) : "insideTop" === xr ? Lr({
          x: Zr + Rr / 2,
          y: dr + Sr,
          textAnchor: "middle",
          verticalAnchor: Nr
        }, Qr) : "insideBottom" === xr ? Lr({
          x: Zr + Rr / 2,
          y: dr + Xr - Sr,
          textAnchor: "middle",
          verticalAnchor: Br
        }, Qr) : "insideTopLeft" === xr ? Lr({
          x: Zr + zr,
          y: dr + Sr,
          textAnchor: pr,
          verticalAnchor: Nr
        }, Qr) : "insideTopRight" === xr ? Lr({
          x: Zr + Rr - zr,
          y: dr + Sr,
          textAnchor: Dr,
          verticalAnchor: Nr
        }, Qr) : "insideBottomLeft" === xr ? Lr({
          x: Zr + zr,
          y: dr + Xr - Sr,
          textAnchor: pr,
          verticalAnchor: Br
        }, Qr) : "insideBottomRight" === xr ? Lr({
          x: Zr + Rr - zr,
          y: dr + Xr - Sr,
          textAnchor: Dr,
          verticalAnchor: Br
        }, Qr) : gr()(xr) && ((0, Er.w)(xr.x) || (0, Er.x)(xr.x)) && ((0, Er.w)(xr.y) || (0, Er.x)(xr.y)) ? Lr({
          x: Zr + (0, Er.l)(xr.x, Rr),
          y: dr + (0, Er.l)(xr.y, Xr),
          textAnchor: "end",
          verticalAnchor: "end"
        }, Qr) : Lr({
          x: Zr + Rr / 2,
          y: dr + Xr / 2,
          textAnchor: "middle",
          verticalAnchor: "middle"
        }, Qr)
      },
      fr = function(rr) {
        return "cx" in rr && (0, Er.w)(rr.cx)
      };

    function wr(rr) {
      var Wr, or = rr.offset,
        xr = Lr({
          offset: void 0 === or ? 5 : or
        }, pr(rr, Ur)),
        Zr = xr.viewBox,
        Rr = xr.position,
        gr = xr.value,
        Er = xr.children,
        Br = xr.content,
        Nr = xr.className,
        zr = void 0 === Nr ? "" : Nr,
        Dr = xr.textBreakAll;
      if (!Zr || Vr()(gr) && Vr()(Er) && !(0, mr.isValidElement)(Br) && !dr()(Br)) return null;
      if ((0, mr.isValidElement)(Br)) return (0, mr.cloneElement)(Br, xr);
      if (dr()(Br)) {
        if (Wr = (0, mr.createElement)(Br, xr), (0, mr.isValidElement)(Wr)) return Wr
      } else Wr = Fr(xr);
      var Kr = fr(Zr),
        lr = (0, Sr.c)(xr, !0);
      if (Kr && ("insideStart" === Rr || "insideEnd" === Rr || "end" === Rr)) return ar(xr, Wr, lr);
      var wr = Kr ? Cr(xr) : Ar(xr);
      return mr.createElement(nr.c, Qr({
        className: (0, Xr.d)("recharts-label", zr)
      }, lr, wr, {
        breakAll: Dr
      }), Wr)
    }
    wr.displayName = "Label";
    var Or = function(rr) {
      var Wr = rr.cx,
        or = rr.cy,
        mr = rr.angle,
        xr = rr.startAngle,
        Vr = rr.endAngle,
        Zr = rr.r,
        dr = rr.radius,
        Rr = rr.innerRadius,
        gr = rr.outerRadius,
        Xr = rr.x,
        nr = rr.y,
        Sr = rr.top,
        Br = rr.left,
        Nr = rr.width,
        Ur = rr.height,
        zr = rr.clockWise,
        Dr = rr.labelViewBox;
      if (Dr) return Dr;
      if ((0, Er.w)(Nr) && (0, Er.w)(Ur)) {
        if ((0, Er.w)(Xr) && (0, Er.w)(nr)) return {
          x: Xr,
          y: nr,
          width: Nr,
          height: Ur
        };
        if ((0, Er.w)(Sr) && (0, Er.w)(Br)) return {
          x: Sr,
          y: Br,
          width: Nr,
          height: Ur
        }
      }
      return (0, Er.w)(Xr) && (0, Er.w)(nr) ? {
        x: Xr,
        y: nr,
        width: 0,
        height: 0
      } : (0, Er.w)(Wr) && (0, Er.w)(or) ? {
        cx: Wr,
        cy: or,
        startAngle: xr || mr || 0,
        endAngle: Vr || mr || 0,
        innerRadius: Rr || 0,
        outerRadius: gr || dr || Zr || 0,
        clockWise: zr
      } : rr.viewBox ? rr.viewBox : {}
    };
    wr.parseViewBox = Or, wr.renderCallByParent = function(rr, Wr) {
      var or = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!rr || !rr.children && or && !rr.label) return null;
      var xr = rr.children,
        Vr = Or(rr),
        Zr = (0, Sr.g)(xr, wr).map((function(rr, or) {
          return (0, mr.cloneElement)(rr, {
            viewBox: Wr || Vr,
            key: "label-".concat(or)
          })
        }));
      if (!or) return Zr;
      var Rr = function(rr, Wr) {
        return rr ? !0 === rr ? mr.createElement(wr, {
          key: "label-implicit",
          viewBox: Wr
        }) : (0, Er.u)(rr) ? mr.createElement(wr, {
          key: "label-implicit",
          viewBox: Wr,
          value: rr
        }) : (0, mr.isValidElement)(rr) ? rr.type === wr ? (0, mr.cloneElement)(rr, {
          key: "label-implicit",
          viewBox: Wr
        }) : mr.createElement(wr, {
          key: "label-implicit",
          content: rr,
          viewBox: Wr
        }) : dr()(rr) ? mr.createElement(wr, {
          key: "label-implicit",
          content: rr,
          viewBox: Wr
        }) : gr()(rr) ? mr.createElement(wr, Qr({
          viewBox: Wr
        }, rr, {
          key: "label-implicit"
        })) : null : null
      }(rr.label, Wr || Vr);
      return [Rr].concat(zr(Zr))
    }
  },
  8495: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Ar
    });
    var mr = or(68),
      xr = or(7622),
      Vr = or.n(xr),
      Zr = or(7282),
      dr = or.n(Zr),
      Rr = or(7460),
      gr = or.n(Rr),
      Xr = or(8501),
      nr = or.n(Xr),
      Sr = or(8442),
      Er = or(8170),
      Br = or(7632),
      Nr = or(8335);

    function Ur(rr) {
      return Ur = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, Ur(rr)
    }
    var zr = ["valueAccessor"],
      Dr = ["data", "dataKey", "clockWise", "id", "textBreakAll"];

    function pr(rr) {
      return function(rr) {
        if (Array.isArray(rr)) return Kr(rr)
      }(rr) || function(rr) {
        if ("undefined" !== typeof Symbol && null != rr[Symbol.iterator] || null != rr["@@iterator"]) return Array.from(rr)
      }(rr) || function(rr, Wr) {
        if (!rr) return;
        if ("string" === typeof rr) return Kr(rr, Wr);
        var or = Object.prototype.toString.call(rr).slice(8, -1);
        "Object" === or && rr.constructor && (or = rr.constructor.name);
        if ("Map" === or || "Set" === or) return Array.from(rr);
        if ("Arguments" === or || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(or)) return Kr(rr, Wr)
      }(rr) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Kr(rr, Wr) {
      (null == Wr || Wr > rr.length) && (Wr = rr.length);
      for (var or = 0, mr = new Array(Wr); or < Wr; or++) mr[or] = rr[or];
      return mr
    }

    function Lr() {
      return Lr = Object.assign ? Object.assign.bind() : function(rr) {
        for (var Wr = 1; Wr < arguments.length; Wr++) {
          var or = arguments[Wr];
          for (var mr in or) Object.prototype.hasOwnProperty.call(or, mr) && (rr[mr] = or[mr])
        }
        return rr
      }, Lr.apply(this, arguments)
    }

    function lr(rr, Wr) {
      var or = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var mr = Object.getOwnPropertySymbols(rr);
        Wr && (mr = mr.filter((function(Wr) {
          return Object.getOwnPropertyDescriptor(rr, Wr).enumerable
        }))), or.push.apply(or, mr)
      }
      return or
    }

    function Qr(rr) {
      for (var Wr = 1; Wr < arguments.length; Wr++) {
        var or = null != arguments[Wr] ? arguments[Wr] : {};
        Wr % 2 ? lr(Object(or), !0).forEach((function(Wr) {
          Fr(rr, Wr, or[Wr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(or)) : lr(Object(or)).forEach((function(Wr) {
          Object.defineProperty(rr, Wr, Object.getOwnPropertyDescriptor(or, Wr))
        }))
      }
      return rr
    }

    function Fr(rr, Wr, or) {
      return (Wr = function(rr) {
        var Wr = function(rr, Wr) {
          if ("object" != Ur(rr) || !rr) return rr;
          var or = rr[Symbol.toPrimitive];
          if (void 0 !== or) {
            var mr = or.call(rr, Wr || "default");
            if ("object" != Ur(mr)) return mr;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Wr ? String : Number)(rr)
        }(rr, "string");
        return "symbol" == Ur(Wr) ? Wr : Wr + ""
      }(Wr)) in rr ? Object.defineProperty(rr, Wr, {
        value: or,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Wr] = or, rr
    }

    function ar(rr, Wr) {
      if (null == rr) return {};
      var or, mr, xr = function(rr, Wr) {
        if (null == rr) return {};
        var or = {};
        for (var mr in rr)
          if (Object.prototype.hasOwnProperty.call(rr, mr)) {
            if (Wr.indexOf(mr) >= 0) continue;
            or[mr] = rr[mr]
          } return or
      }(rr, Wr);
      if (Object.getOwnPropertySymbols) {
        var Vr = Object.getOwnPropertySymbols(rr);
        for (mr = 0; mr < Vr.length; mr++) or = Vr[mr], Wr.indexOf(or) >= 0 || Object.prototype.propertyIsEnumerable.call(rr, or) && (xr[or] = rr[or])
      }
      return xr
    }
    var Cr = function(rr) {
      return Array.isArray(rr.value) ? nr()(rr.value) : rr.value
    };

    function Ar(rr) {
      var Wr = rr.valueAccessor,
        or = void 0 === Wr ? Cr : Wr,
        xr = ar(rr, zr),
        Zr = xr.data,
        dr = xr.dataKey,
        Rr = xr.clockWise,
        gr = xr.id,
        Xr = xr.textBreakAll,
        nr = ar(xr, Dr);
      return Zr && Zr.length ? mr.createElement(Er.c, {
        className: "recharts-label-list"
      }, Zr.map((function(rr, Wr) {
        var xr = Vr()(dr) ? or(rr, Wr) : (0, Nr.W)(rr && rr.payload, dr),
          Zr = Vr()(gr) ? {} : {
            id: "".concat(gr, "-").concat(Wr)
          };
        return mr.createElement(Sr.b, Lr({}, (0, Br.c)(rr, !0), nr, Zr, {
          parentViewBox: rr.parentViewBox,
          value: xr,
          textBreakAll: Xr,
          viewBox: Sr.b.parseViewBox(Vr()(Rr) ? rr : Qr(Qr({}, rr), {}, {
            clockWise: Rr
          })),
          key: "label-".concat(Wr),
          index: Wr
        }))
      }))) : null
    }
    Ar.displayName = "LabelList", Ar.renderCallByParent = function(rr, Wr) {
      var or = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!rr || !rr.children && or && !rr.label) return null;
      var xr = rr.children,
        Vr = (0, Br.g)(xr, Ar).map((function(rr, or) {
          return (0, mr.cloneElement)(rr, {
            data: Wr,
            key: "labelList-".concat(or)
          })
        }));
      return or ? [function(rr, Wr) {
        return rr ? !0 === rr ? mr.createElement(Ar, {
          key: "labelList-implicit",
          data: Wr
        }) : mr.isValidElement(rr) || gr()(rr) ? mr.createElement(Ar, {
          key: "labelList-implicit",
          data: Wr,
          content: rr
        }) : dr()(rr) ? mr.createElement(Ar, Lr({
          data: Wr
        }, rr, {
          key: "labelList-implicit"
        })) : null : null
      }(rr.label, Wr)].concat(pr(Vr)) : Vr
    }
  },
  8231: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Ir
    });
    var mr = or(68),
      xr = or(7460),
      Vr = or.n(xr),
      Zr = or(7261),
      dr = or(7627),
      Rr = or(8163),
      gr = or(8240),
      Xr = or(7655);

    function nr(rr) {
      return nr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, nr(rr)
    }

    function Sr() {
      return Sr = Object.assign ? Object.assign.bind() : function(rr) {
        for (var Wr = 1; Wr < arguments.length; Wr++) {
          var or = arguments[Wr];
          for (var mr in or) Object.prototype.hasOwnProperty.call(or, mr) && (rr[mr] = or[mr])
        }
        return rr
      }, Sr.apply(this, arguments)
    }

    function Er(rr, Wr) {
      var or = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var mr = Object.getOwnPropertySymbols(rr);
        Wr && (mr = mr.filter((function(Wr) {
          return Object.getOwnPropertyDescriptor(rr, Wr).enumerable
        }))), or.push.apply(or, mr)
      }
      return or
    }

    function Br(rr, Wr) {
      for (var or = 0; or < Wr.length; or++) {
        var mr = Wr[or];
        mr.enumerable = mr.enumerable || !1, mr.configurable = !0, "value" in mr && (mr.writable = !0), Object.defineProperty(rr, Kr(mr.key), mr)
      }
    }

    function Nr(rr, Wr, or) {
      return Wr = zr(Wr),
        function(rr, Wr) {
          if (Wr && ("object" === nr(Wr) || "function" === typeof Wr)) return Wr;
          if (void 0 !== Wr) throw new TypeError("Derived constructors may only return object or undefined");
          return function(rr) {
            if (void 0 === rr) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return rr
          }(rr)
        }(rr, Ur() ? Reflect.construct(Wr, or || [], zr(rr).constructor) : Wr.apply(rr, or))
    }

    function Ur() {
      try {
        var rr = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (rr) {}
      return (Ur = function() {
        return !!rr
      })()
    }

    function zr(rr) {
      return zr = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(rr) {
        return rr.__proto__ || Object.getPrototypeOf(rr)
      }, zr(rr)
    }

    function Dr(rr, Wr) {
      return Dr = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(rr, Wr) {
        return rr.__proto__ = Wr, rr
      }, Dr(rr, Wr)
    }

    function pr(rr, Wr, or) {
      return (Wr = Kr(Wr)) in rr ? Object.defineProperty(rr, Wr, {
        value: or,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Wr] = or, rr
    }

    function Kr(rr) {
      var Wr = function(rr, Wr) {
        if ("object" != nr(rr) || !rr) return rr;
        var or = rr[Symbol.toPrimitive];
        if (void 0 !== or) {
          var mr = or.call(rr, Wr || "default");
          if ("object" != nr(mr)) return mr;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Wr ? String : Number)(rr)
      }(rr, "string");
      return "symbol" == nr(Wr) ? Wr : Wr + ""
    }
    var Lr = 32,
      lr = function(rr) {
        function Wr() {
          return function(rr, Wr) {
            if (!(rr instanceof Wr)) throw new TypeError("Cannot call a class as a function")
          }(this, Wr), Nr(this, Wr, arguments)
        }
        return function(rr, Wr) {
          if ("function" !== typeof Wr && null !== Wr) throw new TypeError("Super expression must either be null or a function");
          rr.prototype = Object.create(Wr && Wr.prototype, {
            constructor: {
              value: rr,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(rr, "prototype", {
            writable: !1
          }), Wr && Dr(rr, Wr)
        }(Wr, rr), or = Wr, xr = [{
          key: "renderIcon",
          value: function(rr) {
            var Wr = this.props.inactiveColor,
              or = 16,
              xr = Lr / 6,
              Vr = Lr / 3,
              Zr = rr.inactive ? Wr : rr.color;
            if ("plainline" === rr.type) return mr.createElement("line", {
              strokeWidth: 4,
              fill: "none",
              stroke: Zr,
              strokeDasharray: rr.payload.strokeDasharray,
              x1: 0,
              y1: or,
              x2: Lr,
              y2: or,
              className: "recharts-legend-icon"
            });
            if ("line" === rr.type) return mr.createElement("path", {
              strokeWidth: 4,
              fill: "none",
              stroke: Zr,
              d: "M0,".concat(or, "h").concat(Vr, "\n            A").concat(xr, ",").concat(xr, ",0,1,1,").concat(2 * Vr, ",").concat(or, "\n            H").concat(Lr, "M").concat(2 * Vr, ",").concat(or, "\n            A").concat(xr, ",").concat(xr, ",0,1,1,").concat(Vr, ",").concat(or),
              className: "recharts-legend-icon"
            });
            if ("rect" === rr.type) return mr.createElement("path", {
              stroke: "none",
              fill: Zr,
              d: "M0,".concat(4, "h").concat(Lr, "v").concat(24, "h").concat(-32, "z"),
              className: "recharts-legend-icon"
            });
            if (mr.isValidElement(rr.legendIcon)) {
              var dr = function(rr) {
                for (var Wr = 1; Wr < arguments.length; Wr++) {
                  var or = null != arguments[Wr] ? arguments[Wr] : {};
                  Wr % 2 ? Er(Object(or), !0).forEach((function(Wr) {
                    pr(rr, Wr, or[Wr])
                  })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(or)) : Er(Object(or)).forEach((function(Wr) {
                    Object.defineProperty(rr, Wr, Object.getOwnPropertyDescriptor(or, Wr))
                  }))
                }
                return rr
              }({}, rr);
              return delete dr.legendIcon, mr.cloneElement(rr.legendIcon, dr)
            }
            return mr.createElement(gr.b, {
              fill: Zr,
              cx: or,
              cy: or,
              size: Lr,
              sizeType: "diameter",
              type: rr.type
            })
          }
        }, {
          key: "renderItems",
          value: function() {
            var rr = this,
              Wr = this.props,
              or = Wr.payload,
              xr = Wr.iconSize,
              gr = Wr.layout,
              nr = Wr.formatter,
              Er = Wr.inactiveColor,
              Br = {
                x: 0,
                y: 0,
                width: Lr,
                height: Lr
              },
              Nr = {
                display: "horizontal" === gr ? "inline-block" : "block",
                marginRight: 10
              },
              Ur = {
                display: "inline-block",
                verticalAlign: "middle",
                marginRight: 4
              };
            return or.map((function(Wr, or) {
              var gr = Wr.formatter || nr,
                zr = (0, Zr.d)(pr(pr({
                  "recharts-legend-item": !0
                }, "legend-item-".concat(or), !0), "inactive", Wr.inactive));
              if ("none" === Wr.type) return null;
              var Dr = Vr()(Wr.value) ? null : Wr.value;
              (0, dr.e)(!Vr()(Wr.value), 'The name property is also required when using a function for the dataKey of a chart\'s cartesian components. Ex: <Bar name="Name of my Data"/>');
              var Kr = Wr.inactive ? Er : Wr.color;
              return mr.createElement("li", Sr({
                className: zr,
                style: Nr,
                key: "legend-item-".concat(or)
              }, (0, Xr.p)(rr.props, Wr, or)), mr.createElement(Rr.e, {
                width: xr,
                height: xr,
                viewBox: Br,
                style: Ur
              }, rr.renderIcon(Wr)), mr.createElement("span", {
                className: "recharts-legend-item-text",
                style: {
                  color: Kr
                }
              }, gr ? gr(Dr, Wr, or) : Dr))
            }))
          }
        }, {
          key: "render",
          value: function() {
            var rr = this.props,
              Wr = rr.payload,
              or = rr.layout,
              xr = rr.align;
            if (!Wr || !Wr.length) return null;
            var Vr = {
              padding: 0,
              margin: 0,
              textAlign: "horizontal" === or ? xr : "left"
            };
            return mr.createElement("ul", {
              className: "recharts-default-legend",
              style: Vr
            }, this.renderItems())
          }
        }], xr && Br(or.prototype, xr), nr && Br(or, nr), Object.defineProperty(or, "prototype", {
          writable: !1
        }), or;
        var or, xr, nr
      }(mr.PureComponent);
    pr(lr, "displayName", "Legend"), pr(lr, "defaultProps", {
      iconSize: 14,
      layout: "horizontal",
      align: "center",
      verticalAlign: "middle",
      inactiveColor: "#ccc"
    });
    var Qr = or(7361),
      Fr = or(8185);

    function ar(rr) {
      return ar = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, ar(rr)
    }
    var Cr = ["ref"];

    function Ar(rr, Wr) {
      var or = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var mr = Object.getOwnPropertySymbols(rr);
        Wr && (mr = mr.filter((function(Wr) {
          return Object.getOwnPropertyDescriptor(rr, Wr).enumerable
        }))), or.push.apply(or, mr)
      }
      return or
    }

    function fr(rr) {
      for (var Wr = 1; Wr < arguments.length; Wr++) {
        var or = null != arguments[Wr] ? arguments[Wr] : {};
        Wr % 2 ? Ar(Object(or), !0).forEach((function(Wr) {
          br(rr, Wr, or[Wr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(or)) : Ar(Object(or)).forEach((function(Wr) {
          Object.defineProperty(rr, Wr, Object.getOwnPropertyDescriptor(or, Wr))
        }))
      }
      return rr
    }

    function wr(rr, Wr) {
      for (var or = 0; or < Wr.length; or++) {
        var mr = Wr[or];
        mr.enumerable = mr.enumerable || !1, mr.configurable = !0, "value" in mr && (mr.writable = !0), Object.defineProperty(rr, Gr(mr.key), mr)
      }
    }

    function Or(rr, Wr, or) {
      return Wr = hr(Wr),
        function(rr, Wr) {
          if (Wr && ("object" === ar(Wr) || "function" === typeof Wr)) return Wr;
          if (void 0 !== Wr) throw new TypeError("Derived constructors may only return object or undefined");
          return function(rr) {
            if (void 0 === rr) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return rr
          }(rr)
        }(rr, kr() ? Reflect.construct(Wr, or || [], hr(rr).constructor) : Wr.apply(rr, or))
    }

    function kr() {
      try {
        var rr = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (rr) {}
      return (kr = function() {
        return !!rr
      })()
    }

    function hr(rr) {
      return hr = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(rr) {
        return rr.__proto__ || Object.getPrototypeOf(rr)
      }, hr(rr)
    }

    function cr(rr, Wr) {
      return cr = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(rr, Wr) {
        return rr.__proto__ = Wr, rr
      }, cr(rr, Wr)
    }

    function br(rr, Wr, or) {
      return (Wr = Gr(Wr)) in rr ? Object.defineProperty(rr, Wr, {
        value: or,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Wr] = or, rr
    }

    function Gr(rr) {
      var Wr = function(rr, Wr) {
        if ("object" != ar(rr) || !rr) return rr;
        var or = rr[Symbol.toPrimitive];
        if (void 0 !== or) {
          var mr = or.call(rr, Wr || "default");
          if ("object" != ar(mr)) return mr;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Wr ? String : Number)(rr)
      }(rr, "string");
      return "symbol" == ar(Wr) ? Wr : Wr + ""
    }

    function tr(rr, Wr) {
      if (null == rr) return {};
      var or, mr, xr = function(rr, Wr) {
        if (null == rr) return {};
        var or = {};
        for (var mr in rr)
          if (Object.prototype.hasOwnProperty.call(rr, mr)) {
            if (Wr.indexOf(mr) >= 0) continue;
            or[mr] = rr[mr]
          } return or
      }(rr, Wr);
      if (Object.getOwnPropertySymbols) {
        var Vr = Object.getOwnPropertySymbols(rr);
        for (mr = 0; mr < Vr.length; mr++) or = Vr[mr], Wr.indexOf(or) >= 0 || Object.prototype.propertyIsEnumerable.call(rr, or) && (xr[or] = rr[or])
      }
      return xr
    }

    function er(rr) {
      return rr.value
    }
    var Ir = function(rr) {
      function Wr() {
        var rr;
        ! function(rr, Wr) {
          if (!(rr instanceof Wr)) throw new TypeError("Cannot call a class as a function")
        }(this, Wr);
        for (var or = arguments.length, mr = new Array(or), xr = 0; xr < or; xr++) mr[xr] = arguments[xr];
        return br(rr = Or(this, Wr, [].concat(mr)), "lastBoundingBox", {
          width: -1,
          height: -1
        }), rr
      }
      return function(rr, Wr) {
        if ("function" !== typeof Wr && null !== Wr) throw new TypeError("Super expression must either be null or a function");
        rr.prototype = Object.create(Wr && Wr.prototype, {
          constructor: {
            value: rr,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(rr, "prototype", {
          writable: !1
        }), Wr && cr(rr, Wr)
      }(Wr, rr), or = Wr, Vr = [{
        key: "getWithHeight",
        value: function(rr, Wr) {
          var or = fr(fr({}, this.defaultProps), rr.props).layout;
          return "vertical" === or && (0, Qr.w)(rr.props.height) ? {
            height: rr.props.height
          } : "horizontal" === or ? {
            width: rr.props.width || Wr
          } : null
        }
      }], (xr = [{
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
            Wr = this.getBBox();
          Wr ? (Math.abs(Wr.width - this.lastBoundingBox.width) > 1 || Math.abs(Wr.height - this.lastBoundingBox.height) > 1) && (this.lastBoundingBox.width = Wr.width, this.lastBoundingBox.height = Wr.height, rr && rr(Wr)) : -1 === this.lastBoundingBox.width && -1 === this.lastBoundingBox.height || (this.lastBoundingBox.width = -1, this.lastBoundingBox.height = -1, rr && rr(null))
        }
      }, {
        key: "getBBoxSnapshot",
        value: function() {
          return this.lastBoundingBox.width >= 0 && this.lastBoundingBox.height >= 0 ? fr({}, this.lastBoundingBox) : {
            width: 0,
            height: 0
          }
        }
      }, {
        key: "getDefaultPosition",
        value: function(rr) {
          var Wr, or, mr = this.props,
            xr = mr.layout,
            Vr = mr.align,
            Zr = mr.verticalAlign,
            dr = mr.margin,
            Rr = mr.chartWidth,
            gr = mr.chartHeight;
          return rr && (void 0 !== rr.left && null !== rr.left || void 0 !== rr.right && null !== rr.right) || (Wr = "center" === Vr && "vertical" === xr ? {
            left: ((Rr || 0) - this.getBBoxSnapshot().width) / 2
          } : "right" === Vr ? {
            right: dr && dr.right || 0
          } : {
            left: dr && dr.left || 0
          }), rr && (void 0 !== rr.top && null !== rr.top || void 0 !== rr.bottom && null !== rr.bottom) || (or = "middle" === Zr ? {
            top: ((gr || 0) - this.getBBoxSnapshot().height) / 2
          } : "bottom" === Zr ? {
            bottom: dr && dr.bottom || 0
          } : {
            top: dr && dr.top || 0
          }), fr(fr({}, Wr), or)
        }
      }, {
        key: "render",
        value: function() {
          var rr = this,
            Wr = this.props,
            or = Wr.content,
            xr = Wr.width,
            Vr = Wr.height,
            Zr = Wr.wrapperStyle,
            dr = Wr.payloadUniqBy,
            Rr = Wr.payload,
            gr = fr(fr({
              position: "absolute",
              width: xr || "auto",
              height: Vr || "auto"
            }, this.getDefaultPosition(Zr)), Zr);
          return mr.createElement("div", {
            className: "recharts-legend-wrapper",
            style: gr,
            ref: function(Wr) {
              rr.wrapperNode = Wr
            }
          }, function(rr, Wr) {
            if (mr.isValidElement(rr)) return mr.cloneElement(rr, Wr);
            if ("function" === typeof rr) return mr.createElement(rr, Wr);
            Wr.ref;
            var or = tr(Wr, Cr);
            return mr.createElement(lr, or)
          }(or, fr(fr({}, this.props), {}, {
            payload: (0, Fr.e)(Rr, dr, er)
          })))
        }
      }]) && wr(or.prototype, xr), Vr && wr(or, Vr), Object.defineProperty(or, "prototype", {
        writable: !1
      }), or;
      var or, xr, Vr
    }(mr.PureComponent);
    br(Ir, "displayName", "Legend"), br(Ir, "defaultProps", {
      iconSize: 14,
      layout: "horizontal",
      align: "center",
      verticalAlign: "bottom"
    })
  },
  7259: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Ur
    });
    var mr = or(7261),
      xr = or(68),
      Vr = or(7268),
      Zr = or.n(Vr),
      dr = or(7361),
      Rr = or(7627),
      gr = or(7632);

    function Xr(rr) {
      return Xr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, Xr(rr)
    }

    function nr(rr, Wr) {
      var or = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var mr = Object.getOwnPropertySymbols(rr);
        Wr && (mr = mr.filter((function(Wr) {
          return Object.getOwnPropertyDescriptor(rr, Wr).enumerable
        }))), or.push.apply(or, mr)
      }
      return or
    }

    function Sr(rr) {
      for (var Wr = 1; Wr < arguments.length; Wr++) {
        var or = null != arguments[Wr] ? arguments[Wr] : {};
        Wr % 2 ? nr(Object(or), !0).forEach((function(Wr) {
          Er(rr, Wr, or[Wr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(or)) : nr(Object(or)).forEach((function(Wr) {
          Object.defineProperty(rr, Wr, Object.getOwnPropertyDescriptor(or, Wr))
        }))
      }
      return rr
    }

    function Er(rr, Wr, or) {
      return (Wr = function(rr) {
        var Wr = function(rr, Wr) {
          if ("object" != Xr(rr) || !rr) return rr;
          var or = rr[Symbol.toPrimitive];
          if (void 0 !== or) {
            var mr = or.call(rr, Wr || "default");
            if ("object" != Xr(mr)) return mr;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Wr ? String : Number)(rr)
        }(rr, "string");
        return "symbol" == Xr(Wr) ? Wr : Wr + ""
      }(Wr)) in rr ? Object.defineProperty(rr, Wr, {
        value: or,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Wr] = or, rr
    }

    function Br(rr, Wr) {
      return function(rr) {
        if (Array.isArray(rr)) return rr
      }(rr) || function(rr, Wr) {
        var or = null == rr ? null : "undefined" != typeof Symbol && rr[Symbol.iterator] || rr["@@iterator"];
        if (null != or) {
          var mr, xr, Vr, Zr, dr = [],
            Rr = !0,
            gr = !1;
          try {
            if (Vr = (or = or.call(rr)).next, 0 === Wr) {
              if (Object(or) !== or) return;
              Rr = !1
            } else
              for (; !(Rr = (mr = Vr.call(or)).done) && (dr.push(mr.value), dr.length !== Wr); Rr = !0);
          } catch (rr) {
            gr = !0, xr = rr
          } finally {
            try {
              if (!Rr && null != or.return && (Zr = or.return(), Object(Zr) !== Zr)) return
            } finally {
              if (gr) throw xr
            }
          }
          return dr
        }
      }(rr, Wr) || function(rr, Wr) {
        if (!rr) return;
        if ("string" === typeof rr) return Nr(rr, Wr);
        var or = Object.prototype.toString.call(rr).slice(8, -1);
        "Object" === or && rr.constructor && (or = rr.constructor.name);
        if ("Map" === or || "Set" === or) return Array.from(rr);
        if ("Arguments" === or || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(or)) return Nr(rr, Wr)
      }(rr, Wr) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Nr(rr, Wr) {
      (null == Wr || Wr > rr.length) && (Wr = rr.length);
      for (var or = 0, mr = new Array(Wr); or < Wr; or++) mr[or] = rr[or];
      return mr
    }
    var Ur = (0, xr.forwardRef)((function(rr, Wr) {
      var or = rr.aspect,
        Vr = rr.initialDimension,
        Xr = void 0 === Vr ? {
          width: -1,
          height: -1
        } : Vr,
        nr = rr.width,
        Er = void 0 === nr ? "100%" : nr,
        Nr = rr.height,
        Ur = void 0 === Nr ? "100%" : Nr,
        zr = rr.minWidth,
        Dr = void 0 === zr ? 0 : zr,
        pr = rr.minHeight,
        Kr = rr.maxHeight,
        Lr = rr.children,
        lr = rr.debounce,
        Qr = void 0 === lr ? 0 : lr,
        Fr = rr.id,
        ar = rr.className,
        Cr = rr.Dp,
        Ar = rr.style,
        fr = void 0 === Ar ? {} : Ar,
        wr = (0, xr.useRef)(null),
        Or = (0, xr.useRef)();
      Or.current = Cr, (0, xr.useImperativeHandle)(Wr, (function() {
        return Object.defineProperty(wr.current, "current", {
          get: function() {
            return console.warn("The usage of ref.current.current is deprecated and will no longer be supported."), wr.current
          },
          configurable: !0
        })
      }));
      var kr = Br((0, xr.useState)({
          containerWidth: Xr.width,
          containerHeight: Xr.height
        }), 2),
        hr = kr[0],
        cr = kr[1],
        br = (0, xr.useCallback)((function(rr, Wr) {
          cr((function(or) {
            var mr = Math.round(rr),
              xr = Math.round(Wr);
            return or.containerWidth === mr && or.containerHeight === xr ? or : {
              containerWidth: mr,
              containerHeight: xr
            }
          }))
        }), []);
      (0, xr.useEffect)((function() {
        var rr = function(rr) {
          var Wr, or = rr[0].contentRect,
            mr = or.width,
            xr = or.height;
          br(mr, xr), null === (Wr = Or.current) || void 0 === Wr || Wr.call(Or, mr, xr)
        };
        Qr > 0 && (rr = Zr()(rr, Qr, {
          trailing: !0,
          leading: !1
        }));
        var Wr = new ResizeObserver(rr),
          or = wr.current.getBoundingClientRect(),
          mr = or.width,
          xr = or.height;
        return br(mr, xr), Wr.observe(wr.current),
          function() {
            Wr.disconnect()
          }
      }), [br, Qr]);
      var Gr = (0, xr.useMemo)((function() {
        var rr = hr.containerWidth,
          Wr = hr.containerHeight;
        if (rr < 0 || Wr < 0) return null;
        (0, Rr.e)((0, dr.x)(Er) || (0, dr.x)(Ur), "The width(%s) and height(%s) are both fixed numbers,\n       maybe you don't need to use a ResponsiveContainer.", Er, Ur), (0, Rr.e)(!or || or > 0, "The aspect(%s) must be greater than zero.", or);
        var mr = (0, dr.x)(Er) ? rr : Er,
          Vr = (0, dr.x)(Ur) ? Wr : Ur;
        or && or > 0 && (mr ? Vr = mr / or : Vr && (mr = Vr * or), Kr && Vr > Kr && (Vr = Kr)), (0, Rr.e)(mr > 0 || Vr > 0, "The width(%s) and height(%s) of chart should be greater than 0,\n       please check the style of container, or the props width(%s) and height(%s),\n       or add a minWidth(%s) or minHeight(%s) or use aspect(%s) to control the\n       height and width.", mr, Vr, Er, Ur, Dr, pr, or);
        var Zr = !Array.isArray(Lr) && (0, gr.m)(Lr.type).endsWith("Chart");
        return xr.Children.map(Lr, (function(rr) {
          return xr.isValidElement(rr) ? (0, xr.cloneElement)(rr, Sr({
            width: mr,
            height: Vr
          }, Zr ? {
            style: Sr({
              height: "100%",
              width: "100%",
              maxHeight: Vr,
              maxWidth: mr
            }, rr.props.style)
          } : {})) : rr
        }))
      }), [or, Lr, Ur, Kr, pr, Dr, hr, Er]);
      return xr.createElement("div", {
        id: Fr ? "".concat(Fr) : void 0,
        className: (0, mr.d)("recharts-responsive-container", ar),
        style: Sr(Sr({}, fr), {}, {
          width: Er,
          height: Ur,
          minWidth: Dr,
          minHeight: pr,
          maxHeight: Kr
        }),
        ref: wr
      }, Gr)
    }))
  },
  8322: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => vr
    });
    var mr = or(68),
      xr = or(7622),
      Vr = or.n(xr),
      Zr = or(7261),
      dr = or(7361),
      Rr = or(8183),
      gr = or(7632),
      Xr = or(8328);

    function nr(rr) {
      return nr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, nr(rr)
    }

    function Sr(rr, Wr) {
      return function(rr) {
        if (Array.isArray(rr)) return rr
      }(rr) || function(rr, Wr) {
        var or = null == rr ? null : "undefined" != typeof Symbol && rr[Symbol.iterator] || rr["@@iterator"];
        if (null != or) {
          var mr, xr, Vr, Zr, dr = [],
            Rr = !0,
            gr = !1;
          try {
            if (Vr = (or = or.call(rr)).next, 0 === Wr) {
              if (Object(or) !== or) return;
              Rr = !1
            } else
              for (; !(Rr = (mr = Vr.call(or)).done) && (dr.push(mr.value), dr.length !== Wr); Rr = !0);
          } catch (rr) {
            gr = !0, xr = rr
          } finally {
            try {
              if (!Rr && null != or.return && (Zr = or.return(), Object(Zr) !== Zr)) return
            } finally {
              if (gr) throw xr
            }
          }
          return dr
        }
      }(rr, Wr) || function(rr, Wr) {
        if (!rr) return;
        if ("string" === typeof rr) return Er(rr, Wr);
        var or = Object.prototype.toString.call(rr).slice(8, -1);
        "Object" === or && rr.constructor && (or = rr.constructor.name);
        if ("Map" === or || "Set" === or) return Array.from(rr);
        if ("Arguments" === or || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(or)) return Er(rr, Wr)
      }(rr, Wr) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Er(rr, Wr) {
      (null == Wr || Wr > rr.length) && (Wr = rr.length);
      for (var or = 0, mr = new Array(Wr); or < Wr; or++) mr[or] = rr[or];
      return mr
    }

    function Br(rr, Wr) {
      for (var or = 0; or < Wr.length; or++) {
        var mr = Wr[or];
        mr.enumerable = mr.enumerable || !1, mr.configurable = !0, "value" in mr && (mr.writable = !0), Object.defineProperty(rr, Nr(mr.key), mr)
      }
    }

    function Nr(rr) {
      var Wr = function(rr, Wr) {
        if ("object" != nr(rr) || !rr) return rr;
        var or = rr[Symbol.toPrimitive];
        if (void 0 !== or) {
          var mr = or.call(rr, Wr || "default");
          if ("object" != nr(mr)) return mr;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Wr ? String : Number)(rr)
      }(rr, "string");
      return "symbol" == nr(Wr) ? Wr : Wr + ""
    }
    var Ur = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([*/])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,
      zr = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([+-])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,
      Dr = /^px|cm|vh|vw|em|rem|%|mm|in|pt|pc|ex|ch|vmin|vmax|Q$/,
      pr = /(-?\d+(?:\.\d+)?)([a-zA-Z%]+)?/,
      Kr = {
        cm: 96 / 2.54,
        mm: 96 / 25.4,
        pt: 96 / 72,
        pc: 16,
        in: 96,
        Q: 96 / 101.6,
        px: 1
      },
      Lr = Object.keys(Kr),
      lr = "NaN";
    var Qr = function() {
      function rr(Wr, or) {
        ! function(rr, Wr) {
          if (!(rr instanceof Wr)) throw new TypeError("Cannot call a class as a function")
        }(this, rr), this.num = Wr, this.unit = or, this.num = Wr, this.unit = or, Number.isNaN(Wr) && (this.unit = ""), "" === or || Dr.test(or) || (this.num = NaN, this.unit = ""), Lr.includes(or) && (this.num = function(rr, Wr) {
          return rr * Kr[Wr]
        }(Wr, or), this.unit = "px")
      }
      return Wr = rr, mr = [{
        key: "parse",
        value: function(Wr) {
          var or, mr = Sr(null !== (or = pr.exec(Wr)) && void 0 !== or ? or : [], 3),
            xr = mr[1],
            Vr = mr[2];
          return new rr(parseFloat(xr), null !== Vr && void 0 !== Vr ? Vr : "")
        }
      }], (or = [{
        key: "add",
        value: function(Wr) {
          return this.unit !== Wr.unit ? new rr(NaN, "") : new rr(this.num + Wr.num, this.unit)
        }
      }, {
        key: "subtract",
        value: function(Wr) {
          return this.unit !== Wr.unit ? new rr(NaN, "") : new rr(this.num - Wr.num, this.unit)
        }
      }, {
        key: "multiply",
        value: function(Wr) {
          return "" !== this.unit && "" !== Wr.unit && this.unit !== Wr.unit ? new rr(NaN, "") : new rr(this.num * Wr.num, this.unit || Wr.unit)
        }
      }, {
        key: "divide",
        value: function(Wr) {
          return "" !== this.unit && "" !== Wr.unit && this.unit !== Wr.unit ? new rr(NaN, "") : new rr(this.num / Wr.num, this.unit || Wr.unit)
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
      }]) && Br(Wr.prototype, or), mr && Br(Wr, mr), Object.defineProperty(Wr, "prototype", {
        writable: !1
      }), Wr;
      var Wr, or, mr
    }();

    function Fr(rr) {
      if (rr.includes(lr)) return lr;
      for (var Wr = rr; Wr.includes("*") || Wr.includes("/");) {
        var or, mr = Sr(null !== (or = Ur.exec(Wr)) && void 0 !== or ? or : [], 4),
          xr = mr[1],
          Vr = mr[2],
          Zr = mr[3],
          dr = Qr.parse(null !== xr && void 0 !== xr ? xr : ""),
          Rr = Qr.parse(null !== Zr && void 0 !== Zr ? Zr : ""),
          gr = "*" === Vr ? dr.multiply(Rr) : dr.divide(Rr);
        if (gr.isNaN()) return lr;
        Wr = Wr.replace(Ur, gr.toString())
      }
      for (; Wr.includes("+") || /.-\d+(?:\.\d+)?/.test(Wr);) {
        var Xr, nr = Sr(null !== (Xr = zr.exec(Wr)) && void 0 !== Xr ? Xr : [], 4),
          Er = nr[1],
          Br = nr[2],
          Nr = nr[3],
          Dr = Qr.parse(null !== Er && void 0 !== Er ? Er : ""),
          pr = Qr.parse(null !== Nr && void 0 !== Nr ? Nr : ""),
          Kr = "+" === Br ? Dr.add(pr) : Dr.subtract(pr);
        if (Kr.isNaN()) return lr;
        Wr = Wr.replace(zr, Kr.toString())
      }
      return Wr
    }
    var ar = /\(([^()]*)\)/;

    function Cr(rr) {
      var Wr = rr.replace(/\s+/g, "");
      return Wr = function(rr) {
        for (var Wr = rr; Wr.includes("(");) {
          var or = Sr(ar.exec(Wr), 2)[1];
          Wr = Wr.replace(ar, Fr(or))
        }
        return Wr
      }(Wr), Wr = Fr(Wr)
    }

    function Ar(rr) {
      var Wr = function(rr) {
        try {
          return Cr(rr)
        } catch (Wr) {
          return lr
        }
      }(rr.slice(5, -1));
      return Wr === lr ? "" : Wr
    }
    var fr = ["x", "y", "lineHeight", "capHeight", "scaleToFit", "textAnchor", "verticalAnchor", "fill"],
      wr = ["dx", "dy", "angle", "className", "breakAll"];

    function Or() {
      return Or = Object.assign ? Object.assign.bind() : function(rr) {
        for (var Wr = 1; Wr < arguments.length; Wr++) {
          var or = arguments[Wr];
          for (var mr in or) Object.prototype.hasOwnProperty.call(or, mr) && (rr[mr] = or[mr])
        }
        return rr
      }, Or.apply(this, arguments)
    }

    function kr(rr, Wr) {
      if (null == rr) return {};
      var or, mr, xr = function(rr, Wr) {
        if (null == rr) return {};
        var or = {};
        for (var mr in rr)
          if (Object.prototype.hasOwnProperty.call(rr, mr)) {
            if (Wr.indexOf(mr) >= 0) continue;
            or[mr] = rr[mr]
          } return or
      }(rr, Wr);
      if (Object.getOwnPropertySymbols) {
        var Vr = Object.getOwnPropertySymbols(rr);
        for (mr = 0; mr < Vr.length; mr++) or = Vr[mr], Wr.indexOf(or) >= 0 || Object.prototype.propertyIsEnumerable.call(rr, or) && (xr[or] = rr[or])
      }
      return xr
    }

    function hr(rr, Wr) {
      return function(rr) {
        if (Array.isArray(rr)) return rr
      }(rr) || function(rr, Wr) {
        var or = null == rr ? null : "undefined" != typeof Symbol && rr[Symbol.iterator] || rr["@@iterator"];
        if (null != or) {
          var mr, xr, Vr, Zr, dr = [],
            Rr = !0,
            gr = !1;
          try {
            if (Vr = (or = or.call(rr)).next, 0 === Wr) {
              if (Object(or) !== or) return;
              Rr = !1
            } else
              for (; !(Rr = (mr = Vr.call(or)).done) && (dr.push(mr.value), dr.length !== Wr); Rr = !0);
          } catch (rr) {
            gr = !0, xr = rr
          } finally {
            try {
              if (!Rr && null != or.return && (Zr = or.return(), Object(Zr) !== Zr)) return
            } finally {
              if (gr) throw xr
            }
          }
          return dr
        }
      }(rr, Wr) || function(rr, Wr) {
        if (!rr) return;
        if ("string" === typeof rr) return cr(rr, Wr);
        var or = Object.prototype.toString.call(rr).slice(8, -1);
        "Object" === or && rr.constructor && (or = rr.constructor.name);
        if ("Map" === or || "Set" === or) return Array.from(rr);
        if ("Arguments" === or || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(or)) return cr(rr, Wr)
      }(rr, Wr) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function cr(rr, Wr) {
      (null == Wr || Wr > rr.length) && (Wr = rr.length);
      for (var or = 0, mr = new Array(Wr); or < Wr; or++) mr[or] = rr[or];
      return mr
    }
    var br = /[ \f\n\r\t\v\u2028\u2029]+/,
      Gr = function(rr) {
        var Wr = rr.children,
          or = rr.breakAll,
          mr = rr.style;
        try {
          var xr = [];
          return Vr()(Wr) || (xr = or ? Wr.toString().split("") : Wr.toString().split(br)), {
            wordsWithComputedWidth: xr.map((function(rr) {
              return {
                word: rr,
                width: (0, Xr.h)(rr, mr).width
              }
            })),
            spaceWidth: or ? 0 : (0, Xr.h)("\xa0", mr).width
          }
        } catch (Zr) {
          return null
        }
      },
      tr = function(rr) {
        return [{
          words: Vr()(rr) ? [] : rr.toString().split(br)
        }]
      },
      er = function(rr) {
        var Wr = rr.width,
          or = rr.scaleToFit,
          mr = rr.children,
          xr = rr.style,
          Vr = rr.breakAll,
          Zr = rr.maxLines;
        if ((Wr || or) && !Rr.c.isSsr) {
          var gr = Gr({
            breakAll: Vr,
            children: mr,
            style: xr
          });
          return gr ? function(rr, Wr, or, mr, xr) {
            var Vr = rr.maxLines,
              Zr = rr.children,
              Rr = rr.style,
              gr = rr.breakAll,
              Xr = (0, dr.w)(Vr),
              nr = Zr,
              Sr = function() {
                return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : []).reduce((function(rr, Wr) {
                  var Vr = Wr.word,
                    Zr = Wr.width,
                    dr = rr[rr.length - 1];
                  if (dr && (null == mr || xr || dr.width + Zr + or < Number(mr))) dr.words.push(Vr), dr.width += Zr + or;
                  else {
                    var Rr = {
                      words: [Vr],
                      width: Zr
                    };
                    rr.push(Rr)
                  }
                  return rr
                }), [])
              },
              Er = Sr(Wr);
            if (!Xr) return Er;
            for (var Br, Nr = function(rr) {
                var Wr = nr.slice(0, rr),
                  or = Gr({
                    breakAll: gr,
                    style: Rr,
                    children: Wr + "\u2026"
                  }).wordsWithComputedWidth,
                  xr = Sr(or),
                  Zr = xr.length > Vr || function(rr) {
                    return rr.reduce((function(rr, Wr) {
                      return rr.width > Wr.width ? rr : Wr
                    }))
                  }(xr).width > Number(mr);
                return [Zr, xr]
              }, Ur = 0, zr = nr.length - 1, Dr = 0; Ur <= zr && Dr <= nr.length - 1;) {
              var pr = Math.floor((Ur + zr) / 2),
                Kr = hr(Nr(pr - 1), 2),
                Lr = Kr[0],
                lr = Kr[1],
                Qr = hr(Nr(pr), 1)[0];
              if (Lr || Qr || (Ur = pr + 1), Lr && Qr && (zr = pr - 1), !Lr && Qr) {
                Br = lr;
                break
              }
              Dr++
            }
            return Br || Er
          }({
            breakAll: Vr,
            children: mr,
            maxLines: Zr,
            style: xr
          }, gr.wordsWithComputedWidth, gr.spaceWidth, Wr, or) : tr(mr)
        }
        return tr(mr)
      },
      Ir = "#808080",
      vr = function(rr) {
        var Wr = rr.x,
          or = void 0 === Wr ? 0 : Wr,
          xr = rr.y,
          Vr = void 0 === xr ? 0 : xr,
          Rr = rr.lineHeight,
          Xr = void 0 === Rr ? "1em" : Rr,
          nr = rr.capHeight,
          Sr = void 0 === nr ? "0.71em" : nr,
          Er = rr.scaleToFit,
          Br = void 0 !== Er && Er,
          Nr = rr.textAnchor,
          Ur = void 0 === Nr ? "start" : Nr,
          zr = rr.verticalAnchor,
          Dr = void 0 === zr ? "end" : zr,
          pr = rr.fill,
          Kr = void 0 === pr ? Ir : pr,
          Lr = kr(rr, fr),
          lr = (0, mr.useMemo)((function() {
            return er({
              breakAll: Lr.breakAll,
              children: Lr.children,
              maxLines: Lr.maxLines,
              scaleToFit: Br,
              style: Lr.style,
              width: Lr.width
            })
          }), [Lr.breakAll, Lr.children, Lr.maxLines, Br, Lr.style, Lr.width]),
          Qr = Lr.dx,
          Fr = Lr.dy,
          ar = Lr.angle,
          Cr = Lr.className,
          hr = Lr.breakAll,
          cr = kr(Lr, wr);
        if (!(0, dr.u)(or) || !(0, dr.u)(Vr)) return null;
        var br, Gr = or + ((0, dr.w)(Qr) ? Qr : 0),
          tr = Vr + ((0, dr.w)(Fr) ? Fr : 0);
        switch (Dr) {
          case "start":
            br = Ar("calc(".concat(Sr, ")"));
            break;
          case "middle":
            br = Ar("calc(".concat((lr.length - 1) / 2, " * -").concat(Xr, " + (").concat(Sr, " / 2))"));
            break;
          default:
            br = Ar("calc(".concat(lr.length - 1, " * -").concat(Xr, ")"))
        }
        var vr = [];
        if (Br) {
          var Mr = lr[0].width,
            Jr = Lr.width;
          vr.push("scale(".concat(((0, dr.w)(Jr) ? Jr / Mr : 1) / Mr, ")"))
        }
        return ar && vr.push("rotate(".concat(ar, ", ").concat(Gr, ", ").concat(tr, ")")), vr.length && (cr.transform = vr.join(" ")), mr.createElement("text", Or({}, (0, gr.c)(cr, !0), {
          x: Gr,
          y: tr,
          className: (0, Zr.d)("recharts-text", Cr),
          textAnchor: Ur,
          fill: Kr.includes("url") ? Ir : Kr
        }), lr.map((function(rr, Wr) {
          var or = rr.words.join(hr ? "" : " ");
          return mr.createElement("tspan", {
            x: Gr,
            dy: 0 === Wr ? br : Xr,
            key: "".concat(or, "-").concat(Wr)
          }, or)
        })))
      }
  },
  8175: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => ir
    });
    var mr = or(68),
      xr = or(7723),
      Vr = or.n(xr),
      Zr = or(7622),
      dr = or.n(Zr),
      Rr = or(7261),
      gr = or(7361);

    function Xr(rr) {
      return Xr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, Xr(rr)
    }

    function nr() {
      return nr = Object.assign ? Object.assign.bind() : function(rr) {
        for (var Wr = 1; Wr < arguments.length; Wr++) {
          var or = arguments[Wr];
          for (var mr in or) Object.prototype.hasOwnProperty.call(or, mr) && (rr[mr] = or[mr])
        }
        return rr
      }, nr.apply(this, arguments)
    }

    function Sr(rr, Wr) {
      return function(rr) {
        if (Array.isArray(rr)) return rr
      }(rr) || function(rr, Wr) {
        var or = null == rr ? null : "undefined" != typeof Symbol && rr[Symbol.iterator] || rr["@@iterator"];
        if (null != or) {
          var mr, xr, Vr, Zr, dr = [],
            Rr = !0,
            gr = !1;
          try {
            if (Vr = (or = or.call(rr)).next, 0 === Wr) {
              if (Object(or) !== or) return;
              Rr = !1
            } else
              for (; !(Rr = (mr = Vr.call(or)).done) && (dr.push(mr.value), dr.length !== Wr); Rr = !0);
          } catch (rr) {
            gr = !0, xr = rr
          } finally {
            try {
              if (!Rr && null != or.return && (Zr = or.return(), Object(Zr) !== Zr)) return
            } finally {
              if (gr) throw xr
            }
          }
          return dr
        }
      }(rr, Wr) || function(rr, Wr) {
        if (!rr) return;
        if ("string" === typeof rr) return Er(rr, Wr);
        var or = Object.prototype.toString.call(rr).slice(8, -1);
        "Object" === or && rr.constructor && (or = rr.constructor.name);
        if ("Map" === or || "Set" === or) return Array.from(rr);
        if ("Arguments" === or || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(or)) return Er(rr, Wr)
      }(rr, Wr) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Er(rr, Wr) {
      (null == Wr || Wr > rr.length) && (Wr = rr.length);
      for (var or = 0, mr = new Array(Wr); or < Wr; or++) mr[or] = rr[or];
      return mr
    }

    function Br(rr, Wr) {
      var or = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var mr = Object.getOwnPropertySymbols(rr);
        Wr && (mr = mr.filter((function(Wr) {
          return Object.getOwnPropertyDescriptor(rr, Wr).enumerable
        }))), or.push.apply(or, mr)
      }
      return or
    }

    function Nr(rr) {
      for (var Wr = 1; Wr < arguments.length; Wr++) {
        var or = null != arguments[Wr] ? arguments[Wr] : {};
        Wr % 2 ? Br(Object(or), !0).forEach((function(Wr) {
          Ur(rr, Wr, or[Wr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(or)) : Br(Object(or)).forEach((function(Wr) {
          Object.defineProperty(rr, Wr, Object.getOwnPropertyDescriptor(or, Wr))
        }))
      }
      return rr
    }

    function Ur(rr, Wr, or) {
      return (Wr = function(rr) {
        var Wr = function(rr, Wr) {
          if ("object" != Xr(rr) || !rr) return rr;
          var or = rr[Symbol.toPrimitive];
          if (void 0 !== or) {
            var mr = or.call(rr, Wr || "default");
            if ("object" != Xr(mr)) return mr;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Wr ? String : Number)(rr)
        }(rr, "string");
        return "symbol" == Xr(Wr) ? Wr : Wr + ""
      }(Wr)) in rr ? Object.defineProperty(rr, Wr, {
        value: or,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Wr] = or, rr
    }

    function zr(rr) {
      return Array.isArray(rr) && (0, gr.u)(rr[0]) && (0, gr.u)(rr[1]) ? rr.join(" ~ ") : rr
    }
    var Dr = function(rr) {
      var Wr = rr.separator,
        or = void 0 === Wr ? " : " : Wr,
        xr = rr.contentStyle,
        Zr = void 0 === xr ? {} : xr,
        Xr = rr.itemStyle,
        Er = void 0 === Xr ? {} : Xr,
        Br = rr.labelStyle,
        Ur = void 0 === Br ? {} : Br,
        Dr = rr.payload,
        pr = rr.formatter,
        Kr = rr.itemSorter,
        Lr = rr.wrapperClassName,
        lr = rr.labelClassName,
        Qr = rr.label,
        Fr = rr.labelFormatter,
        ar = rr.accessibilityLayer,
        Cr = void 0 !== ar && ar,
        Ar = Nr({
          margin: 0,
          padding: 10,
          backgroundColor: "#fff",
          border: "1px solid #ccc",
          whiteSpace: "nowrap"
        }, Zr),
        fr = Nr({
          margin: 0
        }, Ur),
        wr = !dr()(Qr),
        Or = wr ? Qr : "",
        kr = (0, Rr.d)("recharts-default-tooltip", Lr),
        hr = (0, Rr.d)("recharts-tooltip-label", lr);
      wr && Fr && void 0 !== Dr && null !== Dr && (Or = Fr(Qr, Dr));
      var cr = Cr ? {
        role: "status",
        "aria-live": "assertive"
      } : {};
      return mr.createElement("div", nr({
        className: kr,
        style: Ar
      }, cr), mr.createElement("p", {
        className: hr,
        style: fr
      }, mr.isValidElement(Or) ? Or : "".concat(Or)), function() {
        if (Dr && Dr.length) {
          var rr = (Kr ? Vr()(Dr, Kr) : Dr).map((function(rr, Wr) {
            if ("none" === rr.type) return null;
            var xr = Nr({
                display: "block",
                paddingTop: 4,
                paddingBottom: 4,
                color: rr.color || "#000"
              }, Er),
              Vr = rr.formatter || pr || zr,
              Zr = rr.value,
              dr = rr.name,
              Rr = Zr,
              Xr = dr;
            if (Vr && null != Rr && null != Xr) {
              var nr = Vr(Zr, dr, rr, Wr, Dr);
              if (Array.isArray(nr)) {
                var Br = Sr(nr, 2);
                Rr = Br[0], Xr = Br[1]
              } else Rr = nr
            }
            return mr.createElement("li", {
              className: "recharts-tooltip-item",
              key: "tooltip-item-".concat(Wr),
              style: xr
            }, (0, gr.u)(Xr) ? mr.createElement("span", {
              className: "recharts-tooltip-item-name"
            }, Xr) : null, (0, gr.u)(Xr) ? mr.createElement("span", {
              className: "recharts-tooltip-item-separator"
            }, or) : null, mr.createElement("span", {
              className: "recharts-tooltip-item-value"
            }, Rr), mr.createElement("span", {
              className: "recharts-tooltip-item-unit"
            }, rr.unit || ""))
          }));
          return mr.createElement("ul", {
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

    function pr(rr) {
      return pr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, pr(rr)
    }

    function Kr(rr, Wr, or) {
      return (Wr = function(rr) {
        var Wr = function(rr, Wr) {
          if ("object" != pr(rr) || !rr) return rr;
          var or = rr[Symbol.toPrimitive];
          if (void 0 !== or) {
            var mr = or.call(rr, Wr || "default");
            if ("object" != pr(mr)) return mr;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Wr ? String : Number)(rr)
        }(rr, "string");
        return "symbol" == pr(Wr) ? Wr : Wr + ""
      }(Wr)) in rr ? Object.defineProperty(rr, Wr, {
        value: or,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Wr] = or, rr
    }
    var Lr = "recharts-tooltip-wrapper",
      lr = {
        visibility: "hidden"
      };

    function Qr(rr) {
      var Wr = rr.coordinate,
        or = rr.translateX,
        mr = rr.translateY;
      return (0, Rr.d)(Lr, Kr(Kr(Kr(Kr({}, "".concat(Lr, "-right"), (0, gr.w)(or) && Wr && (0, gr.w)(Wr.x) && or >= Wr.x), "".concat(Lr, "-left"), (0, gr.w)(or) && Wr && (0, gr.w)(Wr.x) && or < Wr.x), "".concat(Lr, "-bottom"), (0, gr.w)(mr) && Wr && (0, gr.w)(Wr.y) && mr >= Wr.y), "".concat(Lr, "-top"), (0, gr.w)(mr) && Wr && (0, gr.w)(Wr.y) && mr < Wr.y))
    }

    function Fr(rr) {
      var Wr = rr.allowEscapeViewBox,
        or = rr.coordinate,
        mr = rr.key,
        xr = rr.offsetTopLeft,
        Vr = rr.position,
        Zr = rr.reverseDirection,
        dr = rr.tooltipDimension,
        Rr = rr.viewBox,
        Xr = rr.viewBoxDimension;
      if (Vr && (0, gr.w)(Vr[mr])) return Vr[mr];
      var nr = or[mr] - dr - xr,
        Sr = or[mr] + xr;
      return Wr[mr] ? Zr[mr] ? nr : Sr : Zr[mr] ? nr < Rr[mr] ? Math.max(Sr, Rr[mr]) : Math.max(nr, Rr[mr]) : Sr + dr > Rr[mr] + Xr ? Math.max(nr, Rr[mr]) : Math.max(Sr, Rr[mr])
    }

    function ar(rr) {
      return ar = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, ar(rr)
    }

    function Cr(rr, Wr) {
      var or = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var mr = Object.getOwnPropertySymbols(rr);
        Wr && (mr = mr.filter((function(Wr) {
          return Object.getOwnPropertyDescriptor(rr, Wr).enumerable
        }))), or.push.apply(or, mr)
      }
      return or
    }

    function Ar(rr) {
      for (var Wr = 1; Wr < arguments.length; Wr++) {
        var or = null != arguments[Wr] ? arguments[Wr] : {};
        Wr % 2 ? Cr(Object(or), !0).forEach((function(Wr) {
          cr(rr, Wr, or[Wr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(or)) : Cr(Object(or)).forEach((function(Wr) {
          Object.defineProperty(rr, Wr, Object.getOwnPropertyDescriptor(or, Wr))
        }))
      }
      return rr
    }

    function fr(rr, Wr) {
      for (var or = 0; or < Wr.length; or++) {
        var mr = Wr[or];
        mr.enumerable = mr.enumerable || !1, mr.configurable = !0, "value" in mr && (mr.writable = !0), Object.defineProperty(rr, br(mr.key), mr)
      }
    }

    function wr(rr, Wr, or) {
      return Wr = kr(Wr),
        function(rr, Wr) {
          if (Wr && ("object" === ar(Wr) || "function" === typeof Wr)) return Wr;
          if (void 0 !== Wr) throw new TypeError("Derived constructors may only return object or undefined");
          return function(rr) {
            if (void 0 === rr) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return rr
          }(rr)
        }(rr, Or() ? Reflect.construct(Wr, or || [], kr(rr).constructor) : Wr.apply(rr, or))
    }

    function Or() {
      try {
        var rr = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (rr) {}
      return (Or = function() {
        return !!rr
      })()
    }

    function kr(rr) {
      return kr = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(rr) {
        return rr.__proto__ || Object.getPrototypeOf(rr)
      }, kr(rr)
    }

    function hr(rr, Wr) {
      return hr = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(rr, Wr) {
        return rr.__proto__ = Wr, rr
      }, hr(rr, Wr)
    }

    function cr(rr, Wr, or) {
      return (Wr = br(Wr)) in rr ? Object.defineProperty(rr, Wr, {
        value: or,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Wr] = or, rr
    }

    function br(rr) {
      var Wr = function(rr, Wr) {
        if ("object" != ar(rr) || !rr) return rr;
        var or = rr[Symbol.toPrimitive];
        if (void 0 !== or) {
          var mr = or.call(rr, Wr || "default");
          if ("object" != ar(mr)) return mr;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Wr ? String : Number)(rr)
      }(rr, "string");
      return "symbol" == ar(Wr) ? Wr : Wr + ""
    }
    var Gr = function(rr) {
        function Wr() {
          var rr;
          ! function(rr, Wr) {
            if (!(rr instanceof Wr)) throw new TypeError("Cannot call a class as a function")
          }(this, Wr);
          for (var or = arguments.length, mr = new Array(or), xr = 0; xr < or; xr++) mr[xr] = arguments[xr];
          return cr(rr = wr(this, Wr, [].concat(mr)), "state", {
            dismissed: !1,
            dismissedAtCoordinate: {
              x: 0,
              y: 0
            },
            lastBoundingBox: {
              width: -1,
              height: -1
            }
          }), cr(rr, "handleKeyDown", (function(Wr) {
            var or, mr, xr, Vr;
            "Escape" === Wr.key && rr.setState({
              dismissed: !0,
              dismissedAtCoordinate: {
                x: null !== (or = null === (mr = rr.props.coordinate) || void 0 === mr ? void 0 : mr.x) && void 0 !== or ? or : 0,
                y: null !== (xr = null === (Vr = rr.props.coordinate) || void 0 === Vr ? void 0 : Vr.y) && void 0 !== xr ? xr : 0
              }
            })
          })), rr
        }
        return function(rr, Wr) {
          if ("function" !== typeof Wr && null !== Wr) throw new TypeError("Super expression must either be null or a function");
          rr.prototype = Object.create(Wr && Wr.prototype, {
            constructor: {
              value: rr,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(rr, "prototype", {
            writable: !1
          }), Wr && hr(rr, Wr)
        }(Wr, rr), or = Wr, (xr = [{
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
            var rr, Wr;
            this.props.active && this.updateBBox(), this.state.dismissed && ((null === (rr = this.props.coordinate) || void 0 === rr ? void 0 : rr.x) === this.state.dismissedAtCoordinate.x && (null === (Wr = this.props.coordinate) || void 0 === Wr ? void 0 : Wr.y) === this.state.dismissedAtCoordinate.y || (this.state.dismissed = !1))
          }
        }, {
          key: "render",
          value: function() {
            var rr = this,
              Wr = this.props,
              or = Wr.active,
              xr = Wr.allowEscapeViewBox,
              Vr = Wr.animationDuration,
              Zr = Wr.animationEasing,
              dr = Wr.children,
              Rr = Wr.coordinate,
              gr = Wr.hasPayload,
              Xr = Wr.isAnimationActive,
              nr = Wr.offset,
              Sr = Wr.position,
              Er = Wr.reverseDirection,
              Br = Wr.useTranslate3d,
              Nr = Wr.viewBox,
              Ur = Wr.wrapperStyle,
              zr = function(rr) {
                var Wr, or, mr = rr.allowEscapeViewBox,
                  xr = rr.coordinate,
                  Vr = rr.offsetTopLeft,
                  Zr = rr.position,
                  dr = rr.reverseDirection,
                  Rr = rr.tooltipBox,
                  gr = rr.useTranslate3d,
                  Xr = rr.viewBox;
                return {
                  cssProperties: Rr.height > 0 && Rr.width > 0 && xr ? function(rr) {
                    var Wr = rr.translateX,
                      or = rr.translateY;
                    return {
                      transform: rr.useTranslate3d ? "translate3d(".concat(Wr, "px, ").concat(or, "px, 0)") : "translate(".concat(Wr, "px, ").concat(or, "px)")
                    }
                  }({
                    translateX: Wr = Fr({
                      allowEscapeViewBox: mr,
                      coordinate: xr,
                      key: "x",
                      offsetTopLeft: Vr,
                      position: Zr,
                      reverseDirection: dr,
                      tooltipDimension: Rr.width,
                      viewBox: Xr,
                      viewBoxDimension: Xr.width
                    }),
                    translateY: or = Fr({
                      allowEscapeViewBox: mr,
                      coordinate: xr,
                      key: "y",
                      offsetTopLeft: Vr,
                      position: Zr,
                      reverseDirection: dr,
                      tooltipDimension: Rr.height,
                      viewBox: Xr,
                      viewBoxDimension: Xr.height
                    }),
                    useTranslate3d: gr
                  }) : lr,
                  cssClasses: Qr({
                    translateX: Wr,
                    translateY: or,
                    coordinate: xr
                  })
                }
              }({
                allowEscapeViewBox: xr,
                coordinate: Rr,
                offsetTopLeft: nr,
                position: Sr,
                reverseDirection: Er,
                tooltipBox: this.state.lastBoundingBox,
                useTranslate3d: Br,
                viewBox: Nr
              }),
              Dr = zr.cssClasses,
              pr = zr.cssProperties,
              Kr = Ar(Ar({
                transition: Xr && or ? "transform ".concat(Vr, "ms ").concat(Zr) : void 0
              }, pr), {}, {
                pointerEvents: "none",
                visibility: !this.state.dismissed && or && gr ? "visible" : "hidden",
                position: "absolute",
                top: 0,
                left: 0
              }, Ur);
            return mr.createElement("div", {
              tabIndex: -1,
              className: Dr,
              style: Kr,
              ref: function(Wr) {
                rr.wrapperNode = Wr
              }
            }, dr)
          }
        }]) && fr(or.prototype, xr), Vr && fr(or, Vr), Object.defineProperty(or, "prototype", {
          writable: !1
        }), or;
        var or, xr, Vr
      }(mr.PureComponent),
      tr = or(8183),
      er = or(8185);

    function Ir(rr) {
      return Ir = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, Ir(rr)
    }

    function vr(rr, Wr) {
      var or = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var mr = Object.getOwnPropertySymbols(rr);
        Wr && (mr = mr.filter((function(Wr) {
          return Object.getOwnPropertyDescriptor(rr, Wr).enumerable
        }))), or.push.apply(or, mr)
      }
      return or
    }

    function Mr(rr) {
      for (var Wr = 1; Wr < arguments.length; Wr++) {
        var or = null != arguments[Wr] ? arguments[Wr] : {};
        Wr % 2 ? vr(Object(or), !0).forEach((function(Wr) {
          Yr(rr, Wr, or[Wr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(or)) : vr(Object(or)).forEach((function(Wr) {
          Object.defineProperty(rr, Wr, Object.getOwnPropertyDescriptor(or, Wr))
        }))
      }
      return rr
    }

    function Jr(rr, Wr) {
      for (var or = 0; or < Wr.length; or++) {
        var mr = Wr[or];
        mr.enumerable = mr.enumerable || !1, mr.configurable = !0, "value" in mr && (mr.writable = !0), Object.defineProperty(rr, sr(mr.key), mr)
      }
    }

    function qr(rr, Wr, or) {
      return Wr = ur(Wr),
        function(rr, Wr) {
          if (Wr && ("object" === Ir(Wr) || "function" === typeof Wr)) return Wr;
          if (void 0 !== Wr) throw new TypeError("Derived constructors may only return object or undefined");
          return function(rr) {
            if (void 0 === rr) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return rr
          }(rr)
        }(rr, Hr() ? Reflect.construct(Wr, or || [], ur(rr).constructor) : Wr.apply(rr, or))
    }

    function Hr() {
      try {
        var rr = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (rr) {}
      return (Hr = function() {
        return !!rr
      })()
    }

    function ur(rr) {
      return ur = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(rr) {
        return rr.__proto__ || Object.getPrototypeOf(rr)
      }, ur(rr)
    }

    function Tr(rr, Wr) {
      return Tr = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(rr, Wr) {
        return rr.__proto__ = Wr, rr
      }, Tr(rr, Wr)
    }

    function Yr(rr, Wr, or) {
      return (Wr = sr(Wr)) in rr ? Object.defineProperty(rr, Wr, {
        value: or,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Wr] = or, rr
    }

    function sr(rr) {
      var Wr = function(rr, Wr) {
        if ("object" != Ir(rr) || !rr) return rr;
        var or = rr[Symbol.toPrimitive];
        if (void 0 !== or) {
          var mr = or.call(rr, Wr || "default");
          if ("object" != Ir(mr)) return mr;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Wr ? String : Number)(rr)
      }(rr, "string");
      return "symbol" == Ir(Wr) ? Wr : Wr + ""
    }

    function yr(rr) {
      return rr.dataKey
    }
    var ir = function(rr) {
      function Wr() {
        return function(rr, Wr) {
          if (!(rr instanceof Wr)) throw new TypeError("Cannot call a class as a function")
        }(this, Wr), qr(this, Wr, arguments)
      }
      return function(rr, Wr) {
        if ("function" !== typeof Wr && null !== Wr) throw new TypeError("Super expression must either be null or a function");
        rr.prototype = Object.create(Wr && Wr.prototype, {
          constructor: {
            value: rr,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(rr, "prototype", {
          writable: !1
        }), Wr && Tr(rr, Wr)
      }(Wr, rr), or = Wr, (xr = [{
        key: "render",
        value: function() {
          var rr = this,
            Wr = this.props,
            or = Wr.active,
            xr = Wr.allowEscapeViewBox,
            Vr = Wr.animationDuration,
            Zr = Wr.animationEasing,
            dr = Wr.content,
            Rr = Wr.coordinate,
            gr = Wr.filterNull,
            Xr = Wr.isAnimationActive,
            nr = Wr.offset,
            Sr = Wr.payload,
            Er = Wr.payloadUniqBy,
            Br = Wr.position,
            Nr = Wr.reverseDirection,
            Ur = Wr.useTranslate3d,
            zr = Wr.viewBox,
            pr = Wr.wrapperStyle,
            Kr = null !== Sr && void 0 !== Sr ? Sr : [];
          gr && Kr.length && (Kr = (0, er.e)(Sr.filter((function(Wr) {
            return null != Wr.value && (!0 !== Wr.hide || rr.props.includeHidden)
          })), Er, yr));
          var Lr = Kr.length > 0;
          return mr.createElement(Gr, {
            allowEscapeViewBox: xr,
            animationDuration: Vr,
            animationEasing: Zr,
            isAnimationActive: Xr,
            active: or,
            coordinate: Rr,
            hasPayload: Lr,
            offset: nr,
            position: Br,
            reverseDirection: Nr,
            useTranslate3d: Ur,
            viewBox: zr,
            wrapperStyle: pr
          }, function(rr, Wr) {
            return mr.isValidElement(rr) ? mr.cloneElement(rr, Wr) : "function" === typeof rr ? mr.createElement(rr, Wr) : mr.createElement(Dr, Wr)
          }(dr, Mr(Mr({}, this.props), {}, {
            payload: Kr
          })))
        }
      }]) && Jr(or.prototype, xr), Vr && Jr(or, Vr), Object.defineProperty(or, "prototype", {
        writable: !1
      }), or;
      var or, xr, Vr
    }(mr.PureComponent);
    Yr(ir, "displayName", "Tooltip"), Yr(ir, "defaultProps", {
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
      isAnimationActive: !tr.c.isSsr,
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
  8170: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => gr
    });
    var mr = or(68),
      xr = or(7261),
      Vr = or(7632),
      Zr = ["children", "className"];

    function dr() {
      return dr = Object.assign ? Object.assign.bind() : function(rr) {
        for (var Wr = 1; Wr < arguments.length; Wr++) {
          var or = arguments[Wr];
          for (var mr in or) Object.prototype.hasOwnProperty.call(or, mr) && (rr[mr] = or[mr])
        }
        return rr
      }, dr.apply(this, arguments)
    }

    function Rr(rr, Wr) {
      if (null == rr) return {};
      var or, mr, xr = function(rr, Wr) {
        if (null == rr) return {};
        var or = {};
        for (var mr in rr)
          if (Object.prototype.hasOwnProperty.call(rr, mr)) {
            if (Wr.indexOf(mr) >= 0) continue;
            or[mr] = rr[mr]
          } return or
      }(rr, Wr);
      if (Object.getOwnPropertySymbols) {
        var Vr = Object.getOwnPropertySymbols(rr);
        for (mr = 0; mr < Vr.length; mr++) or = Vr[mr], Wr.indexOf(or) >= 0 || Object.prototype.propertyIsEnumerable.call(rr, or) && (xr[or] = rr[or])
      }
      return xr
    }
    var gr = mr.forwardRef((function(rr, Wr) {
      var or = rr.children,
        gr = rr.className,
        Xr = Rr(rr, Zr),
        nr = (0, xr.d)("recharts-layer", gr);
      return mr.createElement("g", dr({
        className: nr
      }, (0, Vr.c)(Xr, !0), {
        ref: Wr
      }), or)
    }))
  },
  8163: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => gr
    });
    var mr = or(68),
      xr = or(7261),
      Vr = or(7632),
      Zr = ["children", "width", "height", "viewBox", "className", "style", "title", "desc"];

    function dr() {
      return dr = Object.assign ? Object.assign.bind() : function(rr) {
        for (var Wr = 1; Wr < arguments.length; Wr++) {
          var or = arguments[Wr];
          for (var mr in or) Object.prototype.hasOwnProperty.call(or, mr) && (rr[mr] = or[mr])
        }
        return rr
      }, dr.apply(this, arguments)
    }

    function Rr(rr, Wr) {
      if (null == rr) return {};
      var or, mr, xr = function(rr, Wr) {
        if (null == rr) return {};
        var or = {};
        for (var mr in rr)
          if (Object.prototype.hasOwnProperty.call(rr, mr)) {
            if (Wr.indexOf(mr) >= 0) continue;
            or[mr] = rr[mr]
          } return or
      }(rr, Wr);
      if (Object.getOwnPropertySymbols) {
        var Vr = Object.getOwnPropertySymbols(rr);
        for (mr = 0; mr < Vr.length; mr++) or = Vr[mr], Wr.indexOf(or) >= 0 || Object.prototype.propertyIsEnumerable.call(rr, or) && (xr[or] = rr[or])
      }
      return xr
    }

    function gr(rr) {
      var Wr = rr.children,
        or = rr.width,
        gr = rr.height,
        Xr = rr.viewBox,
        nr = rr.className,
        Sr = rr.style,
        Er = rr.title,
        Br = rr.desc,
        Nr = Rr(rr, Zr),
        Ur = Xr || {
          width: or,
          height: gr,
          x: 0,
          y: 0
        },
        zr = (0, xr.d)("recharts-surface", nr);
      return mr.createElement("svg", dr({}, (0, Vr.c)(Nr, !0, "svg"), {
        className: zr,
        width: or,
        height: gr,
        style: Sr,
        viewBox: "".concat(Ur.x, " ").concat(Ur.y, " ").concat(Ur.width, " ").concat(Ur.height)
      }), mr.createElement("title", null, Er), mr.createElement("desc", null, Br), Wr)
    }
  },
  8549: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => pr,
      g: () => lr,
      i: () => fr,
      j: () => Ar,
      l: () => Kr,
      n: () => Cr,
      p: () => ar,
      q: () => Lr,
      s: () => Fr,
      t: () => Qr
    });
    var mr = or(68),
      xr = or(8154),
      Vr = or(8555),
      Zr = or.n(Vr),
      dr = or(8471),
      Rr = or.n(dr),
      gr = or(7414),
      Xr = or.n(gr)()((function(rr) {
        return {
          x: rr.left,
          y: rr.top,
          width: rr.width,
          height: rr.height
        }
      }), (function(rr) {
        return ["l", rr.left, "t", rr.top, "w", rr.width, "h", rr.height].join("")
      })),
      nr = or(7361);
    var Sr = (0, mr.createContext)(void 0),
      Er = (0, mr.createContext)(void 0),
      Br = (0, mr.createContext)(void 0),
      Nr = (0, mr.createContext)({}),
      Ur = (0, mr.createContext)(void 0),
      zr = (0, mr.createContext)(0),
      Dr = (0, mr.createContext)(0),
      pr = function(rr) {
        var Wr = rr.state,
          or = Wr.xAxisMap,
          xr = Wr.yAxisMap,
          Vr = Wr.offset,
          Zr = rr.clipPathId,
          dr = rr.children,
          Rr = rr.width,
          gr = rr.height,
          nr = Xr(Vr);
        return mr.createElement(Sr.Provider, {
          value: or
        }, mr.createElement(Er.Provider, {
          value: xr
        }, mr.createElement(Nr.Provider, {
          value: Vr
        }, mr.createElement(Br.Provider, {
          value: nr
        }, mr.createElement(Ur.Provider, {
          value: Zr
        }, mr.createElement(zr.Provider, {
          value: gr
        }, mr.createElement(Dr.Provider, {
          value: Rr
        }, dr)))))))
      },
      Kr = function() {
        return (0, mr.useContext)(Ur)
      };
    var Lr = function(rr) {
        var Wr = (0, mr.useContext)(Sr);
        null == Wr && (0, xr.d)(!1);
        var or = Wr[rr];
        return null == or && (0, xr.d)(!1), or
      },
      lr = function() {
        var rr = (0, mr.useContext)(Sr);
        return (0, nr.h)(rr)
      },
      Qr = function() {
        var rr = (0, mr.useContext)(Er);
        return Zr()(rr, (function(rr) {
          return Rr()(rr.domain, Number.isFinite)
        })) || (0, nr.h)(rr)
      },
      Fr = function(rr) {
        var Wr = (0, mr.useContext)(Er);
        null == Wr && (0, xr.d)(!1);
        var or = Wr[rr];
        return null == or && (0, xr.d)(!1), or
      },
      ar = function() {
        return (0, mr.useContext)(Br)
      },
      Cr = function() {
        return (0, mr.useContext)(Nr)
      },
      Ar = function() {
        return (0, mr.useContext)(Dr)
      },
      fr = function() {
        return (0, mr.useContext)(zr)
      }
  },
  8575: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => yr
    });
    var mr = or(68);

    function xr() {}

    function Vr(rr, Wr, or) {
      rr._context.bezierCurveTo((2 * rr._x0 + rr._x1) / 3, (2 * rr._y0 + rr._y1) / 3, (rr._x0 + 2 * rr._x1) / 3, (rr._y0 + 2 * rr._y1) / 3, (rr._x0 + 4 * rr._x1 + Wr) / 6, (rr._y0 + 4 * rr._y1 + or) / 6)
    }

    function Zr(rr) {
      this._context = rr
    }

    function dr(rr) {
      this._context = rr
    }

    function Rr(rr) {
      this._context = rr
    }
    Zr.prototype = {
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
            Vr(this, this._x1, this._y1);
          case 2:
            this._context.lineTo(this._x1, this._y1)
        }(this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line
      },
      point: function(rr, Wr) {
        switch (rr = +rr, Wr = +Wr, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(rr, Wr) : this._context.moveTo(rr, Wr);
            break;
          case 1:
            this._point = 2;
            break;
          case 2:
            this._point = 3, this._context.lineTo((5 * this._x0 + this._x1) / 6, (5 * this._y0 + this._y1) / 6);
          default:
            Vr(this, rr, Wr)
        }
        this._x0 = this._x1, this._x1 = rr, this._y0 = this._y1, this._y1 = Wr
      }
    }, dr.prototype = {
      areaStart: xr,
      areaEnd: xr,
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
      point: function(rr, Wr) {
        switch (rr = +rr, Wr = +Wr, this._point) {
          case 0:
            this._point = 1, this._x2 = rr, this._y2 = Wr;
            break;
          case 1:
            this._point = 2, this._x3 = rr, this._y3 = Wr;
            break;
          case 2:
            this._point = 3, this._x4 = rr, this._y4 = Wr, this._context.moveTo((this._x0 + 4 * this._x1 + rr) / 6, (this._y0 + 4 * this._y1 + Wr) / 6);
            break;
          default:
            Vr(this, rr, Wr)
        }
        this._x0 = this._x1, this._x1 = rr, this._y0 = this._y1, this._y1 = Wr
      }
    }, Rr.prototype = {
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
      point: function(rr, Wr) {
        switch (rr = +rr, Wr = +Wr, this._point) {
          case 0:
            this._point = 1;
            break;
          case 1:
            this._point = 2;
            break;
          case 2:
            this._point = 3;
            var or = (this._x0 + 4 * this._x1 + rr) / 6,
              mr = (this._y0 + 4 * this._y1 + Wr) / 6;
            this._line ? this._context.lineTo(or, mr) : this._context.moveTo(or, mr);
            break;
          case 3:
            this._point = 4;
          default:
            Vr(this, rr, Wr)
        }
        this._x0 = this._x1, this._x1 = rr, this._y0 = this._y1, this._y1 = Wr
      }
    };
    class gr {
      constructor(rr, Wr) {
        this._context = rr, this._x = Wr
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
      point(rr, Wr) {
        switch (rr = +rr, Wr = +Wr, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(rr, Wr) : this._context.moveTo(rr, Wr);
            break;
          case 1:
            this._point = 2;
          default:
            this._x ? this._context.bezierCurveTo(this._x0 = (this._x0 + rr) / 2, this._y0, this._x0, Wr, rr, Wr) : this._context.bezierCurveTo(this._x0, this._y0 = (this._y0 + Wr) / 2, rr, this._y0, rr, Wr)
        }
        this._x0 = rr, this._y0 = Wr
      }
    }

    function Xr(rr) {
      this._context = rr
    }

    function nr(rr) {
      this._context = rr
    }

    function Sr(rr) {
      return new nr(rr)
    }

    function Er(rr) {
      return rr < 0 ? -1 : 1
    }

    function Br(rr, Wr, or) {
      var mr = rr._x1 - rr._x0,
        xr = Wr - rr._x1,
        Vr = (rr._y1 - rr._y0) / (mr || xr < 0 && -0),
        Zr = (or - rr._y1) / (xr || mr < 0 && -0),
        dr = (Vr * xr + Zr * mr) / (mr + xr);
      return (Er(Vr) + Er(Zr)) * Math.min(Math.abs(Vr), Math.abs(Zr), .5 * Math.abs(dr)) || 0
    }

    function Nr(rr, Wr) {
      var or = rr._x1 - rr._x0;
      return or ? (3 * (rr._y1 - rr._y0) / or - Wr) / 2 : Wr
    }

    function Ur(rr, Wr, or) {
      var mr = rr._x0,
        xr = rr._y0,
        Vr = rr._x1,
        Zr = rr._y1,
        dr = (Vr - mr) / 3;
      rr._context.bezierCurveTo(mr + dr, xr + dr * Wr, Vr - dr, Zr - dr * or, Vr, Zr)
    }

    function zr(rr) {
      this._context = rr
    }

    function Dr(rr) {
      this._context = new pr(rr)
    }

    function pr(rr) {
      this._context = rr
    }

    function Kr(rr) {
      this._context = rr
    }

    function Lr(rr) {
      var Wr, or, mr = rr.length - 1,
        xr = new Array(mr),
        Vr = new Array(mr),
        Zr = new Array(mr);
      for (xr[0] = 0, Vr[0] = 2, Zr[0] = rr[0] + 2 * rr[1], Wr = 1; Wr < mr - 1; ++Wr) xr[Wr] = 1, Vr[Wr] = 4, Zr[Wr] = 4 * rr[Wr] + 2 * rr[Wr + 1];
      for (xr[mr - 1] = 2, Vr[mr - 1] = 7, Zr[mr - 1] = 8 * rr[mr - 1] + rr[mr], Wr = 1; Wr < mr; ++Wr) or = xr[Wr] / Vr[Wr - 1], Vr[Wr] -= or, Zr[Wr] -= or * Zr[Wr - 1];
      for (xr[mr - 1] = Zr[mr - 1] / Vr[mr - 1], Wr = mr - 2; Wr >= 0; --Wr) xr[Wr] = (Zr[Wr] - xr[Wr + 1]) / Vr[Wr];
      for (Vr[mr - 1] = (rr[mr] + xr[mr - 1]) / 2, Wr = 0; Wr < mr - 1; ++Wr) Vr[Wr] = 2 * rr[Wr + 1] - xr[Wr + 1];
      return [xr, Vr]
    }

    function lr(rr, Wr) {
      this._context = rr, this._t = Wr
    }
    Xr.prototype = {
      areaStart: xr,
      areaEnd: xr,
      lineStart: function() {
        this._point = 0
      },
      lineEnd: function() {
        this._point && this._context.closePath()
      },
      point: function(rr, Wr) {
        rr = +rr, Wr = +Wr, this._point ? this._context.lineTo(rr, Wr) : (this._point = 1, this._context.moveTo(rr, Wr))
      }
    }, nr.prototype = {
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
      point: function(rr, Wr) {
        switch (rr = +rr, Wr = +Wr, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(rr, Wr) : this._context.moveTo(rr, Wr);
            break;
          case 1:
            this._point = 2;
          default:
            this._context.lineTo(rr, Wr)
        }
      }
    }, zr.prototype = {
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
            Ur(this, this._t0, Nr(this, this._t0))
        }(this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line
      },
      point: function(rr, Wr) {
        var or = NaN;
        if (Wr = +Wr, (rr = +rr) !== this._x1 || Wr !== this._y1) {
          switch (this._point) {
            case 0:
              this._point = 1, this._line ? this._context.lineTo(rr, Wr) : this._context.moveTo(rr, Wr);
              break;
            case 1:
              this._point = 2;
              break;
            case 2:
              this._point = 3, Ur(this, Nr(this, or = Br(this, rr, Wr)), or);
              break;
            default:
              Ur(this, this._t0, or = Br(this, rr, Wr))
          }
          this._x0 = this._x1, this._x1 = rr, this._y0 = this._y1, this._y1 = Wr, this._t0 = or
        }
      }
    }, (Dr.prototype = Object.create(zr.prototype)).point = function(rr, Wr) {
      zr.prototype.point.call(this, Wr, rr)
    }, pr.prototype = {
      moveTo: function(rr, Wr) {
        this._context.moveTo(Wr, rr)
      },
      closePath: function() {
        this._context.closePath()
      },
      lineTo: function(rr, Wr) {
        this._context.lineTo(Wr, rr)
      },
      bezierCurveTo: function(rr, Wr, or, mr, xr, Vr) {
        this._context.bezierCurveTo(Wr, rr, mr, or, Vr, xr)
      }
    }, Kr.prototype = {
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
          Wr = this._y,
          or = rr.length;
        if (or)
          if (this._line ? this._context.lineTo(rr[0], Wr[0]) : this._context.moveTo(rr[0], Wr[0]), 2 === or) this._context.lineTo(rr[1], Wr[1]);
          else
            for (var mr = Lr(rr), xr = Lr(Wr), Vr = 0, Zr = 1; Zr < or; ++Vr, ++Zr) this._context.bezierCurveTo(mr[0][Vr], xr[0][Vr], mr[1][Vr], xr[1][Vr], rr[Zr], Wr[Zr]);
        (this._line || 0 !== this._line && 1 === or) && this._context.closePath(), this._line = 1 - this._line, this._x = this._y = null
      },
      point: function(rr, Wr) {
        this._x.push(+rr), this._y.push(+Wr)
      }
    }, lr.prototype = {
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
      point: function(rr, Wr) {
        switch (rr = +rr, Wr = +Wr, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(rr, Wr) : this._context.moveTo(rr, Wr);
            break;
          case 1:
            this._point = 2;
          default:
            if (this._t <= 0) this._context.lineTo(this._x, Wr), this._context.lineTo(rr, Wr);
            else {
              var or = this._x * (1 - this._t) + rr * this._t;
              this._context.lineTo(or, this._y), this._context.lineTo(or, Wr)
            }
        }
        this._x = rr, this._y = Wr
      }
    };
    var Qr = or(8433),
      Fr = or(8298),
      ar = or(8300);

    function Cr(rr) {
      return rr[0]
    }

    function Ar(rr) {
      return rr[1]
    }

    function fr(rr, Wr) {
      var or = (0, Fr.c)(!0),
        mr = null,
        xr = Sr,
        Vr = null,
        Zr = (0, ar.e)(dr);

      function dr(dr) {
        var Rr, gr, Xr, nr = (dr = (0, Qr.c)(dr)).length,
          Sr = !1;
        for (null == mr && (Vr = xr(Xr = Zr())), Rr = 0; Rr <= nr; ++Rr) !(Rr < nr && or(gr = dr[Rr], Rr, dr)) === Sr && ((Sr = !Sr) ? Vr.lineStart() : Vr.lineEnd()), Sr && Vr.point(+rr(gr, Rr, dr), +Wr(gr, Rr, dr));
        if (Xr) return Vr = null, Xr + "" || null
      }
      return rr = "function" === typeof rr ? rr : void 0 === rr ? Cr : (0, Fr.c)(rr), Wr = "function" === typeof Wr ? Wr : void 0 === Wr ? Ar : (0, Fr.c)(Wr), dr.x = function(Wr) {
        return arguments.length ? (rr = "function" === typeof Wr ? Wr : (0, Fr.c)(+Wr), dr) : rr
      }, dr.y = function(rr) {
        return arguments.length ? (Wr = "function" === typeof rr ? rr : (0, Fr.c)(+rr), dr) : Wr
      }, dr.defined = function(rr) {
        return arguments.length ? (or = "function" === typeof rr ? rr : (0, Fr.c)(!!rr), dr) : or
      }, dr.curve = function(rr) {
        return arguments.length ? (xr = rr, null != mr && (Vr = xr(mr)), dr) : xr
      }, dr.context = function(rr) {
        return arguments.length ? (null == rr ? mr = Vr = null : Vr = xr(mr = rr), dr) : mr
      }, dr
    }

    function wr(rr, Wr, or) {
      var mr = null,
        xr = (0, Fr.c)(!0),
        Vr = null,
        Zr = Sr,
        dr = null,
        Rr = (0, ar.e)(gr);

      function gr(gr) {
        var Xr, nr, Sr, Er, Br, Nr = (gr = (0, Qr.c)(gr)).length,
          Ur = !1,
          zr = new Array(Nr),
          Dr = new Array(Nr);
        for (null == Vr && (dr = Zr(Br = Rr())), Xr = 0; Xr <= Nr; ++Xr) {
          if (!(Xr < Nr && xr(Er = gr[Xr], Xr, gr)) === Ur)
            if (Ur = !Ur) nr = Xr, dr.areaStart(), dr.lineStart();
            else {
              for (dr.lineEnd(), dr.lineStart(), Sr = Xr - 1; Sr >= nr; --Sr) dr.point(zr[Sr], Dr[Sr]);
              dr.lineEnd(), dr.areaEnd()
            } Ur && (zr[Xr] = +rr(Er, Xr, gr), Dr[Xr] = +Wr(Er, Xr, gr), dr.point(mr ? +mr(Er, Xr, gr) : zr[Xr], or ? +or(Er, Xr, gr) : Dr[Xr]))
        }
        if (Br) return dr = null, Br + "" || null
      }

      function Xr() {
        return fr().defined(xr).curve(Zr).context(Vr)
      }
      return rr = "function" === typeof rr ? rr : void 0 === rr ? Cr : (0, Fr.c)(+rr), Wr = "function" === typeof Wr ? Wr : void 0 === Wr ? (0, Fr.c)(0) : (0, Fr.c)(+Wr), or = "function" === typeof or ? or : void 0 === or ? Ar : (0, Fr.c)(+or), gr.x = function(Wr) {
        return arguments.length ? (rr = "function" === typeof Wr ? Wr : (0, Fr.c)(+Wr), mr = null, gr) : rr
      }, gr.x0 = function(Wr) {
        return arguments.length ? (rr = "function" === typeof Wr ? Wr : (0, Fr.c)(+Wr), gr) : rr
      }, gr.x1 = function(rr) {
        return arguments.length ? (mr = null == rr ? null : "function" === typeof rr ? rr : (0, Fr.c)(+rr), gr) : mr
      }, gr.y = function(rr) {
        return arguments.length ? (Wr = "function" === typeof rr ? rr : (0, Fr.c)(+rr), or = null, gr) : Wr
      }, gr.y0 = function(rr) {
        return arguments.length ? (Wr = "function" === typeof rr ? rr : (0, Fr.c)(+rr), gr) : Wr
      }, gr.y1 = function(rr) {
        return arguments.length ? (or = null == rr ? null : "function" === typeof rr ? rr : (0, Fr.c)(+rr), gr) : or
      }, gr.lineX0 = gr.lineY0 = function() {
        return Xr().x(rr).y(Wr)
      }, gr.lineY1 = function() {
        return Xr().x(rr).y(or)
      }, gr.lineX1 = function() {
        return Xr().x(mr).y(Wr)
      }, gr.defined = function(rr) {
        return arguments.length ? (xr = "function" === typeof rr ? rr : (0, Fr.c)(!!rr), gr) : xr
      }, gr.curve = function(rr) {
        return arguments.length ? (Zr = rr, null != Vr && (dr = Zr(Vr)), gr) : Zr
      }, gr.context = function(rr) {
        return arguments.length ? (null == rr ? Vr = dr = null : dr = Zr(Vr = rr), gr) : Vr
      }, gr
    }
    var Or = or(8246),
      kr = or.n(Or),
      hr = or(7460),
      cr = or.n(hr),
      br = or(7261),
      Gr = or(7655),
      tr = or(7632),
      er = or(7361);

    function Ir(rr) {
      return Ir = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, Ir(rr)
    }

    function vr() {
      return vr = Object.assign ? Object.assign.bind() : function(rr) {
        for (var Wr = 1; Wr < arguments.length; Wr++) {
          var or = arguments[Wr];
          for (var mr in or) Object.prototype.hasOwnProperty.call(or, mr) && (rr[mr] = or[mr])
        }
        return rr
      }, vr.apply(this, arguments)
    }

    function Mr(rr, Wr) {
      var or = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var mr = Object.getOwnPropertySymbols(rr);
        Wr && (mr = mr.filter((function(Wr) {
          return Object.getOwnPropertyDescriptor(rr, Wr).enumerable
        }))), or.push.apply(or, mr)
      }
      return or
    }

    function Jr(rr) {
      for (var Wr = 1; Wr < arguments.length; Wr++) {
        var or = null != arguments[Wr] ? arguments[Wr] : {};
        Wr % 2 ? Mr(Object(or), !0).forEach((function(Wr) {
          qr(rr, Wr, or[Wr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(or)) : Mr(Object(or)).forEach((function(Wr) {
          Object.defineProperty(rr, Wr, Object.getOwnPropertyDescriptor(or, Wr))
        }))
      }
      return rr
    }

    function qr(rr, Wr, or) {
      return (Wr = function(rr) {
        var Wr = function(rr, Wr) {
          if ("object" != Ir(rr) || !rr) return rr;
          var or = rr[Symbol.toPrimitive];
          if (void 0 !== or) {
            var mr = or.call(rr, Wr || "default");
            if ("object" != Ir(mr)) return mr;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Wr ? String : Number)(rr)
        }(rr, "string");
        return "symbol" == Ir(Wr) ? Wr : Wr + ""
      }(Wr)) in rr ? Object.defineProperty(rr, Wr, {
        value: or,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Wr] = or, rr
    }
    var Hr = {
        curveBasisClosed: function(rr) {
          return new dr(rr)
        },
        curveBasisOpen: function(rr) {
          return new Rr(rr)
        },
        curveBasis: function(rr) {
          return new Zr(rr)
        },
        curveBumpX: function(rr) {
          return new gr(rr, !0)
        },
        curveBumpY: function(rr) {
          return new gr(rr, !1)
        },
        curveLinearClosed: function(rr) {
          return new Xr(rr)
        },
        curveLinear: Sr,
        curveMonotoneX: function(rr) {
          return new zr(rr)
        },
        curveMonotoneY: function(rr) {
          return new Dr(rr)
        },
        curveNatural: function(rr) {
          return new Kr(rr)
        },
        curveStep: function(rr) {
          return new lr(rr, .5)
        },
        curveStepAfter: function(rr) {
          return new lr(rr, 1)
        },
        curveStepBefore: function(rr) {
          return new lr(rr, 0)
        }
      },
      ur = function(rr) {
        return rr.x === +rr.x && rr.y === +rr.y
      },
      Tr = function(rr) {
        return rr.x
      },
      Yr = function(rr) {
        return rr.y
      },
      sr = function(rr) {
        var Wr, or = rr.type,
          mr = void 0 === or ? "linear" : or,
          xr = rr.points,
          Vr = void 0 === xr ? [] : xr,
          Zr = rr.baseLine,
          dr = rr.layout,
          Rr = rr.connectNulls,
          gr = void 0 !== Rr && Rr,
          Xr = function(rr, Wr) {
            if (cr()(rr)) return rr;
            var or = "curve".concat(kr()(rr));
            return "curveMonotone" !== or && "curveBump" !== or || !Wr ? Hr[or] || Sr : Hr["".concat(or).concat("vertical" === Wr ? "Y" : "X")]
          }(mr, dr),
          nr = gr ? Vr.filter((function(rr) {
            return ur(rr)
          })) : Vr;
        if (Array.isArray(Zr)) {
          var Er = gr ? Zr.filter((function(rr) {
              return ur(rr)
            })) : Zr,
            Br = nr.map((function(rr, Wr) {
              return Jr(Jr({}, rr), {}, {
                base: Er[Wr]
              })
            }));
          return (Wr = "vertical" === dr ? wr().y(Yr).x1(Tr).x0((function(rr) {
            return rr.base.x
          })) : wr().x(Tr).y1(Yr).y0((function(rr) {
            return rr.base.y
          }))).defined(ur).curve(Xr), Wr(Br)
        }
        return (Wr = "vertical" === dr && (0, er.w)(Zr) ? wr().y(Yr).x1(Tr).x0(Zr) : (0, er.w)(Zr) ? wr().x(Tr).y1(Yr).y0(Zr) : fr().x(Tr).y(Yr)).defined(ur).curve(Xr), Wr(nr)
      },
      yr = function(rr) {
        var Wr = rr.className,
          or = rr.points,
          xr = rr.path,
          Vr = rr.pathRef;
        if ((!or || !or.length) && !xr) return null;
        var Zr = or && or.length ? sr(rr) : xr;
        return mr.createElement("path", vr({}, (0, tr.c)(rr, !1), (0, Gr.n)(rr), {
          className: (0, br.d)("recharts-curve", Wr),
          d: Zr,
          ref: Vr
        }))
      }
  },
  8306: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Rr
    });
    var mr = or(68),
      xr = or(7261),
      Vr = or(7655),
      Zr = or(7632);

    function dr() {
      return dr = Object.assign ? Object.assign.bind() : function(rr) {
        for (var Wr = 1; Wr < arguments.length; Wr++) {
          var or = arguments[Wr];
          for (var mr in or) Object.prototype.hasOwnProperty.call(or, mr) && (rr[mr] = or[mr])
        }
        return rr
      }, dr.apply(this, arguments)
    }
    var Rr = function(rr) {
      var Wr = rr.cx,
        or = rr.cy,
        Rr = rr.r,
        gr = rr.className,
        Xr = (0, xr.d)("recharts-dot", gr);
      return Wr === +Wr && or === +or && Rr === +Rr ? mr.createElement("circle", dr({}, (0, Zr.c)(rr, !1), (0, Vr.n)(rr), {
        className: Xr,
        cx: Wr,
        cy: or,
        r: Rr
      })) : null
    }
  },
  8310: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => zr,
      e: () => Nr
    });
    var mr = or(68),
      xr = or(7261),
      Vr = or(8313),
      Zr = or(7632);

    function dr(rr) {
      return dr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, dr(rr)
    }

    function Rr() {
      return Rr = Object.assign ? Object.assign.bind() : function(rr) {
        for (var Wr = 1; Wr < arguments.length; Wr++) {
          var or = arguments[Wr];
          for (var mr in or) Object.prototype.hasOwnProperty.call(or, mr) && (rr[mr] = or[mr])
        }
        return rr
      }, Rr.apply(this, arguments)
    }

    function gr(rr, Wr) {
      return function(rr) {
        if (Array.isArray(rr)) return rr
      }(rr) || function(rr, Wr) {
        var or = null == rr ? null : "undefined" != typeof Symbol && rr[Symbol.iterator] || rr["@@iterator"];
        if (null != or) {
          var mr, xr, Vr, Zr, dr = [],
            Rr = !0,
            gr = !1;
          try {
            if (Vr = (or = or.call(rr)).next, 0 === Wr) {
              if (Object(or) !== or) return;
              Rr = !1
            } else
              for (; !(Rr = (mr = Vr.call(or)).done) && (dr.push(mr.value), dr.length !== Wr); Rr = !0);
          } catch (rr) {
            gr = !0, xr = rr
          } finally {
            try {
              if (!Rr && null != or.return && (Zr = or.return(), Object(Zr) !== Zr)) return
            } finally {
              if (gr) throw xr
            }
          }
          return dr
        }
      }(rr, Wr) || function(rr, Wr) {
        if (!rr) return;
        if ("string" === typeof rr) return Xr(rr, Wr);
        var or = Object.prototype.toString.call(rr).slice(8, -1);
        "Object" === or && rr.constructor && (or = rr.constructor.name);
        if ("Map" === or || "Set" === or) return Array.from(rr);
        if ("Arguments" === or || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(or)) return Xr(rr, Wr)
      }(rr, Wr) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Xr(rr, Wr) {
      (null == Wr || Wr > rr.length) && (Wr = rr.length);
      for (var or = 0, mr = new Array(Wr); or < Wr; or++) mr[or] = rr[or];
      return mr
    }

    function nr(rr, Wr) {
      var or = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var mr = Object.getOwnPropertySymbols(rr);
        Wr && (mr = mr.filter((function(Wr) {
          return Object.getOwnPropertyDescriptor(rr, Wr).enumerable
        }))), or.push.apply(or, mr)
      }
      return or
    }

    function Sr(rr) {
      for (var Wr = 1; Wr < arguments.length; Wr++) {
        var or = null != arguments[Wr] ? arguments[Wr] : {};
        Wr % 2 ? nr(Object(or), !0).forEach((function(Wr) {
          Er(rr, Wr, or[Wr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(or)) : nr(Object(or)).forEach((function(Wr) {
          Object.defineProperty(rr, Wr, Object.getOwnPropertyDescriptor(or, Wr))
        }))
      }
      return rr
    }

    function Er(rr, Wr, or) {
      return (Wr = function(rr) {
        var Wr = function(rr, Wr) {
          if ("object" != dr(rr) || !rr) return rr;
          var or = rr[Symbol.toPrimitive];
          if (void 0 !== or) {
            var mr = or.call(rr, Wr || "default");
            if ("object" != dr(mr)) return mr;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Wr ? String : Number)(rr)
        }(rr, "string");
        return "symbol" == dr(Wr) ? Wr : Wr + ""
      }(Wr)) in rr ? Object.defineProperty(rr, Wr, {
        value: or,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Wr] = or, rr
    }
    var Br = function(rr, Wr, or, mr, xr) {
        var Vr, Zr = Math.min(Math.abs(or) / 2, Math.abs(mr) / 2),
          dr = mr >= 0 ? 1 : -1,
          Rr = or >= 0 ? 1 : -1,
          gr = mr >= 0 && or >= 0 || mr < 0 && or < 0 ? 1 : 0;
        if (Zr > 0 && xr instanceof Array) {
          for (var Xr = [0, 0, 0, 0], nr = 0; nr < 4; nr++) Xr[nr] = xr[nr] > Zr ? Zr : xr[nr];
          Vr = "M".concat(rr, ",").concat(Wr + dr * Xr[0]), Xr[0] > 0 && (Vr += "A ".concat(Xr[0], ",").concat(Xr[0], ",0,0,").concat(gr, ",").concat(rr + Rr * Xr[0], ",").concat(Wr)), Vr += "L ".concat(rr + or - Rr * Xr[1], ",").concat(Wr), Xr[1] > 0 && (Vr += "A ".concat(Xr[1], ",").concat(Xr[1], ",0,0,").concat(gr, ",\n        ").concat(rr + or, ",").concat(Wr + dr * Xr[1])), Vr += "L ".concat(rr + or, ",").concat(Wr + mr - dr * Xr[2]), Xr[2] > 0 && (Vr += "A ".concat(Xr[2], ",").concat(Xr[2], ",0,0,").concat(gr, ",\n        ").concat(rr + or - Rr * Xr[2], ",").concat(Wr + mr)), Vr += "L ".concat(rr + Rr * Xr[3], ",").concat(Wr + mr), Xr[3] > 0 && (Vr += "A ".concat(Xr[3], ",").concat(Xr[3], ",0,0,").concat(gr, ",\n        ").concat(rr, ",").concat(Wr + mr - dr * Xr[3])), Vr += "Z"
        } else if (Zr > 0 && xr === +xr && xr > 0) {
          var Sr = Math.min(Zr, xr);
          Vr = "M ".concat(rr, ",").concat(Wr + dr * Sr, "\n            A ").concat(Sr, ",").concat(Sr, ",0,0,").concat(gr, ",").concat(rr + Rr * Sr, ",").concat(Wr, "\n            L ").concat(rr + or - Rr * Sr, ",").concat(Wr, "\n            A ").concat(Sr, ",").concat(Sr, ",0,0,").concat(gr, ",").concat(rr + or, ",").concat(Wr + dr * Sr, "\n            L ").concat(rr + or, ",").concat(Wr + mr - dr * Sr, "\n            A ").concat(Sr, ",").concat(Sr, ",0,0,").concat(gr, ",").concat(rr + or - Rr * Sr, ",").concat(Wr + mr, "\n            L ").concat(rr + Rr * Sr, ",").concat(Wr + mr, "\n            A ").concat(Sr, ",").concat(Sr, ",0,0,").concat(gr, ",").concat(rr, ",").concat(Wr + mr - dr * Sr, " Z")
        } else Vr = "M ".concat(rr, ",").concat(Wr, " h ").concat(or, " v ").concat(mr, " h ").concat(-or, " Z");
        return Vr
      },
      Nr = function(rr, Wr) {
        if (!rr || !Wr) return !1;
        var or = rr.x,
          mr = rr.y,
          xr = Wr.x,
          Vr = Wr.y,
          Zr = Wr.width,
          dr = Wr.height;
        if (Math.abs(Zr) > 0 && Math.abs(dr) > 0) {
          var Rr = Math.min(xr, xr + Zr),
            gr = Math.max(xr, xr + Zr),
            Xr = Math.min(Vr, Vr + dr),
            nr = Math.max(Vr, Vr + dr);
          return or >= Rr && or <= gr && mr >= Xr && mr <= nr
        }
        return !1
      },
      Ur = {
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
      zr = function(rr) {
        var Wr = Sr(Sr({}, Ur), rr),
          or = (0, mr.useRef)(),
          dr = gr((0, mr.useState)(-1), 2),
          Xr = dr[0],
          nr = dr[1];
        (0, mr.useEffect)((function() {
          if (or.current && or.current.getTotalLength) try {
            var rr = or.current.getTotalLength();
            rr && nr(rr)
          } catch (Wr) {}
        }), []);
        var Er = Wr.x,
          Nr = Wr.y,
          zr = Wr.width,
          Dr = Wr.height,
          pr = Wr.radius,
          Kr = Wr.className,
          Lr = Wr.animationEasing,
          lr = Wr.animationDuration,
          Qr = Wr.animationBegin,
          Fr = Wr.isAnimationActive,
          ar = Wr.isUpdateAnimationActive;
        if (Er !== +Er || Nr !== +Nr || zr !== +zr || Dr !== +Dr || 0 === zr || 0 === Dr) return null;
        var Cr = (0, xr.d)("recharts-rectangle", Kr);
        return ar ? mr.createElement(Vr.b, {
          canBegin: Xr > 0,
          from: {
            width: zr,
            height: Dr,
            x: Er,
            y: Nr
          },
          to: {
            width: zr,
            height: Dr,
            x: Er,
            y: Nr
          },
          duration: lr,
          animationEasing: Lr,
          isActive: ar
        }, (function(rr) {
          var xr = rr.width,
            dr = rr.height,
            gr = rr.x,
            nr = rr.y;
          return mr.createElement(Vr.b, {
            canBegin: Xr > 0,
            from: "0px ".concat(-1 === Xr ? 1 : Xr, "px"),
            to: "".concat(Xr, "px 0px"),
            attributeName: "strokeDasharray",
            vn: Qr,
            duration: lr,
            isActive: Fr,
            easing: Lr
          }, mr.createElement("path", Rr({}, (0, Zr.c)(Wr, !0), {
            className: Cr,
            d: Br(gr, nr, xr, dr, pr),
            ref: or
          })))
        })) : mr.createElement("path", Rr({}, (0, Zr.c)(Wr, !0), {
          className: Cr,
          d: Br(Er, Nr, zr, Dr, pr)
        }))
      }
  },
  8522: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Ur
    });
    var mr = or(68),
      xr = or(7261),
      Vr = or(7632),
      Zr = or(8445),
      dr = or(7361);

    function Rr(rr) {
      return Rr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, Rr(rr)
    }

    function gr() {
      return gr = Object.assign ? Object.assign.bind() : function(rr) {
        for (var Wr = 1; Wr < arguments.length; Wr++) {
          var or = arguments[Wr];
          for (var mr in or) Object.prototype.hasOwnProperty.call(or, mr) && (rr[mr] = or[mr])
        }
        return rr
      }, gr.apply(this, arguments)
    }

    function Xr(rr, Wr) {
      var or = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var mr = Object.getOwnPropertySymbols(rr);
        Wr && (mr = mr.filter((function(Wr) {
          return Object.getOwnPropertyDescriptor(rr, Wr).enumerable
        }))), or.push.apply(or, mr)
      }
      return or
    }

    function nr(rr) {
      for (var Wr = 1; Wr < arguments.length; Wr++) {
        var or = null != arguments[Wr] ? arguments[Wr] : {};
        Wr % 2 ? Xr(Object(or), !0).forEach((function(Wr) {
          Sr(rr, Wr, or[Wr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(or)) : Xr(Object(or)).forEach((function(Wr) {
          Object.defineProperty(rr, Wr, Object.getOwnPropertyDescriptor(or, Wr))
        }))
      }
      return rr
    }

    function Sr(rr, Wr, or) {
      return (Wr = function(rr) {
        var Wr = function(rr, Wr) {
          if ("object" != Rr(rr) || !rr) return rr;
          var or = rr[Symbol.toPrimitive];
          if (void 0 !== or) {
            var mr = or.call(rr, Wr || "default");
            if ("object" != Rr(mr)) return mr;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Wr ? String : Number)(rr)
        }(rr, "string");
        return "symbol" == Rr(Wr) ? Wr : Wr + ""
      }(Wr)) in rr ? Object.defineProperty(rr, Wr, {
        value: or,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Wr] = or, rr
    }
    var Er = function(rr) {
        var Wr = rr.cx,
          or = rr.cy,
          mr = rr.radius,
          xr = rr.angle,
          Vr = rr.sign,
          dr = rr.isExternal,
          Rr = rr.cornerRadius,
          gr = rr.cornerIsExternal,
          Xr = Rr * (dr ? 1 : -1) + mr,
          nr = Math.asin(Rr / Xr) / Zr.c,
          Sr = gr ? xr : xr + Vr * nr,
          Er = gr ? xr - Vr * nr : xr;
        return {
          center: (0, Zr.j)(Wr, or, Xr, Sr),
          circleTangency: (0, Zr.j)(Wr, or, mr, Sr),
          lineTangency: (0, Zr.j)(Wr, or, Xr * Math.cos(nr * Zr.c), Er),
          Ln: nr
        }
      },
      Br = function(rr) {
        var Wr = rr.cx,
          or = rr.cy,
          mr = rr.innerRadius,
          xr = rr.outerRadius,
          Vr = rr.startAngle,
          Rr = function(rr, Wr) {
            return (0, dr.y)(Wr - rr) * Math.min(Math.abs(Wr - rr), 359.999)
          }(Vr, rr.endAngle),
          gr = Vr + Rr,
          Xr = (0, Zr.j)(Wr, or, xr, Vr),
          nr = (0, Zr.j)(Wr, or, xr, gr),
          Sr = "M ".concat(Xr.x, ",").concat(Xr.y, "\n    A ").concat(xr, ",").concat(xr, ",0,\n    ").concat(+(Math.abs(Rr) > 180), ",").concat(+(Vr > gr), ",\n    ").concat(nr.x, ",").concat(nr.y, "\n  ");
        if (mr > 0) {
          var Er = (0, Zr.j)(Wr, or, mr, Vr),
            Br = (0, Zr.j)(Wr, or, mr, gr);
          Sr += "L ".concat(Br.x, ",").concat(Br.y, "\n            A ").concat(mr, ",").concat(mr, ",0,\n            ").concat(+(Math.abs(Rr) > 180), ",").concat(+(Vr <= gr), ",\n            ").concat(Er.x, ",").concat(Er.y, " Z")
        } else Sr += "L ".concat(Wr, ",").concat(or, " Z");
        return Sr
      },
      Nr = {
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
      Ur = function(rr) {
        var Wr = nr(nr({}, Nr), rr),
          or = Wr.cx,
          Zr = Wr.cy,
          Rr = Wr.innerRadius,
          Xr = Wr.outerRadius,
          Sr = Wr.cornerRadius,
          Ur = Wr.forceCornerRadius,
          zr = Wr.cornerIsExternal,
          Dr = Wr.startAngle,
          pr = Wr.endAngle,
          Kr = Wr.className;
        if (Xr < Rr || Dr === pr) return null;
        var Lr, lr = (0, xr.d)("recharts-sector", Kr),
          Qr = Xr - Rr,
          Fr = (0, dr.l)(Sr, Qr, 0, !0);
        return Lr = Fr > 0 && Math.abs(Dr - pr) < 360 ? function(rr) {
          var Wr = rr.cx,
            or = rr.cy,
            mr = rr.innerRadius,
            xr = rr.outerRadius,
            Vr = rr.cornerRadius,
            Zr = rr.forceCornerRadius,
            Rr = rr.cornerIsExternal,
            gr = rr.startAngle,
            Xr = rr.endAngle,
            nr = (0, dr.y)(Xr - gr),
            Sr = Er({
              cx: Wr,
              cy: or,
              radius: xr,
              angle: gr,
              sign: nr,
              cornerRadius: Vr,
              cornerIsExternal: Rr
            }),
            Nr = Sr.circleTangency,
            Ur = Sr.lineTangency,
            zr = Sr.Ln,
            Dr = Er({
              cx: Wr,
              cy: or,
              radius: xr,
              angle: Xr,
              sign: -nr,
              cornerRadius: Vr,
              cornerIsExternal: Rr
            }),
            pr = Dr.circleTangency,
            Kr = Dr.lineTangency,
            Lr = Dr.Ln,
            lr = Rr ? Math.abs(gr - Xr) : Math.abs(gr - Xr) - zr - Lr;
          if (lr < 0) return Zr ? "M ".concat(Ur.x, ",").concat(Ur.y, "\n        a").concat(Vr, ",").concat(Vr, ",0,0,1,").concat(2 * Vr, ",0\n        a").concat(Vr, ",").concat(Vr, ",0,0,1,").concat(2 * -Vr, ",0\n      ") : Br({
            cx: Wr,
            cy: or,
            innerRadius: mr,
            outerRadius: xr,
            startAngle: gr,
            endAngle: Xr
          });
          var Qr = "M ".concat(Ur.x, ",").concat(Ur.y, "\n    A").concat(Vr, ",").concat(Vr, ",0,0,").concat(+(nr < 0), ",").concat(Nr.x, ",").concat(Nr.y, "\n    A").concat(xr, ",").concat(xr, ",0,").concat(+(lr > 180), ",").concat(+(nr < 0), ",").concat(pr.x, ",").concat(pr.y, "\n    A").concat(Vr, ",").concat(Vr, ",0,0,").concat(+(nr < 0), ",").concat(Kr.x, ",").concat(Kr.y, "\n  ");
          if (mr > 0) {
            var Fr = Er({
                cx: Wr,
                cy: or,
                radius: mr,
                angle: gr,
                sign: nr,
                isExternal: !0,
                cornerRadius: Vr,
                cornerIsExternal: Rr
              }),
              ar = Fr.circleTangency,
              Cr = Fr.lineTangency,
              Ar = Fr.Ln,
              fr = Er({
                cx: Wr,
                cy: or,
                radius: mr,
                angle: Xr,
                sign: -nr,
                isExternal: !0,
                cornerRadius: Vr,
                cornerIsExternal: Rr
              }),
              wr = fr.circleTangency,
              Or = fr.lineTangency,
              kr = fr.Ln,
              hr = Rr ? Math.abs(gr - Xr) : Math.abs(gr - Xr) - Ar - kr;
            if (hr < 0 && 0 === Vr) return "".concat(Qr, "L").concat(Wr, ",").concat(or, "Z");
            Qr += "L".concat(Or.x, ",").concat(Or.y, "\n      A").concat(Vr, ",").concat(Vr, ",0,0,").concat(+(nr < 0), ",").concat(wr.x, ",").concat(wr.y, "\n      A").concat(mr, ",").concat(mr, ",0,").concat(+(hr > 180), ",").concat(+(nr > 0), ",").concat(ar.x, ",").concat(ar.y, "\n      A").concat(Vr, ",").concat(Vr, ",0,0,").concat(+(nr < 0), ",").concat(Cr.x, ",").concat(Cr.y, "Z")
          } else Qr += "L".concat(Wr, ",").concat(or, "Z");
          return Qr
        }({
          cx: or,
          cy: Zr,
          innerRadius: Rr,
          outerRadius: Xr,
          cornerRadius: Math.min(Fr, Qr / 2),
          forceCornerRadius: Ur,
          cornerIsExternal: zr,
          startAngle: Dr,
          endAngle: pr
        }) : Br({
          cx: or,
          cy: Zr,
          innerRadius: Rr,
          outerRadius: Xr,
          startAngle: Dr,
          endAngle: pr
        }), mr.createElement("path", gr({}, (0, Vr.c)(Wr, !0), {
          className: lr,
          d: Lr,
          role: "img"
        }))
      }
  },
  8240: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Jr
    });
    var mr = or(68),
      xr = or(8246),
      Vr = or.n(xr);
    Math.abs, Math.atan2;
    const Zr = Math.cos,
      dr = (Math.max, Math.min, Math.sin),
      Rr = Math.sqrt,
      gr = Math.PI,
      Xr = 2 * gr;
    const nr = {
        draw(rr, Wr) {
          const or = Rr(Wr / gr);
          rr.moveTo(or, 0), rr.arc(0, 0, or, 0, Xr)
        }
      },
      Sr = {
        draw(rr, Wr) {
          const or = Rr(Wr / 5) / 2;
          rr.moveTo(-3 * or, -or), rr.lineTo(-or, -or), rr.lineTo(-or, -3 * or), rr.lineTo(or, -3 * or), rr.lineTo(or, -or), rr.lineTo(3 * or, -or), rr.lineTo(3 * or, or), rr.lineTo(or, or), rr.lineTo(or, 3 * or), rr.lineTo(-or, 3 * or), rr.lineTo(-or, or), rr.lineTo(-3 * or, or), rr.closePath()
        }
      },
      Er = Rr(1 / 3),
      Br = 2 * Er,
      Nr = {
        draw(rr, Wr) {
          const or = Rr(Wr / Br),
            mr = or * Er;
          rr.moveTo(0, -or), rr.lineTo(mr, 0), rr.lineTo(0, or), rr.lineTo(-mr, 0), rr.closePath()
        }
      },
      Ur = {
        draw(rr, Wr) {
          const or = Rr(Wr),
            mr = -or / 2;
          rr.rect(mr, mr, or, or)
        }
      },
      zr = dr(gr / 10) / dr(7 * gr / 10),
      Dr = dr(Xr / 10) * zr,
      pr = -Zr(Xr / 10) * zr,
      Kr = {
        draw(rr, Wr) {
          const or = Rr(.8908130915292852 * Wr),
            mr = Dr * or,
            xr = pr * or;
          rr.moveTo(0, -or), rr.lineTo(mr, xr);
          for (let Vr = 1; Vr < 5; ++Vr) {
            const Wr = Xr * Vr / 5,
              Rr = Zr(Wr),
              gr = dr(Wr);
            rr.lineTo(gr * or, -Rr * or), rr.lineTo(Rr * mr - gr * xr, gr * mr + Rr * xr)
          }
          rr.closePath()
        }
      },
      Lr = Rr(3),
      lr = {
        draw(rr, Wr) {
          const or = -Rr(Wr / (3 * Lr));
          rr.moveTo(0, 2 * or), rr.lineTo(-Lr * or, -or), rr.lineTo(Lr * or, -or), rr.closePath()
        }
      },
      Qr = -.5,
      Fr = Rr(3) / 2,
      ar = 1 / Rr(12),
      Cr = 3 * (ar / 2 + 1),
      Ar = {
        draw(rr, Wr) {
          const or = Rr(Wr / Cr),
            mr = or / 2,
            xr = or * ar,
            Vr = mr,
            Zr = or * ar + or,
            dr = -Vr,
            gr = Zr;
          rr.moveTo(mr, xr), rr.lineTo(Vr, Zr), rr.lineTo(dr, gr), rr.lineTo(Qr * mr - Fr * xr, Fr * mr + Qr * xr), rr.lineTo(Qr * Vr - Fr * Zr, Fr * Vr + Qr * Zr), rr.lineTo(Qr * dr - Fr * gr, Fr * dr + Qr * gr), rr.lineTo(Qr * mr + Fr * xr, Qr * xr - Fr * mr), rr.lineTo(Qr * Vr + Fr * Zr, Qr * Zr - Fr * Vr), rr.lineTo(Qr * dr + Fr * gr, Qr * gr - Fr * dr), rr.closePath()
        }
      };
    var fr = or(8298),
      wr = or(8300);
    Rr(3), Rr(3);
    var Or = or(7261),
      kr = or(7632);

    function hr(rr) {
      return hr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, hr(rr)
    }
    var cr = ["type", "size", "sizeType"];

    function br() {
      return br = Object.assign ? Object.assign.bind() : function(rr) {
        for (var Wr = 1; Wr < arguments.length; Wr++) {
          var or = arguments[Wr];
          for (var mr in or) Object.prototype.hasOwnProperty.call(or, mr) && (rr[mr] = or[mr])
        }
        return rr
      }, br.apply(this, arguments)
    }

    function Gr(rr, Wr) {
      var or = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var mr = Object.getOwnPropertySymbols(rr);
        Wr && (mr = mr.filter((function(Wr) {
          return Object.getOwnPropertyDescriptor(rr, Wr).enumerable
        }))), or.push.apply(or, mr)
      }
      return or
    }

    function tr(rr) {
      for (var Wr = 1; Wr < arguments.length; Wr++) {
        var or = null != arguments[Wr] ? arguments[Wr] : {};
        Wr % 2 ? Gr(Object(or), !0).forEach((function(Wr) {
          er(rr, Wr, or[Wr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(or)) : Gr(Object(or)).forEach((function(Wr) {
          Object.defineProperty(rr, Wr, Object.getOwnPropertyDescriptor(or, Wr))
        }))
      }
      return rr
    }

    function er(rr, Wr, or) {
      return (Wr = function(rr) {
        var Wr = function(rr, Wr) {
          if ("object" != hr(rr) || !rr) return rr;
          var or = rr[Symbol.toPrimitive];
          if (void 0 !== or) {
            var mr = or.call(rr, Wr || "default");
            if ("object" != hr(mr)) return mr;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Wr ? String : Number)(rr)
        }(rr, "string");
        return "symbol" == hr(Wr) ? Wr : Wr + ""
      }(Wr)) in rr ? Object.defineProperty(rr, Wr, {
        value: or,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Wr] = or, rr
    }

    function Ir(rr, Wr) {
      if (null == rr) return {};
      var or, mr, xr = function(rr, Wr) {
        if (null == rr) return {};
        var or = {};
        for (var mr in rr)
          if (Object.prototype.hasOwnProperty.call(rr, mr)) {
            if (Wr.indexOf(mr) >= 0) continue;
            or[mr] = rr[mr]
          } return or
      }(rr, Wr);
      if (Object.getOwnPropertySymbols) {
        var Vr = Object.getOwnPropertySymbols(rr);
        for (mr = 0; mr < Vr.length; mr++) or = Vr[mr], Wr.indexOf(or) >= 0 || Object.prototype.propertyIsEnumerable.call(rr, or) && (xr[or] = rr[or])
      }
      return xr
    }
    var vr = {
        symbolCircle: nr,
        symbolCross: Sr,
        symbolDiamond: Nr,
        symbolSquare: Ur,
        symbolStar: Kr,
        symbolTriangle: lr,
        symbolWye: Ar
      },
      Mr = Math.PI / 180,
      Jr = function(rr) {
        var Wr = rr.type,
          or = void 0 === Wr ? "circle" : Wr,
          xr = rr.size,
          Zr = void 0 === xr ? 64 : xr,
          dr = rr.sizeType,
          Rr = void 0 === dr ? "area" : dr,
          gr = tr(tr({}, Ir(rr, cr)), {}, {
            type: or,
            size: Zr,
            sizeType: Rr
          }),
          Xr = gr.className,
          Sr = gr.cx,
          Er = gr.cy,
          Br = (0, kr.c)(gr, !0);
        return Sr === +Sr && Er === +Er && Zr === +Zr ? mr.createElement("path", br({}, Br, {
          className: (0, Or.d)("recharts-symbols", Xr),
          transform: "translate(".concat(Sr, ", ").concat(Er, ")"),
          d: function() {
            var rr = function(rr) {
                var Wr = "symbol".concat(Vr()(rr));
                return vr[Wr] || nr
              }(or),
              Wr = function(rr, Wr) {
                let or = null,
                  mr = (0, wr.e)(xr);

                function xr() {
                  let xr;
                  if (or || (or = xr = mr()), rr.apply(this, arguments).draw(or, +Wr.apply(this, arguments)), xr) return or = null, xr + "" || null
                }
                return rr = "function" === typeof rr ? rr : (0, fr.c)(rr || nr), Wr = "function" === typeof Wr ? Wr : (0, fr.c)(void 0 === Wr ? 64 : +Wr), xr.type = function(Wr) {
                  return arguments.length ? (rr = "function" === typeof Wr ? Wr : (0, fr.c)(Wr), xr) : rr
                }, xr.size = function(rr) {
                  return arguments.length ? (Wr = "function" === typeof rr ? rr : (0, fr.c)(+rr), xr) : Wr
                }, xr.context = function(rr) {
                  return arguments.length ? (or = null == rr ? null : rr, xr) : or
                }, xr
              }().type(rr).size(function(rr, Wr, or) {
                if ("area" === Wr) return rr;
                switch (or) {
                  case "cross":
                    return 5 * rr * rr / 9;
                  case "diamond":
                    return .5 * rr * rr / Math.sqrt(3);
                  case "square":
                    return rr * rr;
                  case "star":
                    var mr = 18 * Mr;
                    return 1.25 * rr * rr * (Math.tan(mr) - Math.tan(2 * mr) * Math.pow(Math.tan(mr), 2));
                  case "triangle":
                    return Math.sqrt(3) * rr * rr / 4;
                  case "wye":
                    return (21 - 10 * Math.sqrt(3)) * rr * rr / 8;
                  default:
                    return Math.PI * rr * rr / 4
                }
              }(Zr, Rr, or));
            return Wr()
          }()
        })) : null
      };
    Jr.registerSymbol = function(rr, Wr) {
      vr["symbol".concat(Vr()(rr))] = Wr
    }
  },
  8504: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => er,
      d: () => ur,
      f: () => Ir,
      i: () => vr,
      j: () => Mr
    });
    var mr = or(68),
      xr = or(7460),
      Vr = or.n(xr),
      Zr = or(8510),
      dr = or.n(Zr),
      Rr = or(8520),
      gr = or.n(Rr),
      Xr = or(8414),
      nr = or.n(Xr),
      Sr = or(8310),
      Er = or(7261),
      Br = or(8313),
      Nr = or(7632);

    function Ur(rr) {
      return Ur = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, Ur(rr)
    }

    function zr() {
      return zr = Object.assign ? Object.assign.bind() : function(rr) {
        for (var Wr = 1; Wr < arguments.length; Wr++) {
          var or = arguments[Wr];
          for (var mr in or) Object.prototype.hasOwnProperty.call(or, mr) && (rr[mr] = or[mr])
        }
        return rr
      }, zr.apply(this, arguments)
    }

    function Dr(rr, Wr) {
      return function(rr) {
        if (Array.isArray(rr)) return rr
      }(rr) || function(rr, Wr) {
        var or = null == rr ? null : "undefined" != typeof Symbol && rr[Symbol.iterator] || rr["@@iterator"];
        if (null != or) {
          var mr, xr, Vr, Zr, dr = [],
            Rr = !0,
            gr = !1;
          try {
            if (Vr = (or = or.call(rr)).next, 0 === Wr) {
              if (Object(or) !== or) return;
              Rr = !1
            } else
              for (; !(Rr = (mr = Vr.call(or)).done) && (dr.push(mr.value), dr.length !== Wr); Rr = !0);
          } catch (rr) {
            gr = !0, xr = rr
          } finally {
            try {
              if (!Rr && null != or.return && (Zr = or.return(), Object(Zr) !== Zr)) return
            } finally {
              if (gr) throw xr
            }
          }
          return dr
        }
      }(rr, Wr) || function(rr, Wr) {
        if (!rr) return;
        if ("string" === typeof rr) return pr(rr, Wr);
        var or = Object.prototype.toString.call(rr).slice(8, -1);
        "Object" === or && rr.constructor && (or = rr.constructor.name);
        if ("Map" === or || "Set" === or) return Array.from(rr);
        if ("Arguments" === or || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(or)) return pr(rr, Wr)
      }(rr, Wr) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function pr(rr, Wr) {
      (null == Wr || Wr > rr.length) && (Wr = rr.length);
      for (var or = 0, mr = new Array(Wr); or < Wr; or++) mr[or] = rr[or];
      return mr
    }

    function Kr(rr, Wr) {
      var or = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var mr = Object.getOwnPropertySymbols(rr);
        Wr && (mr = mr.filter((function(Wr) {
          return Object.getOwnPropertyDescriptor(rr, Wr).enumerable
        }))), or.push.apply(or, mr)
      }
      return or
    }

    function Lr(rr) {
      for (var Wr = 1; Wr < arguments.length; Wr++) {
        var or = null != arguments[Wr] ? arguments[Wr] : {};
        Wr % 2 ? Kr(Object(or), !0).forEach((function(Wr) {
          lr(rr, Wr, or[Wr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(or)) : Kr(Object(or)).forEach((function(Wr) {
          Object.defineProperty(rr, Wr, Object.getOwnPropertyDescriptor(or, Wr))
        }))
      }
      return rr
    }

    function lr(rr, Wr, or) {
      return (Wr = function(rr) {
        var Wr = function(rr, Wr) {
          if ("object" != Ur(rr) || !rr) return rr;
          var or = rr[Symbol.toPrimitive];
          if (void 0 !== or) {
            var mr = or.call(rr, Wr || "default");
            if ("object" != Ur(mr)) return mr;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Wr ? String : Number)(rr)
        }(rr, "string");
        return "symbol" == Ur(Wr) ? Wr : Wr + ""
      }(Wr)) in rr ? Object.defineProperty(rr, Wr, {
        value: or,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Wr] = or, rr
    }
    var Qr = function(rr, Wr, or, mr, xr) {
        var Vr, Zr = or - mr;
        return Vr = "M ".concat(rr, ",").concat(Wr), Vr += "L ".concat(rr + or, ",").concat(Wr), Vr += "L ".concat(rr + or - Zr / 2, ",").concat(Wr + xr), Vr += "L ".concat(rr + or - Zr / 2 - mr, ",").concat(Wr + xr), Vr += "L ".concat(rr, ",").concat(Wr, " Z")
      },
      Fr = {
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
      ar = function(rr) {
        var Wr = Lr(Lr({}, Fr), rr),
          or = (0, mr.useRef)(),
          xr = Dr((0, mr.useState)(-1), 2),
          Vr = xr[0],
          Zr = xr[1];
        (0, mr.useEffect)((function() {
          if (or.current && or.current.getTotalLength) try {
            var rr = or.current.getTotalLength();
            rr && Zr(rr)
          } catch (Wr) {}
        }), []);
        var dr = Wr.x,
          Rr = Wr.y,
          gr = Wr.upperWidth,
          Xr = Wr.lowerWidth,
          nr = Wr.height,
          Sr = Wr.className,
          Ur = Wr.animationEasing,
          pr = Wr.animationDuration,
          Kr = Wr.animationBegin,
          lr = Wr.isUpdateAnimationActive;
        if (dr !== +dr || Rr !== +Rr || gr !== +gr || Xr !== +Xr || nr !== +nr || 0 === gr && 0 === Xr || 0 === nr) return null;
        var ar = (0, Er.d)("recharts-trapezoid", Sr);
        return lr ? mr.createElement(Br.b, {
          canBegin: Vr > 0,
          from: {
            upperWidth: 0,
            lowerWidth: 0,
            height: nr,
            x: dr,
            y: Rr
          },
          to: {
            upperWidth: gr,
            lowerWidth: Xr,
            height: nr,
            x: dr,
            y: Rr
          },
          duration: pr,
          animationEasing: Ur,
          isActive: lr
        }, (function(rr) {
          var xr = rr.upperWidth,
            Zr = rr.lowerWidth,
            dr = rr.height,
            Rr = rr.x,
            gr = rr.y;
          return mr.createElement(Br.b, {
            canBegin: Vr > 0,
            from: "0px ".concat(-1 === Vr ? 1 : Vr, "px"),
            to: "".concat(Vr, "px 0px"),
            attributeName: "strokeDasharray",
            vn: Kr,
            duration: pr,
            easing: Ur
          }, mr.createElement("path", zr({}, (0, Nr.c)(Wr, !0), {
            className: ar,
            d: Qr(Rr, gr, xr, Zr, dr),
            ref: or
          })))
        })) : mr.createElement("g", null, mr.createElement("path", zr({}, (0, Nr.c)(Wr, !0), {
          className: ar,
          d: Qr(dr, Rr, gr, Xr, nr)
        })))
      },
      Cr = or(8522),
      Ar = or(8170),
      fr = or(8240),
      wr = ["option", "shapeType", "propTransformer", "activeClassName", "isActive"];

    function Or(rr) {
      return Or = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, Or(rr)
    }

    function kr(rr, Wr) {
      if (null == rr) return {};
      var or, mr, xr = function(rr, Wr) {
        if (null == rr) return {};
        var or = {};
        for (var mr in rr)
          if (Object.prototype.hasOwnProperty.call(rr, mr)) {
            if (Wr.indexOf(mr) >= 0) continue;
            or[mr] = rr[mr]
          } return or
      }(rr, Wr);
      if (Object.getOwnPropertySymbols) {
        var Vr = Object.getOwnPropertySymbols(rr);
        for (mr = 0; mr < Vr.length; mr++) or = Vr[mr], Wr.indexOf(or) >= 0 || Object.prototype.propertyIsEnumerable.call(rr, or) && (xr[or] = rr[or])
      }
      return xr
    }

    function hr(rr, Wr) {
      var or = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var mr = Object.getOwnPropertySymbols(rr);
        Wr && (mr = mr.filter((function(Wr) {
          return Object.getOwnPropertyDescriptor(rr, Wr).enumerable
        }))), or.push.apply(or, mr)
      }
      return or
    }

    function cr(rr) {
      for (var Wr = 1; Wr < arguments.length; Wr++) {
        var or = null != arguments[Wr] ? arguments[Wr] : {};
        Wr % 2 ? hr(Object(or), !0).forEach((function(Wr) {
          br(rr, Wr, or[Wr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(or)) : hr(Object(or)).forEach((function(Wr) {
          Object.defineProperty(rr, Wr, Object.getOwnPropertyDescriptor(or, Wr))
        }))
      }
      return rr
    }

    function br(rr, Wr, or) {
      return (Wr = function(rr) {
        var Wr = function(rr, Wr) {
          if ("object" != Or(rr) || !rr) return rr;
          var or = rr[Symbol.toPrimitive];
          if (void 0 !== or) {
            var mr = or.call(rr, Wr || "default");
            if ("object" != Or(mr)) return mr;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Wr ? String : Number)(rr)
        }(rr, "string");
        return "symbol" == Or(Wr) ? Wr : Wr + ""
      }(Wr)) in rr ? Object.defineProperty(rr, Wr, {
        value: or,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Wr] = or, rr
    }

    function Gr(rr, Wr) {
      return cr(cr({}, Wr), rr)
    }

    function tr(rr) {
      var Wr = rr.shapeType,
        or = rr.elementProps;
      switch (Wr) {
        case "rectangle":
          return mr.createElement(Sr.b, or);
        case "trapezoid":
          return mr.createElement(ar, or);
        case "sector":
          return mr.createElement(Cr.c, or);
        case "symbols":
          if (function(rr) {
              return "symbols" === rr
            }(Wr)) return mr.createElement(fr.b, or);
          break;
        default:
          return null
      }
    }

    function er(rr) {
      var Wr, or = rr.option,
        xr = rr.shapeType,
        Zr = rr.propTransformer,
        Rr = void 0 === Zr ? Gr : Zr,
        Xr = rr.activeClassName,
        nr = void 0 === Xr ? "recharts-active-shape" : Xr,
        Sr = rr.isActive,
        Er = kr(rr, wr);
      if ((0, mr.isValidElement)(or)) Wr = (0, mr.cloneElement)(or, cr(cr({}, Er), function(rr) {
        return (0, mr.isValidElement)(rr) ? rr.props : rr
      }(or)));
      else if (Vr()(or)) Wr = or(Er);
      else if (dr()(or) && !gr()(or)) {
        var Br = Rr(or, Er);
        Wr = mr.createElement(tr, {
          shapeType: xr,
          elementProps: Br
        })
      } else {
        var Nr = Er;
        Wr = mr.createElement(tr, {
          shapeType: xr,
          elementProps: Nr
        })
      }
      return Sr ? mr.createElement(Ar.c, {
        className: nr
      }, Wr) : Wr
    }

    function Ir(rr, Wr) {
      return null != Wr && "trapezoids" in rr.props
    }

    function vr(rr, Wr) {
      return null != Wr && "sectors" in rr.props
    }

    function Mr(rr, Wr) {
      return null != Wr && "points" in rr.props
    }

    function Jr(rr, Wr) {
      var or, mr, xr = rr.x === (null === Wr || void 0 === Wr || null === (or = Wr.labelViewBox) || void 0 === or ? void 0 : or.x) || rr.x === Wr.x,
        Vr = rr.y === (null === Wr || void 0 === Wr || null === (mr = Wr.labelViewBox) || void 0 === mr ? void 0 : mr.y) || rr.y === Wr.y;
      return xr && Vr
    }

    function qr(rr, Wr) {
      var or = rr.endAngle === Wr.endAngle,
        mr = rr.startAngle === Wr.startAngle;
      return or && mr
    }

    function Hr(rr, Wr) {
      var or = rr.x === Wr.x,
        mr = rr.y === Wr.y,
        xr = rr.z === Wr.z;
      return or && mr && xr
    }

    function ur(rr) {
      var Wr = rr.activeTooltipItem,
        or = rr.graphicalItem,
        mr = rr.itemData,
        xr = function(rr, Wr) {
          var or;
          return Ir(rr, Wr) ? or = "trapezoids" : vr(rr, Wr) ? or = "sectors" : Mr(rr, Wr) && (or = "points"), or
        }(or, Wr),
        Vr = function(rr, Wr) {
          var or, mr;
          return Ir(rr, Wr) ? null === (or = Wr.tooltipPayload) || void 0 === or || null === (or = or[0]) || void 0 === or || null === (or = or.payload) || void 0 === or ? void 0 : or.payload : vr(rr, Wr) ? null === (mr = Wr.tooltipPayload) || void 0 === mr || null === (mr = mr[0]) || void 0 === mr || null === (mr = mr.payload) || void 0 === mr ? void 0 : mr.payload : Mr(rr, Wr) ? Wr.payload : {}
        }(or, Wr),
        Zr = mr.filter((function(rr, mr) {
          var Zr = nr()(Vr, rr),
            dr = or.props[xr].filter((function(rr) {
              var mr = function(rr, Wr) {
                var or;
                return Ir(rr, Wr) ? or = Jr : vr(rr, Wr) ? or = qr : Mr(rr, Wr) && (or = Hr), or
              }(or, Wr);
              return mr(rr, Wr)
            })),
            Rr = or.props[xr].indexOf(dr[dr.length - 1]);
          return Zr && mr === Rr
        }));
      return mr.indexOf(Zr[Zr.length - 1])
    }
  },
  8457: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Lr,
      f: () => zr,
      g: () => lr,
      i: () => pr,
      k: () => Dr
    });
    var mr = or(8459),
      xr = or.n(mr),
      Vr = or(8471),
      Zr = or.n(Vr),
      dr = or(8335),
      Rr = or(7632),
      gr = or(7361),
      Xr = or(8483);

    function nr(rr) {
      return nr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, nr(rr)
    }

    function Sr(rr, Wr) {
      for (var or = 0; or < Wr.length; or++) {
        var mr = Wr[or];
        mr.enumerable = mr.enumerable || !1, mr.configurable = !0, "value" in mr && (mr.writable = !0), Object.defineProperty(rr, Ur(mr.key), mr)
      }
    }

    function Er(rr, Wr) {
      var or = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var mr = Object.getOwnPropertySymbols(rr);
        Wr && (mr = mr.filter((function(Wr) {
          return Object.getOwnPropertyDescriptor(rr, Wr).enumerable
        }))), or.push.apply(or, mr)
      }
      return or
    }

    function Br(rr) {
      for (var Wr = 1; Wr < arguments.length; Wr++) {
        var or = null != arguments[Wr] ? arguments[Wr] : {};
        Wr % 2 ? Er(Object(or), !0).forEach((function(Wr) {
          Nr(rr, Wr, or[Wr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(or)) : Er(Object(or)).forEach((function(Wr) {
          Object.defineProperty(rr, Wr, Object.getOwnPropertyDescriptor(or, Wr))
        }))
      }
      return rr
    }

    function Nr(rr, Wr, or) {
      return (Wr = Ur(Wr)) in rr ? Object.defineProperty(rr, Wr, {
        value: or,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Wr] = or, rr
    }

    function Ur(rr) {
      var Wr = function(rr, Wr) {
        if ("object" != nr(rr) || !rr) return rr;
        var or = rr[Symbol.toPrimitive];
        if (void 0 !== or) {
          var mr = or.call(rr, Wr || "default");
          if ("object" != nr(mr)) return mr;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Wr ? String : Number)(rr)
      }(rr, "string");
      return "symbol" == nr(Wr) ? Wr : Wr + ""
    }
    var zr = function(rr, Wr, or, mr, xr) {
        var Vr = rr.width,
          Zr = rr.height,
          nr = rr.layout,
          Sr = rr.children,
          Er = Object.keys(Wr),
          Ur = {
            left: or.left,
            leftMirror: or.left,
            right: Vr - or.right,
            rightMirror: Vr - or.right,
            top: or.top,
            topMirror: or.top,
            bottom: Zr - or.bottom,
            bottomMirror: Zr - or.bottom
          },
          zr = !!(0, Rr.j)(Sr, Xr.d);
        return Er.reduce((function(Vr, Zr) {
          var Rr, Xr, Sr, Er, Dr, pr = Wr[Zr],
            Kr = pr.orientation,
            Lr = pr.domain,
            lr = pr.padding,
            Qr = void 0 === lr ? {} : lr,
            Fr = pr.mirror,
            ar = pr.reversed,
            Cr = "".concat(Kr).concat(Fr ? "Mirror" : "");
          if ("number" === pr.type && ("gap" === pr.padding || "no-gap" === pr.padding)) {
            var Ar = Lr[1] - Lr[0],
              fr = 1 / 0,
              wr = pr.categoricalDomain.sort(gr.c);
            if (wr.forEach((function(rr, Wr) {
                Wr > 0 && (fr = Math.min((rr || 0) - (wr[Wr - 1] || 0), fr))
              })), Number.isFinite(fr)) {
              var Or = fr / Ar,
                kr = "vertical" === pr.layout ? or.height : or.width;
              if ("gap" === pr.padding && (Rr = Or * kr / 2), "no-gap" === pr.padding) {
                var hr = (0, gr.l)(rr.barCategoryGap, Or * kr),
                  cr = Or * kr / 2;
                Rr = cr - hr - (cr - hr) / kr * hr
              }
            }
          }
          Xr = "xAxis" === mr ? [or.left + (Qr.left || 0) + (Rr || 0), or.left + or.width - (Qr.right || 0) - (Rr || 0)] : "yAxis" === mr ? "horizontal" === nr ? [or.top + or.height - (Qr.bottom || 0), or.top + (Qr.top || 0)] : [or.top + (Qr.top || 0) + (Rr || 0), or.top + or.height - (Qr.bottom || 0) - (Rr || 0)] : pr.range, ar && (Xr = [Xr[1], Xr[0]]);
          var br = (0, dr.fb)(pr, xr, zr),
            Gr = br.scale,
            tr = br.realScaleType;
          Gr.domain(Lr).range(Xr), (0, dr.h)(Gr);
          var er = (0, dr.S)(Gr, Br(Br({}, pr), {}, {
            realScaleType: tr
          }));
          "xAxis" === mr ? (Dr = "top" === Kr && !Fr || "bottom" === Kr && Fr, Sr = or.left, Er = Ur[Cr] - Dr * pr.height) : "yAxis" === mr && (Dr = "left" === Kr && !Fr || "right" === Kr && Fr, Sr = Ur[Cr] - Dr * pr.width, Er = or.top);
          var Ir = Br(Br(Br({}, pr), er), {}, {
            realScaleType: tr,
            x: Sr,
            y: Er,
            scale: Gr,
            width: "xAxis" === mr ? or.width : pr.width,
            height: "yAxis" === mr ? or.height : pr.height
          });
          return Ir.bandSize = (0, dr.s)(Ir, er), pr.hide || "xAxis" !== mr ? pr.hide || (Ur[Cr] += (Dr ? -1 : 1) * Ir.width) : Ur[Cr] += (Dr ? -1 : 1) * Ir.height, Br(Br({}, Vr), {}, Nr({}, Zr, Ir))
        }), {})
      },
      Dr = function(rr, Wr) {
        var or = rr.x,
          mr = rr.y,
          xr = Wr.x,
          Vr = Wr.y;
        return {
          x: Math.min(or, xr),
          y: Math.min(mr, Vr),
          width: Math.abs(xr - or),
          height: Math.abs(Vr - mr)
        }
      },
      pr = function(rr) {
        var Wr = rr.x1,
          or = rr.y1,
          mr = rr.x2,
          xr = rr.y2;
        return Dr({
          x: Wr,
          y: or
        }, {
          x: mr,
          y: xr
        })
      },
      Kr = function() {
        function rr(Wr) {
          ! function(rr, Wr) {
            if (!(rr instanceof Wr)) throw new TypeError("Cannot call a class as a function")
          }(this, rr), this.scale = Wr
        }
        return Wr = rr, or = [{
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
            var Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              or = Wr.bandAware,
              mr = Wr.position;
            if (void 0 !== rr) {
              if (mr) switch (mr) {
                case "start":
                default:
                  return this.scale(rr);
                case "middle":
                  var xr = this.bandwidth ? this.bandwidth() / 2 : 0;
                  return this.scale(rr) + xr;
                case "end":
                  var Vr = this.bandwidth ? this.bandwidth() : 0;
                  return this.scale(rr) + Vr
              }
              if (or) {
                var Zr = this.bandwidth ? this.bandwidth() / 2 : 0;
                return this.scale(rr) + Zr
              }
              return this.scale(rr)
            }
          }
        }, {
          key: "isInRange",
          value: function(rr) {
            var Wr = this.range(),
              or = Wr[0],
              mr = Wr[Wr.length - 1];
            return or <= mr ? rr >= or && rr <= mr : rr >= mr && rr <= or
          }
        }], mr = [{
          key: "create",
          value: function(Wr) {
            return new rr(Wr)
          }
        }], or && Sr(Wr.prototype, or), mr && Sr(Wr, mr), Object.defineProperty(Wr, "prototype", {
          writable: !1
        }), Wr;
        var Wr, or, mr
      }();
    Nr(Kr, "EPS", 1e-4);
    var Lr = function(rr) {
      var Wr = Object.keys(rr).reduce((function(Wr, or) {
        return Br(Br({}, Wr), {}, Nr({}, or, Kr.create(rr[or])))
      }), {});
      return Br(Br({}, Wr), {}, {
        apply: function(rr) {
          var or = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            mr = or.bandAware,
            Vr = or.position;
          return xr()(rr, (function(rr, or) {
            return Wr[or].apply(rr, {
              bandAware: mr,
              position: Vr
            })
          }))
        },
        isInRange: function(rr) {
          return Zr()(rr, (function(rr, or) {
            return Wr[or].isInRange(rr)
          }))
        }
      })
    };
    var lr = function(rr) {
      var Wr = rr.width,
        or = rr.height,
        mr = function(rr) {
          return (rr % 180 + 180) % 180
        }(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0),
        xr = mr * Math.PI / 180,
        Vr = Math.atan(or / Wr),
        Zr = xr > Vr && xr < Math.PI - Vr ? or / Math.sin(xr) : Wr / Math.cos(xr);
      return Math.abs(Zr)
    }
  },
  8335: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => bZ,
      e: () => OZ,
      h: () => TZ,
      l: () => qZ,
      o: () => YZ,
      s: () => Rd,
      v: () => cZ,
      w: () => hZ,
      x: () => od,
      z: () => Wd,
      D: () => rd,
      E: () => vZ,
      F: () => wZ,
      G: () => eZ,
      I: () => xd,
      J: () => kZ,
      M: () => PZ,
      O: () => md,
      R: () => MZ,
      S: () => jZ,
      T: () => Xd,
      W: () => fZ,
      Z: () => IZ,
      ab: () => gd,
      db: () => tZ,
      fb: () => HZ,
      hb: () => dd,
      ib: () => sZ
    });
    var mr = {};
    or.r(mr), or.d(mr, {
      scaleBand: () => xr.c,
      scaleDiverging: () => nV,
      scaleDivergingLog: () => SV,
      scaleDivergingPow: () => BV,
      scaleDivergingSqrt: () => NV,
      scaleDivergingSymlog: () => EV,
      scaleIdentity: () => sW,
      scaleImplicit: () => Xo.d,
      scaleLinear: () => YW,
      scaleLog: () => xo,
      scaleOrdinal: () => Xo.c,
      scalePoint: () => xr.g,
      scalePow: () => No,
      scaleQuantile: () => fo,
      scaleQuantize: () => wo,
      scaleRadial: () => Do,
      scaleSequential: () => xV,
      scaleSequentialLog: () => VV,
      scaleSequentialPow: () => dV,
      scaleSequentialQuantile: () => gV,
      scaleSequentialSqrt: () => RV,
      scaleSequentialSymlog: () => ZV,
      scaleSqrt: () => Uo,
      scaleSymlog: () => go,
      scaleThreshold: () => Oo,
      scaleTime: () => rV,
      scaleUtc: () => WV,
      tickFormat: () => uW
    });
    var xr = or(8343);
    const Vr = Math.sqrt(50),
      Zr = Math.sqrt(10),
      dr = Math.sqrt(2);

    function Rr(rr, Wr, or) {
      const mr = (Wr - rr) / Math.max(0, or),
        xr = Math.floor(Math.log10(mr)),
        gr = mr / Math.pow(10, xr),
        Xr = gr >= Vr ? 10 : gr >= Zr ? 5 : gr >= dr ? 2 : 1;
      let nr, Sr, Er;
      return xr < 0 ? (Er = Math.pow(10, -xr) / Xr, nr = Math.round(rr * Er), Sr = Math.round(Wr * Er), nr / Er < rr && ++nr, Sr / Er > Wr && --Sr, Er = -Er) : (Er = Math.pow(10, xr) * Xr, nr = Math.round(rr / Er), Sr = Math.round(Wr / Er), nr * Er < rr && ++nr, Sr * Er > Wr && --Sr), Sr < nr && .5 <= or && or < 2 ? Rr(rr, Wr, 2 * or) : [nr, Sr, Er]
    }

    function gr(rr, Wr, or) {
      if (!((or = +or) > 0)) return [];
      if ((rr = +rr) === (Wr = +Wr)) return [rr];
      const mr = Wr < rr,
        [xr, Vr, Zr] = mr ? Rr(Wr, rr, or) : Rr(rr, Wr, or);
      if (!(Vr >= xr)) return [];
      const dr = Vr - xr + 1,
        gr = new Array(dr);
      if (mr)
        if (Zr < 0)
          for (let Rr = 0; Rr < dr; ++Rr) gr[Rr] = (Vr - Rr) / -Zr;
        else
          for (let Rr = 0; Rr < dr; ++Rr) gr[Rr] = (Vr - Rr) * Zr;
      else if (Zr < 0)
        for (let Rr = 0; Rr < dr; ++Rr) gr[Rr] = (xr + Rr) / -Zr;
      else
        for (let Rr = 0; Rr < dr; ++Rr) gr[Rr] = (xr + Rr) * Zr;
      return gr
    }

    function Xr(rr, Wr, or) {
      return Rr(rr = +rr, Wr = +Wr, or = +or)[2]
    }

    function nr(rr, Wr, or) {
      or = +or;
      const mr = (Wr = +Wr) < (rr = +rr),
        xr = mr ? Xr(Wr, rr, or) : Xr(rr, Wr, or);
      return (mr ? -1 : 1) * (xr < 0 ? 1 / -xr : xr)
    }

    function Sr(rr, Wr) {
      return null == rr || null == Wr ? NaN : rr < Wr ? -1 : rr > Wr ? 1 : rr >= Wr ? 0 : NaN
    }

    function Er(rr, Wr) {
      return null == rr || null == Wr ? NaN : Wr < rr ? -1 : Wr > rr ? 1 : Wr >= rr ? 0 : NaN
    }

    function Br(rr) {
      let Wr, or, mr;

      function xr(rr, mr) {
        let xr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Vr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : rr.length;
        if (xr < Vr) {
          if (0 !== Wr(mr, mr)) return Vr;
          do {
            const Wr = xr + Vr >>> 1;
            or(rr[Wr], mr) < 0 ? xr = Wr + 1 : Vr = Wr
          } while (xr < Vr)
        }
        return xr
      }
      return 2 !== rr.length ? (Wr = Sr, or = (Wr, or) => Sr(rr(Wr), or), mr = (Wr, or) => rr(Wr) - or) : (Wr = rr === Sr || rr === Er ? rr : Nr, or = rr, mr = rr), {
        left: xr,
        center: function(rr, Wr) {
          let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
          const Vr = xr(rr, Wr, or, (arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : rr.length) - 1);
          return Vr > or && mr(rr[Vr - 1], Wr) > -mr(rr[Vr], Wr) ? Vr - 1 : Vr
        },
        right: function(rr, mr) {
          let xr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            Vr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : rr.length;
          if (xr < Vr) {
            if (0 !== Wr(mr, mr)) return Vr;
            do {
              const Wr = xr + Vr >>> 1;
              or(rr[Wr], mr) <= 0 ? xr = Wr + 1 : Vr = Wr
            } while (xr < Vr)
          }
          return xr
        }
      }
    }

    function Nr() {
      return 0
    }

    function Ur(rr) {
      return null === rr ? NaN : +rr
    }
    const zr = Br(Sr),
      Dr = zr.right,
      pr = (zr.left, Br(Ur).center, Dr);

    function Kr(rr, Wr, or) {
      rr.prototype = Wr.prototype = or, or.constructor = rr
    }

    function Lr(rr, Wr) {
      var or = Object.create(rr.prototype);
      for (var mr in Wr) or[mr] = Wr[mr];
      return or
    }

    function lr() {}
    var Qr = .7,
      Fr = 1 / Qr,
      ar = "\\s*([+-]?\\d+)\\s*",
      Cr = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",
      Ar = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",
      fr = /^#([0-9a-f]{3,8})$/,
      wr = new RegExp(`^rgb\\(${ar},${ar},${ar}\\)$`),
      Or = new RegExp(`^rgb\\(${Ar},${Ar},${Ar}\\)$`),
      kr = new RegExp(`^rgba\\(${ar},${ar},${ar},${Cr}\\)$`),
      hr = new RegExp(`^rgba\\(${Ar},${Ar},${Ar},${Cr}\\)$`),
      cr = new RegExp(`^hsl\\(${Cr},${Ar},${Ar}\\)$`),
      br = new RegExp(`^hsla\\(${Cr},${Ar},${Ar},${Cr}\\)$`),
      Gr = {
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

    function tr() {
      return this.rgb().formatHex()
    }

    function er() {
      return this.rgb().formatRgb()
    }

    function Ir(rr) {
      var Wr, or;
      return rr = (rr + "").trim().toLowerCase(), (Wr = fr.exec(rr)) ? (or = Wr[1].length, Wr = parseInt(Wr[1], 16), 6 === or ? vr(Wr) : 3 === or ? new qr(Wr >> 8 & 15 | Wr >> 4 & 240, Wr >> 4 & 15 | 240 & Wr, (15 & Wr) << 4 | 15 & Wr, 1) : 8 === or ? Mr(Wr >> 24 & 255, Wr >> 16 & 255, Wr >> 8 & 255, (255 & Wr) / 255) : 4 === or ? Mr(Wr >> 12 & 15 | Wr >> 8 & 240, Wr >> 8 & 15 | Wr >> 4 & 240, Wr >> 4 & 15 | 240 & Wr, ((15 & Wr) << 4 | 15 & Wr) / 255) : null) : (Wr = wr.exec(rr)) ? new qr(Wr[1], Wr[2], Wr[3], 1) : (Wr = Or.exec(rr)) ? new qr(255 * Wr[1] / 100, 255 * Wr[2] / 100, 255 * Wr[3] / 100, 1) : (Wr = kr.exec(rr)) ? Mr(Wr[1], Wr[2], Wr[3], Wr[4]) : (Wr = hr.exec(rr)) ? Mr(255 * Wr[1] / 100, 255 * Wr[2] / 100, 255 * Wr[3] / 100, Wr[4]) : (Wr = cr.exec(rr)) ? yr(Wr[1], Wr[2] / 100, Wr[3] / 100, 1) : (Wr = br.exec(rr)) ? yr(Wr[1], Wr[2] / 100, Wr[3] / 100, Wr[4]) : Gr.hasOwnProperty(rr) ? vr(Gr[rr]) : "transparent" === rr ? new qr(NaN, NaN, NaN, 0) : null
    }

    function vr(rr) {
      return new qr(rr >> 16 & 255, rr >> 8 & 255, 255 & rr, 1)
    }

    function Mr(rr, Wr, or, mr) {
      return mr <= 0 && (rr = Wr = or = NaN), new qr(rr, Wr, or, mr)
    }

    function Jr(rr, Wr, or, mr) {
      return 1 === arguments.length ? ((xr = rr) instanceof lr || (xr = Ir(xr)), xr ? new qr((xr = xr.rgb()).r, xr.g, xr.b, xr.opacity) : new qr) : new qr(rr, Wr, or, null == mr ? 1 : mr);
      var xr
    }

    function qr(rr, Wr, or, mr) {
      this.r = +rr, this.g = +Wr, this.b = +or, this.opacity = +mr
    }

    function Hr() {
      return `#${sr(this.r)}${sr(this.g)}${sr(this.b)}`
    }

    function ur() {
      const rr = Tr(this.opacity);
      return `${1===rr?"rgb(":"rgba("}${Yr(this.r)}, ${Yr(this.g)}, ${Yr(this.b)}${1===rr?")":`, ${rr})`}`
    }

    function Tr(rr) {
      return isNaN(rr) ? 1 : Math.max(0, Math.min(1, rr))
    }

    function Yr(rr) {
      return Math.max(0, Math.min(255, Math.round(rr) || 0))
    }

    function sr(rr) {
      return ((rr = Yr(rr)) < 16 ? "0" : "") + rr.toString(16)
    }

    function yr(rr, Wr, or, mr) {
      return mr <= 0 ? rr = Wr = or = NaN : or <= 0 || or >= 1 ? rr = Wr = NaN : Wr <= 0 && (rr = NaN), new Pr(rr, Wr, or, mr)
    }

    function ir(rr) {
      if (rr instanceof Pr) return new Pr(rr.h, rr.s, rr.l, rr.opacity);
      if (rr instanceof lr || (rr = Ir(rr)), !rr) return new Pr;
      if (rr instanceof Pr) return rr;
      var Wr = (rr = rr.rgb()).r / 255,
        or = rr.g / 255,
        mr = rr.b / 255,
        xr = Math.min(Wr, or, mr),
        Vr = Math.max(Wr, or, mr),
        Zr = NaN,
        dr = Vr - xr,
        Rr = (Vr + xr) / 2;
      return dr ? (Zr = Wr === Vr ? (or - mr) / dr + 6 * (or < mr) : or === Vr ? (mr - Wr) / dr + 2 : (Wr - or) / dr + 4, dr /= Rr < .5 ? Vr + xr : 2 - Vr - xr, Zr *= 60) : dr = Rr > 0 && Rr < 1 ? 0 : Zr, new Pr(Zr, dr, Rr, rr.opacity)
    }

    function Pr(rr, Wr, or, mr) {
      this.h = +rr, this.s = +Wr, this.l = +or, this.opacity = +mr
    }

    function jr(rr) {
      return (rr = (rr || 0) % 360) < 0 ? rr + 360 : rr
    }

    function rW(rr) {
      return Math.max(0, Math.min(1, rr || 0))
    }

    function WW(rr, Wr, or) {
      return 255 * (rr < 60 ? Wr + (or - Wr) * rr / 60 : rr < 180 ? or : rr < 240 ? Wr + (or - Wr) * (240 - rr) / 60 : Wr)
    }

    function oW(rr, Wr, or, mr, xr) {
      var Vr = rr * rr,
        Zr = Vr * rr;
      return ((1 - 3 * rr + 3 * Vr - Zr) * Wr + (4 - 6 * Vr + 3 * Zr) * or + (1 + 3 * rr + 3 * Vr - 3 * Zr) * mr + Zr * xr) / 6
    }
    Kr(lr, Ir, {
      copy(rr) {
        return Object.assign(new this.constructor, this, rr)
      },
      displayable() {
        return this.rgb().displayable()
      },
      hex: tr,
      formatHex: tr,
      formatHex8: function() {
        return this.rgb().formatHex8()
      },
      formatHsl: function() {
        return ir(this).formatHsl()
      },
      formatRgb: er,
      toString: er
    }), Kr(qr, Jr, Lr(lr, {
      brighter(rr) {
        return rr = null == rr ? Fr : Math.pow(Fr, rr), new qr(this.r * rr, this.g * rr, this.b * rr, this.opacity)
      },
      darker(rr) {
        return rr = null == rr ? Qr : Math.pow(Qr, rr), new qr(this.r * rr, this.g * rr, this.b * rr, this.opacity)
      },
      rgb() {
        return this
      },
      clamp() {
        return new qr(Yr(this.r), Yr(this.g), Yr(this.b), Tr(this.opacity))
      },
      displayable() {
        return -.5 <= this.r && this.r < 255.5 && -.5 <= this.g && this.g < 255.5 && -.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1
      },
      hex: Hr,
      formatHex: Hr,
      formatHex8: function() {
        return `#${sr(this.r)}${sr(this.g)}${sr(this.b)}${sr(255*(isNaN(this.opacity)?1:this.opacity))}`
      },
      formatRgb: ur,
      toString: ur
    })), Kr(Pr, (function(rr, Wr, or, mr) {
      return 1 === arguments.length ? ir(rr) : new Pr(rr, Wr, or, null == mr ? 1 : mr)
    }), Lr(lr, {
      brighter(rr) {
        return rr = null == rr ? Fr : Math.pow(Fr, rr), new Pr(this.h, this.s, this.l * rr, this.opacity)
      },
      darker(rr) {
        return rr = null == rr ? Qr : Math.pow(Qr, rr), new Pr(this.h, this.s, this.l * rr, this.opacity)
      },
      rgb() {
        var rr = this.h % 360 + 360 * (this.h < 0),
          Wr = isNaN(rr) || isNaN(this.s) ? 0 : this.s,
          or = this.l,
          mr = or + (or < .5 ? or : 1 - or) * Wr,
          xr = 2 * or - mr;
        return new qr(WW(rr >= 240 ? rr - 240 : rr + 120, xr, mr), WW(rr, xr, mr), WW(rr < 120 ? rr + 240 : rr - 120, xr, mr), this.opacity)
      },
      clamp() {
        return new Pr(jr(this.h), rW(this.s), rW(this.l), Tr(this.opacity))
      },
      displayable() {
        return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1
      },
      formatHsl() {
        const rr = Tr(this.opacity);
        return `${1===rr?"hsl(":"hsla("}${jr(this.h)}, ${100*rW(this.s)}%, ${100*rW(this.l)}%${1===rr?")":`, ${rr})`}`
      }
    }));
    const mW = rr => () => rr;

    function xW(rr, Wr) {
      return function(or) {
        return rr + or * Wr
      }
    }

    function VW(rr) {
      return 1 === (rr = +rr) ? ZW : function(Wr, or) {
        return or - Wr ? function(rr, Wr, or) {
          return rr = Math.pow(rr, or), Wr = Math.pow(Wr, or) - rr, or = 1 / or,
            function(mr) {
              return Math.pow(rr + mr * Wr, or)
            }
        }(Wr, or, rr) : mW(isNaN(Wr) ? or : Wr)
      }
    }

    function ZW(rr, Wr) {
      var or = Wr - rr;
      return or ? xW(rr, or) : mW(isNaN(rr) ? Wr : rr)
    }
    const dW = function rr(Wr) {
      var or = VW(Wr);

      function mr(rr, Wr) {
        var mr = or((rr = Jr(rr)).r, (Wr = Jr(Wr)).r),
          xr = or(rr.g, Wr.g),
          Vr = or(rr.b, Wr.b),
          Zr = ZW(rr.opacity, Wr.opacity);
        return function(Wr) {
          return rr.r = mr(Wr), rr.g = xr(Wr), rr.b = Vr(Wr), rr.opacity = Zr(Wr), rr + ""
        }
      }
      return mr.gamma = rr, mr
    }(1);

    function RW(rr) {
      return function(Wr) {
        var or, mr, xr = Wr.length,
          Vr = new Array(xr),
          Zr = new Array(xr),
          dr = new Array(xr);
        for (or = 0; or < xr; ++or) mr = Jr(Wr[or]), Vr[or] = mr.r || 0, Zr[or] = mr.g || 0, dr[or] = mr.b || 0;
        return Vr = rr(Vr), Zr = rr(Zr), dr = rr(dr), mr.opacity = 1,
          function(rr) {
            return mr.r = Vr(rr), mr.g = Zr(rr), mr.b = dr(rr), mr + ""
          }
      }
    }
    RW((function(rr) {
      var Wr = rr.length - 1;
      return function(or) {
        var mr = or <= 0 ? or = 0 : or >= 1 ? (or = 1, Wr - 1) : Math.floor(or * Wr),
          xr = rr[mr],
          Vr = rr[mr + 1],
          Zr = mr > 0 ? rr[mr - 1] : 2 * xr - Vr,
          dr = mr < Wr - 1 ? rr[mr + 2] : 2 * Vr - xr;
        return oW((or - mr / Wr) * Wr, Zr, xr, Vr, dr)
      }
    })), RW((function(rr) {
      var Wr = rr.length;
      return function(or) {
        var mr = Math.floor(((or %= 1) < 0 ? ++or : or) * Wr),
          xr = rr[(mr + Wr - 1) % Wr],
          Vr = rr[mr % Wr],
          Zr = rr[(mr + 1) % Wr],
          dr = rr[(mr + 2) % Wr];
        return oW((or - mr / Wr) * Wr, xr, Vr, Zr, dr)
      }
    }));

    function gW(rr, Wr) {
      var or, mr = Wr ? Wr.length : 0,
        xr = rr ? Math.min(mr, rr.length) : 0,
        Vr = new Array(xr),
        Zr = new Array(mr);
      for (or = 0; or < xr; ++or) Vr[or] = zW(rr[or], Wr[or]);
      for (; or < mr; ++or) Zr[or] = Wr[or];
      return function(rr) {
        for (or = 0; or < xr; ++or) Zr[or] = Vr[or](rr);
        return Zr
      }
    }

    function XW(rr, Wr) {
      var or = new Date;
      return rr = +rr, Wr = +Wr,
        function(mr) {
          return or.setTime(rr * (1 - mr) + Wr * mr), or
        }
    }

    function nW(rr, Wr) {
      return rr = +rr, Wr = +Wr,
        function(or) {
          return rr * (1 - or) + Wr * or
        }
    }

    function SW(rr, Wr) {
      var or, mr = {},
        xr = {};
      for (or in null !== rr && "object" === typeof rr || (rr = {}), null !== Wr && "object" === typeof Wr || (Wr = {}), Wr) or in rr ? mr[or] = zW(rr[or], Wr[or]) : xr[or] = Wr[or];
      return function(rr) {
        for (or in mr) xr[or] = mr[or](rr);
        return xr
      }
    }
    var EW = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,
      BW = new RegExp(EW.source, "g");

    function NW(rr, Wr) {
      var or, mr, xr, Vr = EW.lastIndex = BW.lastIndex = 0,
        Zr = -1,
        dr = [],
        Rr = [];
      for (rr += "", Wr += "";
        (or = EW.exec(rr)) && (mr = BW.exec(Wr));)(xr = mr.index) > Vr && (xr = Wr.slice(Vr, xr), dr[Zr] ? dr[Zr] += xr : dr[++Zr] = xr), (or = or[0]) === (mr = mr[0]) ? dr[Zr] ? dr[Zr] += mr : dr[++Zr] = mr : (dr[++Zr] = null, Rr.push({
        i: Zr,
        x: nW(or, mr)
      })), Vr = BW.lastIndex;
      return Vr < Wr.length && (xr = Wr.slice(Vr), dr[Zr] ? dr[Zr] += xr : dr[++Zr] = xr), dr.length < 2 ? Rr[0] ? function(rr) {
        return function(Wr) {
          return rr(Wr) + ""
        }
      }(Rr[0].x) : function(rr) {
        return function() {
          return rr
        }
      }(Wr) : (Wr = Rr.length, function(rr) {
        for (var or, mr = 0; mr < Wr; ++mr) dr[(or = Rr[mr]).i] = or.x(rr);
        return dr.join("")
      })
    }

    function UW(rr, Wr) {
      Wr || (Wr = []);
      var or, mr = rr ? Math.min(Wr.length, rr.length) : 0,
        xr = Wr.slice();
      return function(Vr) {
        for (or = 0; or < mr; ++or) xr[or] = rr[or] * (1 - Vr) + Wr[or] * Vr;
        return xr
      }
    }

    function zW(rr, Wr) {
      var or, mr, xr = typeof Wr;
      return null == Wr || "boolean" === xr ? mW(Wr) : ("number" === xr ? nW : "string" === xr ? (or = Ir(Wr)) ? (Wr = or, dW) : NW : Wr instanceof Ir ? dW : Wr instanceof Date ? XW : (mr = Wr, !ArrayBuffer.isView(mr) || mr instanceof DataView ? Array.isArray(Wr) ? gW : "function" !== typeof Wr.valueOf && "function" !== typeof Wr.toString || isNaN(Wr) ? SW : nW : UW))(rr, Wr)
    }

    function DW(rr, Wr) {
      return rr = +rr, Wr = +Wr,
        function(or) {
          return Math.round(rr * (1 - or) + Wr * or)
        }
    }

    function pW(rr) {
      return +rr
    }
    var KW = [0, 1];

    function LW(rr) {
      return rr
    }

    function lW(rr, Wr) {
      return (Wr -= rr = +rr) ? function(or) {
        return (or - rr) / Wr
      } : (or = isNaN(Wr) ? NaN : .5, function() {
        return or
      });
      var or
    }

    function QW(rr, Wr, or) {
      var mr = rr[0],
        xr = rr[1],
        Vr = Wr[0],
        Zr = Wr[1];
      return xr < mr ? (mr = lW(xr, mr), Vr = or(Zr, Vr)) : (mr = lW(mr, xr), Vr = or(Vr, Zr)),
        function(rr) {
          return Vr(mr(rr))
        }
    }

    function FW(rr, Wr, or) {
      var mr = Math.min(rr.length, Wr.length) - 1,
        xr = new Array(mr),
        Vr = new Array(mr),
        Zr = -1;
      for (rr[mr] < rr[0] && (rr = rr.slice().reverse(), Wr = Wr.slice().reverse()); ++Zr < mr;) xr[Zr] = lW(rr[Zr], rr[Zr + 1]), Vr[Zr] = or(Wr[Zr], Wr[Zr + 1]);
      return function(Wr) {
        var or = pr(rr, Wr, 1, mr) - 1;
        return Vr[or](xr[or](Wr))
      }
    }

    function aW(rr, Wr) {
      return Wr.domain(rr.domain()).range(rr.range()).interpolate(rr.interpolate()).clamp(rr.clamp()).unknown(rr.unknown())
    }

    function CW() {
      var rr, Wr, or, mr, xr, Vr, Zr = KW,
        dr = KW,
        Rr = zW,
        gr = LW;

      function Xr() {
        var rr = Math.min(Zr.length, dr.length);
        return gr !== LW && (gr = function(rr, Wr) {
          var or;
          return rr > Wr && (or = rr, rr = Wr, Wr = or),
            function(or) {
              return Math.max(rr, Math.min(Wr, or))
            }
        }(Zr[0], Zr[rr - 1])), mr = rr > 2 ? FW : QW, xr = Vr = null, nr
      }

      function nr(Wr) {
        return null == Wr || isNaN(Wr = +Wr) ? or : (xr || (xr = mr(Zr.map(rr), dr, Rr)))(rr(gr(Wr)))
      }
      return nr.invert = function(or) {
          return gr(Wr((Vr || (Vr = mr(dr, Zr.map(rr), nW)))(or)))
        }, nr.domain = function(rr) {
          return arguments.length ? (Zr = Array.from(rr, pW), Xr()) : Zr.slice()
        }, nr.range = function(rr) {
          return arguments.length ? (dr = Array.from(rr), Xr()) : dr.slice()
        }, nr.rangeRound = function(rr) {
          return dr = Array.from(rr), Rr = DW, Xr()
        }, nr.clamp = function(rr) {
          return arguments.length ? (gr = !!rr || LW, Xr()) : gr !== LW
        }, nr.interpolate = function(rr) {
          return arguments.length ? (Rr = rr, Xr()) : Rr
        }, nr.unknown = function(rr) {
          return arguments.length ? (or = rr, nr) : or
        },
        function(or, mr) {
          return rr = or, Wr = mr, Xr()
        }
    }

    function AW() {
      return CW()(LW, LW)
    }
    var fW, wW = or(8350),
      OW = /^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;

    function kW(rr) {
      if (!(Wr = OW.exec(rr))) throw new Error("invalid format: " + rr);
      var Wr;
      return new hW({
        fill: Wr[1],
        align: Wr[2],
        sign: Wr[3],
        symbol: Wr[4],
        zero: Wr[5],
        width: Wr[6],
        comma: Wr[7],
        precision: Wr[8] && Wr[8].slice(1),
        trim: Wr[9],
        type: Wr[10]
      })
    }

    function hW(rr) {
      this.fill = void 0 === rr.fill ? " " : rr.fill + "", this.align = void 0 === rr.align ? ">" : rr.align + "", this.sign = void 0 === rr.sign ? "-" : rr.sign + "", this.symbol = void 0 === rr.symbol ? "" : rr.symbol + "", this.zero = !!rr.zero, this.width = void 0 === rr.width ? void 0 : +rr.width, this.comma = !!rr.comma, this.precision = void 0 === rr.precision ? void 0 : +rr.precision, this.trim = !!rr.trim, this.type = void 0 === rr.type ? "" : rr.type + ""
    }

    function cW(rr, Wr) {
      if (!isFinite(rr) || 0 === rr) return null;
      var or = (rr = Wr ? rr.toExponential(Wr - 1) : rr.toExponential()).indexOf("e"),
        mr = rr.slice(0, or);
      return [mr.length > 1 ? mr[0] + mr.slice(2) : mr, +rr.slice(or + 1)]
    }

    function bW(rr) {
      return (rr = cW(Math.abs(rr))) ? rr[1] : NaN
    }

    function GW(rr, Wr) {
      var or = cW(rr, Wr);
      if (!or) return rr + "";
      var mr = or[0],
        xr = or[1];
      return xr < 0 ? "0." + new Array(-xr).join("0") + mr : mr.length > xr + 1 ? mr.slice(0, xr + 1) + "." + mr.slice(xr + 1) : mr + new Array(xr - mr.length + 2).join("0")
    }
    kW.prototype = hW.prototype, hW.prototype.toString = function() {
      return this.fill + this.align + this.sign + this.symbol + (this.zero ? "0" : "") + (void 0 === this.width ? "" : Math.max(1, 0 | this.width)) + (this.comma ? "," : "") + (void 0 === this.precision ? "" : "." + Math.max(0, 0 | this.precision)) + (this.trim ? "~" : "") + this.type
    };
    const tW = {
      "%": (rr, Wr) => (100 * rr).toFixed(Wr),
      b: rr => Math.round(rr).toString(2),
      c: rr => rr + "",
      d: function(rr) {
        return Math.abs(rr = Math.round(rr)) >= 1e21 ? rr.toLocaleString("en").replace(/,/g, "") : rr.toString(10)
      },
      e: (rr, Wr) => rr.toExponential(Wr),
      f: (rr, Wr) => rr.toFixed(Wr),
      g: (rr, Wr) => rr.toPrecision(Wr),
      o: rr => Math.round(rr).toString(8),
      p: (rr, Wr) => GW(100 * rr, Wr),
      r: GW,
      s: function(rr, Wr) {
        var or = cW(rr, Wr);
        if (!or) return fW = void 0, rr.toPrecision(Wr);
        var mr = or[0],
          xr = or[1],
          Vr = xr - (fW = 3 * Math.max(-8, Math.min(8, Math.floor(xr / 3)))) + 1,
          Zr = mr.length;
        return Vr === Zr ? mr : Vr > Zr ? mr + new Array(Vr - Zr + 1).join("0") : Vr > 0 ? mr.slice(0, Vr) + "." + mr.slice(Vr) : "0." + new Array(1 - Vr).join("0") + cW(rr, Math.max(0, Wr + Vr - 1))[0]
      },
      X: rr => Math.round(rr).toString(16).toUpperCase(),
      x: rr => Math.round(rr).toString(16)
    };

    function eW(rr) {
      return rr
    }
    var IW, vW, MW, JW = Array.prototype.map,
      qW = ["y", "z", "a", "f", "p", "n", "\xb5", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"];

    function HW(rr) {
      var Wr, or, mr = void 0 === rr.grouping || void 0 === rr.thousands ? eW : (Wr = JW.call(rr.grouping, Number), or = rr.thousands + "", function(rr, mr) {
          for (var xr = rr.length, Vr = [], Zr = 0, dr = Wr[0], Rr = 0; xr > 0 && dr > 0 && (Rr + dr + 1 > mr && (dr = Math.max(1, mr - Rr)), Vr.push(rr.substring(xr -= dr, xr + dr)), !((Rr += dr + 1) > mr));) dr = Wr[Zr = (Zr + 1) % Wr.length];
          return Vr.reverse().join(or)
        }),
        xr = void 0 === rr.currency ? "" : rr.currency[0] + "",
        Vr = void 0 === rr.currency ? "" : rr.currency[1] + "",
        Zr = void 0 === rr.decimal ? "." : rr.decimal + "",
        dr = void 0 === rr.numerals ? eW : function(rr) {
          return function(Wr) {
            return Wr.replace(/[0-9]/g, (function(Wr) {
              return rr[+Wr]
            }))
          }
        }(JW.call(rr.numerals, String)),
        Rr = void 0 === rr.percent ? "%" : rr.percent + "",
        gr = void 0 === rr.minus ? "\u2212" : rr.minus + "",
        Xr = void 0 === rr.nan ? "NaN" : rr.nan + "";

      function nr(rr, Wr) {
        var or = (rr = kW(rr)).fill,
          nr = rr.align,
          Sr = rr.sign,
          Er = rr.symbol,
          Br = rr.zero,
          Nr = rr.width,
          Ur = rr.comma,
          zr = rr.precision,
          Dr = rr.trim,
          pr = rr.type;
        "n" === pr ? (Ur = !0, pr = "g") : tW[pr] || (void 0 === zr && (zr = 12), Dr = !0, pr = "g"), (Br || "0" === or && "=" === nr) && (Br = !0, or = "0", nr = "=");
        var Kr = (Wr && void 0 !== Wr.prefix ? Wr.prefix : "") + ("$" === Er ? xr : "#" === Er && /[boxX]/.test(pr) ? "0" + pr.toLowerCase() : ""),
          Lr = ("$" === Er ? Vr : /[%p]/.test(pr) ? Rr : "") + (Wr && void 0 !== Wr.suffix ? Wr.suffix : ""),
          lr = tW[pr],
          Qr = /[defgprs%]/.test(pr);

        function Fr(rr) {
          var Wr, xr, Vr, Rr = Kr,
            Er = Lr;
          if ("c" === pr) Er = lr(rr) + Er, rr = "";
          else {
            var Fr = (rr = +rr) < 0 || 1 / rr < 0;
            if (rr = isNaN(rr) ? Xr : lr(Math.abs(rr), zr), Dr && (rr = function(rr) {
                rr: for (var Wr, or = rr.length, mr = 1, xr = -1; mr < or; ++mr) switch (rr[mr]) {
                  case ".":
                    xr = Wr = mr;
                    break;
                  case "0":
                    0 === xr && (xr = mr), Wr = mr;
                    break;
                  default:
                    if (!+rr[mr]) break rr;
                    xr > 0 && (xr = 0)
                }
                return xr > 0 ? rr.slice(0, xr) + rr.slice(Wr + 1) : rr
              }(rr)), Fr && 0 === +rr && "+" !== Sr && (Fr = !1), Rr = (Fr ? "(" === Sr ? Sr : gr : "-" === Sr || "(" === Sr ? "" : Sr) + Rr, Er = ("s" !== pr || isNaN(rr) || void 0 === fW ? "" : qW[8 + fW / 3]) + Er + (Fr && "(" === Sr ? ")" : ""), Qr)
              for (Wr = -1, xr = rr.length; ++Wr < xr;)
                if (48 > (Vr = rr.charCodeAt(Wr)) || Vr > 57) {
                  Er = (46 === Vr ? Zr + rr.slice(Wr + 1) : rr.slice(Wr)) + Er, rr = rr.slice(0, Wr);
                  break
                }
          }
          Ur && !Br && (rr = mr(rr, 1 / 0));
          var ar = Rr.length + rr.length + Er.length,
            Cr = ar < Nr ? new Array(Nr - ar + 1).join(or) : "";
          switch (Ur && Br && (rr = mr(Cr + rr, Cr.length ? Nr - Er.length : 1 / 0), Cr = ""), nr) {
            case "<":
              rr = Rr + rr + Er + Cr;
              break;
            case "=":
              rr = Rr + Cr + rr + Er;
              break;
            case "^":
              rr = Cr.slice(0, ar = Cr.length >> 1) + Rr + rr + Er + Cr.slice(ar);
              break;
            default:
              rr = Cr + Rr + rr + Er
          }
          return dr(rr)
        }
        return zr = void 0 === zr ? 6 : /[gprs]/.test(pr) ? Math.max(1, Math.min(21, zr)) : Math.max(0, Math.min(20, zr)), Fr.toString = function() {
          return rr + ""
        }, Fr
      }
      return {
        format: nr,
        formatPrefix: function(rr, Wr) {
          var or = 3 * Math.max(-8, Math.min(8, Math.floor(bW(Wr) / 3))),
            mr = Math.pow(10, -or),
            xr = nr(((rr = kW(rr)).type = "f", rr), {
              suffix: qW[8 + or / 3]
            });
          return function(rr) {
            return xr(mr * rr)
          }
        }
      }
    }

    function uW(rr, Wr, or, mr) {
      var xr, Vr = nr(rr, Wr, or);
      switch ((mr = kW(null == mr ? ",f" : mr)).type) {
        case "s":
          var Zr = Math.max(Math.abs(rr), Math.abs(Wr));
          return null != mr.precision || isNaN(xr = function(rr, Wr) {
            return Math.max(0, 3 * Math.max(-8, Math.min(8, Math.floor(bW(Wr) / 3))) - bW(Math.abs(rr)))
          }(Vr, Zr)) || (mr.precision = xr), MW(mr, Zr);
        case "":
        case "e":
        case "g":
        case "p":
        case "r":
          null != mr.precision || isNaN(xr = function(rr, Wr) {
            return rr = Math.abs(rr), Wr = Math.abs(Wr) - rr, Math.max(0, bW(Wr) - bW(rr)) + 1
          }(Vr, Math.max(Math.abs(rr), Math.abs(Wr)))) || (mr.precision = xr - ("e" === mr.type));
          break;
        case "f":
        case "%":
          null != mr.precision || isNaN(xr = function(rr) {
            return Math.max(0, -bW(Math.abs(rr)))
          }(Vr)) || (mr.precision = xr - 2 * ("%" === mr.type))
      }
      return vW(mr)
    }

    function TW(rr) {
      var Wr = rr.domain;
      return rr.ticks = function(rr) {
        var or = Wr();
        return gr(or[0], or[or.length - 1], null == rr ? 10 : rr)
      }, rr.tickFormat = function(rr, or) {
        var mr = Wr();
        return uW(mr[0], mr[mr.length - 1], null == rr ? 10 : rr, or)
      }, rr.nice = function(or) {
        null == or && (or = 10);
        var mr, xr, Vr = Wr(),
          Zr = 0,
          dr = Vr.length - 1,
          Rr = Vr[Zr],
          gr = Vr[dr],
          nr = 10;
        for (gr < Rr && (xr = Rr, Rr = gr, gr = xr, xr = Zr, Zr = dr, dr = xr); nr-- > 0;) {
          if ((xr = Xr(Rr, gr, or)) === mr) return Vr[Zr] = Rr, Vr[dr] = gr, Wr(Vr);
          if (xr > 0) Rr = Math.floor(Rr / xr) * xr, gr = Math.ceil(gr / xr) * xr;
          else {
            if (!(xr < 0)) break;
            Rr = Math.ceil(Rr * xr) / xr, gr = Math.floor(gr * xr) / xr
          }
          mr = xr
        }
        return rr
      }, rr
    }

    function YW() {
      var rr = AW();
      return rr.copy = function() {
        return aW(rr, YW())
      }, wW.g.apply(rr, arguments), TW(rr)
    }

    function sW(rr) {
      var Wr;

      function or(rr) {
        return null == rr || isNaN(rr = +rr) ? Wr : rr
      }
      return or.invert = or, or.domain = or.range = function(Wr) {
        return arguments.length ? (rr = Array.from(Wr, pW), or) : rr.slice()
      }, or.unknown = function(rr) {
        return arguments.length ? (Wr = rr, or) : Wr
      }, or.copy = function() {
        return sW(rr).unknown(Wr)
      }, rr = arguments.length ? Array.from(rr, pW) : [0, 1], TW(or)
    }

    function yW(rr, Wr) {
      var or, mr = 0,
        xr = (rr = rr.slice()).length - 1,
        Vr = rr[mr],
        Zr = rr[xr];
      return Zr < Vr && (or = mr, mr = xr, xr = or, or = Vr, Vr = Zr, Zr = or), rr[mr] = Wr.floor(Vr), rr[xr] = Wr.ceil(Zr), rr
    }

    function iW(rr) {
      return Math.log(rr)
    }

    function PW(rr) {
      return Math.exp(rr)
    }

    function jW(rr) {
      return -Math.log(-rr)
    }

    function ro(rr) {
      return -Math.exp(-rr)
    }

    function Wo(rr) {
      return isFinite(rr) ? +("1e" + rr) : rr < 0 ? 0 : rr
    }

    function oo(rr) {
      return (Wr, or) => -rr(-Wr, or)
    }

    function mo(rr) {
      const Wr = rr(iW, PW),
        or = Wr.domain;
      let mr, xr, Vr = 10;

      function Zr() {
        return mr = function(rr) {
          return rr === Math.E ? Math.log : 10 === rr && Math.log10 || 2 === rr && Math.log2 || (rr = Math.log(rr), Wr => Math.log(Wr) / rr)
        }(Vr), xr = function(rr) {
          return 10 === rr ? Wo : rr === Math.E ? Math.exp : Wr => Math.pow(rr, Wr)
        }(Vr), or()[0] < 0 ? (mr = oo(mr), xr = oo(xr), rr(jW, ro)) : rr(iW, PW), Wr
      }
      return Wr.base = function(rr) {
        return arguments.length ? (Vr = +rr, Zr()) : Vr
      }, Wr.domain = function(rr) {
        return arguments.length ? (or(rr), Zr()) : or()
      }, Wr.ticks = rr => {
        const Wr = or();
        let Zr = Wr[0],
          dr = Wr[Wr.length - 1];
        const Rr = dr < Zr;
        Rr && ([Zr, dr] = [dr, Zr]);
        let Xr, nr, Sr = mr(Zr),
          Er = mr(dr);
        const Br = null == rr ? 10 : +rr;
        let Nr = [];
        if (!(Vr % 1) && Er - Sr < Br) {
          if (Sr = Math.floor(Sr), Er = Math.ceil(Er), Zr > 0) {
            for (; Sr <= Er; ++Sr)
              for (Xr = 1; Xr < Vr; ++Xr)
                if (nr = Sr < 0 ? Xr / xr(-Sr) : Xr * xr(Sr), !(nr < Zr)) {
                  if (nr > dr) break;
                  Nr.push(nr)
                }
          } else
            for (; Sr <= Er; ++Sr)
              for (Xr = Vr - 1; Xr >= 1; --Xr)
                if (nr = Sr > 0 ? Xr / xr(-Sr) : Xr * xr(Sr), !(nr < Zr)) {
                  if (nr > dr) break;
                  Nr.push(nr)
                } 2 * Nr.length < Br && (Nr = gr(Zr, dr, Br))
        } else Nr = gr(Sr, Er, Math.min(Er - Sr, Br)).map(xr);
        return Rr ? Nr.reverse() : Nr
      }, Wr.tickFormat = (rr, or) => {
        if (null == rr && (rr = 10), null == or && (or = 10 === Vr ? "s" : ","), "function" !== typeof or && (Vr % 1 || null != (or = kW(or)).precision || (or.trim = !0), or = vW(or)), rr === 1 / 0) return or;
        const Zr = Math.max(1, Vr * rr / Wr.ticks().length);
        return rr => {
          let Wr = rr / xr(Math.round(mr(rr)));
          return Wr * Vr < Vr - .5 && (Wr *= Vr), Wr <= Zr ? or(rr) : ""
        }
      }, Wr.nice = () => or(yW(or(), {
        floor: rr => xr(Math.floor(mr(rr))),
        ceil: rr => xr(Math.ceil(mr(rr)))
      })), Wr
    }

    function xo() {
      const rr = mo(CW()).domain([1, 10]);
      return rr.copy = () => aW(rr, xo()).base(rr.base()), wW.g.apply(rr, arguments), rr
    }

    function Vo(rr) {
      return function(Wr) {
        return Math.sign(Wr) * Math.log1p(Math.abs(Wr / rr))
      }
    }

    function Zo(rr) {
      return function(Wr) {
        return Math.sign(Wr) * Math.expm1(Math.abs(Wr)) * rr
      }
    }

    function Ro(rr) {
      var Wr = 1,
        or = rr(Vo(Wr), Zo(Wr));
      return or.constant = function(or) {
        return arguments.length ? rr(Vo(Wr = +or), Zo(Wr)) : Wr
      }, TW(or)
    }

    function go() {
      var rr = Ro(CW());
      return rr.copy = function() {
        return aW(rr, go()).constant(rr.constant())
      }, wW.g.apply(rr, arguments)
    }
    IW = HW({
      thousands: ",",
      grouping: [3],
      currency: ["$", ""]
    }), vW = IW.format, MW = IW.formatPrefix;
    var Xo = or(8352);

    function no(rr) {
      return function(Wr) {
        return Wr < 0 ? -Math.pow(-Wr, rr) : Math.pow(Wr, rr)
      }
    }

    function So(rr) {
      return rr < 0 ? -Math.sqrt(-rr) : Math.sqrt(rr)
    }

    function Eo(rr) {
      return rr < 0 ? -rr * rr : rr * rr
    }

    function Bo(rr) {
      var Wr = rr(LW, LW),
        or = 1;
      return Wr.exponent = function(Wr) {
        return arguments.length ? 1 === (or = +Wr) ? rr(LW, LW) : .5 === or ? rr(So, Eo) : rr(no(or), no(1 / or)) : or
      }, TW(Wr)
    }

    function No() {
      var rr = Bo(CW());
      return rr.copy = function() {
        return aW(rr, No()).exponent(rr.exponent())
      }, wW.g.apply(rr, arguments), rr
    }

    function Uo() {
      return No.apply(null, arguments).exponent(.5)
    }

    function zo(rr) {
      return Math.sign(rr) * rr * rr
    }

    function Do() {
      var rr, Wr = AW(),
        or = [0, 1],
        mr = !1;

      function xr(or) {
        var xr = function(rr) {
          return Math.sign(rr) * Math.sqrt(Math.abs(rr))
        }(Wr(or));
        return isNaN(xr) ? rr : mr ? Math.round(xr) : xr
      }
      return xr.invert = function(rr) {
        return Wr.invert(zo(rr))
      }, xr.domain = function(rr) {
        return arguments.length ? (Wr.domain(rr), xr) : Wr.domain()
      }, xr.range = function(rr) {
        return arguments.length ? (Wr.range((or = Array.from(rr, pW)).map(zo)), xr) : or.slice()
      }, xr.rangeRound = function(rr) {
        return xr.range(rr).round(!0)
      }, xr.round = function(rr) {
        return arguments.length ? (mr = !!rr, xr) : mr
      }, xr.clamp = function(rr) {
        return arguments.length ? (Wr.clamp(rr), xr) : Wr.clamp()
      }, xr.unknown = function(Wr) {
        return arguments.length ? (rr = Wr, xr) : rr
      }, xr.copy = function() {
        return Do(Wr.domain(), or).round(mr).clamp(Wr.clamp()).unknown(rr)
      }, wW.g.apply(xr, arguments), TW(xr)
    }

    function po(rr, Wr) {
      let or;
      if (void 0 === Wr)
        for (const mr of rr) null != mr && (or < mr || void 0 === or && mr >= mr) && (or = mr);
      else {
        let mr = -1;
        for (let xr of rr) null != (xr = Wr(xr, ++mr, rr)) && (or < xr || void 0 === or && xr >= xr) && (or = xr)
      }
      return or
    }

    function Ko(rr, Wr) {
      let or;
      if (void 0 === Wr)
        for (const mr of rr) null != mr && (or > mr || void 0 === or && mr >= mr) && (or = mr);
      else {
        let mr = -1;
        for (let xr of rr) null != (xr = Wr(xr, ++mr, rr)) && (or > xr || void 0 === or && xr >= xr) && (or = xr)
      }
      return or
    }

    function Lo() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Sr;
      if (rr === Sr) return Qo;
      if ("function" !== typeof rr) throw new TypeError("compare is not a function");
      return (Wr, or) => {
        const mr = rr(Wr, or);
        return mr || 0 === mr ? mr : (0 === rr(or, or)) - (0 === rr(Wr, Wr))
      }
    }

    function Qo(rr, Wr) {
      return (null == rr || !(rr >= rr)) - (null == Wr || !(Wr >= Wr)) || (rr < Wr ? -1 : rr > Wr ? 1 : 0)
    }

    function Fo(rr, Wr) {
      let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1 / 0,
        xr = arguments.length > 4 ? arguments[4] : void 0;
      if (Wr = Math.floor(Wr), or = Math.floor(Math.max(0, or)), mr = Math.floor(Math.min(rr.length - 1, mr)), !(or <= Wr && Wr <= mr)) return rr;
      for (xr = void 0 === xr ? Qo : Lo(xr); mr > or;) {
        if (mr - or > 600) {
          const Vr = mr - or + 1,
            Zr = Wr - or + 1,
            dr = Math.log(Vr),
            Rr = .5 * Math.exp(2 * dr / 3),
            gr = .5 * Math.sqrt(dr * Rr * (Vr - Rr) / Vr) * (Zr - Vr / 2 < 0 ? -1 : 1);
          Fo(rr, Wr, Math.max(or, Math.floor(Wr - Zr * Rr / Vr + gr)), Math.min(mr, Math.floor(Wr + (Vr - Zr) * Rr / Vr + gr)), xr)
        }
        const Vr = rr[Wr];
        let Zr = or,
          dr = mr;
        for (ao(rr, or, Wr), xr(rr[mr], Vr) > 0 && ao(rr, or, mr); Zr < dr;) {
          for (ao(rr, Zr, dr), ++Zr, --dr; xr(rr[Zr], Vr) < 0;) ++Zr;
          for (; xr(rr[dr], Vr) > 0;) --dr
        }
        0 === xr(rr[or], Vr) ? ao(rr, or, dr) : (++dr, ao(rr, dr, mr)), dr <= Wr && (or = dr + 1), Wr <= dr && (mr = dr - 1)
      }
      return rr
    }

    function ao(rr, Wr, or) {
      const mr = rr[Wr];
      rr[Wr] = rr[or], rr[or] = mr
    }

    function Co(rr, Wr, or) {
      if (rr = Float64Array.from(function*(rr, Wr) {
          if (void 0 === Wr)
            for (let or of rr) null != or && (or = +or) >= or && (yield or);
          else {
            let or = -1;
            for (let mr of rr) null != (mr = Wr(mr, ++or, rr)) && (mr = +mr) >= mr && (yield mr)
          }
        }(rr, or)), (mr = rr.length) && !isNaN(Wr = +Wr)) {
        if (Wr <= 0 || mr < 2) return Ko(rr);
        if (Wr >= 1) return po(rr);
        var mr, xr = (mr - 1) * Wr,
          Vr = Math.floor(xr),
          Zr = po(Fo(rr, Vr).subarray(0, Vr + 1));
        return Zr + (Ko(rr.subarray(Vr + 1)) - Zr) * (xr - Vr)
      }
    }

    function Ao(rr, Wr) {
      let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ur;
      if ((mr = rr.length) && !isNaN(Wr = +Wr)) {
        if (Wr <= 0 || mr < 2) return +or(rr[0], 0, rr);
        if (Wr >= 1) return +or(rr[mr - 1], mr - 1, rr);
        var mr, xr = (mr - 1) * Wr,
          Vr = Math.floor(xr),
          Zr = +or(rr[Vr], Vr, rr);
        return Zr + (+or(rr[Vr + 1], Vr + 1, rr) - Zr) * (xr - Vr)
      }
    }

    function fo() {
      var rr, Wr = [],
        or = [],
        mr = [];

      function xr() {
        var rr = 0,
          xr = Math.max(1, or.length);
        for (mr = new Array(xr - 1); ++rr < xr;) mr[rr - 1] = Ao(Wr, rr / xr);
        return Vr
      }

      function Vr(Wr) {
        return null == Wr || isNaN(Wr = +Wr) ? rr : or[pr(mr, Wr)]
      }
      return Vr.invertExtent = function(rr) {
        var xr = or.indexOf(rr);
        return xr < 0 ? [NaN, NaN] : [xr > 0 ? mr[xr - 1] : Wr[0], xr < mr.length ? mr[xr] : Wr[Wr.length - 1]]
      }, Vr.domain = function(rr) {
        if (!arguments.length) return Wr.slice();
        Wr = [];
        for (let or of rr) null == or || isNaN(or = +or) || Wr.push(or);
        return Wr.sort(Sr), xr()
      }, Vr.range = function(rr) {
        return arguments.length ? (or = Array.from(rr), xr()) : or.slice()
      }, Vr.unknown = function(Wr) {
        return arguments.length ? (rr = Wr, Vr) : rr
      }, Vr.quantiles = function() {
        return mr.slice()
      }, Vr.copy = function() {
        return fo().domain(Wr).range(or).unknown(rr)
      }, wW.g.apply(Vr, arguments)
    }

    function wo() {
      var rr, Wr = 0,
        or = 1,
        mr = 1,
        xr = [.5],
        Vr = [0, 1];

      function Zr(Wr) {
        return null != Wr && Wr <= Wr ? Vr[pr(xr, Wr, 0, mr)] : rr
      }

      function dr() {
        var rr = -1;
        for (xr = new Array(mr); ++rr < mr;) xr[rr] = ((rr + 1) * or - (rr - mr) * Wr) / (mr + 1);
        return Zr
      }
      return Zr.domain = function(rr) {
        return arguments.length ? ([Wr, or] = rr, Wr = +Wr, or = +or, dr()) : [Wr, or]
      }, Zr.range = function(rr) {
        return arguments.length ? (mr = (Vr = Array.from(rr)).length - 1, dr()) : Vr.slice()
      }, Zr.invertExtent = function(rr) {
        var Zr = Vr.indexOf(rr);
        return Zr < 0 ? [NaN, NaN] : Zr < 1 ? [Wr, xr[0]] : Zr >= mr ? [xr[mr - 1], or] : [xr[Zr - 1], xr[Zr]]
      }, Zr.unknown = function(Wr) {
        return arguments.length ? (rr = Wr, Zr) : Zr
      }, Zr.thresholds = function() {
        return xr.slice()
      }, Zr.copy = function() {
        return wo().domain([Wr, or]).range(Vr).unknown(rr)
      }, wW.g.apply(TW(Zr), arguments)
    }

    function Oo() {
      var rr, Wr = [.5],
        or = [0, 1],
        mr = 1;

      function xr(xr) {
        return null != xr && xr <= xr ? or[pr(Wr, xr, 0, mr)] : rr
      }
      return xr.domain = function(rr) {
        return arguments.length ? (Wr = Array.from(rr), mr = Math.min(Wr.length, or.length - 1), xr) : Wr.slice()
      }, xr.range = function(rr) {
        return arguments.length ? (or = Array.from(rr), mr = Math.min(Wr.length, or.length - 1), xr) : or.slice()
      }, xr.invertExtent = function(rr) {
        var mr = or.indexOf(rr);
        return [Wr[mr - 1], Wr[mr]]
      }, xr.unknown = function(Wr) {
        return arguments.length ? (rr = Wr, xr) : rr
      }, xr.copy = function() {
        return Oo().domain(Wr).range(or).unknown(rr)
      }, wW.g.apply(xr, arguments)
    }
    const ko = 1e3,
      ho = 6e4,
      co = 36e5,
      bo = 864e5,
      Go = 6048e5,
      to = 2592e6,
      eo = 31536e6,
      Io = new Date,
      vo = new Date;

    function Mo(rr, Wr, or, mr) {
      function xr(Wr) {
        return rr(Wr = 0 === arguments.length ? new Date : new Date(+Wr)), Wr
      }
      return xr.floor = Wr => (rr(Wr = new Date(+Wr)), Wr), xr.ceil = or => (rr(or = new Date(or - 1)), Wr(or, 1), rr(or), or), xr.round = rr => {
        const Wr = xr(rr),
          or = xr.ceil(rr);
        return rr - Wr < or - rr ? Wr : or
      }, xr.offset = (rr, or) => (Wr(rr = new Date(+rr), null == or ? 1 : Math.floor(or)), rr), xr.range = (or, mr, Vr) => {
        const Zr = [];
        if (or = xr.ceil(or), Vr = null == Vr ? 1 : Math.floor(Vr), !(or < mr) || !(Vr > 0)) return Zr;
        let dr;
        do {
          Zr.push(dr = new Date(+or)), Wr(or, Vr), rr(or)
        } while (dr < or && or < mr);
        return Zr
      }, xr.filter = or => Mo((Wr => {
        if (Wr >= Wr)
          for (; rr(Wr), !or(Wr);) Wr.setTime(Wr - 1)
      }), ((rr, mr) => {
        if (rr >= rr)
          if (mr < 0)
            for (; ++mr <= 0;)
              for (; Wr(rr, -1), !or(rr););
          else
            for (; --mr >= 0;)
              for (; Wr(rr, 1), !or(rr););
      })), or && (xr.count = (Wr, mr) => (Io.setTime(+Wr), vo.setTime(+mr), rr(Io), rr(vo), Math.floor(or(Io, vo))), xr.every = rr => (rr = Math.floor(rr), isFinite(rr) && rr > 0 ? rr > 1 ? xr.filter(mr ? Wr => mr(Wr) % rr === 0 : Wr => xr.count(0, Wr) % rr === 0) : xr : null)), xr
    }
    const Jo = Mo((() => {}), ((rr, Wr) => {
      rr.setTime(+rr + Wr)
    }), ((rr, Wr) => Wr - rr));
    Jo.every = rr => (rr = Math.floor(rr), isFinite(rr) && rr > 0 ? rr > 1 ? Mo((Wr => {
      Wr.setTime(Math.floor(Wr / rr) * rr)
    }), ((Wr, or) => {
      Wr.setTime(+Wr + or * rr)
    }), ((Wr, or) => (or - Wr) / rr)) : Jo : null);
    Jo.range;
    const qo = Mo((rr => {
        rr.setTime(rr - rr.getMilliseconds())
      }), ((rr, Wr) => {
        rr.setTime(+rr + Wr * ko)
      }), ((rr, Wr) => (Wr - rr) / ko), (rr => rr.getUTCSeconds())),
      Ho = (qo.range, Mo((rr => {
        rr.setTime(rr - rr.getMilliseconds() - rr.getSeconds() * ko)
      }), ((rr, Wr) => {
        rr.setTime(+rr + Wr * ho)
      }), ((rr, Wr) => (Wr - rr) / ho), (rr => rr.getMinutes()))),
      uo = (Ho.range, Mo((rr => {
        rr.setUTCSeconds(0, 0)
      }), ((rr, Wr) => {
        rr.setTime(+rr + Wr * ho)
      }), ((rr, Wr) => (Wr - rr) / ho), (rr => rr.getUTCMinutes()))),
      To = (uo.range, Mo((rr => {
        rr.setTime(rr - rr.getMilliseconds() - rr.getSeconds() * ko - rr.getMinutes() * ho)
      }), ((rr, Wr) => {
        rr.setTime(+rr + Wr * co)
      }), ((rr, Wr) => (Wr - rr) / co), (rr => rr.getHours()))),
      Yo = (To.range, Mo((rr => {
        rr.setUTCMinutes(0, 0, 0)
      }), ((rr, Wr) => {
        rr.setTime(+rr + Wr * co)
      }), ((rr, Wr) => (Wr - rr) / co), (rr => rr.getUTCHours()))),
      so = (Yo.range, Mo((rr => rr.setHours(0, 0, 0, 0)), ((rr, Wr) => rr.setDate(rr.getDate() + Wr)), ((rr, Wr) => (Wr - rr - (Wr.getTimezoneOffset() - rr.getTimezoneOffset()) * ho) / bo), (rr => rr.getDate() - 1))),
      yo = (so.range, Mo((rr => {
        rr.setUTCHours(0, 0, 0, 0)
      }), ((rr, Wr) => {
        rr.setUTCDate(rr.getUTCDate() + Wr)
      }), ((rr, Wr) => (Wr - rr) / bo), (rr => rr.getUTCDate() - 1))),
      io = (yo.range, Mo((rr => {
        rr.setUTCHours(0, 0, 0, 0)
      }), ((rr, Wr) => {
        rr.setUTCDate(rr.getUTCDate() + Wr)
      }), ((rr, Wr) => (Wr - rr) / bo), (rr => Math.floor(rr / bo))));
    io.range;

    function Po(rr) {
      return Mo((Wr => {
        Wr.setDate(Wr.getDate() - (Wr.getDay() + 7 - rr) % 7), Wr.setHours(0, 0, 0, 0)
      }), ((rr, Wr) => {
        rr.setDate(rr.getDate() + 7 * Wr)
      }), ((rr, Wr) => (Wr - rr - (Wr.getTimezoneOffset() - rr.getTimezoneOffset()) * ho) / Go))
    }
    const jo = Po(0),
      rm = Po(1),
      Wm = Po(2),
      om = Po(3),
      mm = Po(4),
      xm = Po(5),
      Vm = Po(6);
    jo.range, rm.range, Wm.range, om.range, mm.range, xm.range, Vm.range;

    function Zm(rr) {
      return Mo((Wr => {
        Wr.setUTCDate(Wr.getUTCDate() - (Wr.getUTCDay() + 7 - rr) % 7), Wr.setUTCHours(0, 0, 0, 0)
      }), ((rr, Wr) => {
        rr.setUTCDate(rr.getUTCDate() + 7 * Wr)
      }), ((rr, Wr) => (Wr - rr) / Go))
    }
    const dm = Zm(0),
      Rm = Zm(1),
      gm = Zm(2),
      Xm = Zm(3),
      nm = Zm(4),
      Sm = Zm(5),
      Em = Zm(6),
      Bm = (dm.range, Rm.range, gm.range, Xm.range, nm.range, Sm.range, Em.range, Mo((rr => {
        rr.setDate(1), rr.setHours(0, 0, 0, 0)
      }), ((rr, Wr) => {
        rr.setMonth(rr.getMonth() + Wr)
      }), ((rr, Wr) => Wr.getMonth() - rr.getMonth() + 12 * (Wr.getFullYear() - rr.getFullYear())), (rr => rr.getMonth()))),
      Nm = (Bm.range, Mo((rr => {
        rr.setUTCDate(1), rr.setUTCHours(0, 0, 0, 0)
      }), ((rr, Wr) => {
        rr.setUTCMonth(rr.getUTCMonth() + Wr)
      }), ((rr, Wr) => Wr.getUTCMonth() - rr.getUTCMonth() + 12 * (Wr.getUTCFullYear() - rr.getUTCFullYear())), (rr => rr.getUTCMonth()))),
      Um = (Nm.range, Mo((rr => {
        rr.setMonth(0, 1), rr.setHours(0, 0, 0, 0)
      }), ((rr, Wr) => {
        rr.setFullYear(rr.getFullYear() + Wr)
      }), ((rr, Wr) => Wr.getFullYear() - rr.getFullYear()), (rr => rr.getFullYear())));
    Um.every = rr => isFinite(rr = Math.floor(rr)) && rr > 0 ? Mo((Wr => {
      Wr.setFullYear(Math.floor(Wr.getFullYear() / rr) * rr), Wr.setMonth(0, 1), Wr.setHours(0, 0, 0, 0)
    }), ((Wr, or) => {
      Wr.setFullYear(Wr.getFullYear() + or * rr)
    })) : null;
    Um.range;
    const zm = Mo((rr => {
      rr.setUTCMonth(0, 1), rr.setUTCHours(0, 0, 0, 0)
    }), ((rr, Wr) => {
      rr.setUTCFullYear(rr.getUTCFullYear() + Wr)
    }), ((rr, Wr) => Wr.getUTCFullYear() - rr.getUTCFullYear()), (rr => rr.getUTCFullYear()));
    zm.every = rr => isFinite(rr = Math.floor(rr)) && rr > 0 ? Mo((Wr => {
      Wr.setUTCFullYear(Math.floor(Wr.getUTCFullYear() / rr) * rr), Wr.setUTCMonth(0, 1), Wr.setUTCHours(0, 0, 0, 0)
    }), ((Wr, or) => {
      Wr.setUTCFullYear(Wr.getUTCFullYear() + or * rr)
    })) : null;
    zm.range;

    function Dm(rr, Wr, or, mr, xr, Vr) {
      const Zr = [
        [qo, 1, ko],
        [qo, 5, 5e3],
        [qo, 15, 15e3],
        [qo, 30, 3e4],
        [Vr, 1, ho],
        [Vr, 5, 3e5],
        [Vr, 15, 9e5],
        [Vr, 30, 18e5],
        [xr, 1, co],
        [xr, 3, 108e5],
        [xr, 6, 216e5],
        [xr, 12, 432e5],
        [mr, 1, bo],
        [mr, 2, 1728e5],
        [or, 1, Go],
        [Wr, 1, to],
        [Wr, 3, 7776e6],
        [rr, 1, eo]
      ];

      function dr(Wr, or, mr) {
        const xr = Math.abs(or - Wr) / mr,
          Vr = Br((rr => {
            let [, , Wr] = rr;
            return Wr
          })).right(Zr, xr);
        if (Vr === Zr.length) return rr.every(nr(Wr / eo, or / eo, mr));
        if (0 === Vr) return Jo.every(Math.max(nr(Wr, or, mr), 1));
        const [dr, Rr] = Zr[xr / Zr[Vr - 1][2] < Zr[Vr][2] / xr ? Vr - 1 : Vr];
        return dr.every(Rr)
      }
      return [function(rr, Wr, or) {
        const mr = Wr < rr;
        mr && ([rr, Wr] = [Wr, rr]);
        const xr = or && "function" === typeof or.range ? or : dr(rr, Wr, or),
          Vr = xr ? xr.range(rr, +Wr + 1) : [];
        return mr ? Vr.reverse() : Vr
      }, dr]
    }
    const [pm, Km] = Dm(zm, Nm, dm, io, Yo, uo), [Lm, lm] = Dm(Um, Bm, jo, so, To, Ho);

    function Qm(rr) {
      if (0 <= rr.y && rr.y < 100) {
        var Wr = new Date(-1, rr.m, rr.d, rr.H, rr.M, rr.S, rr.L);
        return Wr.setFullYear(rr.y), Wr
      }
      return new Date(rr.y, rr.m, rr.d, rr.H, rr.M, rr.S, rr.L)
    }

    function Fm(rr) {
      if (0 <= rr.y && rr.y < 100) {
        var Wr = new Date(Date.UTC(-1, rr.m, rr.d, rr.H, rr.M, rr.S, rr.L));
        return Wr.setUTCFullYear(rr.y), Wr
      }
      return new Date(Date.UTC(rr.y, rr.m, rr.d, rr.H, rr.M, rr.S, rr.L))
    }

    function am(rr, Wr, or) {
      return {
        y: rr,
        m: Wr,
        d: or,
        H: 0,
        M: 0,
        S: 0,
        L: 0
      }
    }
    var Cm, Am, fm, wm = {
        "-": "",
        _: " ",
        0: "0"
      },
      Om = /^\s*\d+/,
      km = /^%/,
      hm = /[\\^$*+?|[\]().{}]/g;

    function cm(rr, Wr, or) {
      var mr = rr < 0 ? "-" : "",
        xr = (mr ? -rr : rr) + "",
        Vr = xr.length;
      return mr + (Vr < or ? new Array(or - Vr + 1).join(Wr) + xr : xr)
    }

    function bm(rr) {
      return rr.replace(hm, "\\$&")
    }

    function Gm(rr) {
      return new RegExp("^(?:" + rr.map(bm).join("|") + ")", "i")
    }

    function tm(rr) {
      return new Map(rr.map(((rr, Wr) => [rr.toLowerCase(), Wr])))
    }

    function em(rr, Wr, or) {
      var mr = Om.exec(Wr.slice(or, or + 1));
      return mr ? (rr.w = +mr[0], or + mr[0].length) : -1
    }

    function Im(rr, Wr, or) {
      var mr = Om.exec(Wr.slice(or, or + 1));
      return mr ? (rr.u = +mr[0], or + mr[0].length) : -1
    }

    function Mm(rr, Wr, or) {
      var mr = Om.exec(Wr.slice(or, or + 2));
      return mr ? (rr.U = +mr[0], or + mr[0].length) : -1
    }

    function Jm(rr, Wr, or) {
      var mr = Om.exec(Wr.slice(or, or + 2));
      return mr ? (rr.V = +mr[0], or + mr[0].length) : -1
    }

    function qm(rr, Wr, or) {
      var mr = Om.exec(Wr.slice(or, or + 2));
      return mr ? (rr.W = +mr[0], or + mr[0].length) : -1
    }

    function Hm(rr, Wr, or) {
      var mr = Om.exec(Wr.slice(or, or + 4));
      return mr ? (rr.y = +mr[0], or + mr[0].length) : -1
    }

    function um(rr, Wr, or) {
      var mr = Om.exec(Wr.slice(or, or + 2));
      return mr ? (rr.y = +mr[0] + (+mr[0] > 68 ? 1900 : 2e3), or + mr[0].length) : -1
    }

    function Tm(rr, Wr, or) {
      var mr = /^(Z)|([+-]\d\d)(?::?(\d\d))?/.exec(Wr.slice(or, or + 6));
      return mr ? (rr.Z = mr[1] ? 0 : -(mr[2] + (mr[3] || "00")), or + mr[0].length) : -1
    }

    function Ym(rr, Wr, or) {
      var mr = Om.exec(Wr.slice(or, or + 1));
      return mr ? (rr.q = 3 * mr[0] - 3, or + mr[0].length) : -1
    }

    function sm(rr, Wr, or) {
      var mr = Om.exec(Wr.slice(or, or + 2));
      return mr ? (rr.m = mr[0] - 1, or + mr[0].length) : -1
    }

    function ym(rr, Wr, or) {
      var mr = Om.exec(Wr.slice(or, or + 2));
      return mr ? (rr.d = +mr[0], or + mr[0].length) : -1
    }

    function im(rr, Wr, or) {
      var mr = Om.exec(Wr.slice(or, or + 3));
      return mr ? (rr.m = 0, rr.d = +mr[0], or + mr[0].length) : -1
    }

    function Pm(rr, Wr, or) {
      var mr = Om.exec(Wr.slice(or, or + 2));
      return mr ? (rr.H = +mr[0], or + mr[0].length) : -1
    }

    function jm(rr, Wr, or) {
      var mr = Om.exec(Wr.slice(or, or + 2));
      return mr ? (rr.M = +mr[0], or + mr[0].length) : -1
    }

    function rx(rr, Wr, or) {
      var mr = Om.exec(Wr.slice(or, or + 2));
      return mr ? (rr.S = +mr[0], or + mr[0].length) : -1
    }

    function Wx(rr, Wr, or) {
      var mr = Om.exec(Wr.slice(or, or + 3));
      return mr ? (rr.L = +mr[0], or + mr[0].length) : -1
    }

    function ox(rr, Wr, or) {
      var mr = Om.exec(Wr.slice(or, or + 6));
      return mr ? (rr.L = Math.floor(mr[0] / 1e3), or + mr[0].length) : -1
    }

    function mx(rr, Wr, or) {
      var mr = km.exec(Wr.slice(or, or + 1));
      return mr ? or + mr[0].length : -1
    }

    function xx(rr, Wr, or) {
      var mr = Om.exec(Wr.slice(or));
      return mr ? (rr.Q = +mr[0], or + mr[0].length) : -1
    }

    function Vx(rr, Wr, or) {
      var mr = Om.exec(Wr.slice(or));
      return mr ? (rr.s = +mr[0], or + mr[0].length) : -1
    }

    function Zx(rr, Wr) {
      return cm(rr.getDate(), Wr, 2)
    }

    function dx(rr, Wr) {
      return cm(rr.getHours(), Wr, 2)
    }

    function Rx(rr, Wr) {
      return cm(rr.getHours() % 12 || 12, Wr, 2)
    }

    function gx(rr, Wr) {
      return cm(1 + so.count(Um(rr), rr), Wr, 3)
    }

    function Xx(rr, Wr) {
      return cm(rr.getMilliseconds(), Wr, 3)
    }

    function nx(rr, Wr) {
      return Xx(rr, Wr) + "000"
    }

    function Sx(rr, Wr) {
      return cm(rr.getMonth() + 1, Wr, 2)
    }

    function Ex(rr, Wr) {
      return cm(rr.getMinutes(), Wr, 2)
    }

    function Bx(rr, Wr) {
      return cm(rr.getSeconds(), Wr, 2)
    }

    function Nx(rr) {
      var Wr = rr.getDay();
      return 0 === Wr ? 7 : Wr
    }

    function Ux(rr, Wr) {
      return cm(jo.count(Um(rr) - 1, rr), Wr, 2)
    }

    function zx(rr) {
      var Wr = rr.getDay();
      return Wr >= 4 || 0 === Wr ? mm(rr) : mm.ceil(rr)
    }

    function Dx(rr, Wr) {
      return rr = zx(rr), cm(mm.count(Um(rr), rr) + (4 === Um(rr).getDay()), Wr, 2)
    }

    function px(rr) {
      return rr.getDay()
    }

    function Kx(rr, Wr) {
      return cm(rm.count(Um(rr) - 1, rr), Wr, 2)
    }

    function Lx(rr, Wr) {
      return cm(rr.getFullYear() % 100, Wr, 2)
    }

    function lx(rr, Wr) {
      return cm((rr = zx(rr)).getFullYear() % 100, Wr, 2)
    }

    function Qx(rr, Wr) {
      return cm(rr.getFullYear() % 1e4, Wr, 4)
    }

    function Fx(rr, Wr) {
      var or = rr.getDay();
      return cm((rr = or >= 4 || 0 === or ? mm(rr) : mm.ceil(rr)).getFullYear() % 1e4, Wr, 4)
    }

    function ax(rr) {
      var Wr = rr.getTimezoneOffset();
      return (Wr > 0 ? "-" : (Wr *= -1, "+")) + cm(Wr / 60 | 0, "0", 2) + cm(Wr % 60, "0", 2)
    }

    function Cx(rr, Wr) {
      return cm(rr.getUTCDate(), Wr, 2)
    }

    function Ax(rr, Wr) {
      return cm(rr.getUTCHours(), Wr, 2)
    }

    function fx(rr, Wr) {
      return cm(rr.getUTCHours() % 12 || 12, Wr, 2)
    }

    function wx(rr, Wr) {
      return cm(1 + yo.count(zm(rr), rr), Wr, 3)
    }

    function Ox(rr, Wr) {
      return cm(rr.getUTCMilliseconds(), Wr, 3)
    }

    function kx(rr, Wr) {
      return Ox(rr, Wr) + "000"
    }

    function hx(rr, Wr) {
      return cm(rr.getUTCMonth() + 1, Wr, 2)
    }

    function cx(rr, Wr) {
      return cm(rr.getUTCMinutes(), Wr, 2)
    }

    function bx(rr, Wr) {
      return cm(rr.getUTCSeconds(), Wr, 2)
    }

    function Gx(rr) {
      var Wr = rr.getUTCDay();
      return 0 === Wr ? 7 : Wr
    }

    function tx(rr, Wr) {
      return cm(dm.count(zm(rr) - 1, rr), Wr, 2)
    }

    function ex(rr) {
      var Wr = rr.getUTCDay();
      return Wr >= 4 || 0 === Wr ? nm(rr) : nm.ceil(rr)
    }

    function Ix(rr, Wr) {
      return rr = ex(rr), cm(nm.count(zm(rr), rr) + (4 === zm(rr).getUTCDay()), Wr, 2)
    }

    function vx(rr) {
      return rr.getUTCDay()
    }

    function Mx(rr, Wr) {
      return cm(Rm.count(zm(rr) - 1, rr), Wr, 2)
    }

    function Jx(rr, Wr) {
      return cm(rr.getUTCFullYear() % 100, Wr, 2)
    }

    function qx(rr, Wr) {
      return cm((rr = ex(rr)).getUTCFullYear() % 100, Wr, 2)
    }

    function Hx(rr, Wr) {
      return cm(rr.getUTCFullYear() % 1e4, Wr, 4)
    }

    function ux(rr, Wr) {
      var or = rr.getUTCDay();
      return cm((rr = or >= 4 || 0 === or ? nm(rr) : nm.ceil(rr)).getUTCFullYear() % 1e4, Wr, 4)
    }

    function Tx() {
      return "+0000"
    }

    function Yx() {
      return "%"
    }

    function sx(rr) {
      return +rr
    }

    function yx(rr) {
      return Math.floor(+rr / 1e3)
    }

    function ix(rr) {
      return new Date(rr)
    }

    function Px(rr) {
      return rr instanceof Date ? +rr : +new Date(+rr)
    }

    function jx(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr, gr) {
      var Xr = AW(),
        nr = Xr.invert,
        Sr = Xr.domain,
        Er = gr(".%L"),
        Br = gr(":%S"),
        Nr = gr("%I:%M"),
        Ur = gr("%I %p"),
        zr = gr("%a %d"),
        Dr = gr("%b %d"),
        pr = gr("%B"),
        Kr = gr("%Y");

      function Lr(rr) {
        return (Rr(rr) < rr ? Er : dr(rr) < rr ? Br : Zr(rr) < rr ? Nr : Vr(rr) < rr ? Ur : mr(rr) < rr ? xr(rr) < rr ? zr : Dr : or(rr) < rr ? pr : Kr)(rr)
      }
      return Xr.invert = function(rr) {
        return new Date(nr(rr))
      }, Xr.domain = function(rr) {
        return arguments.length ? Sr(Array.from(rr, Px)) : Sr().map(ix)
      }, Xr.ticks = function(Wr) {
        var or = Sr();
        return rr(or[0], or[or.length - 1], null == Wr ? 10 : Wr)
      }, Xr.tickFormat = function(rr, Wr) {
        return null == Wr ? Lr : gr(Wr)
      }, Xr.nice = function(rr) {
        var or = Sr();
        return rr && "function" === typeof rr.range || (rr = Wr(or[0], or[or.length - 1], null == rr ? 10 : rr)), rr ? Sr(yW(or, rr)) : Xr
      }, Xr.copy = function() {
        return aW(Xr, jx(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr, gr))
      }, Xr
    }

    function rV() {
      return wW.g.apply(jx(Lm, lm, Um, Bm, jo, so, To, Ho, qo, Am).domain([new Date(2e3, 0, 1), new Date(2e3, 0, 2)]), arguments)
    }

    function WV() {
      return wW.g.apply(jx(pm, Km, zm, Nm, dm, yo, Yo, uo, qo, fm).domain([Date.UTC(2e3, 0, 1), Date.UTC(2e3, 0, 2)]), arguments)
    }

    function oV() {
      var rr, Wr, or, mr, xr, Vr = 0,
        Zr = 1,
        dr = LW,
        Rr = !1;

      function gr(Wr) {
        return null == Wr || isNaN(Wr = +Wr) ? xr : dr(0 === or ? .5 : (Wr = (mr(Wr) - rr) * or, Rr ? Math.max(0, Math.min(1, Wr)) : Wr))
      }

      function Xr(rr) {
        return function(Wr) {
          var or, mr;
          return arguments.length ? ([or, mr] = Wr, dr = rr(or, mr), gr) : [dr(0), dr(1)]
        }
      }
      return gr.domain = function(xr) {
          return arguments.length ? ([Vr, Zr] = xr, rr = mr(Vr = +Vr), Wr = mr(Zr = +Zr), or = rr === Wr ? 0 : 1 / (Wr - rr), gr) : [Vr, Zr]
        }, gr.clamp = function(rr) {
          return arguments.length ? (Rr = !!rr, gr) : Rr
        }, gr.interpolator = function(rr) {
          return arguments.length ? (dr = rr, gr) : dr
        }, gr.range = Xr(zW), gr.rangeRound = Xr(DW), gr.unknown = function(rr) {
          return arguments.length ? (xr = rr, gr) : xr
        },
        function(xr) {
          return mr = xr, rr = xr(Vr), Wr = xr(Zr), or = rr === Wr ? 0 : 1 / (Wr - rr), gr
        }
    }

    function mV(rr, Wr) {
      return Wr.domain(rr.domain()).interpolator(rr.interpolator()).clamp(rr.clamp()).unknown(rr.unknown())
    }

    function xV() {
      var rr = TW(oV()(LW));
      return rr.copy = function() {
        return mV(rr, xV())
      }, wW.d.apply(rr, arguments)
    }

    function VV() {
      var rr = mo(oV()).domain([1, 10]);
      return rr.copy = function() {
        return mV(rr, VV()).base(rr.base())
      }, wW.d.apply(rr, arguments)
    }

    function ZV() {
      var rr = Ro(oV());
      return rr.copy = function() {
        return mV(rr, ZV()).constant(rr.constant())
      }, wW.d.apply(rr, arguments)
    }

    function dV() {
      var rr = Bo(oV());
      return rr.copy = function() {
        return mV(rr, dV()).exponent(rr.exponent())
      }, wW.d.apply(rr, arguments)
    }

    function RV() {
      return dV.apply(null, arguments).exponent(.5)
    }

    function gV() {
      var rr = [],
        Wr = LW;

      function or(or) {
        if (null != or && !isNaN(or = +or)) return Wr((pr(rr, or, 1) - 1) / (rr.length - 1))
      }
      return or.domain = function(Wr) {
        if (!arguments.length) return rr.slice();
        rr = [];
        for (let or of Wr) null == or || isNaN(or = +or) || rr.push(or);
        return rr.sort(Sr), or
      }, or.interpolator = function(rr) {
        return arguments.length ? (Wr = rr, or) : Wr
      }, or.range = function() {
        return rr.map(((or, mr) => Wr(mr / (rr.length - 1))))
      }, or.quantiles = function(Wr) {
        return Array.from({
          length: Wr + 1
        }, ((or, mr) => Co(rr, mr / Wr)))
      }, or.copy = function() {
        return gV(Wr).domain(rr)
      }, wW.d.apply(or, arguments)
    }

    function XV() {
      var rr, Wr, or, mr, xr, Vr, Zr, dr = 0,
        Rr = .5,
        gr = 1,
        Xr = 1,
        nr = LW,
        Sr = !1;

      function Er(rr) {
        return isNaN(rr = +rr) ? Zr : (rr = .5 + ((rr = +Vr(rr)) - Wr) * (Xr * rr < Xr * Wr ? mr : xr), nr(Sr ? Math.max(0, Math.min(1, rr)) : rr))
      }

      function Br(rr) {
        return function(Wr) {
          var or, mr, xr;
          return arguments.length ? ([or, mr, xr] = Wr, nr = function(rr, Wr) {
            void 0 === Wr && (Wr = rr, rr = zW);
            for (var or = 0, mr = Wr.length - 1, xr = Wr[0], Vr = new Array(mr < 0 ? 0 : mr); or < mr;) Vr[or] = rr(xr, xr = Wr[++or]);
            return function(rr) {
              var Wr = Math.max(0, Math.min(mr - 1, Math.floor(rr *= mr)));
              return Vr[Wr](rr - Wr)
            }
          }(rr, [or, mr, xr]), Er) : [nr(0), nr(.5), nr(1)]
        }
      }
      return Er.domain = function(Zr) {
          return arguments.length ? ([dr, Rr, gr] = Zr, rr = Vr(dr = +dr), Wr = Vr(Rr = +Rr), or = Vr(gr = +gr), mr = rr === Wr ? 0 : .5 / (Wr - rr), xr = Wr === or ? 0 : .5 / (or - Wr), Xr = Wr < rr ? -1 : 1, Er) : [dr, Rr, gr]
        }, Er.clamp = function(rr) {
          return arguments.length ? (Sr = !!rr, Er) : Sr
        }, Er.interpolator = function(rr) {
          return arguments.length ? (nr = rr, Er) : nr
        }, Er.range = Br(zW), Er.rangeRound = Br(DW), Er.unknown = function(rr) {
          return arguments.length ? (Zr = rr, Er) : Zr
        },
        function(Zr) {
          return Vr = Zr, rr = Zr(dr), Wr = Zr(Rr), or = Zr(gr), mr = rr === Wr ? 0 : .5 / (Wr - rr), xr = Wr === or ? 0 : .5 / (or - Wr), Xr = Wr < rr ? -1 : 1, Er
        }
    }

    function nV() {
      var rr = TW(XV()(LW));
      return rr.copy = function() {
        return mV(rr, nV())
      }, wW.d.apply(rr, arguments)
    }

    function SV() {
      var rr = mo(XV()).domain([.1, 1, 10]);
      return rr.copy = function() {
        return mV(rr, SV()).base(rr.base())
      }, wW.d.apply(rr, arguments)
    }

    function EV() {
      var rr = Ro(XV());
      return rr.copy = function() {
        return mV(rr, EV()).constant(rr.constant())
      }, wW.d.apply(rr, arguments)
    }

    function BV() {
      var rr = Bo(XV());
      return rr.copy = function() {
        return mV(rr, BV()).exponent(rr.exponent())
      }, wW.d.apply(rr, arguments)
    }

    function NV() {
      return BV.apply(null, arguments).exponent(.5)
    }

    function UV(rr, Wr) {
      if ((xr = rr.length) > 1)
        for (var or, mr, xr, Vr = 1, Zr = rr[Wr[0]], dr = Zr.length; Vr < xr; ++Vr)
          for (mr = Zr, Zr = rr[Wr[Vr]], or = 0; or < dr; ++or) Zr[or][1] += Zr[or][0] = isNaN(mr[or][1]) ? mr[or][0] : mr[or][1]
    }! function(rr) {
      Cm = function(rr) {
        var Wr = rr.dateTime,
          or = rr.date,
          mr = rr.time,
          xr = rr.periods,
          Vr = rr.days,
          Zr = rr.shortDays,
          dr = rr.months,
          Rr = rr.shortMonths,
          gr = Gm(xr),
          Xr = tm(xr),
          nr = Gm(Vr),
          Sr = tm(Vr),
          Er = Gm(Zr),
          Br = tm(Zr),
          Nr = Gm(dr),
          Ur = tm(dr),
          zr = Gm(Rr),
          Dr = tm(Rr),
          pr = {
            a: function(rr) {
              return Zr[rr.getDay()]
            },
            A: function(rr) {
              return Vr[rr.getDay()]
            },
            b: function(rr) {
              return Rr[rr.getMonth()]
            },
            B: function(rr) {
              return dr[rr.getMonth()]
            },
            c: null,
            d: Zx,
            e: Zx,
            f: nx,
            g: lx,
            G: Fx,
            H: dx,
            I: Rx,
            j: gx,
            L: Xx,
            m: Sx,
            M: Ex,
            p: function(rr) {
              return xr[+(rr.getHours() >= 12)]
            },
            q: function(rr) {
              return 1 + ~~(rr.getMonth() / 3)
            },
            Q: sx,
            s: yx,
            S: Bx,
            u: Nx,
            U: Ux,
            V: Dx,
            w: px,
            W: Kx,
            x: null,
            X: null,
            y: Lx,
            Y: Qx,
            Z: ax,
            "%": Yx
          },
          Kr = {
            a: function(rr) {
              return Zr[rr.getUTCDay()]
            },
            A: function(rr) {
              return Vr[rr.getUTCDay()]
            },
            b: function(rr) {
              return Rr[rr.getUTCMonth()]
            },
            B: function(rr) {
              return dr[rr.getUTCMonth()]
            },
            c: null,
            d: Cx,
            e: Cx,
            f: kx,
            g: qx,
            G: ux,
            H: Ax,
            I: fx,
            j: wx,
            L: Ox,
            m: hx,
            M: cx,
            p: function(rr) {
              return xr[+(rr.getUTCHours() >= 12)]
            },
            q: function(rr) {
              return 1 + ~~(rr.getUTCMonth() / 3)
            },
            Q: sx,
            s: yx,
            S: bx,
            u: Gx,
            U: tx,
            V: Ix,
            w: vx,
            W: Mx,
            x: null,
            X: null,
            y: Jx,
            Y: Hx,
            Z: Tx,
            "%": Yx
          },
          Lr = {
            a: function(rr, Wr, or) {
              var mr = Er.exec(Wr.slice(or));
              return mr ? (rr.w = Br.get(mr[0].toLowerCase()), or + mr[0].length) : -1
            },
            A: function(rr, Wr, or) {
              var mr = nr.exec(Wr.slice(or));
              return mr ? (rr.w = Sr.get(mr[0].toLowerCase()), or + mr[0].length) : -1
            },
            b: function(rr, Wr, or) {
              var mr = zr.exec(Wr.slice(or));
              return mr ? (rr.m = Dr.get(mr[0].toLowerCase()), or + mr[0].length) : -1
            },
            B: function(rr, Wr, or) {
              var mr = Nr.exec(Wr.slice(or));
              return mr ? (rr.m = Ur.get(mr[0].toLowerCase()), or + mr[0].length) : -1
            },
            c: function(rr, or, mr) {
              return Fr(rr, Wr, or, mr)
            },
            d: ym,
            e: ym,
            f: ox,
            g: um,
            G: Hm,
            H: Pm,
            I: Pm,
            j: im,
            L: Wx,
            m: sm,
            M: jm,
            p: function(rr, Wr, or) {
              var mr = gr.exec(Wr.slice(or));
              return mr ? (rr.p = Xr.get(mr[0].toLowerCase()), or + mr[0].length) : -1
            },
            q: Ym,
            Q: xx,
            s: Vx,
            S: rx,
            u: Im,
            U: Mm,
            V: Jm,
            w: em,
            W: qm,
            x: function(rr, Wr, mr) {
              return Fr(rr, or, Wr, mr)
            },
            X: function(rr, Wr, or) {
              return Fr(rr, mr, Wr, or)
            },
            y: um,
            Y: Hm,
            Z: Tm,
            "%": mx
          };

        function lr(rr, Wr) {
          return function(or) {
            var mr, xr, Vr, Zr = [],
              dr = -1,
              Rr = 0,
              gr = rr.length;
            for (or instanceof Date || (or = new Date(+or)); ++dr < gr;) 37 === rr.charCodeAt(dr) && (Zr.push(rr.slice(Rr, dr)), null != (xr = wm[mr = rr.charAt(++dr)]) ? mr = rr.charAt(++dr) : xr = "e" === mr ? " " : "0", (Vr = Wr[mr]) && (mr = Vr(or, xr)), Zr.push(mr), Rr = dr + 1);
            return Zr.push(rr.slice(Rr, dr)), Zr.join("")
          }
        }

        function Qr(rr, Wr) {
          return function(or) {
            var mr, xr, Vr = am(1900, void 0, 1);
            if (Fr(Vr, rr, or += "", 0) != or.length) return null;
            if ("Q" in Vr) return new Date(Vr.Q);
            if ("s" in Vr) return new Date(1e3 * Vr.s + ("L" in Vr ? Vr.L : 0));
            if (Wr && !("Z" in Vr) && (Vr.Z = 0), "p" in Vr && (Vr.H = Vr.H % 12 + 12 * Vr.p), void 0 === Vr.m && (Vr.m = "q" in Vr ? Vr.q : 0), "V" in Vr) {
              if (Vr.V < 1 || Vr.V > 53) return null;
              "w" in Vr || (Vr.w = 1), "Z" in Vr ? (xr = (mr = Fm(am(Vr.y, 0, 1))).getUTCDay(), mr = xr > 4 || 0 === xr ? Rm.ceil(mr) : Rm(mr), mr = yo.offset(mr, 7 * (Vr.V - 1)), Vr.y = mr.getUTCFullYear(), Vr.m = mr.getUTCMonth(), Vr.d = mr.getUTCDate() + (Vr.w + 6) % 7) : (xr = (mr = Qm(am(Vr.y, 0, 1))).getDay(), mr = xr > 4 || 0 === xr ? rm.ceil(mr) : rm(mr), mr = so.offset(mr, 7 * (Vr.V - 1)), Vr.y = mr.getFullYear(), Vr.m = mr.getMonth(), Vr.d = mr.getDate() + (Vr.w + 6) % 7)
            } else("W" in Vr || "U" in Vr) && ("w" in Vr || (Vr.w = "u" in Vr ? Vr.u % 7 : "W" in Vr ? 1 : 0), xr = "Z" in Vr ? Fm(am(Vr.y, 0, 1)).getUTCDay() : Qm(am(Vr.y, 0, 1)).getDay(), Vr.m = 0, Vr.d = "W" in Vr ? (Vr.w + 6) % 7 + 7 * Vr.W - (xr + 5) % 7 : Vr.w + 7 * Vr.U - (xr + 6) % 7);
            return "Z" in Vr ? (Vr.H += Vr.Z / 100 | 0, Vr.M += Vr.Z % 100, Fm(Vr)) : Qm(Vr)
          }
        }

        function Fr(rr, Wr, or, mr) {
          for (var xr, Vr, Zr = 0, dr = Wr.length, Rr = or.length; Zr < dr;) {
            if (mr >= Rr) return -1;
            if (37 === (xr = Wr.charCodeAt(Zr++))) {
              if (xr = Wr.charAt(Zr++), !(Vr = Lr[xr in wm ? Wr.charAt(Zr++) : xr]) || (mr = Vr(rr, or, mr)) < 0) return -1
            } else if (xr != or.charCodeAt(mr++)) return -1
          }
          return mr
        }
        return pr.x = lr(or, pr), pr.X = lr(mr, pr), pr.c = lr(Wr, pr), Kr.x = lr(or, Kr), Kr.X = lr(mr, Kr), Kr.c = lr(Wr, Kr), {
          format: function(rr) {
            var Wr = lr(rr += "", pr);
            return Wr.toString = function() {
              return rr
            }, Wr
          },
          parse: function(rr) {
            var Wr = Qr(rr += "", !1);
            return Wr.toString = function() {
              return rr
            }, Wr
          },
          utcFormat: function(rr) {
            var Wr = lr(rr += "", Kr);
            return Wr.toString = function() {
              return rr
            }, Wr
          },
          utcParse: function(rr) {
            var Wr = Qr(rr += "", !0);
            return Wr.toString = function() {
              return rr
            }, Wr
          }
        }
      }(rr), Am = Cm.format, Cm.parse, fm = Cm.utcFormat, Cm.utcParse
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
    var zV = or(8433),
      DV = or(8298);

    function pV(rr) {
      for (var Wr = rr.length, or = new Array(Wr); --Wr >= 0;) or[Wr] = Wr;
      return or
    }

    function KV(rr, Wr) {
      return rr[Wr]
    }

    function LV(rr) {
      const Wr = [];
      return Wr.key = rr, Wr
    }
    var lV = or(8361),
      QV = or.n(lV),
      FV = or(8382),
      aV = or.n(FV),
      CV = or(7622),
      AV = or.n(CV),
      fV = or(7460),
      wV = or.n(fV),
      OV = or(7364),
      kV = or.n(OV),
      hV = or(7381),
      cV = or.n(hV),
      bV = or(8398),
      GV = or.n(bV),
      tV = or(7376),
      eV = or.n(tV),
      IV = or(8246),
      vV = or.n(IV),
      MV = or(8414),
      JV = or.n(MV),
      qV = or(7723),
      HV = or.n(qV),
      uV = or(8421),
      TV = or.n(uV);

    function YV(rr) {
      return function(rr) {
        if (Array.isArray(rr)) return sV(rr)
      }(rr) || function(rr) {
        if ("undefined" !== typeof Symbol && Symbol.iterator in Object(rr)) return Array.from(rr)
      }(rr) || function(rr, Wr) {
        if (!rr) return;
        if ("string" === typeof rr) return sV(rr, Wr);
        var or = Object.prototype.toString.call(rr).slice(8, -1);
        "Object" === or && rr.constructor && (or = rr.constructor.name);
        if ("Map" === or || "Set" === or) return Array.from(rr);
        if ("Arguments" === or || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(or)) return sV(rr, Wr)
      }(rr) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function sV(rr, Wr) {
      (null == Wr || Wr > rr.length) && (Wr = rr.length);
      for (var or = 0, mr = new Array(Wr); or < Wr; or++) mr[or] = rr[or];
      return mr
    }
    var yV = function(rr) {
        return rr
      },
      iV = {
        "@@functional/placeholder": !0
      },
      PV = function(rr) {
        return rr === iV
      },
      jV = function(rr) {
        return function Wr() {
          return 0 === arguments.length || 1 === arguments.length && PV(arguments.length <= 0 ? void 0 : arguments[0]) ? Wr : rr.apply(void 0, arguments)
        }
      },
      rZ = function rr(Wr, or) {
        return 1 === Wr ? or : jV((function() {
          for (var mr = arguments.length, xr = new Array(mr), Vr = 0; Vr < mr; Vr++) xr[Vr] = arguments[Vr];
          var Zr = xr.filter((function(rr) {
            return rr !== iV
          })).length;
          return Zr >= Wr ? or.apply(void 0, xr) : rr(Wr - Zr, jV((function() {
            for (var rr = arguments.length, Wr = new Array(rr), mr = 0; mr < rr; mr++) Wr[mr] = arguments[mr];
            var Vr = xr.map((function(rr) {
              return PV(rr) ? Wr.shift() : rr
            }));
            return or.apply(void 0, YV(Vr).concat(Wr))
          })))
        }))
      },
      WZ = function(rr) {
        return rZ(rr.length, rr)
      },
      oZ = function(rr, Wr) {
        for (var or = [], mr = rr; mr < Wr; ++mr) or[mr - rr] = mr;
        return or
      },
      mZ = WZ((function(rr, Wr) {
        return Array.isArray(Wr) ? Wr.map(rr) : Object.keys(Wr).map((function(rr) {
          return Wr[rr]
        })).map(rr)
      })),
      xZ = function() {
        for (var rr = arguments.length, Wr = new Array(rr), or = 0; or < rr; or++) Wr[or] = arguments[or];
        if (!Wr.length) return yV;
        var mr = Wr.reverse(),
          xr = mr[0],
          Vr = mr.slice(1);
        return function() {
          return Vr.reduce((function(rr, Wr) {
            return Wr(rr)
          }), xr.apply(void 0, arguments))
        }
      },
      VZ = function(rr) {
        return Array.isArray(rr) ? rr.reverse() : rr.split("").reverse.join("")
      },
      ZZ = function(rr) {
        var Wr = null,
          or = null;
        return function() {
          for (var mr = arguments.length, xr = new Array(mr), Vr = 0; Vr < mr; Vr++) xr[Vr] = arguments[Vr];
          return Wr && xr.every((function(rr, or) {
            return rr === Wr[or]
          })) ? or : (Wr = xr, or = rr.apply(void 0, xr))
        }
      };
    const dZ = {
      rangeStep: function(rr, Wr, or) {
        for (var mr = new(TV())(rr), xr = 0, Vr = []; mr.lt(Wr) && xr < 1e5;) Vr.push(mr.toNumber()), mr = mr.add(or), xr++;
        return Vr
      },
      getDigitCount: function(rr) {
        return 0 === rr ? 1 : Math.floor(new(TV())(rr).abs().log(10).toNumber()) + 1
      },
      interpolateNumber: WZ((function(rr, Wr, or) {
        var mr = +rr;
        return mr + or * (+Wr - mr)
      })),
      uninterpolateNumber: WZ((function(rr, Wr, or) {
        var mr = Wr - +rr;
        return (or - rr) / (mr = mr || 1 / 0)
      })),
      uninterpolateTruncation: WZ((function(rr, Wr, or) {
        var mr = Wr - +rr;
        return mr = mr || 1 / 0, Math.max(0, Math.min(1, (or - rr) / mr))
      }))
    };

    function RZ(rr) {
      return function(rr) {
        if (Array.isArray(rr)) return nZ(rr)
      }(rr) || function(rr) {
        if ("undefined" !== typeof Symbol && Symbol.iterator in Object(rr)) return Array.from(rr)
      }(rr) || XZ(rr) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function gZ(rr, Wr) {
      return function(rr) {
        if (Array.isArray(rr)) return rr
      }(rr) || function(rr, Wr) {
        if ("undefined" === typeof Symbol || !(Symbol.iterator in Object(rr))) return;
        var or = [],
          mr = !0,
          xr = !1,
          Vr = void 0;
        try {
          for (var Zr, dr = rr[Symbol.iterator](); !(mr = (Zr = dr.next()).done) && (or.push(Zr.value), !Wr || or.length !== Wr); mr = !0);
        } catch (Rr) {
          xr = !0, Vr = Rr
        } finally {
          try {
            mr || null == dr.return || dr.return()
          } finally {
            if (xr) throw Vr
          }
        }
        return or
      }(rr, Wr) || XZ(rr, Wr) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function XZ(rr, Wr) {
      if (rr) {
        if ("string" === typeof rr) return nZ(rr, Wr);
        var or = Object.prototype.toString.call(rr).slice(8, -1);
        return "Object" === or && rr.constructor && (or = rr.constructor.name), "Map" === or || "Set" === or ? Array.from(rr) : "Arguments" === or || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(or) ? nZ(rr, Wr) : void 0
      }
    }

    function nZ(rr, Wr) {
      (null == Wr || Wr > rr.length) && (Wr = rr.length);
      for (var or = 0, mr = new Array(Wr); or < Wr; or++) mr[or] = rr[or];
      return mr
    }

    function SZ(rr) {
      var Wr = gZ(rr, 2),
        or = Wr[0],
        mr = Wr[1],
        xr = or,
        Vr = mr;
      return or > mr && (xr = mr, Vr = or), [xr, Vr]
    }

    function EZ(rr, Wr, or) {
      if (rr.lte(0)) return new(TV())(0);
      var mr = dZ.getDigitCount(rr.toNumber()),
        xr = new(TV())(10).pow(mr),
        Vr = rr.div(xr),
        Zr = 1 !== mr ? .05 : .1,
        dr = new(TV())(Math.ceil(Vr.div(Zr).toNumber())).add(or).mul(Zr).mul(xr);
      return Wr ? dr : new(TV())(Math.ceil(dr))
    }

    function BZ(rr, Wr, or) {
      var mr = 1,
        xr = new(TV())(rr);
      if (!xr.isint() && or) {
        var Vr = Math.abs(rr);
        Vr < 1 ? (mr = new(TV())(10).pow(dZ.getDigitCount(rr) - 1), xr = new(TV())(Math.floor(xr.div(mr).toNumber())).mul(mr)) : Vr > 1 && (xr = new(TV())(Math.floor(rr)))
      } else 0 === rr ? xr = new(TV())(Math.floor((Wr - 1) / 2)) : or || (xr = new(TV())(Math.floor(rr)));
      var Zr = Math.floor((Wr - 1) / 2);
      return xZ(mZ((function(rr) {
        return xr.add(new(TV())(rr - Zr).mul(mr)).toNumber()
      })), oZ)(0, Wr)
    }

    function NZ(rr, Wr, or, mr) {
      var xr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      if (!Number.isFinite((Wr - rr) / (or - 1))) return {
        step: new(TV())(0),
        tickMin: new(TV())(0),
        tickMax: new(TV())(0)
      };
      var Vr, Zr = EZ(new(TV())(Wr).sub(rr).div(or - 1), mr, xr);
      Vr = rr <= 0 && Wr >= 0 ? new(TV())(0) : (Vr = new(TV())(rr).add(Wr).div(2)).sub(new(TV())(Vr).mod(Zr));
      var dr = Math.ceil(Vr.sub(rr).div(Zr).toNumber()),
        Rr = Math.ceil(new(TV())(Wr).sub(Vr).div(Zr).toNumber()),
        gr = dr + Rr + 1;
      return gr > or ? NZ(rr, Wr, or, mr, xr + 1) : (gr < or && (Rr = Wr > 0 ? Rr + (or - gr) : Rr, dr = Wr > 0 ? dr : dr + (or - gr)), {
        step: Zr,
        tickMin: Vr.sub(new(TV())(dr).mul(Zr)),
        tickMax: Vr.add(new(TV())(Rr).mul(Zr))
      })
    }
    var UZ = ZZ((function(rr) {
        var Wr = gZ(rr, 2),
          or = Wr[0],
          mr = Wr[1],
          xr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6,
          Vr = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          Zr = Math.max(xr, 2),
          dr = gZ(SZ([or, mr]), 2),
          Rr = dr[0],
          gr = dr[1];
        if (Rr === -1 / 0 || gr === 1 / 0) {
          var Xr = gr === 1 / 0 ? [Rr].concat(RZ(oZ(0, xr - 1).map((function() {
            return 1 / 0
          })))) : [].concat(RZ(oZ(0, xr - 1).map((function() {
            return -1 / 0
          }))), [gr]);
          return or > mr ? VZ(Xr) : Xr
        }
        if (Rr === gr) return BZ(Rr, xr, Vr);
        var nr = NZ(Rr, gr, Zr, Vr),
          Sr = nr.step,
          Er = nr.tickMin,
          Br = nr.tickMax,
          Nr = dZ.rangeStep(Er, Br.add(new(TV())(.1).mul(Sr)), Sr);
        return or > mr ? VZ(Nr) : Nr
      })),
      zZ = (ZZ((function(rr) {
        var Wr = gZ(rr, 2),
          or = Wr[0],
          mr = Wr[1],
          xr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6,
          Vr = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          Zr = Math.max(xr, 2),
          dr = gZ(SZ([or, mr]), 2),
          Rr = dr[0],
          gr = dr[1];
        if (Rr === -1 / 0 || gr === 1 / 0) return [or, mr];
        if (Rr === gr) return BZ(Rr, xr, Vr);
        var Xr = EZ(new(TV())(gr).sub(Rr).div(Zr - 1), Vr, 0),
          nr = xZ(mZ((function(rr) {
            return new(TV())(Rr).add(new(TV())(rr).mul(Xr)).toNumber()
          })), oZ)(0, Zr).filter((function(rr) {
            return rr >= Rr && rr <= gr
          }));
        return or > mr ? VZ(nr) : nr
      })), ZZ((function(rr, Wr) {
        var or = gZ(rr, 2),
          mr = or[0],
          xr = or[1],
          Vr = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          Zr = gZ(SZ([mr, xr]), 2),
          dr = Zr[0],
          Rr = Zr[1];
        if (dr === -1 / 0 || Rr === 1 / 0) return [mr, xr];
        if (dr === Rr) return [dr];
        var gr = Math.max(Wr, 2),
          Xr = EZ(new(TV())(Rr).sub(dr).div(gr - 1), Vr, 0),
          nr = [].concat(RZ(dZ.rangeStep(new(TV())(dr), new(TV())(Rr).sub(new(TV())(.99).mul(Xr)), Xr)), [Rr]);
        return mr > xr ? VZ(nr) : nr
      }))),
      DZ = or(8428),
      pZ = or(7361),
      KZ = or(7632),
      LZ = or(8430);

    function lZ(rr) {
      return lZ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, lZ(rr)
    }

    function QZ(rr) {
      return function(rr) {
        if (Array.isArray(rr)) return FZ(rr)
      }(rr) || function(rr) {
        if ("undefined" !== typeof Symbol && null != rr[Symbol.iterator] || null != rr["@@iterator"]) return Array.from(rr)
      }(rr) || function(rr, Wr) {
        if (!rr) return;
        if ("string" === typeof rr) return FZ(rr, Wr);
        var or = Object.prototype.toString.call(rr).slice(8, -1);
        "Object" === or && rr.constructor && (or = rr.constructor.name);
        if ("Map" === or || "Set" === or) return Array.from(rr);
        if ("Arguments" === or || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(or)) return FZ(rr, Wr)
      }(rr) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function FZ(rr, Wr) {
      (null == Wr || Wr > rr.length) && (Wr = rr.length);
      for (var or = 0, mr = new Array(Wr); or < Wr; or++) mr[or] = rr[or];
      return mr
    }

    function aZ(rr, Wr) {
      var or = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var mr = Object.getOwnPropertySymbols(rr);
        Wr && (mr = mr.filter((function(Wr) {
          return Object.getOwnPropertyDescriptor(rr, Wr).enumerable
        }))), or.push.apply(or, mr)
      }
      return or
    }

    function CZ(rr) {
      for (var Wr = 1; Wr < arguments.length; Wr++) {
        var or = null != arguments[Wr] ? arguments[Wr] : {};
        Wr % 2 ? aZ(Object(or), !0).forEach((function(Wr) {
          AZ(rr, Wr, or[Wr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(or)) : aZ(Object(or)).forEach((function(Wr) {
          Object.defineProperty(rr, Wr, Object.getOwnPropertyDescriptor(or, Wr))
        }))
      }
      return rr
    }

    function AZ(rr, Wr, or) {
      return (Wr = function(rr) {
        var Wr = function(rr, Wr) {
          if ("object" != lZ(rr) || !rr) return rr;
          var or = rr[Symbol.toPrimitive];
          if (void 0 !== or) {
            var mr = or.call(rr, Wr || "default");
            if ("object" != lZ(mr)) return mr;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Wr ? String : Number)(rr)
        }(rr, "string");
        return "symbol" == lZ(Wr) ? Wr : Wr + ""
      }(Wr)) in rr ? Object.defineProperty(rr, Wr, {
        value: or,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Wr] = or, rr
    }

    function fZ(rr, Wr, or) {
      return AV()(rr) || AV()(Wr) ? or : (0, pZ.u)(Wr) ? cV()(rr, Wr, or) : wV()(Wr) ? Wr(rr) : or
    }

    function wZ(rr, Wr, or, mr) {
      var xr = GV()(rr, (function(rr) {
        return fZ(rr, Wr)
      }));
      if ("number" === or) {
        var Vr = xr.filter((function(rr) {
          return (0, pZ.w)(rr) || parseFloat(rr)
        }));
        return Vr.length ? [aV()(Vr), QV()(Vr)] : [1 / 0, -1 / 0]
      }
      return (mr ? xr.filter((function(rr) {
        return !AV()(rr)
      })) : xr).map((function(rr) {
        return (0, pZ.u)(rr) || rr instanceof Date ? rr : ""
      }))
    }
    var OZ = function(rr) {
        var Wr, or = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          mr = arguments.length > 2 ? arguments[2] : void 0,
          xr = arguments.length > 3 ? arguments[3] : void 0,
          Vr = -1,
          Zr = null !== (Wr = null === or || void 0 === or ? void 0 : or.length) && void 0 !== Wr ? Wr : 0;
        if (Zr <= 1) return 0;
        if (xr && "angleAxis" === xr.axisType && Math.abs(Math.abs(xr.range[1] - xr.range[0]) - 360) <= 1e-6)
          for (var dr = xr.range, Rr = 0; Rr < Zr; Rr++) {
            var gr = Rr > 0 ? mr[Rr - 1].coordinate : mr[Zr - 1].coordinate,
              Xr = mr[Rr].coordinate,
              nr = Rr >= Zr - 1 ? mr[0].coordinate : mr[Rr + 1].coordinate,
              Sr = void 0;
            if ((0, pZ.y)(Xr - gr) !== (0, pZ.y)(nr - Xr)) {
              var Er = [];
              if ((0, pZ.y)(nr - Xr) === (0, pZ.y)(dr[1] - dr[0])) {
                Sr = nr;
                var Br = Xr + dr[1] - dr[0];
                Er[0] = Math.min(Br, (Br + gr) / 2), Er[1] = Math.max(Br, (Br + gr) / 2)
              } else {
                Sr = gr;
                var Nr = nr + dr[1] - dr[0];
                Er[0] = Math.min(Xr, (Nr + Xr) / 2), Er[1] = Math.max(Xr, (Nr + Xr) / 2)
              }
              var Ur = [Math.min(Xr, (Sr + Xr) / 2), Math.max(Xr, (Sr + Xr) / 2)];
              if (rr > Ur[0] && rr <= Ur[1] || rr >= Er[0] && rr <= Er[1]) {
                Vr = mr[Rr].index;
                break
              }
            } else {
              var zr = Math.min(gr, nr),
                Dr = Math.max(gr, nr);
              if (rr > (zr + Xr) / 2 && rr <= (Dr + Xr) / 2) {
                Vr = mr[Rr].index;
                break
              }
            }
          } else
            for (var pr = 0; pr < Zr; pr++)
              if (0 === pr && rr <= (or[pr].coordinate + or[pr + 1].coordinate) / 2 || pr > 0 && pr < Zr - 1 && rr > (or[pr].coordinate + or[pr - 1].coordinate) / 2 && rr <= (or[pr].coordinate + or[pr + 1].coordinate) / 2 || pr === Zr - 1 && rr > (or[pr].coordinate + or[pr - 1].coordinate) / 2) {
                Vr = or[pr].index;
                break
              } return Vr
      },
      kZ = function(rr) {
        var Wr, or, mr = rr.type.displayName,
          xr = null !== (Wr = rr.type) && void 0 !== Wr && Wr.defaultProps ? CZ(CZ({}, rr.type.defaultProps), rr.props) : rr.props,
          Vr = xr.stroke,
          Zr = xr.fill;
        switch (mr) {
          case "Line":
            or = Vr;
            break;
          case "Area":
          case "Radar":
            or = Vr && "none" !== Vr ? Vr : Zr;
            break;
          default:
            or = Zr
        }
        return or
      },
      hZ = function(rr) {
        var Wr = rr.barSize,
          or = rr.totalSize,
          mr = rr.stackGroups,
          xr = void 0 === mr ? {} : mr;
        if (!xr) return {};
        for (var Vr = {}, Zr = Object.keys(xr), dr = 0, Rr = Zr.length; dr < Rr; dr++)
          for (var gr = xr[Zr[dr]].stackGroups, Xr = Object.keys(gr), nr = 0, Sr = Xr.length; nr < Sr; nr++) {
            var Er = gr[Xr[nr]],
              Br = Er.items,
              Nr = Er.cateAxisId,
              Ur = Br.filter((function(rr) {
                return (0, KZ.m)(rr.type).indexOf("Bar") >= 0
              }));
            if (Ur && Ur.length) {
              var zr = Ur[0].type.defaultProps,
                Dr = void 0 !== zr ? CZ(CZ({}, zr), Ur[0].props) : Ur[0].props,
                pr = Dr.barSize,
                Kr = Dr[Nr];
              Vr[Kr] || (Vr[Kr] = []);
              var Lr = AV()(pr) ? Wr : pr;
              Vr[Kr].push({
                item: Ur[0],
                stackList: Ur.slice(1),
                barSize: AV()(Lr) ? void 0 : (0, pZ.l)(Lr, or, 0)
              })
            }
          }
        return Vr
      },
      cZ = function(rr) {
        var Wr = rr.barGap,
          or = rr.barCategoryGap,
          mr = rr.bandSize,
          xr = rr.sizeList,
          Vr = void 0 === xr ? [] : xr,
          Zr = rr.maxBarSize,
          dr = Vr.length;
        if (dr < 1) return null;
        var Rr, gr = (0, pZ.l)(Wr, mr, 0, !0),
          Xr = [];
        if (Vr[0].barSize === +Vr[0].barSize) {
          var nr = !1,
            Sr = mr / dr,
            Er = Vr.reduce((function(rr, Wr) {
              return rr + Wr.barSize || 0
            }), 0);
          (Er += (dr - 1) * gr) >= mr && (Er -= (dr - 1) * gr, gr = 0), Er >= mr && Sr > 0 && (nr = !0, Er = dr * (Sr *= .9));
          var Br = {
            offset: ((mr - Er) / 2 | 0) - gr,
            size: 0
          };
          Rr = Vr.reduce((function(rr, Wr) {
            var or = {
                item: Wr.item,
                position: {
                  offset: Br.offset + Br.size + gr,
                  size: nr ? Sr : Wr.barSize
                }
              },
              mr = [].concat(QZ(rr), [or]);
            return Br = mr[mr.length - 1].position, Wr.stackList && Wr.stackList.length && Wr.stackList.forEach((function(rr) {
              mr.push({
                item: rr,
                position: Br
              })
            })), mr
          }), Xr)
        } else {
          var Nr = (0, pZ.l)(or, mr, 0, !0);
          mr - 2 * Nr - (dr - 1) * gr <= 0 && (gr = 0);
          var Ur = (mr - 2 * Nr - (dr - 1) * gr) / dr;
          Ur > 1 && (Ur >>= 0);
          var zr = Zr === +Zr ? Math.min(Ur, Zr) : Ur;
          Rr = Vr.reduce((function(rr, Wr, or) {
            var mr = [].concat(QZ(rr), [{
              item: Wr.item,
              position: {
                offset: Nr + (Ur + gr) * or + (Ur - zr) / 2,
                size: zr
              }
            }]);
            return Wr.stackList && Wr.stackList.length && Wr.stackList.forEach((function(rr) {
              mr.push({
                item: rr,
                position: mr[mr.length - 1].position
              })
            })), mr
          }), Xr)
        }
        return Rr
      },
      bZ = function(rr, Wr, or, mr) {
        var xr = or.children,
          Vr = or.width,
          Zr = or.margin,
          dr = Vr - (Zr.left || 0) - (Zr.right || 0),
          Rr = (0, LZ.e)({
            children: xr,
            legendWidth: dr
          });
        if (Rr) {
          var gr = mr || {},
            Xr = gr.width,
            nr = gr.height,
            Sr = Rr.align,
            Er = Rr.verticalAlign,
            Br = Rr.layout;
          if (("vertical" === Br || "horizontal" === Br && "middle" === Er) && "center" !== Sr && (0, pZ.w)(rr[Sr])) return CZ(CZ({}, rr), {}, AZ({}, Sr, rr[Sr] + (Xr || 0)));
          if (("horizontal" === Br || "vertical" === Br && "center" === Sr) && "middle" !== Er && (0, pZ.w)(rr[Er])) return CZ(CZ({}, rr), {}, AZ({}, Er, rr[Er] + (nr || 0)))
        }
        return rr
      },
      GZ = function(rr, Wr, or, mr, xr) {
        var Vr = Wr.props.children,
          Zr = (0, KZ.g)(Vr, DZ.d).filter((function(rr) {
            return function(rr, Wr, or) {
              return !!AV()(Wr) || ("horizontal" === rr ? "yAxis" === Wr : "vertical" === rr || "x" === or ? "xAxis" === Wr : "y" !== or || "yAxis" === Wr)
            }(mr, xr, rr.props.direction)
          }));
        if (Zr && Zr.length) {
          var dr = Zr.map((function(rr) {
            return rr.props.dataKey
          }));
          return rr.reduce((function(rr, Wr) {
            var mr = fZ(Wr, or);
            if (AV()(mr)) return rr;
            var xr = Array.isArray(mr) ? [aV()(mr), QV()(mr)] : [mr, mr],
              Vr = dr.reduce((function(rr, or) {
                var mr = fZ(Wr, or, 0),
                  Vr = xr[0] - Math.abs(Array.isArray(mr) ? mr[0] : mr),
                  Zr = xr[1] + Math.abs(Array.isArray(mr) ? mr[1] : mr);
                return [Math.min(Vr, rr[0]), Math.max(Zr, rr[1])]
              }), [1 / 0, -1 / 0]);
            return [Math.min(Vr[0], rr[0]), Math.max(Vr[1], rr[1])]
          }), [1 / 0, -1 / 0])
        }
        return null
      },
      tZ = function(rr, Wr, or, mr, xr) {
        var Vr = Wr.map((function(Wr) {
          return GZ(rr, Wr, or, xr, mr)
        })).filter((function(rr) {
          return !AV()(rr)
        }));
        return Vr && Vr.length ? Vr.reduce((function(rr, Wr) {
          return [Math.min(rr[0], Wr[0]), Math.max(rr[1], Wr[1])]
        }), [1 / 0, -1 / 0]) : null
      },
      eZ = function(rr, Wr, or, mr, xr) {
        var Vr = Wr.map((function(Wr) {
          var Vr = Wr.props.dataKey;
          return "number" === or && Vr && GZ(rr, Wr, Vr, mr) || wZ(rr, Vr, or, xr)
        }));
        if ("number" === or) return Vr.reduce((function(rr, Wr) {
          return [Math.min(rr[0], Wr[0]), Math.max(rr[1], Wr[1])]
        }), [1 / 0, -1 / 0]);
        var Zr = {};
        return Vr.reduce((function(rr, Wr) {
          for (var or = 0, mr = Wr.length; or < mr; or++) Zr[Wr[or]] || (Zr[Wr[or]] = !0, rr.push(Wr[or]));
          return rr
        }), [])
      },
      IZ = function(rr, Wr) {
        return "horizontal" === rr && "xAxis" === Wr || "vertical" === rr && "yAxis" === Wr || "centric" === rr && "angleAxis" === Wr || "radial" === rr && "radiusAxis" === Wr
      },
      vZ = function(rr, Wr, or, mr) {
        if (mr) return rr.map((function(rr) {
          return rr.coordinate
        }));
        var xr, Vr, Zr = rr.map((function(rr) {
          return rr.coordinate === Wr && (xr = !0), rr.coordinate === or && (Vr = !0), rr.coordinate
        }));
        return xr || Zr.push(Wr), Vr || Zr.push(or), Zr
      },
      MZ = function(rr, Wr, or) {
        if (!rr) return null;
        var mr = rr.scale,
          xr = rr.duplicateDomain,
          Vr = rr.type,
          Zr = rr.range,
          dr = "scaleBand" === rr.realScaleType ? mr.bandwidth() / 2 : 2,
          Rr = (Wr || or) && "category" === Vr && mr.bandwidth ? mr.bandwidth() / dr : 0;
        return Rr = "angleAxis" === rr.axisType && (null === Zr || void 0 === Zr ? void 0 : Zr.length) >= 2 ? 2 * (0, pZ.y)(Zr[0] - Zr[1]) * Rr : Rr, Wr && (rr.ticks || rr.niceTicks) ? (rr.ticks || rr.niceTicks).map((function(rr) {
          var Wr = xr ? xr.indexOf(rr) : rr;
          return {
            coordinate: mr(Wr) + Rr,
            value: rr,
            offset: Rr
          }
        })).filter((function(rr) {
          return !eV()(rr.coordinate)
        })) : rr.isCategorical && rr.categoricalDomain ? rr.categoricalDomain.map((function(rr, Wr) {
          return {
            coordinate: mr(rr) + Rr,
            value: rr,
            index: Wr,
            offset: Rr
          }
        })) : mr.ticks && !or ? mr.ticks(rr.tickCount).map((function(rr) {
          return {
            coordinate: mr(rr) + Rr,
            value: rr,
            offset: Rr
          }
        })) : mr.domain().map((function(rr, Wr) {
          return {
            coordinate: mr(rr) + Rr,
            value: xr ? xr[rr] : rr,
            index: Wr,
            offset: Rr
          }
        }))
      },
      JZ = new WeakMap,
      qZ = function(rr, Wr) {
        if ("function" !== typeof Wr) return rr;
        JZ.has(rr) || JZ.set(rr, new WeakMap);
        var or = JZ.get(rr);
        if (or.has(Wr)) return or.get(Wr);
        var mr = function() {
          rr.apply(void 0, arguments), Wr.apply(void 0, arguments)
        };
        return or.set(Wr, mr), mr
      },
      HZ = function(rr, Wr, or) {
        var Vr = rr.scale,
          Zr = rr.type,
          dr = rr.layout,
          Rr = rr.axisType;
        if ("auto" === Vr) return "radial" === dr && "radiusAxis" === Rr ? {
          scale: xr.c(),
          realScaleType: "band"
        } : "radial" === dr && "angleAxis" === Rr ? {
          scale: YW(),
          realScaleType: "linear"
        } : "category" === Zr && Wr && (Wr.indexOf("LineChart") >= 0 || Wr.indexOf("AreaChart") >= 0 || Wr.indexOf("ComposedChart") >= 0 && !or) ? {
          scale: xr.g(),
          realScaleType: "point"
        } : "category" === Zr ? {
          scale: xr.c(),
          realScaleType: "band"
        } : {
          scale: YW(),
          realScaleType: "linear"
        };
        if (kV()(Vr)) {
          var gr = "scale".concat(vV()(Vr));
          return {
            scale: (mr[gr] || xr.g)(),
            realScaleType: mr[gr] ? gr : "point"
          }
        }
        return wV()(Vr) ? {
          scale: Vr
        } : {
          scale: xr.g(),
          realScaleType: "point"
        }
      },
      uZ = 1e-4,
      TZ = function(rr) {
        var Wr = rr.domain();
        if (Wr && !(Wr.length <= 2)) {
          var or = Wr.length,
            mr = rr.range(),
            xr = Math.min(mr[0], mr[1]) - uZ,
            Vr = Math.max(mr[0], mr[1]) + uZ,
            Zr = rr(Wr[0]),
            dr = rr(Wr[or - 1]);
          (Zr < xr || Zr > Vr || dr < xr || dr > Vr) && rr.domain([Wr[0], Wr[or - 1]])
        }
      },
      YZ = function(rr, Wr) {
        if (!rr) return null;
        for (var or = 0, mr = rr.length; or < mr; or++)
          if (rr[or].item === Wr) return rr[or].position;
        return null
      },
      sZ = function(rr, Wr) {
        if (!Wr || 2 !== Wr.length || !(0, pZ.w)(Wr[0]) || !(0, pZ.w)(Wr[1])) return rr;
        var or = Math.min(Wr[0], Wr[1]),
          mr = Math.max(Wr[0], Wr[1]),
          xr = [rr[0], rr[1]];
        return (!(0, pZ.w)(rr[0]) || rr[0] < or) && (xr[0] = or), (!(0, pZ.w)(rr[1]) || rr[1] > mr) && (xr[1] = mr), xr[0] > mr && (xr[0] = mr), xr[1] < or && (xr[1] = or), xr
      },
      yZ = {
        sign: function(rr) {
          var Wr = rr.length;
          if (!(Wr <= 0))
            for (var or = 0, mr = rr[0].length; or < mr; ++or)
              for (var xr = 0, Vr = 0, Zr = 0; Zr < Wr; ++Zr) {
                var dr = eV()(rr[Zr][or][1]) ? rr[Zr][or][0] : rr[Zr][or][1];
                dr >= 0 ? (rr[Zr][or][0] = xr, rr[Zr][or][1] = xr + dr, xr = rr[Zr][or][1]) : (rr[Zr][or][0] = Vr, rr[Zr][or][1] = Vr + dr, Vr = rr[Zr][or][1])
              }
        },
        expand: function(rr, Wr) {
          if ((mr = rr.length) > 0) {
            for (var or, mr, xr, Vr = 0, Zr = rr[0].length; Vr < Zr; ++Vr) {
              for (xr = or = 0; or < mr; ++or) xr += rr[or][Vr][1] || 0;
              if (xr)
                for (or = 0; or < mr; ++or) rr[or][Vr][1] /= xr
            }
            UV(rr, Wr)
          }
        },
        none: UV,
        silhouette: function(rr, Wr) {
          if ((or = rr.length) > 0) {
            for (var or, mr = 0, xr = rr[Wr[0]], Vr = xr.length; mr < Vr; ++mr) {
              for (var Zr = 0, dr = 0; Zr < or; ++Zr) dr += rr[Zr][mr][1] || 0;
              xr[mr][1] += xr[mr][0] = -dr / 2
            }
            UV(rr, Wr)
          }
        },
        wiggle: function(rr, Wr) {
          if ((xr = rr.length) > 0 && (mr = (or = rr[Wr[0]]).length) > 0) {
            for (var or, mr, xr, Vr = 0, Zr = 1; Zr < mr; ++Zr) {
              for (var dr = 0, Rr = 0, gr = 0; dr < xr; ++dr) {
                for (var Xr = rr[Wr[dr]], nr = Xr[Zr][1] || 0, Sr = (nr - (Xr[Zr - 1][1] || 0)) / 2, Er = 0; Er < dr; ++Er) {
                  var Br = rr[Wr[Er]];
                  Sr += (Br[Zr][1] || 0) - (Br[Zr - 1][1] || 0)
                }
                Rr += nr, gr += Sr * nr
              }
              or[Zr - 1][1] += or[Zr - 1][0] = Vr, Rr && (Vr -= gr / Rr)
            }
            or[Zr - 1][1] += or[Zr - 1][0] = Vr, UV(rr, Wr)
          }
        },
        positive: function(rr) {
          var Wr = rr.length;
          if (!(Wr <= 0))
            for (var or = 0, mr = rr[0].length; or < mr; ++or)
              for (var xr = 0, Vr = 0; Vr < Wr; ++Vr) {
                var Zr = eV()(rr[Vr][or][1]) ? rr[Vr][or][0] : rr[Vr][or][1];
                Zr >= 0 ? (rr[Vr][or][0] = xr, rr[Vr][or][1] = xr + Zr, xr = rr[Vr][or][1]) : (rr[Vr][or][0] = 0, rr[Vr][or][1] = 0)
              }
        }
      },
      iZ = function(rr, Wr, or) {
        var mr = Wr.map((function(rr) {
            return rr.props.dataKey
          })),
          xr = yZ[or],
          Vr = function() {
            var rr = (0, DV.c)([]),
              Wr = pV,
              or = UV,
              mr = KV;

            function xr(xr) {
              var Vr, Zr, dr = Array.from(rr.apply(this, arguments), LV),
                Rr = dr.length,
                gr = -1;
              for (const rr of xr)
                for (Vr = 0, ++gr; Vr < Rr; ++Vr)(dr[Vr][gr] = [0, +mr(rr, dr[Vr].key, gr, xr)]).data = rr;
              for (Vr = 0, Zr = (0, zV.c)(Wr(dr)); Vr < Rr; ++Vr) dr[Zr[Vr]].index = Vr;
              return or(dr, Zr), dr
            }
            return xr.keys = function(Wr) {
              return arguments.length ? (rr = "function" === typeof Wr ? Wr : (0, DV.c)(Array.from(Wr)), xr) : rr
            }, xr.value = function(rr) {
              return arguments.length ? (mr = "function" === typeof rr ? rr : (0, DV.c)(+rr), xr) : mr
            }, xr.order = function(rr) {
              return arguments.length ? (Wr = null == rr ? pV : "function" === typeof rr ? rr : (0, DV.c)(Array.from(rr)), xr) : Wr
            }, xr.offset = function(rr) {
              return arguments.length ? (or = null == rr ? UV : rr, xr) : or
            }, xr
          }().keys(mr).value((function(rr, Wr) {
            return +fZ(rr, Wr, 0)
          })).order(pV).offset(xr);
        return Vr(rr)
      },
      PZ = function(rr, Wr, or, mr, xr, Vr) {
        if (!rr) return null;
        var Zr = (Vr ? Wr.reverse() : Wr).reduce((function(rr, Wr) {
          var xr, Vr = null !== (xr = Wr.type) && void 0 !== xr && xr.defaultProps ? CZ(CZ({}, Wr.type.defaultProps), Wr.props) : Wr.props,
            Zr = Vr.stackId;
          if (Vr.hide) return rr;
          var dr = Vr[or],
            Rr = rr[dr] || {
              hasStack: !1,
              stackGroups: {}
            };
          if ((0, pZ.u)(Zr)) {
            var gr = Rr.stackGroups[Zr] || {
              numericAxisId: or,
              cateAxisId: mr,
              items: []
            };
            gr.items.push(Wr), Rr.hasStack = !0, Rr.stackGroups[Zr] = gr
          } else Rr.stackGroups[(0, pZ.B)("_stackId_")] = {
            numericAxisId: or,
            cateAxisId: mr,
            items: [Wr]
          };
          return CZ(CZ({}, rr), {}, AZ({}, dr, Rr))
        }), {});
        return Object.keys(Zr).reduce((function(Wr, Vr) {
          var dr = Zr[Vr];
          if (dr.hasStack) {
            dr.stackGroups = Object.keys(dr.stackGroups).reduce((function(Wr, Vr) {
              var Zr = dr.stackGroups[Vr];
              return CZ(CZ({}, Wr), {}, AZ({}, Vr, {
                numericAxisId: or,
                cateAxisId: mr,
                items: Zr.items,
                stackedData: iZ(rr, Zr.items, xr)
              }))
            }), {})
          }
          return CZ(CZ({}, Wr), {}, AZ({}, Vr, dr))
        }), {})
      },
      jZ = function(rr, Wr) {
        var or = Wr.realScaleType,
          mr = Wr.type,
          xr = Wr.tickCount,
          Vr = Wr.originalDomain,
          Zr = Wr.allowDecimals,
          dr = or || Wr.scale;
        if ("auto" !== dr && "linear" !== dr) return null;
        if (xr && "number" === mr && Vr && ("auto" === Vr[0] || "auto" === Vr[1])) {
          var Rr = rr.domain();
          if (!Rr.length) return null;
          var gr = UZ(Rr, xr, Zr);
          return rr.domain([aV()(gr), QV()(gr)]), {
            niceTicks: gr
          }
        }
        if (xr && "number" === mr) {
          var Xr = rr.domain();
          return {
            niceTicks: zZ(Xr, xr, Zr)
          }
        }
        return null
      };

    function rd(rr) {
      var Wr = rr.axis,
        or = rr.ticks,
        mr = rr.bandSize,
        xr = rr.entry,
        Vr = rr.index,
        Zr = rr.dataKey;
      if ("category" === Wr.type) {
        if (!Wr.allowDuplicatedCategory && Wr.dataKey && !AV()(xr[Wr.dataKey])) {
          var dr = (0, pZ.f)(or, "value", xr[Wr.dataKey]);
          if (dr) return dr.coordinate + mr / 2
        }
        return or[Vr] ? or[Vr].coordinate + mr / 2 : null
      }
      var Rr = fZ(xr, AV()(Zr) ? Wr.dataKey : Zr);
      return AV()(Rr) ? null : Wr.scale(Rr)
    }
    var Wd = function(rr) {
        var Wr = rr.axis,
          or = rr.ticks,
          mr = rr.offset,
          xr = rr.bandSize,
          Vr = rr.entry,
          Zr = rr.index;
        if ("category" === Wr.type) return or[Zr] ? or[Zr].coordinate + mr : null;
        var dr = fZ(Vr, Wr.dataKey, Wr.domain[Zr]);
        return AV()(dr) ? null : Wr.scale(dr) - xr / 2 + mr
      },
      od = function(rr) {
        var Wr = rr.numericAxis,
          or = Wr.scale.domain();
        if ("number" === Wr.type) {
          var mr = Math.min(or[0], or[1]),
            xr = Math.max(or[0], or[1]);
          return mr <= 0 && xr >= 0 ? 0 : xr < 0 ? xr : mr
        }
        return or[0]
      },
      md = function(rr, Wr) {
        var or, mr = (null !== (or = rr.type) && void 0 !== or && or.defaultProps ? CZ(CZ({}, rr.type.defaultProps), rr.props) : rr.props).stackId;
        if ((0, pZ.u)(mr)) {
          var xr = Wr[mr];
          if (xr) {
            var Vr = xr.items.indexOf(rr);
            return Vr >= 0 ? xr.stackedData[Vr] : null
          }
        }
        return null
      },
      xd = function(rr, Wr, or) {
        return Object.keys(rr).reduce((function(mr, xr) {
          var Vr = rr[xr].stackedData.reduce((function(rr, mr) {
            var xr = mr.slice(Wr, or + 1).reduce((function(rr, Wr) {
              return [aV()(Wr.concat([rr[0]]).filter(pZ.w)), QV()(Wr.concat([rr[1]]).filter(pZ.w))]
            }), [1 / 0, -1 / 0]);
            return [Math.min(rr[0], xr[0]), Math.max(rr[1], xr[1])]
          }), [1 / 0, -1 / 0]);
          return [Math.min(Vr[0], mr[0]), Math.max(Vr[1], mr[1])]
        }), [1 / 0, -1 / 0]).map((function(rr) {
          return rr === 1 / 0 || rr === -1 / 0 ? 0 : rr
        }))
      },
      Vd = /^dataMin[\s]*-[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,
      Zd = /^dataMax[\s]*\+[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,
      dd = function(rr, Wr, or) {
        if (wV()(rr)) return rr(Wr, or);
        if (!Array.isArray(rr)) return Wr;
        var mr = [];
        if ((0, pZ.w)(rr[0])) mr[0] = or ? rr[0] : Math.min(rr[0], Wr[0]);
        else if (Vd.test(rr[0])) {
          var xr = +Vd.exec(rr[0])[1];
          mr[0] = Wr[0] - xr
        } else wV()(rr[0]) ? mr[0] = rr[0](Wr[0]) : mr[0] = Wr[0];
        if ((0, pZ.w)(rr[1])) mr[1] = or ? rr[1] : Math.max(rr[1], Wr[1]);
        else if (Zd.test(rr[1])) {
          var Vr = +Zd.exec(rr[1])[1];
          mr[1] = Wr[1] + Vr
        } else wV()(rr[1]) ? mr[1] = rr[1](Wr[1]) : mr[1] = Wr[1];
        return mr
      },
      Rd = function(rr, Wr, or) {
        if (rr && rr.scale && rr.scale.bandwidth) {
          var mr = rr.scale.bandwidth();
          if (!or || mr > 0) return mr
        }
        if (rr && Wr && Wr.length >= 2) {
          for (var xr = HV()(Wr, (function(rr) {
              return rr.coordinate
            })), Vr = 1 / 0, Zr = 1, dr = xr.length; Zr < dr; Zr++) {
            var Rr = xr[Zr],
              gr = xr[Zr - 1];
            Vr = Math.min((Rr.coordinate || 0) - (gr.coordinate || 0), Vr)
          }
          return Vr === 1 / 0 ? 0 : Vr
        }
        return or ? void 0 : 0
      },
      gd = function(rr, Wr, or) {
        return rr && rr.length ? JV()(rr, cV()(or, "type.defaultProps.domain")) ? Wr : rr : Wr
      },
      Xd = function(rr, Wr) {
        var or = rr.type.defaultProps ? CZ(CZ({}, rr.type.defaultProps), rr.props) : rr.props,
          mr = or.dataKey,
          xr = or.name,
          Vr = or.unit,
          Zr = or.formatter,
          dr = or.tooltipType,
          Rr = or.chartType,
          gr = or.hide;
        return CZ(CZ({}, (0, KZ.c)(rr, !1)), {}, {
          dataKey: mr,
          unit: Vr,
          formatter: Zr,
          name: xr || mr,
          color: kZ(rr),
          value: fZ(Wr, mr),
          type: dr,
          payload: Wr,
          chartType: Rr,
          hide: gr
        })
      }
  },
  8328: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Sr,
      h: () => nr
    });
    var mr = or(8183);

    function xr(rr) {
      return xr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, xr(rr)
    }

    function Vr(rr, Wr) {
      var or = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var mr = Object.getOwnPropertySymbols(rr);
        Wr && (mr = mr.filter((function(Wr) {
          return Object.getOwnPropertyDescriptor(rr, Wr).enumerable
        }))), or.push.apply(or, mr)
      }
      return or
    }

    function Zr(rr) {
      for (var Wr = 1; Wr < arguments.length; Wr++) {
        var or = null != arguments[Wr] ? arguments[Wr] : {};
        Wr % 2 ? Vr(Object(or), !0).forEach((function(Wr) {
          dr(rr, Wr, or[Wr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(or)) : Vr(Object(or)).forEach((function(Wr) {
          Object.defineProperty(rr, Wr, Object.getOwnPropertyDescriptor(or, Wr))
        }))
      }
      return rr
    }

    function dr(rr, Wr, or) {
      return (Wr = function(rr) {
        var Wr = function(rr, Wr) {
          if ("object" != xr(rr) || !rr) return rr;
          var or = rr[Symbol.toPrimitive];
          if (void 0 !== or) {
            var mr = or.call(rr, Wr || "default");
            if ("object" != xr(mr)) return mr;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Wr ? String : Number)(rr)
        }(rr, "string");
        return "symbol" == xr(Wr) ? Wr : Wr + ""
      }(Wr)) in rr ? Object.defineProperty(rr, Wr, {
        value: or,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Wr] = or, rr
    }
    var Rr = {
        widthCache: {},
        cacheCount: 0
      },
      gr = {
        position: "absolute",
        top: "-20000px",
        left: 0,
        padding: 0,
        margin: 0,
        border: "none",
        whiteSpace: "pre"
      },
      Xr = "recharts_measurement_span";
    var nr = function(rr) {
        var Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (void 0 === rr || null === rr || mr.c.isSsr) return {
          width: 0,
          height: 0
        };
        var or = function(rr) {
            var Wr = Zr({}, rr);
            return Object.keys(Wr).forEach((function(rr) {
              Wr[rr] || delete Wr[rr]
            })), Wr
          }(Wr),
          xr = JSON.stringify({
            text: rr,
            copyStyle: or
          });
        if (Rr.widthCache[xr]) return Rr.widthCache[xr];
        try {
          var Vr = document.getElementById(Xr);
          Vr || ((Vr = document.createElement("span")).setAttribute("id", Xr), Vr.setAttribute("aria-hidden", "true"), document.body.appendChild(Vr));
          var dr = Zr(Zr({}, gr), or);
          Object.assign(Vr.style, dr), Vr.textContent = "".concat(rr);
          var nr = Vr.getBoundingClientRect(),
            Sr = {
              width: nr.width,
              height: nr.height
            };
          return Rr.widthCache[xr] = Sr, ++Rr.cacheCount > 2e3 && (Rr.cacheCount = 0, Rr.widthCache = {}), Sr
        } catch (Er) {
          return {
            width: 0,
            height: 0
          }
        }
      },
      Sr = function(rr) {
        return {
          top: rr.top + window.scrollY - document.documentElement.clientTop,
          left: rr.left + window.scrollX - document.documentElement.clientLeft
        }
      }
  },
  7361: (rr, Wr, or) => {
    or.d(Wr, {
      B: () => pr,
      c: () => Cr,
      f: () => Fr,
      h: () => Lr,
      j: () => ar,
      l: () => Kr,
      n: () => lr,
      q: () => Qr,
      t: () => Ur,
      u: () => zr,
      w: () => Nr,
      x: () => Br,
      y: () => Er
    });
    var mr = or(7364),
      xr = or.n(mr),
      Vr = or(7376),
      Zr = or.n(Vr),
      dr = or(7381),
      Rr = or.n(dr),
      gr = or(7378),
      Xr = or.n(gr),
      nr = or(7622),
      Sr = or.n(nr),
      Er = function(rr) {
        return 0 === rr ? 0 : rr > 0 ? 1 : -1
      },
      Br = function(rr) {
        return xr()(rr) && rr.indexOf("%") === rr.length - 1
      },
      Nr = function(rr) {
        return Xr()(rr) && !Zr()(rr)
      },
      Ur = function(rr) {
        return Sr()(rr)
      },
      zr = function(rr) {
        return Nr(rr) || xr()(rr)
      },
      Dr = 0,
      pr = function(rr) {
        var Wr = ++Dr;
        return "".concat(rr || "").concat(Wr)
      },
      Kr = function(rr, Wr) {
        var or, mr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Vr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (!Nr(rr) && !xr()(rr)) return mr;
        if (Br(rr)) {
          var dr = rr.indexOf("%");
          or = Wr * parseFloat(rr.slice(0, dr)) / 100
        } else or = +rr;
        return Zr()(or) && (or = mr), Vr && or > Wr && (or = Wr), or
      },
      Lr = function(rr) {
        if (!rr) return null;
        var Wr = Object.keys(rr);
        return Wr && Wr.length ? rr[Wr[0]] : null
      },
      lr = function(rr) {
        if (!Array.isArray(rr)) return !1;
        for (var Wr = rr.length, or = {}, mr = 0; mr < Wr; mr++) {
          if (or[rr[mr]]) return !0;
          or[rr[mr]] = !0
        }
        return !1
      },
      Qr = function(rr, Wr) {
        return Nr(rr) && Nr(Wr) ? function(or) {
          return rr + or * (Wr - rr)
        } : function() {
          return Wr
        }
      };

    function Fr(rr, Wr, or) {
      return rr && rr.length ? rr.find((function(rr) {
        return rr && ("function" === typeof Wr ? Wr(rr) : Rr()(rr, Wr)) === or
      })) : null
    }
    var ar = function(rr) {
        if (!rr || !rr.length) return null;
        for (var Wr = rr.length, or = 0, mr = 0, xr = 0, Vr = 0, Zr = 1 / 0, dr = -1 / 0, Rr = 0, gr = 0, Xr = 0; Xr < Wr; Xr++) or += Rr = rr[Xr].cx || 0, mr += gr = rr[Xr].cy || 0, xr += Rr * gr, Vr += Rr * Rr, Zr = Math.min(Zr, Rr), dr = Math.max(dr, Rr);
        var nr = Wr * Vr !== or * or ? (Wr * xr - or * mr) / (Wr * Vr - or * or) : 0;
        return {
          xmin: Zr,
          xmax: dr,
          a: nr,
          b: (mr - nr * or) / Wr
        }
      },
      Cr = function(rr, Wr) {
        return Nr(rr) && Nr(Wr) ? rr - Wr : xr()(rr) && xr()(Wr) ? rr.localeCompare(Wr) : rr instanceof Date && Wr instanceof Date ? rr.getTime() - Wr.getTime() : String(rr).localeCompare(String(Wr))
      }
  },
  8183: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => mr
    });
    var mr = {
      isSsr: !("undefined" !== typeof window && window.document && window.document.createElement && window.setTimeout),
      get: function(rr) {
        return mr[rr]
      },
      set: function(rr, Wr) {
        if ("string" === typeof rr) mr[rr] = Wr;
        else {
          var or = Object.keys(rr);
          or && or.length && or.forEach((function(Wr) {
            mr[Wr] = rr[Wr]
          }))
        }
      }
    }
  },
  8448: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => mr
    });
    var mr = function(rr, Wr) {
      var or = rr.alwaysShow,
        mr = rr.ifOverflow;
      return or && (mr = "extendDomain"), mr === Wr
    }
  },
  7627: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => mr
    });
    var mr = function(rr, Wr) {
      for (var or = arguments.length, mr = new Array(or > 2 ? or - 2 : 0), xr = 2; xr < or; xr++) mr[xr - 2] = arguments[xr]
    }
  },
  8445: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => dr,
      g: () => Sr,
      j: () => gr
    });
    or(7622), or(68), or(7460);

    function mr(rr) {
      return mr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, mr(rr)
    }

    function xr(rr, Wr) {
      var or = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var mr = Object.getOwnPropertySymbols(rr);
        Wr && (mr = mr.filter((function(Wr) {
          return Object.getOwnPropertyDescriptor(rr, Wr).enumerable
        }))), or.push.apply(or, mr)
      }
      return or
    }

    function Vr(rr) {
      for (var Wr = 1; Wr < arguments.length; Wr++) {
        var or = null != arguments[Wr] ? arguments[Wr] : {};
        Wr % 2 ? xr(Object(or), !0).forEach((function(Wr) {
          Zr(rr, Wr, or[Wr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(or)) : xr(Object(or)).forEach((function(Wr) {
          Object.defineProperty(rr, Wr, Object.getOwnPropertyDescriptor(or, Wr))
        }))
      }
      return rr
    }

    function Zr(rr, Wr, or) {
      return (Wr = function(rr) {
        var Wr = function(rr, Wr) {
          if ("object" != mr(rr) || !rr) return rr;
          var or = rr[Symbol.toPrimitive];
          if (void 0 !== or) {
            var xr = or.call(rr, Wr || "default");
            if ("object" != mr(xr)) return xr;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Wr ? String : Number)(rr)
        }(rr, "string");
        return "symbol" == mr(Wr) ? Wr : Wr + ""
      }(Wr)) in rr ? Object.defineProperty(rr, Wr, {
        value: or,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Wr] = or, rr
    }
    var dr = Math.PI / 180,
      Rr = function(rr) {
        return 180 * rr / Math.PI
      },
      gr = function(rr, Wr, or, mr) {
        return {
          x: rr + Math.cos(-dr * mr) * or,
          y: Wr + Math.sin(-dr * mr) * or
        }
      },
      Xr = function(rr, Wr) {
        var or = rr.x,
          mr = rr.y,
          xr = Wr.cx,
          Vr = Wr.cy,
          Zr = function(rr, Wr) {
            var or = rr.x,
              mr = rr.y,
              xr = Wr.x,
              Vr = Wr.y;
            return Math.sqrt(Math.pow(or - xr, 2) + Math.pow(mr - Vr, 2))
          }({
            x: or,
            y: mr
          }, {
            x: xr,
            y: Vr
          });
        if (Zr <= 0) return {
          radius: Zr
        };
        var dr = (or - xr) / Zr,
          gr = Math.acos(dr);
        return mr > Vr && (gr = 2 * Math.PI - gr), {
          radius: Zr,
          angle: Rr(gr),
          angleInRadian: gr
        }
      },
      nr = function(rr, Wr) {
        var or = Wr.startAngle,
          mr = Wr.endAngle,
          xr = Math.floor(or / 360),
          Vr = Math.floor(mr / 360);
        return rr + 360 * Math.min(xr, Vr)
      },
      Sr = function(rr, Wr) {
        var or = rr.x,
          mr = rr.y,
          xr = Xr({
            x: or,
            y: mr
          }, Wr),
          Zr = xr.radius,
          dr = xr.angle,
          Rr = Wr.innerRadius,
          gr = Wr.outerRadius;
        if (Zr < Rr || Zr > gr) return !1;
        if (0 === Zr) return !0;
        var Sr, Er = function(rr) {
            var Wr = rr.startAngle,
              or = rr.endAngle,
              mr = Math.floor(Wr / 360),
              xr = Math.floor(or / 360),
              Vr = Math.min(mr, xr);
            return {
              startAngle: Wr - 360 * Vr,
              endAngle: or - 360 * Vr
            }
          }(Wr),
          Br = Er.startAngle,
          Nr = Er.endAngle,
          Ur = dr;
        if (Br <= Nr) {
          for (; Ur > Nr;) Ur -= 360;
          for (; Ur < Br;) Ur += 360;
          Sr = Ur >= Br && Ur <= Nr
        } else {
          for (; Ur > Br;) Ur -= 360;
          for (; Ur < Nr;) Ur += 360;
          Sr = Ur >= Nr && Ur <= Br
        }
        return Sr ? Vr(Vr({}, Wr), {}, {
          radius: Zr,
          angle: nr(Ur, Wr)
        }) : null
      }
  },
  7632: (rr, Wr, or) => {
    or.d(Wr, {
      A: () => tr,
      C: () => wr,
      c: () => cr,
      g: () => Ar,
      j: () => fr,
      m: () => Qr,
      o: () => er,
      s: () => hr,
      t: () => br,
      w: () => Ir
    });
    var mr = or(7381),
      xr = or.n(mr),
      Vr = or(7622),
      Zr = or.n(Vr),
      dr = or(7364),
      Rr = or.n(dr),
      gr = or(7460),
      Xr = or.n(gr),
      nr = or(7282),
      Sr = or.n(nr),
      Er = or(68),
      Br = or(7634),
      Nr = or(7361),
      Ur = or(7649),
      zr = or(7655),
      Dr = ["children"],
      pr = ["children"];

    function Kr(rr, Wr) {
      if (null == rr) return {};
      var or, mr, xr = function(rr, Wr) {
        if (null == rr) return {};
        var or = {};
        for (var mr in rr)
          if (Object.prototype.hasOwnProperty.call(rr, mr)) {
            if (Wr.indexOf(mr) >= 0) continue;
            or[mr] = rr[mr]
          } return or
      }(rr, Wr);
      if (Object.getOwnPropertySymbols) {
        var Vr = Object.getOwnPropertySymbols(rr);
        for (mr = 0; mr < Vr.length; mr++) or = Vr[mr], Wr.indexOf(or) >= 0 || Object.prototype.propertyIsEnumerable.call(rr, or) && (xr[or] = rr[or])
      }
      return xr
    }

    function Lr(rr) {
      return Lr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, Lr(rr)
    }
    var lr = {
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
      Qr = function(rr) {
        return "string" === typeof rr ? rr : rr ? rr.displayName || rr.name || "Component" : ""
      },
      Fr = null,
      ar = null,
      Cr = function rr(Wr) {
        if (Wr === Fr && Array.isArray(ar)) return ar;
        var or = [];
        return Er.Children.forEach(Wr, (function(Wr) {
          Zr()(Wr) || ((0, Br.isFragment)(Wr) ? or = or.concat(rr(Wr.props.children)) : or.push(Wr))
        })), ar = or, Fr = Wr, or
      };

    function Ar(rr, Wr) {
      var or = [],
        mr = [];
      return mr = Array.isArray(Wr) ? Wr.map((function(rr) {
        return Qr(rr)
      })) : [Qr(Wr)], Cr(rr).forEach((function(rr) {
        var Wr = xr()(rr, "type.displayName") || xr()(rr, "type.name"); - 1 !== mr.indexOf(Wr) && or.push(rr)
      })), or
    }

    function fr(rr, Wr) {
      var or = Ar(rr, Wr);
      return or && or[0]
    }
    var wr = function(rr) {
        if (!rr || !rr.props) return !1;
        var Wr = rr.props,
          or = Wr.width,
          mr = Wr.height;
        return !(!(0, Nr.w)(or) || or <= 0 || !(0, Nr.w)(mr) || mr <= 0)
      },
      Or = ["a", "altGlyph", "altGlyphDef", "altGlyphItem", "animate", "animateColor", "animateMotion", "animateTransform", "circle", "clipPath", "color-profile", "cursor", "defs", "desc", "ellipse", "feBlend", "feColormatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence", "filter", "font", "font-face", "font-face-format", "font-face-name", "font-face-url", "foreignObject", "g", "glyph", "glyphRef", "hkern", "image", "line", "lineGradient", "marker", "mask", "metadata", "missing-glyph", "mpath", "path", "pattern", "polygon", "polyline", "radialGradient", "rect", "script", "set", "stop", "style", "svg", "switch", "symbol", "text", "textPath", "title", "tref", "tspan", "use", "view", "vkern"],
      kr = function(rr) {
        return rr && rr.type && Rr()(rr.type) && Or.indexOf(rr.type) >= 0
      },
      hr = function(rr) {
        return rr && "object" === Lr(rr) && "clipDot" in rr
      },
      cr = function(rr, Wr, or) {
        if (!rr || "function" === typeof rr || "boolean" === typeof rr) return null;
        var mr = rr;
        if ((0, Er.isValidElement)(rr) && (mr = rr.props), !Sr()(mr)) return null;
        var xr = {};
        return Object.keys(mr).forEach((function(rr) {
          var Vr;
          (function(rr, Wr, or, mr) {
            var xr, Vr = null !== (xr = null === zr.h || void 0 === zr.h ? void 0 : zr.h[mr]) && void 0 !== xr ? xr : [];
            return Wr.startsWith("data-") || !Xr()(rr) && (mr && Vr.includes(Wr) || zr.j.includes(Wr)) || or && zr.e.includes(Wr)
          })(null === (Vr = mr) || void 0 === Vr ? void 0 : Vr[rr], rr, Wr, or) && (xr[rr] = mr[rr])
        })), xr
      },
      br = function rr(Wr, or) {
        if (Wr === or) return !0;
        var mr = Er.Children.count(Wr);
        if (mr !== Er.Children.count(or)) return !1;
        if (0 === mr) return !0;
        if (1 === mr) return Gr(Array.isArray(Wr) ? Wr[0] : Wr, Array.isArray(or) ? or[0] : or);
        for (var xr = 0; xr < mr; xr++) {
          var Vr = Wr[xr],
            Zr = or[xr];
          if (Array.isArray(Vr) || Array.isArray(Zr)) {
            if (!rr(Vr, Zr)) return !1
          } else if (!Gr(Vr, Zr)) return !1
        }
        return !0
      },
      Gr = function(rr, Wr) {
        if (Zr()(rr) && Zr()(Wr)) return !0;
        if (!Zr()(rr) && !Zr()(Wr)) {
          var or = rr.props || {},
            mr = or.children,
            xr = Kr(or, Dr),
            Vr = Wr.props || {},
            dr = Vr.children,
            Rr = Kr(Vr, pr);
          return mr && dr ? (0, Ur.b)(xr, Rr) && br(mr, dr) : !mr && !dr && (0, Ur.b)(xr, Rr)
        }
        return !1
      },
      tr = function(rr, Wr) {
        var or = [],
          mr = {};
        return Cr(rr).forEach((function(rr, xr) {
          if (kr(rr)) or.push(rr);
          else if (rr) {
            var Vr = Qr(rr.type),
              Zr = Wr[Vr] || {},
              dr = Zr.handler,
              Rr = Zr.once;
            if (dr && (!Rr || !mr[Vr])) {
              var gr = dr(rr, Vr, xr);
              or.push(gr), mr[Vr] = !0
            }
          }
        })), or
      },
      er = function(rr) {
        var Wr = rr && rr.type;
        return Wr && lr[Wr] ? lr[Wr] : null
      },
      Ir = function(rr, Wr) {
        return Cr(Wr).indexOf(rr)
      }
  },
  7649: (rr, Wr, or) => {
    function mr(rr, Wr) {
      for (var or in rr)
        if ({}.hasOwnProperty.call(rr, or) && (!{}.hasOwnProperty.call(Wr, or) || rr[or] !== Wr[or])) return !1;
      for (var mr in Wr)
        if ({}.hasOwnProperty.call(Wr, mr) && !{}.hasOwnProperty.call(rr, mr)) return !1;
      return !0
    }
    or.d(Wr, {
      b: () => mr
    })
  },
  8430: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Xr
    });
    var mr = or(8231),
      xr = or(8335),
      Vr = or(7632);

    function Zr(rr) {
      return Zr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, Zr(rr)
    }

    function dr(rr, Wr) {
      var or = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var mr = Object.getOwnPropertySymbols(rr);
        Wr && (mr = mr.filter((function(Wr) {
          return Object.getOwnPropertyDescriptor(rr, Wr).enumerable
        }))), or.push.apply(or, mr)
      }
      return or
    }

    function Rr(rr) {
      for (var Wr = 1; Wr < arguments.length; Wr++) {
        var or = null != arguments[Wr] ? arguments[Wr] : {};
        Wr % 2 ? dr(Object(or), !0).forEach((function(Wr) {
          gr(rr, Wr, or[Wr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(or)) : dr(Object(or)).forEach((function(Wr) {
          Object.defineProperty(rr, Wr, Object.getOwnPropertyDescriptor(or, Wr))
        }))
      }
      return rr
    }

    function gr(rr, Wr, or) {
      return (Wr = function(rr) {
        var Wr = function(rr, Wr) {
          if ("object" != Zr(rr) || !rr) return rr;
          var or = rr[Symbol.toPrimitive];
          if (void 0 !== or) {
            var mr = or.call(rr, Wr || "default");
            if ("object" != Zr(mr)) return mr;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Wr ? String : Number)(rr)
        }(rr, "string");
        return "symbol" == Zr(Wr) ? Wr : Wr + ""
      }(Wr)) in rr ? Object.defineProperty(rr, Wr, {
        value: or,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Wr] = or, rr
    }
    var Xr = function(rr) {
      var Wr = rr.children,
        or = rr.formattedGraphicalItems,
        Zr = rr.legendWidth,
        dr = rr.legendContent,
        gr = (0, Vr.j)(Wr, mr.c);
      if (!gr) return null;
      var Xr, nr = mr.c.defaultProps,
        Sr = void 0 !== nr ? Rr(Rr({}, nr), gr.props) : {};
      return Xr = gr.props && gr.props.payload ? gr.props && gr.props.payload : "children" === dr ? (or || []).reduce((function(rr, Wr) {
        var or = Wr.item,
          mr = Wr.props,
          xr = mr.sectors || mr.data || [];
        return rr.concat(xr.map((function(rr) {
          return {
            type: gr.props.iconType || or.props.legendType,
            value: rr.name,
            color: rr.fill,
            payload: rr
          }
        })))
      }), []) : (or || []).map((function(rr) {
        var Wr = rr.item,
          or = Wr.type.defaultProps,
          mr = void 0 !== or ? Rr(Rr({}, or), Wr.props) : {},
          Vr = mr.dataKey,
          Zr = mr.name,
          dr = mr.legendType;
        return {
          inactive: mr.hide,
          dataKey: Vr,
          type: Sr.iconType || dr || "square",
          color: (0, xr.J)(Wr),
          value: Zr || Vr,
          payload: mr
        }
      })), Rr(Rr(Rr({}, Sr), mr.c.getWithHeight(gr, Zr)), {}, {
        payload: Xr,
        item: gr
      })
    }
  },
  8185: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => dr
    });
    var mr = or(8190),
      xr = or.n(mr),
      Vr = or(7460),
      Zr = or.n(Vr);

    function dr(rr, Wr, or) {
      return !0 === Wr ? xr()(rr, or) : Zr()(Wr) ? xr()(rr, Wr) : rr
    }
  },
  7655: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Xr,
      h: () => gr,
      j: () => dr,
      n: () => nr,
      p: () => Sr
    });
    var mr = or(68),
      xr = or(7282),
      Vr = or.n(xr);

    function Zr(rr) {
      return Zr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, Zr(rr)
    }
    var dr = ["aria-activedescendant", "aria-atomic", "aria-autocomplete", "aria-busy", "aria-checked", "aria-colcount", "aria-colindex", "aria-colspan", "aria-controls", "aria-current", "aria-describedby", "aria-details", "aria-disabled", "aria-errormessage", "aria-expanded", "aria-flowto", "aria-haspopup", "aria-hidden", "aria-invalid", "aria-keyshortcuts", "aria-label", "aria-labelledby", "aria-level", "aria-live", "aria-modal", "aria-multiline", "aria-multiselectable", "aria-orientation", "aria-owns", "aria-placeholder", "aria-posinset", "aria-pressed", "aria-readonly", "aria-relevant", "aria-required", "aria-roledescription", "aria-rowcount", "aria-rowindex", "aria-rowspan", "aria-selected", "aria-setsize", "aria-sort", "aria-valuemax", "aria-valuemin", "aria-valuenow", "aria-valuetext", "className", "color", "height", "id", "lang", "max", "media", "method", "min", "name", "style", "target", "width", "role", "tabIndex", "accentHeight", "accumulate", "additive", "alignmentBaseline", "allowReorder", "alphabetic", "amplitude", "arabicForm", "ascent", "attributeName", "attributeType", "autoReverse", "azimuth", "baseFrequency", "baselineShift", "baseProfile", "bbox", "vn", "bias", "by", "calcMode", "capHeight", "clip", "clipPath", "clipPathUnits", "clipRule", "colorInterpolation", "colorInterpolationFilters", "colorProfile", "colorRendering", "contentScriptType", "contentStyleType", "cursor", "cx", "cy", "d", "decelerate", "descent", "diffuseConstant", "direction", "display", "divisor", "dominantBaseline", "dur", "dx", "dy", "edgeMode", "elevation", "enableBackground", "end", "exponent", "externalResourcesRequired", "fill", "fillOpacity", "fillRule", "filter", "filterRes", "filterUnits", "floodColor", "floodOpacity", "focusable", "fontFamily", "fontSize", "fontSizeAdjust", "fontStretch", "fontStyle", "fontVariant", "fontWeight", "format", "from", "fx", "fy", "g1", "g2", "glyphName", "glyphOrientationHorizontal", "glyphOrientationVertical", "glyphRef", "gradientTransform", "gradientUnits", "hanging", "horizAdvX", "horizOriginX", "href", "ideographic", "imageRendering", "in2", "in", "intercept", "k1", "k2", "k3", "k4", "k", "kernelMatrix", "kernelUnitLength", "kerning", "keyPoints", "keySplines", "keyTimes", "lengthAdjust", "letterSpacing", "lightingColor", "limitingConeAngle", "local", "markerEnd", "markerHeight", "markerMid", "markerStart", "markerUnits", "markerWidth", "mask", "maskContentUnits", "maskUnits", "mathematical", "mode", "numOctaves", "offset", "opacity", "operator", "order", "orient", "orientation", "origin", "overflow", "overlinePosition", "overlineThickness", "paintOrder", "panose1", "pathLength", "patternContentUnits", "patternTransform", "patternUnits", "pointerEvents", "pointsAtX", "pointsAtY", "pointsAtZ", "preserveAlpha", "preserveAspectRatio", "primitiveUnits", "r", "radius", "refX", "refY", "renderingIntent", "repeatCount", "repeatDur", "requiredExtensions", "requiredFeatures", "restart", "result", "rotate", "rx", "ry", "seed", "shapeRendering", "slope", "spacing", "specularConstant", "specularExponent", "speed", "spreadMethod", "startOffset", "stdDeviation", "stemh", "stemv", "stitchTiles", "stopColor", "stopOpacity", "strikethroughPosition", "strikethroughThickness", "string", "stroke", "strokeDasharray", "strokeDashoffset", "strokeLinecap", "strokeLinejoin", "strokeMiterlimit", "strokeOpacity", "strokeWidth", "surfaceScale", "systemLanguage", "tableValues", "targetX", "targetY", "textAnchor", "textDecoration", "textLength", "textRendering", "to", "transform", "u1", "u2", "underlinePosition", "underlineThickness", "unicode", "unicodeBidi", "unicodeRange", "unitsPerEm", "vAlphabetic", "values", "vectorEffect", "version", "vertAdvY", "vertOriginX", "vertOriginY", "vHanging", "vIdeographic", "viewTarget", "visibility", "vMathematical", "widths", "wordSpacing", "writingMode", "x1", "x2", "x", "xChannelSelector", "xHeight", "xlinkActuate", "xlinkArcrole", "xlinkHref", "xlinkRole", "xlinkShow", "xlinkTitle", "xlinkType", "xmlBase", "xmlLang", "xmlns", "xmlnsXlink", "xmlSpace", "y1", "y2", "y", "yChannelSelector", "z", "zoomAndPan", "ref", "key", "angle"],
      Rr = ["points", "pathLength"],
      gr = {
        svg: ["viewBox", "children"],
        polygon: Rr,
        polyline: Rr
      },
      Xr = ["dangerouslySetInnerHTML", "onCopy", "onCopyCapture", "onCut", "onCutCapture", "onPaste", "onPasteCapture", "onCompositionEnd", "onCompositionEndCapture", "onCompositionStart", "onCompositionStartCapture", "onCompositionUpdate", "onCompositionUpdateCapture", "onFocus", "onFocusCapture", "onBlur", "onBlurCapture", "onChange", "onChangeCapture", "onBeforeInput", "onBeforeInputCapture", "onInput", "onInputCapture", "onReset", "onResetCapture", "onSubmit", "onSubmitCapture", "onInvalid", "onInvalidCapture", "onLoad", "onLoadCapture", "onError", "onErrorCapture", "onKeyDown", "onKeyDownCapture", "onKeyPress", "onKeyPressCapture", "onKeyUp", "onKeyUpCapture", "onAbort", "onAbortCapture", "onCanPlay", "onCanPlayCapture", "onCanPlayThrough", "onCanPlayThroughCapture", "onDurationChange", "onDurationChangeCapture", "onEmptied", "onEmptiedCapture", "onEncrypted", "onEncryptedCapture", "onEnded", "onEndedCapture", "onLoadedData", "onLoadedDataCapture", "onLoadedMetadata", "onLoadedMetadataCapture", "onLoadStart", "onLoadStartCapture", "onPause", "onPauseCapture", "onPlay", "onPlayCapture", "onPlaying", "onPlayingCapture", "onProgress", "onProgressCapture", "onRateChange", "onRateChangeCapture", "onSeeked", "onSeekedCapture", "onSeeking", "onSeekingCapture", "onStalled", "onStalledCapture", "onSuspend", "onSuspendCapture", "onTimeUpdate", "onTimeUpdateCapture", "onVolumeChange", "onVolumeChangeCapture", "onWaiting", "onWaitingCapture", "onAuxClick", "onAuxClickCapture", "onClick", "onClickCapture", "onContextMenu", "onContextMenuCapture", "onDoubleClick", "onDoubleClickCapture", "onDrag", "onDragCapture", "onDragEnd", "onDragEndCapture", "onDragEnter", "onDragEnterCapture", "onDragExit", "onDragExitCapture", "onDragLeave", "onDragLeaveCapture", "onDragOver", "onDragOverCapture", "onDragStart", "onDragStartCapture", "onDrop", "onDropCapture", "onMouseDown", "onMouseDownCapture", "onMouseEnter", "onMouseLeave", "onMouseMove", "onMouseMoveCapture", "onMouseOut", "onMouseOutCapture", "onMouseOver", "onMouseOverCapture", "onMouseUp", "onMouseUpCapture", "onSelect", "onSelectCapture", "onTouchCancel", "onTouchCancelCapture", "onTouchEnd", "onTouchEndCapture", "onTouchMove", "onTouchMoveCapture", "onTouchStart", "onTouchStartCapture", "onPointerDown", "onPointerDownCapture", "onPointerMove", "onPointerMoveCapture", "onPointerUp", "onPointerUpCapture", "onPointerCancel", "onPointerCancelCapture", "onPointerEnter", "onPointerEnterCapture", "onPointerLeave", "onPointerLeaveCapture", "onPointerOver", "onPointerOverCapture", "onPointerOut", "onPointerOutCapture", "onGotPointerCapture", "onGotPointerCaptureCapture", "onLostPointerCapture", "onLostPointerCaptureCapture", "onScroll", "onScrollCapture", "onWheel", "onWheelCapture", "onAnimationStart", "onAnimationStartCapture", "onAnimationEnd", "onAnimationEndCapture", "onAnimationIteration", "onAnimationIterationCapture", "onTransitionEnd", "onTransitionEndCapture"],
      nr = function(rr, Wr) {
        if (!rr || "function" === typeof rr || "boolean" === typeof rr) return null;
        var or = rr;
        if ((0, mr.isValidElement)(rr) && (or = rr.props), !Vr()(or)) return null;
        var xr = {};
        return Object.keys(or).forEach((function(rr) {
          Xr.includes(rr) && (xr[rr] = Wr || function(Wr) {
            return or[rr](or, Wr)
          })
        })), xr
      },
      Sr = function(rr, Wr, or) {
        if (!Vr()(rr) || "object" !== Zr(rr)) return null;
        var mr = null;
        return Object.keys(rr).forEach((function(xr) {
          var Vr = rr[xr];
          Xr.includes(xr) && "function" === typeof Vr && (mr || (mr = {}), mr[xr] = function(rr, Wr, or) {
            return function(mr) {
              return rr(Wr, or, mr), null
            }
          }(Vr, Wr, or))
        })), mr
      }
  },
  7640: (rr, Wr) => {
    var or, mr = Symbol.for("react.element"),
      xr = Symbol.for("react.portal"),
      Vr = Symbol.for("react.fragment"),
      Zr = Symbol.for("react.strict_mode"),
      dr = Symbol.for("react.profiler"),
      Rr = Symbol.for("react.provider"),
      gr = Symbol.for("react.context"),
      Xr = Symbol.for("react.server_context"),
      nr = Symbol.for("react.forward_ref"),
      Sr = Symbol.for("react.suspense"),
      Er = Symbol.for("react.suspense_list"),
      Br = Symbol.for("react.memo"),
      Nr = Symbol.for("react.lazy"),
      Ur = Symbol.for("react.offscreen");

    function zr(rr) {
      if ("object" === typeof rr && null !== rr) {
        var Wr = rr.$$typeof;
        switch (Wr) {
          case mr:
            switch (rr = rr.type) {
              case Vr:
              case dr:
              case Zr:
              case Sr:
              case Er:
                return rr;
              default:
                switch (rr = rr && rr.$$typeof) {
                  case Xr:
                  case gr:
                  case nr:
                  case Nr:
                  case Br:
                  case Rr:
                    return rr;
                  default:
                    return Wr
                }
            }
          case xr:
            return Wr
        }
      }
    }
    or = Symbol.for("react.module.reference"), Wr.isFragment = function(rr) {
      return zr(rr) === Vr
    }
  },
  7634: (rr, Wr, or) => {
    rr.exports = or(7640)
  },
  7261: (rr, Wr, or) => {
    function mr(rr) {
      var Wr, or, xr = "";
      if ("string" == typeof rr || "number" == typeof rr) xr += rr;
      else if ("object" == typeof rr)
        if (Array.isArray(rr)) {
          var Vr = rr.length;
          for (Wr = 0; Wr < Vr; Wr++) rr[Wr] && (or = mr(rr[Wr])) && (xr && (xr += " "), xr += or)
        } else
          for (or in rr) rr[or] && (xr && (xr += " "), xr += or);
      return xr
    }
    or.d(Wr, {
      d: () => xr
    });
    const xr = function() {
      for (var rr, Wr, or = 0, xr = "", Vr = arguments.length; or < Vr; or++)(rr = arguments[or]) && (Wr = mr(rr)) && (xr && (xr += " "), xr += Wr);
      return xr
    }
  },
  8343: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Vr,
      g: () => dr
    });
    var mr = or(8350),
      xr = or(8352);

    function Vr() {
      var rr, Wr, or = (0, xr.c)().unknown(void 0),
        Zr = or.domain,
        dr = or.range,
        Rr = 0,
        gr = 1,
        Xr = !1,
        nr = 0,
        Sr = 0,
        Er = .5;

      function Br() {
        var or = Zr().length,
          mr = gr < Rr,
          xr = mr ? gr : Rr,
          Vr = mr ? Rr : gr;
        rr = (Vr - xr) / Math.max(1, or - nr + 2 * Sr), Xr && (rr = Math.floor(rr)), xr += (Vr - xr - rr * (or - nr)) * Er, Wr = rr * (1 - nr), Xr && (xr = Math.round(xr), Wr = Math.round(Wr));
        var Br = function(rr, Wr, or) {
          rr = +rr, Wr = +Wr, or = (xr = arguments.length) < 2 ? (Wr = rr, rr = 0, 1) : xr < 3 ? 1 : +or;
          for (var mr = -1, xr = 0 | Math.max(0, Math.ceil((Wr - rr) / or)), Vr = new Array(xr); ++mr < xr;) Vr[mr] = rr + mr * or;
          return Vr
        }(or).map((function(Wr) {
          return xr + rr * Wr
        }));
        return dr(mr ? Br.reverse() : Br)
      }
      return delete or.unknown, or.domain = function(rr) {
        return arguments.length ? (Zr(rr), Br()) : Zr()
      }, or.range = function(rr) {
        return arguments.length ? ([Rr, gr] = rr, Rr = +Rr, gr = +gr, Br()) : [Rr, gr]
      }, or.rangeRound = function(rr) {
        return [Rr, gr] = rr, Rr = +Rr, gr = +gr, Xr = !0, Br()
      }, or.bandwidth = function() {
        return Wr
      }, or.step = function() {
        return rr
      }, or.round = function(rr) {
        return arguments.length ? (Xr = !!rr, Br()) : Xr
      }, or.padding = function(rr) {
        return arguments.length ? (nr = Math.min(1, Sr = +rr), Br()) : nr
      }, or.paddingInner = function(rr) {
        return arguments.length ? (nr = Math.min(1, rr), Br()) : nr
      }, or.paddingOuter = function(rr) {
        return arguments.length ? (Sr = +rr, Br()) : Sr
      }, or.align = function(rr) {
        return arguments.length ? (Er = Math.max(0, Math.min(1, rr)), Br()) : Er
      }, or.copy = function() {
        return Vr(Zr(), [Rr, gr]).round(Xr).paddingInner(nr).paddingOuter(Sr).align(Er)
      }, mr.g.apply(Br(), arguments)
    }

    function Zr(rr) {
      var Wr = rr.copy;
      return rr.padding = rr.paddingOuter, delete rr.paddingInner, delete rr.paddingOuter, rr.copy = function() {
        return Zr(Wr())
      }, rr
    }

    function dr() {
      return Zr(Vr.apply(null, arguments).paddingInner(1))
    }
  },
  8350: (rr, Wr, or) => {
    function mr(rr, Wr) {
      switch (arguments.length) {
        case 0:
          break;
        case 1:
          this.range(rr);
          break;
        default:
          this.range(Wr).domain(rr)
      }
      return this
    }

    function xr(rr, Wr) {
      switch (arguments.length) {
        case 0:
          break;
        case 1:
          "function" === typeof rr ? this.interpolator(rr) : this.range(rr);
          break;
        default:
          this.domain(rr), "function" === typeof Wr ? this.interpolator(Wr) : this.range(Wr)
      }
      return this
    }
    or.d(Wr, {
      d: () => xr,
      g: () => mr
    })
  },
  8352: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Xr,
      d: () => gr
    });
    class mr extends Map {
      constructor(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dr;
        if (super(), Object.defineProperties(this, {
            _intern: {
              value: new Map
            },
            _key: {
              value: Wr
            }
          }), null != rr)
          for (const [or, mr] of rr) this.set(or, mr)
      }
      get(rr) {
        return super.get(xr(this, rr))
      }
      has(rr) {
        return super.has(xr(this, rr))
      }
      set(rr, Wr) {
        return super.set(Vr(this, rr), Wr)
      }
      delete(rr) {
        return super.delete(Zr(this, rr))
      }
    }
    Set;

    function xr(rr, Wr) {
      let {
        _intern: or,
        _key: mr
      } = rr;
      const xr = mr(Wr);
      return or.has(xr) ? or.get(xr) : Wr
    }

    function Vr(rr, Wr) {
      let {
        _intern: or,
        _key: mr
      } = rr;
      const xr = mr(Wr);
      return or.has(xr) ? or.get(xr) : (or.set(xr, Wr), Wr)
    }

    function Zr(rr, Wr) {
      let {
        _intern: or,
        _key: mr
      } = rr;
      const xr = mr(Wr);
      return or.has(xr) && (Wr = or.get(xr), or.delete(xr)), Wr
    }

    function dr(rr) {
      return null !== rr && "object" === typeof rr ? rr.valueOf() : rr
    }
    var Rr = or(8350);
    const gr = Symbol("implicit");

    function Xr() {
      var rr = new mr,
        Wr = [],
        or = [],
        xr = gr;

      function Vr(mr) {
        let Vr = rr.get(mr);
        if (void 0 === Vr) {
          if (xr !== gr) return xr;
          rr.set(mr, Vr = Wr.push(mr) - 1)
        }
        return or[Vr % or.length]
      }
      return Vr.domain = function(or) {
        if (!arguments.length) return Wr.slice();
        Wr = [], rr = new mr;
        for (const mr of or) rr.has(mr) || rr.set(mr, Wr.push(mr) - 1);
        return Vr
      }, Vr.range = function(rr) {
        return arguments.length ? (or = Array.from(rr), Vr) : or.slice()
      }, Vr.unknown = function(rr) {
        return arguments.length ? (xr = rr, Vr) : xr
      }, Vr.copy = function() {
        return Xr(Wr, or).unknown(xr)
      }, Rr.g.apply(Vr, arguments), Vr
    }
  },
  8433: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => mr
    });
    Array.prototype.slice;

    function mr(rr) {
      return "object" === typeof rr && "length" in rr ? rr : Array.from(rr)
    }
  },
  8298: (rr, Wr, or) => {
    function mr(rr) {
      return function() {
        return rr
      }
    }
    or.d(Wr, {
      c: () => mr
    })
  },
  8300: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => gr
    });
    const mr = Math.PI,
      xr = 2 * mr,
      Vr = 1e-6,
      Zr = xr - Vr;

    function dr(rr) {
      this._ += rr[0];
      for (let Wr = 1, or = rr.length; Wr < or; ++Wr) this._ += arguments[Wr] + rr[Wr]
    }
    class Rr {
      constructor(rr) {
        this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == rr ? dr : function(rr) {
          let Wr = Math.floor(rr);
          if (!(Wr >= 0)) throw new Error(`invalid digits: ${rr}`);
          if (Wr > 15) return dr;
          const or = 10 ** Wr;
          return function(rr) {
            this._ += rr[0];
            for (let Wr = 1, mr = rr.length; Wr < mr; ++Wr) this._ += Math.round(arguments[Wr] * or) / or + rr[Wr]
          }
        }(rr)
      }
      moveTo(rr, Wr) {
        this._append`M${this._x0=this._x1=+rr},${this._y0=this._y1=+Wr}`
      }
      closePath() {
        null !== this._x1 && (this._x1 = this._x0, this._y1 = this._y0, this._append`Z`)
      }
      lineTo(rr, Wr) {
        this._append`L${this._x1=+rr},${this._y1=+Wr}`
      }
      quadraticCurveTo(rr, Wr, or, mr) {
        this._append`Q${+rr},${+Wr},${this._x1=+or},${this._y1=+mr}`
      }
      bezierCurveTo(rr, Wr, or, mr, xr, Vr) {
        this._append`C${+rr},${+Wr},${+or},${+mr},${this._x1=+xr},${this._y1=+Vr}`
      }
      arcTo(rr, Wr, or, xr, Zr) {
        if (rr = +rr, Wr = +Wr, or = +or, xr = +xr, (Zr = +Zr) < 0) throw new Error(`negative radius: ${Zr}`);
        let dr = this._x1,
          Rr = this._y1,
          gr = or - rr,
          Xr = xr - Wr,
          nr = dr - rr,
          Sr = Rr - Wr,
          Er = nr * nr + Sr * Sr;
        if (null === this._x1) this._append`M${this._x1=rr},${this._y1=Wr}`;
        else if (Er > Vr)
          if (Math.abs(Sr * gr - Xr * nr) > Vr && Zr) {
            let Br = or - dr,
              Nr = xr - Rr,
              Ur = gr * gr + Xr * Xr,
              zr = Br * Br + Nr * Nr,
              Dr = Math.sqrt(Ur),
              pr = Math.sqrt(Er),
              Kr = Zr * Math.tan((mr - Math.acos((Ur + Er - zr) / (2 * Dr * pr))) / 2),
              Lr = Kr / pr,
              lr = Kr / Dr;
            Math.abs(Lr - 1) > Vr && this._append`L${rr+Lr*nr},${Wr+Lr*Sr}`, this._append`A${Zr},${Zr},0,0,${+(Sr*Br>nr*Nr)},${this._x1=rr+lr*gr},${this._y1=Wr+lr*Xr}`
          } else this._append`L${this._x1=rr},${this._y1=Wr}`;
        else;
      }
      arc(rr, Wr, or, dr, Rr, gr) {
        if (rr = +rr, Wr = +Wr, gr = !!gr, (or = +or) < 0) throw new Error(`negative radius: ${or}`);
        let Xr = or * Math.cos(dr),
          nr = or * Math.sin(dr),
          Sr = rr + Xr,
          Er = Wr + nr,
          Br = 1 ^ gr,
          Nr = gr ? dr - Rr : Rr - dr;
        null === this._x1 ? this._append`M${Sr},${Er}` : (Math.abs(this._x1 - Sr) > Vr || Math.abs(this._y1 - Er) > Vr) && this._append`L${Sr},${Er}`, or && (Nr < 0 && (Nr = Nr % xr + xr), Nr > Zr ? this._append`A${or},${or},0,1,${Br},${rr-Xr},${Wr-nr}A${or},${or},0,1,${Br},${this._x1=Sr},${this._y1=Er}` : Nr > Vr && this._append`A${or},${or},0,${+(Nr>=mr)},${Br},${this._x1=rr+or*Math.cos(Rr)},${this._y1=Wr+or*Math.sin(Rr)}`)
      }
      rect(rr, Wr, or, mr) {
        this._append`M${this._x0=this._x1=+rr},${this._y0=this._y1=+Wr}h${or=+or}v${+mr}h${-or}Z`
      }
      toString() {
        return this._
      }
    }

    function gr(rr) {
      let Wr = 3;
      return rr.digits = function(or) {
        if (!arguments.length) return Wr;
        if (null == or) Wr = null;
        else {
          const rr = Math.floor(or);
          if (!(rr >= 0)) throw new RangeError(`invalid digits: ${or}`);
          Wr = rr
        }
        return rr
      }, () => new Rr(Wr)
    }
    Rr.prototype
  },
  8154: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Vr
    });
    var mr = !0,
      xr = "Invariant failed";

    function Vr(rr, Wr) {
      if (!rr) {
        if (mr) throw new Error(xr);
        var or = "function" === typeof Wr ? Wr() : Wr,
          Vr = or ? "".concat(xr, ": ").concat(or) : xr;
        throw new Error(Vr)
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);