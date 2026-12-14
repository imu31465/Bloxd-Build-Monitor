/*! For license information please see li2brt.143.a0628b16.chunk.js.LICENSE.txt */
export const id = 143;
export const ids = [143];
export const modules = {
  8580: function(TT, wT, NT) {
    var dT;
    ! function() {
      var yT, rT = 1e9,
        xT = {
          precision: 20,
          rounding: 4,
          toExpNeg: -7,
          toExpPos: 21,
          LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
        },
        YT = !0,
        GT = "[DecimalError] ",
        oT = GT + "Invalid argument: ",
        VT = GT + "Exponent out of range: ",
        hT = Math.floor,
        mT = Math.pow,
        WT = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
        BT = 1e7,
        FT = 9007199254740991,
        RT = hT(1286742750677284.5),
        ST = {};

      function AT(TT, wT) {
        var NT, dT, yT, rT, xT, GT, oT, VT, hT = TT.constructor,
          mT = hT.precision;
        if (!TT.s || !wT.s) return wT.s || (wT = new hT(TT)), YT ? gT(wT, mT) : wT;
        if (oT = TT.d, VT = wT.d, xT = TT.e, yT = wT.e, oT = oT.slice(), rT = xT - yT) {
          for (rT < 0 ? (dT = oT, rT = -rT, GT = VT.length) : (dT = VT, yT = xT, GT = oT.length), rT > (GT = (xT = Math.ceil(mT / 7)) > GT ? xT + 1 : GT + 1) && (rT = GT, dT.length = 1), dT.reverse(); rT--;) dT.push(0);
          dT.reverse()
        }
        for ((GT = oT.length) - (rT = VT.length) < 0 && (rT = GT, dT = VT, VT = oT, oT = dT), NT = 0; rT;) NT = (oT[--rT] = oT[rT] + VT[rT] + NT) / BT | 0, oT[rT] %= BT;
        for (NT && (oT.unshift(NT), ++yT), GT = oT.length; 0 == oT[--GT];) oT.pop();
        return wT.d = oT, wT.e = yT, YT ? gT(wT, mT) : wT
      }

      function DT(TT, wT, NT) {
        if (TT !== ~~TT || TT < wT || TT > NT) throw Error(oT + TT)
      }

      function MT(TT) {
        var wT, NT, dT, yT = TT.length - 1,
          rT = "",
          xT = TT[0];
        if (yT > 0) {
          for (rT += xT, wT = 1; wT < yT; wT++)(NT = 7 - (dT = TT[wT] + "").length) && (rT += UT(NT)), rT += dT;
          (NT = 7 - (dT = (xT = TT[wT]) + "").length) && (rT += UT(NT))
        } else if (0 === xT) return "0";
        for (; xT % 10 === 0;) xT /= 10;
        return rT + xT
      }
      ST.absoluteValue = ST.abs = function() {
        var TT = new this.constructor(this);
        return TT.s && (TT.s = 1), TT
      }, ST.comparedTo = ST.cmp = function(TT) {
        var wT, NT, dT, yT, rT = this;
        if (TT = new rT.constructor(TT), rT.s !== TT.s) return rT.s || -TT.s;
        if (rT.e !== TT.e) return rT.e > TT.e ^ rT.s < 0 ? 1 : -1;
        for (wT = 0, NT = (dT = rT.d.length) < (yT = TT.d.length) ? dT : yT; wT < NT; ++wT)
          if (rT.d[wT] !== TT.d[wT]) return rT.d[wT] > TT.d[wT] ^ rT.s < 0 ? 1 : -1;
        return dT === yT ? 0 : dT > yT ^ rT.s < 0 ? 1 : -1
      }, ST.decimalPlaces = ST.dp = function() {
        var TT = this,
          wT = TT.d.length - 1,
          NT = 7 * (wT - TT.e);
        if (wT = TT.d[wT])
          for (; wT % 10 == 0; wT /= 10) NT--;
        return NT < 0 ? 0 : NT
      }, ST.dividedBy = ST.div = function(TT) {
        return uT(this, new this.constructor(TT))
      }, ST.dividedToIntegerBy = ST.idiv = function(TT) {
        var wT = this.constructor;
        return gT(uT(this, new wT(TT), 0, 1), wT.precision)
      }, ST.equals = ST.eq = function(TT) {
        return !this.cmp(TT)
      }, ST.exponent = function() {
        return kT(this)
      }, ST.greaterThan = ST.gt = function(TT) {
        return this.cmp(TT) > 0
      }, ST.greaterThanOrEqualTo = ST.gte = function(TT) {
        return this.cmp(TT) >= 0
      }, ST.isInteger = ST.isint = function() {
        return this.e > this.d.length - 2
      }, ST.isNegative = ST.isneg = function() {
        return this.s < 0
      }, ST.isPositive = ST.ispos = function() {
        return this.s > 0
      }, ST.isZero = function() {
        return 0 === this.s
      }, ST.lessThan = ST.lt = function(TT) {
        return this.cmp(TT) < 0
      }, ST.lessThanOrEqualTo = ST.lte = function(TT) {
        return this.cmp(TT) < 1
      }, ST.logarithm = ST.log = function(TT) {
        var wT, NT = this,
          dT = NT.constructor,
          rT = dT.precision,
          xT = rT + 5;
        if (void 0 === TT) TT = new dT(10);
        else if ((TT = new dT(TT)).s < 1 || TT.eq(yT)) throw Error(GT + "NaN");
        if (NT.s < 1) throw Error(GT + (NT.s ? "NaN" : "-Infinity"));
        return NT.eq(yT) ? new dT(0) : (YT = !1, wT = uT(lT(NT, xT), lT(TT, xT), xT), YT = !0, gT(wT, rT))
      }, ST.minus = ST.sub = function(TT) {
        var wT = this;
        return TT = new wT.constructor(TT), wT.s == TT.s ? eT(wT, TT) : AT(wT, (TT.s = -TT.s, TT))
      }, ST.modulo = ST.mod = function(TT) {
        var wT, NT = this,
          dT = NT.constructor,
          yT = dT.precision;
        if (!(TT = new dT(TT)).s) throw Error(GT + "NaN");
        return NT.s ? (YT = !1, wT = uT(NT, TT, 0, 1).times(TT), YT = !0, NT.minus(wT)) : gT(new dT(NT), yT)
      }, ST.naturalExponential = ST.exp = function() {
        return fT(this)
      }, ST.naturalLogarithm = ST.ln = function() {
        return lT(this)
      }, ST.negated = ST.neg = function() {
        var TT = new this.constructor(this);
        return TT.s = -TT.s || 0, TT
      }, ST.plus = ST.add = function(TT) {
        var wT = this;
        return TT = new wT.constructor(TT), wT.s == TT.s ? AT(wT, TT) : eT(wT, (TT.s = -TT.s, TT))
      }, ST.precision = ST.sd = function(TT) {
        var wT, NT, dT, yT = this;
        if (void 0 !== TT && TT !== !!TT && 1 !== TT && 0 !== TT) throw Error(oT + TT);
        if (wT = kT(yT) + 1, NT = 7 * (dT = yT.d.length - 1) + 1, dT = yT.d[dT]) {
          for (; dT % 10 == 0; dT /= 10) NT--;
          for (dT = yT.d[0]; dT >= 10; dT /= 10) NT++
        }
        return TT && wT > NT ? wT : NT
      }, ST.squareRoot = ST.sqrt = function() {
        var TT, wT, NT, dT, yT, rT, xT, oT = this,
          VT = oT.constructor;
        if (oT.s < 1) {
          if (!oT.s) return new VT(0);
          throw Error(GT + "NaN")
        }
        for (TT = kT(oT), YT = !1, 0 == (yT = Math.sqrt(+oT)) || yT == 1 / 0 ? (((wT = MT(oT.d)).length + TT) % 2 == 0 && (wT += "0"), yT = Math.sqrt(wT), TT = hT((TT + 1) / 2) - (TT < 0 || TT % 2), dT = new VT(wT = yT == 1 / 0 ? "1e" + TT : (wT = yT.toExponential()).slice(0, wT.indexOf("e") + 1) + TT)) : dT = new VT(yT.toString()), yT = xT = (NT = VT.precision) + 3;;)
          if (dT = (rT = dT).plus(uT(oT, rT, xT + 2)).times(.5), MT(rT.d).slice(0, xT) === (wT = MT(dT.d)).slice(0, xT)) {
            if (wT = wT.slice(xT - 3, xT + 1), yT == xT && "4999" == wT) {
              if (gT(rT, NT + 1, 0), rT.times(rT).eq(oT)) {
                dT = rT;
                break
              }
            } else if ("9999" != wT) break;
            xT += 4
          } return YT = !0, gT(dT, NT)
      }, ST.times = ST.mul = function(TT) {
        var wT, NT, dT, yT, rT, xT, GT, oT, VT, hT = this,
          mT = hT.constructor,
          WT = hT.d,
          FT = (TT = new mT(TT)).d;
        if (!hT.s || !TT.s) return new mT(0);
        for (TT.s *= hT.s, NT = hT.e + TT.e, (oT = WT.length) < (VT = FT.length) && (rT = WT, WT = FT, FT = rT, xT = oT, oT = VT, VT = xT), rT = [], dT = xT = oT + VT; dT--;) rT.push(0);
        for (dT = VT; --dT >= 0;) {
          for (wT = 0, yT = oT + dT; yT > dT;) GT = rT[yT] + FT[dT] * WT[yT - dT - 1] + wT, rT[yT--] = GT % BT | 0, wT = GT / BT | 0;
          rT[yT] = (rT[yT] + wT) % BT | 0
        }
        for (; !rT[--xT];) rT.pop();
        return wT ? ++NT : rT.shift(), TT.d = rT, TT.e = NT, YT ? gT(TT, mT.precision) : TT
      }, ST.toDecimalPlaces = ST.todp = function(TT, wT) {
        var NT = this,
          dT = NT.constructor;
        return NT = new dT(NT), void 0 === TT ? NT : (DT(TT, 0, rT), void 0 === wT ? wT = dT.rounding : DT(wT, 0, 8), gT(NT, TT + kT(NT) + 1, wT))
      }, ST.toExponential = function(TT, wT) {
        var NT, dT = this,
          yT = dT.constructor;
        return void 0 === TT ? NT = LT(dT, !0) : (DT(TT, 0, rT), void 0 === wT ? wT = yT.rounding : DT(wT, 0, 8), NT = LT(dT = gT(new yT(dT), TT + 1, wT), !0, TT + 1)), NT
      }, ST.toFixed = function(TT, wT) {
        var NT, dT, yT = this,
          xT = yT.constructor;
        return void 0 === TT ? LT(yT) : (DT(TT, 0, rT), void 0 === wT ? wT = xT.rounding : DT(wT, 0, 8), NT = LT((dT = gT(new xT(yT), TT + kT(yT) + 1, wT)).abs(), !1, TT + kT(dT) + 1), yT.isneg() && !yT.isZero() ? "-" + NT : NT)
      }, ST.toInteger = ST.toint = function() {
        var TT = this,
          wT = TT.constructor;
        return gT(new wT(TT), kT(TT) + 1, wT.rounding)
      }, ST.toNumber = function() {
        return +this
      }, ST.toPower = ST.pow = function(TT) {
        var wT, NT, dT, rT, xT, oT, VT = this,
          mT = VT.constructor,
          WT = +(TT = new mT(TT));
        if (!TT.s) return new mT(yT);
        if (!(VT = new mT(VT)).s) {
          if (TT.s < 1) throw Error(GT + "Infinity");
          return VT
        }
        if (VT.eq(yT)) return VT;
        if (dT = mT.precision, TT.eq(yT)) return gT(VT, dT);
        if (oT = (wT = TT.e) >= (NT = TT.d.length - 1), xT = VT.s, oT) {
          if ((NT = WT < 0 ? -WT : WT) <= FT) {
            for (rT = new mT(yT), wT = Math.ceil(dT / 7 + 4), YT = !1; NT % 2 && ET((rT = rT.times(VT)).d, wT), 0 !== (NT = hT(NT / 2));) ET((VT = VT.times(VT)).d, wT);
            return YT = !0, TT.s < 0 ? new mT(yT).div(rT) : gT(rT, dT)
          }
        } else if (xT < 0) throw Error(GT + "NaN");
        return xT = xT < 0 && 1 & TT.d[Math.max(wT, NT)] ? -1 : 1, VT.s = 1, YT = !1, rT = TT.times(lT(VT, dT + 12)), YT = !0, (rT = fT(rT)).s = xT, rT
      }, ST.toPrecision = function(TT, wT) {
        var NT, dT, yT = this,
          xT = yT.constructor;
        return void 0 === TT ? dT = LT(yT, (NT = kT(yT)) <= xT.toExpNeg || NT >= xT.toExpPos) : (DT(TT, 1, rT), void 0 === wT ? wT = xT.rounding : DT(wT, 0, 8), dT = LT(yT = gT(new xT(yT), TT, wT), TT <= (NT = kT(yT)) || NT <= xT.toExpNeg, TT)), dT
      }, ST.toSignificantDigits = ST.tosd = function(TT, wT) {
        var NT = this.constructor;
        return void 0 === TT ? (TT = NT.precision, wT = NT.rounding) : (DT(TT, 1, rT), void 0 === wT ? wT = NT.rounding : DT(wT, 0, 8)), gT(new NT(this), TT, wT)
      }, ST.toString = ST.valueOf = ST.val = ST.toJSON = function() {
        var TT = this,
          wT = kT(TT),
          NT = TT.constructor;
        return LT(TT, wT <= NT.toExpNeg || wT >= NT.toExpPos)
      };
      var uT = function() {
        function TT(TT, wT) {
          var NT, dT = 0,
            yT = TT.length;
          for (TT = TT.slice(); yT--;) NT = TT[yT] * wT + dT, TT[yT] = NT % BT | 0, dT = NT / BT | 0;
          return dT && TT.unshift(dT), TT
        }

        function wT(TT, wT, NT, dT) {
          var yT, rT;
          if (NT != dT) rT = NT > dT ? 1 : -1;
          else
            for (yT = rT = 0; yT < NT; yT++)
              if (TT[yT] != wT[yT]) {
                rT = TT[yT] > wT[yT] ? 1 : -1;
                break
              } return rT
        }

        function NT(TT, wT, NT) {
          for (var dT = 0; NT--;) TT[NT] -= dT, dT = TT[NT] < wT[NT] ? 1 : 0, TT[NT] = dT * BT + TT[NT] - wT[NT];
          for (; !TT[0] && TT.length > 1;) TT.shift()
        }
        return function(dT, yT, rT, xT) {
          var YT, oT, VT, hT, mT, WT, FT, RT, ST, AT, DT, MT, uT, fT, XT, UT, lT, bT, eT = dT.constructor,
            LT = dT.s == yT.s ? 1 : -1,
            ET = dT.d,
            iT = yT.d;
          if (!dT.s) return new eT(dT);
          if (!yT.s) throw Error(GT + "Division by zero");
          for (oT = dT.e - yT.e, lT = iT.length, XT = ET.length, RT = (FT = new eT(LT)).d = [], VT = 0; iT[VT] == (ET[VT] || 0);) ++VT;
          if (iT[VT] > (ET[VT] || 0) && --oT, (MT = null == rT ? rT = eT.precision : xT ? rT + (kT(dT) - kT(yT)) + 1 : rT) < 0) return new eT(0);
          if (MT = MT / 7 + 2 | 0, VT = 0, 1 == lT)
            for (hT = 0, iT = iT[0], MT++;
              (VT < XT || hT) && MT--; VT++) uT = hT * BT + (ET[VT] || 0), RT[VT] = uT / iT | 0, hT = uT % iT | 0;
          else {
            for ((hT = BT / (iT[0] + 1) | 0) > 1 && (iT = TT(iT, hT), ET = TT(ET, hT), lT = iT.length, XT = ET.length), fT = lT, AT = (ST = ET.slice(0, lT)).length; AT < lT;) ST[AT++] = 0;
            (bT = iT.slice()).unshift(0), UT = iT[0], iT[1] >= BT / 2 && ++UT;
            do {
              hT = 0, (YT = wT(iT, ST, lT, AT)) < 0 ? (DT = ST[0], lT != AT && (DT = DT * BT + (ST[1] || 0)), (hT = DT / UT | 0) > 1 ? (hT >= BT && (hT = BT - 1), 1 == (YT = wT(mT = TT(iT, hT), ST, WT = mT.length, AT = ST.length)) && (hT--, NT(mT, lT < WT ? bT : iT, WT))) : (0 == hT && (YT = hT = 1), mT = iT.slice()), (WT = mT.length) < AT && mT.unshift(0), NT(ST, mT, AT), -1 == YT && (YT = wT(iT, ST, lT, AT = ST.length)) < 1 && (hT++, NT(ST, lT < AT ? bT : iT, AT)), AT = ST.length) : 0 === YT && (hT++, ST = [0]), RT[VT++] = hT, YT && ST[0] ? ST[AT++] = ET[fT] || 0 : (ST = [ET[fT]], AT = 1)
            } while ((fT++ < XT || void 0 !== ST[0]) && MT--)
          }
          return RT[0] || RT.shift(), FT.e = oT, gT(FT, xT ? rT + kT(FT) + 1 : rT)
        }
      }();

      function fT(TT, wT) {
        var NT, dT, rT, xT, GT, oT = 0,
          hT = 0,
          WT = TT.constructor,
          BT = WT.precision;
        if (kT(TT) > 16) throw Error(VT + kT(TT));
        if (!TT.s) return new WT(yT);
        for (null == wT ? (YT = !1, GT = BT) : GT = wT, xT = new WT(.03125); TT.abs().gte(.1);) TT = TT.times(xT), hT += 5;
        for (GT += Math.log(mT(2, hT)) / Math.LN10 * 2 + 5 | 0, NT = dT = rT = new WT(yT), WT.precision = GT;;) {
          if (dT = gT(dT.times(TT), GT), NT = NT.times(++oT), MT((xT = rT.plus(uT(dT, NT, GT))).d).slice(0, GT) === MT(rT.d).slice(0, GT)) {
            for (; hT--;) rT = gT(rT.times(rT), GT);
            return WT.precision = BT, null == wT ? (YT = !0, gT(rT, BT)) : rT
          }
          rT = xT
        }
      }

      function kT(TT) {
        for (var wT = 7 * TT.e, NT = TT.d[0]; NT >= 10; NT /= 10) wT++;
        return wT
      }

      function XT(TT, wT, NT) {
        if (wT > TT.LN10.sd()) throw YT = !0, NT && (TT.precision = NT), Error(GT + "LN10 precision limit exceeded");
        return gT(new TT(TT.LN10), wT)
      }

      function UT(TT) {
        for (var wT = ""; TT--;) wT += "0";
        return wT
      }

      function lT(TT, wT) {
        var NT, dT, rT, xT, oT, VT, hT, mT, WT, BT = 1,
          FT = TT,
          RT = FT.d,
          ST = FT.constructor,
          AT = ST.precision;
        if (FT.s < 1) throw Error(GT + (FT.s ? "NaN" : "-Infinity"));
        if (FT.eq(yT)) return new ST(0);
        if (null == wT ? (YT = !1, mT = AT) : mT = wT, FT.eq(10)) return null == wT && (YT = !0), XT(ST, mT);
        if (mT += 10, ST.precision = mT, dT = (NT = MT(RT)).charAt(0), xT = kT(FT), !(Math.abs(xT) < 15e14)) return hT = XT(ST, mT + 2, AT).times(xT + ""), FT = lT(new ST(dT + "." + NT.slice(1)), mT - 10).plus(hT), ST.precision = AT, null == wT ? (YT = !0, gT(FT, AT)) : FT;
        for (; dT < 7 && 1 != dT || 1 == dT && NT.charAt(1) > 3;) dT = (NT = MT((FT = FT.times(TT)).d)).charAt(0), BT++;
        for (xT = kT(FT), dT > 1 ? (FT = new ST("0." + NT), xT++) : FT = new ST(dT + "." + NT.slice(1)), VT = oT = FT = uT(FT.minus(yT), FT.plus(yT), mT), WT = gT(FT.times(FT), mT), rT = 3;;) {
          if (oT = gT(oT.times(WT), mT), MT((hT = VT.plus(uT(oT, new ST(rT), mT))).d).slice(0, mT) === MT(VT.d).slice(0, mT)) return VT = VT.times(2), 0 !== xT && (VT = VT.plus(XT(ST, mT + 2, AT).times(xT + ""))), VT = uT(VT, new ST(BT), mT), ST.precision = AT, null == wT ? (YT = !0, gT(VT, AT)) : VT;
          VT = hT, rT += 2
        }
      }

      function bT(TT, wT) {
        var NT, dT, yT;
        for ((NT = wT.indexOf(".")) > -1 && (wT = wT.replace(".", "")), (dT = wT.search(/e/i)) > 0 ? (NT < 0 && (NT = dT), NT += +wT.slice(dT + 1), wT = wT.substring(0, dT)) : NT < 0 && (NT = wT.length), dT = 0; 48 === wT.charCodeAt(dT);) ++dT;
        for (yT = wT.length; 48 === wT.charCodeAt(yT - 1);) --yT;
        if (wT = wT.slice(dT, yT)) {
          if (yT -= dT, NT = NT - dT - 1, TT.e = hT(NT / 7), TT.d = [], dT = (NT + 1) % 7, NT < 0 && (dT += 7), dT < yT) {
            for (dT && TT.d.push(+wT.slice(0, dT)), yT -= 7; dT < yT;) TT.d.push(+wT.slice(dT, dT += 7));
            dT = 7 - (wT = wT.slice(dT)).length
          } else dT -= yT;
          for (; dT--;) wT += "0";
          if (TT.d.push(+wT), YT && (TT.e > RT || TT.e < -RT)) throw Error(VT + NT)
        } else TT.s = 0, TT.e = 0, TT.d = [0];
        return TT
      }

      function gT(TT, wT, NT) {
        var dT, yT, rT, xT, GT, oT, WT, FT, ST = TT.d;
        for (xT = 1, rT = ST[0]; rT >= 10; rT /= 10) xT++;
        if ((dT = wT - xT) < 0) dT += 7, yT = wT, WT = ST[FT = 0];
        else {
          if ((FT = Math.ceil((dT + 1) / 7)) >= (rT = ST.length)) return TT;
          for (WT = rT = ST[FT], xT = 1; rT >= 10; rT /= 10) xT++;
          yT = (dT %= 7) - 7 + xT
        }
        if (void 0 !== NT && (GT = WT / (rT = mT(10, xT - yT - 1)) % 10 | 0, oT = wT < 0 || void 0 !== ST[FT + 1] || WT % rT, oT = NT < 4 ? (GT || oT) && (0 == NT || NT == (TT.s < 0 ? 3 : 2)) : GT > 5 || 5 == GT && (4 == NT || oT || 6 == NT && (dT > 0 ? yT > 0 ? WT / mT(10, xT - yT) : 0 : ST[FT - 1]) % 10 & 1 || NT == (TT.s < 0 ? 8 : 7))), wT < 1 || !ST[0]) return oT ? (rT = kT(TT), ST.length = 1, wT = wT - rT - 1, ST[0] = mT(10, (7 - wT % 7) % 7), TT.e = hT(-wT / 7) || 0) : (ST.length = 1, ST[0] = TT.e = TT.s = 0), TT;
        if (0 == dT ? (ST.length = FT, rT = 1, FT--) : (ST.length = FT + 1, rT = mT(10, 7 - dT), ST[FT] = yT > 0 ? (WT / mT(10, xT - yT) % mT(10, yT) | 0) * rT : 0), oT)
          for (;;) {
            if (0 == FT) {
              (ST[0] += rT) == BT && (ST[0] = 1, ++TT.e);
              break
            }
            if (ST[FT] += rT, ST[FT] != BT) break;
            ST[FT--] = 0, rT = 1
          }
        for (dT = ST.length; 0 === ST[--dT];) ST.pop();
        if (YT && (TT.e > RT || TT.e < -RT)) throw Error(VT + kT(TT));
        return TT
      }

      function eT(TT, wT) {
        var NT, dT, yT, rT, xT, GT, oT, VT, hT, mT, WT = TT.constructor,
          FT = WT.precision;
        if (!TT.s || !wT.s) return wT.s ? wT.s = -wT.s : wT = new WT(TT), YT ? gT(wT, FT) : wT;
        if (oT = TT.d, mT = wT.d, dT = wT.e, VT = TT.e, oT = oT.slice(), xT = VT - dT) {
          for ((hT = xT < 0) ? (NT = oT, xT = -xT, GT = mT.length) : (NT = mT, dT = VT, GT = oT.length), xT > (yT = Math.max(Math.ceil(FT / 7), GT) + 2) && (xT = yT, NT.length = 1), NT.reverse(), yT = xT; yT--;) NT.push(0);
          NT.reverse()
        } else {
          for ((hT = (yT = oT.length) < (GT = mT.length)) && (GT = yT), yT = 0; yT < GT; yT++)
            if (oT[yT] != mT[yT]) {
              hT = oT[yT] < mT[yT];
              break
            } xT = 0
        }
        for (hT && (NT = oT, oT = mT, mT = NT, wT.s = -wT.s), GT = oT.length, yT = mT.length - GT; yT > 0; --yT) oT[GT++] = 0;
        for (yT = mT.length; yT > xT;) {
          if (oT[--yT] < mT[yT]) {
            for (rT = yT; rT && 0 === oT[--rT];) oT[rT] = BT - 1;
            --oT[rT], oT[yT] += BT
          }
          oT[yT] -= mT[yT]
        }
        for (; 0 === oT[--GT];) oT.pop();
        for (; 0 === oT[0]; oT.shift()) --dT;
        return oT[0] ? (wT.d = oT, wT.e = dT, YT ? gT(wT, FT) : wT) : new WT(0)
      }

      function LT(TT, wT, NT) {
        var dT, yT = kT(TT),
          rT = MT(TT.d),
          xT = rT.length;
        return wT ? (NT && (dT = NT - xT) > 0 ? rT = rT.charAt(0) + "." + rT.slice(1) + UT(dT) : xT > 1 && (rT = rT.charAt(0) + "." + rT.slice(1)), rT = rT + (yT < 0 ? "e" : "e+") + yT) : yT < 0 ? (rT = "0." + UT(-yT - 1) + rT, NT && (dT = NT - xT) > 0 && (rT += UT(dT))) : yT >= xT ? (rT += UT(yT + 1 - xT), NT && (dT = NT - yT - 1) > 0 && (rT = rT + "." + UT(dT))) : ((dT = yT + 1) < xT && (rT = rT.slice(0, dT) + "." + rT.slice(dT)), NT && (dT = NT - xT) > 0 && (yT + 1 === xT && (rT += "."), rT += UT(dT))), TT.s < 0 ? "-" + rT : rT
      }

      function ET(TT, wT) {
        if (TT.length > wT) return TT.length = wT, !0
      }

      function iT(TT) {
        if (!TT || "object" !== typeof TT) throw Error(GT + "Object expected");
        var wT, NT, dT, yT = ["precision", 1, rT, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
        for (wT = 0; wT < yT.length; wT += 3)
          if (void 0 !== (dT = TT[NT = yT[wT]])) {
            if (!(hT(dT) === dT && dT >= yT[wT + 1] && dT <= yT[wT + 2])) throw Error(oT + NT + ": " + dT);
            this[NT] = dT
          } if (void 0 !== (dT = TT[NT = "LN10"])) {
          if (dT != Math.LN10) throw Error(oT + NT + ": " + dT);
          this[NT] = new this(dT)
        }
        return this
      }
      xT = function TT(wT) {
        var NT, dT, yT;

        function rT(TT) {
          var wT = this;
          if (!(wT instanceof rT)) return new rT(TT);
          if (wT.constructor = rT, TT instanceof rT) return wT.s = TT.s, wT.e = TT.e, void(wT.d = (TT = TT.d) ? TT.slice() : TT);
          if ("number" === typeof TT) {
            if (0 * TT !== 0) throw Error(oT + TT);
            if (TT > 0) wT.s = 1;
            else {
              if (!(TT < 0)) return wT.s = 0, wT.e = 0, void(wT.d = [0]);
              TT = -TT, wT.s = -1
            }
            return TT === ~~TT && TT < 1e7 ? (wT.e = 0, void(wT.d = [TT])) : bT(wT, TT.toString())
          }
          if ("string" !== typeof TT) throw Error(oT + TT);
          if (45 === TT.charCodeAt(0) ? (TT = TT.slice(1), wT.s = -1) : wT.s = 1, !WT.test(TT)) throw Error(oT + TT);
          bT(wT, TT)
        }
        if (rT.prototype = ST, rT.ROUND_UP = 0, rT.ROUND_DOWN = 1, rT.ROUND_CEIL = 2, rT.ROUND_FLOOR = 3, rT.ROUND_HALF_UP = 4, rT.ROUND_HALF_DOWN = 5, rT.ROUND_HALF_EVEN = 6, rT.ROUND_HALF_CEIL = 7, rT.ROUND_HALF_FLOOR = 8, rT.clone = TT, rT.config = rT.set = iT, void 0 === wT && (wT = {}), wT)
          for (yT = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], NT = 0; NT < yT.length;) wT.hasOwnProperty(dT = yT[NT++]) || (wT[dT] = this[dT]);
        return rT.config(wT), rT
      }(xT), xT.default = xT.Decimal = xT, yT = new xT(1), void 0 === (dT = function() {
        return xT
      }.call(wT, NT, wT, TT)) || (TT.exports = dT)
    }()
  },
  8172: (TT, wT, NT) => {
    var dT = NT(7684)(NT(7532), "DataView");
    TT.exports = dT
  },
  7675: (TT, wT, NT) => {
    var dT = NT(7679),
      yT = NT(7720),
      rT = NT(7723),
      xT = NT(7725),
      YT = NT(7729);

    function GT(TT) {
      var wT = -1,
        NT = null == TT ? 0 : TT.length;
      for (this.clear(); ++wT < NT;) {
        var dT = TT[wT];
        this.set(dT[0], dT[1])
      }
    }
    GT.prototype.clear = dT, GT.prototype.delete = yT, GT.prototype.get = rT, GT.prototype.has = xT, GT.prototype.set = YT, TT.exports = GT
  },
  7736: (TT, wT, NT) => {
    var dT = NT(7738),
      yT = NT(7746),
      rT = NT(7765),
      xT = NT(7772),
      YT = NT(7781);

    function GT(TT) {
      var wT = -1,
        NT = null == TT ? 0 : TT.length;
      for (this.clear(); ++wT < NT;) {
        var dT = TT[wT];
        this.set(dT[0], dT[1])
      }
    }
    GT.prototype.clear = dT, GT.prototype.delete = yT, GT.prototype.get = rT, GT.prototype.has = xT, GT.prototype.set = YT, TT.exports = GT
  },
  7785: (TT, wT, NT) => {
    var dT = NT(7684)(NT(7532), "Map");
    TT.exports = dT
  },
  7659: (TT, wT, NT) => {
    var dT = NT(7668),
      yT = NT(7787),
      rT = NT(7802),
      xT = NT(7804),
      YT = NT(7811);

    function GT(TT) {
      var wT = -1,
        NT = null == TT ? 0 : TT.length;
      for (this.clear(); ++wT < NT;) {
        var dT = TT[wT];
        this.set(dT[0], dT[1])
      }
    }
    GT.prototype.clear = dT, GT.prototype.delete = yT, GT.prototype.get = rT, GT.prototype.has = xT, GT.prototype.set = YT, TT.exports = GT
  },
  8174: (TT, wT, NT) => {
    var dT = NT(7684)(NT(7532), "Promise");
    TT.exports = dT
  },
  8177: (TT, wT, NT) => {
    var dT = NT(7684)(NT(7532), "Set");
    TT.exports = dT
  },
  8023: (TT, wT, NT) => {
    var dT = NT(7659),
      yT = NT(8032),
      rT = NT(8041);

    function xT(TT) {
      var wT = -1,
        NT = null == TT ? 0 : TT.length;
      for (this.__data__ = new dT; ++wT < NT;) this.add(TT[wT])
    }
    xT.prototype.add = xT.prototype.push = yT, xT.prototype.has = rT, TT.exports = xT
  },
  7977: (TT, wT, NT) => {
    var dT = NT(7736),
      yT = NT(7980),
      rT = NT(7983),
      xT = NT(7991),
      YT = NT(7995),
      GT = NT(8001);

    function oT(TT) {
      var wT = this.__data__ = new dT(TT);
      this.size = wT.size
    }
    oT.prototype.clear = yT, oT.prototype.delete = rT, oT.prototype.get = xT, oT.prototype.has = YT, oT.prototype.set = GT, TT.exports = oT
  },
  7575: (TT, wT, NT) => {
    var dT = NT(7532).Symbol;
    TT.exports = dT
  },
  8063: (TT, wT, NT) => {
    var dT = NT(7532).Uint8Array;
    TT.exports = dT
  },
  8180: (TT, wT, NT) => {
    var dT = NT(7684)(NT(7532), "WeakMap");
    TT.exports = dT
  },
  8305: TT => {
    TT.exports = function(TT, wT, NT) {
      switch (NT.length) {
        case 0:
          return TT.call(wT);
        case 1:
          return TT.call(wT, NT[0]);
        case 2:
          return TT.call(wT, NT[0], NT[1]);
        case 3:
          return TT.call(wT, NT[0], NT[1], NT[2])
      }
      return TT.apply(wT, NT)
    }
  },
  8640: TT => {
    TT.exports = function(TT, wT) {
      for (var NT = -1, dT = null == TT ? 0 : TT.length; ++NT < dT;)
        if (!wT(TT[NT], NT, TT)) return !1;
      return !0
    }
  },
  8092: TT => {
    TT.exports = function(TT, wT) {
      for (var NT = -1, dT = null == TT ? 0 : TT.length, yT = 0, rT = []; ++NT < dT;) {
        var xT = TT[NT];
        wT(xT, NT, TT) && (rT[yT++] = xT)
      }
      return rT
    }
  },
  8390: (TT, wT, NT) => {
    var dT = NT(8397);
    TT.exports = function(TT, wT) {
      return !!(null == TT ? 0 : TT.length) && dT(TT, wT, 0) > -1
    }
  },
  8423: TT => {
    TT.exports = function(TT, wT, NT) {
      for (var dT = -1, yT = null == TT ? 0 : TT.length; ++dT < yT;)
        if (NT(wT, TT[dT])) return !0;
      return !1
    }
  },
  8109: (TT, wT, NT) => {
    var dT = NT(8111),
      yT = NT(7951),
      rT = NT(7613),
      xT = NT(8113),
      YT = NT(7917),
      GT = NT(8122),
      oT = Object.prototype.hasOwnProperty;
    TT.exports = function(TT, wT) {
      var NT = rT(TT),
        VT = !NT && yT(TT),
        hT = !NT && !VT && xT(TT),
        mT = !NT && !VT && !hT && GT(TT),
        WT = NT || VT || hT || mT,
        BT = WT ? dT(TT.length, String) : [],
        FT = BT.length;
      for (var RT in TT) !wT && !oT.call(TT, RT) || WT && ("length" == RT || hT && ("offset" == RT || "parent" == RT) || mT && ("buffer" == RT || "byteLength" == RT || "byteOffset" == RT) || YT(RT, FT)) || BT.push(RT);
      return BT
    }
  },
  7826: TT => {
    TT.exports = function(TT, wT) {
      for (var NT = -1, dT = null == TT ? 0 : TT.length, yT = Array(dT); ++NT < dT;) yT[NT] = wT(TT[NT], NT, TT);
      return yT
    }
  },
  7937: TT => {
    TT.exports = function(TT, wT) {
      for (var NT = -1, dT = wT.length, yT = TT.length; ++NT < dT;) TT[yT + NT] = wT[NT];
      return TT
    }
  },
  8045: TT => {
    TT.exports = function(TT, wT) {
      for (var NT = -1, dT = null == TT ? 0 : TT.length; ++NT < dT;)
        if (wT(TT[NT], NT, TT)) return !0;
      return !1
    }
  },
  8485: TT => {
    TT.exports = function(TT) {
      return TT.split("")
    }
  },
  7755: (TT, wT, NT) => {
    var dT = NT(7757);
    TT.exports = function(TT, wT) {
      for (var NT = TT.length; NT--;)
        if (dT(TT[NT][0], wT)) return NT;
      return -1
    }
  },
  8630: (TT, wT, NT) => {
    var dT = NT(8334);
    TT.exports = function(TT, wT, NT) {
      "__proto__" == wT && dT ? dT(TT, wT, {
        configurable: !0,
        enumerable: !0,
        value: NT,
        writable: !0
      }) : TT[wT] = NT
    }
  },
  8251: (TT, wT, NT) => {
    var dT = NT(8255),
      yT = NT(8275)(dT);
    TT.exports = yT
  },
  8642: (TT, wT, NT) => {
    var dT = NT(8251);
    TT.exports = function(TT, wT) {
      var NT = !0;
      return dT(TT, (function(TT, dT, yT) {
        return NT = !!wT(TT, dT, yT)
      })), NT
    }
  },
  8556: (TT, wT, NT) => {
    var dT = NT(7560);
    TT.exports = function(TT, wT, NT) {
      for (var yT = -1, rT = TT.length; ++yT < rT;) {
        var xT = TT[yT],
          YT = wT(xT);
        if (null != YT && (void 0 === GT ? YT === YT && !dT(YT) : NT(YT, GT))) var GT = YT,
          oT = xT
      }
      return oT
    }
  },
  8406: TT => {
    TT.exports = function(TT, wT, NT, dT) {
      for (var yT = TT.length, rT = NT + (dT ? 1 : -1); dT ? rT-- : ++rT < yT;)
        if (wT(TT[rT], rT, TT)) return rT;
      return -1
    }
  },
  7932: (TT, wT, NT) => {
    var dT = NT(7937),
      yT = NT(7946);
    TT.exports = function TT(wT, NT, rT, xT, YT) {
      var GT = -1,
        oT = wT.length;
      for (rT || (rT = yT), YT || (YT = []); ++GT < oT;) {
        var VT = wT[GT];
        NT > 0 && rT(VT) ? NT > 1 ? TT(VT, NT - 1, rT, xT, YT) : dT(YT, VT) : xT || (YT[YT.length] = VT)
      }
      return YT
    }
  },
  8264: (TT, wT, NT) => {
    var dT = NT(8272)();
    TT.exports = dT
  },
  8255: (TT, wT, NT) => {
    var dT = NT(8264),
      yT = NT(8103);
    TT.exports = function(TT, wT) {
      return TT && dT(TT, wT, yT)
    }
  },
  7631: (TT, wT, NT) => {
    var dT = NT(7640),
      yT = NT(7830);
    TT.exports = function(TT, wT) {
      for (var NT = 0, rT = (wT = dT(wT, TT)).length; null != TT && NT < rT;) TT = TT[yT(wT[NT++])];
      return NT && NT == rT ? TT : void 0
    }
  },
  8088: (TT, wT, NT) => {
    var dT = NT(7937),
      yT = NT(7613);
    TT.exports = function(TT, wT, NT) {
      var rT = wT(TT);
      return yT(TT) ? rT : dT(rT, NT(TT))
    }
  },
  7568: (TT, wT, NT) => {
    var dT = NT(7575),
      yT = NT(7582),
      rT = NT(7590),
      xT = dT ? dT.toStringTag : void 0;
    TT.exports = function(TT) {
      return null == TT ? void 0 === TT ? "[object Undefined]" : "[object Null]" : xT && xT in Object(TT) ? yT(TT) : rT(TT)
    }
  },
  8558: TT => {
    TT.exports = function(TT, wT) {
      return TT > wT
    }
  },
  8220: TT => {
    TT.exports = function(TT, wT) {
      return null != TT && wT in Object(TT)
    }
  },
  8397: (TT, wT, NT) => {
    var dT = NT(8406),
      yT = NT(8409),
      rT = NT(8414);
    TT.exports = function(TT, wT, NT) {
      return wT === wT ? rT(TT, wT, NT) : dT(TT, yT, NT)
    }
  },
  7956: (TT, wT, NT) => {
    var dT = NT(7568),
      yT = NT(7597);
    TT.exports = function(TT) {
      return yT(TT) && "[object Arguments]" == dT(TT)
    }
  },
  8008: (TT, wT, NT) => {
    var dT = NT(8012),
      yT = NT(7597);
    TT.exports = function TT(wT, NT, rT, xT, YT) {
      return wT === NT || (null == wT || null == NT || !yT(wT) && !yT(NT) ? wT !== wT && NT !== NT : dT(wT, NT, rT, xT, TT, YT))
    }
  },
  8012: (TT, wT, NT) => {
    var dT = NT(7977),
      yT = NT(8020),
      rT = NT(8054),
      xT = NT(8079),
      YT = NT(8166),
      GT = NT(7613),
      oT = NT(8113),
      VT = NT(8122),
      hT = "[object Arguments]",
      mT = "[object Array]",
      WT = "[object Object]",
      BT = Object.prototype.hasOwnProperty;
    TT.exports = function(TT, wT, NT, FT, RT, ST) {
      var AT = GT(TT),
        DT = GT(wT),
        MT = AT ? mT : YT(TT),
        uT = DT ? mT : YT(wT),
        fT = (MT = MT == hT ? WT : MT) == WT,
        kT = (uT = uT == hT ? WT : uT) == WT,
        XT = MT == uT;
      if (XT && oT(TT)) {
        if (!oT(wT)) return !1;
        AT = !0, fT = !1
      }
      if (XT && !fT) return ST || (ST = new dT), AT || VT(TT) ? yT(TT, wT, NT, FT, RT, ST) : rT(TT, wT, MT, NT, FT, RT, ST);
      if (!(1 & NT)) {
        var UT = fT && BT.call(TT, "__wrapped__"),
          lT = kT && BT.call(wT, "__wrapped__");
        if (UT || lT) {
          var bT = UT ? TT.value() : TT,
            gT = lT ? wT.value() : wT;
          return ST || (ST = new dT), RT(bT, gT, NT, FT, ST)
        }
      }
      return !!XT && (ST || (ST = new dT), xT(TT, wT, NT, FT, RT, ST))
    }
  },
  7974: (TT, wT, NT) => {
    var dT = NT(7977),
      yT = NT(8008);
    TT.exports = function(TT, wT, NT, rT) {
      var xT = NT.length,
        YT = xT,
        GT = !rT;
      if (null == TT) return !YT;
      for (TT = Object(TT); xT--;) {
        var oT = NT[xT];
        if (GT && oT[2] ? oT[1] !== TT[oT[0]] : !(oT[0] in TT)) return !1
      }
      for (; ++xT < YT;) {
        var VT = (oT = NT[xT])[0],
          hT = TT[VT],
          mT = oT[1];
        if (GT && oT[2]) {
          if (void 0 === hT && !(VT in TT)) return !1
        } else {
          var WT = new dT;
          if (rT) var BT = rT(hT, mT, VT, TT, wT, WT);
          if (!(void 0 === BT ? yT(mT, hT, 3, rT, WT) : BT)) return !1
        }
      }
      return !0
    }
  },
  8409: TT => {
    TT.exports = function(TT) {
      return TT !== TT
    }
  },
  7692: (TT, wT, NT) => {
    var dT = NT(7698),
      yT = NT(7702),
      rT = NT(7522),
      xT = NT(7711),
      YT = /^\[object .+?Constructor\]$/,
      GT = Function.prototype,
      oT = Object.prototype,
      VT = GT.toString,
      hT = oT.hasOwnProperty,
      mT = RegExp("^" + VT.call(hT).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
    TT.exports = function(TT) {
      return !(!rT(TT) || yT(TT)) && (dT(TT) ? mT : YT).test(xT(TT))
    }
  },
  8124: (TT, wT, NT) => {
    var dT = NT(7568),
      yT = NT(7914),
      rT = NT(7597),
      xT = {};
    xT["[object Float32Array]"] = xT["[object Float64Array]"] = xT["[object Int8Array]"] = xT["[object Int16Array]"] = xT["[object Int32Array]"] = xT["[object Uint8Array]"] = xT["[object Uint8ClampedArray]"] = xT["[object Uint16Array]"] = xT["[object Uint32Array]"] = !0, xT["[object Arguments]"] = xT["[object Array]"] = xT["[object ArrayBuffer]"] = xT["[object Boolean]"] = xT["[object DataView]"] = xT["[object Date]"] = xT["[object Error]"] = xT["[object Function]"] = xT["[object Map]"] = xT["[object Number]"] = xT["[object Object]"] = xT["[object RegExp]"] = xT["[object Set]"] = xT["[object String]"] = xT["[object WeakMap]"] = !1, TT.exports = function(TT) {
      return rT(TT) && yT(TT.length) && !!xT[dT(TT)]
    }
  },
  7964: (TT, wT, NT) => {
    var dT = NT(7969),
      yT = NT(8209),
      rT = NT(8225),
      xT = NT(7613),
      YT = NT(8230);
    TT.exports = function(TT) {
      return "function" == typeof TT ? TT : null == TT ? rT : "object" == typeof TT ? xT(TT) ? yT(TT[0], TT[1]) : dT(TT) : YT(TT)
    }
  },
  8146: (TT, wT, NT) => {
    var dT = NT(8149),
      yT = NT(8151),
      rT = Object.prototype.hasOwnProperty;
    TT.exports = function(TT) {
      if (!dT(TT)) return yT(TT);
      var wT = [];
      for (var NT in Object(TT)) rT.call(TT, NT) && "constructor" != NT && wT.push(NT);
      return wT
    }
  },
  8564: TT => {
    TT.exports = function(TT, wT) {
      return TT < wT
    }
  },
  8244: (TT, wT, NT) => {
    var dT = NT(8251),
      yT = NT(7909);
    TT.exports = function(TT, wT) {
      var NT = -1,
        rT = yT(TT) ? Array(TT.length) : [];
      return dT(TT, (function(TT, dT, yT) {
        rT[++NT] = wT(TT, dT, yT)
      })), rT
    }
  },
  7969: (TT, wT, NT) => {
    var dT = NT(7974),
      yT = NT(8188),
      rT = NT(8205);
    TT.exports = function(TT) {
      var wT = yT(TT);
      return 1 == wT.length && wT[0][2] ? rT(wT[0][0], wT[0][1]) : function(NT) {
        return NT === TT || dT(NT, TT, wT)
      }
    }
  },
  8209: (TT, wT, NT) => {
    var dT = NT(8008),
      yT = NT(7627),
      rT = NT(8212),
      xT = NT(7646),
      YT = NT(8197),
      GT = NT(8205),
      oT = NT(7830);
    TT.exports = function(TT, wT) {
      return xT(TT) && YT(wT) ? GT(oT(TT), wT) : function(NT) {
        var xT = yT(NT, TT);
        return void 0 === xT && xT === wT ? rT(NT, TT) : dT(wT, xT, 3)
      }
    }
  },
  7959: (TT, wT, NT) => {
    var dT = NT(7826),
      yT = NT(7631),
      rT = NT(7964),
      xT = NT(8244),
      YT = NT(8277),
      GT = NT(8129),
      oT = NT(8279),
      VT = NT(8225),
      hT = NT(7613);
    TT.exports = function(TT, wT, NT) {
      wT = wT.length ? dT(wT, (function(TT) {
        return hT(TT) ? function(wT) {
          return yT(wT, 1 === TT.length ? TT[0] : TT)
        } : TT
      })) : [VT];
      var mT = -1;
      wT = dT(wT, GT(rT));
      var WT = xT(TT, (function(TT, NT, yT) {
        return {
          criteria: dT(wT, (function(wT) {
            return wT(TT)
          })),
          index: ++mT,
          value: TT
        }
      }));
      return YT(WT, (function(TT, wT) {
        return oT(TT, wT, NT)
      }))
    }
  },
  8234: TT => {
    TT.exports = function(TT) {
      return function(wT) {
        return null == wT ? void 0 : wT[TT]
      }
    }
  },
  8240: (TT, wT, NT) => {
    var dT = NT(7631);
    TT.exports = function(TT) {
      return function(wT) {
        return dT(wT, TT)
      }
    }
  },
  7898: TT => {
    var wT = Math.ceil,
      NT = Math.max;
    TT.exports = function(TT, dT, yT, rT) {
      for (var xT = -1, YT = NT(wT((dT - TT) / (yT || 1)), 0), GT = Array(YT); YT--;) GT[rT ? YT : ++xT] = TT, TT += yT;
      return GT
    }
  },
  8291: (TT, wT, NT) => {
    var dT = NT(8225),
      yT = NT(8297),
      rT = NT(8312);
    TT.exports = function(TT, wT) {
      return rT(yT(TT, wT, dT), TT + "")
    }
  },
  8318: (TT, wT, NT) => {
    var dT = NT(8325),
      yT = NT(8334),
      rT = NT(8225),
      xT = yT ? function(TT, wT) {
        return yT(TT, "toString", {
          configurable: !0,
          enumerable: !1,
          value: dT(wT),
          writable: !0
        })
      } : rT;
    TT.exports = xT
  },
  8469: TT => {
    TT.exports = function(TT, wT, NT) {
      var dT = -1,
        yT = TT.length;
      wT < 0 && (wT = -wT > yT ? 0 : yT + wT), (NT = NT > yT ? yT : NT) < 0 && (NT += yT), yT = wT > NT ? 0 : NT - wT >>> 0, wT >>>= 0;
      for (var rT = Array(yT); ++dT < yT;) rT[dT] = TT[dT + wT];
      return rT
    }
  },
  8696: (TT, wT, NT) => {
    var dT = NT(8251);
    TT.exports = function(TT, wT) {
      var NT;
      return dT(TT, (function(TT, dT, yT) {
        return !(NT = wT(TT, dT, yT))
      })), !!NT
    }
  },
  8277: TT => {
    TT.exports = function(TT, wT) {
      var NT = TT.length;
      for (TT.sort(wT); NT--;) TT[NT] = TT[NT].value;
      return TT
    }
  },
  8111: TT => {
    TT.exports = function(TT, wT) {
      for (var NT = -1, dT = Array(TT); ++NT < TT;) dT[NT] = wT(NT);
      return dT
    }
  },
  7819: (TT, wT, NT) => {
    var dT = NT(7575),
      yT = NT(7826),
      rT = NT(7613),
      xT = NT(7560),
      YT = dT ? dT.prototype : void 0,
      GT = YT ? YT.toString : void 0;
    TT.exports = function TT(wT) {
      if ("string" == typeof wT) return wT;
      if (rT(wT)) return yT(wT, TT) + "";
      if (xT(wT)) return GT ? GT.call(wT) : "";
      var NT = wT + "";
      return "0" == NT && 1 / wT == -1 / 0 ? "-0" : NT
    }
  },
  7553: (TT, wT, NT) => {
    var dT = NT(7556),
      yT = /^\s+/;
    TT.exports = function(TT) {
      return TT ? TT.slice(0, dT(TT) + 1).replace(yT, "") : TT
    }
  },
  8129: TT => {
    TT.exports = function(TT) {
      return function(wT) {
        return TT(wT)
      }
    }
  },
  8386: (TT, wT, NT) => {
    var dT = NT(8023),
      yT = NT(8390),
      rT = NT(8423),
      xT = NT(8050),
      YT = NT(8425),
      GT = NT(8076);
    TT.exports = function(TT, wT, NT) {
      var oT = -1,
        VT = yT,
        hT = TT.length,
        mT = !0,
        WT = [],
        BT = WT;
      if (NT) mT = !1, VT = rT;
      else if (hT >= 200) {
        var FT = wT ? null : YT(TT);
        if (FT) return GT(FT);
        mT = !1, VT = xT, BT = new dT
      } else BT = wT ? [] : WT;
      TT: for (; ++oT < hT;) {
        var RT = TT[oT],
          ST = wT ? wT(RT) : RT;
        if (RT = NT || 0 !== RT ? RT : 0, mT && ST === ST) {
          for (var AT = BT.length; AT--;)
            if (BT[AT] === ST) continue TT;
          wT && BT.push(ST), WT.push(RT)
        } else VT(BT, ST, NT) || (BT !== WT && BT.push(ST), WT.push(RT))
      }
      return WT
    }
  },
  8050: TT => {
    TT.exports = function(TT, wT) {
      return TT.has(wT)
    }
  },
  7640: (TT, wT, NT) => {
    var dT = NT(7613),
      yT = NT(7646),
      rT = NT(7649),
      xT = NT(7815);
    TT.exports = function(TT, wT) {
      return dT(TT) ? TT : yT(TT, wT) ? [TT] : rT(xT(TT))
    }
  },
  8460: (TT, wT, NT) => {
    var dT = NT(8469);
    TT.exports = function(TT, wT, NT) {
      var yT = TT.length;
      return NT = void 0 === NT ? yT : NT, !wT && NT >= yT ? TT : dT(TT, wT, NT)
    }
  },
  8284: (TT, wT, NT) => {
    var dT = NT(7560);
    TT.exports = function(TT, wT) {
      if (TT !== wT) {
        var NT = void 0 !== TT,
          yT = null === TT,
          rT = TT === TT,
          xT = dT(TT),
          YT = void 0 !== wT,
          GT = null === wT,
          oT = wT === wT,
          VT = dT(wT);
        if (!GT && !VT && !xT && TT > wT || xT && YT && oT && !GT && !VT || yT && YT && oT || !NT && oT || !rT) return 1;
        if (!yT && !xT && !VT && TT < wT || VT && NT && rT && !yT && !xT || GT && NT && rT || !YT && rT || !oT) return -1
      }
      return 0
    }
  },
  8279: (TT, wT, NT) => {
    var dT = NT(8284);
    TT.exports = function(TT, wT, NT) {
      for (var yT = -1, rT = TT.criteria, xT = wT.criteria, YT = rT.length, GT = NT.length; ++yT < YT;) {
        var oT = dT(rT[yT], xT[yT]);
        if (oT) return yT >= GT ? oT : oT * ("desc" == NT[yT] ? -1 : 1)
      }
      return TT.index - wT.index
    }
  },
  7709: (TT, wT, NT) => {
    var dT = NT(7532)["__core-js_shared__"];
    TT.exports = dT
  },
  8275: (TT, wT, NT) => {
    var dT = NT(7909);
    TT.exports = function(TT, wT) {
      return function(NT, yT) {
        if (null == NT) return NT;
        if (!dT(NT)) return TT(NT, yT);
        for (var rT = NT.length, xT = wT ? rT : -1, YT = Object(NT);
          (wT ? xT-- : ++xT < rT) && !1 !== yT(YT[xT], xT, YT););
        return NT
      }
    }
  },
  8272: TT => {
    TT.exports = function(TT) {
      return function(wT, NT, dT) {
        for (var yT = -1, rT = Object(wT), xT = dT(wT), YT = xT.length; YT--;) {
          var GT = xT[TT ? YT : ++yT];
          if (!1 === NT(rT[GT], GT, rT)) break
        }
        return wT
      }
    }
  },
  8456: (TT, wT, NT) => {
    var dT = NT(8460),
      yT = NT(8477),
      rT = NT(8482),
      xT = NT(7815);
    TT.exports = function(TT) {
      return function(wT) {
        wT = xT(wT);
        var NT = yT(wT) ? rT(wT) : void 0,
          YT = NT ? NT[0] : wT.charAt(0),
          GT = NT ? dT(NT, 1).join("") : wT.slice(1);
        return YT[TT]() + GT
      }
    }
  },
  8711: (TT, wT, NT) => {
    var dT = NT(7964),
      yT = NT(7909),
      rT = NT(8103);
    TT.exports = function(TT) {
      return function(wT, NT, xT) {
        var YT = Object(wT);
        if (!yT(wT)) {
          var GT = dT(NT, 3);
          wT = rT(wT), NT = function(TT) {
            return GT(YT[TT], TT, YT)
          }
        }
        var oT = TT(wT, NT, xT);
        return oT > -1 ? YT[GT ? wT[oT] : oT] : void 0
      }
    }
  },
  7895: (TT, wT, NT) => {
    var dT = NT(7898),
      yT = NT(7900),
      rT = NT(7919);
    TT.exports = function(TT) {
      return function(wT, NT, xT) {
        return xT && "number" != typeof xT && yT(wT, NT, xT) && (NT = xT = void 0), wT = rT(wT), void 0 === NT ? (NT = wT, wT = 0) : NT = rT(NT), xT = void 0 === xT ? wT < NT ? 1 : -1 : rT(xT), dT(wT, NT, xT, TT)
      }
    }
  },
  8425: (TT, wT, NT) => {
    var dT = NT(8177),
      yT = NT(8434),
      rT = NT(8076),
      xT = dT && 1 / rT(new dT([, -0]))[1] == 1 / 0 ? function(TT) {
        return new dT(TT)
      } : yT;
    TT.exports = xT
  },
  8334: (TT, wT, NT) => {
    var dT = NT(7684),
      yT = function() {
        try {
          var TT = dT(Object, "defineProperty");
          return TT({}, "", {}), TT
        } catch (wT) {}
      }();
    TT.exports = yT
  },
  8020: (TT, wT, NT) => {
    var dT = NT(8023),
      yT = NT(8045),
      rT = NT(8050);
    TT.exports = function(TT, wT, NT, xT, YT, GT) {
      var oT = 1 & NT,
        VT = TT.length,
        hT = wT.length;
      if (VT != hT && !(oT && hT > VT)) return !1;
      var mT = GT.get(TT),
        WT = GT.get(wT);
      if (mT && WT) return mT == wT && WT == TT;
      var BT = -1,
        FT = !0,
        RT = 2 & NT ? new dT : void 0;
      for (GT.set(TT, wT), GT.set(wT, TT); ++BT < VT;) {
        var ST = TT[BT],
          AT = wT[BT];
        if (xT) var DT = oT ? xT(AT, ST, BT, wT, TT, GT) : xT(ST, AT, BT, TT, wT, GT);
        if (void 0 !== DT) {
          if (DT) continue;
          FT = !1;
          break
        }
        if (RT) {
          if (!yT(wT, (function(TT, wT) {
              if (!rT(RT, wT) && (ST === TT || YT(ST, TT, NT, xT, GT))) return RT.push(wT)
            }))) {
            FT = !1;
            break
          }
        } else if (ST !== AT && !YT(ST, AT, NT, xT, GT)) {
          FT = !1;
          break
        }
      }
      return GT.delete(TT), GT.delete(wT), FT
    }
  },
  8054: (TT, wT, NT) => {
    var dT = NT(7575),
      yT = NT(8063),
      rT = NT(7757),
      xT = NT(8020),
      YT = NT(8070),
      GT = NT(8076),
      oT = dT ? dT.prototype : void 0,
      VT = oT ? oT.valueOf : void 0;
    TT.exports = function(TT, wT, NT, dT, oT, hT, mT) {
      switch (NT) {
        case "[object DataView]":
          if (TT.byteLength != wT.byteLength || TT.byteOffset != wT.byteOffset) return !1;
          TT = TT.buffer, wT = wT.buffer;
        case "[object ArrayBuffer]":
          return !(TT.byteLength != wT.byteLength || !hT(new yT(TT), new yT(wT)));
        case "[object Boolean]":
        case "[object Date]":
        case "[object Number]":
          return rT(+TT, +wT);
        case "[object Error]":
          return TT.name == wT.name && TT.message == wT.message;
        case "[object RegExp]":
        case "[object String]":
          return TT == wT + "";
        case "[object Map]":
          var WT = YT;
        case "[object Set]":
          var BT = 1 & dT;
          if (WT || (WT = GT), TT.size != wT.size && !BT) return !1;
          var FT = mT.get(TT);
          if (FT) return FT == wT;
          dT |= 2, mT.set(TT, wT);
          var RT = xT(WT(TT), WT(wT), dT, oT, hT, mT);
          return mT.delete(TT), RT;
        case "[object Symbol]":
          if (VT) return VT.call(TT) == VT.call(wT)
      }
      return !1
    }
  },
  8079: (TT, wT, NT) => {
    var dT = NT(8081),
      yT = Object.prototype.hasOwnProperty;
    TT.exports = function(TT, wT, NT, rT, xT, YT) {
      var GT = 1 & NT,
        oT = dT(TT),
        VT = oT.length;
      if (VT != dT(wT).length && !GT) return !1;
      for (var hT = VT; hT--;) {
        var mT = oT[hT];
        if (!(GT ? mT in wT : yT.call(wT, mT))) return !1
      }
      var WT = YT.get(TT),
        BT = YT.get(wT);
      if (WT && BT) return WT == wT && BT == TT;
      var FT = !0;
      YT.set(TT, wT), YT.set(wT, TT);
      for (var RT = GT; ++hT < VT;) {
        var ST = TT[mT = oT[hT]],
          AT = wT[mT];
        if (rT) var DT = GT ? rT(AT, ST, mT, wT, TT, YT) : rT(ST, AT, mT, TT, wT, YT);
        if (!(void 0 === DT ? ST === AT || xT(ST, AT, NT, rT, YT) : DT)) {
          FT = !1;
          break
        }
        RT || (RT = "constructor" == mT)
      }
      if (FT && !RT) {
        var MT = TT.constructor,
          uT = wT.constructor;
        MT == uT || !("constructor" in TT) || !("constructor" in wT) || "function" == typeof MT && MT instanceof MT && "function" == typeof uT && uT instanceof uT || (FT = !1)
      }
      return YT.delete(TT), YT.delete(wT), FT
    }
  },
  7540: (TT, wT, NT) => {
    var dT = "object" == typeof NT.g && NT.g && NT.g.Object === Object && NT.g;
    TT.exports = dT
  },
  8081: (TT, wT, NT) => {
    var dT = NT(8088),
      yT = NT(8090),
      rT = NT(8103);
    TT.exports = function(TT) {
      return dT(TT, rT, yT)
    }
  },
  7794: (TT, wT, NT) => {
    var dT = NT(7796);
    TT.exports = function(TT, wT) {
      var NT = TT.__data__;
      return dT(wT) ? NT["string" == typeof wT ? "string" : "hash"] : NT.map
    }
  },
  8188: (TT, wT, NT) => {
    var dT = NT(8197),
      yT = NT(8103);
    TT.exports = function(TT) {
      for (var wT = yT(TT), NT = wT.length; NT--;) {
        var rT = wT[NT],
          xT = TT[rT];
        wT[NT] = [rT, xT, dT(xT)]
      }
      return wT
    }
  },
  7684: (TT, wT, NT) => {
    var dT = NT(7692),
      yT = NT(7713);
    TT.exports = function(TT, wT) {
      var NT = yT(TT, wT);
      return dT(NT) ? NT : void 0
    }
  },
  8674: (TT, wT, NT) => {
    var dT = NT(8158)(Object.getPrototypeOf, Object);
    TT.exports = dT
  },
  7582: (TT, wT, NT) => {
    var dT = NT(7575),
      yT = Object.prototype,
      rT = yT.hasOwnProperty,
      xT = yT.toString,
      YT = dT ? dT.toStringTag : void 0;
    TT.exports = function(TT) {
      var wT = rT.call(TT, YT),
        NT = TT[YT];
      try {
        TT[YT] = void 0;
        var dT = !0
      } catch (GT) {}
      var yT = xT.call(TT);
      return dT && (wT ? TT[YT] = NT : delete TT[YT]), yT
    }
  },
  8090: (TT, wT, NT) => {
    var dT = NT(8092),
      yT = NT(8094),
      rT = Object.prototype.propertyIsEnumerable,
      xT = Object.getOwnPropertySymbols,
      YT = xT ? function(TT) {
        return null == TT ? [] : (TT = Object(TT), dT(xT(TT), (function(wT) {
          return rT.call(TT, wT)
        })))
      } : yT;
    TT.exports = YT
  },
  8166: (TT, wT, NT) => {
    var dT = NT(8172),
      yT = NT(7785),
      rT = NT(8174),
      xT = NT(8177),
      YT = NT(8180),
      GT = NT(7568),
      oT = NT(7711),
      VT = "[object Map]",
      hT = "[object Promise]",
      mT = "[object Set]",
      WT = "[object WeakMap]",
      BT = "[object DataView]",
      FT = oT(dT),
      RT = oT(yT),
      ST = oT(rT),
      AT = oT(xT),
      DT = oT(YT),
      MT = GT;
    (dT && MT(new dT(new ArrayBuffer(1))) != BT || yT && MT(new yT) != VT || rT && MT(rT.resolve()) != hT || xT && MT(new xT) != mT || YT && MT(new YT) != WT) && (MT = function(TT) {
      var wT = GT(TT),
        NT = "[object Object]" == wT ? TT.constructor : void 0,
        dT = NT ? oT(NT) : "";
      if (dT) switch (dT) {
        case FT:
          return BT;
        case RT:
          return VT;
        case ST:
          return hT;
        case AT:
          return mT;
        case DT:
          return WT
      }
      return wT
    }), TT.exports = MT
  },
  7713: TT => {
    TT.exports = function(TT, wT) {
      return null == TT ? void 0 : TT[wT]
    }
  },
  8222: (TT, wT, NT) => {
    var dT = NT(7640),
      yT = NT(7951),
      rT = NT(7613),
      xT = NT(7917),
      YT = NT(7914),
      GT = NT(7830);
    TT.exports = function(TT, wT, NT) {
      for (var oT = -1, VT = (wT = dT(wT, TT)).length, hT = !1; ++oT < VT;) {
        var mT = GT(wT[oT]);
        if (!(hT = null != TT && NT(TT, mT))) break;
        TT = TT[mT]
      }
      return hT || ++oT != VT ? hT : !!(VT = null == TT ? 0 : TT.length) && YT(VT) && xT(mT, VT) && (rT(TT) || yT(TT))
    }
  },
  8477: TT => {
    var wT = RegExp("[\\u200d\\ud800-\\udfff\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff\\ufe0e\\ufe0f]");
    TT.exports = function(TT) {
      return wT.test(TT)
    }
  },
  7679: (TT, wT, NT) => {
    var dT = NT(7682);
    TT.exports = function() {
      this.__data__ = dT ? dT(null) : {}, this.size = 0
    }
  },
  7720: TT => {
    TT.exports = function(TT) {
      var wT = this.has(TT) && delete this.__data__[TT];
      return this.size -= wT ? 1 : 0, wT
    }
  },
  7723: (TT, wT, NT) => {
    var dT = NT(7682),
      yT = Object.prototype.hasOwnProperty;
    TT.exports = function(TT) {
      var wT = this.__data__;
      if (dT) {
        var NT = wT[TT];
        return "__lodash_hash_undefined__" === NT ? void 0 : NT
      }
      return yT.call(wT, TT) ? wT[TT] : void 0
    }
  },
  7725: (TT, wT, NT) => {
    var dT = NT(7682),
      yT = Object.prototype.hasOwnProperty;
    TT.exports = function(TT) {
      var wT = this.__data__;
      return dT ? void 0 !== wT[TT] : yT.call(wT, TT)
    }
  },
  7729: (TT, wT, NT) => {
    var dT = NT(7682);
    TT.exports = function(TT, wT) {
      var NT = this.__data__;
      return this.size += this.has(TT) ? 0 : 1, NT[TT] = dT && void 0 === wT ? "__lodash_hash_undefined__" : wT, this
    }
  },
  7946: (TT, wT, NT) => {
    var dT = NT(7575),
      yT = NT(7951),
      rT = NT(7613),
      xT = dT ? dT.isConcatSpreadable : void 0;
    TT.exports = function(TT) {
      return rT(TT) || yT(TT) || !!(xT && TT && TT[xT])
    }
  },
  7917: TT => {
    var wT = /^(?:0|[1-9]\d*)$/;
    TT.exports = function(TT, NT) {
      var dT = typeof TT;
      return !!(NT = null == NT ? 9007199254740991 : NT) && ("number" == dT || "symbol" != dT && wT.test(TT)) && TT > -1 && TT % 1 == 0 && TT < NT
    }
  },
  7900: (TT, wT, NT) => {
    var dT = NT(7757),
      yT = NT(7909),
      rT = NT(7917),
      xT = NT(7522);
    TT.exports = function(TT, wT, NT) {
      if (!xT(NT)) return !1;
      var YT = typeof wT;
      return !!("number" == YT ? yT(NT) && rT(wT, NT.length) : "string" == YT && wT in NT) && dT(NT[wT], TT)
    }
  },
  7646: (TT, wT, NT) => {
    var dT = NT(7613),
      yT = NT(7560),
      rT = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
      xT = /^\w*$/;
    TT.exports = function(TT, wT) {
      if (dT(TT)) return !1;
      var NT = typeof TT;
      return !("number" != NT && "symbol" != NT && "boolean" != NT && null != TT && !yT(TT)) || (xT.test(TT) || !rT.test(TT) || null != wT && TT in Object(wT))
    }
  },
  7796: TT => {
    TT.exports = function(TT) {
      var wT = typeof TT;
      return "string" == wT || "number" == wT || "symbol" == wT || "boolean" == wT ? "__proto__" !== TT : null === TT
    }
  },
  7702: (TT, wT, NT) => {
    var dT = NT(7709),
      yT = function() {
        var TT = /[^.]+$/.exec(dT && dT.keys && dT.keys.IE_PROTO || "");
        return TT ? "Symbol(src)_1." + TT : ""
      }();
    TT.exports = function(TT) {
      return !!yT && yT in TT
    }
  },
  8149: TT => {
    var wT = Object.prototype;
    TT.exports = function(TT) {
      var NT = TT && TT.constructor;
      return TT === ("function" == typeof NT && NT.prototype || wT)
    }
  },
  8197: (TT, wT, NT) => {
    var dT = NT(7522);
    TT.exports = function(TT) {
      return TT === TT && !dT(TT)
    }
  },
  7738: TT => {
    TT.exports = function() {
      this.__data__ = [], this.size = 0
    }
  },
  7746: (TT, wT, NT) => {
    var dT = NT(7755),
      yT = Array.prototype.splice;
    TT.exports = function(TT) {
      var wT = this.__data__,
        NT = dT(wT, TT);
      return !(NT < 0) && (NT == wT.length - 1 ? wT.pop() : yT.call(wT, NT, 1), --this.size, !0)
    }
  },
  7765: (TT, wT, NT) => {
    var dT = NT(7755);
    TT.exports = function(TT) {
      var wT = this.__data__,
        NT = dT(wT, TT);
      return NT < 0 ? void 0 : wT[NT][1]
    }
  },
  7772: (TT, wT, NT) => {
    var dT = NT(7755);
    TT.exports = function(TT) {
      return dT(this.__data__, TT) > -1
    }
  },
  7781: (TT, wT, NT) => {
    var dT = NT(7755);
    TT.exports = function(TT, wT) {
      var NT = this.__data__,
        yT = dT(NT, TT);
      return yT < 0 ? (++this.size, NT.push([TT, wT])) : NT[yT][1] = wT, this
    }
  },
  7668: (TT, wT, NT) => {
    var dT = NT(7675),
      yT = NT(7736),
      rT = NT(7785);
    TT.exports = function() {
      this.size = 0, this.__data__ = {
        hash: new dT,
        map: new(rT || yT),
        string: new dT
      }
    }
  },
  7787: (TT, wT, NT) => {
    var dT = NT(7794);
    TT.exports = function(TT) {
      var wT = dT(this, TT).delete(TT);
      return this.size -= wT ? 1 : 0, wT
    }
  },
  7802: (TT, wT, NT) => {
    var dT = NT(7794);
    TT.exports = function(TT) {
      return dT(this, TT).get(TT)
    }
  },
  7804: (TT, wT, NT) => {
    var dT = NT(7794);
    TT.exports = function(TT) {
      return dT(this, TT).has(TT)
    }
  },
  7811: (TT, wT, NT) => {
    var dT = NT(7794);
    TT.exports = function(TT, wT) {
      var NT = dT(this, TT),
        yT = NT.size;
      return NT.set(TT, wT), this.size += NT.size == yT ? 0 : 1, this
    }
  },
  8070: TT => {
    TT.exports = function(TT) {
      var wT = -1,
        NT = Array(TT.size);
      return TT.forEach((function(TT, dT) {
        NT[++wT] = [dT, TT]
      })), NT
    }
  },
  8205: TT => {
    TT.exports = function(TT, wT) {
      return function(NT) {
        return null != NT && (NT[TT] === wT && (void 0 !== wT || TT in Object(NT)))
      }
    }
  },
  7652: (TT, wT, NT) => {
    var dT = NT(7657);
    TT.exports = function(TT) {
      var wT = dT(TT, (function(TT) {
          return 500 === NT.size && NT.clear(), TT
        })),
        NT = wT.cache;
      return wT
    }
  },
  7682: (TT, wT, NT) => {
    var dT = NT(7684)(Object, "create");
    TT.exports = dT
  },
  8151: (TT, wT, NT) => {
    var dT = NT(8158)(Object.keys, Object);
    TT.exports = dT
  },
  8137: (TT, wT, NT) => {
    TT = NT.nmd(TT);
    var dT = NT(7540),
      yT = wT && !wT.nodeType && wT,
      rT = yT && TT && !TT.nodeType && TT,
      xT = rT && rT.exports === yT && dT.process,
      YT = function() {
        try {
          var TT = rT && rT.require && rT.require("util").types;
          return TT || xT && xT.binding && xT.binding("util")
        } catch (wT) {}
      }();
    TT.exports = YT
  },
  7590: TT => {
    var wT = Object.prototype.toString;
    TT.exports = function(TT) {
      return wT.call(TT)
    }
  },
  8158: TT => {
    TT.exports = function(TT, wT) {
      return function(NT) {
        return TT(wT(NT))
      }
    }
  },
  8297: (TT, wT, NT) => {
    var dT = NT(8305),
      yT = Math.max;
    TT.exports = function(TT, wT, NT) {
      return wT = yT(void 0 === wT ? TT.length - 1 : wT, 0),
        function() {
          for (var rT = arguments, xT = -1, YT = yT(rT.length - wT, 0), GT = Array(YT); ++xT < YT;) GT[xT] = rT[wT + xT];
          xT = -1;
          for (var oT = Array(wT + 1); ++xT < wT;) oT[xT] = rT[xT];
          return oT[wT] = NT(GT), dT(TT, this, oT)
        }
    }
  },
  7532: (TT, wT, NT) => {
    var dT = NT(7540),
      yT = "object" == typeof self && self && self.Object === Object && self,
      rT = dT || yT || Function("return this")();
    TT.exports = rT
  },
  8032: TT => {
    TT.exports = function(TT) {
      return this.__data__.set(TT, "__lodash_hash_undefined__"), this
    }
  },
  8041: TT => {
    TT.exports = function(TT) {
      return this.__data__.has(TT)
    }
  },
  8076: TT => {
    TT.exports = function(TT) {
      var wT = -1,
        NT = Array(TT.size);
      return TT.forEach((function(TT) {
        NT[++wT] = TT
      })), NT
    }
  },
  8312: (TT, wT, NT) => {
    var dT = NT(8318),
      yT = NT(8337)(dT);
    TT.exports = yT
  },
  8337: TT => {
    var wT = Date.now;
    TT.exports = function(TT) {
      var NT = 0,
        dT = 0;
      return function() {
        var yT = wT(),
          rT = 16 - (yT - dT);
        if (dT = yT, rT > 0) {
          if (++NT >= 800) return arguments[0]
        } else NT = 0;
        return TT.apply(void 0, arguments)
      }
    }
  },
  7980: (TT, wT, NT) => {
    var dT = NT(7736);
    TT.exports = function() {
      this.__data__ = new dT, this.size = 0
    }
  },
  7983: TT => {
    TT.exports = function(TT) {
      var wT = this.__data__,
        NT = wT.delete(TT);
      return this.size = wT.size, NT
    }
  },
  7991: TT => {
    TT.exports = function(TT) {
      return this.__data__.get(TT)
    }
  },
  7995: TT => {
    TT.exports = function(TT) {
      return this.__data__.has(TT)
    }
  },
  8001: (TT, wT, NT) => {
    var dT = NT(7736),
      yT = NT(7785),
      rT = NT(7659);
    TT.exports = function(TT, wT) {
      var NT = this.__data__;
      if (NT instanceof dT) {
        var xT = NT.__data__;
        if (!yT || xT.length < 199) return xT.push([TT, wT]), this.size = ++NT.size, this;
        NT = this.__data__ = new rT(xT)
      }
      return NT.set(TT, wT), this.size = NT.size, this
    }
  },
  8414: TT => {
    TT.exports = function(TT, wT, NT) {
      for (var dT = NT - 1, yT = TT.length; ++dT < yT;)
        if (TT[dT] === wT) return dT;
      return -1
    }
  },
  8482: (TT, wT, NT) => {
    var dT = NT(8485),
      yT = NT(8477),
      rT = NT(8490);
    TT.exports = function(TT) {
      return yT(TT) ? rT(TT) : dT(TT)
    }
  },
  7649: (TT, wT, NT) => {
    var dT = NT(7652),
      yT = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
      rT = /\\(\\)?/g,
      xT = dT((function(TT) {
        var wT = [];
        return 46 === TT.charCodeAt(0) && wT.push(""), TT.replace(yT, (function(TT, NT, dT, yT) {
          wT.push(dT ? yT.replace(rT, "$1") : NT || TT)
        })), wT
      }));
    TT.exports = xT
  },
  7830: (TT, wT, NT) => {
    var dT = NT(7560);
    TT.exports = function(TT) {
      if ("string" == typeof TT || dT(TT)) return TT;
      var wT = TT + "";
      return "0" == wT && 1 / TT == -1 / 0 ? "-0" : wT
    }
  },
  7711: TT => {
    var wT = Function.prototype.toString;
    TT.exports = function(TT) {
      if (null != TT) {
        try {
          return wT.call(TT)
        } catch (NT) {}
        try {
          return TT + ""
        } catch (NT) {}
      }
      return ""
    }
  },
  7556: TT => {
    var wT = /\s/;
    TT.exports = function(TT) {
      for (var NT = TT.length; NT-- && wT.test(TT.charAt(NT)););
      return NT
    }
  },
  8490: TT => {
    var wT = "\\ud800-\\udfff",
      NT = "[" + wT + "]",
      dT = "[\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff]",
      yT = "\\ud83c[\\udffb-\\udfff]",
      rT = "[^" + wT + "]",
      xT = "(?:\\ud83c[\\udde6-\\uddff]){2}",
      YT = "[\\ud800-\\udbff][\\udc00-\\udfff]",
      GT = "(?:" + dT + "|" + yT + ")" + "?",
      oT = "[\\ufe0e\\ufe0f]?",
      VT = oT + GT + ("(?:\\u200d(?:" + [rT, xT, YT].join("|") + ")" + oT + GT + ")*"),
      hT = "(?:" + [rT + dT + "?", dT, xT, YT, NT].join("|") + ")",
      mT = RegExp(yT + "(?=" + yT + ")|" + hT + VT, "g");
    TT.exports = function(TT) {
      return TT.match(mT) || []
    }
  },
  8325: TT => {
    TT.exports = function(TT) {
      return function() {
        return TT
      }
    }
  },
  7517: (TT, wT, NT) => {
    var dT = NT(7522),
      yT = NT(7525),
      rT = NT(7547),
      xT = Math.max,
      YT = Math.min;
    TT.exports = function(TT, wT, NT) {
      var GT, oT, VT, hT, mT, WT, BT = 0,
        FT = !1,
        RT = !1,
        ST = !0;
      if ("function" != typeof TT) throw new TypeError("Expected a function");

      function AT(wT) {
        var NT = GT,
          dT = oT;
        return GT = oT = void 0, BT = wT, hT = TT.apply(dT, NT)
      }

      function DT(TT) {
        var NT = TT - WT;
        return void 0 === WT || NT >= wT || NT < 0 || RT && TT - BT >= VT
      }

      function MT() {
        var TT = yT();
        if (DT(TT)) return uT(TT);
        mT = setTimeout(MT, function(TT) {
          var NT = wT - (TT - WT);
          return RT ? YT(NT, VT - (TT - BT)) : NT
        }(TT))
      }

      function uT(TT) {
        return mT = void 0, ST && GT ? AT(TT) : (GT = oT = void 0, hT)
      }

      function fT() {
        var TT = yT(),
          NT = DT(TT);
        if (GT = arguments, oT = this, WT = TT, NT) {
          if (void 0 === mT) return function(TT) {
            return BT = TT, mT = setTimeout(MT, wT), FT ? AT(TT) : hT
          }(WT);
          if (RT) return clearTimeout(mT), mT = setTimeout(MT, wT), AT(WT)
        }
        return void 0 === mT && (mT = setTimeout(MT, wT)), hT
      }
      return wT = rT(wT) || 0, dT(NT) && (FT = !!NT.leading, VT = (RT = "maxWait" in NT) ? xT(rT(NT.maxWait) || 0, wT) : VT, ST = "trailing" in NT ? !!NT.trailing : ST), fT.cancel = function() {
        void 0 !== mT && clearTimeout(mT), BT = 0, GT = WT = oT = mT = void 0
      }, fT.flush = function() {
        return void 0 === mT ? hT : uT(yT())
      }, fT
    }
  },
  7757: TT => {
    TT.exports = function(TT, wT) {
      return TT === wT || TT !== TT && wT !== wT
    }
  },
  8637: (TT, wT, NT) => {
    var dT = NT(8640),
      yT = NT(8642),
      rT = NT(7964),
      xT = NT(7613),
      YT = NT(7900);
    TT.exports = function(TT, wT, NT) {
      var GT = xT(TT) ? dT : yT;
      return NT && YT(TT, wT, NT) && (wT = void 0), GT(TT, rT(wT, 3))
    }
  },
  8709: (TT, wT, NT) => {
    var dT = NT(8711)(NT(8717));
    TT.exports = dT
  },
  8717: (TT, wT, NT) => {
    var dT = NT(8406),
      yT = NT(7964),
      rT = NT(8722),
      xT = Math.max;
    TT.exports = function(TT, wT, NT) {
      var YT = null == TT ? 0 : TT.length;
      if (!YT) return -1;
      var GT = null == NT ? 0 : rT(NT);
      return GT < 0 && (GT = xT(YT + GT, 0)), dT(TT, yT(wT, 3), GT)
    }
  },
  8567: (TT, wT, NT) => {
    var dT = NT(7932),
      yT = NT(8569);
    TT.exports = function(TT, wT) {
      return dT(yT(TT, wT), 1)
    }
  },
  7627: (TT, wT, NT) => {
    var dT = NT(7631);
    TT.exports = function(TT, wT, NT) {
      var yT = null == TT ? void 0 : dT(TT, wT);
      return void 0 === yT ? NT : yT
    }
  },
  8212: (TT, wT, NT) => {
    var dT = NT(8220),
      yT = NT(8222);
    TT.exports = function(TT, wT) {
      return null != TT && yT(TT, wT, dT)
    }
  },
  8225: TT => {
    TT.exports = function(TT) {
      return TT
    }
  },
  7951: (TT, wT, NT) => {
    var dT = NT(7956),
      yT = NT(7597),
      rT = Object.prototype,
      xT = rT.hasOwnProperty,
      YT = rT.propertyIsEnumerable,
      GT = dT(function() {
        return arguments
      }()) ? dT : function(TT) {
        return yT(TT) && xT.call(TT, "callee") && !YT.call(TT, "callee")
      };
    TT.exports = GT
  },
  7613: TT => {
    var wT = Array.isArray;
    TT.exports = wT
  },
  7909: (TT, wT, NT) => {
    var dT = NT(7698),
      yT = NT(7914);
    TT.exports = function(TT) {
      return null != TT && yT(TT.length) && !dT(TT)
    }
  },
  8681: (TT, wT, NT) => {
    var dT = NT(7568),
      yT = NT(7597);
    TT.exports = function(TT) {
      return !0 === TT || !1 === TT || yT(TT) && "[object Boolean]" == dT(TT)
    }
  },
  8113: (TT, wT, NT) => {
    TT = NT.nmd(TT);
    var dT = NT(7532),
      yT = NT(8120),
      rT = wT && !wT.nodeType && wT,
      xT = rT && TT && !TT.nodeType && TT,
      YT = xT && xT.exports === rT ? dT.Uh : void 0,
      GT = (YT ? YT.isBuffer : void 0) || yT;
    TT.exports = GT
  },
  8573: (TT, wT, NT) => {
    var dT = NT(8008);
    TT.exports = function(TT, wT) {
      return dT(TT, wT)
    }
  },
  7698: (TT, wT, NT) => {
    var dT = NT(7568),
      yT = NT(7522);
    TT.exports = function(TT) {
      if (!yT(TT)) return !1;
      var wT = dT(TT);
      return "[object Function]" == wT || "[object GeneratorFunction]" == wT || "[object AsyncFunction]" == wT || "[object Proxy]" == wT
    }
  },
  7914: TT => {
    TT.exports = function(TT) {
      return "number" == typeof TT && TT > -1 && TT % 1 == 0 && TT <= 9007199254740991
    }
  },
  7616: (TT, wT, NT) => {
    var dT = NT(7624);
    TT.exports = function(TT) {
      return dT(TT) && TT != +TT
    }
  },
  7834: TT => {
    TT.exports = function(TT) {
      return null == TT
    }
  },
  7624: (TT, wT, NT) => {
    var dT = NT(7568),
      yT = NT(7597);
    TT.exports = function(TT) {
      return "number" == typeof TT || yT(TT) && "[object Number]" == dT(TT)
    }
  },
  7522: TT => {
    TT.exports = function(TT) {
      var wT = typeof TT;
      return null != TT && ("object" == wT || "function" == wT)
    }
  },
  7597: TT => {
    TT.exports = function(TT) {
      return null != TT && "object" == typeof TT
    }
  },
  8670: (TT, wT, NT) => {
    var dT = NT(7568),
      yT = NT(8674),
      rT = NT(7597),
      xT = Function.prototype,
      YT = Object.prototype,
      GT = xT.toString,
      oT = YT.hasOwnProperty,
      VT = GT.call(Object);
    TT.exports = function(TT) {
      if (!rT(TT) || "[object Object]" != dT(TT)) return !1;
      var wT = yT(TT);
      if (null === wT) return !0;
      var NT = oT.call(wT, "constructor") && wT.constructor;
      return "function" == typeof NT && NT instanceof NT && GT.call(NT) == VT
    }
  },
  7611: (TT, wT, NT) => {
    var dT = NT(7568),
      yT = NT(7613),
      rT = NT(7597);
    TT.exports = function(TT) {
      return "string" == typeof TT || !yT(TT) && rT(TT) && "[object String]" == dT(TT)
    }
  },
  7560: (TT, wT, NT) => {
    var dT = NT(7568),
      yT = NT(7597);
    TT.exports = function(TT) {
      return "symbol" == typeof TT || yT(TT) && "[object Symbol]" == dT(TT)
    }
  },
  8122: (TT, wT, NT) => {
    var dT = NT(8124),
      yT = NT(8129),
      rT = NT(8137),
      xT = rT && rT.isTypedArray,
      YT = xT ? yT(xT) : dT;
    TT.exports = YT
  },
  8103: (TT, wT, NT) => {
    var dT = NT(8109),
      yT = NT(8146),
      rT = NT(7909);
    TT.exports = function(TT) {
      return rT(TT) ? dT(TT) : yT(TT)
    }
  },
  8654: TT => {
    TT.exports = function(TT) {
      var wT = null == TT ? 0 : TT.length;
      return wT ? TT[wT - 1] : void 0
    }
  },
  8569: (TT, wT, NT) => {
    var dT = NT(7826),
      yT = NT(7964),
      rT = NT(8244),
      xT = NT(7613);
    TT.exports = function(TT, wT) {
      return (xT(TT) ? dT : rT)(TT, yT(wT, 3))
    }
  },
  8626: (TT, wT, NT) => {
    var dT = NT(8630),
      yT = NT(8255),
      rT = NT(7964);
    TT.exports = function(TT, wT) {
      var NT = {};
      return wT = rT(wT, 3), yT(TT, (function(TT, yT, rT) {
        dT(NT, yT, wT(TT, yT, rT))
      })), NT
    }
  },
  8552: (TT, wT, NT) => {
    var dT = NT(8556),
      yT = NT(8558),
      rT = NT(8225);
    TT.exports = function(TT) {
      return TT && TT.length ? dT(TT, rT, yT) : void 0
    }
  },
  7657: (TT, wT, NT) => {
    var dT = NT(7659);

    function yT(TT, wT) {
      if ("function" != typeof TT || null != wT && "function" != typeof wT) throw new TypeError("Expected a function");
      var NT = function() {
        var dT = arguments,
          yT = wT ? wT.apply(this, dT) : dT[0],
          rT = NT.cache;
        if (rT.has(yT)) return rT.get(yT);
        var xT = TT.apply(this, dT);
        return NT.cache = rT.set(yT, xT) || rT, xT
      };
      return NT.cache = new(yT.Cache || dT), NT
    }
    yT.Cache = dT, TT.exports = yT
  },
  8560: (TT, wT, NT) => {
    var dT = NT(8556),
      yT = NT(8564),
      rT = NT(8225);
    TT.exports = function(TT) {
      return TT && TT.length ? dT(TT, rT, yT) : void 0
    }
  },
  8434: TT => {
    TT.exports = function() {}
  },
  7525: (TT, wT, NT) => {
    var dT = NT(7532);
    TT.exports = function() {
      return dT.Date.now()
    }
  },
  8230: (TT, wT, NT) => {
    var dT = NT(8234),
      yT = NT(8240),
      rT = NT(7646),
      xT = NT(7830);
    TT.exports = function(TT) {
      return rT(TT) ? dT(xT(TT)) : yT(TT)
    }
  },
  7888: (TT, wT, NT) => {
    var dT = NT(7895)();
    TT.exports = dT
  },
  8692: (TT, wT, NT) => {
    var dT = NT(8045),
      yT = NT(7964),
      rT = NT(8696),
      xT = NT(7613),
      YT = NT(7900);
    TT.exports = function(TT, wT, NT) {
      var GT = xT(TT) ? dT : rT;
      return NT && YT(TT, wT, NT) && (wT = void 0), GT(TT, yT(wT, 3))
    }
  },
  7926: (TT, wT, NT) => {
    var dT = NT(7932),
      yT = NT(7959),
      rT = NT(8291),
      xT = NT(7900),
      YT = rT((function(TT, wT) {
        if (null == TT) return [];
        var NT = wT.length;
        return NT > 1 && xT(TT, wT[0], wT[1]) ? wT = [] : NT > 2 && xT(wT[0], wT[1], wT[2]) && (wT = [wT[0]]), yT(TT, dT(wT, 1), [])
      }));
    TT.exports = YT
  },
  8094: TT => {
    TT.exports = function() {
      return []
    }
  },
  8120: TT => {
    TT.exports = function() {
      return !1
    }
  },
  7508: (TT, wT, NT) => {
    var dT = NT(7517),
      yT = NT(7522);
    TT.exports = function(TT, wT, NT) {
      var rT = !0,
        xT = !0;
      if ("function" != typeof TT) throw new TypeError("Expected a function");
      return yT(NT) && (rT = "leading" in NT ? !!NT.leading : rT, xT = "trailing" in NT ? !!NT.trailing : xT), dT(TT, wT, {
        leading: rT,
        maxWait: wT,
        trailing: xT
      })
    }
  },
  7919: (TT, wT, NT) => {
    var dT = NT(7547),
      yT = 1 / 0;
    TT.exports = function(TT) {
      return TT ? (TT = dT(TT)) === yT || TT === -1 / 0 ? 17976931348623157e292 * (TT < 0 ? -1 : 1) : TT === TT ? TT : 0 : 0 === TT ? TT : 0
    }
  },
  8722: (TT, wT, NT) => {
    var dT = NT(7919);
    TT.exports = function(TT) {
      var wT = dT(TT),
        NT = wT % 1;
      return wT === wT ? NT ? wT - NT : wT : 0
    }
  },
  7547: (TT, wT, NT) => {
    var dT = NT(7553),
      yT = NT(7522),
      rT = NT(7560),
      xT = /^[-+]0x[0-9a-f]+$/i,
      YT = /^0b[01]+$/i,
      GT = /^0o[0-7]+$/i,
      oT = parseInt;
    TT.exports = function(TT) {
      if ("number" == typeof TT) return TT;
      if (rT(TT)) return NaN;
      if (yT(TT)) {
        var wT = "function" == typeof TT.valueOf ? TT.valueOf() : TT;
        TT = yT(wT) ? wT + "" : wT
      }
      if ("string" != typeof TT) return 0 === TT ? TT : +TT;
      TT = dT(TT);
      var NT = YT.test(TT);
      return NT || GT.test(TT) ? oT(TT.slice(2), NT ? 2 : 8) : xT.test(TT) ? NaN : +TT
    }
  },
  7815: (TT, wT, NT) => {
    var dT = NT(7819);
    TT.exports = function(TT) {
      return null == TT ? "" : dT(TT)
    }
  },
  8380: (TT, wT, NT) => {
    var dT = NT(7964),
      yT = NT(8386);
    TT.exports = function(TT, wT) {
      return TT && TT.length ? yT(TT, dT(wT, 2)) : []
    }
  },
  8451: (TT, wT, NT) => {
    var dT = NT(8456)("toUpperCase");
    TT.exports = dT
  },
  7431: (TT, wT, NT) => {
    var dT = NT(7440);

    function yT() {}

    function rT() {}
    rT.resetWarningCache = yT, TT.exports = function() {
      function TT(TT, wT, NT, yT, rT, xT) {
        if (xT !== dT) {
          var YT = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw YT.name = "Invariant Violation", YT
        }
      }

      function wT() {
        return TT
      }
      TT.isRequired = TT;
      var NT = {
        array: TT,
        bigint: TT,
        bool: TT,
        func: TT,
        number: TT,
        object: TT,
        string: TT,
        symbol: TT,
        any: TT,
        arrayOf: wT,
        element: TT,
        elementType: TT,
        instanceOf: wT,
        node: TT,
        objectOf: wT,
        oneOf: wT,
        oneOfType: wT,
        shape: wT,
        exact: wT,
        checkPropTypes: rT,
        resetWarningCache: yT
      };
      return NT.PropTypes = NT, NT
    }
  },
  7422: (TT, wT, NT) => {
    TT.exports = NT(7431)()
  },
  7440: TT => {
    TT.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  8515: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => Pw
    });
    var dT = NT(78),
      yT = NT(7422),
      rT = NT.n(yT);
    const {
      getOwnPropertyNames: xT,
      getOwnPropertySymbols: YT
    } = Object, {
      hasOwnProperty: GT
    } = Object.prototype;

    function oT(TT, wT) {
      return function(NT, dT, yT) {
        return TT(NT, dT, yT) && wT(NT, dT, yT)
      }
    }

    function VT(TT) {
      return function(wT, NT, dT) {
        if (!wT || !NT || "object" !== typeof wT || "object" !== typeof NT) return TT(wT, NT, dT);
        const {
          cache: yT
        } = dT, rT = yT.get(wT), xT = yT.get(NT);
        if (rT && xT) return rT === NT && xT === wT;
        yT.set(wT, NT), yT.set(NT, wT);
        const YT = TT(wT, NT, dT);
        return yT.delete(wT), yT.delete(NT), YT
      }
    }

    function hT(TT) {
      return xT(TT).concat(YT(TT))
    }
    const mT = Object.hasOwn || ((TT, wT) => GT.call(TT, wT));

    function WT(TT, wT) {
      return TT === wT || !TT && !wT && TT !== TT && wT !== wT
    }
    const {
      getOwnPropertyDescriptor: BT,
      keys: FT
    } = Object;

    function RT(TT, wT) {
      return TT.byteLength === wT.byteLength && eT(new Uint8Array(TT), new Uint8Array(wT))
    }

    function ST(TT, wT, NT) {
      let dT = TT.length;
      if (wT.length !== dT) return !1;
      for (; dT-- > 0;)
        if (!NT.equals(TT[dT], wT[dT], dT, dT, TT, wT, NT)) return !1;
      return !0
    }

    function AT(TT, wT) {
      return TT.byteLength === wT.byteLength && eT(new Uint8Array(TT.buffer, TT.byteOffset, TT.byteLength), new Uint8Array(wT.buffer, wT.byteOffset, wT.byteLength))
    }

    function DT(TT, wT) {
      return WT(TT.getTime(), wT.getTime())
    }

    function MT(TT, wT) {
      return TT.name === wT.name && TT.message === wT.message && TT.cause === wT.cause && TT.stack === wT.stack
    }

    function uT(TT, wT) {
      return TT === wT
    }

    function fT(TT, wT, NT) {
      const dT = TT.size;
      if (dT !== wT.size) return !1;
      if (!dT) return !0;
      const yT = new Array(dT),
        rT = TT.entries();
      let xT, YT, GT = 0;
      for (;
        (xT = rT.next()) && !xT.done;) {
        const dT = wT.entries();
        let rT = !1,
          oT = 0;
        for (;
          (YT = dT.next()) && !YT.done;) {
          if (yT[oT]) {
            oT++;
            continue
          }
          const dT = xT.value,
            VT = YT.value;
          if (NT.equals(dT[0], VT[0], GT, oT, TT, wT, NT) && NT.equals(dT[1], VT[1], dT[0], VT[0], TT, wT, NT)) {
            rT = yT[oT] = !0;
            break
          }
          oT++
        }
        if (!rT) return !1;
        GT++
      }
      return !0
    }
    const kT = WT;

    function XT(TT, wT, NT) {
      const dT = FT(TT);
      let yT = dT.length;
      if (FT(wT).length !== yT) return !1;
      for (; yT-- > 0;)
        if (!ET(TT, wT, NT, dT[yT])) return !1;
      return !0
    }

    function UT(TT, wT, NT) {
      const dT = hT(TT);
      let yT, rT, xT, YT = dT.length;
      if (hT(wT).length !== YT) return !1;
      for (; YT-- > 0;) {
        if (yT = dT[YT], !ET(TT, wT, NT, yT)) return !1;
        if (rT = BT(TT, yT), xT = BT(wT, yT), (rT || xT) && (!rT || !xT || rT.configurable !== xT.configurable || rT.enumerable !== xT.enumerable || rT.writable !== xT.writable)) return !1
      }
      return !0
    }

    function lT(TT, wT) {
      return WT(TT.valueOf(), wT.valueOf())
    }

    function bT(TT, wT) {
      return TT.source === wT.source && TT.flags === wT.flags
    }

    function gT(TT, wT, NT) {
      const dT = TT.size;
      if (dT !== wT.size) return !1;
      if (!dT) return !0;
      const yT = new Array(dT),
        rT = TT.values();
      let xT, YT;
      for (;
        (xT = rT.next()) && !xT.done;) {
        const dT = wT.values();
        let rT = !1,
          GT = 0;
        for (;
          (YT = dT.next()) && !YT.done;) {
          if (!yT[GT] && NT.equals(xT.value, YT.value, xT.value, YT.value, TT, wT, NT)) {
            rT = yT[GT] = !0;
            break
          }
          GT++
        }
        if (!rT) return !1
      }
      return !0
    }

    function eT(TT, wT) {
      let NT = TT.byteLength;
      if (wT.byteLength !== NT || TT.byteOffset !== wT.byteOffset) return !1;
      for (; NT-- > 0;)
        if (TT[NT] !== wT[NT]) return !1;
      return !0
    }

    function LT(TT, wT) {
      return TT.hostname === wT.hostname && TT.pathname === wT.pathname && TT.protocol === wT.protocol && TT.port === wT.port && TT.hash === wT.hash && TT.username === wT.username && TT.password === wT.password
    }

    function ET(TT, wT, NT, dT) {
      return !("_owner" !== dT && "__o" !== dT && "__v" !== dT || !TT.$$typeof && !wT.$$typeof) || mT(wT, dT) && NT.equals(TT[dT], wT[dT], dT, dT, TT, wT, NT)
    }
    const iT = {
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
      cT = Object.prototype.toString;

    function KT(TT) {
      let {
        areArrayBuffersEqual: wT,
        areArraysEqual: NT,
        areDataViewsEqual: dT,
        areDatesEqual: yT,
        areErrorsEqual: rT,
        areFunctionsEqual: xT,
        areMapsEqual: YT,
        areNumbersEqual: GT,
        areObjectsEqual: oT,
        arePrimitiveWrappersEqual: VT,
        areRegExpsEqual: hT,
        areSetsEqual: mT,
        areTypedArraysEqual: WT,
        areUrlsEqual: BT,
        unknownTagComparators: FT
      } = TT;
      return function(TT, RT, ST) {
        if (TT === RT) return !0;
        if (null == TT || null == RT) return !1;
        const AT = typeof TT;
        if (AT !== typeof RT) return !1;
        if ("object" !== AT) return "number" === AT ? GT(TT, RT, ST) : "function" === AT && xT(TT, RT, ST);
        const DT = TT.constructor;
        if (DT !== RT.constructor) return !1;
        if (DT === Object) return oT(TT, RT, ST);
        if (Array.isArray(TT)) return NT(TT, RT, ST);
        if (DT === Date) return yT(TT, RT, ST);
        if (DT === RegExp) return hT(TT, RT, ST);
        if (DT === Map) return YT(TT, RT, ST);
        if (DT === Set) return mT(TT, RT, ST);
        const MT = cT.call(TT);
        if ("[object Date]" === MT) return yT(TT, RT, ST);
        if ("[object RegExp]" === MT) return hT(TT, RT, ST);
        if ("[object Map]" === MT) return YT(TT, RT, ST);
        if ("[object Set]" === MT) return mT(TT, RT, ST);
        if ("[object Object]" === MT) return "function" !== typeof TT.then && "function" !== typeof RT.then && oT(TT, RT, ST);
        if ("[object URL]" === MT) return BT(TT, RT, ST);
        if ("[object Error]" === MT) return rT(TT, RT, ST);
        if ("[object Arguments]" === MT) return oT(TT, RT, ST);
        if (iT[MT]) return WT(TT, RT, ST);
        if ("[object ArrayBuffer]" === MT) return wT(TT, RT, ST);
        if ("[object DataView]" === MT) return dT(TT, RT, ST);
        if ("[object Boolean]" === MT || "[object Number]" === MT || "[object String]" === MT) return VT(TT, RT, ST);
        if (FT) {
          let wT = FT[MT];
          if (!wT) {
            const NT = null != (uT = TT) ? uT[Symbol.toStringTag] : void 0;
            NT && (wT = FT[NT])
          }
          if (wT) return wT(TT, RT, ST)
        }
        var uT;
        return !1
      }
    }
    const jT = PT();
    PT({
      strict: !0
    }), PT({
      circular: !0
    }), PT({
      circular: !0,
      strict: !0
    }), PT({
      createInternalComparator: () => WT
    }), PT({
      strict: !0,
      createInternalComparator: () => WT
    }), PT({
      circular: !0,
      createInternalComparator: () => WT
    }), PT({
      circular: !0,
      createInternalComparator: () => WT,
      strict: !0
    });

    function PT() {
      let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        circular: wT = !1,
        createInternalComparator: NT,
        createState: dT,
        strict: yT = !1
      } = TT, rT = function(TT) {
        let {
          circular: wT,
          createCustomConfig: NT,
          strict: dT
        } = TT, yT = {
          areArrayBuffersEqual: RT,
          areArraysEqual: dT ? UT : ST,
          areDataViewsEqual: AT,
          areDatesEqual: DT,
          areErrorsEqual: MT,
          areFunctionsEqual: uT,
          areMapsEqual: dT ? oT(fT, UT) : fT,
          areNumbersEqual: kT,
          areObjectsEqual: dT ? UT : XT,
          arePrimitiveWrappersEqual: lT,
          areRegExpsEqual: bT,
          areSetsEqual: dT ? oT(gT, UT) : gT,
          areTypedArraysEqual: dT ? oT(eT, UT) : eT,
          areUrlsEqual: LT,
          unknownTagComparators: void 0
        };
        if (NT && (yT = Object.assign({}, yT, NT(yT))), wT) {
          const TT = VT(yT.areArraysEqual),
            wT = VT(yT.areMapsEqual),
            NT = VT(yT.areObjectsEqual),
            dT = VT(yT.areSetsEqual);
          yT = Object.assign({}, yT, {
            areArraysEqual: TT,
            areMapsEqual: wT,
            areObjectsEqual: NT,
            areSetsEqual: dT
          })
        }
        return yT
      }(TT), xT = KT(rT);
      var YT;
      return function(TT) {
        let {
          circular: wT,
          comparator: NT,
          createState: dT,
          equals: yT,
          strict: rT
        } = TT;
        if (dT) return function(TT, xT) {
          const {
            cache: YT = (wT ? new WeakMap : void 0),
            meta: GT
          } = dT();
          return NT(TT, xT, {
            cache: YT,
            equals: yT,
            meta: GT,
            strict: rT
          })
        };
        if (wT) return function(TT, wT) {
          return NT(TT, wT, {
            cache: new WeakMap,
            equals: yT,
            meta: void 0,
            strict: rT
          })
        };
        const xT = {
          cache: void 0,
          equals: yT,
          meta: void 0,
          strict: rT
        };
        return function(TT, wT) {
          return NT(TT, wT, xT)
        }
      }({
        circular: wT,
        comparator: xT,
        createState: dT,
        equals: NT ? NT(xT) : (YT = xT, function(TT, wT, NT, dT, yT, rT, xT) {
          return YT(TT, wT, xT)
        }),
        strict: yT
      })
    }

    function qT(TT) {
      var wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        NT = -1;
      requestAnimationFrame((function dT(yT) {
        NT < 0 && (NT = yT), yT - NT > wT ? (TT(yT), NT = -1) : function(TT) {
          "undefined" !== typeof requestAnimationFrame && requestAnimationFrame(TT)
        }(dT)
      }))
    }

    function zT(TT) {
      return zT = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(TT) {
        return typeof TT
      } : function(TT) {
        return TT && "function" == typeof Symbol && TT.constructor === Symbol && TT !== Symbol.prototype ? "symbol" : typeof TT
      }, zT(TT)
    }

    function sT(TT) {
      return function(TT) {
        if (Array.isArray(TT)) return TT
      }(TT) || function(TT) {
        if ("undefined" !== typeof Symbol && null != TT[Symbol.iterator] || null != TT["@@iterator"]) return Array.from(TT)
      }(TT) || function(TT, wT) {
        if (!TT) return;
        if ("string" === typeof TT) return aT(TT, wT);
        var NT = Object.prototype.toString.call(TT).slice(8, -1);
        "Object" === NT && TT.constructor && (NT = TT.constructor.name);
        if ("Map" === NT || "Set" === NT) return Array.from(TT);
        if ("Arguments" === NT || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(NT)) return aT(TT, wT)
      }(TT) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function aT(TT, wT) {
      (null == wT || wT > TT.length) && (wT = TT.length);
      for (var NT = 0, dT = new Array(wT); NT < wT; NT++) dT[NT] = TT[NT];
      return dT
    }

    function pT() {
      var TT = function() {
          return null
        },
        wT = !1,
        NT = function NT(dT) {
          if (!wT) {
            if (Array.isArray(dT)) {
              if (!dT.length) return;
              var yT = sT(dT),
                rT = yT[0],
                xT = yT.slice(1);
              return "number" === typeof rT ? void qT(NT.bind(null, xT), rT) : (NT(rT), void qT(NT.bind(null, xT)))
            }
            "object" === zT(dT) && TT(dT), "function" === typeof dT && dT()
          }
        };
      return {
        stop: function() {
          wT = !0
        },
        start: function(TT) {
          wT = !1, NT(TT)
        },
        subscribe: function(wT) {
          return TT = wT,
            function() {
              TT = function() {
                return null
              }
            }
        }
      }
    }

    function nT(TT) {
      return nT = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(TT) {
        return typeof TT
      } : function(TT) {
        return TT && "function" == typeof Symbol && TT.constructor === Symbol && TT !== Symbol.prototype ? "symbol" : typeof TT
      }, nT(TT)
    }

    function vT(TT, wT) {
      var NT = Object.keys(TT);
      if (Object.getOwnPropertySymbols) {
        var dT = Object.getOwnPropertySymbols(TT);
        wT && (dT = dT.filter((function(wT) {
          return Object.getOwnPropertyDescriptor(TT, wT).enumerable
        }))), NT.push.apply(NT, dT)
      }
      return NT
    }

    function JT(TT) {
      for (var wT = 1; wT < arguments.length; wT++) {
        var NT = null != arguments[wT] ? arguments[wT] : {};
        wT % 2 ? vT(Object(NT), !0).forEach((function(wT) {
          OT(TT, wT, NT[wT])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(TT, Object.getOwnPropertyDescriptors(NT)) : vT(Object(NT)).forEach((function(wT) {
          Object.defineProperty(TT, wT, Object.getOwnPropertyDescriptor(NT, wT))
        }))
      }
      return TT
    }

    function OT(TT, wT, NT) {
      return (wT = function(TT) {
        var wT = function(TT, wT) {
          if ("object" !== nT(TT) || null === TT) return TT;
          var NT = TT[Symbol.toPrimitive];
          if (void 0 !== NT) {
            var dT = NT.call(TT, wT || "default");
            if ("object" !== nT(dT)) return dT;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === wT ? String : Number)(TT)
        }(TT, "string");
        return "symbol" === nT(wT) ? wT : String(wT)
      }(wT)) in TT ? Object.defineProperty(TT, wT, {
        value: NT,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : TT[wT] = NT, TT
    }
    var CT = function(TT) {
        return TT
      },
      ZT = function(TT, wT) {
        return Object.keys(wT).reduce((function(NT, dT) {
          return JT(JT({}, NT), {}, OT({}, dT, TT(dT, wT[dT])))
        }), {})
      },
      IT = function(TT, wT, NT) {
        return TT.map((function(TT) {
          return "".concat((dT = TT, dT.replace(/([A-Z])/g, (function(TT) {
            return "-".concat(TT.toLowerCase())
          }))), " ").concat(wT, "ms ").concat(NT);
          var dT
        })).join(",")
      };

    function tT(TT, wT) {
      return function(TT) {
        if (Array.isArray(TT)) return TT
      }(TT) || function(TT, wT) {
        var NT = null == TT ? null : "undefined" != typeof Symbol && TT[Symbol.iterator] || TT["@@iterator"];
        if (null != NT) {
          var dT, yT, rT, xT, YT = [],
            GT = !0,
            oT = !1;
          try {
            if (rT = (NT = NT.call(TT)).next, 0 === wT) {
              if (Object(NT) !== NT) return;
              GT = !1
            } else
              for (; !(GT = (dT = rT.call(NT)).done) && (YT.push(dT.value), YT.length !== wT); GT = !0);
          } catch (TT) {
            oT = !0, yT = TT
          } finally {
            try {
              if (!GT && null != NT.return && (xT = NT.return(), Object(xT) !== xT)) return
            } finally {
              if (oT) throw yT
            }
          }
          return YT
        }
      }(TT, wT) || HT(TT, wT) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function QT(TT) {
      return function(TT) {
        if (Array.isArray(TT)) return Tw(TT)
      }(TT) || function(TT) {
        if ("undefined" !== typeof Symbol && null != TT[Symbol.iterator] || null != TT["@@iterator"]) return Array.from(TT)
      }(TT) || HT(TT) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function HT(TT, wT) {
      if (TT) {
        if ("string" === typeof TT) return Tw(TT, wT);
        var NT = Object.prototype.toString.call(TT).slice(8, -1);
        return "Object" === NT && TT.constructor && (NT = TT.constructor.name), "Map" === NT || "Set" === NT ? Array.from(TT) : "Arguments" === NT || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(NT) ? Tw(TT, wT) : void 0
      }
    }

    function Tw(TT, wT) {
      (null == wT || wT > TT.length) && (wT = TT.length);
      for (var NT = 0, dT = new Array(wT); NT < wT; NT++) dT[NT] = TT[NT];
      return dT
    }
    var ww = 1e-4,
      Nw = function(TT, wT) {
        return [0, 3 * TT, 3 * wT - 6 * TT, 3 * TT - 3 * wT + 1]
      },
      dw = function(TT, wT) {
        return TT.map((function(TT, NT) {
          return TT * Math.pow(wT, NT)
        })).reduce((function(TT, wT) {
          return TT + wT
        }))
      },
      yw = function(TT, wT) {
        return function(NT) {
          var dT = Nw(TT, wT);
          return dw(dT, NT)
        }
      },
      rw = function() {
        for (var TT = arguments.length, wT = new Array(TT), NT = 0; NT < TT; NT++) wT[NT] = arguments[NT];
        var dT = wT[0],
          yT = wT[1],
          rT = wT[2],
          xT = wT[3];
        if (1 === wT.length) switch (wT[0]) {
          case "linear":
            dT = 0, yT = 0, rT = 1, xT = 1;
            break;
          case "ease":
            dT = .25, yT = .1, rT = .25, xT = 1;
            break;
          case "ease-in":
            dT = .42, yT = 0, rT = 1, xT = 1;
            break;
          case "ease-out":
            dT = .42, yT = 0, rT = .58, xT = 1;
            break;
          case "ease-in-out":
            dT = 0, yT = 0, rT = .58, xT = 1;
            break;
          default:
            var YT = wT[0].split("(");
            if ("cubic-bezier" === YT[0] && 4 === YT[1].split(")")[0].split(",").length) {
              var GT = tT(YT[1].split(")")[0].split(",").map((function(TT) {
                return parseFloat(TT)
              })), 4);
              dT = GT[0], yT = GT[1], rT = GT[2], xT = GT[3]
            }
        } [dT, rT, yT, xT].every((function(TT) {
          return "number" === typeof TT && TT >= 0 && TT <= 1
        }));
        var oT, VT, hT = yw(dT, rT),
          mT = yw(yT, xT),
          WT = (oT = dT, VT = rT, function(TT) {
            var wT = Nw(oT, VT),
              NT = [].concat(QT(wT.map((function(TT, wT) {
                return TT * wT
              })).slice(1)), [0]);
            return dw(NT, TT)
          }),
          BT = function(TT) {
            for (var wT, NT = TT > 1 ? 1 : TT, dT = NT, yT = 0; yT < 8; ++yT) {
              var rT = hT(dT) - NT,
                xT = WT(dT);
              if (Math.abs(rT - NT) < ww || xT < ww) return mT(dT);
              dT = (wT = dT - rT / xT) > 1 ? 1 : wT < 0 ? 0 : wT
            }
            return mT(dT)
          };
        return BT.isStepper = !1, BT
      },
      xw = function() {
        for (var TT = arguments.length, wT = new Array(TT), NT = 0; NT < TT; NT++) wT[NT] = arguments[NT];
        var dT = wT[0];
        if ("string" === typeof dT) switch (dT) {
          case "ease":
          case "ease-in-out":
          case "ease-out":
          case "ease-in":
          case "linear":
            return rw(dT);
          case "spring":
            return function() {
              var TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                wT = TT.stiff,
                NT = void 0 === wT ? 100 : wT,
                dT = TT.damping,
                yT = void 0 === dT ? 8 : dT,
                rT = TT.dt,
                xT = void 0 === rT ? 17 : rT,
                YT = function(TT, wT, dT) {
                  var rT = dT + (-(TT - wT) * NT - dT * yT) * xT / 1e3,
                    YT = dT * xT / 1e3 + TT;
                  return Math.abs(YT - wT) < ww && Math.abs(rT) < ww ? [wT, 0] : [YT, rT]
                };
              return YT.isStepper = !0, YT.dt = xT, YT
            }();
          default:
            if ("cubic-bezier" === dT.split("(")[0]) return rw(dT)
        }
        return "function" === typeof dT ? dT : null
      };

    function Yw(TT) {
      return Yw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(TT) {
        return typeof TT
      } : function(TT) {
        return TT && "function" == typeof Symbol && TT.constructor === Symbol && TT !== Symbol.prototype ? "symbol" : typeof TT
      }, Yw(TT)
    }

    function Gw(TT) {
      return function(TT) {
        if (Array.isArray(TT)) return Bw(TT)
      }(TT) || function(TT) {
        if ("undefined" !== typeof Symbol && null != TT[Symbol.iterator] || null != TT["@@iterator"]) return Array.from(TT)
      }(TT) || Ww(TT) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function ow(TT, wT) {
      var NT = Object.keys(TT);
      if (Object.getOwnPropertySymbols) {
        var dT = Object.getOwnPropertySymbols(TT);
        wT && (dT = dT.filter((function(wT) {
          return Object.getOwnPropertyDescriptor(TT, wT).enumerable
        }))), NT.push.apply(NT, dT)
      }
      return NT
    }

    function Vw(TT) {
      for (var wT = 1; wT < arguments.length; wT++) {
        var NT = null != arguments[wT] ? arguments[wT] : {};
        wT % 2 ? ow(Object(NT), !0).forEach((function(wT) {
          hw(TT, wT, NT[wT])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(TT, Object.getOwnPropertyDescriptors(NT)) : ow(Object(NT)).forEach((function(wT) {
          Object.defineProperty(TT, wT, Object.getOwnPropertyDescriptor(NT, wT))
        }))
      }
      return TT
    }

    function hw(TT, wT, NT) {
      return (wT = function(TT) {
        var wT = function(TT, wT) {
          if ("object" !== Yw(TT) || null === TT) return TT;
          var NT = TT[Symbol.toPrimitive];
          if (void 0 !== NT) {
            var dT = NT.call(TT, wT || "default");
            if ("object" !== Yw(dT)) return dT;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === wT ? String : Number)(TT)
        }(TT, "string");
        return "symbol" === Yw(wT) ? wT : String(wT)
      }(wT)) in TT ? Object.defineProperty(TT, wT, {
        value: NT,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : TT[wT] = NT, TT
    }

    function mw(TT, wT) {
      return function(TT) {
        if (Array.isArray(TT)) return TT
      }(TT) || function(TT, wT) {
        var NT = null == TT ? null : "undefined" != typeof Symbol && TT[Symbol.iterator] || TT["@@iterator"];
        if (null != NT) {
          var dT, yT, rT, xT, YT = [],
            GT = !0,
            oT = !1;
          try {
            if (rT = (NT = NT.call(TT)).next, 0 === wT) {
              if (Object(NT) !== NT) return;
              GT = !1
            } else
              for (; !(GT = (dT = rT.call(NT)).done) && (YT.push(dT.value), YT.length !== wT); GT = !0);
          } catch (TT) {
            oT = !0, yT = TT
          } finally {
            try {
              if (!GT && null != NT.return && (xT = NT.return(), Object(xT) !== xT)) return
            } finally {
              if (oT) throw yT
            }
          }
          return YT
        }
      }(TT, wT) || Ww(TT, wT) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Ww(TT, wT) {
      if (TT) {
        if ("string" === typeof TT) return Bw(TT, wT);
        var NT = Object.prototype.toString.call(TT).slice(8, -1);
        return "Object" === NT && TT.constructor && (NT = TT.constructor.name), "Map" === NT || "Set" === NT ? Array.from(TT) : "Arguments" === NT || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(NT) ? Bw(TT, wT) : void 0
      }
    }

    function Bw(TT, wT) {
      (null == wT || wT > TT.length) && (wT = TT.length);
      for (var NT = 0, dT = new Array(wT); NT < wT; NT++) dT[NT] = TT[NT];
      return dT
    }
    var Fw = function(TT, wT, NT) {
        return TT + (wT - TT) * NT
      },
      Rw = function(TT) {
        return TT.from !== TT.to
      },
      Sw = function TT(wT, NT, dT) {
        var yT = ZT((function(TT, NT) {
          if (Rw(NT)) {
            var dT = mw(wT(NT.from, NT.to, NT.VR), 2),
              yT = dT[0],
              rT = dT[1];
            return Vw(Vw({}, NT), {}, {
              from: yT,
              VR: rT
            })
          }
          return NT
        }), NT);
        return dT < 1 ? ZT((function(TT, wT) {
          return Rw(wT) ? Vw(Vw({}, wT), {}, {
            VR: Fw(wT.VR, yT[TT].VR, dT),
            from: Fw(wT.from, yT[TT].from, dT)
          }) : wT
        }), NT) : TT(wT, yT, dT - 1)
      };
    const Aw = function(TT, wT, NT, dT, yT) {
      var rT, xT, YT, GT, oT = (rT = TT, xT = wT, [Object.keys(rT), Object.keys(xT)].reduce((function(TT, wT) {
          return TT.filter((function(TT) {
            return wT.includes(TT)
          }))
        }))),
        VT = oT.reduce((function(NT, dT) {
          return Vw(Vw({}, NT), {}, hw({}, dT, [TT[dT], wT[dT]]))
        }), {}),
        hT = oT.reduce((function(NT, dT) {
          return Vw(Vw({}, NT), {}, hw({}, dT, {
            from: TT[dT],
            VR: 0,
            to: wT[dT]
          }))
        }), {}),
        mT = -1,
        WT = function() {
          return null
        };
      return WT = NT.isStepper ? function(dT) {
          YT || (YT = dT);
          var rT = (dT - YT) / NT.dt;
          hT = Sw(NT, hT, rT), yT(Vw(Vw(Vw({}, TT), wT), ZT((function(TT, wT) {
            return wT.from
          }), hT))), YT = dT, Object.values(hT).filter(Rw).length && (mT = requestAnimationFrame(WT))
        } : function(rT) {
          GT || (GT = rT);
          var xT = (rT - GT) / dT,
            YT = ZT((function(TT, wT) {
              return Fw.apply(void 0, Gw(wT).concat([NT(xT)]))
            }), VT);
          if (yT(Vw(Vw(Vw({}, TT), wT), YT)), xT < 1) mT = requestAnimationFrame(WT);
          else {
            var oT = ZT((function(TT, wT) {
              return Fw.apply(void 0, Gw(wT).concat([NT(1)]))
            }), VT);
            yT(Vw(Vw(Vw({}, TT), wT), oT))
          }
        },
        function() {
          return requestAnimationFrame(WT),
            function() {
              cancelAnimationFrame(mT)
            }
        }
    };

    function Dw(TT) {
      return Dw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(TT) {
        return typeof TT
      } : function(TT) {
        return TT && "function" == typeof Symbol && TT.constructor === Symbol && TT !== Symbol.prototype ? "symbol" : typeof TT
      }, Dw(TT)
    }
    var Mw = ["children", "Jh", "duration", "attributeName", "easing", "isActive", "steps", "from", "to", "canBegin", "onAnimationEnd", "shouldReAnimate", "onAnimationReStart"];

    function uw(TT, wT) {
      if (null == TT) return {};
      var NT, dT, yT = function(TT, wT) {
        if (null == TT) return {};
        var NT, dT, yT = {},
          rT = Object.keys(TT);
        for (dT = 0; dT < rT.length; dT++) NT = rT[dT], wT.indexOf(NT) >= 0 || (yT[NT] = TT[NT]);
        return yT
      }(TT, wT);
      if (Object.getOwnPropertySymbols) {
        var rT = Object.getOwnPropertySymbols(TT);
        for (dT = 0; dT < rT.length; dT++) NT = rT[dT], wT.indexOf(NT) >= 0 || Object.prototype.propertyIsEnumerable.call(TT, NT) && (yT[NT] = TT[NT])
      }
      return yT
    }

    function fw(TT) {
      return function(TT) {
        if (Array.isArray(TT)) return kw(TT)
      }(TT) || function(TT) {
        if ("undefined" !== typeof Symbol && null != TT[Symbol.iterator] || null != TT["@@iterator"]) return Array.from(TT)
      }(TT) || function(TT, wT) {
        if (!TT) return;
        if ("string" === typeof TT) return kw(TT, wT);
        var NT = Object.prototype.toString.call(TT).slice(8, -1);
        "Object" === NT && TT.constructor && (NT = TT.constructor.name);
        if ("Map" === NT || "Set" === NT) return Array.from(TT);
        if ("Arguments" === NT || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(NT)) return kw(TT, wT)
      }(TT) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function kw(TT, wT) {
      (null == wT || wT > TT.length) && (wT = TT.length);
      for (var NT = 0, dT = new Array(wT); NT < wT; NT++) dT[NT] = TT[NT];
      return dT
    }

    function Xw(TT, wT) {
      var NT = Object.keys(TT);
      if (Object.getOwnPropertySymbols) {
        var dT = Object.getOwnPropertySymbols(TT);
        wT && (dT = dT.filter((function(wT) {
          return Object.getOwnPropertyDescriptor(TT, wT).enumerable
        }))), NT.push.apply(NT, dT)
      }
      return NT
    }

    function Uw(TT) {
      for (var wT = 1; wT < arguments.length; wT++) {
        var NT = null != arguments[wT] ? arguments[wT] : {};
        wT % 2 ? Xw(Object(NT), !0).forEach((function(wT) {
          lw(TT, wT, NT[wT])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(TT, Object.getOwnPropertyDescriptors(NT)) : Xw(Object(NT)).forEach((function(wT) {
          Object.defineProperty(TT, wT, Object.getOwnPropertyDescriptor(NT, wT))
        }))
      }
      return TT
    }

    function lw(TT, wT, NT) {
      return (wT = gw(wT)) in TT ? Object.defineProperty(TT, wT, {
        value: NT,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : TT[wT] = NT, TT
    }

    function bw(TT, wT) {
      for (var NT = 0; NT < wT.length; NT++) {
        var dT = wT[NT];
        dT.enumerable = dT.enumerable || !1, dT.configurable = !0, "value" in dT && (dT.writable = !0), Object.defineProperty(TT, gw(dT.key), dT)
      }
    }

    function gw(TT) {
      var wT = function(TT, wT) {
        if ("object" !== Dw(TT) || null === TT) return TT;
        var NT = TT[Symbol.toPrimitive];
        if (void 0 !== NT) {
          var dT = NT.call(TT, wT || "default");
          if ("object" !== Dw(dT)) return dT;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === wT ? String : Number)(TT)
      }(TT, "string");
      return "symbol" === Dw(wT) ? wT : String(wT)
    }

    function ew(TT, wT) {
      return ew = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(TT, wT) {
        return TT.__proto__ = wT, TT
      }, ew(TT, wT)
    }

    function Lw(TT) {
      var wT = function() {
        if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" === typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
        } catch (TT) {
          return !1
        }
      }();
      return function() {
        var NT, dT = Kw(TT);
        if (wT) {
          var yT = Kw(this).constructor;
          NT = Reflect.construct(dT, arguments, yT)
        } else NT = dT.apply(this, arguments);
        return Ew(this, NT)
      }
    }

    function Ew(TT, wT) {
      if (wT && ("object" === Dw(wT) || "function" === typeof wT)) return wT;
      if (void 0 !== wT) throw new TypeError("Derived constructors may only return object or undefined");
      return iw(TT)
    }

    function iw(TT) {
      if (void 0 === TT) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return TT
    }

    function Kw(TT) {
      return Kw = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(TT) {
        return TT.__proto__ || Object.getPrototypeOf(TT)
      }, Kw(TT)
    }
    var jw = function(TT) {
      ! function(TT, wT) {
        if ("function" !== typeof wT && null !== wT) throw new TypeError("Super expression must either be null or a function");
        TT.prototype = Object.create(wT && wT.prototype, {
          constructor: {
            value: TT,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(TT, "prototype", {
          writable: !1
        }), wT && ew(TT, wT)
      }(xT, TT);
      var wT, NT, yT, rT = Lw(xT);

      function xT(TT, wT) {
        var NT;
        ! function(TT, wT) {
          if (!(TT instanceof wT)) throw new TypeError("Cannot call a class as a function")
        }(this, xT);
        var dT = (NT = rT.call(this, TT, wT)).props,
          yT = dT.isActive,
          YT = dT.attributeName,
          GT = dT.from,
          oT = dT.to,
          VT = dT.steps,
          hT = dT.children,
          mT = dT.duration;
        if (NT.handleStyleChange = NT.handleStyleChange.bind(iw(NT)), NT.changeStyle = NT.changeStyle.bind(iw(NT)), !yT || mT <= 0) return NT.state = {
          style: {}
        }, "function" === typeof hT && (NT.state = {
          style: oT
        }), Ew(NT);
        if (VT && VT.length) NT.state = {
          style: VT[0].style
        };
        else if (GT) {
          if ("function" === typeof hT) return NT.state = {
            style: GT
          }, Ew(NT);
          NT.state = {
            style: YT ? lw({}, YT, GT) : GT
          }
        } else NT.state = {
          style: {}
        };
        return NT
      }
      return wT = xT, (NT = [{
        key: "componentDidMount",
        value: function() {
          var TT = this.props,
            wT = TT.isActive,
            NT = TT.canBegin;
          this.mounted = !0, wT && NT && this.runAnimation(this.props)
        }
      }, {
        key: "componentDidUpdate",
        value: function(TT) {
          var wT = this.props,
            NT = wT.isActive,
            dT = wT.canBegin,
            yT = wT.attributeName,
            rT = wT.shouldReAnimate,
            xT = wT.to,
            YT = wT.from,
            GT = this.state.style;
          if (dT)
            if (NT) {
              if (!(jT(TT.to, xT) && TT.canBegin && TT.isActive)) {
                var oT = !TT.canBegin || !TT.isActive;
                this.manager && this.manager.stop(), this.stopJSAnimation && this.stopJSAnimation();
                var VT = oT || rT ? YT : TT.to;
                if (this.state && GT) {
                  var hT = {
                    style: yT ? lw({}, yT, VT) : VT
                  };
                  (yT && GT[yT] !== VT || !yT && GT !== VT) && this.setState(hT)
                }
                this.runAnimation(Uw(Uw({}, this.props), {}, {
                  from: VT,
                  Jh: 0
                }))
              }
            } else {
              var mT = {
                style: yT ? lw({}, yT, xT) : xT
              };
              this.state && GT && (yT && GT[yT] !== xT || !yT && GT !== xT) && this.setState(mT)
            }
        }
      }, {
        key: "componentWillUnmount",
        value: function() {
          this.mounted = !1;
          var TT = this.props.onAnimationEnd;
          this.unSubscribe && this.unSubscribe(), this.manager && (this.manager.stop(), this.manager = null), this.stopJSAnimation && this.stopJSAnimation(), TT && TT()
        }
      }, {
        key: "handleStyleChange",
        value: function(TT) {
          this.changeStyle(TT)
        }
      }, {
        key: "changeStyle",
        value: function(TT) {
          this.mounted && this.setState({
            style: TT
          })
        }
      }, {
        key: "runJSAnimation",
        value: function(TT) {
          var wT = this,
            NT = TT.from,
            dT = TT.to,
            yT = TT.duration,
            rT = TT.easing,
            xT = TT.Jh,
            YT = TT.onAnimationEnd,
            GT = TT.onAnimationStart,
            oT = Aw(NT, dT, xw(rT), yT, this.changeStyle);
          this.manager.start([GT, xT, function() {
            wT.stopJSAnimation = oT()
          }, yT, YT])
        }
      }, {
        key: "runStepAnimation",
        value: function(TT) {
          var wT = this,
            NT = TT.steps,
            dT = TT.Jh,
            yT = TT.onAnimationStart,
            rT = NT[0],
            xT = rT.style,
            YT = rT.duration,
            GT = void 0 === YT ? 0 : YT;
          return this.manager.start([yT].concat(fw(NT.reduce((function(TT, dT, yT) {
            if (0 === yT) return TT;
            var rT = dT.duration,
              xT = dT.easing,
              YT = void 0 === xT ? "ease" : xT,
              GT = dT.style,
              oT = dT.properties,
              VT = dT.onAnimationEnd,
              hT = yT > 0 ? NT[yT - 1] : dT,
              mT = oT || Object.keys(GT);
            if ("function" === typeof YT || "spring" === YT) return [].concat(fw(TT), [wT.runJSAnimation.bind(wT, {
              from: hT.style,
              to: GT,
              duration: rT,
              easing: YT
            }), rT]);
            var WT = IT(mT, rT, YT),
              BT = Uw(Uw(Uw({}, hT.style), GT), {}, {
                transition: WT
              });
            return [].concat(fw(TT), [BT, rT, VT]).filter(CT)
          }), [xT, Math.max(GT, dT)])), [TT.onAnimationEnd]))
        }
      }, {
        key: "runAnimation",
        value: function(TT) {
          this.manager || (this.manager = pT());
          var wT = TT.Jh,
            NT = TT.duration,
            dT = TT.attributeName,
            yT = TT.to,
            rT = TT.easing,
            xT = TT.onAnimationStart,
            YT = TT.onAnimationEnd,
            GT = TT.steps,
            oT = TT.children,
            VT = this.manager;
          if (this.unSubscribe = VT.subscribe(this.handleStyleChange), "function" !== typeof rT && "function" !== typeof oT && "spring" !== rT)
            if (GT.length > 1) this.runStepAnimation(TT);
            else {
              var hT = dT ? lw({}, dT, yT) : yT,
                mT = IT(Object.keys(hT), NT, rT);
              VT.start([xT, wT, Uw(Uw({}, hT), {}, {
                transition: mT
              }), NT, YT])
            }
          else this.runJSAnimation(TT)
        }
      }, {
        key: "render",
        value: function() {
          var TT = this.props,
            wT = TT.children,
            NT = (TT.Jh, TT.duration),
            yT = (TT.attributeName, TT.easing, TT.isActive),
            rT = (TT.steps, TT.from, TT.to, TT.canBegin, TT.onAnimationEnd, TT.shouldReAnimate, TT.onAnimationReStart, uw(TT, Mw)),
            xT = dT.Children.count(wT),
            YT = this.state.style;
          if ("function" === typeof wT) return wT(YT);
          if (!yT || 0 === xT || NT <= 0) return wT;
          var GT = function(TT) {
            var wT = TT.props,
              NT = wT.style,
              yT = void 0 === NT ? {} : NT,
              xT = wT.className;
            return (0, dT.cloneElement)(TT, Uw(Uw({}, rT), {}, {
              style: Uw(Uw({}, yT), YT),
              className: xT
            }))
          };
          return 1 === xT ? GT(dT.Children.only(wT)) : dT.createElement("div", null, dT.Children.map(wT, (function(TT) {
            return GT(TT)
          })))
        }
      }]) && bw(wT.prototype, NT), yT && bw(wT, yT), Object.defineProperty(wT, "prototype", {
        writable: !1
      }), xT
    }(dT.PureComponent);
    jw.displayName = "Animate", jw.defaultProps = {
      Jh: 0,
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
    }, jw.propTypes = {
      from: rT().oneOfType([rT().object, rT().string]),
      to: rT().oneOfType([rT().object, rT().string]),
      attributeName: rT().string,
      duration: rT().number,
      Jh: rT().number,
      easing: rT().oneOfType([rT().string, rT().func]),
      steps: rT().arrayOf(rT().shape({
        duration: rT().number.isRequired,
        style: rT().object.isRequired,
        easing: rT().oneOfType([rT().oneOf(["ease", "ease-in", "ease-out", "ease-in-out", "linear"]), rT().func]),
        properties: rT().arrayOf("string"),
        onAnimationEnd: rT().func
      })),
      children: rT().oneOfType([rT().node, rT().func]),
      isActive: rT().bool,
      canBegin: rT().bool,
      onAnimationEnd: rT().func,
      shouldReAnimate: rT().bool,
      onAnimationStart: rT().func,
      onAnimationReStart: rT().func
    };
    const Pw = jw
  },
  8732: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => sT
    });
    var dT, yT = NT(78),
      rT = NT(7505),
      xT = NT(8515),
      YT = NT(7698),
      GT = NT.n(YT),
      oT = NT(8552),
      VT = NT.n(oT),
      hT = NT(7834),
      mT = NT.n(hT),
      WT = NT(7616),
      BT = NT.n(WT),
      FT = NT(8573),
      RT = NT.n(FT),
      ST = NT(8730),
      AT = NT(8505),
      DT = NT(8358),
      MT = NT(8650),
      uT = NT(8365),
      fT = NT(7602),
      kT = NT(8534),
      XT = NT(7848),
      UT = ["layout", "type", "stroke", "connectNulls", "isRange", "ref"],
      lT = ["key"];

    function bT(TT) {
      return bT = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(TT) {
        return typeof TT
      } : function(TT) {
        return TT && "function" == typeof Symbol && TT.constructor === Symbol && TT !== Symbol.prototype ? "symbol" : typeof TT
      }, bT(TT)
    }

    function gT(TT, wT) {
      if (null == TT) return {};
      var NT, dT, yT = function(TT, wT) {
        if (null == TT) return {};
        var NT = {};
        for (var dT in TT)
          if (Object.prototype.hasOwnProperty.call(TT, dT)) {
            if (wT.indexOf(dT) >= 0) continue;
            NT[dT] = TT[dT]
          } return NT
      }(TT, wT);
      if (Object.getOwnPropertySymbols) {
        var rT = Object.getOwnPropertySymbols(TT);
        for (dT = 0; dT < rT.length; dT++) NT = rT[dT], wT.indexOf(NT) >= 0 || Object.prototype.propertyIsEnumerable.call(TT, NT) && (yT[NT] = TT[NT])
      }
      return yT
    }

    function eT() {
      return eT = Object.assign ? Object.assign.bind() : function(TT) {
        for (var wT = 1; wT < arguments.length; wT++) {
          var NT = arguments[wT];
          for (var dT in NT) Object.prototype.hasOwnProperty.call(NT, dT) && (TT[dT] = NT[dT])
        }
        return TT
      }, eT.apply(this, arguments)
    }

    function LT(TT, wT) {
      var NT = Object.keys(TT);
      if (Object.getOwnPropertySymbols) {
        var dT = Object.getOwnPropertySymbols(TT);
        wT && (dT = dT.filter((function(wT) {
          return Object.getOwnPropertyDescriptor(TT, wT).enumerable
        }))), NT.push.apply(NT, dT)
      }
      return NT
    }

    function ET(TT) {
      for (var wT = 1; wT < arguments.length; wT++) {
        var NT = null != arguments[wT] ? arguments[wT] : {};
        wT % 2 ? LT(Object(NT), !0).forEach((function(wT) {
          qT(TT, wT, NT[wT])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(TT, Object.getOwnPropertyDescriptors(NT)) : LT(Object(NT)).forEach((function(wT) {
          Object.defineProperty(TT, wT, Object.getOwnPropertyDescriptor(NT, wT))
        }))
      }
      return TT
    }

    function iT(TT, wT) {
      for (var NT = 0; NT < wT.length; NT++) {
        var dT = wT[NT];
        dT.enumerable = dT.enumerable || !1, dT.configurable = !0, "value" in dT && (dT.writable = !0), Object.defineProperty(TT, zT(dT.key), dT)
      }
    }

    function cT(TT, wT, NT) {
      return wT = jT(wT),
        function(TT, wT) {
          if (wT && ("object" === bT(wT) || "function" === typeof wT)) return wT;
          if (void 0 !== wT) throw new TypeError("Derived constructors may only return object or undefined");
          return function(TT) {
            if (void 0 === TT) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return TT
          }(TT)
        }(TT, KT() ? Reflect.construct(wT, NT || [], jT(TT).constructor) : wT.apply(TT, NT))
    }

    function KT() {
      try {
        var TT = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (TT) {}
      return (KT = function() {
        return !!TT
      })()
    }

    function jT(TT) {
      return jT = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(TT) {
        return TT.__proto__ || Object.getPrototypeOf(TT)
      }, jT(TT)
    }

    function PT(TT, wT) {
      return PT = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(TT, wT) {
        return TT.__proto__ = wT, TT
      }, PT(TT, wT)
    }

    function qT(TT, wT, NT) {
      return (wT = zT(wT)) in TT ? Object.defineProperty(TT, wT, {
        value: NT,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : TT[wT] = NT, TT
    }

    function zT(TT) {
      var wT = function(TT, wT) {
        if ("object" != bT(TT) || !TT) return TT;
        var NT = TT[Symbol.toPrimitive];
        if (void 0 !== NT) {
          var dT = NT.call(TT, wT || "default");
          if ("object" != bT(dT)) return dT;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === wT ? String : Number)(TT)
      }(TT, "string");
      return "symbol" == bT(wT) ? wT : wT + ""
    }
    var sT = function(TT) {
      function wT() {
        var TT;
        ! function(TT, wT) {
          if (!(TT instanceof wT)) throw new TypeError("Cannot call a class as a function")
        }(this, wT);
        for (var NT = arguments.length, dT = new Array(NT), yT = 0; yT < NT; yT++) dT[yT] = arguments[yT];
        return qT(TT = cT(this, wT, [].concat(dT)), "state", {
          isAnimationFinished: !0
        }), qT(TT, "id", (0, fT.I)("recharts-area-")), qT(TT, "handleAnimationEnd", (function() {
          var wT = TT.props.onAnimationEnd;
          TT.setState({
            isAnimationFinished: !0
          }), GT()(wT) && wT()
        })), qT(TT, "handleAnimationStart", (function() {
          var wT = TT.props.onAnimationStart;
          TT.setState({
            isAnimationFinished: !1
          }), GT()(wT) && wT()
        })), TT
      }
      return function(TT, wT) {
        if ("function" !== typeof wT && null !== wT) throw new TypeError("Super expression must either be null or a function");
        TT.prototype = Object.create(wT && wT.prototype, {
          constructor: {
            value: TT,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(TT, "prototype", {
          writable: !1
        }), wT && PT(TT, wT)
      }(wT, TT), NT = wT, dT = [{
        key: "renderDots",
        value: function(TT, NT, dT) {
          var rT = this.props.isAnimationActive,
            xT = this.state.isAnimationFinished;
          if (rT && !xT) return null;
          var YT = this.props,
            GT = YT.dot,
            oT = YT.points,
            VT = YT.dataKey,
            hT = (0, XT.e)(this.props, !1),
            mT = (0, XT.e)(GT, !0),
            WT = oT.map((function(TT, NT) {
              var dT = ET(ET(ET({
                key: "dot-".concat(NT),
                r: 3
              }, hT), mT), {}, {
                index: NT,
                cx: TT.x,
                cy: TT.y,
                dataKey: VT,
                value: TT.value,
                payload: TT.payload,
                points: oT
              });
              return wT.renderDotItem(GT, dT)
            })),
            BT = {
              clipPath: TT ? "url(#clipPath-".concat(NT ? "" : "dots-").concat(dT, ")") : null
            };
          return yT.createElement(DT.c, eT({
            className: "recharts-area-dots"
          }, BT), WT)
        }
      }, {
        key: "renderHorizontalRect",
        value: function(TT) {
          var wT = this.props,
            NT = wT.baseLine,
            dT = wT.points,
            rT = wT.strokeWidth,
            xT = dT[0].x,
            YT = dT[dT.length - 1].x,
            GT = TT * Math.abs(xT - YT),
            oT = VT()(dT.map((function(TT) {
              return TT.y || 0
            })));
          return (0, fT.x)(NT) && "number" === typeof NT ? oT = Math.max(NT, oT) : NT && Array.isArray(NT) && NT.length && (oT = Math.max(VT()(NT.map((function(TT) {
            return TT.y || 0
          }))), oT)), (0, fT.x)(oT) ? yT.createElement("rect", {
            x: xT < YT ? xT : xT - GT,
            y: 0,
            width: GT,
            height: Math.floor(oT + (rT ? parseInt("".concat(rT), 10) : 1))
          }) : null
        }
      }, {
        key: "renderVerticalRect",
        value: function(TT) {
          var wT = this.props,
            NT = wT.baseLine,
            dT = wT.points,
            rT = wT.strokeWidth,
            xT = dT[0].y,
            YT = dT[dT.length - 1].y,
            GT = TT * Math.abs(xT - YT),
            oT = VT()(dT.map((function(TT) {
              return TT.x || 0
            })));
          return (0, fT.x)(NT) && "number" === typeof NT ? oT = Math.max(NT, oT) : NT && Array.isArray(NT) && NT.length && (oT = Math.max(VT()(NT.map((function(TT) {
            return TT.x || 0
          }))), oT)), (0, fT.x)(oT) ? yT.createElement("rect", {
            x: 0,
            y: xT < YT ? xT : xT - GT,
            width: oT + (rT ? parseInt("".concat(rT), 10) : 1),
            height: Math.floor(GT)
          }) : null
        }
      }, {
        key: "renderClipRect",
        value: function(TT) {
          return "vertical" === this.props.layout ? this.renderVerticalRect(TT) : this.renderHorizontalRect(TT)
        }
      }, {
        key: "renderAreaStatically",
        value: function(TT, wT, NT, dT) {
          var rT = this.props,
            xT = rT.layout,
            YT = rT.type,
            GT = rT.stroke,
            oT = rT.connectNulls,
            VT = rT.isRange,
            hT = (rT.ref, gT(rT, UT));
          return yT.createElement(DT.c, {
            clipPath: NT ? "url(#clipPath-".concat(dT, ")") : null
          }, yT.createElement(ST.b, eT({}, (0, XT.e)(hT, !0), {
            points: TT,
            connectNulls: oT,
            type: YT,
            baseLine: wT,
            layout: xT,
            stroke: "none",
            className: "recharts-area-area"
          })), "none" !== GT && yT.createElement(ST.b, eT({}, (0, XT.e)(this.props, !1), {
            className: "recharts-area-curve",
            layout: xT,
            type: YT,
            connectNulls: oT,
            fill: "none",
            points: TT
          })), "none" !== GT && VT && yT.createElement(ST.b, eT({}, (0, XT.e)(this.props, !1), {
            className: "recharts-area-curve",
            layout: xT,
            type: YT,
            connectNulls: oT,
            fill: "none",
            points: wT
          })))
        }
      }, {
        key: "renderAreaWithAnimation",
        value: function(TT, wT) {
          var NT = this,
            dT = this.props,
            rT = dT.points,
            YT = dT.baseLine,
            GT = dT.isAnimationActive,
            oT = dT.animationBegin,
            VT = dT.animationDuration,
            hT = dT.animationEasing,
            WT = dT.animationId,
            FT = this.state,
            RT = FT.prevPoints,
            ST = FT.prevBaseLine;
          return yT.createElement(xT.d, {
            Jh: oT,
            duration: VT,
            isActive: GT,
            easing: hT,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "area-".concat(WT),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(dT) {
            var xT = dT.t;
            if (RT) {
              var GT, oT = RT.length / rT.length,
                VT = rT.map((function(TT, wT) {
                  var NT = Math.floor(wT * oT);
                  if (RT[NT]) {
                    var dT = RT[NT],
                      yT = (0, fT.r)(dT.x, TT.x),
                      rT = (0, fT.r)(dT.y, TT.y);
                    return ET(ET({}, TT), {}, {
                      x: yT(xT),
                      y: rT(xT)
                    })
                  }
                  return TT
                }));
              return GT = (0, fT.x)(YT) && "number" === typeof YT ? (0, fT.r)(ST, YT)(xT) : mT()(YT) || BT()(YT) ? (0, fT.r)(ST, 0)(xT) : YT.map((function(TT, wT) {
                var NT = Math.floor(wT * oT);
                if (ST[NT]) {
                  var dT = ST[NT],
                    yT = (0, fT.r)(dT.x, TT.x),
                    rT = (0, fT.r)(dT.y, TT.y);
                  return ET(ET({}, TT), {}, {
                    x: yT(xT),
                    y: rT(xT)
                  })
                }
                return TT
              })), NT.renderAreaStatically(VT, GT, TT, wT)
            }
            return yT.createElement(DT.c, null, yT.createElement("defs", null, yT.createElement("clipPath", {
              id: "animationClipPath-".concat(wT)
            }, NT.renderClipRect(xT))), yT.createElement(DT.c, {
              clipPath: "url(#animationClipPath-".concat(wT, ")")
            }, NT.renderAreaStatically(rT, YT, TT, wT)))
          }))
        }
      }, {
        key: "renderArea",
        value: function(TT, wT) {
          var NT = this.props,
            dT = NT.points,
            yT = NT.baseLine,
            rT = NT.isAnimationActive,
            xT = this.state,
            YT = xT.prevPoints,
            GT = xT.prevBaseLine,
            oT = xT.totalLength;
          return rT && dT && dT.length && (!YT && oT > 0 || !RT()(YT, dT) || !RT()(GT, yT)) ? this.renderAreaWithAnimation(TT, wT) : this.renderAreaStatically(dT, yT, TT, wT)
        }
      }, {
        key: "render",
        value: function() {
          var TT, wT = this.props,
            NT = wT.hide,
            dT = wT.dot,
            xT = wT.points,
            YT = wT.className,
            GT = wT.top,
            oT = wT.left,
            VT = wT.xAxis,
            hT = wT.yAxis,
            WT = wT.width,
            BT = wT.height,
            FT = wT.isAnimationActive,
            RT = wT.id;
          if (NT || !xT || !xT.length) return null;
          var ST = this.state.isAnimationFinished,
            AT = 1 === xT.length,
            uT = (0, rT.c)("recharts-area", YT),
            fT = VT && VT.allowDataOverflow,
            kT = hT && hT.allowDataOverflow,
            UT = fT || kT,
            lT = mT()(RT) ? this.id : RT,
            bT = null !== (TT = (0, XT.e)(dT, !1)) && void 0 !== TT ? TT : {
              r: 3,
              strokeWidth: 2
            },
            gT = bT.r,
            eT = void 0 === gT ? 3 : gT,
            LT = bT.strokeWidth,
            ET = void 0 === LT ? 2 : LT,
            iT = ((0, XT.p)(dT) ? dT : {}).clipDot,
            cT = void 0 === iT || iT,
            KT = 2 * eT + ET;
          return yT.createElement(DT.c, {
            className: uT
          }, fT || kT ? yT.createElement("defs", null, yT.createElement("clipPath", {
            id: "clipPath-".concat(lT)
          }, yT.createElement("rect", {
            x: fT ? oT : oT - WT / 2,
            y: kT ? GT : GT - BT / 2,
            width: fT ? WT : 2 * WT,
            height: kT ? BT : 2 * BT
          })), !cT && yT.createElement("clipPath", {
            id: "clipPath-dots-".concat(lT)
          }, yT.createElement("rect", {
            x: oT - KT / 2,
            y: GT - KT / 2,
            width: WT + KT,
            height: BT + KT
          }))) : null, AT ? null : this.renderArea(UT, lT), (dT || AT) && this.renderDots(UT, cT, lT), (!FT || ST) && MT.d.renderCallByParent(this.props, xT))
        }
      }], YT = [{
        key: "getDerivedStateFromProps",
        value: function(TT, wT) {
          return TT.animationId !== wT.prevAnimationId ? {
            prevAnimationId: TT.animationId,
            curPoints: TT.points,
            curBaseLine: TT.baseLine,
            prevPoints: wT.curPoints,
            prevBaseLine: wT.curBaseLine
          } : TT.points !== wT.curPoints || TT.baseLine !== wT.curBaseLine ? {
            curPoints: TT.points,
            curBaseLine: TT.baseLine
          } : null
        }
      }], dT && iT(NT.prototype, dT), YT && iT(NT, YT), Object.defineProperty(NT, "prototype", {
        writable: !1
      }), NT;
      var NT, dT, YT
    }(yT.PureComponent);
    dT = sT, qT(sT, "displayName", "Area"), qT(sT, "defaultProps", {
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
      isAnimationActive: !uT.d.isSsr,
      animationBegin: 0,
      animationDuration: 1500,
      animationEasing: "ease"
    }), qT(sT, "getBaseValue", (function(TT, wT, NT, dT) {
      var yT = TT.layout,
        rT = TT.baseValue,
        xT = wT.props.baseValue,
        YT = null !== xT && void 0 !== xT ? xT : rT;
      if ((0, fT.x)(YT) && "number" === typeof YT) return YT;
      var GT = "horizontal" === yT ? dT : NT,
        oT = GT.scale.domain();
      if ("number" === GT.type) {
        var VT = Math.max(oT[0], oT[1]),
          hT = Math.min(oT[0], oT[1]);
        return "dataMin" === YT ? hT : "dataMax" === YT || VT < 0 ? VT : Math.max(Math.min(oT[0], oT[1]), 0)
      }
      return "dataMin" === YT ? oT[0] : "dataMax" === YT ? oT[1] : oT[0]
    })), qT(sT, "getComposedData", (function(TT) {
      var wT, NT = TT.props,
        yT = TT.item,
        rT = TT.xAxis,
        xT = TT.yAxis,
        YT = TT.xAxisTicks,
        GT = TT.yAxisTicks,
        oT = TT.bandSize,
        VT = TT.dataKey,
        hT = TT.stackedData,
        mT = TT.dataStartIndex,
        WT = TT.displayedData,
        BT = TT.offset,
        FT = NT.layout,
        RT = hT && hT.length,
        ST = dT.getBaseValue(NT, yT, rT, xT),
        AT = "horizontal" === FT,
        DT = !1,
        MT = WT.map((function(TT, wT) {
          var NT;
          RT ? NT = hT[mT + wT] : (NT = (0, kT._)(TT, VT), Array.isArray(NT) ? DT = !0 : NT = [ST, NT]);
          var dT = null == NT[1] || RT && null == (0, kT._)(TT, VT);
          return AT ? {
            x: (0, kT.A)({
              axis: rT,
              ticks: YT,
              bandSize: oT,
              entry: TT,
              index: wT
            }),
            y: dT ? null : xT.scale(NT[1]),
            value: NT,
            payload: TT
          } : {
            x: dT ? null : rT.scale(NT[1]),
            y: (0, kT.A)({
              axis: xT,
              ticks: GT,
              bandSize: oT,
              entry: TT,
              index: wT
            }),
            value: NT,
            payload: TT
          }
        }));
      return wT = RT || DT ? MT.map((function(TT) {
        var wT = Array.isArray(TT.value) ? TT.value[0] : null;
        return AT ? {
          x: TT.x,
          y: null != wT && null != TT.y ? xT.scale(wT) : null
        } : {
          x: null != wT ? rT.scale(wT) : null,
          y: TT.y
        }
      })) : AT ? xT.scale(ST) : rT.scale(ST), ET({
        points: MT,
        baseLine: wT,
        layout: FT,
        isRange: DT
      }, BT)
    })), qT(sT, "renderDotItem", (function(TT, wT) {
      var NT;
      if (yT.isValidElement(TT)) NT = yT.cloneElement(TT, wT);
      else if (GT()(TT)) NT = TT(wT);
      else {
        var dT = (0, rT.c)("recharts-area-dot", "boolean" !== typeof TT ? TT.className : ""),
          xT = wT.key,
          YT = gT(wT, lT);
        NT = yT.createElement(AT.d, eT({}, YT, {
          key: xT,
          className: dT
        }))
      }
      return NT
    }))
  },
  8644: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => JT
    });
    var dT = NT(78),
      yT = NT(7505),
      rT = NT(8515),
      xT = NT(8573),
      YT = NT.n(xT),
      GT = NT(7834),
      oT = NT.n(GT),
      VT = NT(8358),
      hT = NT(8583),
      mT = NT(8648),
      WT = NT(8650),
      BT = NT(7602),
      FT = NT(7848),
      RT = NT(8365),
      ST = NT(8534),
      AT = NT(7871),
      DT = NT(8340),
      MT = NT(8661),
      uT = ["x", "y"];

    function fT(TT) {
      return fT = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(TT) {
        return typeof TT
      } : function(TT) {
        return TT && "function" == typeof Symbol && TT.constructor === Symbol && TT !== Symbol.prototype ? "symbol" : typeof TT
      }, fT(TT)
    }

    function kT() {
      return kT = Object.assign ? Object.assign.bind() : function(TT) {
        for (var wT = 1; wT < arguments.length; wT++) {
          var NT = arguments[wT];
          for (var dT in NT) Object.prototype.hasOwnProperty.call(NT, dT) && (TT[dT] = NT[dT])
        }
        return TT
      }, kT.apply(this, arguments)
    }

    function XT(TT, wT) {
      var NT = Object.keys(TT);
      if (Object.getOwnPropertySymbols) {
        var dT = Object.getOwnPropertySymbols(TT);
        wT && (dT = dT.filter((function(wT) {
          return Object.getOwnPropertyDescriptor(TT, wT).enumerable
        }))), NT.push.apply(NT, dT)
      }
      return NT
    }

    function UT(TT) {
      for (var wT = 1; wT < arguments.length; wT++) {
        var NT = null != arguments[wT] ? arguments[wT] : {};
        wT % 2 ? XT(Object(NT), !0).forEach((function(wT) {
          lT(TT, wT, NT[wT])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(TT, Object.getOwnPropertyDescriptors(NT)) : XT(Object(NT)).forEach((function(wT) {
          Object.defineProperty(TT, wT, Object.getOwnPropertyDescriptor(NT, wT))
        }))
      }
      return TT
    }

    function lT(TT, wT, NT) {
      return (wT = function(TT) {
        var wT = function(TT, wT) {
          if ("object" != fT(TT) || !TT) return TT;
          var NT = TT[Symbol.toPrimitive];
          if (void 0 !== NT) {
            var dT = NT.call(TT, wT || "default");
            if ("object" != fT(dT)) return dT;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === wT ? String : Number)(TT)
        }(TT, "string");
        return "symbol" == fT(wT) ? wT : wT + ""
      }(wT)) in TT ? Object.defineProperty(TT, wT, {
        value: NT,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : TT[wT] = NT, TT
    }

    function bT(TT, wT) {
      if (null == TT) return {};
      var NT, dT, yT = function(TT, wT) {
        if (null == TT) return {};
        var NT = {};
        for (var dT in TT)
          if (Object.prototype.hasOwnProperty.call(TT, dT)) {
            if (wT.indexOf(dT) >= 0) continue;
            NT[dT] = TT[dT]
          } return NT
      }(TT, wT);
      if (Object.getOwnPropertySymbols) {
        var rT = Object.getOwnPropertySymbols(TT);
        for (dT = 0; dT < rT.length; dT++) NT = rT[dT], wT.indexOf(NT) >= 0 || Object.prototype.propertyIsEnumerable.call(TT, NT) && (yT[NT] = TT[NT])
      }
      return yT
    }

    function gT(TT, wT) {
      var NT = TT.x,
        dT = TT.y,
        yT = bT(TT, uT),
        rT = "".concat(NT),
        xT = parseInt(rT, 10),
        YT = "".concat(dT),
        GT = parseInt(YT, 10),
        oT = "".concat(wT.height || yT.height),
        VT = parseInt(oT, 10),
        hT = "".concat(wT.width || yT.width),
        mT = parseInt(hT, 10);
      return UT(UT(UT(UT(UT({}, wT), yT), xT ? {
        x: xT
      } : {}), GT ? {
        y: GT
      } : {}), {}, {
        height: VT,
        width: mT,
        name: wT.name,
        radius: wT.radius
      })
    }

    function eT(TT) {
      return dT.createElement(MT.b, kT({
        shapeType: "rectangle",
        propTransformer: gT,
        activeClassName: "recharts-active-bar"
      }, TT))
    }
    var LT, ET = ["value", "background"];

    function iT(TT) {
      return iT = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(TT) {
        return typeof TT
      } : function(TT) {
        return TT && "function" == typeof Symbol && TT.constructor === Symbol && TT !== Symbol.prototype ? "symbol" : typeof TT
      }, iT(TT)
    }

    function cT(TT, wT) {
      if (null == TT) return {};
      var NT, dT, yT = function(TT, wT) {
        if (null == TT) return {};
        var NT = {};
        for (var dT in TT)
          if (Object.prototype.hasOwnProperty.call(TT, dT)) {
            if (wT.indexOf(dT) >= 0) continue;
            NT[dT] = TT[dT]
          } return NT
      }(TT, wT);
      if (Object.getOwnPropertySymbols) {
        var rT = Object.getOwnPropertySymbols(TT);
        for (dT = 0; dT < rT.length; dT++) NT = rT[dT], wT.indexOf(NT) >= 0 || Object.prototype.propertyIsEnumerable.call(TT, NT) && (yT[NT] = TT[NT])
      }
      return yT
    }

    function KT() {
      return KT = Object.assign ? Object.assign.bind() : function(TT) {
        for (var wT = 1; wT < arguments.length; wT++) {
          var NT = arguments[wT];
          for (var dT in NT) Object.prototype.hasOwnProperty.call(NT, dT) && (TT[dT] = NT[dT])
        }
        return TT
      }, KT.apply(this, arguments)
    }

    function jT(TT, wT) {
      var NT = Object.keys(TT);
      if (Object.getOwnPropertySymbols) {
        var dT = Object.getOwnPropertySymbols(TT);
        wT && (dT = dT.filter((function(wT) {
          return Object.getOwnPropertyDescriptor(TT, wT).enumerable
        }))), NT.push.apply(NT, dT)
      }
      return NT
    }

    function PT(TT) {
      for (var wT = 1; wT < arguments.length; wT++) {
        var NT = null != arguments[wT] ? arguments[wT] : {};
        wT % 2 ? jT(Object(NT), !0).forEach((function(wT) {
          nT(TT, wT, NT[wT])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(TT, Object.getOwnPropertyDescriptors(NT)) : jT(Object(NT)).forEach((function(wT) {
          Object.defineProperty(TT, wT, Object.getOwnPropertyDescriptor(NT, wT))
        }))
      }
      return TT
    }

    function qT(TT, wT) {
      for (var NT = 0; NT < wT.length; NT++) {
        var dT = wT[NT];
        dT.enumerable = dT.enumerable || !1, dT.configurable = !0, "value" in dT && (dT.writable = !0), Object.defineProperty(TT, vT(dT.key), dT)
      }
    }

    function zT(TT, wT, NT) {
      return wT = aT(wT),
        function(TT, wT) {
          if (wT && ("object" === iT(wT) || "function" === typeof wT)) return wT;
          if (void 0 !== wT) throw new TypeError("Derived constructors may only return object or undefined");
          return function(TT) {
            if (void 0 === TT) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return TT
          }(TT)
        }(TT, sT() ? Reflect.construct(wT, NT || [], aT(TT).constructor) : wT.apply(TT, NT))
    }

    function sT() {
      try {
        var TT = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (TT) {}
      return (sT = function() {
        return !!TT
      })()
    }

    function aT(TT) {
      return aT = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(TT) {
        return TT.__proto__ || Object.getPrototypeOf(TT)
      }, aT(TT)
    }

    function pT(TT, wT) {
      return pT = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(TT, wT) {
        return TT.__proto__ = wT, TT
      }, pT(TT, wT)
    }

    function nT(TT, wT, NT) {
      return (wT = vT(wT)) in TT ? Object.defineProperty(TT, wT, {
        value: NT,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : TT[wT] = NT, TT
    }

    function vT(TT) {
      var wT = function(TT, wT) {
        if ("object" != iT(TT) || !TT) return TT;
        var NT = TT[Symbol.toPrimitive];
        if (void 0 !== NT) {
          var dT = NT.call(TT, wT || "default");
          if ("object" != iT(dT)) return dT;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === wT ? String : Number)(TT)
      }(TT, "string");
      return "symbol" == iT(wT) ? wT : wT + ""
    }
    var JT = function(TT) {
      function wT() {
        var TT;
        ! function(TT, wT) {
          if (!(TT instanceof wT)) throw new TypeError("Cannot call a class as a function")
        }(this, wT);
        for (var NT = arguments.length, dT = new Array(NT), yT = 0; yT < NT; yT++) dT[yT] = arguments[yT];
        return nT(TT = zT(this, wT, [].concat(dT)), "state", {
          isAnimationFinished: !1
        }), nT(TT, "id", (0, BT.I)("recharts-bar-")), nT(TT, "handleAnimationEnd", (function() {
          var wT = TT.props.onAnimationEnd;
          TT.setState({
            isAnimationFinished: !0
          }), wT && wT()
        })), nT(TT, "handleAnimationStart", (function() {
          var wT = TT.props.onAnimationStart;
          TT.setState({
            isAnimationFinished: !1
          }), wT && wT()
        })), TT
      }
      return function(TT, wT) {
        if ("function" !== typeof wT && null !== wT) throw new TypeError("Super expression must either be null or a function");
        TT.prototype = Object.create(wT && wT.prototype, {
          constructor: {
            value: TT,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(TT, "prototype", {
          writable: !1
        }), wT && pT(TT, wT)
      }(wT, TT), NT = wT, xT = [{
        key: "renderRectanglesStatically",
        value: function(TT) {
          var wT = this,
            NT = this.props,
            yT = NT.shape,
            rT = NT.dataKey,
            xT = NT.activeIndex,
            YT = NT.activeBar,
            GT = (0, FT.e)(this.props, !1);
          return TT && TT.map((function(TT, NT) {
            var oT = NT === xT,
              hT = oT ? YT : yT,
              mT = PT(PT(PT({}, GT), TT), {}, {
                isActive: oT,
                option: hT,
                index: NT,
                dataKey: rT,
                onAnimationStart: wT.handleAnimationStart,
                onAnimationEnd: wT.handleAnimationEnd
              });
            return dT.createElement(VT.c, KT({
              className: "recharts-bar-rectangle"
            }, (0, AT.r)(wT.props, TT, NT), {
              key: "rectangle-".concat(null === TT || void 0 === TT ? void 0 : TT.x, "-").concat(null === TT || void 0 === TT ? void 0 : TT.y, "-").concat(null === TT || void 0 === TT ? void 0 : TT.value, "-").concat(NT)
            }), dT.createElement(eT, mT))
          }))
        }
      }, {
        key: "renderRectanglesWithAnimation",
        value: function() {
          var TT = this,
            wT = this.props,
            NT = wT.data,
            yT = wT.layout,
            xT = wT.isAnimationActive,
            YT = wT.animationBegin,
            GT = wT.animationDuration,
            oT = wT.animationEasing,
            hT = wT.animationId,
            mT = this.state.prevData;
          return dT.createElement(rT.d, {
            Jh: YT,
            duration: GT,
            isActive: xT,
            easing: oT,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "bar-".concat(hT),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(wT) {
            var rT = wT.t,
              xT = NT.map((function(TT, wT) {
                var NT = mT && mT[wT];
                if (NT) {
                  var dT = (0, BT.r)(NT.x, TT.x),
                    xT = (0, BT.r)(NT.y, TT.y),
                    YT = (0, BT.r)(NT.width, TT.width),
                    GT = (0, BT.r)(NT.height, TT.height);
                  return PT(PT({}, TT), {}, {
                    x: dT(rT),
                    y: xT(rT),
                    width: YT(rT),
                    height: GT(rT)
                  })
                }
                if ("horizontal" === yT) {
                  var oT = (0, BT.r)(0, TT.height)(rT);
                  return PT(PT({}, TT), {}, {
                    y: TT.y + TT.height - oT,
                    height: oT
                  })
                }
                var VT = (0, BT.r)(0, TT.width)(rT);
                return PT(PT({}, TT), {}, {
                  width: VT
                })
              }));
            return dT.createElement(VT.c, null, TT.renderRectanglesStatically(xT))
          }))
        }
      }, {
        key: "renderRectangles",
        value: function() {
          var TT = this.props,
            wT = TT.data,
            NT = TT.isAnimationActive,
            dT = this.state.prevData;
          return !(NT && wT && wT.length) || dT && YT()(dT, wT) ? this.renderRectanglesStatically(wT) : this.renderRectanglesWithAnimation()
        }
      }, {
        key: "renderBackground",
        value: function() {
          var TT = this,
            wT = this.props,
            NT = wT.data,
            yT = wT.dataKey,
            rT = wT.activeIndex,
            xT = (0, FT.e)(this.props.background, !1);
          return NT.map((function(wT, NT) {
            wT.value;
            var YT = wT.background,
              GT = cT(wT, ET);
            if (!YT) return null;
            var oT = PT(PT(PT(PT(PT({}, GT), {}, {
              fill: "#eee"
            }, YT), xT), (0, AT.r)(TT.props, wT, NT)), {}, {
              onAnimationStart: TT.handleAnimationStart,
              onAnimationEnd: TT.handleAnimationEnd,
              dataKey: yT,
              index: NT,
              className: "recharts-bar-background-rectangle"
            });
            return dT.createElement(eT, KT({
              key: "background-bar-".concat(NT),
              option: TT.props.background,
              isActive: NT === rT
            }, oT))
          }))
        }
      }, {
        key: "renderErrorBar",
        value: function(TT, wT) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var NT = this.props,
            yT = NT.data,
            rT = NT.xAxis,
            xT = NT.yAxis,
            YT = NT.layout,
            GT = NT.children,
            oT = (0, FT.g)(GT, hT.d);
          if (!oT) return null;
          var mT = "vertical" === YT ? yT[0].height / 2 : yT[0].width / 2,
            WT = function(TT, wT) {
              var NT = Array.isArray(TT.value) ? TT.value[1] : TT.value;
              return {
                x: TT.x,
                y: TT.y,
                value: NT,
                errorVal: (0, ST._)(TT, wT)
              }
            },
            BT = {
              clipPath: TT ? "url(#clipPath-".concat(wT, ")") : null
            };
          return dT.createElement(VT.c, BT, oT.map((function(TT) {
            return dT.cloneElement(TT, {
              key: "error-bar-".concat(wT, "-").concat(TT.props.dataKey),
              data: yT,
              xAxis: rT,
              yAxis: xT,
              layout: YT,
              offset: mT,
              dataPointFormatter: WT
            })
          })))
        }
      }, {
        key: "render",
        value: function() {
          var TT = this.props,
            wT = TT.hide,
            NT = TT.data,
            rT = TT.className,
            xT = TT.xAxis,
            YT = TT.yAxis,
            GT = TT.left,
            hT = TT.top,
            mT = TT.width,
            BT = TT.height,
            FT = TT.isAnimationActive,
            RT = TT.background,
            ST = TT.id;
          if (wT || !NT || !NT.length) return null;
          var AT = this.state.isAnimationFinished,
            DT = (0, yT.c)("recharts-bar", rT),
            MT = xT && xT.allowDataOverflow,
            uT = YT && YT.allowDataOverflow,
            fT = MT || uT,
            kT = oT()(ST) ? this.id : ST;
          return dT.createElement(VT.c, {
            className: DT
          }, MT || uT ? dT.createElement("defs", null, dT.createElement("clipPath", {
            id: "clipPath-".concat(kT)
          }, dT.createElement("rect", {
            x: MT ? GT : GT - mT / 2,
            y: uT ? hT : hT - BT / 2,
            width: MT ? mT : 2 * mT,
            height: uT ? BT : 2 * BT
          }))) : null, dT.createElement(VT.c, {
            className: "recharts-bar-rectangles",
            clipPath: fT ? "url(#clipPath-".concat(kT, ")") : null
          }, RT ? this.renderBackground() : null, this.renderRectangles()), this.renderErrorBar(fT, kT), (!FT || AT) && WT.d.renderCallByParent(this.props, NT))
        }
      }], GT = [{
        key: "getDerivedStateFromProps",
        value: function(TT, wT) {
          return TT.animationId !== wT.prevAnimationId ? {
            prevAnimationId: TT.animationId,
            curData: TT.data,
            prevData: wT.curData
          } : TT.data !== wT.curData ? {
            curData: TT.data
          } : null
        }
      }], xT && qT(NT.prototype, xT), GT && qT(NT, GT), Object.defineProperty(NT, "prototype", {
        writable: !1
      }), NT;
      var NT, xT, GT
    }(dT.PureComponent);
    LT = JT, nT(JT, "displayName", "Bar"), nT(JT, "defaultProps", {
      xAxisId: 0,
      yAxisId: 0,
      legendType: "rect",
      minPointSize: 0,
      hide: !1,
      data: [],
      layout: "vertical",
      activeBar: !1,
      isAnimationActive: !RT.d.isSsr,
      animationBegin: 0,
      animationDuration: 400,
      animationEasing: "ease"
    }), nT(JT, "getComposedData", (function(TT) {
      var wT = TT.props,
        NT = TT.item,
        dT = TT.barPosition,
        yT = TT.bandSize,
        rT = TT.xAxis,
        xT = TT.yAxis,
        YT = TT.xAxisTicks,
        GT = TT.yAxisTicks,
        oT = TT.stackedData,
        VT = TT.dataStartIndex,
        hT = TT.displayedData,
        WT = TT.offset,
        RT = (0, ST.o)(dT, NT);
      if (!RT) return null;
      var AT = wT.layout,
        MT = NT.type.defaultProps,
        uT = void 0 !== MT ? PT(PT({}, MT), NT.props) : NT.props,
        fT = uT.dataKey,
        kT = uT.children,
        XT = uT.minPointSize,
        UT = "horizontal" === AT ? xT : rT,
        lT = oT ? UT.scale.domain() : null,
        bT = (0, ST.v)({
          numericAxis: UT
        }),
        gT = (0, FT.g)(kT, mT.e),
        eT = hT.map((function(TT, wT) {
          var dT, hT, mT, WT, FT, MT;
          oT ? dT = (0, ST.pb)(oT[VT + wT], lT) : (dT = (0, ST._)(TT, fT), Array.isArray(dT) || (dT = [bT, dT]));
          var uT = function(TT) {
            var wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return function(NT, dT) {
              if ("number" === typeof TT) return TT;
              var yT = (0, BT.x)(NT) || (0, BT.t)(NT);
              return yT ? TT(NT, dT) : (yT || (0, DT.b)(!1), wT)
            }
          }(XT, LT.defaultProps.minPointSize)(dT[1], wT);
          if ("horizontal" === AT) {
            var kT, UT = [xT.scale(dT[0]), xT.scale(dT[1])],
              eT = UT[0],
              ET = UT[1];
            hT = (0, ST.x)({
              axis: rT,
              ticks: YT,
              bandSize: yT,
              offset: RT.offset,
              entry: TT,
              index: wT
            }), mT = null !== (kT = null !== ET && void 0 !== ET ? ET : eT) && void 0 !== kT ? kT : void 0, WT = RT.size;
            var iT = eT - ET;
            if (FT = Number.isNaN(iT) ? 0 : iT, MT = {
                x: hT,
                y: xT.y,
                width: WT,
                height: xT.height
              }, Math.abs(uT) > 0 && Math.abs(FT) < Math.abs(uT)) {
              var cT = (0, BT.F)(FT || uT) * (Math.abs(uT) - Math.abs(FT));
              mT -= cT, FT += cT
            }
          } else {
            var KT = [rT.scale(dT[0]), rT.scale(dT[1])],
              jT = KT[0],
              qT = KT[1];
            if (hT = jT, mT = (0, ST.x)({
                axis: xT,
                ticks: GT,
                bandSize: yT,
                offset: RT.offset,
                entry: TT,
                index: wT
              }), WT = qT - jT, FT = RT.size, MT = {
                x: rT.x,
                y: mT,
                width: rT.width,
                height: FT
              }, Math.abs(uT) > 0 && Math.abs(WT) < Math.abs(uT)) WT += (0, BT.F)(WT || uT) * (Math.abs(uT) - Math.abs(WT))
          }
          return PT(PT(PT({}, TT), {}, {
            x: hT,
            y: mT,
            width: WT,
            height: FT,
            value: oT ? dT : dT[1],
            payload: TT,
            background: MT
          }, gT && gT[wT] && gT[wT].props), {}, {
            tooltipPayload: [(0, ST.W)(NT, TT)],
            tooltipPosition: {
              x: hT + WT / 2,
              y: mT + FT / 2
            }
          })
        }));
      return PT({
        data: eT,
        layout: AT
      }, WT)
    }))
  },
  8745: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => iT
    });
    var dT = NT(78),
      yT = NT(7698),
      rT = NT.n(yT),
      xT = NT(7627),
      YT = NT.n(xT),
      GT = NT(7505),
      oT = NT(7867),
      VT = NT(8358),
      hT = NT(8521),
      mT = NT(8600),
      WT = NT(7602),
      BT = NT(7871),
      FT = NT(7848),
      RT = NT(8753),
      ST = ["viewBox"],
      AT = ["viewBox"],
      DT = ["ticks"];

    function MT(TT) {
      return MT = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(TT) {
        return typeof TT
      } : function(TT) {
        return TT && "function" == typeof Symbol && TT.constructor === Symbol && TT !== Symbol.prototype ? "symbol" : typeof TT
      }, MT(TT)
    }

    function uT() {
      return uT = Object.assign ? Object.assign.bind() : function(TT) {
        for (var wT = 1; wT < arguments.length; wT++) {
          var NT = arguments[wT];
          for (var dT in NT) Object.prototype.hasOwnProperty.call(NT, dT) && (TT[dT] = NT[dT])
        }
        return TT
      }, uT.apply(this, arguments)
    }

    function fT(TT, wT) {
      var NT = Object.keys(TT);
      if (Object.getOwnPropertySymbols) {
        var dT = Object.getOwnPropertySymbols(TT);
        wT && (dT = dT.filter((function(wT) {
          return Object.getOwnPropertyDescriptor(TT, wT).enumerable
        }))), NT.push.apply(NT, dT)
      }
      return NT
    }

    function kT(TT) {
      for (var wT = 1; wT < arguments.length; wT++) {
        var NT = null != arguments[wT] ? arguments[wT] : {};
        wT % 2 ? fT(Object(NT), !0).forEach((function(wT) {
          LT(TT, wT, NT[wT])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(TT, Object.getOwnPropertyDescriptors(NT)) : fT(Object(NT)).forEach((function(wT) {
          Object.defineProperty(TT, wT, Object.getOwnPropertyDescriptor(NT, wT))
        }))
      }
      return TT
    }

    function XT(TT, wT) {
      if (null == TT) return {};
      var NT, dT, yT = function(TT, wT) {
        if (null == TT) return {};
        var NT = {};
        for (var dT in TT)
          if (Object.prototype.hasOwnProperty.call(TT, dT)) {
            if (wT.indexOf(dT) >= 0) continue;
            NT[dT] = TT[dT]
          } return NT
      }(TT, wT);
      if (Object.getOwnPropertySymbols) {
        var rT = Object.getOwnPropertySymbols(TT);
        for (dT = 0; dT < rT.length; dT++) NT = rT[dT], wT.indexOf(NT) >= 0 || Object.prototype.propertyIsEnumerable.call(TT, NT) && (yT[NT] = TT[NT])
      }
      return yT
    }

    function UT(TT, wT) {
      for (var NT = 0; NT < wT.length; NT++) {
        var dT = wT[NT];
        dT.enumerable = dT.enumerable || !1, dT.configurable = !0, "value" in dT && (dT.writable = !0), Object.defineProperty(TT, ET(dT.key), dT)
      }
    }

    function lT(TT, wT, NT) {
      return wT = gT(wT),
        function(TT, wT) {
          if (wT && ("object" === MT(wT) || "function" === typeof wT)) return wT;
          if (void 0 !== wT) throw new TypeError("Derived constructors may only return object or undefined");
          return function(TT) {
            if (void 0 === TT) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return TT
          }(TT)
        }(TT, bT() ? Reflect.construct(wT, NT || [], gT(TT).constructor) : wT.apply(TT, NT))
    }

    function bT() {
      try {
        var TT = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (TT) {}
      return (bT = function() {
        return !!TT
      })()
    }

    function gT(TT) {
      return gT = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(TT) {
        return TT.__proto__ || Object.getPrototypeOf(TT)
      }, gT(TT)
    }

    function eT(TT, wT) {
      return eT = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(TT, wT) {
        return TT.__proto__ = wT, TT
      }, eT(TT, wT)
    }

    function LT(TT, wT, NT) {
      return (wT = ET(wT)) in TT ? Object.defineProperty(TT, wT, {
        value: NT,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : TT[wT] = NT, TT
    }

    function ET(TT) {
      var wT = function(TT, wT) {
        if ("object" != MT(TT) || !TT) return TT;
        var NT = TT[Symbol.toPrimitive];
        if (void 0 !== NT) {
          var dT = NT.call(TT, wT || "default");
          if ("object" != MT(dT)) return dT;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === wT ? String : Number)(TT)
      }(TT, "string");
      return "symbol" == MT(wT) ? wT : wT + ""
    }
    var iT = function(TT) {
      function wT(TT) {
        var NT;
        return function(TT, wT) {
          if (!(TT instanceof wT)) throw new TypeError("Cannot call a class as a function")
        }(this, wT), (NT = lT(this, wT, [TT])).state = {
          fontSize: "",
          letterSpacing: ""
        }, NT
      }
      return function(TT, wT) {
        if ("function" !== typeof wT && null !== wT) throw new TypeError("Super expression must either be null or a function");
        TT.prototype = Object.create(wT && wT.prototype, {
          constructor: {
            value: TT,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(TT, "prototype", {
          writable: !1
        }), wT && eT(TT, wT)
      }(wT, TT), NT = wT, xT = [{
        key: "renderTickItem",
        value: function(TT, wT, NT) {
          var yT = (0, GT.c)(wT.className, "recharts-cartesian-axis-tick-value");
          return dT.isValidElement(TT) ? dT.cloneElement(TT, kT(kT({}, wT), {}, {
            className: yT
          })) : rT()(TT) ? TT(kT(kT({}, wT), {}, {
            className: yT
          })) : dT.createElement(hT.c, uT({}, wT, {
            className: "recharts-cartesian-axis-tick-value"
          }), NT)
        }
      }], (yT = [{
        key: "shouldComponentUpdate",
        value: function(TT, wT) {
          var NT = TT.viewBox,
            dT = XT(TT, ST),
            yT = this.props,
            rT = yT.viewBox,
            xT = XT(yT, AT);
          return !(0, oT.e)(NT, rT) || !(0, oT.e)(dT, xT) || !(0, oT.e)(wT, this.state)
        }
      }, {
        key: "componentDidMount",
        value: function() {
          var TT = this.layerReference;
          if (TT) {
            var wT = TT.getElementsByClassName("recharts-cartesian-axis-tick-value")[0];
            wT && this.setState({
              fontSize: window.getComputedStyle(wT).fontSize,
              letterSpacing: window.getComputedStyle(wT).letterSpacing
            })
          }
        }
      }, {
        key: "getTickLineCoord",
        value: function(TT) {
          var wT, NT, dT, yT, rT, xT, YT = this.props,
            GT = YT.x,
            oT = YT.y,
            VT = YT.width,
            hT = YT.height,
            mT = YT.orientation,
            BT = YT.tickSize,
            FT = YT.mirror,
            RT = YT.tickMargin,
            ST = FT ? -1 : 1,
            AT = TT.tickSize || BT,
            DT = (0, WT.x)(TT.tickCoord) ? TT.tickCoord : TT.coordinate;
          switch (mT) {
            case "top":
              wT = NT = TT.coordinate, xT = (dT = (yT = oT + +!FT * hT) - ST * AT) - ST * RT, rT = DT;
              break;
            case "left":
              dT = yT = TT.coordinate, rT = (wT = (NT = GT + +!FT * VT) - ST * AT) - ST * RT, xT = DT;
              break;
            case "right":
              dT = yT = TT.coordinate, rT = (wT = (NT = GT + +FT * VT) + ST * AT) + ST * RT, xT = DT;
              break;
            default:
              wT = NT = TT.coordinate, xT = (dT = (yT = oT + +FT * hT) + ST * AT) + ST * RT, rT = DT
          }
          return {
            line: {
              x1: wT,
              y1: dT,
              x2: NT,
              y2: yT
            },
            wm: {
              x: rT,
              y: xT
            }
          }
        }
      }, {
        key: "getTickTextAnchor",
        value: function() {
          var TT, wT = this.props,
            NT = wT.orientation,
            dT = wT.mirror;
          switch (NT) {
            case "left":
              TT = dT ? "start" : "end";
              break;
            case "right":
              TT = dT ? "end" : "start";
              break;
            default:
              TT = "middle"
          }
          return TT
        }
      }, {
        key: "getTickVerticalAnchor",
        value: function() {
          var TT = this.props,
            wT = TT.orientation,
            NT = TT.mirror,
            dT = "end";
          switch (wT) {
            case "left":
            case "right":
              dT = "middle";
              break;
            case "top":
              dT = NT ? "start" : "end";
              break;
            default:
              dT = NT ? "end" : "start"
          }
          return dT
        }
      }, {
        key: "renderAxisLine",
        value: function() {
          var TT = this.props,
            wT = TT.x,
            NT = TT.y,
            yT = TT.width,
            rT = TT.height,
            xT = TT.orientation,
            oT = TT.mirror,
            VT = TT.axisLine,
            hT = kT(kT(kT({}, (0, FT.e)(this.props, !1)), (0, FT.e)(VT, !1)), {}, {
              fill: "none"
            });
          if ("top" === xT || "bottom" === xT) {
            var mT = +("top" === xT && !oT || "bottom" === xT && oT);
            hT = kT(kT({}, hT), {}, {
              x1: wT,
              y1: NT + mT * rT,
              x2: wT + yT,
              y2: NT + mT * rT
            })
          } else {
            var WT = +("left" === xT && !oT || "right" === xT && oT);
            hT = kT(kT({}, hT), {}, {
              x1: wT + WT * yT,
              y1: NT,
              x2: wT + WT * yT,
              y2: NT + rT
            })
          }
          return dT.createElement("line", uT({}, hT, {
            className: (0, GT.c)("recharts-cartesian-axis-line", YT()(VT, "className"))
          }))
        }
      }, {
        key: "renderTicks",
        value: function(TT, NT, yT) {
          var xT = this,
            oT = this.props,
            hT = oT.tickLine,
            mT = oT.stroke,
            WT = oT.wm,
            ST = oT.tickFormatter,
            AT = oT.unit,
            DT = (0, RT.b)(kT(kT({}, this.props), {}, {
              ticks: TT
            }), NT, yT),
            MT = this.getTickTextAnchor(),
            fT = this.getTickVerticalAnchor(),
            XT = (0, FT.e)(this.props, !1),
            UT = (0, FT.e)(WT, !1),
            lT = kT(kT({}, XT), {}, {
              fill: "none"
            }, (0, FT.e)(hT, !1)),
            bT = DT.map((function(TT, NT) {
              var yT = xT.getTickLineCoord(TT),
                oT = yT.line,
                FT = yT.wm,
                RT = kT(kT(kT(kT({
                  textAnchor: MT,
                  verticalAnchor: fT
                }, XT), {}, {
                  stroke: "none",
                  fill: mT
                }, UT), FT), {}, {
                  index: NT,
                  payload: TT,
                  visibleTicksCount: DT.length,
                  tickFormatter: ST
                });
              return dT.createElement(VT.c, uT({
                className: "recharts-cartesian-axis-tick",
                key: "tick-".concat(TT.value, "-").concat(TT.coordinate, "-").concat(TT.tickCoord)
              }, (0, BT.r)(xT.props, TT, NT)), hT && dT.createElement("line", uT({}, lT, oT, {
                className: (0, GT.c)("recharts-cartesian-axis-tick-line", YT()(hT, "className"))
              })), WT && wT.renderTickItem(WT, RT, "".concat(rT()(ST) ? ST(TT.value, NT) : TT.value).concat(AT || "")))
            }));
          return dT.createElement("g", {
            className: "recharts-cartesian-axis-ticks"
          }, bT)
        }
      }, {
        key: "render",
        value: function() {
          var TT = this,
            wT = this.props,
            NT = wT.axisLine,
            yT = wT.width,
            xT = wT.height,
            YT = wT.ticksGenerator,
            oT = wT.className;
          if (wT.hide) return null;
          var hT = this.props,
            WT = hT.ticks,
            BT = XT(hT, DT),
            FT = WT;
          return rT()(YT) && (FT = WT && WT.length > 0 ? YT(this.props) : YT(BT)), yT <= 0 || xT <= 0 || !FT || !FT.length ? null : dT.createElement(VT.c, {
            className: (0, GT.c)("recharts-cartesian-axis", oT),
            ref: function(wT) {
              TT.layerReference = wT
            }
          }, NT && this.renderAxisLine(), this.renderTicks(FT, this.state.fontSize, this.state.letterSpacing), mT.d.renderCallByParent(this.props))
        }
      }]) && UT(NT.prototype, yT), xT && UT(NT, xT), Object.defineProperty(NT, "prototype", {
        writable: !1
      }), NT;
      var NT, yT, xT
    }(dT.Component);
    LT(iT, "displayName", "CartesianAxis"), LT(iT, "defaultProps", {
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
      wm: !0,
      mirror: !1,
      minTickGap: 5,
      tickSize: 6,
      tickMargin: 2,
      interval: "preserveEnd"
    })
  },
  8763: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => LT
    });
    var dT = NT(78),
      yT = NT(7698),
      rT = NT.n(yT),
      xT = NT(7843),
      YT = NT(7602),
      GT = NT(7848),
      oT = NT(8534),
      VT = NT(8753),
      hT = NT(8745),
      mT = NT(8704),
      WT = ["x1", "y1", "x2", "y2", "key"],
      BT = ["offset"];

    function FT(TT) {
      return FT = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(TT) {
        return typeof TT
      } : function(TT) {
        return TT && "function" == typeof Symbol && TT.constructor === Symbol && TT !== Symbol.prototype ? "symbol" : typeof TT
      }, FT(TT)
    }

    function RT(TT, wT) {
      var NT = Object.keys(TT);
      if (Object.getOwnPropertySymbols) {
        var dT = Object.getOwnPropertySymbols(TT);
        wT && (dT = dT.filter((function(wT) {
          return Object.getOwnPropertyDescriptor(TT, wT).enumerable
        }))), NT.push.apply(NT, dT)
      }
      return NT
    }

    function ST(TT) {
      for (var wT = 1; wT < arguments.length; wT++) {
        var NT = null != arguments[wT] ? arguments[wT] : {};
        wT % 2 ? RT(Object(NT), !0).forEach((function(wT) {
          AT(TT, wT, NT[wT])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(TT, Object.getOwnPropertyDescriptors(NT)) : RT(Object(NT)).forEach((function(wT) {
          Object.defineProperty(TT, wT, Object.getOwnPropertyDescriptor(NT, wT))
        }))
      }
      return TT
    }

    function AT(TT, wT, NT) {
      return (wT = function(TT) {
        var wT = function(TT, wT) {
          if ("object" != FT(TT) || !TT) return TT;
          var NT = TT[Symbol.toPrimitive];
          if (void 0 !== NT) {
            var dT = NT.call(TT, wT || "default");
            if ("object" != FT(dT)) return dT;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === wT ? String : Number)(TT)
        }(TT, "string");
        return "symbol" == FT(wT) ? wT : wT + ""
      }(wT)) in TT ? Object.defineProperty(TT, wT, {
        value: NT,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : TT[wT] = NT, TT
    }

    function DT() {
      return DT = Object.assign ? Object.assign.bind() : function(TT) {
        for (var wT = 1; wT < arguments.length; wT++) {
          var NT = arguments[wT];
          for (var dT in NT) Object.prototype.hasOwnProperty.call(NT, dT) && (TT[dT] = NT[dT])
        }
        return TT
      }, DT.apply(this, arguments)
    }

    function MT(TT, wT) {
      if (null == TT) return {};
      var NT, dT, yT = function(TT, wT) {
        if (null == TT) return {};
        var NT = {};
        for (var dT in TT)
          if (Object.prototype.hasOwnProperty.call(TT, dT)) {
            if (wT.indexOf(dT) >= 0) continue;
            NT[dT] = TT[dT]
          } return NT
      }(TT, wT);
      if (Object.getOwnPropertySymbols) {
        var rT = Object.getOwnPropertySymbols(TT);
        for (dT = 0; dT < rT.length; dT++) NT = rT[dT], wT.indexOf(NT) >= 0 || Object.prototype.propertyIsEnumerable.call(TT, NT) && (yT[NT] = TT[NT])
      }
      return yT
    }
    var uT = function(TT) {
      var wT = TT.fill;
      if (!wT || "none" === wT) return null;
      var NT = TT.fillOpacity,
        yT = TT.x,
        rT = TT.y,
        xT = TT.width,
        YT = TT.height,
        GT = TT.ry;
      return dT.createElement("rect", {
        x: yT,
        y: rT,
        ry: GT,
        width: xT,
        height: YT,
        stroke: "none",
        fill: wT,
        fillOpacity: NT,
        className: "recharts-cartesian-grid-bg"
      })
    };

    function fT(TT, wT) {
      var NT;
      if (dT.isValidElement(TT)) NT = dT.cloneElement(TT, wT);
      else if (rT()(TT)) NT = TT(wT);
      else {
        var yT = wT.x1,
          xT = wT.y1,
          YT = wT.x2,
          oT = wT.y2,
          VT = wT.key,
          hT = MT(wT, WT),
          mT = (0, GT.e)(hT, !1),
          FT = (mT.offset, MT(mT, BT));
        NT = dT.createElement("line", DT({}, FT, {
          x1: yT,
          y1: xT,
          x2: YT,
          y2: oT,
          fill: "none",
          key: VT
        }))
      }
      return NT
    }

    function kT(TT) {
      var wT = TT.x,
        NT = TT.width,
        yT = TT.horizontal,
        rT = void 0 === yT || yT,
        xT = TT.horizontalPoints;
      if (!rT || !xT || !xT.length) return null;
      var YT = xT.map((function(dT, yT) {
        var xT = ST(ST({}, TT), {}, {
          x1: wT,
          y1: dT,
          x2: wT + NT,
          y2: dT,
          key: "line-".concat(yT),
          index: yT
        });
        return fT(rT, xT)
      }));
      return dT.createElement("g", {
        className: "recharts-cartesian-grid-horizontal"
      }, YT)
    }

    function XT(TT) {
      var wT = TT.y,
        NT = TT.height,
        yT = TT.vertical,
        rT = void 0 === yT || yT,
        xT = TT.verticalPoints;
      if (!rT || !xT || !xT.length) return null;
      var YT = xT.map((function(dT, yT) {
        var xT = ST(ST({}, TT), {}, {
          x1: dT,
          y1: wT,
          x2: dT,
          y2: wT + NT,
          key: "line-".concat(yT),
          index: yT
        });
        return fT(rT, xT)
      }));
      return dT.createElement("g", {
        className: "recharts-cartesian-grid-vertical"
      }, YT)
    }

    function UT(TT) {
      var wT = TT.horizontalFill,
        NT = TT.fillOpacity,
        yT = TT.x,
        rT = TT.y,
        xT = TT.width,
        YT = TT.height,
        GT = TT.horizontalPoints,
        oT = TT.horizontal;
      if (!(void 0 === oT || oT) || !wT || !wT.length) return null;
      var VT = GT.map((function(TT) {
        return Math.round(TT + rT - rT)
      })).sort((function(TT, wT) {
        return TT - wT
      }));
      rT !== VT[0] && VT.unshift(0);
      var hT = VT.map((function(TT, GT) {
        var oT = !VT[GT + 1] ? rT + YT - TT : VT[GT + 1] - TT;
        if (oT <= 0) return null;
        var hT = GT % wT.length;
        return dT.createElement("rect", {
          key: "react-".concat(GT),
          y: TT,
          x: yT,
          height: oT,
          width: xT,
          stroke: "none",
          fill: wT[hT],
          fillOpacity: NT,
          className: "recharts-cartesian-grid-bg"
        })
      }));
      return dT.createElement("g", {
        className: "recharts-cartesian-gridstripes-horizontal"
      }, hT)
    }

    function lT(TT) {
      var wT = TT.vertical,
        NT = void 0 === wT || wT,
        yT = TT.verticalFill,
        rT = TT.fillOpacity,
        xT = TT.x,
        YT = TT.y,
        GT = TT.width,
        oT = TT.height,
        VT = TT.verticalPoints;
      if (!NT || !yT || !yT.length) return null;
      var hT = VT.map((function(TT) {
        return Math.round(TT + xT - xT)
      })).sort((function(TT, wT) {
        return TT - wT
      }));
      xT !== hT[0] && hT.unshift(0);
      var mT = hT.map((function(TT, wT) {
        var NT = !hT[wT + 1] ? xT + GT - TT : hT[wT + 1] - TT;
        if (NT <= 0) return null;
        var VT = wT % yT.length;
        return dT.createElement("rect", {
          key: "react-".concat(wT),
          x: TT,
          y: YT,
          width: NT,
          height: oT,
          stroke: "none",
          fill: yT[VT],
          fillOpacity: rT,
          className: "recharts-cartesian-grid-bg"
        })
      }));
      return dT.createElement("g", {
        className: "recharts-cartesian-gridstripes-vertical"
      }, mT)
    }
    var bT = function(TT, wT) {
        var NT = TT.xAxis,
          dT = TT.width,
          yT = TT.height,
          rT = TT.offset;
        return (0, oT.E)((0, VT.b)(ST(ST(ST({}, hT.d.defaultProps), NT), {}, {
          ticks: (0, oT.Q)(NT, !0),
          viewBox: {
            x: 0,
            y: 0,
            width: dT,
            height: yT
          }
        })), rT.left, rT.left + rT.width, wT)
      },
      gT = function(TT, wT) {
        var NT = TT.yAxis,
          dT = TT.width,
          yT = TT.height,
          rT = TT.offset;
        return (0, oT.E)((0, VT.b)(ST(ST(ST({}, hT.d.defaultProps), NT), {}, {
          ticks: (0, oT.Q)(NT, !0),
          viewBox: {
            x: 0,
            y: 0,
            width: dT,
            height: yT
          }
        })), rT.top, rT.top + rT.height, wT)
      },
      eT = {
        horizontal: !0,
        vertical: !0,
        horizontalPoints: [],
        verticalPoints: [],
        stroke: "#ccc",
        fill: "none",
        verticalFill: [],
        horizontalFill: []
      };

    function LT(TT) {
      var wT, NT, yT, GT, oT, VT, hT = (0, mT.m)(),
        WT = (0, mT.i)(),
        BT = (0, mT.r)(),
        RT = ST(ST({}, TT), {}, {
          stroke: null !== (wT = TT.stroke) && void 0 !== wT ? wT : eT.stroke,
          fill: null !== (NT = TT.fill) && void 0 !== NT ? NT : eT.fill,
          horizontal: null !== (yT = TT.horizontal) && void 0 !== yT ? yT : eT.horizontal,
          horizontalFill: null !== (GT = TT.horizontalFill) && void 0 !== GT ? GT : eT.horizontalFill,
          vertical: null !== (oT = TT.vertical) && void 0 !== oT ? oT : eT.vertical,
          verticalFill: null !== (VT = TT.verticalFill) && void 0 !== VT ? VT : eT.verticalFill,
          x: (0, YT.x)(TT.x) ? TT.x : BT.left,
          y: (0, YT.x)(TT.y) ? TT.y : BT.top,
          width: (0, YT.x)(TT.width) ? TT.width : BT.width,
          height: (0, YT.x)(TT.height) ? TT.height : BT.height
        }),
        AT = RT.x,
        MT = RT.y,
        fT = RT.width,
        LT = RT.height,
        ET = RT.syncWithTicks,
        iT = RT.horizontalValues,
        cT = RT.verticalValues,
        KT = (0, mT.f)(),
        jT = (0, mT.A)();
      if (!(0, YT.x)(fT) || fT <= 0 || !(0, YT.x)(LT) || LT <= 0 || !(0, YT.x)(AT) || AT !== +AT || !(0, YT.x)(MT) || MT !== +MT) return null;
      var PT = RT.verticalCoordinatesGenerator || bT,
        qT = RT.horizontalCoordinatesGenerator || gT,
        zT = RT.horizontalPoints,
        sT = RT.verticalPoints;
      if ((!zT || !zT.length) && rT()(qT)) {
        var aT = iT && iT.length,
          pT = qT({
            yAxis: jT ? ST(ST({}, jT), {}, {
              ticks: aT ? iT : jT.ticks
            }) : void 0,
            width: hT,
            height: WT,
            offset: BT
          }, !!aT || ET);
        (0, xT.d)(Array.isArray(pT), "horizontalCoordinatesGenerator should return Array but instead it returned [".concat(FT(pT), "]")), Array.isArray(pT) && (zT = pT)
      }
      if ((!sT || !sT.length) && rT()(PT)) {
        var nT = cT && cT.length,
          vT = PT({
            xAxis: KT ? ST(ST({}, KT), {}, {
              ticks: nT ? cT : KT.ticks
            }) : void 0,
            width: hT,
            height: WT,
            offset: BT
          }, !!nT || ET);
        (0, xT.d)(Array.isArray(vT), "verticalCoordinatesGenerator should return Array but instead it returned [".concat(FT(vT), "]")), Array.isArray(vT) && (sT = vT)
      }
      return dT.createElement("g", {
        className: "recharts-cartesian-grid"
      }, dT.createElement(uT, {
        fill: RT.fill,
        fillOpacity: RT.fillOpacity,
        x: RT.x,
        y: RT.y,
        width: RT.width,
        height: RT.height,
        ry: RT.ry
      }), dT.createElement(kT, DT({}, RT, {
        offset: BT,
        horizontalPoints: zT,
        xAxis: KT,
        yAxis: jT
      })), dT.createElement(XT, DT({}, RT, {
        offset: BT,
        verticalPoints: sT,
        xAxis: KT,
        yAxis: jT
      })), dT.createElement(UT, DT({}, RT, {
        horizontalPoints: zT
      })), dT.createElement(lT, DT({}, RT, {
        verticalPoints: sT
      })))
    }
    LT.displayName = "CartesianGrid"
  },
  8583: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => MT
    });
    var dT = NT(78),
      yT = NT(8340),
      rT = NT(8358),
      xT = NT(7848),
      YT = ["offset", "layout", "width", "dataKey", "data", "dataPointFormatter", "xAxis", "yAxis"];

    function GT(TT) {
      return GT = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(TT) {
        return typeof TT
      } : function(TT) {
        return TT && "function" == typeof Symbol && TT.constructor === Symbol && TT !== Symbol.prototype ? "symbol" : typeof TT
      }, GT(TT)
    }

    function oT() {
      return oT = Object.assign ? Object.assign.bind() : function(TT) {
        for (var wT = 1; wT < arguments.length; wT++) {
          var NT = arguments[wT];
          for (var dT in NT) Object.prototype.hasOwnProperty.call(NT, dT) && (TT[dT] = NT[dT])
        }
        return TT
      }, oT.apply(this, arguments)
    }

    function VT(TT, wT) {
      return function(TT) {
        if (Array.isArray(TT)) return TT
      }(TT) || function(TT, wT) {
        var NT = null == TT ? null : "undefined" != typeof Symbol && TT[Symbol.iterator] || TT["@@iterator"];
        if (null != NT) {
          var dT, yT, rT, xT, YT = [],
            GT = !0,
            oT = !1;
          try {
            if (rT = (NT = NT.call(TT)).next, 0 === wT) {
              if (Object(NT) !== NT) return;
              GT = !1
            } else
              for (; !(GT = (dT = rT.call(NT)).done) && (YT.push(dT.value), YT.length !== wT); GT = !0);
          } catch (TT) {
            oT = !0, yT = TT
          } finally {
            try {
              if (!GT && null != NT.return && (xT = NT.return(), Object(xT) !== xT)) return
            } finally {
              if (oT) throw yT
            }
          }
          return YT
        }
      }(TT, wT) || function(TT, wT) {
        if (!TT) return;
        if ("string" === typeof TT) return hT(TT, wT);
        var NT = Object.prototype.toString.call(TT).slice(8, -1);
        "Object" === NT && TT.constructor && (NT = TT.constructor.name);
        if ("Map" === NT || "Set" === NT) return Array.from(TT);
        if ("Arguments" === NT || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(NT)) return hT(TT, wT)
      }(TT, wT) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function hT(TT, wT) {
      (null == wT || wT > TT.length) && (wT = TT.length);
      for (var NT = 0, dT = new Array(wT); NT < wT; NT++) dT[NT] = TT[NT];
      return dT
    }

    function mT(TT, wT) {
      if (null == TT) return {};
      var NT, dT, yT = function(TT, wT) {
        if (null == TT) return {};
        var NT = {};
        for (var dT in TT)
          if (Object.prototype.hasOwnProperty.call(TT, dT)) {
            if (wT.indexOf(dT) >= 0) continue;
            NT[dT] = TT[dT]
          } return NT
      }(TT, wT);
      if (Object.getOwnPropertySymbols) {
        var rT = Object.getOwnPropertySymbols(TT);
        for (dT = 0; dT < rT.length; dT++) NT = rT[dT], wT.indexOf(NT) >= 0 || Object.prototype.propertyIsEnumerable.call(TT, NT) && (yT[NT] = TT[NT])
      }
      return yT
    }

    function WT(TT, wT) {
      for (var NT = 0; NT < wT.length; NT++) {
        var dT = wT[NT];
        dT.enumerable = dT.enumerable || !1, dT.configurable = !0, "value" in dT && (dT.writable = !0), Object.defineProperty(TT, DT(dT.key), dT)
      }
    }

    function BT(TT, wT, NT) {
      return wT = RT(wT),
        function(TT, wT) {
          if (wT && ("object" === GT(wT) || "function" === typeof wT)) return wT;
          if (void 0 !== wT) throw new TypeError("Derived constructors may only return object or undefined");
          return function(TT) {
            if (void 0 === TT) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return TT
          }(TT)
        }(TT, FT() ? Reflect.construct(wT, NT || [], RT(TT).constructor) : wT.apply(TT, NT))
    }

    function FT() {
      try {
        var TT = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (TT) {}
      return (FT = function() {
        return !!TT
      })()
    }

    function RT(TT) {
      return RT = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(TT) {
        return TT.__proto__ || Object.getPrototypeOf(TT)
      }, RT(TT)
    }

    function ST(TT, wT) {
      return ST = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(TT, wT) {
        return TT.__proto__ = wT, TT
      }, ST(TT, wT)
    }

    function AT(TT, wT, NT) {
      return (wT = DT(wT)) in TT ? Object.defineProperty(TT, wT, {
        value: NT,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : TT[wT] = NT, TT
    }

    function DT(TT) {
      var wT = function(TT, wT) {
        if ("object" != GT(TT) || !TT) return TT;
        var NT = TT[Symbol.toPrimitive];
        if (void 0 !== NT) {
          var dT = NT.call(TT, wT || "default");
          if ("object" != GT(dT)) return dT;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === wT ? String : Number)(TT)
      }(TT, "string");
      return "symbol" == GT(wT) ? wT : wT + ""
    }
    var MT = function(TT) {
      function wT() {
        return function(TT, wT) {
          if (!(TT instanceof wT)) throw new TypeError("Cannot call a class as a function")
        }(this, wT), BT(this, wT, arguments)
      }
      return function(TT, wT) {
        if ("function" !== typeof wT && null !== wT) throw new TypeError("Super expression must either be null or a function");
        TT.prototype = Object.create(wT && wT.prototype, {
          constructor: {
            value: TT,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(TT, "prototype", {
          writable: !1
        }), wT && ST(TT, wT)
      }(wT, TT), NT = wT, (GT = [{
        key: "render",
        value: function() {
          var TT = this.props,
            wT = TT.offset,
            NT = TT.layout,
            GT = TT.width,
            hT = TT.dataKey,
            WT = TT.data,
            BT = TT.dataPointFormatter,
            FT = TT.xAxis,
            RT = TT.yAxis,
            ST = mT(TT, YT),
            AT = (0, xT.e)(ST, !1);
          "x" === this.props.direction && "number" !== FT.type && (0, yT.b)(!1);
          var DT = WT.map((function(TT) {
            var yT = BT(TT, hT),
              xT = yT.x,
              YT = yT.y,
              mT = yT.value,
              WT = yT.errorVal;
            if (!WT) return null;
            var ST, DT, MT = [];
            if (Array.isArray(WT)) {
              var uT = VT(WT, 2);
              ST = uT[0], DT = uT[1]
            } else ST = DT = WT;
            if ("vertical" === NT) {
              var fT = FT.scale,
                kT = YT + wT,
                XT = kT + GT,
                UT = kT - GT,
                lT = fT(mT - ST),
                bT = fT(mT + DT);
              MT.push({
                x1: bT,
                y1: XT,
                x2: bT,
                y2: UT
              }), MT.push({
                x1: lT,
                y1: kT,
                x2: bT,
                y2: kT
              }), MT.push({
                x1: lT,
                y1: XT,
                x2: lT,
                y2: UT
              })
            } else if ("horizontal" === NT) {
              var gT = RT.scale,
                eT = xT + wT,
                LT = eT - GT,
                ET = eT + GT,
                iT = gT(mT - ST),
                cT = gT(mT + DT);
              MT.push({
                x1: LT,
                y1: cT,
                x2: ET,
                y2: cT
              }), MT.push({
                x1: eT,
                y1: iT,
                x2: eT,
                y2: cT
              }), MT.push({
                x1: LT,
                y1: iT,
                x2: ET,
                y2: iT
              })
            }
            return dT.createElement(rT.c, oT({
              className: "recharts-errorBar",
              key: "bar-".concat(MT.map((function(TT) {
                return "".concat(TT.x1, "-").concat(TT.x2, "-").concat(TT.y1, "-").concat(TT.y2)
              })))
            }, AT), MT.map((function(TT) {
              return dT.createElement("line", oT({}, TT, {
                key: "line-".concat(TT.x1, "-").concat(TT.x2, "-").concat(TT.y1, "-").concat(TT.y2)
              }))
            })))
          }));
          return dT.createElement(rT.c, {
            className: "recharts-errorBars"
          }, DT)
        }
      }]) && WT(NT.prototype, GT), hT && WT(NT, hT), Object.defineProperty(NT, "prototype", {
        writable: !1
      }), NT;
      var NT, GT, hT
    }(dT.Component);
    AT(MT, "defaultProps", {
      stroke: "black",
      strokeWidth: 1.5,
      width: 5,
      offset: 0,
      layout: "horizontal"
    }), AT(MT, "displayName", "ErrorBar")
  },
  8737: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => qT
    });
    var dT = NT(78),
      yT = NT(8515),
      rT = NT(7698),
      xT = NT.n(rT),
      YT = NT(7834),
      GT = NT.n(YT),
      oT = NT(8573),
      VT = NT.n(oT),
      hT = NT(7505),
      mT = NT(8730),
      WT = NT(8505),
      BT = NT(8358),
      FT = NT(8650),
      RT = NT(8583),
      ST = NT(7602),
      AT = NT(7848),
      DT = NT(8365),
      MT = NT(8534),
      uT = ["type", "layout", "connectNulls", "ref"],
      fT = ["key"];

    function kT(TT) {
      return kT = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(TT) {
        return typeof TT
      } : function(TT) {
        return TT && "function" == typeof Symbol && TT.constructor === Symbol && TT !== Symbol.prototype ? "symbol" : typeof TT
      }, kT(TT)
    }

    function XT(TT, wT) {
      if (null == TT) return {};
      var NT, dT, yT = function(TT, wT) {
        if (null == TT) return {};
        var NT = {};
        for (var dT in TT)
          if (Object.prototype.hasOwnProperty.call(TT, dT)) {
            if (wT.indexOf(dT) >= 0) continue;
            NT[dT] = TT[dT]
          } return NT
      }(TT, wT);
      if (Object.getOwnPropertySymbols) {
        var rT = Object.getOwnPropertySymbols(TT);
        for (dT = 0; dT < rT.length; dT++) NT = rT[dT], wT.indexOf(NT) >= 0 || Object.prototype.propertyIsEnumerable.call(TT, NT) && (yT[NT] = TT[NT])
      }
      return yT
    }

    function UT() {
      return UT = Object.assign ? Object.assign.bind() : function(TT) {
        for (var wT = 1; wT < arguments.length; wT++) {
          var NT = arguments[wT];
          for (var dT in NT) Object.prototype.hasOwnProperty.call(NT, dT) && (TT[dT] = NT[dT])
        }
        return TT
      }, UT.apply(this, arguments)
    }

    function lT(TT, wT) {
      var NT = Object.keys(TT);
      if (Object.getOwnPropertySymbols) {
        var dT = Object.getOwnPropertySymbols(TT);
        wT && (dT = dT.filter((function(wT) {
          return Object.getOwnPropertyDescriptor(TT, wT).enumerable
        }))), NT.push.apply(NT, dT)
      }
      return NT
    }

    function bT(TT) {
      for (var wT = 1; wT < arguments.length; wT++) {
        var NT = null != arguments[wT] ? arguments[wT] : {};
        wT % 2 ? lT(Object(NT), !0).forEach((function(wT) {
          jT(TT, wT, NT[wT])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(TT, Object.getOwnPropertyDescriptors(NT)) : lT(Object(NT)).forEach((function(wT) {
          Object.defineProperty(TT, wT, Object.getOwnPropertyDescriptor(NT, wT))
        }))
      }
      return TT
    }

    function gT(TT) {
      return function(TT) {
        if (Array.isArray(TT)) return eT(TT)
      }(TT) || function(TT) {
        if ("undefined" !== typeof Symbol && null != TT[Symbol.iterator] || null != TT["@@iterator"]) return Array.from(TT)
      }(TT) || function(TT, wT) {
        if (!TT) return;
        if ("string" === typeof TT) return eT(TT, wT);
        var NT = Object.prototype.toString.call(TT).slice(8, -1);
        "Object" === NT && TT.constructor && (NT = TT.constructor.name);
        if ("Map" === NT || "Set" === NT) return Array.from(TT);
        if ("Arguments" === NT || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(NT)) return eT(TT, wT)
      }(TT) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function eT(TT, wT) {
      (null == wT || wT > TT.length) && (wT = TT.length);
      for (var NT = 0, dT = new Array(wT); NT < wT; NT++) dT[NT] = TT[NT];
      return dT
    }

    function LT(TT, wT) {
      for (var NT = 0; NT < wT.length; NT++) {
        var dT = wT[NT];
        dT.enumerable = dT.enumerable || !1, dT.configurable = !0, "value" in dT && (dT.writable = !0), Object.defineProperty(TT, PT(dT.key), dT)
      }
    }

    function ET(TT, wT, NT) {
      return wT = cT(wT),
        function(TT, wT) {
          if (wT && ("object" === kT(wT) || "function" === typeof wT)) return wT;
          if (void 0 !== wT) throw new TypeError("Derived constructors may only return object or undefined");
          return function(TT) {
            if (void 0 === TT) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return TT
          }(TT)
        }(TT, iT() ? Reflect.construct(wT, NT || [], cT(TT).constructor) : wT.apply(TT, NT))
    }

    function iT() {
      try {
        var TT = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (TT) {}
      return (iT = function() {
        return !!TT
      })()
    }

    function cT(TT) {
      return cT = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(TT) {
        return TT.__proto__ || Object.getPrototypeOf(TT)
      }, cT(TT)
    }

    function KT(TT, wT) {
      return KT = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(TT, wT) {
        return TT.__proto__ = wT, TT
      }, KT(TT, wT)
    }

    function jT(TT, wT, NT) {
      return (wT = PT(wT)) in TT ? Object.defineProperty(TT, wT, {
        value: NT,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : TT[wT] = NT, TT
    }

    function PT(TT) {
      var wT = function(TT, wT) {
        if ("object" != kT(TT) || !TT) return TT;
        var NT = TT[Symbol.toPrimitive];
        if (void 0 !== NT) {
          var dT = NT.call(TT, wT || "default");
          if ("object" != kT(dT)) return dT;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === wT ? String : Number)(TT)
      }(TT, "string");
      return "symbol" == kT(wT) ? wT : wT + ""
    }
    var qT = function(TT) {
      function wT() {
        var TT;
        ! function(TT, wT) {
          if (!(TT instanceof wT)) throw new TypeError("Cannot call a class as a function")
        }(this, wT);
        for (var NT = arguments.length, dT = new Array(NT), yT = 0; yT < NT; yT++) dT[yT] = arguments[yT];
        return jT(TT = ET(this, wT, [].concat(dT)), "state", {
          isAnimationFinished: !0,
          totalLength: 0
        }), jT(TT, "generateSimpleStrokeDasharray", (function(TT, wT) {
          return "".concat(wT, "px ").concat(TT - wT, "px")
        })), jT(TT, "getStrokeDasharray", (function(NT, dT, yT) {
          var rT = yT.reduce((function(TT, wT) {
            return TT + wT
          }));
          if (!rT) return TT.generateSimpleStrokeDasharray(dT, NT);
          for (var xT = Math.floor(NT / rT), YT = NT % rT, GT = dT - NT, oT = [], VT = 0, hT = 0; VT < yT.length; hT += yT[VT], ++VT)
            if (hT + yT[VT] > YT) {
              oT = [].concat(gT(yT.slice(0, VT)), [YT - hT]);
              break
            } var mT = oT.length % 2 === 0 ? [0, GT] : [GT];
          return [].concat(gT(wT.repeat(yT, xT)), gT(oT), mT).map((function(TT) {
            return "".concat(TT, "px")
          })).join(", ")
        })), jT(TT, "id", (0, ST.I)("recharts-line-")), jT(TT, "pathRef", (function(wT) {
          TT.mainCurve = wT
        })), jT(TT, "handleAnimationEnd", (function() {
          TT.setState({
            isAnimationFinished: !0
          }), TT.props.onAnimationEnd && TT.props.onAnimationEnd()
        })), jT(TT, "handleAnimationStart", (function() {
          TT.setState({
            isAnimationFinished: !1
          }), TT.props.onAnimationStart && TT.props.onAnimationStart()
        })), TT
      }
      return function(TT, wT) {
        if ("function" !== typeof wT && null !== wT) throw new TypeError("Super expression must either be null or a function");
        TT.prototype = Object.create(wT && wT.prototype, {
          constructor: {
            value: TT,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(TT, "prototype", {
          writable: !1
        }), wT && KT(TT, wT)
      }(wT, TT), NT = wT, rT = [{
        key: "componentDidMount",
        value: function() {
          if (this.props.isAnimationActive) {
            var TT = this.getTotalLength();
            this.setState({
              totalLength: TT
            })
          }
        }
      }, {
        key: "componentDidUpdate",
        value: function() {
          if (this.props.isAnimationActive) {
            var TT = this.getTotalLength();
            TT !== this.state.totalLength && this.setState({
              totalLength: TT
            })
          }
        }
      }, {
        key: "getTotalLength",
        value: function() {
          var TT = this.mainCurve;
          try {
            return TT && TT.getTotalLength && TT.getTotalLength() || 0
          } catch (wT) {
            return 0
          }
        }
      }, {
        key: "renderErrorBar",
        value: function(TT, wT) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var NT = this.props,
            yT = NT.points,
            rT = NT.xAxis,
            xT = NT.yAxis,
            YT = NT.layout,
            GT = NT.children,
            oT = (0, AT.g)(GT, RT.d);
          if (!oT) return null;
          var VT = function(TT, wT) {
              return {
                x: TT.x,
                y: TT.y,
                value: TT.value,
                errorVal: (0, MT._)(TT.payload, wT)
              }
            },
            hT = {
              clipPath: TT ? "url(#clipPath-".concat(wT, ")") : null
            };
          return dT.createElement(BT.c, hT, oT.map((function(TT) {
            return dT.cloneElement(TT, {
              key: "bar-".concat(TT.props.dataKey),
              data: yT,
              xAxis: rT,
              yAxis: xT,
              layout: YT,
              dataPointFormatter: VT
            })
          })))
        }
      }, {
        key: "renderDots",
        value: function(TT, NT, yT) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var rT = this.props,
            xT = rT.dot,
            YT = rT.points,
            GT = rT.dataKey,
            oT = (0, AT.e)(this.props, !1),
            VT = (0, AT.e)(xT, !0),
            hT = YT.map((function(TT, NT) {
              var dT = bT(bT(bT({
                key: "dot-".concat(NT),
                r: 3
              }, oT), VT), {}, {
                index: NT,
                cx: TT.x,
                cy: TT.y,
                value: TT.value,
                dataKey: GT,
                payload: TT.payload,
                points: YT
              });
              return wT.renderDotItem(xT, dT)
            })),
            mT = {
              clipPath: TT ? "url(#clipPath-".concat(NT ? "" : "dots-").concat(yT, ")") : null
            };
          return dT.createElement(BT.c, UT({
            className: "recharts-line-dots",
            key: "dots"
          }, mT), hT)
        }
      }, {
        key: "renderCurveStatically",
        value: function(TT, wT, NT, yT) {
          var rT = this.props,
            xT = rT.type,
            YT = rT.layout,
            GT = rT.connectNulls,
            oT = (rT.ref, XT(rT, uT)),
            VT = bT(bT(bT({}, (0, AT.e)(oT, !0)), {}, {
              fill: "none",
              className: "recharts-line-curve",
              clipPath: wT ? "url(#clipPath-".concat(NT, ")") : null,
              points: TT
            }, yT), {}, {
              type: xT,
              layout: YT,
              connectNulls: GT
            });
          return dT.createElement(mT.b, UT({}, VT, {
            pathRef: this.pathRef
          }))
        }
      }, {
        key: "renderCurveWithAnimation",
        value: function(TT, wT) {
          var NT = this,
            rT = this.props,
            xT = rT.points,
            YT = rT.strokeDasharray,
            GT = rT.isAnimationActive,
            oT = rT.animationBegin,
            VT = rT.animationDuration,
            hT = rT.animationEasing,
            mT = rT.animationId,
            WT = rT.animateNewValues,
            BT = rT.width,
            FT = rT.height,
            RT = this.state,
            AT = RT.prevPoints,
            DT = RT.totalLength;
          return dT.createElement(yT.d, {
            Jh: oT,
            duration: VT,
            isActive: GT,
            easing: hT,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "line-".concat(mT),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(dT) {
            var yT = dT.t;
            if (AT) {
              var rT = AT.length / xT.length,
                GT = xT.map((function(TT, wT) {
                  var NT = Math.floor(wT * rT);
                  if (AT[NT]) {
                    var dT = AT[NT],
                      xT = (0, ST.r)(dT.x, TT.x),
                      YT = (0, ST.r)(dT.y, TT.y);
                    return bT(bT({}, TT), {}, {
                      x: xT(yT),
                      y: YT(yT)
                    })
                  }
                  if (WT) {
                    var GT = (0, ST.r)(2 * BT, TT.x),
                      oT = (0, ST.r)(FT / 2, TT.y);
                    return bT(bT({}, TT), {}, {
                      x: GT(yT),
                      y: oT(yT)
                    })
                  }
                  return bT(bT({}, TT), {}, {
                    x: TT.x,
                    y: TT.y
                  })
                }));
              return NT.renderCurveStatically(GT, TT, wT)
            }
            var oT, VT = (0, ST.r)(0, DT)(yT);
            if (YT) {
              var hT = "".concat(YT).split(/[,\s]+/gim).map((function(TT) {
                return parseFloat(TT)
              }));
              oT = NT.getStrokeDasharray(VT, DT, hT)
            } else oT = NT.generateSimpleStrokeDasharray(DT, VT);
            return NT.renderCurveStatically(xT, TT, wT, {
              strokeDasharray: oT
            })
          }))
        }
      }, {
        key: "renderCurve",
        value: function(TT, wT) {
          var NT = this.props,
            dT = NT.points,
            yT = NT.isAnimationActive,
            rT = this.state,
            xT = rT.prevPoints,
            YT = rT.totalLength;
          return yT && dT && dT.length && (!xT && YT > 0 || !VT()(xT, dT)) ? this.renderCurveWithAnimation(TT, wT) : this.renderCurveStatically(dT, TT, wT)
        }
      }, {
        key: "render",
        value: function() {
          var TT, wT = this.props,
            NT = wT.hide,
            yT = wT.dot,
            rT = wT.points,
            xT = wT.className,
            YT = wT.xAxis,
            oT = wT.yAxis,
            VT = wT.top,
            mT = wT.left,
            WT = wT.width,
            RT = wT.height,
            ST = wT.isAnimationActive,
            DT = wT.id;
          if (NT || !rT || !rT.length) return null;
          var MT = this.state.isAnimationFinished,
            uT = 1 === rT.length,
            fT = (0, hT.c)("recharts-line", xT),
            kT = YT && YT.allowDataOverflow,
            XT = oT && oT.allowDataOverflow,
            UT = kT || XT,
            lT = GT()(DT) ? this.id : DT,
            bT = null !== (TT = (0, AT.e)(yT, !1)) && void 0 !== TT ? TT : {
              r: 3,
              strokeWidth: 2
            },
            gT = bT.r,
            eT = void 0 === gT ? 3 : gT,
            LT = bT.strokeWidth,
            ET = void 0 === LT ? 2 : LT,
            iT = ((0, AT.p)(yT) ? yT : {}).clipDot,
            cT = void 0 === iT || iT,
            KT = 2 * eT + ET;
          return dT.createElement(BT.c, {
            className: fT
          }, kT || XT ? dT.createElement("defs", null, dT.createElement("clipPath", {
            id: "clipPath-".concat(lT)
          }, dT.createElement("rect", {
            x: kT ? mT : mT - WT / 2,
            y: XT ? VT : VT - RT / 2,
            width: kT ? WT : 2 * WT,
            height: XT ? RT : 2 * RT
          })), !cT && dT.createElement("clipPath", {
            id: "clipPath-dots-".concat(lT)
          }, dT.createElement("rect", {
            x: mT - KT / 2,
            y: VT - KT / 2,
            width: WT + KT,
            height: RT + KT
          }))) : null, !uT && this.renderCurve(UT, lT), this.renderErrorBar(UT, lT), (uT || yT) && this.renderDots(UT, cT, lT), (!ST || MT) && FT.d.renderCallByParent(this.props, rT))
        }
      }], YT = [{
        key: "getDerivedStateFromProps",
        value: function(TT, wT) {
          return TT.animationId !== wT.prevAnimationId ? {
            prevAnimationId: TT.animationId,
            curPoints: TT.points,
            prevPoints: wT.curPoints
          } : TT.points !== wT.curPoints ? {
            curPoints: TT.points
          } : null
        }
      }, {
        key: "repeat",
        value: function(TT, wT) {
          for (var NT = TT.length % 2 !== 0 ? [].concat(gT(TT), [0]) : TT, dT = [], yT = 0; yT < wT; ++yT) dT = [].concat(gT(dT), gT(NT));
          return dT
        }
      }, {
        key: "renderDotItem",
        value: function(TT, wT) {
          var NT;
          if (dT.isValidElement(TT)) NT = dT.cloneElement(TT, wT);
          else if (xT()(TT)) NT = TT(wT);
          else {
            var yT = wT.key,
              rT = XT(wT, fT),
              YT = (0, hT.c)("recharts-line-dot", "boolean" !== typeof TT ? TT.className : "");
            NT = dT.createElement(WT.d, UT({
              key: yT
            }, rT, {
              className: YT
            }))
          }
          return NT
        }
      }], rT && LT(NT.prototype, rT), YT && LT(NT, YT), Object.defineProperty(NT, "prototype", {
        writable: !1
      }), NT;
      var NT, rT, YT
    }(dT.PureComponent);
    jT(qT, "displayName", "Line"), jT(qT, "defaultProps", {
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
      isAnimationActive: !DT.d.isSsr,
      animateNewValues: !0,
      animationBegin: 0,
      animationDuration: 1500,
      animationEasing: "ease",
      hide: !1,
      label: !1
    }), jT(qT, "getComposedData", (function(TT) {
      var wT = TT.props,
        NT = TT.xAxis,
        dT = TT.yAxis,
        yT = TT.xAxisTicks,
        rT = TT.yAxisTicks,
        xT = TT.dataKey,
        YT = TT.bandSize,
        oT = TT.displayedData,
        VT = TT.offset,
        hT = wT.layout;
      return bT({
        points: oT.map((function(TT, wT) {
          var oT = (0, MT._)(TT, xT);
          return "horizontal" === hT ? {
            x: (0, MT.A)({
              axis: NT,
              ticks: yT,
              bandSize: YT,
              entry: TT,
              index: wT
            }),
            y: GT()(oT) ? null : dT.scale(oT),
            value: oT,
            payload: TT
          } : {
            x: GT()(oT) ? null : NT.scale(oT),
            y: (0, MT.A)({
              axis: dT,
              ticks: rT,
              bandSize: YT,
              entry: TT,
              index: wT
            }),
            value: oT,
            payload: TT
          }
        })),
        layout: hT
      }, VT)
    }))
  },
  8690: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => ET
    });
    var dT = NT(78),
      yT = NT(7698),
      rT = NT.n(yT),
      xT = NT(8692),
      YT = NT.n(xT),
      GT = NT(7505),
      oT = NT(8358),
      VT = NT(8600),
      hT = NT(8610),
      mT = NT(7602),
      WT = NT(8619),
      BT = NT(7843),
      FT = NT(7848),
      RT = NT(8704);

    function ST(TT) {
      return ST = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(TT) {
        return typeof TT
      } : function(TT) {
        return TT && "function" == typeof Symbol && TT.constructor === Symbol && TT !== Symbol.prototype ? "symbol" : typeof TT
      }, ST(TT)
    }

    function AT(TT, wT) {
      for (var NT = 0; NT < wT.length; NT++) {
        var dT = wT[NT];
        dT.enumerable = dT.enumerable || !1, dT.configurable = !0, "value" in dT && (dT.writable = !0), Object.defineProperty(TT, lT(dT.key), dT)
      }
    }

    function DT(TT, wT, NT) {
      return wT = uT(wT),
        function(TT, wT) {
          if (wT && ("object" === ST(wT) || "function" === typeof wT)) return wT;
          if (void 0 !== wT) throw new TypeError("Derived constructors may only return object or undefined");
          return function(TT) {
            if (void 0 === TT) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return TT
          }(TT)
        }(TT, MT() ? Reflect.construct(wT, NT || [], uT(TT).constructor) : wT.apply(TT, NT))
    }

    function MT() {
      try {
        var TT = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (TT) {}
      return (MT = function() {
        return !!TT
      })()
    }

    function uT(TT) {
      return uT = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(TT) {
        return TT.__proto__ || Object.getPrototypeOf(TT)
      }, uT(TT)
    }

    function fT(TT, wT) {
      return fT = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(TT, wT) {
        return TT.__proto__ = wT, TT
      }, fT(TT, wT)
    }

    function kT(TT, wT) {
      var NT = Object.keys(TT);
      if (Object.getOwnPropertySymbols) {
        var dT = Object.getOwnPropertySymbols(TT);
        wT && (dT = dT.filter((function(wT) {
          return Object.getOwnPropertyDescriptor(TT, wT).enumerable
        }))), NT.push.apply(NT, dT)
      }
      return NT
    }

    function XT(TT) {
      for (var wT = 1; wT < arguments.length; wT++) {
        var NT = null != arguments[wT] ? arguments[wT] : {};
        wT % 2 ? kT(Object(NT), !0).forEach((function(wT) {
          UT(TT, wT, NT[wT])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(TT, Object.getOwnPropertyDescriptors(NT)) : kT(Object(NT)).forEach((function(wT) {
          Object.defineProperty(TT, wT, Object.getOwnPropertyDescriptor(NT, wT))
        }))
      }
      return TT
    }

    function UT(TT, wT, NT) {
      return (wT = lT(wT)) in TT ? Object.defineProperty(TT, wT, {
        value: NT,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : TT[wT] = NT, TT
    }

    function lT(TT) {
      var wT = function(TT, wT) {
        if ("object" != ST(TT) || !TT) return TT;
        var NT = TT[Symbol.toPrimitive];
        if (void 0 !== NT) {
          var dT = NT.call(TT, wT || "default");
          if ("object" != ST(dT)) return dT;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === wT ? String : Number)(TT)
      }(TT, "string");
      return "symbol" == ST(wT) ? wT : wT + ""
    }

    function bT(TT, wT) {
      return function(TT) {
        if (Array.isArray(TT)) return TT
      }(TT) || function(TT, wT) {
        var NT = null == TT ? null : "undefined" != typeof Symbol && TT[Symbol.iterator] || TT["@@iterator"];
        if (null != NT) {
          var dT, yT, rT, xT, YT = [],
            GT = !0,
            oT = !1;
          try {
            if (rT = (NT = NT.call(TT)).next, 0 === wT) {
              if (Object(NT) !== NT) return;
              GT = !1
            } else
              for (; !(GT = (dT = rT.call(NT)).done) && (YT.push(dT.value), YT.length !== wT); GT = !0);
          } catch (TT) {
            oT = !0, yT = TT
          } finally {
            try {
              if (!GT && null != NT.return && (xT = NT.return(), Object(xT) !== xT)) return
            } finally {
              if (oT) throw yT
            }
          }
          return YT
        }
      }(TT, wT) || function(TT, wT) {
        if (!TT) return;
        if ("string" === typeof TT) return gT(TT, wT);
        var NT = Object.prototype.toString.call(TT).slice(8, -1);
        "Object" === NT && TT.constructor && (NT = TT.constructor.name);
        if ("Map" === NT || "Set" === NT) return Array.from(TT);
        if ("Arguments" === NT || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(NT)) return gT(TT, wT)
      }(TT, wT) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function gT(TT, wT) {
      (null == wT || wT > TT.length) && (wT = TT.length);
      for (var NT = 0, dT = new Array(wT); NT < wT; NT++) dT[NT] = TT[NT];
      return dT
    }

    function eT() {
      return eT = Object.assign ? Object.assign.bind() : function(TT) {
        for (var wT = 1; wT < arguments.length; wT++) {
          var NT = arguments[wT];
          for (var dT in NT) Object.prototype.hasOwnProperty.call(NT, dT) && (TT[dT] = NT[dT])
        }
        return TT
      }, eT.apply(this, arguments)
    }

    function LT(TT) {
      var wT = TT.x,
        NT = TT.y,
        yT = TT.segment,
        xT = TT.xAxisId,
        ST = TT.yAxisId,
        AT = TT.shape,
        DT = TT.className,
        MT = TT.alwaysShow,
        uT = (0, RT.n)(),
        fT = (0, RT.w)(xT),
        kT = (0, RT.z)(ST),
        UT = (0, RT.u)();
      if (!uT || !UT) return null;
      (0, BT.d)(void 0 === MT, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.');
      var lT = function(TT, wT, NT, dT, yT, rT, xT, GT, oT) {
        var VT = yT.x,
          mT = yT.y,
          WT = yT.width,
          BT = yT.height;
        if (NT) {
          var FT = oT.y,
            RT = TT.y.apply(FT, {
              position: rT
            });
          if ((0, hT.b)(oT, "discard") && !TT.y.isInRange(RT)) return null;
          var ST = [{
            x: VT + WT,
            y: RT
          }, {
            x: VT,
            y: RT
          }];
          return "left" === GT ? ST.reverse() : ST
        }
        if (wT) {
          var AT = oT.x,
            DT = TT.x.apply(AT, {
              position: rT
            });
          if ((0, hT.b)(oT, "discard") && !TT.x.isInRange(DT)) return null;
          var MT = [{
            x: DT,
            y: mT + BT
          }, {
            x: DT,
            y: mT
          }];
          return "top" === xT ? MT.reverse() : MT
        }
        if (dT) {
          var uT = oT.segment.map((function(wT) {
            return TT.apply(wT, {
              position: rT
            })
          }));
          return (0, hT.b)(oT, "discard") && YT()(uT, (function(wT) {
            return !TT.isInRange(wT)
          })) ? null : uT
        }
        return null
      }((0, WT.b)({
        x: fT.scale,
        y: kT.scale
      }), (0, mT.w)(wT), (0, mT.w)(NT), yT && 2 === yT.length, UT, TT.position, fT.orientation, kT.orientation, TT);
      if (!lT) return null;
      var gT = bT(lT, 2),
        LT = gT[0],
        ET = LT.x,
        iT = LT.y,
        cT = gT[1],
        KT = cT.x,
        jT = cT.y,
        PT = XT(XT({
          clipPath: (0, hT.b)(TT, "hidden") ? "url(#".concat(uT, ")") : void 0
        }, (0, FT.e)(TT, !0)), {}, {
          x1: ET,
          y1: iT,
          x2: KT,
          y2: jT
        });
      return dT.createElement(oT.c, {
        className: (0, GT.c)("recharts-reference-line", DT)
      }, function(TT, wT) {
        return dT.isValidElement(TT) ? dT.cloneElement(TT, wT) : rT()(TT) ? TT(wT) : dT.createElement("line", eT({}, wT, {
          className: "recharts-reference-line-line"
        }))
      }(AT, PT), VT.d.renderCallByParent(TT, (0, WT.k)({
        x1: ET,
        y1: iT,
        x2: KT,
        y2: jT
      })))
    }
    var ET = function(TT) {
      function wT() {
        return function(TT, wT) {
          if (!(TT instanceof wT)) throw new TypeError("Cannot call a class as a function")
        }(this, wT), DT(this, wT, arguments)
      }
      return function(TT, wT) {
        if ("function" !== typeof wT && null !== wT) throw new TypeError("Super expression must either be null or a function");
        TT.prototype = Object.create(wT && wT.prototype, {
          constructor: {
            value: TT,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(TT, "prototype", {
          writable: !1
        }), wT && fT(TT, wT)
      }(wT, TT), NT = wT, (yT = [{
        key: "render",
        value: function() {
          return dT.createElement(LT, this.props)
        }
      }]) && AT(NT.prototype, yT), rT && AT(NT, rT), Object.defineProperty(NT, "prototype", {
        writable: !1
      }), NT;
      var NT, yT, rT
    }(dT.Component);
    UT(ET, "displayName", "ReferenceLine"), UT(ET, "defaultProps", {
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
  8741: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => AT
    });
    var dT = NT(78),
      yT = NT(7505),
      rT = NT(8704),
      xT = NT(8745),
      YT = NT(8534);

    function GT(TT) {
      return GT = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(TT) {
        return typeof TT
      } : function(TT) {
        return TT && "function" == typeof Symbol && TT.constructor === Symbol && TT !== Symbol.prototype ? "symbol" : typeof TT
      }, GT(TT)
    }

    function oT(TT, wT) {
      for (var NT = 0; NT < wT.length; NT++) {
        var dT = wT[NT];
        dT.enumerable = dT.enumerable || !1, dT.configurable = !0, "value" in dT && (dT.writable = !0), Object.defineProperty(TT, FT(dT.key), dT)
      }
    }

    function VT(TT, wT, NT) {
      return wT = mT(wT),
        function(TT, wT) {
          if (wT && ("object" === GT(wT) || "function" === typeof wT)) return wT;
          if (void 0 !== wT) throw new TypeError("Derived constructors may only return object or undefined");
          return function(TT) {
            if (void 0 === TT) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return TT
          }(TT)
        }(TT, hT() ? Reflect.construct(wT, NT || [], mT(TT).constructor) : wT.apply(TT, NT))
    }

    function hT() {
      try {
        var TT = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (TT) {}
      return (hT = function() {
        return !!TT
      })()
    }

    function mT(TT) {
      return mT = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(TT) {
        return TT.__proto__ || Object.getPrototypeOf(TT)
      }, mT(TT)
    }

    function WT(TT, wT) {
      return WT = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(TT, wT) {
        return TT.__proto__ = wT, TT
      }, WT(TT, wT)
    }

    function BT(TT, wT, NT) {
      return (wT = FT(wT)) in TT ? Object.defineProperty(TT, wT, {
        value: NT,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : TT[wT] = NT, TT
    }

    function FT(TT) {
      var wT = function(TT, wT) {
        if ("object" != GT(TT) || !TT) return TT;
        var NT = TT[Symbol.toPrimitive];
        if (void 0 !== NT) {
          var dT = NT.call(TT, wT || "default");
          if ("object" != GT(dT)) return dT;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === wT ? String : Number)(TT)
      }(TT, "string");
      return "symbol" == GT(wT) ? wT : wT + ""
    }

    function RT() {
      return RT = Object.assign ? Object.assign.bind() : function(TT) {
        for (var wT = 1; wT < arguments.length; wT++) {
          var NT = arguments[wT];
          for (var dT in NT) Object.prototype.hasOwnProperty.call(NT, dT) && (TT[dT] = NT[dT])
        }
        return TT
      }, RT.apply(this, arguments)
    }

    function ST(TT) {
      var wT = TT.xAxisId,
        NT = (0, rT.m)(),
        GT = (0, rT.i)(),
        oT = (0, rT.w)(wT);
      return null == oT ? null : dT.createElement(xT.d, RT({}, oT, {
        className: (0, yT.c)("recharts-".concat(oT.axisType, " ").concat(oT.axisType), oT.className),
        viewBox: {
          x: 0,
          y: 0,
          width: NT,
          height: GT
        },
        ticksGenerator: function(TT) {
          return (0, YT.Q)(TT, !0)
        }
      }))
    }
    var AT = function(TT) {
      function wT() {
        return function(TT, wT) {
          if (!(TT instanceof wT)) throw new TypeError("Cannot call a class as a function")
        }(this, wT), VT(this, wT, arguments)
      }
      return function(TT, wT) {
        if ("function" !== typeof wT && null !== wT) throw new TypeError("Super expression must either be null or a function");
        TT.prototype = Object.create(wT && wT.prototype, {
          constructor: {
            value: TT,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(TT, "prototype", {
          writable: !1
        }), wT && WT(TT, wT)
      }(wT, TT), NT = wT, (yT = [{
        key: "render",
        value: function() {
          return dT.createElement(ST, this.props)
        }
      }]) && oT(NT.prototype, yT), rT && oT(NT, rT), Object.defineProperty(NT, "prototype", {
        writable: !1
      }), NT;
      var NT, yT, rT
    }(dT.Component);
    BT(AT, "displayName", "XAxis"), BT(AT, "defaultProps", {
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
  8757: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => AT
    });
    var dT = NT(78),
      yT = NT(7505),
      rT = NT(8704),
      xT = NT(8745),
      YT = NT(8534);

    function GT(TT) {
      return GT = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(TT) {
        return typeof TT
      } : function(TT) {
        return TT && "function" == typeof Symbol && TT.constructor === Symbol && TT !== Symbol.prototype ? "symbol" : typeof TT
      }, GT(TT)
    }

    function oT(TT, wT) {
      for (var NT = 0; NT < wT.length; NT++) {
        var dT = wT[NT];
        dT.enumerable = dT.enumerable || !1, dT.configurable = !0, "value" in dT && (dT.writable = !0), Object.defineProperty(TT, FT(dT.key), dT)
      }
    }

    function VT(TT, wT, NT) {
      return wT = mT(wT),
        function(TT, wT) {
          if (wT && ("object" === GT(wT) || "function" === typeof wT)) return wT;
          if (void 0 !== wT) throw new TypeError("Derived constructors may only return object or undefined");
          return function(TT) {
            if (void 0 === TT) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return TT
          }(TT)
        }(TT, hT() ? Reflect.construct(wT, NT || [], mT(TT).constructor) : wT.apply(TT, NT))
    }

    function hT() {
      try {
        var TT = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (TT) {}
      return (hT = function() {
        return !!TT
      })()
    }

    function mT(TT) {
      return mT = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(TT) {
        return TT.__proto__ || Object.getPrototypeOf(TT)
      }, mT(TT)
    }

    function WT(TT, wT) {
      return WT = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(TT, wT) {
        return TT.__proto__ = wT, TT
      }, WT(TT, wT)
    }

    function BT(TT, wT, NT) {
      return (wT = FT(wT)) in TT ? Object.defineProperty(TT, wT, {
        value: NT,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : TT[wT] = NT, TT
    }

    function FT(TT) {
      var wT = function(TT, wT) {
        if ("object" != GT(TT) || !TT) return TT;
        var NT = TT[Symbol.toPrimitive];
        if (void 0 !== NT) {
          var dT = NT.call(TT, wT || "default");
          if ("object" != GT(dT)) return dT;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === wT ? String : Number)(TT)
      }(TT, "string");
      return "symbol" == GT(wT) ? wT : wT + ""
    }

    function RT() {
      return RT = Object.assign ? Object.assign.bind() : function(TT) {
        for (var wT = 1; wT < arguments.length; wT++) {
          var NT = arguments[wT];
          for (var dT in NT) Object.prototype.hasOwnProperty.call(NT, dT) && (TT[dT] = NT[dT])
        }
        return TT
      }, RT.apply(this, arguments)
    }
    var ST = function(TT) {
        var wT = TT.yAxisId,
          NT = (0, rT.m)(),
          GT = (0, rT.i)(),
          oT = (0, rT.z)(wT);
        return null == oT ? null : dT.createElement(xT.d, RT({}, oT, {
          className: (0, yT.c)("recharts-".concat(oT.axisType, " ").concat(oT.axisType), oT.className),
          viewBox: {
            x: 0,
            y: 0,
            width: NT,
            height: GT
          },
          ticksGenerator: function(TT) {
            return (0, YT.Q)(TT, !0)
          }
        }))
      },
      AT = function(TT) {
        function wT() {
          return function(TT, wT) {
            if (!(TT instanceof wT)) throw new TypeError("Cannot call a class as a function")
          }(this, wT), VT(this, wT, arguments)
        }
        return function(TT, wT) {
          if ("function" !== typeof wT && null !== wT) throw new TypeError("Super expression must either be null or a function");
          TT.prototype = Object.create(wT && wT.prototype, {
            constructor: {
              value: TT,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(TT, "prototype", {
            writable: !1
          }), wT && WT(TT, wT)
        }(wT, TT), NT = wT, (yT = [{
          key: "render",
          value: function() {
            return dT.createElement(ST, this.props)
          }
        }]) && oT(NT.prototype, yT), rT && oT(NT, rT), Object.defineProperty(NT, "prototype", {
          writable: !1
        }), NT;
        var NT, yT, rT
      }(dT.Component);
    BT(AT, "displayName", "YAxis"), BT(AT, "defaultProps", {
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
  8753: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => FT
    });
    var dT = NT(7698),
      yT = NT.n(dT),
      rT = NT(7602),
      xT = NT(8530),
      YT = NT(8365),
      GT = NT(8619);

    function oT(TT, wT, NT) {
      if (wT < 1) return [];
      if (1 === wT && void 0 === NT) return TT;
      for (var dT = [], yT = 0; yT < TT.length; yT += wT) {
        if (void 0 !== NT && !0 !== NT(TT[yT])) return;
        dT.push(TT[yT])
      }
      return dT
    }

    function VT(TT, wT, NT, dT, yT) {
      if (TT * wT < TT * dT || TT * wT > TT * yT) return !1;
      var rT = NT();
      return TT * (wT - TT * rT / 2 - dT) >= 0 && TT * (wT + TT * rT / 2 - yT) <= 0
    }

    function hT(TT) {
      return hT = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(TT) {
        return typeof TT
      } : function(TT) {
        return TT && "function" == typeof Symbol && TT.constructor === Symbol && TT !== Symbol.prototype ? "symbol" : typeof TT
      }, hT(TT)
    }

    function mT(TT, wT) {
      var NT = Object.keys(TT);
      if (Object.getOwnPropertySymbols) {
        var dT = Object.getOwnPropertySymbols(TT);
        wT && (dT = dT.filter((function(wT) {
          return Object.getOwnPropertyDescriptor(TT, wT).enumerable
        }))), NT.push.apply(NT, dT)
      }
      return NT
    }

    function WT(TT) {
      for (var wT = 1; wT < arguments.length; wT++) {
        var NT = null != arguments[wT] ? arguments[wT] : {};
        wT % 2 ? mT(Object(NT), !0).forEach((function(wT) {
          BT(TT, wT, NT[wT])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(TT, Object.getOwnPropertyDescriptors(NT)) : mT(Object(NT)).forEach((function(wT) {
          Object.defineProperty(TT, wT, Object.getOwnPropertyDescriptor(NT, wT))
        }))
      }
      return TT
    }

    function BT(TT, wT, NT) {
      return (wT = function(TT) {
        var wT = function(TT, wT) {
          if ("object" != hT(TT) || !TT) return TT;
          var NT = TT[Symbol.toPrimitive];
          if (void 0 !== NT) {
            var dT = NT.call(TT, wT || "default");
            if ("object" != hT(dT)) return dT;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === wT ? String : Number)(TT)
        }(TT, "string");
        return "symbol" == hT(wT) ? wT : wT + ""
      }(wT)) in TT ? Object.defineProperty(TT, wT, {
        value: NT,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : TT[wT] = NT, TT
    }

    function FT(TT, wT, NT) {
      var dT = TT.wm,
        hT = TT.ticks,
        mT = TT.viewBox,
        BT = TT.minTickGap,
        FT = TT.orientation,
        RT = TT.interval,
        ST = TT.tickFormatter,
        AT = TT.unit,
        DT = TT.angle;
      if (!hT || !hT.length || !dT) return [];
      if ((0, rT.x)(RT) || YT.d.isSsr) return function(TT, wT) {
        return oT(TT, wT + 1)
      }(hT, "number" === typeof RT && (0, rT.x)(RT) ? RT : 0);
      var MT = [],
        uT = "top" === FT || "bottom" === FT ? "width" : "height",
        fT = AT && "width" === uT ? (0, xT.e)(AT, {
          fontSize: wT,
          letterSpacing: NT
        }) : {
          width: 0,
          height: 0
        },
        kT = function(TT, dT) {
          var rT = yT()(ST) ? ST(TT.value, dT) : TT.value;
          return "width" === uT ? function(TT, wT, NT) {
            var dT = {
              width: TT.width + wT.width,
              height: TT.height + wT.height
            };
            return (0, GT.g)(dT, NT)
          }((0, xT.e)(rT, {
            fontSize: wT,
            letterSpacing: NT
          }), fT, DT) : (0, xT.e)(rT, {
            fontSize: wT,
            letterSpacing: NT
          })[uT]
        },
        XT = hT.length >= 2 ? (0, rT.F)(hT[1].coordinate - hT[0].coordinate) : 1,
        UT = function(TT, wT, NT) {
          var dT = "width" === NT,
            yT = TT.x,
            rT = TT.y,
            xT = TT.width,
            YT = TT.height;
          return 1 === wT ? {
            start: dT ? yT : rT,
            end: dT ? yT + xT : rT + YT
          } : {
            start: dT ? yT + xT : rT + YT,
            end: dT ? yT : rT
          }
        }(mT, XT, uT);
      return "equidistantPreserveStart" === RT ? function(TT, wT, NT, dT, yT) {
        for (var rT, xT = (dT || []).slice(), YT = wT.start, GT = wT.end, hT = 0, mT = 1, WT = YT, BT = function() {
            var wT = null === dT || void 0 === dT ? void 0 : dT[hT];
            if (void 0 === wT) return {
              v: oT(dT, mT)
            };
            var rT, xT = hT,
              BT = function() {
                return void 0 === rT && (rT = NT(wT, xT)), rT
              },
              FT = wT.coordinate,
              RT = 0 === hT || VT(TT, FT, BT, WT, GT);
            RT || (hT = 0, WT = YT, mT += 1), RT && (WT = FT + TT * (BT() / 2 + yT), hT += mT)
          }; mT <= xT.length;)
          if (rT = BT()) return rT.v;
        return []
      }(XT, UT, kT, hT, BT) : (MT = "preserveStart" === RT || "preserveStartEnd" === RT ? function(TT, wT, NT, dT, yT, rT) {
        var xT = (dT || []).slice(),
          YT = xT.length,
          GT = wT.start,
          oT = wT.end;
        if (rT) {
          var hT = dT[YT - 1],
            mT = NT(hT, YT - 1),
            BT = TT * (hT.coordinate + TT * mT / 2 - oT);
          xT[YT - 1] = hT = WT(WT({}, hT), {}, {
            tickCoord: BT > 0 ? hT.coordinate - BT * TT : hT.coordinate
          }), VT(TT, hT.tickCoord, (function() {
            return mT
          }), GT, oT) && (oT = hT.tickCoord - TT * (mT / 2 + yT), xT[YT - 1] = WT(WT({}, hT), {}, {
            isShow: !0
          }))
        }
        for (var FT = rT ? YT - 1 : YT, RT = function(wT) {
            var dT, rT = xT[wT],
              YT = function() {
                return void 0 === dT && (dT = NT(rT, wT)), dT
              };
            if (0 === wT) {
              var hT = TT * (rT.coordinate - TT * YT() / 2 - GT);
              xT[wT] = rT = WT(WT({}, rT), {}, {
                tickCoord: hT < 0 ? rT.coordinate - hT * TT : rT.coordinate
              })
            } else xT[wT] = rT = WT(WT({}, rT), {}, {
              tickCoord: rT.coordinate
            });
            VT(TT, rT.tickCoord, YT, GT, oT) && (GT = rT.tickCoord + TT * (YT() / 2 + yT), xT[wT] = WT(WT({}, rT), {}, {
              isShow: !0
            }))
          }, ST = 0; ST < FT; ST++) RT(ST);
        return xT
      }(XT, UT, kT, hT, BT, "preserveStartEnd" === RT) : function(TT, wT, NT, dT, yT) {
        for (var rT = (dT || []).slice(), xT = rT.length, YT = wT.start, GT = wT.end, oT = function(wT) {
            var dT, oT = rT[wT],
              hT = function() {
                return void 0 === dT && (dT = NT(oT, wT)), dT
              };
            if (wT === xT - 1) {
              var mT = TT * (oT.coordinate + TT * hT() / 2 - GT);
              rT[wT] = oT = WT(WT({}, oT), {}, {
                tickCoord: mT > 0 ? oT.coordinate - mT * TT : oT.coordinate
              })
            } else rT[wT] = oT = WT(WT({}, oT), {}, {
              tickCoord: oT.coordinate
            });
            VT(TT, oT.tickCoord, hT, YT, GT) && (GT = oT.tickCoord - TT * (hT() / 2 + yT), rT[wT] = WT(WT({}, oT), {}, {
              isShow: !0
            }))
          }, hT = xT - 1; hT >= 0; hT--) oT(hT);
        return rT
      }(XT, UT, kT, hT, BT), MT.filter((function(TT) {
        return TT.isShow
      })))
    }
  },
  8767: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => GT
    });
    var dT = NT(7884),
      yT = NT(8644),
      rT = NT(8741),
      xT = NT(8757),
      YT = NT(8619),
      GT = (0, dT.d)({
        chartName: "BarChart",
        GraphicalChild: yT.d,
        defaultTooltipEventType: "axis",
        validateTooltipEventTypes: ["axis", "item"],
        axisComponents: [{
          axisType: "xAxis",
          AxisComp: rT.e
        }, {
          axisType: "yAxis",
          AxisComp: xT.d
        }],
        formatAxisMap: YT.d
      })
  },
  7875: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => yw
    });
    var dT = NT(7884),
      yT = NT(8732),
      rT = NT(8644),
      xT = NT(8737),
      YT = NT(78),
      GT = NT(8515),
      oT = NT(7834),
      VT = NT.n(oT),
      hT = NT(8573),
      mT = NT.n(hT),
      WT = NT(7698),
      BT = NT.n(WT),
      FT = NT(7505),
      RT = NT(8358),
      ST = NT(8650),
      AT = NT(7848),
      DT = NT(8365);

    function MT(TT) {
      return MT = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(TT) {
        return typeof TT
      } : function(TT) {
        return TT && "function" == typeof Symbol && TT.constructor === Symbol && TT !== Symbol.prototype ? "symbol" : typeof TT
      }, MT(TT)
    }

    function uT(TT, wT) {
      for (var NT = 0; NT < wT.length; NT++) {
        var dT = wT[NT];
        dT.enumerable = dT.enumerable || !1, dT.configurable = !0, "value" in dT && (dT.writable = !0), Object.defineProperty(TT, bT(dT.key), dT)
      }
    }

    function fT(TT, wT, NT) {
      return wT = XT(wT),
        function(TT, wT) {
          if (wT && ("object" === MT(wT) || "function" === typeof wT)) return wT;
          if (void 0 !== wT) throw new TypeError("Derived constructors may only return object or undefined");
          return function(TT) {
            if (void 0 === TT) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return TT
          }(TT)
        }(TT, kT() ? Reflect.construct(wT, NT || [], XT(TT).constructor) : wT.apply(TT, NT))
    }

    function kT() {
      try {
        var TT = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (TT) {}
      return (kT = function() {
        return !!TT
      })()
    }

    function XT(TT) {
      return XT = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(TT) {
        return TT.__proto__ || Object.getPrototypeOf(TT)
      }, XT(TT)
    }

    function UT(TT, wT) {
      return UT = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(TT, wT) {
        return TT.__proto__ = wT, TT
      }, UT(TT, wT)
    }

    function lT(TT, wT, NT) {
      return (wT = bT(wT)) in TT ? Object.defineProperty(TT, wT, {
        value: NT,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : TT[wT] = NT, TT
    }

    function bT(TT) {
      var wT = function(TT, wT) {
        if ("object" != MT(TT) || !TT) return TT;
        var NT = TT[Symbol.toPrimitive];
        if (void 0 !== NT) {
          var dT = NT.call(TT, wT || "default");
          if ("object" != MT(dT)) return dT;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === wT ? String : Number)(TT)
      }(TT, "string");
      return "symbol" == MT(wT) ? wT : wT + ""
    }
    var gT = function(TT) {
      function wT() {
        return function(TT, wT) {
          if (!(TT instanceof wT)) throw new TypeError("Cannot call a class as a function")
        }(this, wT), fT(this, wT, arguments)
      }
      return function(TT, wT) {
        if ("function" !== typeof wT && null !== wT) throw new TypeError("Super expression must either be null or a function");
        TT.prototype = Object.create(wT && wT.prototype, {
          constructor: {
            value: TT,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(TT, "prototype", {
          writable: !1
        }), wT && UT(TT, wT)
      }(wT, TT), NT = wT, (dT = [{
        key: "render",
        value: function() {
          return null
        }
      }]) && uT(NT.prototype, dT), yT && uT(NT, yT), Object.defineProperty(NT, "prototype", {
        writable: !1
      }), NT;
      var NT, dT, yT
    }(YT.Component);
    lT(gT, "displayName", "ZAxis"), lT(gT, "defaultProps", {
      zAxisId: 0,
      range: [64, 64],
      scale: "auto",
      type: "number"
    });
    var eT = NT(8730),
      LT = NT(8583),
      ET = NT(8648),
      iT = NT(7602),
      cT = NT(8534),
      KT = NT(7871),
      jT = NT(8448),
      PT = NT(8661),
      qT = ["option", "isActive"];

    function zT() {
      return zT = Object.assign ? Object.assign.bind() : function(TT) {
        for (var wT = 1; wT < arguments.length; wT++) {
          var NT = arguments[wT];
          for (var dT in NT) Object.prototype.hasOwnProperty.call(NT, dT) && (TT[dT] = NT[dT])
        }
        return TT
      }, zT.apply(this, arguments)
    }

    function sT(TT, wT) {
      if (null == TT) return {};
      var NT, dT, yT = function(TT, wT) {
        if (null == TT) return {};
        var NT = {};
        for (var dT in TT)
          if (Object.prototype.hasOwnProperty.call(TT, dT)) {
            if (wT.indexOf(dT) >= 0) continue;
            NT[dT] = TT[dT]
          } return NT
      }(TT, wT);
      if (Object.getOwnPropertySymbols) {
        var rT = Object.getOwnPropertySymbols(TT);
        for (dT = 0; dT < rT.length; dT++) NT = rT[dT], wT.indexOf(NT) >= 0 || Object.prototype.propertyIsEnumerable.call(TT, NT) && (yT[NT] = TT[NT])
      }
      return yT
    }

    function aT(TT) {
      var wT = TT.option,
        NT = TT.isActive,
        dT = sT(TT, qT);
      return "string" === typeof wT ? YT.createElement(PT.b, zT({
        option: YT.createElement(jT.c, zT({
          type: wT
        }, dT)),
        isActive: NT,
        shapeType: "symbols"
      }, dT)) : YT.createElement(PT.b, zT({
        option: wT,
        isActive: NT,
        shapeType: "symbols"
      }, dT))
    }

    function pT(TT) {
      return pT = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(TT) {
        return typeof TT
      } : function(TT) {
        return TT && "function" == typeof Symbol && TT.constructor === Symbol && TT !== Symbol.prototype ? "symbol" : typeof TT
      }, pT(TT)
    }

    function nT() {
      return nT = Object.assign ? Object.assign.bind() : function(TT) {
        for (var wT = 1; wT < arguments.length; wT++) {
          var NT = arguments[wT];
          for (var dT in NT) Object.prototype.hasOwnProperty.call(NT, dT) && (TT[dT] = NT[dT])
        }
        return TT
      }, nT.apply(this, arguments)
    }

    function vT(TT, wT) {
      var NT = Object.keys(TT);
      if (Object.getOwnPropertySymbols) {
        var dT = Object.getOwnPropertySymbols(TT);
        wT && (dT = dT.filter((function(wT) {
          return Object.getOwnPropertyDescriptor(TT, wT).enumerable
        }))), NT.push.apply(NT, dT)
      }
      return NT
    }

    function JT(TT) {
      for (var wT = 1; wT < arguments.length; wT++) {
        var NT = null != arguments[wT] ? arguments[wT] : {};
        wT % 2 ? vT(Object(NT), !0).forEach((function(wT) {
          QT(TT, wT, NT[wT])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(TT, Object.getOwnPropertyDescriptors(NT)) : vT(Object(NT)).forEach((function(wT) {
          Object.defineProperty(TT, wT, Object.getOwnPropertyDescriptor(NT, wT))
        }))
      }
      return TT
    }

    function OT(TT, wT) {
      for (var NT = 0; NT < wT.length; NT++) {
        var dT = wT[NT];
        dT.enumerable = dT.enumerable || !1, dT.configurable = !0, "value" in dT && (dT.writable = !0), Object.defineProperty(TT, HT(dT.key), dT)
      }
    }

    function CT(TT, wT, NT) {
      return wT = IT(wT),
        function(TT, wT) {
          if (wT && ("object" === pT(wT) || "function" === typeof wT)) return wT;
          if (void 0 !== wT) throw new TypeError("Derived constructors may only return object or undefined");
          return function(TT) {
            if (void 0 === TT) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return TT
          }(TT)
        }(TT, ZT() ? Reflect.construct(wT, NT || [], IT(TT).constructor) : wT.apply(TT, NT))
    }

    function ZT() {
      try {
        var TT = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (TT) {}
      return (ZT = function() {
        return !!TT
      })()
    }

    function IT(TT) {
      return IT = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(TT) {
        return TT.__proto__ || Object.getPrototypeOf(TT)
      }, IT(TT)
    }

    function tT(TT, wT) {
      return tT = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(TT, wT) {
        return TT.__proto__ = wT, TT
      }, tT(TT, wT)
    }

    function QT(TT, wT, NT) {
      return (wT = HT(wT)) in TT ? Object.defineProperty(TT, wT, {
        value: NT,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : TT[wT] = NT, TT
    }

    function HT(TT) {
      var wT = function(TT, wT) {
        if ("object" != pT(TT) || !TT) return TT;
        var NT = TT[Symbol.toPrimitive];
        if (void 0 !== NT) {
          var dT = NT.call(TT, wT || "default");
          if ("object" != pT(dT)) return dT;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === wT ? String : Number)(TT)
      }(TT, "string");
      return "symbol" == pT(wT) ? wT : wT + ""
    }
    var Tw = function(TT) {
      function wT() {
        var TT;
        ! function(TT, wT) {
          if (!(TT instanceof wT)) throw new TypeError("Cannot call a class as a function")
        }(this, wT);
        for (var NT = arguments.length, dT = new Array(NT), yT = 0; yT < NT; yT++) dT[yT] = arguments[yT];
        return QT(TT = CT(this, wT, [].concat(dT)), "state", {
          isAnimationFinished: !1
        }), QT(TT, "handleAnimationEnd", (function() {
          TT.setState({
            isAnimationFinished: !0
          })
        })), QT(TT, "handleAnimationStart", (function() {
          TT.setState({
            isAnimationFinished: !1
          })
        })), QT(TT, "id", (0, iT.I)("recharts-scatter-")), TT
      }
      return function(TT, wT) {
        if ("function" !== typeof wT && null !== wT) throw new TypeError("Super expression must either be null or a function");
        TT.prototype = Object.create(wT && wT.prototype, {
          constructor: {
            value: TT,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(TT, "prototype", {
          writable: !1
        }), wT && tT(TT, wT)
      }(wT, TT), NT = wT, dT = [{
        key: "renderSymbolsStatically",
        value: function(TT) {
          var wT = this,
            NT = this.props,
            dT = NT.shape,
            yT = NT.activeShape,
            rT = NT.activeIndex,
            xT = (0, AT.e)(this.props, !1);
          return TT.map((function(TT, NT) {
            var GT = rT === NT,
              oT = GT ? yT : dT,
              VT = JT(JT({}, xT), TT);
            return YT.createElement(RT.c, nT({
              className: "recharts-scatter-symbol",
              key: "symbol-".concat(null === TT || void 0 === TT ? void 0 : TT.cx, "-").concat(null === TT || void 0 === TT ? void 0 : TT.cy, "-").concat(null === TT || void 0 === TT ? void 0 : TT.size, "-").concat(NT)
            }, (0, KT.r)(wT.props, TT, NT), {
              role: "img"
            }), YT.createElement(aT, nT({
              option: oT,
              isActive: GT,
              key: "symbol-".concat(NT)
            }, VT)))
          }))
        }
      }, {
        key: "renderSymbolsWithAnimation",
        value: function() {
          var TT = this,
            wT = this.props,
            NT = wT.points,
            dT = wT.isAnimationActive,
            yT = wT.animationBegin,
            rT = wT.animationDuration,
            xT = wT.animationEasing,
            oT = wT.animationId,
            VT = this.state.prevPoints;
          return YT.createElement(GT.d, {
            Jh: yT,
            duration: rT,
            isActive: dT,
            easing: xT,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "pie-".concat(oT),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(wT) {
            var dT = wT.t,
              yT = NT.map((function(TT, wT) {
                var NT = VT && VT[wT];
                if (NT) {
                  var yT = (0, iT.r)(NT.cx, TT.cx),
                    rT = (0, iT.r)(NT.cy, TT.cy),
                    xT = (0, iT.r)(NT.size, TT.size);
                  return JT(JT({}, TT), {}, {
                    cx: yT(dT),
                    cy: rT(dT),
                    size: xT(dT)
                  })
                }
                var YT = (0, iT.r)(0, TT.size);
                return JT(JT({}, TT), {}, {
                  size: YT(dT)
                })
              }));
            return YT.createElement(RT.c, null, TT.renderSymbolsStatically(yT))
          }))
        }
      }, {
        key: "renderSymbols",
        value: function() {
          var TT = this.props,
            wT = TT.points,
            NT = TT.isAnimationActive,
            dT = this.state.prevPoints;
          return !(NT && wT && wT.length) || dT && mT()(dT, wT) ? this.renderSymbolsStatically(wT) : this.renderSymbolsWithAnimation()
        }
      }, {
        key: "renderErrorBar",
        value: function() {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var TT = this.props,
            wT = TT.points,
            NT = TT.xAxis,
            dT = TT.yAxis,
            yT = TT.children,
            rT = (0, AT.g)(yT, LT.d);
          return rT ? rT.map((function(TT, yT) {
            var rT = TT.props,
              xT = rT.direction,
              GT = rT.dataKey;
            return YT.cloneElement(TT, {
              key: "".concat(xT, "-").concat(GT, "-").concat(wT[yT]),
              data: wT,
              xAxis: NT,
              yAxis: dT,
              layout: "x" === xT ? "vertical" : "horizontal",
              dataPointFormatter: function(TT, wT) {
                return {
                  x: TT.cx,
                  y: TT.cy,
                  value: "x" === xT ? +TT.node.x : +TT.node.y,
                  errorVal: (0, cT._)(TT, wT)
                }
              }
            })
          })) : null
        }
      }, {
        key: "renderLine",
        value: function() {
          var TT, wT, NT = this.props,
            dT = NT.points,
            yT = NT.line,
            rT = NT.lineType,
            xT = NT.lineJointType,
            GT = (0, AT.e)(this.props, !1),
            oT = (0, AT.e)(yT, !1);
          if ("joint" === rT) TT = dT.map((function(TT) {
            return {
              x: TT.cx,
              y: TT.cy
            }
          }));
          else if ("fitting" === rT) {
            var VT = (0, iT.m)(dT),
              hT = VT.xmin,
              mT = VT.xmax,
              WT = VT.a,
              FT = VT.b,
              ST = function(TT) {
                return WT * TT + FT
              };
            TT = [{
              x: hT,
              y: ST(hT)
            }, {
              x: mT,
              y: ST(mT)
            }]
          }
          var DT = JT(JT(JT({}, GT), {}, {
            fill: "none",
            stroke: GT && GT.fill
          }, oT), {}, {
            points: TT
          });
          return wT = YT.isValidElement(yT) ? YT.cloneElement(yT, DT) : BT()(yT) ? yT(DT) : YT.createElement(eT.b, nT({}, DT, {
            type: xT
          })), YT.createElement(RT.c, {
            className: "recharts-scatter-line",
            key: "recharts-scatter-line"
          }, wT)
        }
      }, {
        key: "render",
        value: function() {
          var TT = this.props,
            wT = TT.hide,
            NT = TT.points,
            dT = TT.line,
            yT = TT.className,
            rT = TT.xAxis,
            xT = TT.yAxis,
            GT = TT.left,
            oT = TT.top,
            hT = TT.width,
            mT = TT.height,
            WT = TT.id,
            BT = TT.isAnimationActive;
          if (wT || !NT || !NT.length) return null;
          var AT = this.state.isAnimationFinished,
            DT = (0, FT.c)("recharts-scatter", yT),
            MT = rT && rT.allowDataOverflow,
            uT = xT && xT.allowDataOverflow,
            fT = MT || uT,
            kT = VT()(WT) ? this.id : WT;
          return YT.createElement(RT.c, {
            className: DT,
            clipPath: fT ? "url(#clipPath-".concat(kT, ")") : null
          }, MT || uT ? YT.createElement("defs", null, YT.createElement("clipPath", {
            id: "clipPath-".concat(kT)
          }, YT.createElement("rect", {
            x: MT ? GT : GT - hT / 2,
            y: uT ? oT : oT - mT / 2,
            width: MT ? hT : 2 * hT,
            height: uT ? mT : 2 * mT
          }))) : null, dT && this.renderLine(), this.renderErrorBar(), YT.createElement(RT.c, {
            key: "recharts-scatter-symbols"
          }, this.renderSymbols()), (!BT || AT) && ST.d.renderCallByParent(this.props, NT))
        }
      }], yT = [{
        key: "getDerivedStateFromProps",
        value: function(TT, wT) {
          return TT.animationId !== wT.prevAnimationId ? {
            prevAnimationId: TT.animationId,
            curPoints: TT.points,
            prevPoints: wT.curPoints
          } : TT.points !== wT.curPoints ? {
            curPoints: TT.points
          } : null
        }
      }], dT && OT(NT.prototype, dT), yT && OT(NT, yT), Object.defineProperty(NT, "prototype", {
        writable: !1
      }), NT;
      var NT, dT, yT
    }(YT.PureComponent);
    QT(Tw, "displayName", "Scatter"), QT(Tw, "defaultProps", {
      xAxisId: 0,
      yAxisId: 0,
      zAxisId: 0,
      legendType: "circle",
      lineType: "joint",
      lineJointType: "linear",
      data: [],
      shape: "circle",
      hide: !1,
      isAnimationActive: !DT.d.isSsr,
      animationBegin: 0,
      animationDuration: 400,
      animationEasing: "linear"
    }), QT(Tw, "getComposedData", (function(TT) {
      var wT = TT.xAxis,
        NT = TT.yAxis,
        dT = TT.zAxis,
        yT = TT.item,
        rT = TT.displayedData,
        xT = TT.xAxisTicks,
        YT = TT.yAxisTicks,
        GT = TT.offset,
        oT = yT.props.tooltipType,
        hT = (0, AT.g)(yT.props.children, ET.e),
        mT = VT()(wT.dataKey) ? yT.props.dataKey : wT.dataKey,
        WT = VT()(NT.dataKey) ? yT.props.dataKey : NT.dataKey,
        BT = dT && dT.dataKey,
        FT = dT ? dT.range : gT.defaultProps.range,
        RT = FT && FT[0],
        ST = wT.scale.bandwidth ? wT.scale.bandwidth() : 0,
        DT = NT.scale.bandwidth ? NT.scale.bandwidth() : 0,
        MT = rT.map((function(TT, rT) {
          var GT = (0, cT._)(TT, mT),
            FT = (0, cT._)(TT, WT),
            AT = !VT()(BT) && (0, cT._)(TT, BT) || "-",
            MT = [{
              name: VT()(wT.dataKey) ? yT.props.name : wT.name || wT.dataKey,
              unit: wT.unit || "",
              value: GT,
              payload: TT,
              dataKey: mT,
              type: oT
            }, {
              name: VT()(NT.dataKey) ? yT.props.name : NT.name || NT.dataKey,
              unit: NT.unit || "",
              value: FT,
              payload: TT,
              dataKey: WT,
              type: oT
            }];
          "-" !== AT && MT.push({
            name: dT.name || dT.dataKey,
            unit: dT.unit || "",
            value: AT,
            payload: TT,
            dataKey: BT,
            type: oT
          });
          var uT = (0, cT.A)({
              axis: wT,
              ticks: xT,
              bandSize: ST,
              entry: TT,
              index: rT,
              dataKey: mT
            }),
            fT = (0, cT.A)({
              axis: NT,
              ticks: YT,
              bandSize: DT,
              entry: TT,
              index: rT,
              dataKey: WT
            }),
            kT = "-" !== AT ? dT.scale(AT) : RT,
            XT = Math.sqrt(Math.max(kT, 0) / Math.PI);
          return JT(JT({}, TT), {}, {
            cx: uT,
            cy: fT,
            x: uT - XT,
            y: fT - XT,
            xAxis: wT,
            yAxis: NT,
            zAxis: dT,
            width: 2 * XT,
            height: 2 * XT,
            size: kT,
            node: {
              x: GT,
              y: FT,
              z: AT
            },
            tooltipPayload: MT,
            tooltipPosition: {
              x: uT,
              y: fT
            },
            payload: TT
          }, hT && hT[rT] && hT[rT].props)
        }));
      return JT({
        points: MT
      }, GT)
    }));
    var ww = NT(8741),
      Nw = NT(8757),
      dw = NT(8619),
      yw = (0, dT.d)({
        chartName: "ComposedChart",
        GraphicalChild: [xT.e, yT.d, rT.d, Tw],
        axisComponents: [{
          axisType: "xAxis",
          AxisComp: ww.e
        }, {
          axisType: "yAxis",
          AxisComp: Nw.d
        }, {
          axisType: "zAxis",
          AxisComp: gT
        }],
        formatAxisMap: dw.d
      })
  },
  7884: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => sN
    });
    var dT = NT(78),
      yT = NT(7834),
      rT = NT.n(yT),
      xT = NT(7698),
      YT = NT.n(xT),
      GT = NT(7888),
      oT = NT.n(GT),
      VT = NT(7627),
      hT = NT.n(VT),
      mT = NT(7926),
      WT = NT.n(mT),
      BT = NT(7508),
      FT = NT.n(BT),
      RT = NT(7505),
      ST = NT(8340),
      AT = NT(8349),
      DT = NT(8358),
      MT = NT(8362),
      uT = NT(8443),
      fT = NT(8505),
      kT = NT(8511),
      XT = NT(7848),
      UT = NT(8537),
      lT = NT(8521),
      bT = NT(8534),
      gT = NT(7602);

    function eT(TT) {
      return eT = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(TT) {
        return typeof TT
      } : function(TT) {
        return TT && "function" == typeof Symbol && TT.constructor === Symbol && TT !== Symbol.prototype ? "symbol" : typeof TT
      }, eT(TT)
    }

    function LT(TT, wT) {
      var NT = Object.keys(TT);
      if (Object.getOwnPropertySymbols) {
        var dT = Object.getOwnPropertySymbols(TT);
        wT && (dT = dT.filter((function(wT) {
          return Object.getOwnPropertyDescriptor(TT, wT).enumerable
        }))), NT.push.apply(NT, dT)
      }
      return NT
    }

    function ET(TT) {
      for (var wT = 1; wT < arguments.length; wT++) {
        var NT = null != arguments[wT] ? arguments[wT] : {};
        wT % 2 ? LT(Object(NT), !0).forEach((function(wT) {
          iT(TT, wT, NT[wT])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(TT, Object.getOwnPropertyDescriptors(NT)) : LT(Object(NT)).forEach((function(wT) {
          Object.defineProperty(TT, wT, Object.getOwnPropertyDescriptor(NT, wT))
        }))
      }
      return TT
    }

    function iT(TT, wT, NT) {
      return (wT = function(TT) {
        var wT = function(TT, wT) {
          if ("object" != eT(TT) || !TT) return TT;
          var NT = TT[Symbol.toPrimitive];
          if (void 0 !== NT) {
            var dT = NT.call(TT, wT || "default");
            if ("object" != eT(dT)) return dT;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === wT ? String : Number)(TT)
        }(TT, "string");
        return "symbol" == eT(wT) ? wT : wT + ""
      }(wT)) in TT ? Object.defineProperty(TT, wT, {
        value: NT,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : TT[wT] = NT, TT
    }
    var cT = ["Webkit", "Moz", "O", "ms"];

    function KT(TT) {
      return KT = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(TT) {
        return typeof TT
      } : function(TT) {
        return TT && "function" == typeof Symbol && TT.constructor === Symbol && TT !== Symbol.prototype ? "symbol" : typeof TT
      }, KT(TT)
    }

    function jT() {
      return jT = Object.assign ? Object.assign.bind() : function(TT) {
        for (var wT = 1; wT < arguments.length; wT++) {
          var NT = arguments[wT];
          for (var dT in NT) Object.prototype.hasOwnProperty.call(NT, dT) && (TT[dT] = NT[dT])
        }
        return TT
      }, jT.apply(this, arguments)
    }

    function PT(TT, wT) {
      var NT = Object.keys(TT);
      if (Object.getOwnPropertySymbols) {
        var dT = Object.getOwnPropertySymbols(TT);
        wT && (dT = dT.filter((function(wT) {
          return Object.getOwnPropertyDescriptor(TT, wT).enumerable
        }))), NT.push.apply(NT, dT)
      }
      return NT
    }

    function qT(TT) {
      for (var wT = 1; wT < arguments.length; wT++) {
        var NT = null != arguments[wT] ? arguments[wT] : {};
        wT % 2 ? PT(Object(NT), !0).forEach((function(wT) {
          vT(TT, wT, NT[wT])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(TT, Object.getOwnPropertyDescriptors(NT)) : PT(Object(NT)).forEach((function(wT) {
          Object.defineProperty(TT, wT, Object.getOwnPropertyDescriptor(NT, wT))
        }))
      }
      return TT
    }

    function zT(TT, wT) {
      for (var NT = 0; NT < wT.length; NT++) {
        var dT = wT[NT];
        dT.enumerable = dT.enumerable || !1, dT.configurable = !0, "value" in dT && (dT.writable = !0), Object.defineProperty(TT, JT(dT.key), dT)
      }
    }

    function sT(TT, wT, NT) {
      return wT = pT(wT),
        function(TT, wT) {
          if (wT && ("object" === KT(wT) || "function" === typeof wT)) return wT;
          if (void 0 !== wT) throw new TypeError("Derived constructors may only return object or undefined");
          return function(TT) {
            if (void 0 === TT) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return TT
          }(TT)
        }(TT, aT() ? Reflect.construct(wT, NT || [], pT(TT).constructor) : wT.apply(TT, NT))
    }

    function aT() {
      try {
        var TT = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (TT) {}
      return (aT = function() {
        return !!TT
      })()
    }

    function pT(TT) {
      return pT = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(TT) {
        return TT.__proto__ || Object.getPrototypeOf(TT)
      }, pT(TT)
    }

    function nT(TT, wT) {
      return nT = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(TT, wT) {
        return TT.__proto__ = wT, TT
      }, nT(TT, wT)
    }

    function vT(TT, wT, NT) {
      return (wT = JT(wT)) in TT ? Object.defineProperty(TT, wT, {
        value: NT,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : TT[wT] = NT, TT
    }

    function JT(TT) {
      var wT = function(TT, wT) {
        if ("object" != KT(TT) || !TT) return TT;
        var NT = TT[Symbol.toPrimitive];
        if (void 0 !== NT) {
          var dT = NT.call(TT, wT || "default");
          if ("object" != KT(dT)) return dT;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === wT ? String : Number)(TT)
      }(TT, "string");
      return "symbol" == KT(wT) ? wT : wT + ""
    }
    var OT = function(TT) {
        return TT.changedTouches && !!TT.changedTouches.length
      },
      CT = function(TT) {
        function wT(TT) {
          var NT;
          return function(TT, wT) {
            if (!(TT instanceof wT)) throw new TypeError("Cannot call a class as a function")
          }(this, wT), vT(NT = sT(this, wT, [TT]), "handleDrag", (function(TT) {
            NT.leaveTimer && (clearTimeout(NT.leaveTimer), NT.leaveTimer = null), NT.state.isTravellerMoving ? NT.handleTravellerMove(TT) : NT.state.isSlideMoving && NT.handleSlideDrag(TT)
          })), vT(NT, "handleTouchMove", (function(TT) {
            null != TT.changedTouches && TT.changedTouches.length > 0 && NT.handleDrag(TT.changedTouches[0])
          })), vT(NT, "handleDragEnd", (function() {
            NT.setState({
              isTravellerMoving: !1,
              isSlideMoving: !1
            }, (function() {
              var TT = NT.props,
                wT = TT.endIndex,
                dT = TT.onDragEnd,
                yT = TT.startIndex;
              null === dT || void 0 === dT || dT({
                endIndex: wT,
                startIndex: yT
              })
            })), NT.detachDragEndListener()
          })), vT(NT, "handleLeaveWrapper", (function() {
            (NT.state.isTravellerMoving || NT.state.isSlideMoving) && (NT.leaveTimer = window.setTimeout(NT.handleDragEnd, NT.props.leaveTimeOut))
          })), vT(NT, "handleEnterSlideOrTraveller", (function() {
            NT.setState({
              isTextActive: !0
            })
          })), vT(NT, "handleLeaveSlideOrTraveller", (function() {
            NT.setState({
              isTextActive: !1
            })
          })), vT(NT, "handleSlideDragStart", (function(TT) {
            var wT = OT(TT) ? TT.changedTouches[0] : TT;
            NT.setState({
              isTravellerMoving: !1,
              isSlideMoving: !0,
              slideMoveStartX: wT.pageX
            }), NT.attachDragEndListener()
          })), NT.travellerDragStartHandlers = {
            startX: NT.handleTravellerDragStart.bind(NT, "startX"),
            endX: NT.handleTravellerDragStart.bind(NT, "endX")
          }, NT.state = {}, NT
        }
        return function(TT, wT) {
          if ("function" !== typeof wT && null !== wT) throw new TypeError("Super expression must either be null or a function");
          TT.prototype = Object.create(wT && wT.prototype, {
            constructor: {
              value: TT,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(TT, "prototype", {
            writable: !1
          }), wT && nT(TT, wT)
        }(wT, TT), NT = wT, yT = [{
          key: "componentWillUnmount",
          value: function() {
            this.leaveTimer && (clearTimeout(this.leaveTimer), this.leaveTimer = null), this.detachDragEndListener()
          }
        }, {
          key: "getIndex",
          value: function(TT) {
            var NT = TT.startX,
              dT = TT.endX,
              yT = this.state.scaleValues,
              rT = this.props,
              xT = rT.gap,
              YT = rT.data.length - 1,
              GT = Math.min(NT, dT),
              oT = Math.max(NT, dT),
              VT = wT.getIndexInRange(yT, GT),
              hT = wT.getIndexInRange(yT, oT);
            return {
              startIndex: VT - VT % xT,
              endIndex: hT === YT ? YT : hT - hT % xT
            }
          }
        }, {
          key: "getTextOfTick",
          value: function(TT) {
            var wT = this.props,
              NT = wT.data,
              dT = wT.tickFormatter,
              yT = wT.dataKey,
              rT = (0, bT._)(NT[TT], yT, TT);
            return YT()(dT) ? dT(rT, TT) : rT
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
          value: function(TT) {
            var wT = this.state,
              NT = wT.slideMoveStartX,
              dT = wT.startX,
              yT = wT.endX,
              rT = this.props,
              xT = rT.x,
              YT = rT.width,
              GT = rT.travellerWidth,
              oT = rT.startIndex,
              VT = rT.endIndex,
              hT = rT.onChange,
              mT = TT.pageX - NT;
            mT > 0 ? mT = Math.min(mT, xT + YT - GT - yT, xT + YT - GT - dT) : mT < 0 && (mT = Math.max(mT, xT - dT, xT - yT));
            var WT = this.getIndex({
              startX: dT + mT,
              endX: yT + mT
            });
            WT.startIndex === oT && WT.endIndex === VT || !hT || hT(WT), this.setState({
              startX: dT + mT,
              endX: yT + mT,
              slideMoveStartX: TT.pageX
            })
          }
        }, {
          key: "handleTravellerDragStart",
          value: function(TT, wT) {
            var NT = OT(wT) ? wT.changedTouches[0] : wT;
            this.setState({
              isSlideMoving: !1,
              isTravellerMoving: !0,
              movingTravellerId: TT,
              brushMoveStartX: NT.pageX
            }), this.attachDragEndListener()
          }
        }, {
          key: "handleTravellerMove",
          value: function(TT) {
            var wT = this.state,
              NT = wT.brushMoveStartX,
              dT = wT.movingTravellerId,
              yT = wT.endX,
              rT = wT.startX,
              xT = this.state[dT],
              YT = this.props,
              GT = YT.x,
              oT = YT.width,
              VT = YT.travellerWidth,
              hT = YT.onChange,
              mT = YT.gap,
              WT = YT.data,
              BT = {
                startX: this.state.startX,
                endX: this.state.endX
              },
              FT = TT.pageX - NT;
            FT > 0 ? FT = Math.min(FT, GT + oT - VT - xT) : FT < 0 && (FT = Math.max(FT, GT - xT)), BT[dT] = xT + FT;
            var RT = this.getIndex(BT),
              ST = RT.startIndex,
              AT = RT.endIndex;
            this.setState(vT(vT({}, dT, xT + FT), "brushMoveStartX", TT.pageX), (function() {
              hT && function() {
                var TT = WT.length - 1;
                return "startX" === dT && (yT > rT ? ST % mT === 0 : AT % mT === 0) || yT < rT && AT === TT || "endX" === dT && (yT > rT ? AT % mT === 0 : ST % mT === 0) || yT > rT && AT === TT
              }() && hT(RT)
            }))
          }
        }, {
          key: "handleTravellerMoveKeyboard",
          value: function(TT, wT) {
            var NT = this,
              dT = this.state,
              yT = dT.scaleValues,
              rT = dT.startX,
              xT = dT.endX,
              YT = this.state[wT],
              GT = yT.indexOf(YT);
            if (-1 !== GT) {
              var oT = GT + TT;
              if (!(-1 === oT || oT >= yT.length)) {
                var VT = yT[oT];
                "startX" === wT && VT >= xT || "endX" === wT && VT <= rT || this.setState(vT({}, wT, VT), (function() {
                  NT.props.onChange(NT.getIndex({
                    startX: NT.state.startX,
                    endX: NT.state.endX
                  }))
                }))
              }
            }
          }
        }, {
          key: "renderBackground",
          value: function() {
            var TT = this.props,
              wT = TT.x,
              NT = TT.y,
              yT = TT.width,
              rT = TT.height,
              xT = TT.fill,
              YT = TT.stroke;
            return dT.createElement("rect", {
              stroke: YT,
              fill: xT,
              x: wT,
              y: NT,
              width: yT,
              height: rT
            })
          }
        }, {
          key: "renderPanorama",
          value: function() {
            var TT = this.props,
              wT = TT.x,
              NT = TT.y,
              yT = TT.width,
              rT = TT.height,
              xT = TT.data,
              YT = TT.children,
              GT = TT.padding,
              oT = dT.Children.only(YT);
            return oT ? dT.cloneElement(oT, {
              x: wT,
              y: NT,
              width: yT,
              height: rT,
              margin: GT,
              compact: !0,
              data: xT
            }) : null
          }
        }, {
          key: "renderTravellerLayer",
          value: function(TT, NT) {
            var yT, rT, xT = this,
              YT = this.props,
              GT = YT.y,
              oT = YT.travellerWidth,
              VT = YT.height,
              hT = YT.traveller,
              mT = YT.ariaLabel,
              WT = YT.data,
              BT = YT.startIndex,
              FT = YT.endIndex,
              RT = Math.max(TT, this.props.x),
              ST = qT(qT({}, (0, XT.e)(this.props, !1)), {}, {
                x: RT,
                y: GT,
                width: oT,
                height: VT
              }),
              AT = mT || "Min value: ".concat(null === (yT = WT[BT]) || void 0 === yT ? void 0 : yT.name, ", Max value: ").concat(null === (rT = WT[FT]) || void 0 === rT ? void 0 : rT.name);
            return dT.createElement(DT.c, {
              tabIndex: 0,
              role: "slider",
              "aria-label": AT,
              "aria-valuenow": TT,
              className: "recharts-brush-traveller",
              onMouseEnter: this.handleEnterSlideOrTraveller,
              onMouseLeave: this.handleLeaveSlideOrTraveller,
              onMouseDown: this.travellerDragStartHandlers[NT],
              onTouchStart: this.travellerDragStartHandlers[NT],
              onKeyDown: function(TT) {
                ["ArrowLeft", "ArrowRight"].includes(TT.key) && (TT.preventDefault(), TT.stopPropagation(), xT.handleTravellerMoveKeyboard("ArrowRight" === TT.key ? 1 : -1, NT))
              },
              onFocus: function() {
                xT.setState({
                  isTravellerFocused: !0
                })
              },
              onBlur: function() {
                xT.setState({
                  isTravellerFocused: !1
                })
              },
              style: {
                cursor: "col-resize"
              }
            }, wT.renderTraveller(hT, ST))
          }
        }, {
          key: "renderSlide",
          value: function(TT, wT) {
            var NT = this.props,
              yT = NT.y,
              rT = NT.height,
              xT = NT.stroke,
              YT = NT.travellerWidth,
              GT = Math.min(TT, wT) + YT,
              oT = Math.max(Math.abs(wT - TT) - YT, 0);
            return dT.createElement("rect", {
              className: "recharts-brush-slide",
              onMouseEnter: this.handleEnterSlideOrTraveller,
              onMouseLeave: this.handleLeaveSlideOrTraveller,
              onMouseDown: this.handleSlideDragStart,
              onTouchStart: this.handleSlideDragStart,
              style: {
                cursor: "move"
              },
              stroke: "none",
              fill: xT,
              fillOpacity: .2,
              x: GT,
              y: yT,
              width: oT,
              height: rT
            })
          }
        }, {
          key: "renderText",
          value: function() {
            var TT = this.props,
              wT = TT.startIndex,
              NT = TT.endIndex,
              yT = TT.y,
              rT = TT.height,
              xT = TT.travellerWidth,
              YT = TT.stroke,
              GT = this.state,
              oT = GT.startX,
              VT = GT.endX,
              hT = {
                pointerEvents: "none",
                fill: YT
              };
            return dT.createElement(DT.c, {
              className: "recharts-brush-texts"
            }, dT.createElement(lT.c, jT({
              textAnchor: "end",
              verticalAnchor: "middle",
              x: Math.min(oT, VT) - 5,
              y: yT + rT / 2
            }, hT), this.getTextOfTick(wT)), dT.createElement(lT.c, jT({
              textAnchor: "start",
              verticalAnchor: "middle",
              x: Math.max(oT, VT) + xT + 5,
              y: yT + rT / 2
            }, hT), this.getTextOfTick(NT)))
          }
        }, {
          key: "render",
          value: function() {
            var TT = this.props,
              wT = TT.data,
              NT = TT.className,
              yT = TT.children,
              rT = TT.x,
              xT = TT.y,
              YT = TT.width,
              GT = TT.height,
              oT = TT.alwaysShowText,
              VT = this.state,
              hT = VT.startX,
              mT = VT.endX,
              WT = VT.isTextActive,
              BT = VT.isSlideMoving,
              FT = VT.isTravellerMoving,
              ST = VT.isTravellerFocused;
            if (!wT || !wT.length || !(0, gT.x)(rT) || !(0, gT.x)(xT) || !(0, gT.x)(YT) || !(0, gT.x)(GT) || YT <= 0 || GT <= 0) return null;
            var AT = (0, RT.c)("recharts-brush", NT),
              MT = 1 === dT.Children.count(yT),
              uT = function(TT, wT) {
                if (!TT) return null;
                var NT = TT.replace(/(\w)/, (function(TT) {
                    return TT.toUpperCase()
                  })),
                  dT = cT.reduce((function(TT, dT) {
                    return ET(ET({}, TT), {}, iT({}, dT + NT, wT))
                  }), {});
                return dT[TT] = wT, dT
              }("userSelect", "none");
            return dT.createElement(DT.c, {
              className: AT,
              onMouseLeave: this.handleLeaveWrapper,
              onTouchMove: this.handleTouchMove,
              style: uT
            }, this.renderBackground(), MT && this.renderPanorama(), this.renderSlide(hT, mT), this.renderTravellerLayer(hT, "startX"), this.renderTravellerLayer(mT, "endX"), (WT || BT || FT || ST || oT) && this.renderText())
          }
        }], rT = [{
          key: "renderDefaultTraveller",
          value: function(TT) {
            var wT = TT.x,
              NT = TT.y,
              yT = TT.width,
              rT = TT.height,
              xT = TT.stroke,
              YT = Math.floor(NT + rT / 2) - 1;
            return dT.createElement(dT.Fragment, null, dT.createElement("rect", {
              x: wT,
              y: NT,
              width: yT,
              height: rT,
              fill: xT,
              stroke: "none"
            }), dT.createElement("line", {
              x1: wT + 1,
              y1: YT,
              x2: wT + yT - 1,
              y2: YT,
              fill: "none",
              stroke: "#fff"
            }), dT.createElement("line", {
              x1: wT + 1,
              y1: YT + 2,
              x2: wT + yT - 1,
              y2: YT + 2,
              fill: "none",
              stroke: "#fff"
            }))
          }
        }, {
          key: "renderTraveller",
          value: function(TT, NT) {
            return dT.isValidElement(TT) ? dT.cloneElement(TT, NT) : YT()(TT) ? TT(NT) : wT.renderDefaultTraveller(NT)
          }
        }, {
          key: "getDerivedStateFromProps",
          value: function(TT, wT) {
            var NT = TT.data,
              dT = TT.width,
              yT = TT.x,
              rT = TT.travellerWidth,
              xT = TT.updateId,
              YT = TT.startIndex,
              GT = TT.endIndex;
            if (NT !== wT.prevData || xT !== wT.prevUpdateId) return qT({
              prevData: NT,
              prevTravellerWidth: rT,
              prevUpdateId: xT,
              prevX: yT,
              prevWidth: dT
            }, NT && NT.length ? function(TT) {
              var wT = TT.data,
                NT = TT.startIndex,
                dT = TT.endIndex,
                yT = TT.x,
                rT = TT.width,
                xT = TT.travellerWidth;
              if (!wT || !wT.length) return {};
              var YT = wT.length,
                GT = (0, UT.i)().domain(oT()(0, YT)).range([yT, yT + rT - xT]),
                VT = GT.domain().map((function(TT) {
                  return GT(TT)
                }));
              return {
                isTextActive: !1,
                isSlideMoving: !1,
                isTravellerMoving: !1,
                isTravellerFocused: !1,
                startX: GT(NT),
                endX: GT(dT),
                scale: GT,
                scaleValues: VT
              }
            }({
              data: NT,
              width: dT,
              x: yT,
              travellerWidth: rT,
              startIndex: YT,
              endIndex: GT
            }) : {
              scale: null,
              scaleValues: null
            });
            if (wT.scale && (dT !== wT.prevWidth || yT !== wT.prevX || rT !== wT.prevTravellerWidth)) {
              wT.scale.range([yT, yT + dT - rT]);
              var VT = wT.scale.domain().map((function(TT) {
                return wT.scale(TT)
              }));
              return {
                prevData: NT,
                prevTravellerWidth: rT,
                prevUpdateId: xT,
                prevX: yT,
                prevWidth: dT,
                startX: wT.scale(TT.startIndex),
                endX: wT.scale(TT.endIndex),
                scaleValues: VT
              }
            }
            return null
          }
        }, {
          key: "getIndexInRange",
          value: function(TT, wT) {
            for (var NT = 0, dT = TT.length - 1; dT - NT > 1;) {
              var yT = Math.floor((NT + dT) / 2);
              TT[yT] > wT ? dT = yT : NT = yT
            }
            return wT >= TT[dT] ? dT : NT
          }
        }], yT && zT(NT.prototype, yT), rT && zT(NT, rT), Object.defineProperty(NT, "prototype", {
          writable: !1
        }), NT;
        var NT, yT, rT
      }(dT.PureComponent);
    vT(CT, "displayName", "Brush"), vT(CT, "defaultProps", {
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
    var ZT = NT(8530),
      IT = NT(8590),
      tT = NT(8600),
      QT = NT(8610),
      HT = NT(8619),
      Tw = NT(7843);

    function ww() {
      return ww = Object.assign ? Object.assign.bind() : function(TT) {
        for (var wT = 1; wT < arguments.length; wT++) {
          var NT = arguments[wT];
          for (var dT in NT) Object.prototype.hasOwnProperty.call(NT, dT) && (TT[dT] = NT[dT])
        }
        return TT
      }, ww.apply(this, arguments)
    }

    function Nw(TT) {
      return Nw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(TT) {
        return typeof TT
      } : function(TT) {
        return TT && "function" == typeof Symbol && TT.constructor === Symbol && TT !== Symbol.prototype ? "symbol" : typeof TT
      }, Nw(TT)
    }

    function dw(TT, wT) {
      var NT = Object.keys(TT);
      if (Object.getOwnPropertySymbols) {
        var dT = Object.getOwnPropertySymbols(TT);
        wT && (dT = dT.filter((function(wT) {
          return Object.getOwnPropertyDescriptor(TT, wT).enumerable
        }))), NT.push.apply(NT, dT)
      }
      return NT
    }

    function yw(TT) {
      for (var wT = 1; wT < arguments.length; wT++) {
        var NT = null != arguments[wT] ? arguments[wT] : {};
        wT % 2 ? dw(Object(NT), !0).forEach((function(wT) {
          Vw(TT, wT, NT[wT])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(TT, Object.getOwnPropertyDescriptors(NT)) : dw(Object(NT)).forEach((function(wT) {
          Object.defineProperty(TT, wT, Object.getOwnPropertyDescriptor(NT, wT))
        }))
      }
      return TT
    }

    function rw(TT, wT) {
      for (var NT = 0; NT < wT.length; NT++) {
        var dT = wT[NT];
        dT.enumerable = dT.enumerable || !1, dT.configurable = !0, "value" in dT && (dT.writable = !0), Object.defineProperty(TT, hw(dT.key), dT)
      }
    }

    function xw(TT, wT, NT) {
      return wT = Gw(wT),
        function(TT, wT) {
          if (wT && ("object" === Nw(wT) || "function" === typeof wT)) return wT;
          if (void 0 !== wT) throw new TypeError("Derived constructors may only return object or undefined");
          return function(TT) {
            if (void 0 === TT) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return TT
          }(TT)
        }(TT, Yw() ? Reflect.construct(wT, NT || [], Gw(TT).constructor) : wT.apply(TT, NT))
    }

    function Yw() {
      try {
        var TT = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (TT) {}
      return (Yw = function() {
        return !!TT
      })()
    }

    function Gw(TT) {
      return Gw = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(TT) {
        return TT.__proto__ || Object.getPrototypeOf(TT)
      }, Gw(TT)
    }

    function ow(TT, wT) {
      return ow = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(TT, wT) {
        return TT.__proto__ = wT, TT
      }, ow(TT, wT)
    }

    function Vw(TT, wT, NT) {
      return (wT = hw(wT)) in TT ? Object.defineProperty(TT, wT, {
        value: NT,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : TT[wT] = NT, TT
    }

    function hw(TT) {
      var wT = function(TT, wT) {
        if ("object" != Nw(TT) || !TT) return TT;
        var NT = TT[Symbol.toPrimitive];
        if (void 0 !== NT) {
          var dT = NT.call(TT, wT || "default");
          if ("object" != Nw(dT)) return dT;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === wT ? String : Number)(TT)
      }(TT, "string");
      return "symbol" == Nw(wT) ? wT : wT + ""
    }
    var mw = function(TT) {
      function wT() {
        return function(TT, wT) {
          if (!(TT instanceof wT)) throw new TypeError("Cannot call a class as a function")
        }(this, wT), xw(this, wT, arguments)
      }
      return function(TT, wT) {
        if ("function" !== typeof wT && null !== wT) throw new TypeError("Super expression must either be null or a function");
        TT.prototype = Object.create(wT && wT.prototype, {
          constructor: {
            value: TT,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(TT, "prototype", {
          writable: !1
        }), wT && ow(TT, wT)
      }(wT, TT), NT = wT, (yT = [{
        key: "render",
        value: function() {
          var TT = this.props,
            NT = TT.x,
            yT = TT.y,
            rT = TT.r,
            xT = TT.alwaysShow,
            YT = TT.clipPathId,
            GT = (0, gT.w)(NT),
            oT = (0, gT.w)(yT);
          if ((0, Tw.d)(void 0 === xT, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.'), !GT || !oT) return null;
          var VT = function(TT) {
            var wT = TT.x,
              NT = TT.y,
              dT = TT.xAxis,
              yT = TT.yAxis,
              rT = (0, HT.b)({
                x: dT.scale,
                y: yT.scale
              }),
              xT = rT.apply({
                x: wT,
                y: NT
              }, {
                bandAware: !0
              });
            return (0, QT.b)(TT, "discard") && !rT.isInRange(xT) ? null : xT
          }(this.props);
          if (!VT) return null;
          var hT = VT.x,
            mT = VT.y,
            WT = this.props,
            BT = WT.shape,
            FT = WT.className,
            ST = yw(yw({
              clipPath: (0, QT.b)(this.props, "hidden") ? "url(#".concat(YT, ")") : void 0
            }, (0, XT.e)(this.props, !0)), {}, {
              cx: hT,
              cy: mT
            });
          return dT.createElement(DT.c, {
            className: (0, RT.c)("recharts-reference-dot", FT)
          }, wT.renderDot(BT, ST), tT.d.renderCallByParent(this.props, {
            x: hT - rT,
            y: mT - rT,
            width: 2 * rT,
            height: 2 * rT
          }))
        }
      }]) && rw(NT.prototype, yT), rT && rw(NT, rT), Object.defineProperty(NT, "prototype", {
        writable: !1
      }), NT;
      var NT, yT, rT
    }(dT.Component);
    Vw(mw, "displayName", "ReferenceDot"), Vw(mw, "defaultProps", {
      isFront: !1,
      ifOverflow: "discard",
      xAxisId: 0,
      yAxisId: 0,
      r: 10,
      fill: "#fff",
      stroke: "#ccc",
      fillOpacity: 1,
      strokeWidth: 1
    }), Vw(mw, "renderDot", (function(TT, wT) {
      return dT.isValidElement(TT) ? dT.cloneElement(TT, wT) : YT()(TT) ? TT(wT) : dT.createElement(fT.d, ww({}, wT, {
        cx: wT.cx,
        cy: wT.cy,
        className: "recharts-reference-dot-dot"
      }))
    }));
    var Ww = NT(8690);

    function Bw() {
      return Bw = Object.assign ? Object.assign.bind() : function(TT) {
        for (var wT = 1; wT < arguments.length; wT++) {
          var NT = arguments[wT];
          for (var dT in NT) Object.prototype.hasOwnProperty.call(NT, dT) && (TT[dT] = NT[dT])
        }
        return TT
      }, Bw.apply(this, arguments)
    }

    function Fw(TT) {
      return Fw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(TT) {
        return typeof TT
      } : function(TT) {
        return TT && "function" == typeof Symbol && TT.constructor === Symbol && TT !== Symbol.prototype ? "symbol" : typeof TT
      }, Fw(TT)
    }

    function Rw(TT, wT) {
      var NT = Object.keys(TT);
      if (Object.getOwnPropertySymbols) {
        var dT = Object.getOwnPropertySymbols(TT);
        wT && (dT = dT.filter((function(wT) {
          return Object.getOwnPropertyDescriptor(TT, wT).enumerable
        }))), NT.push.apply(NT, dT)
      }
      return NT
    }

    function Sw(TT) {
      for (var wT = 1; wT < arguments.length; wT++) {
        var NT = null != arguments[wT] ? arguments[wT] : {};
        wT % 2 ? Rw(Object(NT), !0).forEach((function(wT) {
          kw(TT, wT, NT[wT])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(TT, Object.getOwnPropertyDescriptors(NT)) : Rw(Object(NT)).forEach((function(wT) {
          Object.defineProperty(TT, wT, Object.getOwnPropertyDescriptor(NT, wT))
        }))
      }
      return TT
    }

    function Aw(TT, wT) {
      for (var NT = 0; NT < wT.length; NT++) {
        var dT = wT[NT];
        dT.enumerable = dT.enumerable || !1, dT.configurable = !0, "value" in dT && (dT.writable = !0), Object.defineProperty(TT, Xw(dT.key), dT)
      }
    }

    function Dw(TT, wT, NT) {
      return wT = uw(wT),
        function(TT, wT) {
          if (wT && ("object" === Fw(wT) || "function" === typeof wT)) return wT;
          if (void 0 !== wT) throw new TypeError("Derived constructors may only return object or undefined");
          return function(TT) {
            if (void 0 === TT) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return TT
          }(TT)
        }(TT, Mw() ? Reflect.construct(wT, NT || [], uw(TT).constructor) : wT.apply(TT, NT))
    }

    function Mw() {
      try {
        var TT = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (TT) {}
      return (Mw = function() {
        return !!TT
      })()
    }

    function uw(TT) {
      return uw = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(TT) {
        return TT.__proto__ || Object.getPrototypeOf(TT)
      }, uw(TT)
    }

    function fw(TT, wT) {
      return fw = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(TT, wT) {
        return TT.__proto__ = wT, TT
      }, fw(TT, wT)
    }

    function kw(TT, wT, NT) {
      return (wT = Xw(wT)) in TT ? Object.defineProperty(TT, wT, {
        value: NT,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : TT[wT] = NT, TT
    }

    function Xw(TT) {
      var wT = function(TT, wT) {
        if ("object" != Fw(TT) || !TT) return TT;
        var NT = TT[Symbol.toPrimitive];
        if (void 0 !== NT) {
          var dT = NT.call(TT, wT || "default");
          if ("object" != Fw(dT)) return dT;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === wT ? String : Number)(TT)
      }(TT, "string");
      return "symbol" == Fw(wT) ? wT : wT + ""
    }
    var Uw = function(TT) {
      function wT() {
        return function(TT, wT) {
          if (!(TT instanceof wT)) throw new TypeError("Cannot call a class as a function")
        }(this, wT), Dw(this, wT, arguments)
      }
      return function(TT, wT) {
        if ("function" !== typeof wT && null !== wT) throw new TypeError("Super expression must either be null or a function");
        TT.prototype = Object.create(wT && wT.prototype, {
          constructor: {
            value: TT,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(TT, "prototype", {
          writable: !1
        }), wT && fw(TT, wT)
      }(wT, TT), NT = wT, (yT = [{
        key: "render",
        value: function() {
          var TT = this.props,
            NT = TT.x1,
            yT = TT.x2,
            rT = TT.y1,
            xT = TT.y2,
            YT = TT.className,
            GT = TT.alwaysShow,
            oT = TT.clipPathId;
          (0, Tw.d)(void 0 === GT, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.');
          var VT = (0, gT.w)(NT),
            hT = (0, gT.w)(yT),
            mT = (0, gT.w)(rT),
            WT = (0, gT.w)(xT),
            BT = this.props.shape;
          if (!VT && !hT && !mT && !WT && !BT) return null;
          var FT = function(TT, wT, NT, dT, yT) {
            var rT = yT.x1,
              xT = yT.x2,
              YT = yT.y1,
              GT = yT.y2,
              oT = yT.xAxis,
              VT = yT.yAxis;
            if (!oT || !VT) return null;
            var hT = (0, HT.b)({
                x: oT.scale,
                y: VT.scale
              }),
              mT = {
                x: TT ? hT.x.apply(rT, {
                  position: "start"
                }) : hT.x.rangeMin,
                y: NT ? hT.y.apply(YT, {
                  position: "start"
                }) : hT.y.rangeMin
              },
              WT = {
                x: wT ? hT.x.apply(xT, {
                  position: "end"
                }) : hT.x.rangeMax,
                y: dT ? hT.y.apply(GT, {
                  position: "end"
                }) : hT.y.rangeMax
              };
            return !(0, QT.b)(yT, "discard") || hT.isInRange(mT) && hT.isInRange(WT) ? (0, HT.l)(mT, WT) : null
          }(VT, hT, mT, WT, this.props);
          if (!FT && !BT) return null;
          var ST = (0, QT.b)(this.props, "hidden") ? "url(#".concat(oT, ")") : void 0;
          return dT.createElement(DT.c, {
            className: (0, RT.c)("recharts-reference-area", YT)
          }, wT.renderRect(BT, Sw(Sw({
            clipPath: ST
          }, (0, XT.e)(this.props, !0)), FT)), tT.d.renderCallByParent(this.props, FT))
        }
      }]) && Aw(NT.prototype, yT), rT && Aw(NT, rT), Object.defineProperty(NT, "prototype", {
        writable: !1
      }), NT;
      var NT, yT, rT
    }(dT.Component);

    function lw(TT) {
      return function(TT) {
        if (Array.isArray(TT)) return bw(TT)
      }(TT) || function(TT) {
        if ("undefined" !== typeof Symbol && null != TT[Symbol.iterator] || null != TT["@@iterator"]) return Array.from(TT)
      }(TT) || function(TT, wT) {
        if (!TT) return;
        if ("string" === typeof TT) return bw(TT, wT);
        var NT = Object.prototype.toString.call(TT).slice(8, -1);
        "Object" === NT && TT.constructor && (NT = TT.constructor.name);
        if ("Map" === NT || "Set" === NT) return Array.from(TT);
        if ("Arguments" === NT || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(NT)) return bw(TT, wT)
      }(TT) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function bw(TT, wT) {
      (null == wT || wT > TT.length) && (wT = TT.length);
      for (var NT = 0, dT = new Array(wT); NT < wT; NT++) dT[NT] = TT[NT];
      return dT
    }
    kw(Uw, "displayName", "ReferenceArea"), kw(Uw, "defaultProps", {
      isFront: !1,
      ifOverflow: "discard",
      xAxisId: 0,
      yAxisId: 0,
      r: 10,
      fill: "#ccc",
      fillOpacity: .5,
      stroke: "none",
      strokeWidth: 1
    }), kw(Uw, "renderRect", (function(TT, wT) {
      return dT.isValidElement(TT) ? dT.cloneElement(TT, wT) : YT()(TT) ? TT(wT) : dT.createElement(kT.c, Bw({}, wT, {
        className: "recharts-reference-area-rect"
      }))
    }));
    var gw = function(TT, wT, NT, dT, yT) {
        var rT = (0, XT.g)(TT, Ww.d),
          xT = (0, XT.g)(TT, mw),
          YT = [].concat(lw(rT), lw(xT)),
          GT = (0, XT.g)(TT, Uw),
          oT = "".concat(dT, "Id"),
          VT = dT[0],
          hT = wT;
        if (YT.length && (hT = YT.reduce((function(TT, wT) {
            if (wT.props[oT] === NT && (0, QT.b)(wT.props, "extendDomain") && (0, gT.x)(wT.props[VT])) {
              var dT = wT.props[VT];
              return [Math.min(TT[0], dT), Math.max(TT[1], dT)]
            }
            return TT
          }), hT)), GT.length) {
          var mT = "".concat(VT, "1"),
            WT = "".concat(VT, "2");
          hT = GT.reduce((function(TT, wT) {
            if (wT.props[oT] === NT && (0, QT.b)(wT.props, "extendDomain") && (0, gT.x)(wT.props[mT]) && (0, gT.x)(wT.props[WT])) {
              var dT = wT.props[mT],
                yT = wT.props[WT];
              return [Math.min(TT[0], dT, yT), Math.max(TT[1], dT, yT)]
            }
            return TT
          }), hT)
        }
        return yT && yT.length && (hT = yT.reduce((function(TT, wT) {
          return (0, gT.x)(wT) ? [Math.min(TT[0], wT), Math.max(TT[1], wT)] : TT
        }), hT)), hT
      },
      ew = NT(8604),
      Lw = NT(7867),
      Ew = NT(40),
      iw = new(NT.n(Ew)()),
      Kw = "recharts.syncMouseEvents",
      jw = NT(7871);

    function Pw(TT) {
      return Pw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(TT) {
        return typeof TT
      } : function(TT) {
        return TT && "function" == typeof Symbol && TT.constructor === Symbol && TT !== Symbol.prototype ? "symbol" : typeof TT
      }, Pw(TT)
    }

    function qw(TT, wT) {
      for (var NT = 0; NT < wT.length; NT++) {
        var dT = wT[NT];
        dT.enumerable = dT.enumerable || !1, dT.configurable = !0, "value" in dT && (dT.writable = !0), Object.defineProperty(TT, sw(dT.key), dT)
      }
    }

    function zw(TT, wT, NT) {
      return (wT = sw(wT)) in TT ? Object.defineProperty(TT, wT, {
        value: NT,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : TT[wT] = NT, TT
    }

    function sw(TT) {
      var wT = function(TT, wT) {
        if ("object" != Pw(TT) || !TT) return TT;
        var NT = TT[Symbol.toPrimitive];
        if (void 0 !== NT) {
          var dT = NT.call(TT, wT || "default");
          if ("object" != Pw(dT)) return dT;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === wT ? String : Number)(TT)
      }(TT, "string");
      return "symbol" == Pw(wT) ? wT : wT + ""
    }
    var aw = function() {
      return TT = function TT() {
        ! function(TT, wT) {
          if (!(TT instanceof wT)) throw new TypeError("Cannot call a class as a function")
        }(this, TT), zw(this, "activeIndex", 0), zw(this, "coordinateList", []), zw(this, "layout", "horizontal")
      }, (wT = [{
        key: "setDetails",
        value: function(TT) {
          var wT, NT = TT.coordinateList,
            dT = void 0 === NT ? null : NT,
            yT = TT.container,
            rT = void 0 === yT ? null : yT,
            xT = TT.layout,
            YT = void 0 === xT ? null : xT,
            GT = TT.offset,
            oT = void 0 === GT ? null : GT,
            VT = TT.mouseHandlerCallback,
            hT = void 0 === VT ? null : VT;
          this.coordinateList = null !== (wT = null !== dT && void 0 !== dT ? dT : this.coordinateList) && void 0 !== wT ? wT : [], this.container = null !== rT && void 0 !== rT ? rT : this.container, this.layout = null !== YT && void 0 !== YT ? YT : this.layout, this.offset = null !== oT && void 0 !== oT ? oT : this.offset, this.mouseHandlerCallback = null !== hT && void 0 !== hT ? hT : this.mouseHandlerCallback, this.activeIndex = Math.min(Math.max(this.activeIndex, 0), this.coordinateList.length - 1)
        }
      }, {
        key: "focus",
        value: function() {
          this.spoofMouse()
        }
      }, {
        key: "keyboardEvent",
        value: function(TT) {
          if (0 !== this.coordinateList.length) switch (TT.key) {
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
        value: function(TT) {
          this.activeIndex = TT
        }
      }, {
        key: "spoofMouse",
        value: function() {
          var TT, wT;
          if ("horizontal" === this.layout && 0 !== this.coordinateList.length) {
            var NT = this.container.getBoundingClientRect(),
              dT = NT.x,
              yT = NT.y,
              rT = NT.height,
              xT = this.coordinateList[this.activeIndex].coordinate,
              YT = (null === (TT = window) || void 0 === TT ? void 0 : TT.scrollX) || 0,
              GT = (null === (wT = window) || void 0 === wT ? void 0 : wT.scrollY) || 0,
              oT = dT + xT + YT,
              VT = yT + this.offset.top + rT / 2 + GT;
            this.mouseHandlerCallback({
              pageX: oT,
              pageY: VT
            })
          }
        }
      }]) && qw(TT.prototype, wT), NT && qw(TT, NT), Object.defineProperty(TT, "prototype", {
        writable: !1
      }), TT;
      var TT, wT, NT
    }();
    var pw = NT(8661),
      nw = NT(8730);

    function vw(TT) {
      return vw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(TT) {
        return typeof TT
      } : function(TT) {
        return TT && "function" == typeof Symbol && TT.constructor === Symbol && TT !== Symbol.prototype ? "symbol" : typeof TT
      }, vw(TT)
    }
    var Jw = ["x", "y", "top", "left", "width", "height", "className"];

    function Ow() {
      return Ow = Object.assign ? Object.assign.bind() : function(TT) {
        for (var wT = 1; wT < arguments.length; wT++) {
          var NT = arguments[wT];
          for (var dT in NT) Object.prototype.hasOwnProperty.call(NT, dT) && (TT[dT] = NT[dT])
        }
        return TT
      }, Ow.apply(this, arguments)
    }

    function Cw(TT, wT) {
      var NT = Object.keys(TT);
      if (Object.getOwnPropertySymbols) {
        var dT = Object.getOwnPropertySymbols(TT);
        wT && (dT = dT.filter((function(wT) {
          return Object.getOwnPropertyDescriptor(TT, wT).enumerable
        }))), NT.push.apply(NT, dT)
      }
      return NT
    }

    function Zw(TT, wT, NT) {
      return (wT = function(TT) {
        var wT = function(TT, wT) {
          if ("object" != vw(TT) || !TT) return TT;
          var NT = TT[Symbol.toPrimitive];
          if (void 0 !== NT) {
            var dT = NT.call(TT, wT || "default");
            if ("object" != vw(dT)) return dT;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === wT ? String : Number)(TT)
        }(TT, "string");
        return "symbol" == vw(wT) ? wT : wT + ""
      }(wT)) in TT ? Object.defineProperty(TT, wT, {
        value: NT,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : TT[wT] = NT, TT
    }

    function Iw(TT, wT) {
      if (null == TT) return {};
      var NT, dT, yT = function(TT, wT) {
        if (null == TT) return {};
        var NT = {};
        for (var dT in TT)
          if (Object.prototype.hasOwnProperty.call(TT, dT)) {
            if (wT.indexOf(dT) >= 0) continue;
            NT[dT] = TT[dT]
          } return NT
      }(TT, wT);
      if (Object.getOwnPropertySymbols) {
        var rT = Object.getOwnPropertySymbols(TT);
        for (dT = 0; dT < rT.length; dT++) NT = rT[dT], wT.indexOf(NT) >= 0 || Object.prototype.propertyIsEnumerable.call(TT, NT) && (yT[NT] = TT[NT])
      }
      return yT
    }
    var tw = function(TT, wT, NT, dT, yT, rT) {
        return "M".concat(TT, ",").concat(yT, "v").concat(dT, "M").concat(rT, ",").concat(wT, "h").concat(NT)
      },
      Qw = function(TT) {
        var wT = TT.x,
          NT = void 0 === wT ? 0 : wT,
          yT = TT.y,
          rT = void 0 === yT ? 0 : yT,
          xT = TT.top,
          YT = void 0 === xT ? 0 : xT,
          GT = TT.left,
          oT = void 0 === GT ? 0 : GT,
          VT = TT.width,
          hT = void 0 === VT ? 0 : VT,
          mT = TT.height,
          WT = void 0 === mT ? 0 : mT,
          BT = TT.className,
          FT = function(TT) {
            for (var wT = 1; wT < arguments.length; wT++) {
              var NT = null != arguments[wT] ? arguments[wT] : {};
              wT % 2 ? Cw(Object(NT), !0).forEach((function(wT) {
                Zw(TT, wT, NT[wT])
              })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(TT, Object.getOwnPropertyDescriptors(NT)) : Cw(Object(NT)).forEach((function(wT) {
                Object.defineProperty(TT, wT, Object.getOwnPropertyDescriptor(NT, wT))
              }))
            }
            return TT
          }({
            x: NT,
            y: rT,
            top: YT,
            left: oT,
            width: hT,
            height: WT
          }, Iw(TT, Jw));
        return (0, gT.x)(NT) && (0, gT.x)(rT) && (0, gT.x)(hT) && (0, gT.x)(WT) && (0, gT.x)(YT) && (0, gT.x)(oT) ? dT.createElement("path", Ow({}, (0, XT.e)(FT, !0), {
          className: (0, RT.c)("recharts-cross", BT),
          d: tw(NT, rT, hT, WT, YT, oT)
        })) : null
      };

    function Hw(TT) {
      var wT = TT.cx,
        NT = TT.cy,
        dT = TT.radius,
        yT = TT.startAngle,
        rT = TT.endAngle;
      return {
        points: [(0, ew.h)(wT, NT, dT, yT), (0, ew.h)(wT, NT, dT, rT)],
        cx: wT,
        cy: NT,
        radius: dT,
        startAngle: yT,
        endAngle: rT
      }
    }
    var TN = NT(8685);

    function wN(TT, wT, NT) {
      var dT, yT, rT, xT;
      if ("horizontal" === TT) rT = dT = wT.x, yT = NT.top, xT = NT.top + NT.height;
      else if ("vertical" === TT) xT = yT = wT.y, dT = NT.left, rT = NT.left + NT.width;
      else if (null != wT.cx && null != wT.cy) {
        if ("centric" !== TT) return Hw(wT);
        var YT = wT.cx,
          GT = wT.cy,
          oT = wT.innerRadius,
          VT = wT.outerRadius,
          hT = wT.angle,
          mT = (0, ew.h)(YT, GT, oT, hT),
          WT = (0, ew.h)(YT, GT, VT, hT);
        dT = mT.x, yT = mT.y, rT = WT.x, xT = WT.y
      }
      return [{
        x: dT,
        y: yT
      }, {
        x: rT,
        y: xT
      }]
    }

    function NN(TT) {
      return NN = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(TT) {
        return typeof TT
      } : function(TT) {
        return TT && "function" == typeof Symbol && TT.constructor === Symbol && TT !== Symbol.prototype ? "symbol" : typeof TT
      }, NN(TT)
    }

    function dN(TT, wT) {
      var NT = Object.keys(TT);
      if (Object.getOwnPropertySymbols) {
        var dT = Object.getOwnPropertySymbols(TT);
        wT && (dT = dT.filter((function(wT) {
          return Object.getOwnPropertyDescriptor(TT, wT).enumerable
        }))), NT.push.apply(NT, dT)
      }
      return NT
    }

    function yN(TT) {
      for (var wT = 1; wT < arguments.length; wT++) {
        var NT = null != arguments[wT] ? arguments[wT] : {};
        wT % 2 ? dN(Object(NT), !0).forEach((function(wT) {
          rN(TT, wT, NT[wT])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(TT, Object.getOwnPropertyDescriptors(NT)) : dN(Object(NT)).forEach((function(wT) {
          Object.defineProperty(TT, wT, Object.getOwnPropertyDescriptor(NT, wT))
        }))
      }
      return TT
    }

    function rN(TT, wT, NT) {
      return (wT = function(TT) {
        var wT = function(TT, wT) {
          if ("object" != NN(TT) || !TT) return TT;
          var NT = TT[Symbol.toPrimitive];
          if (void 0 !== NT) {
            var dT = NT.call(TT, wT || "default");
            if ("object" != NN(dT)) return dT;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === wT ? String : Number)(TT)
        }(TT, "string");
        return "symbol" == NN(wT) ? wT : wT + ""
      }(wT)) in TT ? Object.defineProperty(TT, wT, {
        value: NT,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : TT[wT] = NT, TT
    }

    function xN(TT) {
      var wT, NT, yT, rT = TT.element,
        xT = TT.tooltipEventType,
        YT = TT.isActive,
        GT = TT.activeCoordinate,
        oT = TT.activePayload,
        VT = TT.offset,
        hT = TT.activeTooltipIndex,
        mT = TT.tooltipAxisBandSize,
        WT = TT.layout,
        BT = TT.chartName,
        FT = null !== (wT = rT.props.cursor) && void 0 !== wT ? wT : null === (NT = rT.type.defaultProps) || void 0 === NT ? void 0 : NT.cursor;
      if (!rT || !FT || !YT || !GT || "ScatterChart" !== BT && "axis" !== xT) return null;
      var ST = nw.b;
      if ("ScatterChart" === BT) yT = GT, ST = Qw;
      else if ("BarChart" === BT) yT = function(TT, wT, NT, dT) {
        var yT = dT / 2;
        return {
          stroke: "none",
          fill: "#ccc",
          x: "horizontal" === TT ? wT.x - yT : NT.left + .5,
          y: "horizontal" === TT ? NT.top + .5 : wT.y - yT,
          width: "horizontal" === TT ? dT : NT.width - 1,
          height: "horizontal" === TT ? NT.height - 1 : dT
        }
      }(WT, GT, VT, mT), ST = kT.c;
      else if ("radial" === WT) {
        var AT = Hw(GT),
          DT = AT.cx,
          MT = AT.cy,
          uT = AT.radius;
        yT = {
          cx: DT,
          cy: MT,
          startAngle: AT.startAngle,
          endAngle: AT.endAngle,
          innerRadius: uT,
          outerRadius: uT
        }, ST = TN.d
      } else yT = {
        points: wN(WT, GT, VT)
      }, ST = nw.b;
      var fT = yN(yN(yN(yN({
        stroke: "#ccc",
        pointerEvents: "none"
      }, VT), yT), (0, XT.e)(FT, !1)), {}, {
        payload: oT,
        payloadIndex: hT,
        className: (0, RT.c)("recharts-tooltip-cursor", FT.className)
      });
      return (0, dT.isValidElement)(FT) ? (0, dT.cloneElement)(FT, fT) : (0, dT.createElement)(ST, fT)
    }
    var YN = NT(8704),
      GN = ["item"],
      oN = ["children", "className", "width", "height", "style", "compact", "title", "desc"];

    function VN(TT) {
      return VN = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(TT) {
        return typeof TT
      } : function(TT) {
        return TT && "function" == typeof Symbol && TT.constructor === Symbol && TT !== Symbol.prototype ? "symbol" : typeof TT
      }, VN(TT)
    }

    function hN() {
      return hN = Object.assign ? Object.assign.bind() : function(TT) {
        for (var wT = 1; wT < arguments.length; wT++) {
          var NT = arguments[wT];
          for (var dT in NT) Object.prototype.hasOwnProperty.call(NT, dT) && (TT[dT] = NT[dT])
        }
        return TT
      }, hN.apply(this, arguments)
    }

    function mN(TT, wT) {
      return function(TT) {
        if (Array.isArray(TT)) return TT
      }(TT) || function(TT, wT) {
        var NT = null == TT ? null : "undefined" != typeof Symbol && TT[Symbol.iterator] || TT["@@iterator"];
        if (null != NT) {
          var dT, yT, rT, xT, YT = [],
            GT = !0,
            oT = !1;
          try {
            if (rT = (NT = NT.call(TT)).next, 0 === wT) {
              if (Object(NT) !== NT) return;
              GT = !1
            } else
              for (; !(GT = (dT = rT.call(NT)).done) && (YT.push(dT.value), YT.length !== wT); GT = !0);
          } catch (TT) {
            oT = !0, yT = TT
          } finally {
            try {
              if (!GT && null != NT.return && (xT = NT.return(), Object(xT) !== xT)) return
            } finally {
              if (oT) throw yT
            }
          }
          return YT
        }
      }(TT, wT) || MN(TT, wT) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function WN(TT, wT) {
      if (null == TT) return {};
      var NT, dT, yT = function(TT, wT) {
        if (null == TT) return {};
        var NT = {};
        for (var dT in TT)
          if (Object.prototype.hasOwnProperty.call(TT, dT)) {
            if (wT.indexOf(dT) >= 0) continue;
            NT[dT] = TT[dT]
          } return NT
      }(TT, wT);
      if (Object.getOwnPropertySymbols) {
        var rT = Object.getOwnPropertySymbols(TT);
        for (dT = 0; dT < rT.length; dT++) NT = rT[dT], wT.indexOf(NT) >= 0 || Object.prototype.propertyIsEnumerable.call(TT, NT) && (yT[NT] = TT[NT])
      }
      return yT
    }

    function BN(TT, wT) {
      for (var NT = 0; NT < wT.length; NT++) {
        var dT = wT[NT];
        dT.enumerable = dT.enumerable || !1, dT.configurable = !0, "value" in dT && (dT.writable = !0), Object.defineProperty(TT, UN(dT.key), dT)
      }
    }

    function FN(TT, wT, NT) {
      return wT = SN(wT),
        function(TT, wT) {
          if (wT && ("object" === VN(wT) || "function" === typeof wT)) return wT;
          if (void 0 !== wT) throw new TypeError("Derived constructors may only return object or undefined");
          return function(TT) {
            if (void 0 === TT) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return TT
          }(TT)
        }(TT, RN() ? Reflect.construct(wT, NT || [], SN(TT).constructor) : wT.apply(TT, NT))
    }

    function RN() {
      try {
        var TT = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (TT) {}
      return (RN = function() {
        return !!TT
      })()
    }

    function SN(TT) {
      return SN = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(TT) {
        return TT.__proto__ || Object.getPrototypeOf(TT)
      }, SN(TT)
    }

    function AN(TT, wT) {
      return AN = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(TT, wT) {
        return TT.__proto__ = wT, TT
      }, AN(TT, wT)
    }

    function DN(TT) {
      return function(TT) {
        if (Array.isArray(TT)) return uN(TT)
      }(TT) || function(TT) {
        if ("undefined" !== typeof Symbol && null != TT[Symbol.iterator] || null != TT["@@iterator"]) return Array.from(TT)
      }(TT) || MN(TT) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function MN(TT, wT) {
      if (TT) {
        if ("string" === typeof TT) return uN(TT, wT);
        var NT = Object.prototype.toString.call(TT).slice(8, -1);
        return "Object" === NT && TT.constructor && (NT = TT.constructor.name), "Map" === NT || "Set" === NT ? Array.from(TT) : "Arguments" === NT || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(NT) ? uN(TT, wT) : void 0
      }
    }

    function uN(TT, wT) {
      (null == wT || wT > TT.length) && (wT = TT.length);
      for (var NT = 0, dT = new Array(wT); NT < wT; NT++) dT[NT] = TT[NT];
      return dT
    }

    function fN(TT, wT) {
      var NT = Object.keys(TT);
      if (Object.getOwnPropertySymbols) {
        var dT = Object.getOwnPropertySymbols(TT);
        wT && (dT = dT.filter((function(wT) {
          return Object.getOwnPropertyDescriptor(TT, wT).enumerable
        }))), NT.push.apply(NT, dT)
      }
      return NT
    }

    function kN(TT) {
      for (var wT = 1; wT < arguments.length; wT++) {
        var NT = null != arguments[wT] ? arguments[wT] : {};
        wT % 2 ? fN(Object(NT), !0).forEach((function(wT) {
          XN(TT, wT, NT[wT])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(TT, Object.getOwnPropertyDescriptors(NT)) : fN(Object(NT)).forEach((function(wT) {
          Object.defineProperty(TT, wT, Object.getOwnPropertyDescriptor(NT, wT))
        }))
      }
      return TT
    }

    function XN(TT, wT, NT) {
      return (wT = UN(wT)) in TT ? Object.defineProperty(TT, wT, {
        value: NT,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : TT[wT] = NT, TT
    }

    function UN(TT) {
      var wT = function(TT, wT) {
        if ("object" != VN(TT) || !TT) return TT;
        var NT = TT[Symbol.toPrimitive];
        if (void 0 !== NT) {
          var dT = NT.call(TT, wT || "default");
          if ("object" != VN(dT)) return dT;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === wT ? String : Number)(TT)
      }(TT, "string");
      return "symbol" == VN(wT) ? wT : wT + ""
    }
    var lN = {
        xAxis: ["bottom", "top"],
        yAxis: ["left", "right"]
      },
      bN = {
        width: "100%",
        height: "100%"
      },
      gN = {
        x: 0,
        y: 0
      };

    function eN(TT) {
      return TT
    }
    var LN = function(TT, wT) {
      var NT = wT.graphicalItems,
        dT = wT.dataStartIndex,
        yT = wT.dataEndIndex,
        rT = (null !== NT && void 0 !== NT ? NT : []).reduce((function(TT, wT) {
          var NT = wT.props.data;
          return NT && NT.length ? [].concat(DN(TT), DN(NT)) : TT
        }), []);
      return rT.length > 0 ? rT : TT && TT.length && (0, gT.x)(dT) && (0, gT.x)(yT) ? TT.slice(dT, yT + 1) : []
    };

    function EN(TT) {
      return "number" === TT ? [0, "auto"] : void 0
    }
    var iN = function(TT, wT, NT, dT) {
        var yT = TT.graphicalItems,
          rT = TT.tooltipAxis,
          xT = LN(wT, TT);
        return NT < 0 || !yT || !yT.length || NT >= xT.length ? null : yT.reduce((function(yT, YT) {
          var GT, oT, VT = null !== (GT = YT.props.data) && void 0 !== GT ? GT : wT;
          if (VT && TT.dataStartIndex + TT.dataEndIndex !== 0 && TT.dataEndIndex - TT.dataStartIndex >= NT && (VT = VT.slice(TT.dataStartIndex, TT.dataEndIndex + 1)), rT.dataKey && !rT.allowDuplicatedCategory) {
            var hT = void 0 === VT ? xT : VT;
            oT = (0, gT.i)(hT, rT.dataKey, dT)
          } else oT = VT && VT[NT] || xT[NT];
          return oT ? [].concat(DN(yT), [(0, bT.W)(YT, oT)]) : yT
        }), [])
      },
      cN = function(TT, wT, NT, dT) {
        var yT = dT || {
            x: TT.chartX,
            y: TT.chartY
          },
          rT = function(TT, wT) {
            return "horizontal" === wT ? TT.x : "vertical" === wT ? TT.y : "centric" === wT ? TT.angle : TT.radius
          }(yT, NT),
          xT = TT.orderedTooltipTicks,
          YT = TT.tooltipAxis,
          GT = TT.tooltipTicks,
          oT = (0, bT.g)(rT, xT, GT, YT);
        if (oT >= 0 && GT) {
          var VT = GT[oT] && GT[oT].value,
            hT = iN(TT, wT, oT, VT),
            mT = function(TT, wT, NT, dT) {
              var yT = wT.find((function(TT) {
                return TT && TT.index === NT
              }));
              if (yT) {
                if ("horizontal" === TT) return {
                  x: yT.coordinate,
                  y: dT.y
                };
                if ("vertical" === TT) return {
                  x: dT.x,
                  y: yT.coordinate
                };
                if ("centric" === TT) {
                  var rT = yT.coordinate,
                    xT = dT.radius;
                  return kN(kN(kN({}, dT), (0, ew.h)(dT.cx, dT.cy, xT, rT)), {}, {
                    angle: rT,
                    radius: xT
                  })
                }
                var YT = yT.coordinate,
                  GT = dT.angle;
                return kN(kN(kN({}, dT), (0, ew.h)(dT.cx, dT.cy, YT, GT)), {}, {
                  angle: GT,
                  radius: YT
                })
              }
              return gN
            }(NT, xT, oT, yT);
          return {
            activeTooltipIndex: oT,
            activeLabel: VT,
            activePayload: hT,
            activeCoordinate: mT
          }
        }
        return null
      },
      KN = function(TT, wT) {
        var NT = wT.axes,
          dT = wT.graphicalItems,
          yT = wT.axisType,
          xT = wT.axisIdKey,
          YT = wT.stackGroups,
          GT = wT.dataStartIndex,
          VT = wT.dataEndIndex,
          hT = TT.layout,
          mT = TT.children,
          WT = TT.stackOffset,
          BT = (0, bT.$)(hT, yT);
        return NT.reduce((function(wT, NT) {
          var FT, RT = void 0 !== NT.type.defaultProps ? kN(kN({}, NT.type.defaultProps), NT.props) : NT.props,
            ST = RT.type,
            AT = RT.dataKey,
            DT = RT.allowDataOverflow,
            MT = RT.allowDuplicatedCategory,
            uT = RT.scale,
            fT = RT.ticks,
            kT = RT.includeHidden,
            XT = RT[xT];
          if (wT[XT]) return wT;
          var UT, lT, eT, LT = LN(TT.data, {
              graphicalItems: dT.filter((function(TT) {
                var wT;
                return (xT in TT.props ? TT.props[xT] : null === (wT = TT.type.defaultProps) || void 0 === wT ? void 0 : wT[xT]) === XT
              })),
              dataStartIndex: GT,
              dataEndIndex: VT
            }),
            ET = LT.length;
          (function(TT, wT, NT) {
            if ("number" === NT && !0 === wT && Array.isArray(TT)) {
              var dT = null === TT || void 0 === TT ? void 0 : TT[0],
                yT = null === TT || void 0 === TT ? void 0 : TT[1];
              if (dT && yT && (0, gT.x)(dT) && (0, gT.x)(yT)) return !0
            }
            return !1
          })(RT.domain, DT, ST) && (UT = (0, bT.lb)(RT.domain, null, DT), !BT || "number" !== ST && "auto" === uT || (eT = (0, bT.I)(LT, AT, "category")));
          var iT = EN(ST);
          if (!UT || 0 === UT.length) {
            var cT, KT = null !== (cT = RT.domain) && void 0 !== cT ? cT : iT;
            if (AT) {
              if (UT = (0, bT.I)(LT, AT, ST), "category" === ST && BT) {
                var jT = (0, gT.q)(UT);
                MT && jT ? (lT = UT, UT = oT()(0, ET)) : MT || (UT = (0, bT.bb)(KT, UT, NT).reduce((function(TT, wT) {
                  return TT.indexOf(wT) >= 0 ? TT : [].concat(DN(TT), [wT])
                }), []))
              } else if ("category" === ST) UT = MT ? UT.filter((function(TT) {
                return "" !== TT && !rT()(TT)
              })) : (0, bT.bb)(KT, UT, NT).reduce((function(TT, wT) {
                return TT.indexOf(wT) >= 0 || "" === wT || rT()(wT) ? TT : [].concat(DN(TT), [wT])
              }), []);
              else if ("number" === ST) {
                var PT = (0, bT.fb)(LT, dT.filter((function(TT) {
                  var wT, NT, dT = xT in TT.props ? TT.props[xT] : null === (wT = TT.type.defaultProps) || void 0 === wT ? void 0 : wT[xT],
                    yT = "hide" in TT.props ? TT.props.hide : null === (NT = TT.type.defaultProps) || void 0 === NT ? void 0 : NT.hide;
                  return dT === XT && (kT || !yT)
                })), AT, yT, hT);
                PT && (UT = PT)
              }!BT || "number" !== ST && "auto" === uT || (eT = (0, bT.I)(LT, AT, "category"))
            } else UT = BT ? oT()(0, ET) : YT && YT[XT] && YT[XT].hasStack && "number" === ST ? "expand" === WT ? [0, 1] : (0, bT.K)(YT[XT].stackGroups, GT, VT) : (0, bT.J)(LT, dT.filter((function(TT) {
              var wT = xT in TT.props ? TT.props[xT] : TT.type.defaultProps[xT],
                NT = "hide" in TT.props ? TT.props.hide : TT.type.defaultProps.hide;
              return wT === XT && (kT || !NT)
            })), ST, hT, !0);
            if ("number" === ST) UT = gw(mT, UT, XT, yT, fT), KT && (UT = (0, bT.lb)(KT, UT, DT));
            else if ("category" === ST && KT) {
              var qT = KT;
              UT.every((function(TT) {
                return qT.indexOf(TT) >= 0
              })) && (UT = qT)
            }
          }
          return kN(kN({}, wT), {}, XN({}, XT, kN(kN({}, RT), {}, {
            axisType: yT,
            domain: UT,
            categoricalDomain: eT,
            duplicateDomain: lT,
            originalDomain: null !== (FT = RT.domain) && void 0 !== FT ? FT : iT,
            isCategorical: BT,
            layout: hT
          })))
        }), {})
      },
      jN = function(TT, wT) {
        var NT = wT.axisType,
          dT = void 0 === NT ? "xAxis" : NT,
          yT = wT.AxisComp,
          rT = wT.graphicalItems,
          xT = wT.stackGroups,
          YT = wT.dataStartIndex,
          GT = wT.dataEndIndex,
          VT = TT.children,
          mT = "".concat(dT, "Id"),
          WT = (0, XT.g)(VT, yT),
          BT = {};
        return WT && WT.length ? BT = KN(TT, {
          axes: WT,
          graphicalItems: rT,
          axisType: dT,
          axisIdKey: mT,
          stackGroups: xT,
          dataStartIndex: YT,
          dataEndIndex: GT
        }) : rT && rT.length && (BT = function(TT, wT) {
          var NT = wT.graphicalItems,
            dT = wT.Axis,
            yT = wT.axisType,
            rT = wT.axisIdKey,
            xT = wT.stackGroups,
            YT = wT.dataStartIndex,
            GT = wT.dataEndIndex,
            VT = TT.layout,
            mT = TT.children,
            WT = LN(TT.data, {
              graphicalItems: NT,
              dataStartIndex: YT,
              dataEndIndex: GT
            }),
            BT = WT.length,
            FT = (0, bT.$)(VT, yT),
            RT = -1;
          return NT.reduce((function(TT, wT) {
            var ST, AT = (void 0 !== wT.type.defaultProps ? kN(kN({}, wT.type.defaultProps), wT.props) : wT.props)[rT],
              DT = EN("number");
            return TT[AT] ? TT : (RT++, FT ? ST = oT()(0, BT) : xT && xT[AT] && xT[AT].hasStack ? (ST = (0, bT.K)(xT[AT].stackGroups, YT, GT), ST = gw(mT, ST, AT, yT)) : (ST = (0, bT.lb)(DT, (0, bT.J)(WT, NT.filter((function(TT) {
              var wT, NT, dT = rT in TT.props ? TT.props[rT] : null === (wT = TT.type.defaultProps) || void 0 === wT ? void 0 : wT[rT],
                yT = "hide" in TT.props ? TT.props.hide : null === (NT = TT.type.defaultProps) || void 0 === NT ? void 0 : NT.hide;
              return dT === AT && !yT
            })), "number", VT), dT.defaultProps.allowDataOverflow), ST = gw(mT, ST, AT, yT)), kN(kN({}, TT), {}, XN({}, AT, kN(kN({
              axisType: yT
            }, dT.defaultProps), {}, {
              hide: !0,
              orientation: hT()(lN, "".concat(yT, ".").concat(RT % 2), null),
              domain: ST,
              originalDomain: DT,
              isCategorical: FT,
              layout: VT
            }))))
          }), {})
        }(TT, {
          Axis: yT,
          graphicalItems: rT,
          axisType: dT,
          axisIdKey: mT,
          stackGroups: xT,
          dataStartIndex: YT,
          dataEndIndex: GT
        })), BT
      },
      PN = function(TT) {
        var wT = TT.children,
          NT = TT.defaultShowTooltip,
          dT = (0, XT.j)(wT, CT),
          yT = 0,
          rT = 0;
        return TT.data && 0 !== TT.data.length && (rT = TT.data.length - 1), dT && dT.props && (dT.props.startIndex >= 0 && (yT = dT.props.startIndex), dT.props.endIndex >= 0 && (rT = dT.props.endIndex)), {
          chartX: 0,
          chartY: 0,
          dataStartIndex: yT,
          dataEndIndex: rT,
          activeTooltipIndex: -1,
          isTooltipActive: Boolean(NT)
        }
      },
      qN = function(TT) {
        return "horizontal" === TT ? {
          numericAxisName: "yAxis",
          cateAxisName: "xAxis"
        } : "vertical" === TT ? {
          numericAxisName: "xAxis",
          cateAxisName: "yAxis"
        } : "centric" === TT ? {
          numericAxisName: "radiusAxis",
          cateAxisName: "angleAxis"
        } : {
          numericAxisName: "angleAxis",
          cateAxisName: "radiusAxis"
        }
      },
      zN = function(TT, wT) {
        return "xAxis" === wT ? TT[wT].width : "yAxis" === wT ? TT[wT].height : void 0
      },
      sN = function(TT) {
        var wT = TT.chartName,
          NT = TT.GraphicalChild,
          yT = TT.defaultTooltipEventType,
          xT = void 0 === yT ? "axis" : yT,
          GT = TT.validateTooltipEventTypes,
          oT = void 0 === GT ? ["axis"] : GT,
          VT = TT.axisComponents,
          mT = TT.legendContent,
          BT = TT.formatAxisMap,
          UT = TT.defaultProps,
          lT = function(TT, wT) {
            var NT = wT.graphicalItems,
              dT = wT.stackGroups,
              yT = wT.offset,
              xT = wT.updateId,
              YT = wT.dataStartIndex,
              GT = wT.dataEndIndex,
              oT = TT.barSize,
              hT = TT.layout,
              mT = TT.barGap,
              WT = TT.barCategoryGap,
              BT = TT.maxBarSize,
              FT = qN(hT),
              RT = FT.numericAxisName,
              AT = FT.cateAxisName,
              DT = function(TT) {
                return !(!TT || !TT.length) && TT.some((function(TT) {
                  var wT = (0, XT.k)(TT && TT.type);
                  return wT && wT.indexOf("Bar") >= 0
                }))
              }(NT),
              MT = [];
            return NT.forEach((function(NT, FT) {
              var uT = LN(TT.data, {
                  graphicalItems: [NT],
                  dataStartIndex: YT,
                  dataEndIndex: GT
                }),
                fT = void 0 !== NT.type.defaultProps ? kN(kN({}, NT.type.defaultProps), NT.props) : NT.props,
                kT = fT.dataKey,
                UT = fT.maxBarSize,
                lT = fT["".concat(RT, "Id")],
                gT = fT["".concat(AT, "Id")],
                eT = VT.reduce((function(TT, NT) {
                  var dT = wT["".concat(NT.axisType, "Map")],
                    yT = fT["".concat(NT.axisType, "Id")];
                  dT && dT[yT] || "zAxis" === NT.axisType || (0, ST.b)(!1);
                  var rT = dT[yT];
                  return kN(kN({}, TT), {}, XN(XN({}, NT.axisType, rT), "".concat(NT.axisType, "Ticks"), (0, bT.Q)(rT)))
                }), {}),
                LT = eT[AT],
                ET = eT["".concat(AT, "Ticks")],
                iT = dT && dT[lT] && dT[lT].hasStack && (0, bT.P)(NT, dT[lT].stackGroups),
                cT = (0, XT.k)(NT.type).indexOf("Bar") >= 0,
                KT = (0, bT.q)(LT, ET),
                jT = [],
                PT = DT && (0, bT.u)({
                  barSize: oT,
                  stackGroups: dT,
                  totalSize: zN(eT, AT)
                });
              if (cT) {
                var qT, zT, sT = rT()(UT) ? BT : UT,
                  aT = null !== (qT = null !== (zT = (0, bT.q)(LT, ET, !0)) && void 0 !== zT ? zT : sT) && void 0 !== qT ? qT : 0;
                jT = (0, bT.s)({
                  barGap: mT,
                  barCategoryGap: WT,
                  bandSize: aT !== KT ? aT : KT,
                  sizeList: PT[gT],
                  maxBarSize: sT
                }), aT !== KT && (jT = jT.map((function(TT) {
                  return kN(kN({}, TT), {}, {
                    position: kN(kN({}, TT.position), {}, {
                      offset: TT.position.offset - aT / 2
                    })
                  })
                })))
              }
              var pT = NT && NT.type && NT.type.getComposedData;
              pT && MT.push({
                props: kN(kN({}, pT(kN(kN({}, eT), {}, {
                  displayedData: uT,
                  props: TT,
                  dataKey: kT,
                  item: NT,
                  bandSize: KT,
                  barPosition: jT,
                  offset: yT,
                  stackedData: iT,
                  layout: hT,
                  dataStartIndex: YT,
                  dataEndIndex: GT
                }))), {}, XN(XN(XN({
                  key: NT.key || "item-".concat(FT)
                }, RT, eT[RT]), AT, eT[AT]), "animationId", xT)),
                childIndex: (0, XT.v)(NT, TT.children),
                item: NT
              })
            })), MT
          },
          eT = function(TT, dT) {
            var yT = TT.props,
              rT = TT.dataStartIndex,
              xT = TT.dataEndIndex,
              YT = TT.updateId;
            if (!(0, XT.A)({
                props: yT
              })) return null;
            var GT = yT.children,
              oT = yT.layout,
              mT = yT.stackOffset,
              FT = yT.data,
              RT = yT.reverseStackOrder,
              ST = qN(oT),
              AT = ST.numericAxisName,
              DT = ST.cateAxisName,
              MT = (0, XT.g)(GT, NT),
              fT = (0, bT.O)(FT, MT, "".concat(AT, "Id"), "".concat(DT, "Id"), mT, RT),
              kT = VT.reduce((function(TT, wT) {
                var NT = "".concat(wT.axisType, "Map");
                return kN(kN({}, TT), {}, XN({}, NT, jN(yT, kN(kN({}, wT), {}, {
                  graphicalItems: MT,
                  stackGroups: wT.axisType === AT && fT,
                  dataStartIndex: rT,
                  dataEndIndex: xT
                }))))
              }), {}),
              UT = function(TT, wT) {
                var NT = TT.props,
                  dT = TT.graphicalItems,
                  yT = TT.xAxisMap,
                  rT = void 0 === yT ? {} : yT,
                  xT = TT.yAxisMap,
                  YT = void 0 === xT ? {} : xT,
                  GT = NT.width,
                  oT = NT.height,
                  VT = NT.children,
                  mT = NT.margin || {},
                  WT = (0, XT.j)(VT, CT),
                  BT = (0, XT.j)(VT, uT.e),
                  FT = Object.keys(YT).reduce((function(TT, wT) {
                    var NT = YT[wT],
                      dT = NT.orientation;
                    return NT.mirror || NT.hide ? TT : kN(kN({}, TT), {}, XN({}, dT, TT[dT] + NT.width))
                  }), {
                    left: mT.left || 0,
                    right: mT.right || 0
                  }),
                  RT = Object.keys(rT).reduce((function(TT, wT) {
                    var NT = rT[wT],
                      dT = NT.orientation;
                    return NT.mirror || NT.hide ? TT : kN(kN({}, TT), {}, XN({}, dT, hT()(TT, "".concat(dT)) + NT.height))
                  }), {
                    top: mT.top || 0,
                    bottom: mT.bottom || 0
                  }),
                  ST = kN(kN({}, RT), FT),
                  AT = ST.bottom;
                WT && (ST.bottom += WT.props.height || CT.defaultProps.height), BT && wT && (ST = (0, bT.d)(ST, dT, NT, wT));
                var DT = GT - ST.left - ST.right,
                  MT = oT - ST.top - ST.bottom;
                return kN(kN({
                  brushBottom: AT
                }, ST), {}, {
                  width: Math.max(DT, 0),
                  height: Math.max(MT, 0)
                })
              }(kN(kN({}, kT), {}, {
                props: yT,
                graphicalItems: MT
              }), null === dT || void 0 === dT ? void 0 : dT.legendBBox);
            Object.keys(kT).forEach((function(TT) {
              kT[TT] = BT(yT, kT[TT], UT, TT.replace("Map", ""), wT)
            }));
            var eT = function(TT) {
                var wT = (0, gT.j)(TT),
                  NT = (0, bT.Q)(wT, !1, !0);
                return {
                  tooltipTicks: NT,
                  orderedTooltipTicks: WT()(NT, (function(TT) {
                    return TT.coordinate
                  })),
                  tooltipAxis: wT,
                  tooltipAxisBandSize: (0, bT.q)(wT, NT)
                }
              }(kT["".concat(DT, "Map")]),
              LT = lT(yT, kN(kN({}, kT), {}, {
                dataStartIndex: rT,
                dataEndIndex: xT,
                updateId: YT,
                graphicalItems: MT,
                stackGroups: fT,
                offset: UT
              }));
            return kN(kN({
              formattedGraphicalItems: LT,
              graphicalItems: MT,
              offset: UT,
              stackGroups: fT
            }, eT), kT)
          },
          LT = function(TT) {
            function NT(TT) {
              var yT, xT, GT;
              return function(TT, wT) {
                if (!(TT instanceof wT)) throw new TypeError("Cannot call a class as a function")
              }(this, NT), XN(GT = FN(this, NT, [TT]), "eventEmitterSymbol", Symbol("rechartsEventEmitter")), XN(GT, "accessibilityManager", new aw), XN(GT, "handleLegendBBoxUpdate", (function(TT) {
                if (TT) {
                  var wT = GT.state,
                    NT = wT.dataStartIndex,
                    dT = wT.dataEndIndex,
                    yT = wT.updateId;
                  GT.setState(kN({
                    legendBBox: TT
                  }, eT({
                    props: GT.props,
                    dataStartIndex: NT,
                    dataEndIndex: dT,
                    updateId: yT
                  }, kN(kN({}, GT.state), {}, {
                    legendBBox: TT
                  }))))
                }
              })), XN(GT, "handleReceiveSyncEvent", (function(TT, wT, NT) {
                if (GT.props.syncId === TT) {
                  if (NT === GT.eventEmitterSymbol && "function" !== typeof GT.props.syncMethod) return;
                  GT.applySyncEvent(wT)
                }
              })), XN(GT, "handleBrushChange", (function(TT) {
                var wT = TT.startIndex,
                  NT = TT.endIndex;
                if (wT !== GT.state.dataStartIndex || NT !== GT.state.dataEndIndex) {
                  var dT = GT.state.updateId;
                  GT.setState((function() {
                    return kN({
                      dataStartIndex: wT,
                      dataEndIndex: NT
                    }, eT({
                      props: GT.props,
                      dataStartIndex: wT,
                      dataEndIndex: NT,
                      updateId: dT
                    }, GT.state))
                  })), GT.triggerSyncEvent({
                    dataStartIndex: wT,
                    dataEndIndex: NT
                  })
                }
              })), XN(GT, "handleMouseEnter", (function(TT) {
                var wT = GT.getMouseInfo(TT);
                if (wT) {
                  var NT = kN(kN({}, wT), {}, {
                    isTooltipActive: !0
                  });
                  GT.setState(NT), GT.triggerSyncEvent(NT);
                  var dT = GT.props.onMouseEnter;
                  YT()(dT) && dT(NT, TT)
                }
              })), XN(GT, "triggeredAfterMouseMove", (function(TT) {
                var wT = GT.getMouseInfo(TT),
                  NT = wT ? kN(kN({}, wT), {}, {
                    isTooltipActive: !0
                  }) : {
                    isTooltipActive: !1
                  };
                GT.setState(NT), GT.triggerSyncEvent(NT);
                var dT = GT.props.onMouseMove;
                YT()(dT) && dT(NT, TT)
              })), XN(GT, "handleItemMouseEnter", (function(TT) {
                GT.setState((function() {
                  return {
                    isTooltipActive: !0,
                    activeItem: TT,
                    activePayload: TT.tooltipPayload,
                    activeCoordinate: TT.tooltipPosition || {
                      x: TT.cx,
                      y: TT.cy
                    }
                  }
                }))
              })), XN(GT, "handleItemMouseLeave", (function() {
                GT.setState((function() {
                  return {
                    isTooltipActive: !1
                  }
                }))
              })), XN(GT, "handleMouseMove", (function(TT) {
                TT.persist(), GT.throttleTriggeredAfterMouseMove(TT)
              })), XN(GT, "handleMouseLeave", (function(TT) {
                GT.throttleTriggeredAfterMouseMove.cancel();
                var wT = {
                  isTooltipActive: !1
                };
                GT.setState(wT), GT.triggerSyncEvent(wT);
                var NT = GT.props.onMouseLeave;
                YT()(NT) && NT(wT, TT)
              })), XN(GT, "handleOuterEvent", (function(TT) {
                var wT, NT = (0, XT.m)(TT),
                  dT = hT()(GT.props, "".concat(NT));
                NT && YT()(dT) && dT(null !== (wT = /.*touch.*/i.test(NT) ? GT.getMouseInfo(TT.changedTouches[0]) : GT.getMouseInfo(TT)) && void 0 !== wT ? wT : {}, TT)
              })), XN(GT, "handleClick", (function(TT) {
                var wT = GT.getMouseInfo(TT);
                if (wT) {
                  var NT = kN(kN({}, wT), {}, {
                    isTooltipActive: !0
                  });
                  GT.setState(NT), GT.triggerSyncEvent(NT);
                  var dT = GT.props.onClick;
                  YT()(dT) && dT(NT, TT)
                }
              })), XN(GT, "handleMouseDown", (function(TT) {
                var wT = GT.props.onMouseDown;
                YT()(wT) && wT(GT.getMouseInfo(TT), TT)
              })), XN(GT, "handleMouseUp", (function(TT) {
                var wT = GT.props.onMouseUp;
                YT()(wT) && wT(GT.getMouseInfo(TT), TT)
              })), XN(GT, "handleTouchMove", (function(TT) {
                null != TT.changedTouches && TT.changedTouches.length > 0 && GT.throttleTriggeredAfterMouseMove(TT.changedTouches[0])
              })), XN(GT, "handleTouchStart", (function(TT) {
                null != TT.changedTouches && TT.changedTouches.length > 0 && GT.handleMouseDown(TT.changedTouches[0])
              })), XN(GT, "handleTouchEnd", (function(TT) {
                null != TT.changedTouches && TT.changedTouches.length > 0 && GT.handleMouseUp(TT.changedTouches[0])
              })), XN(GT, "handleDoubleClick", (function(TT) {
                var wT = GT.props.onDoubleClick;
                YT()(wT) && wT(GT.getMouseInfo(TT), TT)
              })), XN(GT, "handleContextMenu", (function(TT) {
                var wT = GT.props.onContextMenu;
                YT()(wT) && wT(GT.getMouseInfo(TT), TT)
              })), XN(GT, "triggerSyncEvent", (function(TT) {
                void 0 !== GT.props.syncId && iw.emit(Kw, GT.props.syncId, TT, GT.eventEmitterSymbol)
              })), XN(GT, "applySyncEvent", (function(TT) {
                var wT = GT.props,
                  NT = wT.layout,
                  dT = wT.syncMethod,
                  yT = GT.state.updateId,
                  rT = TT.dataStartIndex,
                  xT = TT.dataEndIndex;
                if (void 0 !== TT.dataStartIndex || void 0 !== TT.dataEndIndex) GT.setState(kN({
                  dataStartIndex: rT,
                  dataEndIndex: xT
                }, eT({
                  props: GT.props,
                  dataStartIndex: rT,
                  dataEndIndex: xT,
                  updateId: yT
                }, GT.state)));
                else if (void 0 !== TT.activeTooltipIndex) {
                  var YT = TT.chartX,
                    oT = TT.chartY,
                    VT = TT.activeTooltipIndex,
                    hT = GT.state,
                    mT = hT.offset,
                    WT = hT.tooltipTicks;
                  if (!mT) return;
                  if ("function" === typeof dT) VT = dT(WT, TT);
                  else if ("value" === dT) {
                    VT = -1;
                    for (var BT = 0; BT < WT.length; BT++)
                      if (WT[BT].value === TT.activeLabel) {
                        VT = BT;
                        break
                      }
                  }
                  var FT = kN(kN({}, mT), {}, {
                      x: mT.left,
                      y: mT.top
                    }),
                    RT = Math.min(YT, FT.x + FT.width),
                    ST = Math.min(oT, FT.y + FT.height),
                    AT = WT[VT] && WT[VT].value,
                    DT = iN(GT.state, GT.props.data, VT),
                    MT = WT[VT] ? {
                      x: "horizontal" === NT ? WT[VT].coordinate : RT,
                      y: "horizontal" === NT ? ST : WT[VT].coordinate
                    } : gN;
                  GT.setState(kN(kN({}, TT), {}, {
                    activeLabel: AT,
                    activeCoordinate: MT,
                    activePayload: DT,
                    activeTooltipIndex: VT
                  }))
                } else GT.setState(TT)
              })), XN(GT, "renderCursor", (function(TT) {
                var NT, yT = GT.state,
                  rT = yT.isTooltipActive,
                  xT = yT.activeCoordinate,
                  YT = yT.activePayload,
                  oT = yT.offset,
                  VT = yT.activeTooltipIndex,
                  hT = yT.tooltipAxisBandSize,
                  mT = GT.getTooltipEventType(),
                  WT = null !== (NT = TT.props.active) && void 0 !== NT ? NT : rT,
                  BT = GT.props.layout,
                  FT = TT.key || "_recharts-cursor";
                return dT.createElement(xN, {
                  key: FT,
                  activeCoordinate: xT,
                  activePayload: YT,
                  activeTooltipIndex: VT,
                  chartName: wT,
                  element: TT,
                  isActive: WT,
                  layout: BT,
                  offset: oT,
                  tooltipAxisBandSize: hT,
                  tooltipEventType: mT
                })
              })), XN(GT, "renderPolarAxis", (function(TT, wT, NT) {
                var yT = hT()(TT, "type.axisType"),
                  rT = hT()(GT.state, "".concat(yT, "Map")),
                  xT = TT.type.defaultProps,
                  YT = void 0 !== xT ? kN(kN({}, xT), TT.props) : TT.props,
                  oT = rT && rT[YT["".concat(yT, "Id")]];
                return (0, dT.cloneElement)(TT, kN(kN({}, oT), {}, {
                  className: (0, RT.c)(yT, oT.className),
                  key: TT.key || "".concat(wT, "-").concat(NT),
                  ticks: (0, bT.Q)(oT, !0)
                }))
              })), XN(GT, "renderPolarGrid", (function(TT) {
                var wT = TT.props,
                  NT = wT.radialLines,
                  yT = wT.polarAngles,
                  rT = wT.polarRadius,
                  xT = GT.state,
                  YT = xT.radiusAxisMap,
                  oT = xT.angleAxisMap,
                  VT = (0, gT.j)(YT),
                  hT = (0, gT.j)(oT),
                  mT = hT.cx,
                  WT = hT.cy,
                  BT = hT.innerRadius,
                  FT = hT.outerRadius;
                return (0, dT.cloneElement)(TT, {
                  polarAngles: Array.isArray(yT) ? yT : (0, bT.Q)(hT, !0).map((function(TT) {
                    return TT.coordinate
                  })),
                  polarRadius: Array.isArray(rT) ? rT : (0, bT.Q)(VT, !0).map((function(TT) {
                    return TT.coordinate
                  })),
                  cx: mT,
                  cy: WT,
                  innerRadius: BT,
                  outerRadius: FT,
                  key: TT.key || "polar-grid",
                  radialLines: NT
                })
              })), XN(GT, "renderLegend", (function() {
                var TT = GT.state.formattedGraphicalItems,
                  wT = GT.props,
                  NT = wT.children,
                  yT = wT.width,
                  rT = wT.height,
                  xT = GT.props.margin || {},
                  YT = yT - (xT.left || 0) - (xT.right || 0),
                  oT = (0, IT.e)({
                    children: NT,
                    formattedGraphicalItems: TT,
                    legendWidth: YT,
                    legendContent: mT
                  });
                if (!oT) return null;
                var VT = oT.item,
                  hT = WN(oT, GN);
                return (0, dT.cloneElement)(VT, kN(kN({}, hT), {}, {
                  chartWidth: yT,
                  chartHeight: rT,
                  margin: xT,
                  onBBoxUpdate: GT.handleLegendBBoxUpdate
                }))
              })), XN(GT, "renderTooltip", (function() {
                var TT, wT = GT.props,
                  NT = wT.children,
                  yT = wT.accessibilityLayer,
                  rT = (0, XT.j)(NT, MT.e);
                if (!rT) return null;
                var xT = GT.state,
                  YT = xT.isTooltipActive,
                  oT = xT.activeCoordinate,
                  VT = xT.activePayload,
                  hT = xT.activeLabel,
                  mT = xT.offset,
                  WT = null !== (TT = rT.props.active) && void 0 !== TT ? TT : YT;
                return (0, dT.cloneElement)(rT, {
                  viewBox: kN(kN({}, mT), {}, {
                    x: mT.left,
                    y: mT.top
                  }),
                  active: WT,
                  label: hT,
                  payload: WT ? VT : [],
                  coordinate: oT,
                  accessibilityLayer: yT
                })
              })), XN(GT, "renderBrush", (function(TT) {
                var wT = GT.props,
                  NT = wT.margin,
                  yT = wT.data,
                  rT = GT.state,
                  xT = rT.offset,
                  YT = rT.dataStartIndex,
                  oT = rT.dataEndIndex,
                  VT = rT.updateId;
                return (0, dT.cloneElement)(TT, {
                  key: TT.key || "_recharts-brush",
                  onChange: (0, bT.m)(GT.handleBrushChange, TT.props.onChange),
                  data: yT,
                  x: (0, gT.x)(TT.props.x) ? TT.props.x : xT.left,
                  y: (0, gT.x)(TT.props.y) ? TT.props.y : xT.top + xT.height + xT.brushBottom - (NT.bottom || 0),
                  width: (0, gT.x)(TT.props.width) ? TT.props.width : xT.width,
                  startIndex: YT,
                  endIndex: oT,
                  updateId: "brush-".concat(VT)
                })
              })), XN(GT, "renderReferenceElement", (function(TT, wT, NT) {
                if (!TT) return null;
                var yT = GT.clipPathId,
                  rT = GT.state,
                  xT = rT.xAxisMap,
                  YT = rT.yAxisMap,
                  oT = rT.offset,
                  VT = TT.type.defaultProps || {},
                  hT = TT.props,
                  mT = hT.xAxisId,
                  WT = void 0 === mT ? VT.xAxisId : mT,
                  BT = hT.yAxisId,
                  FT = void 0 === BT ? VT.yAxisId : BT;
                return (0, dT.cloneElement)(TT, {
                  key: TT.key || "".concat(wT, "-").concat(NT),
                  xAxis: xT[WT],
                  yAxis: YT[FT],
                  viewBox: {
                    x: oT.left,
                    y: oT.top,
                    width: oT.width,
                    height: oT.height
                  },
                  clipPathId: yT
                })
              })), XN(GT, "renderActivePoints", (function(TT) {
                var wT = TT.item,
                  dT = TT.activePoint,
                  yT = TT.basePoint,
                  rT = TT.childIndex,
                  xT = TT.isRange,
                  YT = [],
                  GT = wT.props.key,
                  oT = void 0 !== wT.item.type.defaultProps ? kN(kN({}, wT.item.type.defaultProps), wT.item.props) : wT.item.props,
                  VT = oT.activeDot,
                  hT = kN(kN({
                    index: rT,
                    dataKey: oT.dataKey,
                    cx: dT.x,
                    cy: dT.y,
                    r: 4,
                    fill: (0, bT.N)(wT.item),
                    strokeWidth: 2,
                    stroke: "#fff",
                    payload: dT.payload,
                    value: dT.value
                  }, (0, XT.e)(VT, !1)), (0, jw.q)(VT));
                return YT.push(NT.renderActiveDot(VT, hT, "".concat(GT, "-activePoint-").concat(rT))), yT ? YT.push(NT.renderActiveDot(VT, kN(kN({}, hT), {}, {
                  cx: yT.x,
                  cy: yT.y
                }), "".concat(GT, "-basePoint-").concat(rT))) : xT && YT.push(null), YT
              })), XN(GT, "renderGraphicChild", (function(TT, wT, NT) {
                var yT = GT.filterFormatItem(TT, wT, NT);
                if (!yT) return null;
                var xT = GT.getTooltipEventType(),
                  YT = GT.state,
                  oT = YT.isTooltipActive,
                  VT = YT.tooltipAxis,
                  hT = YT.activeTooltipIndex,
                  mT = YT.activeLabel,
                  WT = GT.props.children,
                  BT = (0, XT.j)(WT, MT.e),
                  FT = yT.props,
                  RT = FT.points,
                  ST = FT.isRange,
                  AT = FT.baseLine,
                  DT = void 0 !== yT.item.type.defaultProps ? kN(kN({}, yT.item.type.defaultProps), yT.item.props) : yT.item.props,
                  uT = DT.activeDot,
                  fT = DT.hide,
                  kT = DT.activeBar,
                  UT = DT.activeShape,
                  lT = Boolean(!fT && oT && BT && (uT || kT || UT)),
                  eT = {};
                "axis" !== xT && BT && "click" === BT.props.trigger ? eT = {
                  onClick: (0, bT.m)(GT.handleItemMouseEnter, TT.props.onClick)
                } : "axis" !== xT && (eT = {
                  onMouseLeave: (0, bT.m)(GT.handleItemMouseLeave, TT.props.onMouseLeave),
                  onMouseEnter: (0, bT.m)(GT.handleItemMouseEnter, TT.props.onMouseEnter)
                });
                var LT = (0, dT.cloneElement)(TT, kN(kN({}, yT.props), eT));
                if (lT) {
                  if (!(hT >= 0)) {
                    var ET, iT = (null !== (ET = GT.getItemByXY(GT.state.activeCoordinate)) && void 0 !== ET ? ET : {
                        graphicalItem: LT
                      }).graphicalItem,
                      cT = iT.item,
                      KT = void 0 === cT ? TT : cT,
                      jT = iT.childIndex,
                      PT = kN(kN(kN({}, yT.props), eT), {}, {
                        activeIndex: jT
                      });
                    return [(0, dT.cloneElement)(KT, PT), null, null]
                  }
                  var qT, zT;
                  if (VT.dataKey && !VT.allowDuplicatedCategory) {
                    var sT = "function" === typeof VT.dataKey ? function(TT) {
                      return "function" === typeof VT.dataKey ? VT.dataKey(TT.payload) : null
                    } : "payload.".concat(VT.dataKey.toString());
                    qT = (0, gT.i)(RT, sT, mT), zT = ST && AT && (0, gT.i)(AT, sT, mT)
                  } else qT = null === RT || void 0 === RT ? void 0 : RT[hT], zT = ST && AT && AT[hT];
                  if (UT || kT) {
                    var aT = void 0 !== TT.props.activeIndex ? TT.props.activeIndex : hT;
                    return [(0, dT.cloneElement)(TT, kN(kN(kN({}, yT.props), eT), {}, {
                      activeIndex: aT
                    })), null, null]
                  }
                  if (!rT()(qT)) return [LT].concat(DN(GT.renderActivePoints({
                    item: yT,
                    activePoint: qT,
                    basePoint: zT,
                    childIndex: hT,
                    isRange: ST
                  })))
                }
                return ST ? [LT, null, null] : [LT, null]
              })), XN(GT, "renderCustomized", (function(TT, wT, NT) {
                return (0, dT.cloneElement)(TT, kN(kN({
                  key: "recharts-customized-".concat(NT)
                }, GT.props), GT.state))
              })), XN(GT, "renderMap", {
                CartesianGrid: {
                  handler: eN,
                  once: !0
                },
                ReferenceArea: {
                  handler: GT.renderReferenceElement
                },
                ReferenceLine: {
                  handler: eN
                },
                ReferenceDot: {
                  handler: GT.renderReferenceElement
                },
                XAxis: {
                  handler: eN
                },
                YAxis: {
                  handler: eN
                },
                Brush: {
                  handler: GT.renderBrush,
                  once: !0
                },
                Bar: {
                  handler: GT.renderGraphicChild
                },
                Line: {
                  handler: GT.renderGraphicChild
                },
                Area: {
                  handler: GT.renderGraphicChild
                },
                Radar: {
                  handler: GT.renderGraphicChild
                },
                RadialBar: {
                  handler: GT.renderGraphicChild
                },
                Scatter: {
                  handler: GT.renderGraphicChild
                },
                Pie: {
                  handler: GT.renderGraphicChild
                },
                Funnel: {
                  handler: GT.renderGraphicChild
                },
                Tooltip: {
                  handler: GT.renderCursor,
                  once: !0
                },
                PolarGrid: {
                  handler: GT.renderPolarGrid,
                  once: !0
                },
                PolarAngleAxis: {
                  handler: GT.renderPolarAxis
                },
                PolarRadiusAxis: {
                  handler: GT.renderPolarAxis
                },
                Customized: {
                  handler: GT.renderCustomized
                }
              }), GT.clipPathId = "".concat(null !== (yT = TT.id) && void 0 !== yT ? yT : (0, gT.I)("recharts"), "-clip"), GT.throttleTriggeredAfterMouseMove = FT()(GT.triggeredAfterMouseMove, null !== (xT = TT.throttleDelay) && void 0 !== xT ? xT : 1e3 / 60), GT.state = {}, GT
            }
            return function(TT, wT) {
              if ("function" !== typeof wT && null !== wT) throw new TypeError("Super expression must either be null or a function");
              TT.prototype = Object.create(wT && wT.prototype, {
                constructor: {
                  value: TT,
                  writable: !0,
                  configurable: !0
                }
              }), Object.defineProperty(TT, "prototype", {
                writable: !1
              }), wT && AN(TT, wT)
            }(NT, TT), yT = NT, GT = [{
              key: "componentDidMount",
              value: function() {
                var TT, wT;
                this.addListener(), this.accessibilityManager.setDetails({
                  container: this.container,
                  offset: {
                    left: null !== (TT = this.props.margin.left) && void 0 !== TT ? TT : 0,
                    top: null !== (wT = this.props.margin.top) && void 0 !== wT ? wT : 0
                  },
                  coordinateList: this.state.tooltipTicks,
                  mouseHandlerCallback: this.triggeredAfterMouseMove,
                  layout: this.props.layout
                }), this.displayDefaultTooltip()
              }
            }, {
              key: "displayDefaultTooltip",
              value: function() {
                var TT = this.props,
                  wT = TT.children,
                  NT = TT.data,
                  dT = TT.height,
                  yT = TT.layout,
                  rT = (0, XT.j)(wT, MT.e);
                if (rT) {
                  var xT = rT.props.defaultIndex;
                  if (!("number" !== typeof xT || xT < 0 || xT > this.state.tooltipTicks.length - 1)) {
                    var YT = this.state.tooltipTicks[xT] && this.state.tooltipTicks[xT].value,
                      GT = iN(this.state, NT, xT, YT),
                      oT = this.state.tooltipTicks[xT].coordinate,
                      VT = (this.state.offset.top + dT) / 2,
                      hT = "horizontal" === yT ? {
                        x: oT,
                        y: VT
                      } : {
                        y: oT,
                        x: VT
                      },
                      mT = this.state.formattedGraphicalItems.find((function(TT) {
                        return "Scatter" === TT.item.type.name
                      }));
                    mT && (hT = kN(kN({}, hT), mT.props.points[xT].tooltipPosition), GT = mT.props.points[xT].tooltipPayload);
                    var WT = {
                      activeTooltipIndex: xT,
                      isTooltipActive: !0,
                      activeLabel: YT,
                      activePayload: GT,
                      activeCoordinate: hT
                    };
                    this.setState(WT), this.renderCursor(rT), this.accessibilityManager.setIndex(xT)
                  }
                }
              }
            }, {
              key: "getSnapshotBeforeUpdate",
              value: function(TT, wT) {
                return this.props.accessibilityLayer ? (this.state.tooltipTicks !== wT.tooltipTicks && this.accessibilityManager.setDetails({
                  coordinateList: this.state.tooltipTicks
                }), this.props.layout !== TT.layout && this.accessibilityManager.setDetails({
                  layout: this.props.layout
                }), this.props.margin !== TT.margin && this.accessibilityManager.setDetails({
                  offset: {
                    left: null !== (NT = this.props.margin.left) && void 0 !== NT ? NT : 0,
                    top: null !== (dT = this.props.margin.top) && void 0 !== dT ? dT : 0
                  }
                }), null) : null;
                var NT, dT
              }
            }, {
              key: "componentDidUpdate",
              value: function(TT) {
                (0, XT.s)([(0, XT.j)(TT.children, MT.e)], [(0, XT.j)(this.props.children, MT.e)]) || this.displayDefaultTooltip()
              }
            }, {
              key: "componentWillUnmount",
              value: function() {
                this.removeListener(), this.throttleTriggeredAfterMouseMove.cancel()
              }
            }, {
              key: "getTooltipEventType",
              value: function() {
                var TT = (0, XT.j)(this.props.children, MT.e);
                if (TT && "boolean" === typeof TT.props.shared) {
                  var wT = TT.props.shared ? "axis" : "item";
                  return oT.indexOf(wT) >= 0 ? wT : xT
                }
                return xT
              }
            }, {
              key: "getMouseInfo",
              value: function(TT) {
                if (!this.container) return null;
                var wT = this.container,
                  NT = wT.getBoundingClientRect(),
                  dT = (0, ZT.d)(NT),
                  yT = {
                    chartX: Math.round(TT.pageX - dT.left),
                    chartY: Math.round(TT.pageY - dT.top)
                  },
                  rT = NT.width / wT.offsetWidth || 1,
                  xT = this.inRange(yT.chartX, yT.chartY, rT);
                if (!xT) return null;
                var YT = this.state,
                  GT = YT.xAxisMap,
                  oT = YT.yAxisMap,
                  VT = this.getTooltipEventType(),
                  hT = cN(this.state, this.props.data, this.props.layout, xT);
                if ("axis" !== VT && GT && oT) {
                  var mT = (0, gT.j)(GT).scale,
                    WT = (0, gT.j)(oT).scale,
                    BT = mT && mT.invert ? mT.invert(yT.chartX) : null,
                    FT = WT && WT.invert ? WT.invert(yT.chartY) : null;
                  return kN(kN({}, yT), {}, {
                    xValue: BT,
                    yValue: FT
                  }, hT)
                }
                return hT ? kN(kN({}, yT), hT) : null
              }
            }, {
              key: "inRange",
              value: function(TT, wT) {
                var NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
                  dT = this.props.layout,
                  yT = TT / NT,
                  rT = wT / NT;
                if ("horizontal" === dT || "vertical" === dT) {
                  var xT = this.state.offset;
                  return yT >= xT.left && yT <= xT.left + xT.width && rT >= xT.top && rT <= xT.top + xT.height ? {
                    x: yT,
                    y: rT
                  } : null
                }
                var YT = this.state,
                  GT = YT.angleAxisMap,
                  oT = YT.radiusAxisMap;
                if (GT && oT) {
                  var VT = (0, gT.j)(GT);
                  return (0, ew.g)({
                    x: yT,
                    y: rT
                  }, VT)
                }
                return null
              }
            }, {
              key: "parseEventsOfWrapper",
              value: function() {
                var TT = this.props.children,
                  wT = this.getTooltipEventType(),
                  NT = (0, XT.j)(TT, MT.e),
                  dT = {};
                return NT && "axis" === wT && (dT = "click" === NT.props.trigger ? {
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
                }), kN(kN({}, (0, jw.q)(this.props, this.handleOuterEvent)), dT)
              }
            }, {
              key: "addListener",
              value: function() {
                iw.on(Kw, this.handleReceiveSyncEvent)
              }
            }, {
              key: "removeListener",
              value: function() {
                iw.removeListener(Kw, this.handleReceiveSyncEvent)
              }
            }, {
              key: "filterFormatItem",
              value: function(TT, wT, NT) {
                for (var dT = this.state.formattedGraphicalItems, yT = 0, rT = dT.length; yT < rT; yT++) {
                  var xT = dT[yT];
                  if (xT.item === TT || xT.props.key === TT.key || wT === (0, XT.k)(xT.item.type) && NT === xT.childIndex) return xT
                }
                return null
              }
            }, {
              key: "renderClipPath",
              value: function() {
                var TT = this.clipPathId,
                  wT = this.state.offset,
                  NT = wT.left,
                  yT = wT.top,
                  rT = wT.height,
                  xT = wT.width;
                return dT.createElement("defs", null, dT.createElement("clipPath", {
                  id: TT
                }, dT.createElement("rect", {
                  x: NT,
                  y: yT,
                  height: rT,
                  width: xT
                })))
              }
            }, {
              key: "getXScales",
              value: function() {
                var TT = this.state.xAxisMap;
                return TT ? Object.entries(TT).reduce((function(TT, wT) {
                  var NT = mN(wT, 2),
                    dT = NT[0],
                    yT = NT[1];
                  return kN(kN({}, TT), {}, XN({}, dT, yT.scale))
                }), {}) : null
              }
            }, {
              key: "getYScales",
              value: function() {
                var TT = this.state.yAxisMap;
                return TT ? Object.entries(TT).reduce((function(TT, wT) {
                  var NT = mN(wT, 2),
                    dT = NT[0],
                    yT = NT[1];
                  return kN(kN({}, TT), {}, XN({}, dT, yT.scale))
                }), {}) : null
              }
            }, {
              key: "getXScaleByAxisId",
              value: function(TT) {
                var wT;
                return null === (wT = this.state.xAxisMap) || void 0 === wT || null === (wT = wT[TT]) || void 0 === wT ? void 0 : wT.scale
              }
            }, {
              key: "getYScaleByAxisId",
              value: function(TT) {
                var wT;
                return null === (wT = this.state.yAxisMap) || void 0 === wT || null === (wT = wT[TT]) || void 0 === wT ? void 0 : wT.scale
              }
            }, {
              key: "getItemByXY",
              value: function(TT) {
                var wT = this.state,
                  NT = wT.formattedGraphicalItems,
                  dT = wT.activeItem;
                if (NT && NT.length)
                  for (var yT = 0, rT = NT.length; yT < rT; yT++) {
                    var xT = NT[yT],
                      YT = xT.props,
                      GT = xT.item,
                      oT = void 0 !== GT.type.defaultProps ? kN(kN({}, GT.type.defaultProps), GT.props) : GT.props,
                      VT = (0, XT.k)(GT.type);
                    if ("Bar" === VT) {
                      var hT = (YT.data || []).find((function(wT) {
                        return (0, kT.d)(TT, wT)
                      }));
                      if (hT) return {
                        graphicalItem: xT,
                        payload: hT
                      }
                    } else if ("RadialBar" === VT) {
                      var mT = (YT.data || []).find((function(wT) {
                        return (0, ew.g)(TT, wT)
                      }));
                      if (mT) return {
                        graphicalItem: xT,
                        payload: mT
                      }
                    } else if ((0, pw.i)(xT, dT) || (0, pw.j)(xT, dT) || (0, pw.k)(xT, dT)) {
                      var WT = (0, pw.e)({
                          graphicalItem: xT,
                          activeTooltipItem: dT,
                          itemData: oT.data
                        }),
                        BT = void 0 === oT.activeIndex ? WT : oT.activeIndex;
                      return {
                        graphicalItem: kN(kN({}, xT), {}, {
                          childIndex: BT
                        }),
                        payload: (0, pw.k)(xT, dT) ? oT.data[WT] : xT.props.data[WT]
                      }
                    }
                  }
                return null
              }
            }, {
              key: "render",
              value: function() {
                var TT = this;
                if (!(0, XT.A)(this)) return null;
                var wT, NT, yT = this.props,
                  rT = yT.children,
                  xT = yT.className,
                  YT = yT.width,
                  GT = yT.height,
                  oT = yT.style,
                  VT = yT.compact,
                  hT = yT.title,
                  mT = yT.desc,
                  WT = WN(yT, oN),
                  BT = (0, XT.e)(WT, !1);
                if (VT) return dT.createElement(YN.e, {
                  state: this.state,
                  width: this.props.width,
                  height: this.props.height,
                  clipPathId: this.clipPathId
                }, dT.createElement(AT.e, hN({}, BT, {
                  width: YT,
                  height: GT,
                  title: hT,
                  desc: mT
                }), this.renderClipPath(), (0, XT.z)(rT, this.renderMap)));
                this.props.accessibilityLayer && (BT.tabIndex = null !== (wT = this.props.tabIndex) && void 0 !== wT ? wT : 0, BT.role = null !== (NT = this.props.role) && void 0 !== NT ? NT : "application", BT.onKeyDown = function(wT) {
                  TT.accessibilityManager.keyboardEvent(wT)
                }, BT.onFocus = function() {
                  TT.accessibilityManager.focus()
                });
                var FT = this.parseEventsOfWrapper();
                return dT.createElement(YN.e, {
                  state: this.state,
                  width: this.props.width,
                  height: this.props.height,
                  clipPathId: this.clipPathId
                }, dT.createElement("div", hN({
                  className: (0, RT.c)("recharts-wrapper", xT),
                  style: kN({
                    position: "relative",
                    cursor: "default",
                    width: YT,
                    height: GT
                  }, oT)
                }, FT, {
                  ref: function(wT) {
                    TT.container = wT
                  }
                }), dT.createElement(AT.e, hN({}, BT, {
                  width: YT,
                  height: GT,
                  title: hT,
                  desc: mT,
                  style: bN
                }), this.renderClipPath(), (0, XT.z)(rT, this.renderMap)), this.renderLegend(), this.renderTooltip()))
              }
            }], GT && BN(yT.prototype, GT), VT && BN(yT, VT), Object.defineProperty(yT, "prototype", {
              writable: !1
            }), yT;
            var yT, GT, VT
          }(dT.Component);
        XN(LT, "displayName", wT), XN(LT, "defaultProps", kN({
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
        }, UT)), XN(LT, "getDerivedStateFromProps", (function(TT, wT) {
          var NT = TT.dataKey,
            dT = TT.data,
            yT = TT.children,
            xT = TT.width,
            YT = TT.height,
            GT = TT.layout,
            oT = TT.stackOffset,
            VT = TT.margin,
            hT = wT.dataStartIndex,
            mT = wT.dataEndIndex;
          if (void 0 === wT.updateId) {
            var WT = PN(TT);
            return kN(kN(kN({}, WT), {}, {
              updateId: 0
            }, eT(kN(kN({
              props: TT
            }, WT), {}, {
              updateId: 0
            }), wT)), {}, {
              prevDataKey: NT,
              prevData: dT,
              prevWidth: xT,
              prevHeight: YT,
              prevLayout: GT,
              prevStackOffset: oT,
              prevMargin: VT,
              prevChildren: yT
            })
          }
          if (NT !== wT.prevDataKey || dT !== wT.prevData || xT !== wT.prevWidth || YT !== wT.prevHeight || GT !== wT.prevLayout || oT !== wT.prevStackOffset || !(0, Lw.e)(VT, wT.prevMargin)) {
            var BT = PN(TT),
              FT = {
                chartX: wT.chartX,
                chartY: wT.chartY,
                isTooltipActive: wT.isTooltipActive
              },
              RT = kN(kN({}, cN(wT, dT, GT)), {}, {
                updateId: wT.updateId + 1
              }),
              ST = kN(kN(kN({}, BT), FT), RT);
            return kN(kN(kN({}, ST), eT(kN({
              props: TT
            }, ST), wT)), {}, {
              prevDataKey: NT,
              prevData: dT,
              prevWidth: xT,
              prevHeight: YT,
              prevLayout: GT,
              prevStackOffset: oT,
              prevMargin: VT,
              prevChildren: yT
            })
          }
          if (!(0, XT.s)(yT, wT.prevChildren)) {
            var AT, DT, MT, uT, fT = (0, XT.j)(yT, CT),
              kT = fT && null !== (AT = null === (DT = fT.props) || void 0 === DT ? void 0 : DT.startIndex) && void 0 !== AT ? AT : hT,
              UT = fT && null !== (MT = null === (uT = fT.props) || void 0 === uT ? void 0 : uT.endIndex) && void 0 !== MT ? MT : mT,
              lT = kT !== hT || UT !== mT,
              bT = !rT()(dT) && !lT ? wT.updateId : wT.updateId + 1;
            return kN(kN({
              updateId: bT
            }, eT(kN(kN({
              props: TT
            }, wT), {}, {
              updateId: bT,
              dataStartIndex: kT,
              dataEndIndex: UT
            }), wT)), {}, {
              prevChildren: yT,
              dataStartIndex: kT,
              dataEndIndex: UT
            })
          }
          return null
        })), XN(LT, "renderActiveDot", (function(TT, wT, NT) {
          var yT;
          return yT = (0, dT.isValidElement)(TT) ? (0, dT.cloneElement)(TT, wT) : YT()(TT) ? TT(wT) : dT.createElement(fT.d, wT), dT.createElement(DT.c, {
            className: "recharts-active-dot",
            key: NT
          }, yT)
        }));
        var ET = (0, dT.forwardRef)((function(TT, wT) {
          return dT.createElement(LT, hN({}, TT, {
            ref: wT
          }))
        }));
        return ET.displayName = LT.displayName, ET
      }
  },
  8648: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => dT
    });
    var dT = function(TT) {
      return null
    };
    dT.displayName = "Cell"
  },
  8600: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => eT
    });
    var dT = NT(78),
      yT = NT(7834),
      rT = NT.n(yT),
      xT = NT(7698),
      YT = NT.n(xT),
      GT = NT(7522),
      oT = NT.n(GT),
      VT = NT(7505),
      hT = NT(8521),
      mT = NT(7848),
      WT = NT(7602),
      BT = NT(8604);

    function FT(TT) {
      return FT = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(TT) {
        return typeof TT
      } : function(TT) {
        return TT && "function" == typeof Symbol && TT.constructor === Symbol && TT !== Symbol.prototype ? "symbol" : typeof TT
      }, FT(TT)
    }
    var RT = ["offset"];

    function ST(TT) {
      return function(TT) {
        if (Array.isArray(TT)) return AT(TT)
      }(TT) || function(TT) {
        if ("undefined" !== typeof Symbol && null != TT[Symbol.iterator] || null != TT["@@iterator"]) return Array.from(TT)
      }(TT) || function(TT, wT) {
        if (!TT) return;
        if ("string" === typeof TT) return AT(TT, wT);
        var NT = Object.prototype.toString.call(TT).slice(8, -1);
        "Object" === NT && TT.constructor && (NT = TT.constructor.name);
        if ("Map" === NT || "Set" === NT) return Array.from(TT);
        if ("Arguments" === NT || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(NT)) return AT(TT, wT)
      }(TT) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function AT(TT, wT) {
      (null == wT || wT > TT.length) && (wT = TT.length);
      for (var NT = 0, dT = new Array(wT); NT < wT; NT++) dT[NT] = TT[NT];
      return dT
    }

    function DT(TT, wT) {
      if (null == TT) return {};
      var NT, dT, yT = function(TT, wT) {
        if (null == TT) return {};
        var NT = {};
        for (var dT in TT)
          if (Object.prototype.hasOwnProperty.call(TT, dT)) {
            if (wT.indexOf(dT) >= 0) continue;
            NT[dT] = TT[dT]
          } return NT
      }(TT, wT);
      if (Object.getOwnPropertySymbols) {
        var rT = Object.getOwnPropertySymbols(TT);
        for (dT = 0; dT < rT.length; dT++) NT = rT[dT], wT.indexOf(NT) >= 0 || Object.prototype.propertyIsEnumerable.call(TT, NT) && (yT[NT] = TT[NT])
      }
      return yT
    }

    function MT(TT, wT) {
      var NT = Object.keys(TT);
      if (Object.getOwnPropertySymbols) {
        var dT = Object.getOwnPropertySymbols(TT);
        wT && (dT = dT.filter((function(wT) {
          return Object.getOwnPropertyDescriptor(TT, wT).enumerable
        }))), NT.push.apply(NT, dT)
      }
      return NT
    }

    function uT(TT) {
      for (var wT = 1; wT < arguments.length; wT++) {
        var NT = null != arguments[wT] ? arguments[wT] : {};
        wT % 2 ? MT(Object(NT), !0).forEach((function(wT) {
          fT(TT, wT, NT[wT])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(TT, Object.getOwnPropertyDescriptors(NT)) : MT(Object(NT)).forEach((function(wT) {
          Object.defineProperty(TT, wT, Object.getOwnPropertyDescriptor(NT, wT))
        }))
      }
      return TT
    }

    function fT(TT, wT, NT) {
      return (wT = function(TT) {
        var wT = function(TT, wT) {
          if ("object" != FT(TT) || !TT) return TT;
          var NT = TT[Symbol.toPrimitive];
          if (void 0 !== NT) {
            var dT = NT.call(TT, wT || "default");
            if ("object" != FT(dT)) return dT;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === wT ? String : Number)(TT)
        }(TT, "string");
        return "symbol" == FT(wT) ? wT : wT + ""
      }(wT)) in TT ? Object.defineProperty(TT, wT, {
        value: NT,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : TT[wT] = NT, TT
    }

    function kT() {
      return kT = Object.assign ? Object.assign.bind() : function(TT) {
        for (var wT = 1; wT < arguments.length; wT++) {
          var NT = arguments[wT];
          for (var dT in NT) Object.prototype.hasOwnProperty.call(NT, dT) && (TT[dT] = NT[dT])
        }
        return TT
      }, kT.apply(this, arguments)
    }
    var XT = function(TT) {
        var wT = TT.value,
          NT = TT.formatter,
          dT = rT()(TT.children) ? wT : TT.children;
        return YT()(NT) ? NT(dT) : dT
      },
      UT = function(TT, wT, NT) {
        var yT, xT, YT = TT.position,
          GT = TT.viewBox,
          oT = TT.offset,
          hT = TT.className,
          mT = GT,
          FT = mT.cx,
          RT = mT.cy,
          ST = mT.innerRadius,
          AT = mT.outerRadius,
          DT = mT.startAngle,
          MT = mT.endAngle,
          uT = mT.clockWise,
          fT = (ST + AT) / 2,
          XT = function(TT, wT) {
            return (0, WT.F)(wT - TT) * Math.min(Math.abs(wT - TT), 360)
          }(DT, MT),
          UT = XT >= 0 ? 1 : -1;
        "insideStart" === YT ? (yT = DT + UT * oT, xT = uT) : "insideEnd" === YT ? (yT = MT - UT * oT, xT = !uT) : "end" === YT && (yT = MT + UT * oT, xT = uT), xT = XT <= 0 ? xT : !xT;
        var lT = (0, BT.h)(FT, RT, fT, yT),
          bT = (0, BT.h)(FT, RT, fT, yT + 359 * (xT ? 1 : -1)),
          gT = "M".concat(lT.x, ",").concat(lT.y, "\n    A").concat(fT, ",").concat(fT, ",0,1,").concat(xT ? 0 : 1, ",\n    ").concat(bT.x, ",").concat(bT.y),
          eT = rT()(TT.id) ? (0, WT.I)("recharts-radial-line-") : TT.id;
        return dT.createElement("text", kT({}, NT, {
          dominantBaseline: "central",
          className: (0, VT.c)("recharts-radial-bar-label", hT)
        }), dT.createElement("defs", null, dT.createElement("path", {
          id: eT,
          d: gT
        })), dT.createElement("textPath", {
          xlinkHref: "#".concat(eT)
        }, wT))
      },
      lT = function(TT) {
        var wT = TT.viewBox,
          NT = TT.offset,
          dT = TT.position,
          yT = wT,
          rT = yT.cx,
          xT = yT.cy,
          YT = yT.innerRadius,
          GT = yT.outerRadius,
          oT = (yT.startAngle + yT.endAngle) / 2;
        if ("outside" === dT) {
          var VT = (0, BT.h)(rT, xT, GT + NT, oT),
            hT = VT.x;
          return {
            x: hT,
            y: VT.y,
            textAnchor: hT >= rT ? "start" : "end",
            verticalAnchor: "middle"
          }
        }
        if ("center" === dT) return {
          x: rT,
          y: xT,
          textAnchor: "middle",
          verticalAnchor: "middle"
        };
        if ("centerTop" === dT) return {
          x: rT,
          y: xT,
          textAnchor: "middle",
          verticalAnchor: "start"
        };
        if ("centerBottom" === dT) return {
          x: rT,
          y: xT,
          textAnchor: "middle",
          verticalAnchor: "end"
        };
        var mT = (YT + GT) / 2,
          WT = (0, BT.h)(rT, xT, mT, oT);
        return {
          x: WT.x,
          y: WT.y,
          textAnchor: "middle",
          verticalAnchor: "middle"
        }
      },
      bT = function(TT) {
        var wT = TT.viewBox,
          NT = TT.parentViewBox,
          dT = TT.offset,
          yT = TT.position,
          rT = wT,
          xT = rT.x,
          YT = rT.y,
          GT = rT.width,
          VT = rT.height,
          hT = VT >= 0 ? 1 : -1,
          mT = hT * dT,
          BT = hT > 0 ? "end" : "start",
          FT = hT > 0 ? "start" : "end",
          RT = GT >= 0 ? 1 : -1,
          ST = RT * dT,
          AT = RT > 0 ? "end" : "start",
          DT = RT > 0 ? "start" : "end";
        if ("top" === yT) return uT(uT({}, {
          x: xT + GT / 2,
          y: YT - hT * dT,
          textAnchor: "middle",
          verticalAnchor: BT
        }), NT ? {
          height: Math.max(YT - NT.y, 0),
          width: GT
        } : {});
        if ("bottom" === yT) return uT(uT({}, {
          x: xT + GT / 2,
          y: YT + VT + mT,
          textAnchor: "middle",
          verticalAnchor: FT
        }), NT ? {
          height: Math.max(NT.y + NT.height - (YT + VT), 0),
          width: GT
        } : {});
        if ("left" === yT) {
          var MT = {
            x: xT - ST,
            y: YT + VT / 2,
            textAnchor: AT,
            verticalAnchor: "middle"
          };
          return uT(uT({}, MT), NT ? {
            width: Math.max(MT.x - NT.x, 0),
            height: VT
          } : {})
        }
        if ("right" === yT) {
          var fT = {
            x: xT + GT + ST,
            y: YT + VT / 2,
            textAnchor: DT,
            verticalAnchor: "middle"
          };
          return uT(uT({}, fT), NT ? {
            width: Math.max(NT.x + NT.width - fT.x, 0),
            height: VT
          } : {})
        }
        var kT = NT ? {
          width: GT,
          height: VT
        } : {};
        return "insideLeft" === yT ? uT({
          x: xT + ST,
          y: YT + VT / 2,
          textAnchor: DT,
          verticalAnchor: "middle"
        }, kT) : "insideRight" === yT ? uT({
          x: xT + GT - ST,
          y: YT + VT / 2,
          textAnchor: AT,
          verticalAnchor: "middle"
        }, kT) : "insideTop" === yT ? uT({
          x: xT + GT / 2,
          y: YT + mT,
          textAnchor: "middle",
          verticalAnchor: FT
        }, kT) : "insideBottom" === yT ? uT({
          x: xT + GT / 2,
          y: YT + VT - mT,
          textAnchor: "middle",
          verticalAnchor: BT
        }, kT) : "insideTopLeft" === yT ? uT({
          x: xT + ST,
          y: YT + mT,
          textAnchor: DT,
          verticalAnchor: FT
        }, kT) : "insideTopRight" === yT ? uT({
          x: xT + GT - ST,
          y: YT + mT,
          textAnchor: AT,
          verticalAnchor: FT
        }, kT) : "insideBottomLeft" === yT ? uT({
          x: xT + ST,
          y: YT + VT - mT,
          textAnchor: DT,
          verticalAnchor: BT
        }, kT) : "insideBottomRight" === yT ? uT({
          x: xT + GT - ST,
          y: YT + VT - mT,
          textAnchor: AT,
          verticalAnchor: BT
        }, kT) : oT()(yT) && ((0, WT.x)(yT.x) || (0, WT.B)(yT.x)) && ((0, WT.x)(yT.y) || (0, WT.B)(yT.y)) ? uT({
          x: xT + (0, WT.o)(yT.x, GT),
          y: YT + (0, WT.o)(yT.y, VT),
          textAnchor: "end",
          verticalAnchor: "end"
        }, kT) : uT({
          x: xT + GT / 2,
          y: YT + VT / 2,
          textAnchor: "middle",
          verticalAnchor: "middle"
        }, kT)
      },
      gT = function(TT) {
        return "cx" in TT && (0, WT.x)(TT.cx)
      };

    function eT(TT) {
      var wT, NT = TT.offset,
        yT = uT({
          offset: void 0 === NT ? 5 : NT
        }, DT(TT, RT)),
        xT = yT.viewBox,
        GT = yT.position,
        oT = yT.value,
        WT = yT.children,
        BT = yT.content,
        FT = yT.className,
        ST = void 0 === FT ? "" : FT,
        AT = yT.textBreakAll;
      if (!xT || rT()(oT) && rT()(WT) && !(0, dT.isValidElement)(BT) && !YT()(BT)) return null;
      if ((0, dT.isValidElement)(BT)) return (0, dT.cloneElement)(BT, yT);
      if (YT()(BT)) {
        if (wT = (0, dT.createElement)(BT, yT), (0, dT.isValidElement)(wT)) return wT
      } else wT = XT(yT);
      var MT = gT(xT),
        fT = (0, mT.e)(yT, !0);
      if (MT && ("insideStart" === GT || "insideEnd" === GT || "end" === GT)) return UT(yT, wT, fT);
      var eT = MT ? lT(yT) : bT(yT);
      return dT.createElement(hT.c, kT({
        className: (0, VT.c)("recharts-label", ST)
      }, fT, eT, {
        breakAll: AT
      }), wT)
    }
    eT.displayName = "Label";
    var LT = function(TT) {
      var wT = TT.cx,
        NT = TT.cy,
        dT = TT.angle,
        yT = TT.startAngle,
        rT = TT.endAngle,
        xT = TT.r,
        YT = TT.radius,
        GT = TT.innerRadius,
        oT = TT.outerRadius,
        VT = TT.x,
        hT = TT.y,
        mT = TT.top,
        BT = TT.left,
        FT = TT.width,
        RT = TT.height,
        ST = TT.clockWise,
        AT = TT.labelViewBox;
      if (AT) return AT;
      if ((0, WT.x)(FT) && (0, WT.x)(RT)) {
        if ((0, WT.x)(VT) && (0, WT.x)(hT)) return {
          x: VT,
          y: hT,
          width: FT,
          height: RT
        };
        if ((0, WT.x)(mT) && (0, WT.x)(BT)) return {
          x: mT,
          y: BT,
          width: FT,
          height: RT
        }
      }
      return (0, WT.x)(VT) && (0, WT.x)(hT) ? {
        x: VT,
        y: hT,
        width: 0,
        height: 0
      } : (0, WT.x)(wT) && (0, WT.x)(NT) ? {
        cx: wT,
        cy: NT,
        startAngle: yT || dT || 0,
        endAngle: rT || dT || 0,
        innerRadius: GT || 0,
        outerRadius: oT || YT || xT || 0,
        clockWise: ST
      } : TT.viewBox ? TT.viewBox : {}
    };
    eT.parseViewBox = LT, eT.renderCallByParent = function(TT, wT) {
      var NT = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!TT || !TT.children && NT && !TT.label) return null;
      var yT = TT.children,
        rT = LT(TT),
        xT = (0, mT.g)(yT, eT).map((function(TT, NT) {
          return (0, dT.cloneElement)(TT, {
            viewBox: wT || rT,
            key: "label-".concat(NT)
          })
        }));
      if (!NT) return xT;
      var GT = function(TT, wT) {
        return TT ? !0 === TT ? dT.createElement(eT, {
          key: "label-implicit",
          viewBox: wT
        }) : (0, WT.w)(TT) ? dT.createElement(eT, {
          key: "label-implicit",
          viewBox: wT,
          value: TT
        }) : (0, dT.isValidElement)(TT) ? TT.type === eT ? (0, dT.cloneElement)(TT, {
          key: "label-implicit",
          viewBox: wT
        }) : dT.createElement(eT, {
          key: "label-implicit",
          content: TT,
          viewBox: wT
        }) : YT()(TT) ? dT.createElement(eT, {
          key: "label-implicit",
          content: TT,
          viewBox: wT
        }) : oT()(TT) ? dT.createElement(eT, kT({
          viewBox: wT
        }, TT, {
          key: "label-implicit"
        })) : null : null
      }(TT.label, wT || rT);
      return [GT].concat(ST(xT))
    }
  },
  8650: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => bT
    });
    var dT = NT(78),
      yT = NT(7834),
      rT = NT.n(yT),
      xT = NT(7522),
      YT = NT.n(xT),
      GT = NT(7698),
      oT = NT.n(GT),
      VT = NT(8654),
      hT = NT.n(VT),
      mT = NT(8600),
      WT = NT(8358),
      BT = NT(7848),
      FT = NT(8534);

    function RT(TT) {
      return RT = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(TT) {
        return typeof TT
      } : function(TT) {
        return TT && "function" == typeof Symbol && TT.constructor === Symbol && TT !== Symbol.prototype ? "symbol" : typeof TT
      }, RT(TT)
    }
    var ST = ["valueAccessor"],
      AT = ["data", "dataKey", "clockWise", "id", "textBreakAll"];

    function DT(TT) {
      return function(TT) {
        if (Array.isArray(TT)) return MT(TT)
      }(TT) || function(TT) {
        if ("undefined" !== typeof Symbol && null != TT[Symbol.iterator] || null != TT["@@iterator"]) return Array.from(TT)
      }(TT) || function(TT, wT) {
        if (!TT) return;
        if ("string" === typeof TT) return MT(TT, wT);
        var NT = Object.prototype.toString.call(TT).slice(8, -1);
        "Object" === NT && TT.constructor && (NT = TT.constructor.name);
        if ("Map" === NT || "Set" === NT) return Array.from(TT);
        if ("Arguments" === NT || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(NT)) return MT(TT, wT)
      }(TT) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function MT(TT, wT) {
      (null == wT || wT > TT.length) && (wT = TT.length);
      for (var NT = 0, dT = new Array(wT); NT < wT; NT++) dT[NT] = TT[NT];
      return dT
    }

    function uT() {
      return uT = Object.assign ? Object.assign.bind() : function(TT) {
        for (var wT = 1; wT < arguments.length; wT++) {
          var NT = arguments[wT];
          for (var dT in NT) Object.prototype.hasOwnProperty.call(NT, dT) && (TT[dT] = NT[dT])
        }
        return TT
      }, uT.apply(this, arguments)
    }

    function fT(TT, wT) {
      var NT = Object.keys(TT);
      if (Object.getOwnPropertySymbols) {
        var dT = Object.getOwnPropertySymbols(TT);
        wT && (dT = dT.filter((function(wT) {
          return Object.getOwnPropertyDescriptor(TT, wT).enumerable
        }))), NT.push.apply(NT, dT)
      }
      return NT
    }

    function kT(TT) {
      for (var wT = 1; wT < arguments.length; wT++) {
        var NT = null != arguments[wT] ? arguments[wT] : {};
        wT % 2 ? fT(Object(NT), !0).forEach((function(wT) {
          XT(TT, wT, NT[wT])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(TT, Object.getOwnPropertyDescriptors(NT)) : fT(Object(NT)).forEach((function(wT) {
          Object.defineProperty(TT, wT, Object.getOwnPropertyDescriptor(NT, wT))
        }))
      }
      return TT
    }

    function XT(TT, wT, NT) {
      return (wT = function(TT) {
        var wT = function(TT, wT) {
          if ("object" != RT(TT) || !TT) return TT;
          var NT = TT[Symbol.toPrimitive];
          if (void 0 !== NT) {
            var dT = NT.call(TT, wT || "default");
            if ("object" != RT(dT)) return dT;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === wT ? String : Number)(TT)
        }(TT, "string");
        return "symbol" == RT(wT) ? wT : wT + ""
      }(wT)) in TT ? Object.defineProperty(TT, wT, {
        value: NT,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : TT[wT] = NT, TT
    }

    function UT(TT, wT) {
      if (null == TT) return {};
      var NT, dT, yT = function(TT, wT) {
        if (null == TT) return {};
        var NT = {};
        for (var dT in TT)
          if (Object.prototype.hasOwnProperty.call(TT, dT)) {
            if (wT.indexOf(dT) >= 0) continue;
            NT[dT] = TT[dT]
          } return NT
      }(TT, wT);
      if (Object.getOwnPropertySymbols) {
        var rT = Object.getOwnPropertySymbols(TT);
        for (dT = 0; dT < rT.length; dT++) NT = rT[dT], wT.indexOf(NT) >= 0 || Object.prototype.propertyIsEnumerable.call(TT, NT) && (yT[NT] = TT[NT])
      }
      return yT
    }
    var lT = function(TT) {
      return Array.isArray(TT.value) ? hT()(TT.value) : TT.value
    };

    function bT(TT) {
      var wT = TT.valueAccessor,
        NT = void 0 === wT ? lT : wT,
        yT = UT(TT, ST),
        xT = yT.data,
        YT = yT.dataKey,
        GT = yT.clockWise,
        oT = yT.id,
        VT = yT.textBreakAll,
        hT = UT(yT, AT);
      return xT && xT.length ? dT.createElement(WT.c, {
        className: "recharts-label-list"
      }, xT.map((function(TT, wT) {
        var yT = rT()(YT) ? NT(TT, wT) : (0, FT._)(TT && TT.payload, YT),
          xT = rT()(oT) ? {} : {
            id: "".concat(oT, "-").concat(wT)
          };
        return dT.createElement(mT.d, uT({}, (0, BT.e)(TT, !0), hT, xT, {
          parentViewBox: TT.parentViewBox,
          value: yT,
          textBreakAll: VT,
          viewBox: mT.d.parseViewBox(rT()(GT) ? TT : kT(kT({}, TT), {}, {
            clockWise: GT
          })),
          key: "label-".concat(wT),
          index: wT
        }))
      }))) : null
    }
    bT.displayName = "LabelList", bT.renderCallByParent = function(TT, wT) {
      var NT = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!TT || !TT.children && NT && !TT.label) return null;
      var yT = TT.children,
        rT = (0, BT.g)(yT, bT).map((function(TT, NT) {
          return (0, dT.cloneElement)(TT, {
            data: wT,
            key: "labelList-".concat(NT)
          })
        }));
      return NT ? [function(TT, wT) {
        return TT ? !0 === TT ? dT.createElement(bT, {
          key: "labelList-implicit",
          data: wT
        }) : dT.isValidElement(TT) || oT()(TT) ? dT.createElement(bT, {
          key: "labelList-implicit",
          data: wT,
          content: TT
        }) : YT()(TT) ? dT.createElement(bT, uT({
          data: wT
        }, TT, {
          key: "labelList-implicit"
        })) : null : null
      }(TT.label, wT)].concat(DT(rT)) : rT
    }
  },
  8443: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => zT
    });
    var dT = NT(78),
      yT = NT(7698),
      rT = NT.n(yT),
      xT = NT(7505),
      YT = NT(7843),
      GT = NT(8349),
      oT = NT(8448),
      VT = NT(7871);

    function hT(TT) {
      return hT = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(TT) {
        return typeof TT
      } : function(TT) {
        return TT && "function" == typeof Symbol && TT.constructor === Symbol && TT !== Symbol.prototype ? "symbol" : typeof TT
      }, hT(TT)
    }

    function mT() {
      return mT = Object.assign ? Object.assign.bind() : function(TT) {
        for (var wT = 1; wT < arguments.length; wT++) {
          var NT = arguments[wT];
          for (var dT in NT) Object.prototype.hasOwnProperty.call(NT, dT) && (TT[dT] = NT[dT])
        }
        return TT
      }, mT.apply(this, arguments)
    }

    function WT(TT, wT) {
      var NT = Object.keys(TT);
      if (Object.getOwnPropertySymbols) {
        var dT = Object.getOwnPropertySymbols(TT);
        wT && (dT = dT.filter((function(wT) {
          return Object.getOwnPropertyDescriptor(TT, wT).enumerable
        }))), NT.push.apply(NT, dT)
      }
      return NT
    }

    function BT(TT, wT) {
      for (var NT = 0; NT < wT.length; NT++) {
        var dT = wT[NT];
        dT.enumerable = dT.enumerable || !1, dT.configurable = !0, "value" in dT && (dT.writable = !0), Object.defineProperty(TT, MT(dT.key), dT)
      }
    }

    function FT(TT, wT, NT) {
      return wT = ST(wT),
        function(TT, wT) {
          if (wT && ("object" === hT(wT) || "function" === typeof wT)) return wT;
          if (void 0 !== wT) throw new TypeError("Derived constructors may only return object or undefined");
          return function(TT) {
            if (void 0 === TT) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return TT
          }(TT)
        }(TT, RT() ? Reflect.construct(wT, NT || [], ST(TT).constructor) : wT.apply(TT, NT))
    }

    function RT() {
      try {
        var TT = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (TT) {}
      return (RT = function() {
        return !!TT
      })()
    }

    function ST(TT) {
      return ST = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(TT) {
        return TT.__proto__ || Object.getPrototypeOf(TT)
      }, ST(TT)
    }

    function AT(TT, wT) {
      return AT = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(TT, wT) {
        return TT.__proto__ = wT, TT
      }, AT(TT, wT)
    }

    function DT(TT, wT, NT) {
      return (wT = MT(wT)) in TT ? Object.defineProperty(TT, wT, {
        value: NT,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : TT[wT] = NT, TT
    }

    function MT(TT) {
      var wT = function(TT, wT) {
        if ("object" != hT(TT) || !TT) return TT;
        var NT = TT[Symbol.toPrimitive];
        if (void 0 !== NT) {
          var dT = NT.call(TT, wT || "default");
          if ("object" != hT(dT)) return dT;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === wT ? String : Number)(TT)
      }(TT, "string");
      return "symbol" == hT(wT) ? wT : wT + ""
    }
    var uT = 32,
      fT = function(TT) {
        function wT() {
          return function(TT, wT) {
            if (!(TT instanceof wT)) throw new TypeError("Cannot call a class as a function")
          }(this, wT), FT(this, wT, arguments)
        }
        return function(TT, wT) {
          if ("function" !== typeof wT && null !== wT) throw new TypeError("Super expression must either be null or a function");
          TT.prototype = Object.create(wT && wT.prototype, {
            constructor: {
              value: TT,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(TT, "prototype", {
            writable: !1
          }), wT && AT(TT, wT)
        }(wT, TT), NT = wT, yT = [{
          key: "renderIcon",
          value: function(TT) {
            var wT = this.props.inactiveColor,
              NT = 16,
              yT = uT / 6,
              rT = uT / 3,
              xT = TT.inactive ? wT : TT.color;
            if ("plainline" === TT.type) return dT.createElement("line", {
              strokeWidth: 4,
              fill: "none",
              stroke: xT,
              strokeDasharray: TT.payload.strokeDasharray,
              x1: 0,
              y1: NT,
              x2: uT,
              y2: NT,
              className: "recharts-legend-icon"
            });
            if ("line" === TT.type) return dT.createElement("path", {
              strokeWidth: 4,
              fill: "none",
              stroke: xT,
              d: "M0,".concat(NT, "h").concat(rT, "\n            A").concat(yT, ",").concat(yT, ",0,1,1,").concat(2 * rT, ",").concat(NT, "\n            H").concat(uT, "M").concat(2 * rT, ",").concat(NT, "\n            A").concat(yT, ",").concat(yT, ",0,1,1,").concat(rT, ",").concat(NT),
              className: "recharts-legend-icon"
            });
            if ("rect" === TT.type) return dT.createElement("path", {
              stroke: "none",
              fill: xT,
              d: "M0,".concat(4, "h").concat(uT, "v").concat(24, "h").concat(-32, "z"),
              className: "recharts-legend-icon"
            });
            if (dT.isValidElement(TT.legendIcon)) {
              var YT = function(TT) {
                for (var wT = 1; wT < arguments.length; wT++) {
                  var NT = null != arguments[wT] ? arguments[wT] : {};
                  wT % 2 ? WT(Object(NT), !0).forEach((function(wT) {
                    DT(TT, wT, NT[wT])
                  })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(TT, Object.getOwnPropertyDescriptors(NT)) : WT(Object(NT)).forEach((function(wT) {
                    Object.defineProperty(TT, wT, Object.getOwnPropertyDescriptor(NT, wT))
                  }))
                }
                return TT
              }({}, TT);
              return delete YT.legendIcon, dT.cloneElement(TT.legendIcon, YT)
            }
            return dT.createElement(oT.c, {
              fill: xT,
              cx: NT,
              cy: NT,
              size: uT,
              sizeType: "diameter",
              type: TT.type
            })
          }
        }, {
          key: "renderItems",
          value: function() {
            var TT = this,
              wT = this.props,
              NT = wT.payload,
              yT = wT.iconSize,
              oT = wT.layout,
              hT = wT.formatter,
              WT = wT.inactiveColor,
              BT = {
                x: 0,
                y: 0,
                width: uT,
                height: uT
              },
              FT = {
                display: "horizontal" === oT ? "inline-block" : "block",
                marginRight: 10
              },
              RT = {
                display: "inline-block",
                verticalAlign: "middle",
                marginRight: 4
              };
            return NT.map((function(wT, NT) {
              var oT = wT.formatter || hT,
                ST = (0, xT.c)(DT(DT({
                  "recharts-legend-item": !0
                }, "legend-item-".concat(NT), !0), "inactive", wT.inactive));
              if ("none" === wT.type) return null;
              var AT = rT()(wT.value) ? null : wT.value;
              (0, YT.d)(!rT()(wT.value), 'The name property is also required when using a function for the dataKey of a chart\'s cartesian components. Ex: <Bar name="Name of my Data"/>');
              var MT = wT.inactive ? WT : wT.color;
              return dT.createElement("li", mT({
                className: ST,
                style: FT,
                key: "legend-item-".concat(NT)
              }, (0, VT.r)(TT.props, wT, NT)), dT.createElement(GT.e, {
                width: yT,
                height: yT,
                viewBox: BT,
                style: RT
              }, TT.renderIcon(wT)), dT.createElement("span", {
                className: "recharts-legend-item-text",
                style: {
                  color: MT
                }
              }, oT ? oT(AT, wT, NT) : AT))
            }))
          }
        }, {
          key: "render",
          value: function() {
            var TT = this.props,
              wT = TT.payload,
              NT = TT.layout,
              yT = TT.align;
            if (!wT || !wT.length) return null;
            var rT = {
              padding: 0,
              margin: 0,
              textAlign: "horizontal" === NT ? yT : "left"
            };
            return dT.createElement("ul", {
              className: "recharts-default-legend",
              style: rT
            }, this.renderItems())
          }
        }], yT && BT(NT.prototype, yT), hT && BT(NT, hT), Object.defineProperty(NT, "prototype", {
          writable: !1
        }), NT;
        var NT, yT, hT
      }(dT.PureComponent);
    DT(fT, "displayName", "Legend"), DT(fT, "defaultProps", {
      iconSize: 14,
      layout: "horizontal",
      align: "center",
      verticalAlign: "middle",
      inactiveColor: "#ccc"
    });
    var kT = NT(7602),
      XT = NT(8373);

    function UT(TT) {
      return UT = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(TT) {
        return typeof TT
      } : function(TT) {
        return TT && "function" == typeof Symbol && TT.constructor === Symbol && TT !== Symbol.prototype ? "symbol" : typeof TT
      }, UT(TT)
    }
    var lT = ["ref"];

    function bT(TT, wT) {
      var NT = Object.keys(TT);
      if (Object.getOwnPropertySymbols) {
        var dT = Object.getOwnPropertySymbols(TT);
        wT && (dT = dT.filter((function(wT) {
          return Object.getOwnPropertyDescriptor(TT, wT).enumerable
        }))), NT.push.apply(NT, dT)
      }
      return NT
    }

    function gT(TT) {
      for (var wT = 1; wT < arguments.length; wT++) {
        var NT = null != arguments[wT] ? arguments[wT] : {};
        wT % 2 ? bT(Object(NT), !0).forEach((function(wT) {
          KT(TT, wT, NT[wT])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(TT, Object.getOwnPropertyDescriptors(NT)) : bT(Object(NT)).forEach((function(wT) {
          Object.defineProperty(TT, wT, Object.getOwnPropertyDescriptor(NT, wT))
        }))
      }
      return TT
    }

    function eT(TT, wT) {
      for (var NT = 0; NT < wT.length; NT++) {
        var dT = wT[NT];
        dT.enumerable = dT.enumerable || !1, dT.configurable = !0, "value" in dT && (dT.writable = !0), Object.defineProperty(TT, jT(dT.key), dT)
      }
    }

    function LT(TT, wT, NT) {
      return wT = iT(wT),
        function(TT, wT) {
          if (wT && ("object" === UT(wT) || "function" === typeof wT)) return wT;
          if (void 0 !== wT) throw new TypeError("Derived constructors may only return object or undefined");
          return function(TT) {
            if (void 0 === TT) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return TT
          }(TT)
        }(TT, ET() ? Reflect.construct(wT, NT || [], iT(TT).constructor) : wT.apply(TT, NT))
    }

    function ET() {
      try {
        var TT = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (TT) {}
      return (ET = function() {
        return !!TT
      })()
    }

    function iT(TT) {
      return iT = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(TT) {
        return TT.__proto__ || Object.getPrototypeOf(TT)
      }, iT(TT)
    }

    function cT(TT, wT) {
      return cT = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(TT, wT) {
        return TT.__proto__ = wT, TT
      }, cT(TT, wT)
    }

    function KT(TT, wT, NT) {
      return (wT = jT(wT)) in TT ? Object.defineProperty(TT, wT, {
        value: NT,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : TT[wT] = NT, TT
    }

    function jT(TT) {
      var wT = function(TT, wT) {
        if ("object" != UT(TT) || !TT) return TT;
        var NT = TT[Symbol.toPrimitive];
        if (void 0 !== NT) {
          var dT = NT.call(TT, wT || "default");
          if ("object" != UT(dT)) return dT;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === wT ? String : Number)(TT)
      }(TT, "string");
      return "symbol" == UT(wT) ? wT : wT + ""
    }

    function PT(TT, wT) {
      if (null == TT) return {};
      var NT, dT, yT = function(TT, wT) {
        if (null == TT) return {};
        var NT = {};
        for (var dT in TT)
          if (Object.prototype.hasOwnProperty.call(TT, dT)) {
            if (wT.indexOf(dT) >= 0) continue;
            NT[dT] = TT[dT]
          } return NT
      }(TT, wT);
      if (Object.getOwnPropertySymbols) {
        var rT = Object.getOwnPropertySymbols(TT);
        for (dT = 0; dT < rT.length; dT++) NT = rT[dT], wT.indexOf(NT) >= 0 || Object.prototype.propertyIsEnumerable.call(TT, NT) && (yT[NT] = TT[NT])
      }
      return yT
    }

    function qT(TT) {
      return TT.value
    }
    var zT = function(TT) {
      function wT() {
        var TT;
        ! function(TT, wT) {
          if (!(TT instanceof wT)) throw new TypeError("Cannot call a class as a function")
        }(this, wT);
        for (var NT = arguments.length, dT = new Array(NT), yT = 0; yT < NT; yT++) dT[yT] = arguments[yT];
        return KT(TT = LT(this, wT, [].concat(dT)), "lastBoundingBox", {
          width: -1,
          height: -1
        }), TT
      }
      return function(TT, wT) {
        if ("function" !== typeof wT && null !== wT) throw new TypeError("Super expression must either be null or a function");
        TT.prototype = Object.create(wT && wT.prototype, {
          constructor: {
            value: TT,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(TT, "prototype", {
          writable: !1
        }), wT && cT(TT, wT)
      }(wT, TT), NT = wT, rT = [{
        key: "getWithHeight",
        value: function(TT, wT) {
          var NT = gT(gT({}, this.defaultProps), TT.props).layout;
          return "vertical" === NT && (0, kT.x)(TT.props.height) ? {
            height: TT.props.height
          } : "horizontal" === NT ? {
            width: TT.props.width || wT
          } : null
        }
      }], (yT = [{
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
            var TT = this.wrapperNode.getBoundingClientRect();
            return TT.height = this.wrapperNode.offsetHeight, TT.width = this.wrapperNode.offsetWidth, TT
          }
          return null
        }
      }, {
        key: "updateBBox",
        value: function() {
          var TT = this.props.onBBoxUpdate,
            wT = this.getBBox();
          wT ? (Math.abs(wT.width - this.lastBoundingBox.width) > 1 || Math.abs(wT.height - this.lastBoundingBox.height) > 1) && (this.lastBoundingBox.width = wT.width, this.lastBoundingBox.height = wT.height, TT && TT(wT)) : -1 === this.lastBoundingBox.width && -1 === this.lastBoundingBox.height || (this.lastBoundingBox.width = -1, this.lastBoundingBox.height = -1, TT && TT(null))
        }
      }, {
        key: "getBBoxSnapshot",
        value: function() {
          return this.lastBoundingBox.width >= 0 && this.lastBoundingBox.height >= 0 ? gT({}, this.lastBoundingBox) : {
            width: 0,
            height: 0
          }
        }
      }, {
        key: "getDefaultPosition",
        value: function(TT) {
          var wT, NT, dT = this.props,
            yT = dT.layout,
            rT = dT.align,
            xT = dT.verticalAlign,
            YT = dT.margin,
            GT = dT.chartWidth,
            oT = dT.chartHeight;
          return TT && (void 0 !== TT.left && null !== TT.left || void 0 !== TT.right && null !== TT.right) || (wT = "center" === rT && "vertical" === yT ? {
            left: ((GT || 0) - this.getBBoxSnapshot().width) / 2
          } : "right" === rT ? {
            right: YT && YT.right || 0
          } : {
            left: YT && YT.left || 0
          }), TT && (void 0 !== TT.top && null !== TT.top || void 0 !== TT.bottom && null !== TT.bottom) || (NT = "middle" === xT ? {
            top: ((oT || 0) - this.getBBoxSnapshot().height) / 2
          } : "bottom" === xT ? {
            bottom: YT && YT.bottom || 0
          } : {
            top: YT && YT.top || 0
          }), gT(gT({}, wT), NT)
        }
      }, {
        key: "render",
        value: function() {
          var TT = this,
            wT = this.props,
            NT = wT.content,
            yT = wT.width,
            rT = wT.height,
            xT = wT.wrapperStyle,
            YT = wT.payloadUniqBy,
            GT = wT.payload,
            oT = gT(gT({
              position: "absolute",
              width: yT || "auto",
              height: rT || "auto"
            }, this.getDefaultPosition(xT)), xT);
          return dT.createElement("div", {
            className: "recharts-legend-wrapper",
            style: oT,
            ref: function(wT) {
              TT.wrapperNode = wT
            }
          }, function(TT, wT) {
            if (dT.isValidElement(TT)) return dT.cloneElement(TT, wT);
            if ("function" === typeof TT) return dT.createElement(TT, wT);
            wT.ref;
            var NT = PT(wT, lT);
            return dT.createElement(fT, NT)
          }(NT, gT(gT({}, this.props), {}, {
            payload: (0, XT.d)(GT, YT, qT)
          })))
        }
      }]) && eT(NT.prototype, yT), rT && eT(NT, rT), Object.defineProperty(NT, "prototype", {
        writable: !1
      }), NT;
      var NT, yT, rT
    }(dT.PureComponent);
    KT(zT, "displayName", "Legend"), KT(zT, "defaultProps", {
      iconSize: 14,
      layout: "horizontal",
      align: "center",
      verticalAlign: "bottom"
    })
  },
  7499: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => RT
    });
    var dT = NT(7505),
      yT = NT(78),
      rT = NT(7508),
      xT = NT.n(rT),
      YT = NT(7602),
      GT = NT(7843),
      oT = NT(7848);

    function VT(TT) {
      return VT = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(TT) {
        return typeof TT
      } : function(TT) {
        return TT && "function" == typeof Symbol && TT.constructor === Symbol && TT !== Symbol.prototype ? "symbol" : typeof TT
      }, VT(TT)
    }

    function hT(TT, wT) {
      var NT = Object.keys(TT);
      if (Object.getOwnPropertySymbols) {
        var dT = Object.getOwnPropertySymbols(TT);
        wT && (dT = dT.filter((function(wT) {
          return Object.getOwnPropertyDescriptor(TT, wT).enumerable
        }))), NT.push.apply(NT, dT)
      }
      return NT
    }

    function mT(TT) {
      for (var wT = 1; wT < arguments.length; wT++) {
        var NT = null != arguments[wT] ? arguments[wT] : {};
        wT % 2 ? hT(Object(NT), !0).forEach((function(wT) {
          WT(TT, wT, NT[wT])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(TT, Object.getOwnPropertyDescriptors(NT)) : hT(Object(NT)).forEach((function(wT) {
          Object.defineProperty(TT, wT, Object.getOwnPropertyDescriptor(NT, wT))
        }))
      }
      return TT
    }

    function WT(TT, wT, NT) {
      return (wT = function(TT) {
        var wT = function(TT, wT) {
          if ("object" != VT(TT) || !TT) return TT;
          var NT = TT[Symbol.toPrimitive];
          if (void 0 !== NT) {
            var dT = NT.call(TT, wT || "default");
            if ("object" != VT(dT)) return dT;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === wT ? String : Number)(TT)
        }(TT, "string");
        return "symbol" == VT(wT) ? wT : wT + ""
      }(wT)) in TT ? Object.defineProperty(TT, wT, {
        value: NT,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : TT[wT] = NT, TT
    }

    function BT(TT, wT) {
      return function(TT) {
        if (Array.isArray(TT)) return TT
      }(TT) || function(TT, wT) {
        var NT = null == TT ? null : "undefined" != typeof Symbol && TT[Symbol.iterator] || TT["@@iterator"];
        if (null != NT) {
          var dT, yT, rT, xT, YT = [],
            GT = !0,
            oT = !1;
          try {
            if (rT = (NT = NT.call(TT)).next, 0 === wT) {
              if (Object(NT) !== NT) return;
              GT = !1
            } else
              for (; !(GT = (dT = rT.call(NT)).done) && (YT.push(dT.value), YT.length !== wT); GT = !0);
          } catch (TT) {
            oT = !0, yT = TT
          } finally {
            try {
              if (!GT && null != NT.return && (xT = NT.return(), Object(xT) !== xT)) return
            } finally {
              if (oT) throw yT
            }
          }
          return YT
        }
      }(TT, wT) || function(TT, wT) {
        if (!TT) return;
        if ("string" === typeof TT) return FT(TT, wT);
        var NT = Object.prototype.toString.call(TT).slice(8, -1);
        "Object" === NT && TT.constructor && (NT = TT.constructor.name);
        if ("Map" === NT || "Set" === NT) return Array.from(TT);
        if ("Arguments" === NT || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(NT)) return FT(TT, wT)
      }(TT, wT) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function FT(TT, wT) {
      (null == wT || wT > TT.length) && (wT = TT.length);
      for (var NT = 0, dT = new Array(wT); NT < wT; NT++) dT[NT] = TT[NT];
      return dT
    }
    var RT = (0, yT.forwardRef)((function(TT, wT) {
      var NT = TT.aspect,
        rT = TT.initialDimension,
        VT = void 0 === rT ? {
          width: -1,
          height: -1
        } : rT,
        hT = TT.width,
        WT = void 0 === hT ? "100%" : hT,
        FT = TT.height,
        RT = void 0 === FT ? "100%" : FT,
        ST = TT.minWidth,
        AT = void 0 === ST ? 0 : ST,
        DT = TT.minHeight,
        MT = TT.maxHeight,
        uT = TT.children,
        fT = TT.debounce,
        kT = void 0 === fT ? 0 : fT,
        XT = TT.id,
        UT = TT.className,
        lT = TT.lD,
        bT = TT.style,
        gT = void 0 === bT ? {} : bT,
        eT = (0, yT.useRef)(null),
        LT = (0, yT.useRef)();
      LT.current = lT, (0, yT.useImperativeHandle)(wT, (function() {
        return Object.defineProperty(eT.current, "current", {
          get: function() {
            return console.warn("The usage of ref.current.current is deprecated and will no longer be supported."), eT.current
          },
          configurable: !0
        })
      }));
      var ET = BT((0, yT.useState)({
          containerWidth: VT.width,
          containerHeight: VT.height
        }), 2),
        iT = ET[0],
        cT = ET[1],
        KT = (0, yT.useCallback)((function(TT, wT) {
          cT((function(NT) {
            var dT = Math.round(TT),
              yT = Math.round(wT);
            return NT.containerWidth === dT && NT.containerHeight === yT ? NT : {
              containerWidth: dT,
              containerHeight: yT
            }
          }))
        }), []);
      (0, yT.useEffect)((function() {
        var TT = function(TT) {
          var wT, NT = TT[0].contentRect,
            dT = NT.width,
            yT = NT.height;
          KT(dT, yT), null === (wT = LT.current) || void 0 === wT || wT.call(LT, dT, yT)
        };
        kT > 0 && (TT = xT()(TT, kT, {
          trailing: !0,
          leading: !1
        }));
        var wT = new ResizeObserver(TT),
          NT = eT.current.getBoundingClientRect(),
          dT = NT.width,
          yT = NT.height;
        return KT(dT, yT), wT.observe(eT.current),
          function() {
            wT.disconnect()
          }
      }), [KT, kT]);
      var jT = (0, yT.useMemo)((function() {
        var TT = iT.containerWidth,
          wT = iT.containerHeight;
        if (TT < 0 || wT < 0) return null;
        (0, GT.d)((0, YT.B)(WT) || (0, YT.B)(RT), "The width(%s) and height(%s) are both fixed numbers,\n       maybe you don't need to use a ResponsiveContainer.", WT, RT), (0, GT.d)(!NT || NT > 0, "The aspect(%s) must be greater than zero.", NT);
        var dT = (0, YT.B)(WT) ? TT : WT,
          rT = (0, YT.B)(RT) ? wT : RT;
        NT && NT > 0 && (dT ? rT = dT / NT : rT && (dT = rT * NT), MT && rT > MT && (rT = MT)), (0, GT.d)(dT > 0 || rT > 0, "The width(%s) and height(%s) of chart should be greater than 0,\n       please check the style of container, or the props width(%s) and height(%s),\n       or add a minWidth(%s) or minHeight(%s) or use aspect(%s) to control the\n       height and width.", dT, rT, WT, RT, AT, DT, NT);
        var xT = !Array.isArray(uT) && (0, oT.k)(uT.type).endsWith("Chart");
        return yT.Children.map(uT, (function(TT) {
          return yT.isValidElement(TT) ? (0, yT.cloneElement)(TT, mT({
            width: dT,
            height: rT
          }, xT ? {
            style: mT({
              height: "100%",
              width: "100%",
              maxHeight: rT,
              maxWidth: dT
            }, TT.props.style)
          } : {})) : TT
        }))
      }), [NT, uT, RT, MT, DT, AT, iT, WT]);
      return yT.createElement("div", {
        id: XT ? "".concat(XT) : void 0,
        className: (0, dT.c)("recharts-responsive-container", UT),
        style: mT(mT({}, gT), {}, {
          width: WT,
          height: RT,
          minWidth: AT,
          minHeight: DT,
          maxHeight: MT
        }),
        ref: eT
      }, jT)
    }))
  },
  8521: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => sT
    });
    var dT = NT(78),
      yT = NT(7834),
      rT = NT.n(yT),
      xT = NT(7505),
      YT = NT(7602),
      GT = NT(8365),
      oT = NT(7848),
      VT = NT(8530);

    function hT(TT) {
      return hT = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(TT) {
        return typeof TT
      } : function(TT) {
        return TT && "function" == typeof Symbol && TT.constructor === Symbol && TT !== Symbol.prototype ? "symbol" : typeof TT
      }, hT(TT)
    }

    function mT(TT, wT) {
      return function(TT) {
        if (Array.isArray(TT)) return TT
      }(TT) || function(TT, wT) {
        var NT = null == TT ? null : "undefined" != typeof Symbol && TT[Symbol.iterator] || TT["@@iterator"];
        if (null != NT) {
          var dT, yT, rT, xT, YT = [],
            GT = !0,
            oT = !1;
          try {
            if (rT = (NT = NT.call(TT)).next, 0 === wT) {
              if (Object(NT) !== NT) return;
              GT = !1
            } else
              for (; !(GT = (dT = rT.call(NT)).done) && (YT.push(dT.value), YT.length !== wT); GT = !0);
          } catch (TT) {
            oT = !0, yT = TT
          } finally {
            try {
              if (!GT && null != NT.return && (xT = NT.return(), Object(xT) !== xT)) return
            } finally {
              if (oT) throw yT
            }
          }
          return YT
        }
      }(TT, wT) || function(TT, wT) {
        if (!TT) return;
        if ("string" === typeof TT) return WT(TT, wT);
        var NT = Object.prototype.toString.call(TT).slice(8, -1);
        "Object" === NT && TT.constructor && (NT = TT.constructor.name);
        if ("Map" === NT || "Set" === NT) return Array.from(TT);
        if ("Arguments" === NT || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(NT)) return WT(TT, wT)
      }(TT, wT) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function WT(TT, wT) {
      (null == wT || wT > TT.length) && (wT = TT.length);
      for (var NT = 0, dT = new Array(wT); NT < wT; NT++) dT[NT] = TT[NT];
      return dT
    }

    function BT(TT, wT) {
      for (var NT = 0; NT < wT.length; NT++) {
        var dT = wT[NT];
        dT.enumerable = dT.enumerable || !1, dT.configurable = !0, "value" in dT && (dT.writable = !0), Object.defineProperty(TT, FT(dT.key), dT)
      }
    }

    function FT(TT) {
      var wT = function(TT, wT) {
        if ("object" != hT(TT) || !TT) return TT;
        var NT = TT[Symbol.toPrimitive];
        if (void 0 !== NT) {
          var dT = NT.call(TT, wT || "default");
          if ("object" != hT(dT)) return dT;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === wT ? String : Number)(TT)
      }(TT, "string");
      return "symbol" == hT(wT) ? wT : wT + ""
    }
    var RT = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([*/])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,
      ST = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([+-])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,
      AT = /^px|cm|vh|vw|em|rem|%|mm|in|pt|pc|ex|ch|vmin|vmax|Q$/,
      DT = /(-?\d+(?:\.\d+)?)([a-zA-Z%]+)?/,
      MT = {
        cm: 96 / 2.54,
        mm: 96 / 25.4,
        pt: 96 / 72,
        pc: 16,
        in: 96,
        Q: 96 / 101.6,
        px: 1
      },
      uT = Object.keys(MT),
      fT = "NaN";
    var kT = function() {
      function TT(wT, NT) {
        ! function(TT, wT) {
          if (!(TT instanceof wT)) throw new TypeError("Cannot call a class as a function")
        }(this, TT), this.num = wT, this.unit = NT, this.num = wT, this.unit = NT, Number.isNaN(wT) && (this.unit = ""), "" === NT || AT.test(NT) || (this.num = NaN, this.unit = ""), uT.includes(NT) && (this.num = function(TT, wT) {
          return TT * MT[wT]
        }(wT, NT), this.unit = "px")
      }
      return wT = TT, dT = [{
        key: "parse",
        value: function(wT) {
          var NT, dT = mT(null !== (NT = DT.exec(wT)) && void 0 !== NT ? NT : [], 3),
            yT = dT[1],
            rT = dT[2];
          return new TT(parseFloat(yT), null !== rT && void 0 !== rT ? rT : "")
        }
      }], (NT = [{
        key: "add",
        value: function(wT) {
          return this.unit !== wT.unit ? new TT(NaN, "") : new TT(this.num + wT.num, this.unit)
        }
      }, {
        key: "subtract",
        value: function(wT) {
          return this.unit !== wT.unit ? new TT(NaN, "") : new TT(this.num - wT.num, this.unit)
        }
      }, {
        key: "multiply",
        value: function(wT) {
          return "" !== this.unit && "" !== wT.unit && this.unit !== wT.unit ? new TT(NaN, "") : new TT(this.num * wT.num, this.unit || wT.unit)
        }
      }, {
        key: "divide",
        value: function(wT) {
          return "" !== this.unit && "" !== wT.unit && this.unit !== wT.unit ? new TT(NaN, "") : new TT(this.num / wT.num, this.unit || wT.unit)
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
      }]) && BT(wT.prototype, NT), dT && BT(wT, dT), Object.defineProperty(wT, "prototype", {
        writable: !1
      }), wT;
      var wT, NT, dT
    }();

    function XT(TT) {
      if (TT.includes(fT)) return fT;
      for (var wT = TT; wT.includes("*") || wT.includes("/");) {
        var NT, dT = mT(null !== (NT = RT.exec(wT)) && void 0 !== NT ? NT : [], 4),
          yT = dT[1],
          rT = dT[2],
          xT = dT[3],
          YT = kT.parse(null !== yT && void 0 !== yT ? yT : ""),
          GT = kT.parse(null !== xT && void 0 !== xT ? xT : ""),
          oT = "*" === rT ? YT.multiply(GT) : YT.divide(GT);
        if (oT.isNaN()) return fT;
        wT = wT.replace(RT, oT.toString())
      }
      for (; wT.includes("+") || /.-\d+(?:\.\d+)?/.test(wT);) {
        var VT, hT = mT(null !== (VT = ST.exec(wT)) && void 0 !== VT ? VT : [], 4),
          WT = hT[1],
          BT = hT[2],
          FT = hT[3],
          AT = kT.parse(null !== WT && void 0 !== WT ? WT : ""),
          DT = kT.parse(null !== FT && void 0 !== FT ? FT : ""),
          MT = "+" === BT ? AT.add(DT) : AT.subtract(DT);
        if (MT.isNaN()) return fT;
        wT = wT.replace(ST, MT.toString())
      }
      return wT
    }
    var UT = /\(([^()]*)\)/;

    function lT(TT) {
      var wT = TT.replace(/\s+/g, "");
      return wT = function(TT) {
        for (var wT = TT; wT.includes("(");) {
          var NT = mT(UT.exec(wT), 2)[1];
          wT = wT.replace(UT, XT(NT))
        }
        return wT
      }(wT), wT = XT(wT)
    }

    function bT(TT) {
      var wT = function(TT) {
        try {
          return lT(TT)
        } catch (wT) {
          return fT
        }
      }(TT.slice(5, -1));
      return wT === fT ? "" : wT
    }
    var gT = ["x", "y", "lineHeight", "capHeight", "scaleToFit", "textAnchor", "verticalAnchor", "fill"],
      eT = ["dx", "dy", "angle", "className", "breakAll"];

    function LT() {
      return LT = Object.assign ? Object.assign.bind() : function(TT) {
        for (var wT = 1; wT < arguments.length; wT++) {
          var NT = arguments[wT];
          for (var dT in NT) Object.prototype.hasOwnProperty.call(NT, dT) && (TT[dT] = NT[dT])
        }
        return TT
      }, LT.apply(this, arguments)
    }

    function ET(TT, wT) {
      if (null == TT) return {};
      var NT, dT, yT = function(TT, wT) {
        if (null == TT) return {};
        var NT = {};
        for (var dT in TT)
          if (Object.prototype.hasOwnProperty.call(TT, dT)) {
            if (wT.indexOf(dT) >= 0) continue;
            NT[dT] = TT[dT]
          } return NT
      }(TT, wT);
      if (Object.getOwnPropertySymbols) {
        var rT = Object.getOwnPropertySymbols(TT);
        for (dT = 0; dT < rT.length; dT++) NT = rT[dT], wT.indexOf(NT) >= 0 || Object.prototype.propertyIsEnumerable.call(TT, NT) && (yT[NT] = TT[NT])
      }
      return yT
    }

    function iT(TT, wT) {
      return function(TT) {
        if (Array.isArray(TT)) return TT
      }(TT) || function(TT, wT) {
        var NT = null == TT ? null : "undefined" != typeof Symbol && TT[Symbol.iterator] || TT["@@iterator"];
        if (null != NT) {
          var dT, yT, rT, xT, YT = [],
            GT = !0,
            oT = !1;
          try {
            if (rT = (NT = NT.call(TT)).next, 0 === wT) {
              if (Object(NT) !== NT) return;
              GT = !1
            } else
              for (; !(GT = (dT = rT.call(NT)).done) && (YT.push(dT.value), YT.length !== wT); GT = !0);
          } catch (TT) {
            oT = !0, yT = TT
          } finally {
            try {
              if (!GT && null != NT.return && (xT = NT.return(), Object(xT) !== xT)) return
            } finally {
              if (oT) throw yT
            }
          }
          return YT
        }
      }(TT, wT) || function(TT, wT) {
        if (!TT) return;
        if ("string" === typeof TT) return cT(TT, wT);
        var NT = Object.prototype.toString.call(TT).slice(8, -1);
        "Object" === NT && TT.constructor && (NT = TT.constructor.name);
        if ("Map" === NT || "Set" === NT) return Array.from(TT);
        if ("Arguments" === NT || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(NT)) return cT(TT, wT)
      }(TT, wT) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function cT(TT, wT) {
      (null == wT || wT > TT.length) && (wT = TT.length);
      for (var NT = 0, dT = new Array(wT); NT < wT; NT++) dT[NT] = TT[NT];
      return dT
    }
    var KT = /[ \f\n\r\t\v\u2028\u2029]+/,
      jT = function(TT) {
        var wT = TT.children,
          NT = TT.breakAll,
          dT = TT.style;
        try {
          var yT = [];
          return rT()(wT) || (yT = NT ? wT.toString().split("") : wT.toString().split(KT)), {
            wordsWithComputedWidth: yT.map((function(TT) {
              return {
                word: TT,
                width: (0, VT.e)(TT, dT).width
              }
            })),
            spaceWidth: NT ? 0 : (0, VT.e)("\xa0", dT).width
          }
        } catch (xT) {
          return null
        }
      },
      PT = function(TT) {
        return [{
          words: rT()(TT) ? [] : TT.toString().split(KT)
        }]
      },
      qT = function(TT) {
        var wT = TT.width,
          NT = TT.scaleToFit,
          dT = TT.children,
          yT = TT.style,
          rT = TT.breakAll,
          xT = TT.maxLines;
        if ((wT || NT) && !GT.d.isSsr) {
          var oT = jT({
            breakAll: rT,
            children: dT,
            style: yT
          });
          return oT ? function(TT, wT, NT, dT, yT) {
            var rT = TT.maxLines,
              xT = TT.children,
              GT = TT.style,
              oT = TT.breakAll,
              VT = (0, YT.x)(rT),
              hT = xT,
              mT = function() {
                return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : []).reduce((function(TT, wT) {
                  var rT = wT.word,
                    xT = wT.width,
                    YT = TT[TT.length - 1];
                  if (YT && (null == dT || yT || YT.width + xT + NT < Number(dT))) YT.words.push(rT), YT.width += xT + NT;
                  else {
                    var GT = {
                      words: [rT],
                      width: xT
                    };
                    TT.push(GT)
                  }
                  return TT
                }), [])
              },
              WT = mT(wT);
            if (!VT) return WT;
            for (var BT, FT = function(TT) {
                var wT = hT.slice(0, TT),
                  NT = jT({
                    breakAll: oT,
                    style: GT,
                    children: wT + "\u2026"
                  }).wordsWithComputedWidth,
                  yT = mT(NT),
                  xT = yT.length > rT || function(TT) {
                    return TT.reduce((function(TT, wT) {
                      return TT.width > wT.width ? TT : wT
                    }))
                  }(yT).width > Number(dT);
                return [xT, yT]
              }, RT = 0, ST = hT.length - 1, AT = 0; RT <= ST && AT <= hT.length - 1;) {
              var DT = Math.floor((RT + ST) / 2),
                MT = iT(FT(DT - 1), 2),
                uT = MT[0],
                fT = MT[1],
                kT = iT(FT(DT), 1)[0];
              if (uT || kT || (RT = DT + 1), uT && kT && (ST = DT - 1), !uT && kT) {
                BT = fT;
                break
              }
              AT++
            }
            return BT || WT
          }({
            breakAll: rT,
            children: dT,
            maxLines: xT,
            style: yT
          }, oT.wordsWithComputedWidth, oT.spaceWidth, wT, NT) : PT(dT)
        }
        return PT(dT)
      },
      zT = "#808080",
      sT = function(TT) {
        var wT = TT.x,
          NT = void 0 === wT ? 0 : wT,
          yT = TT.y,
          rT = void 0 === yT ? 0 : yT,
          GT = TT.lineHeight,
          VT = void 0 === GT ? "1em" : GT,
          hT = TT.capHeight,
          mT = void 0 === hT ? "0.71em" : hT,
          WT = TT.scaleToFit,
          BT = void 0 !== WT && WT,
          FT = TT.textAnchor,
          RT = void 0 === FT ? "start" : FT,
          ST = TT.verticalAnchor,
          AT = void 0 === ST ? "end" : ST,
          DT = TT.fill,
          MT = void 0 === DT ? zT : DT,
          uT = ET(TT, gT),
          fT = (0, dT.useMemo)((function() {
            return qT({
              breakAll: uT.breakAll,
              children: uT.children,
              maxLines: uT.maxLines,
              scaleToFit: BT,
              style: uT.style,
              width: uT.width
            })
          }), [uT.breakAll, uT.children, uT.maxLines, BT, uT.style, uT.width]),
          kT = uT.dx,
          XT = uT.dy,
          UT = uT.angle,
          lT = uT.className,
          iT = uT.breakAll,
          cT = ET(uT, eT);
        if (!(0, YT.w)(NT) || !(0, YT.w)(rT)) return null;
        var KT, jT = NT + ((0, YT.x)(kT) ? kT : 0),
          PT = rT + ((0, YT.x)(XT) ? XT : 0);
        switch (AT) {
          case "start":
            KT = bT("calc(".concat(mT, ")"));
            break;
          case "middle":
            KT = bT("calc(".concat((fT.length - 1) / 2, " * -").concat(VT, " + (").concat(mT, " / 2))"));
            break;
          default:
            KT = bT("calc(".concat(fT.length - 1, " * -").concat(VT, ")"))
        }
        var sT = [];
        if (BT) {
          var aT = fT[0].width,
            pT = uT.width;
          sT.push("scale(".concat(((0, YT.x)(pT) ? pT / aT : 1) / aT, ")"))
        }
        return UT && sT.push("rotate(".concat(UT, ", ").concat(jT, ", ").concat(PT, ")")), sT.length && (cT.transform = sT.join(" ")), dT.createElement("text", LT({}, (0, oT.e)(cT, !0), {
          x: jT,
          y: PT,
          className: (0, xT.c)("recharts-text", lT),
          textAnchor: RT,
          fill: MT.includes("url") ? zT : MT
        }), fT.map((function(TT, wT) {
          var NT = TT.words.join(iT ? "" : " ");
          return dT.createElement("tspan", {
            x: jT,
            dy: 0 === wT ? KT : VT,
            key: "".concat(NT, "-").concat(wT)
          }, NT)
        })))
      }
  },
  8362: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => tT
    });
    var dT = NT(78),
      yT = NT(7926),
      rT = NT.n(yT),
      xT = NT(7834),
      YT = NT.n(xT),
      GT = NT(7505),
      oT = NT(7602);

    function VT(TT) {
      return VT = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(TT) {
        return typeof TT
      } : function(TT) {
        return TT && "function" == typeof Symbol && TT.constructor === Symbol && TT !== Symbol.prototype ? "symbol" : typeof TT
      }, VT(TT)
    }

    function hT() {
      return hT = Object.assign ? Object.assign.bind() : function(TT) {
        for (var wT = 1; wT < arguments.length; wT++) {
          var NT = arguments[wT];
          for (var dT in NT) Object.prototype.hasOwnProperty.call(NT, dT) && (TT[dT] = NT[dT])
        }
        return TT
      }, hT.apply(this, arguments)
    }

    function mT(TT, wT) {
      return function(TT) {
        if (Array.isArray(TT)) return TT
      }(TT) || function(TT, wT) {
        var NT = null == TT ? null : "undefined" != typeof Symbol && TT[Symbol.iterator] || TT["@@iterator"];
        if (null != NT) {
          var dT, yT, rT, xT, YT = [],
            GT = !0,
            oT = !1;
          try {
            if (rT = (NT = NT.call(TT)).next, 0 === wT) {
              if (Object(NT) !== NT) return;
              GT = !1
            } else
              for (; !(GT = (dT = rT.call(NT)).done) && (YT.push(dT.value), YT.length !== wT); GT = !0);
          } catch (TT) {
            oT = !0, yT = TT
          } finally {
            try {
              if (!GT && null != NT.return && (xT = NT.return(), Object(xT) !== xT)) return
            } finally {
              if (oT) throw yT
            }
          }
          return YT
        }
      }(TT, wT) || function(TT, wT) {
        if (!TT) return;
        if ("string" === typeof TT) return WT(TT, wT);
        var NT = Object.prototype.toString.call(TT).slice(8, -1);
        "Object" === NT && TT.constructor && (NT = TT.constructor.name);
        if ("Map" === NT || "Set" === NT) return Array.from(TT);
        if ("Arguments" === NT || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(NT)) return WT(TT, wT)
      }(TT, wT) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function WT(TT, wT) {
      (null == wT || wT > TT.length) && (wT = TT.length);
      for (var NT = 0, dT = new Array(wT); NT < wT; NT++) dT[NT] = TT[NT];
      return dT
    }

    function BT(TT, wT) {
      var NT = Object.keys(TT);
      if (Object.getOwnPropertySymbols) {
        var dT = Object.getOwnPropertySymbols(TT);
        wT && (dT = dT.filter((function(wT) {
          return Object.getOwnPropertyDescriptor(TT, wT).enumerable
        }))), NT.push.apply(NT, dT)
      }
      return NT
    }

    function FT(TT) {
      for (var wT = 1; wT < arguments.length; wT++) {
        var NT = null != arguments[wT] ? arguments[wT] : {};
        wT % 2 ? BT(Object(NT), !0).forEach((function(wT) {
          RT(TT, wT, NT[wT])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(TT, Object.getOwnPropertyDescriptors(NT)) : BT(Object(NT)).forEach((function(wT) {
          Object.defineProperty(TT, wT, Object.getOwnPropertyDescriptor(NT, wT))
        }))
      }
      return TT
    }

    function RT(TT, wT, NT) {
      return (wT = function(TT) {
        var wT = function(TT, wT) {
          if ("object" != VT(TT) || !TT) return TT;
          var NT = TT[Symbol.toPrimitive];
          if (void 0 !== NT) {
            var dT = NT.call(TT, wT || "default");
            if ("object" != VT(dT)) return dT;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === wT ? String : Number)(TT)
        }(TT, "string");
        return "symbol" == VT(wT) ? wT : wT + ""
      }(wT)) in TT ? Object.defineProperty(TT, wT, {
        value: NT,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : TT[wT] = NT, TT
    }

    function ST(TT) {
      return Array.isArray(TT) && (0, oT.w)(TT[0]) && (0, oT.w)(TT[1]) ? TT.join(" ~ ") : TT
    }
    var AT = function(TT) {
      var wT = TT.separator,
        NT = void 0 === wT ? " : " : wT,
        yT = TT.contentStyle,
        xT = void 0 === yT ? {} : yT,
        VT = TT.itemStyle,
        WT = void 0 === VT ? {} : VT,
        BT = TT.labelStyle,
        RT = void 0 === BT ? {} : BT,
        AT = TT.payload,
        DT = TT.formatter,
        MT = TT.itemSorter,
        uT = TT.wrapperClassName,
        fT = TT.labelClassName,
        kT = TT.label,
        XT = TT.labelFormatter,
        UT = TT.accessibilityLayer,
        lT = void 0 !== UT && UT,
        bT = FT({
          margin: 0,
          padding: 10,
          backgroundColor: "#fff",
          border: "1px solid #ccc",
          whiteSpace: "nowrap"
        }, xT),
        gT = FT({
          margin: 0
        }, RT),
        eT = !YT()(kT),
        LT = eT ? kT : "",
        ET = (0, GT.c)("recharts-default-tooltip", uT),
        iT = (0, GT.c)("recharts-tooltip-label", fT);
      eT && XT && void 0 !== AT && null !== AT && (LT = XT(kT, AT));
      var cT = lT ? {
        role: "status",
        "aria-live": "assertive"
      } : {};
      return dT.createElement("div", hT({
        className: ET,
        style: bT
      }, cT), dT.createElement("p", {
        className: iT,
        style: gT
      }, dT.isValidElement(LT) ? LT : "".concat(LT)), function() {
        if (AT && AT.length) {
          var TT = (MT ? rT()(AT, MT) : AT).map((function(TT, wT) {
            if ("none" === TT.type) return null;
            var yT = FT({
                display: "block",
                paddingTop: 4,
                paddingBottom: 4,
                color: TT.color || "#000"
              }, WT),
              rT = TT.formatter || DT || ST,
              xT = TT.value,
              YT = TT.name,
              GT = xT,
              VT = YT;
            if (rT && null != GT && null != VT) {
              var hT = rT(xT, YT, TT, wT, AT);
              if (Array.isArray(hT)) {
                var BT = mT(hT, 2);
                GT = BT[0], VT = BT[1]
              } else GT = hT
            }
            return dT.createElement("li", {
              className: "recharts-tooltip-item",
              key: "tooltip-item-".concat(wT),
              style: yT
            }, (0, oT.w)(VT) ? dT.createElement("span", {
              className: "recharts-tooltip-item-name"
            }, VT) : null, (0, oT.w)(VT) ? dT.createElement("span", {
              className: "recharts-tooltip-item-separator"
            }, NT) : null, dT.createElement("span", {
              className: "recharts-tooltip-item-value"
            }, GT), dT.createElement("span", {
              className: "recharts-tooltip-item-unit"
            }, TT.unit || ""))
          }));
          return dT.createElement("ul", {
            className: "recharts-tooltip-item-list",
            style: {
              padding: 0,
              margin: 0
            }
          }, TT)
        }
        return null
      }())
    };

    function DT(TT) {
      return DT = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(TT) {
        return typeof TT
      } : function(TT) {
        return TT && "function" == typeof Symbol && TT.constructor === Symbol && TT !== Symbol.prototype ? "symbol" : typeof TT
      }, DT(TT)
    }

    function MT(TT, wT, NT) {
      return (wT = function(TT) {
        var wT = function(TT, wT) {
          if ("object" != DT(TT) || !TT) return TT;
          var NT = TT[Symbol.toPrimitive];
          if (void 0 !== NT) {
            var dT = NT.call(TT, wT || "default");
            if ("object" != DT(dT)) return dT;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === wT ? String : Number)(TT)
        }(TT, "string");
        return "symbol" == DT(wT) ? wT : wT + ""
      }(wT)) in TT ? Object.defineProperty(TT, wT, {
        value: NT,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : TT[wT] = NT, TT
    }
    var uT = "recharts-tooltip-wrapper",
      fT = {
        visibility: "hidden"
      };

    function kT(TT) {
      var wT = TT.coordinate,
        NT = TT.translateX,
        dT = TT.translateY;
      return (0, GT.c)(uT, MT(MT(MT(MT({}, "".concat(uT, "-right"), (0, oT.x)(NT) && wT && (0, oT.x)(wT.x) && NT >= wT.x), "".concat(uT, "-left"), (0, oT.x)(NT) && wT && (0, oT.x)(wT.x) && NT < wT.x), "".concat(uT, "-bottom"), (0, oT.x)(dT) && wT && (0, oT.x)(wT.y) && dT >= wT.y), "".concat(uT, "-top"), (0, oT.x)(dT) && wT && (0, oT.x)(wT.y) && dT < wT.y))
    }

    function XT(TT) {
      var wT = TT.allowEscapeViewBox,
        NT = TT.coordinate,
        dT = TT.key,
        yT = TT.offsetTopLeft,
        rT = TT.position,
        xT = TT.reverseDirection,
        YT = TT.tooltipDimension,
        GT = TT.viewBox,
        VT = TT.viewBoxDimension;
      if (rT && (0, oT.x)(rT[dT])) return rT[dT];
      var hT = NT[dT] - YT - yT,
        mT = NT[dT] + yT;
      return wT[dT] ? xT[dT] ? hT : mT : xT[dT] ? hT < GT[dT] ? Math.max(mT, GT[dT]) : Math.max(hT, GT[dT]) : mT + YT > GT[dT] + VT ? Math.max(hT, GT[dT]) : Math.max(mT, GT[dT])
    }

    function UT(TT) {
      return UT = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(TT) {
        return typeof TT
      } : function(TT) {
        return TT && "function" == typeof Symbol && TT.constructor === Symbol && TT !== Symbol.prototype ? "symbol" : typeof TT
      }, UT(TT)
    }

    function lT(TT, wT) {
      var NT = Object.keys(TT);
      if (Object.getOwnPropertySymbols) {
        var dT = Object.getOwnPropertySymbols(TT);
        wT && (dT = dT.filter((function(wT) {
          return Object.getOwnPropertyDescriptor(TT, wT).enumerable
        }))), NT.push.apply(NT, dT)
      }
      return NT
    }

    function bT(TT) {
      for (var wT = 1; wT < arguments.length; wT++) {
        var NT = null != arguments[wT] ? arguments[wT] : {};
        wT % 2 ? lT(Object(NT), !0).forEach((function(wT) {
          cT(TT, wT, NT[wT])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(TT, Object.getOwnPropertyDescriptors(NT)) : lT(Object(NT)).forEach((function(wT) {
          Object.defineProperty(TT, wT, Object.getOwnPropertyDescriptor(NT, wT))
        }))
      }
      return TT
    }

    function gT(TT, wT) {
      for (var NT = 0; NT < wT.length; NT++) {
        var dT = wT[NT];
        dT.enumerable = dT.enumerable || !1, dT.configurable = !0, "value" in dT && (dT.writable = !0), Object.defineProperty(TT, KT(dT.key), dT)
      }
    }

    function eT(TT, wT, NT) {
      return wT = ET(wT),
        function(TT, wT) {
          if (wT && ("object" === UT(wT) || "function" === typeof wT)) return wT;
          if (void 0 !== wT) throw new TypeError("Derived constructors may only return object or undefined");
          return function(TT) {
            if (void 0 === TT) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return TT
          }(TT)
        }(TT, LT() ? Reflect.construct(wT, NT || [], ET(TT).constructor) : wT.apply(TT, NT))
    }

    function LT() {
      try {
        var TT = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (TT) {}
      return (LT = function() {
        return !!TT
      })()
    }

    function ET(TT) {
      return ET = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(TT) {
        return TT.__proto__ || Object.getPrototypeOf(TT)
      }, ET(TT)
    }

    function iT(TT, wT) {
      return iT = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(TT, wT) {
        return TT.__proto__ = wT, TT
      }, iT(TT, wT)
    }

    function cT(TT, wT, NT) {
      return (wT = KT(wT)) in TT ? Object.defineProperty(TT, wT, {
        value: NT,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : TT[wT] = NT, TT
    }

    function KT(TT) {
      var wT = function(TT, wT) {
        if ("object" != UT(TT) || !TT) return TT;
        var NT = TT[Symbol.toPrimitive];
        if (void 0 !== NT) {
          var dT = NT.call(TT, wT || "default");
          if ("object" != UT(dT)) return dT;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === wT ? String : Number)(TT)
      }(TT, "string");
      return "symbol" == UT(wT) ? wT : wT + ""
    }
    var jT = function(TT) {
        function wT() {
          var TT;
          ! function(TT, wT) {
            if (!(TT instanceof wT)) throw new TypeError("Cannot call a class as a function")
          }(this, wT);
          for (var NT = arguments.length, dT = new Array(NT), yT = 0; yT < NT; yT++) dT[yT] = arguments[yT];
          return cT(TT = eT(this, wT, [].concat(dT)), "state", {
            dismissed: !1,
            dismissedAtCoordinate: {
              x: 0,
              y: 0
            },
            lastBoundingBox: {
              width: -1,
              height: -1
            }
          }), cT(TT, "handleKeyDown", (function(wT) {
            var NT, dT, yT, rT;
            "Escape" === wT.key && TT.setState({
              dismissed: !0,
              dismissedAtCoordinate: {
                x: null !== (NT = null === (dT = TT.props.coordinate) || void 0 === dT ? void 0 : dT.x) && void 0 !== NT ? NT : 0,
                y: null !== (yT = null === (rT = TT.props.coordinate) || void 0 === rT ? void 0 : rT.y) && void 0 !== yT ? yT : 0
              }
            })
          })), TT
        }
        return function(TT, wT) {
          if ("function" !== typeof wT && null !== wT) throw new TypeError("Super expression must either be null or a function");
          TT.prototype = Object.create(wT && wT.prototype, {
            constructor: {
              value: TT,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(TT, "prototype", {
            writable: !1
          }), wT && iT(TT, wT)
        }(wT, TT), NT = wT, (yT = [{
          key: "updateBBox",
          value: function() {
            if (this.wrapperNode && this.wrapperNode.getBoundingClientRect) {
              var TT = this.wrapperNode.getBoundingClientRect();
              (Math.abs(TT.width - this.state.lastBoundingBox.width) > 1 || Math.abs(TT.height - this.state.lastBoundingBox.height) > 1) && this.setState({
                lastBoundingBox: {
                  width: TT.width,
                  height: TT.height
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
            var TT, wT;
            this.props.active && this.updateBBox(), this.state.dismissed && ((null === (TT = this.props.coordinate) || void 0 === TT ? void 0 : TT.x) === this.state.dismissedAtCoordinate.x && (null === (wT = this.props.coordinate) || void 0 === wT ? void 0 : wT.y) === this.state.dismissedAtCoordinate.y || (this.state.dismissed = !1))
          }
        }, {
          key: "render",
          value: function() {
            var TT = this,
              wT = this.props,
              NT = wT.active,
              yT = wT.allowEscapeViewBox,
              rT = wT.animationDuration,
              xT = wT.animationEasing,
              YT = wT.children,
              GT = wT.coordinate,
              oT = wT.hasPayload,
              VT = wT.isAnimationActive,
              hT = wT.offset,
              mT = wT.position,
              WT = wT.reverseDirection,
              BT = wT.useTranslate3d,
              FT = wT.viewBox,
              RT = wT.wrapperStyle,
              ST = function(TT) {
                var wT, NT, dT = TT.allowEscapeViewBox,
                  yT = TT.coordinate,
                  rT = TT.offsetTopLeft,
                  xT = TT.position,
                  YT = TT.reverseDirection,
                  GT = TT.tooltipBox,
                  oT = TT.useTranslate3d,
                  VT = TT.viewBox;
                return {
                  cssProperties: GT.height > 0 && GT.width > 0 && yT ? function(TT) {
                    var wT = TT.translateX,
                      NT = TT.translateY;
                    return {
                      transform: TT.useTranslate3d ? "translate3d(".concat(wT, "px, ").concat(NT, "px, 0)") : "translate(".concat(wT, "px, ").concat(NT, "px)")
                    }
                  }({
                    translateX: wT = XT({
                      allowEscapeViewBox: dT,
                      coordinate: yT,
                      key: "x",
                      offsetTopLeft: rT,
                      position: xT,
                      reverseDirection: YT,
                      tooltipDimension: GT.width,
                      viewBox: VT,
                      viewBoxDimension: VT.width
                    }),
                    translateY: NT = XT({
                      allowEscapeViewBox: dT,
                      coordinate: yT,
                      key: "y",
                      offsetTopLeft: rT,
                      position: xT,
                      reverseDirection: YT,
                      tooltipDimension: GT.height,
                      viewBox: VT,
                      viewBoxDimension: VT.height
                    }),
                    useTranslate3d: oT
                  }) : fT,
                  cssClasses: kT({
                    translateX: wT,
                    translateY: NT,
                    coordinate: yT
                  })
                }
              }({
                allowEscapeViewBox: yT,
                coordinate: GT,
                offsetTopLeft: hT,
                position: mT,
                reverseDirection: WT,
                tooltipBox: this.state.lastBoundingBox,
                useTranslate3d: BT,
                viewBox: FT
              }),
              AT = ST.cssClasses,
              DT = ST.cssProperties,
              MT = bT(bT({
                transition: VT && NT ? "transform ".concat(rT, "ms ").concat(xT) : void 0
              }, DT), {}, {
                pointerEvents: "none",
                visibility: !this.state.dismissed && NT && oT ? "visible" : "hidden",
                position: "absolute",
                top: 0,
                left: 0
              }, RT);
            return dT.createElement("div", {
              tabIndex: -1,
              className: AT,
              style: MT,
              ref: function(wT) {
                TT.wrapperNode = wT
              }
            }, YT)
          }
        }]) && gT(NT.prototype, yT), rT && gT(NT, rT), Object.defineProperty(NT, "prototype", {
          writable: !1
        }), NT;
        var NT, yT, rT
      }(dT.PureComponent),
      PT = NT(8365),
      qT = NT(8373);

    function zT(TT) {
      return zT = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(TT) {
        return typeof TT
      } : function(TT) {
        return TT && "function" == typeof Symbol && TT.constructor === Symbol && TT !== Symbol.prototype ? "symbol" : typeof TT
      }, zT(TT)
    }

    function sT(TT, wT) {
      var NT = Object.keys(TT);
      if (Object.getOwnPropertySymbols) {
        var dT = Object.getOwnPropertySymbols(TT);
        wT && (dT = dT.filter((function(wT) {
          return Object.getOwnPropertyDescriptor(TT, wT).enumerable
        }))), NT.push.apply(NT, dT)
      }
      return NT
    }

    function aT(TT) {
      for (var wT = 1; wT < arguments.length; wT++) {
        var NT = null != arguments[wT] ? arguments[wT] : {};
        wT % 2 ? sT(Object(NT), !0).forEach((function(wT) {
          CT(TT, wT, NT[wT])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(TT, Object.getOwnPropertyDescriptors(NT)) : sT(Object(NT)).forEach((function(wT) {
          Object.defineProperty(TT, wT, Object.getOwnPropertyDescriptor(NT, wT))
        }))
      }
      return TT
    }

    function pT(TT, wT) {
      for (var NT = 0; NT < wT.length; NT++) {
        var dT = wT[NT];
        dT.enumerable = dT.enumerable || !1, dT.configurable = !0, "value" in dT && (dT.writable = !0), Object.defineProperty(TT, ZT(dT.key), dT)
      }
    }

    function nT(TT, wT, NT) {
      return wT = JT(wT),
        function(TT, wT) {
          if (wT && ("object" === zT(wT) || "function" === typeof wT)) return wT;
          if (void 0 !== wT) throw new TypeError("Derived constructors may only return object or undefined");
          return function(TT) {
            if (void 0 === TT) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return TT
          }(TT)
        }(TT, vT() ? Reflect.construct(wT, NT || [], JT(TT).constructor) : wT.apply(TT, NT))
    }

    function vT() {
      try {
        var TT = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (TT) {}
      return (vT = function() {
        return !!TT
      })()
    }

    function JT(TT) {
      return JT = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(TT) {
        return TT.__proto__ || Object.getPrototypeOf(TT)
      }, JT(TT)
    }

    function OT(TT, wT) {
      return OT = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(TT, wT) {
        return TT.__proto__ = wT, TT
      }, OT(TT, wT)
    }

    function CT(TT, wT, NT) {
      return (wT = ZT(wT)) in TT ? Object.defineProperty(TT, wT, {
        value: NT,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : TT[wT] = NT, TT
    }

    function ZT(TT) {
      var wT = function(TT, wT) {
        if ("object" != zT(TT) || !TT) return TT;
        var NT = TT[Symbol.toPrimitive];
        if (void 0 !== NT) {
          var dT = NT.call(TT, wT || "default");
          if ("object" != zT(dT)) return dT;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === wT ? String : Number)(TT)
      }(TT, "string");
      return "symbol" == zT(wT) ? wT : wT + ""
    }

    function IT(TT) {
      return TT.dataKey
    }
    var tT = function(TT) {
      function wT() {
        return function(TT, wT) {
          if (!(TT instanceof wT)) throw new TypeError("Cannot call a class as a function")
        }(this, wT), nT(this, wT, arguments)
      }
      return function(TT, wT) {
        if ("function" !== typeof wT && null !== wT) throw new TypeError("Super expression must either be null or a function");
        TT.prototype = Object.create(wT && wT.prototype, {
          constructor: {
            value: TT,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(TT, "prototype", {
          writable: !1
        }), wT && OT(TT, wT)
      }(wT, TT), NT = wT, (yT = [{
        key: "render",
        value: function() {
          var TT = this,
            wT = this.props,
            NT = wT.active,
            yT = wT.allowEscapeViewBox,
            rT = wT.animationDuration,
            xT = wT.animationEasing,
            YT = wT.content,
            GT = wT.coordinate,
            oT = wT.filterNull,
            VT = wT.isAnimationActive,
            hT = wT.offset,
            mT = wT.payload,
            WT = wT.payloadUniqBy,
            BT = wT.position,
            FT = wT.reverseDirection,
            RT = wT.useTranslate3d,
            ST = wT.viewBox,
            DT = wT.wrapperStyle,
            MT = null !== mT && void 0 !== mT ? mT : [];
          oT && MT.length && (MT = (0, qT.d)(mT.filter((function(wT) {
            return null != wT.value && (!0 !== wT.hide || TT.props.includeHidden)
          })), WT, IT));
          var uT = MT.length > 0;
          return dT.createElement(jT, {
            allowEscapeViewBox: yT,
            animationDuration: rT,
            animationEasing: xT,
            isAnimationActive: VT,
            active: NT,
            coordinate: GT,
            hasPayload: uT,
            offset: hT,
            position: BT,
            reverseDirection: FT,
            useTranslate3d: RT,
            viewBox: ST,
            wrapperStyle: DT
          }, function(TT, wT) {
            return dT.isValidElement(TT) ? dT.cloneElement(TT, wT) : "function" === typeof TT ? dT.createElement(TT, wT) : dT.createElement(AT, wT)
          }(YT, aT(aT({}, this.props), {}, {
            payload: MT
          })))
        }
      }]) && pT(NT.prototype, yT), rT && pT(NT, rT), Object.defineProperty(NT, "prototype", {
        writable: !1
      }), NT;
      var NT, yT, rT
    }(dT.PureComponent);
    CT(tT, "displayName", "Tooltip"), CT(tT, "defaultProps", {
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
      isAnimationActive: !PT.d.isSsr,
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
  8358: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => oT
    });
    var dT = NT(78),
      yT = NT(7505),
      rT = NT(7848),
      xT = ["children", "className"];

    function YT() {
      return YT = Object.assign ? Object.assign.bind() : function(TT) {
        for (var wT = 1; wT < arguments.length; wT++) {
          var NT = arguments[wT];
          for (var dT in NT) Object.prototype.hasOwnProperty.call(NT, dT) && (TT[dT] = NT[dT])
        }
        return TT
      }, YT.apply(this, arguments)
    }

    function GT(TT, wT) {
      if (null == TT) return {};
      var NT, dT, yT = function(TT, wT) {
        if (null == TT) return {};
        var NT = {};
        for (var dT in TT)
          if (Object.prototype.hasOwnProperty.call(TT, dT)) {
            if (wT.indexOf(dT) >= 0) continue;
            NT[dT] = TT[dT]
          } return NT
      }(TT, wT);
      if (Object.getOwnPropertySymbols) {
        var rT = Object.getOwnPropertySymbols(TT);
        for (dT = 0; dT < rT.length; dT++) NT = rT[dT], wT.indexOf(NT) >= 0 || Object.prototype.propertyIsEnumerable.call(TT, NT) && (yT[NT] = TT[NT])
      }
      return yT
    }
    var oT = dT.forwardRef((function(TT, wT) {
      var NT = TT.children,
        oT = TT.className,
        VT = GT(TT, xT),
        hT = (0, yT.c)("recharts-layer", oT);
      return dT.createElement("g", YT({
        className: hT
      }, (0, rT.e)(VT, !0), {
        ref: wT
      }), NT)
    }))
  },
  8349: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => oT
    });
    var dT = NT(78),
      yT = NT(7505),
      rT = NT(7848),
      xT = ["children", "width", "height", "viewBox", "className", "style", "title", "desc"];

    function YT() {
      return YT = Object.assign ? Object.assign.bind() : function(TT) {
        for (var wT = 1; wT < arguments.length; wT++) {
          var NT = arguments[wT];
          for (var dT in NT) Object.prototype.hasOwnProperty.call(NT, dT) && (TT[dT] = NT[dT])
        }
        return TT
      }, YT.apply(this, arguments)
    }

    function GT(TT, wT) {
      if (null == TT) return {};
      var NT, dT, yT = function(TT, wT) {
        if (null == TT) return {};
        var NT = {};
        for (var dT in TT)
          if (Object.prototype.hasOwnProperty.call(TT, dT)) {
            if (wT.indexOf(dT) >= 0) continue;
            NT[dT] = TT[dT]
          } return NT
      }(TT, wT);
      if (Object.getOwnPropertySymbols) {
        var rT = Object.getOwnPropertySymbols(TT);
        for (dT = 0; dT < rT.length; dT++) NT = rT[dT], wT.indexOf(NT) >= 0 || Object.prototype.propertyIsEnumerable.call(TT, NT) && (yT[NT] = TT[NT])
      }
      return yT
    }

    function oT(TT) {
      var wT = TT.children,
        NT = TT.width,
        oT = TT.height,
        VT = TT.viewBox,
        hT = TT.className,
        mT = TT.style,
        WT = TT.title,
        BT = TT.desc,
        FT = GT(TT, xT),
        RT = VT || {
          width: NT,
          height: oT,
          x: 0,
          y: 0
        },
        ST = (0, yT.c)("recharts-surface", hT);
      return dT.createElement("svg", YT({}, (0, rT.e)(FT, !0, "svg"), {
        className: ST,
        width: NT,
        height: oT,
        style: mT,
        viewBox: "".concat(RT.x, " ").concat(RT.y, " ").concat(RT.width, " ").concat(RT.height)
      }), dT.createElement("title", null, WT), dT.createElement("desc", null, BT), wT)
    }
  },
  8704: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => DT,
      f: () => fT,
      i: () => gT,
      m: () => bT,
      n: () => MT,
      r: () => lT,
      u: () => UT,
      w: () => uT,
      z: () => XT,
      A: () => kT
    });
    var dT = NT(78),
      yT = NT(8340),
      rT = NT(8709),
      xT = NT.n(rT),
      YT = NT(8637),
      GT = NT.n(YT),
      oT = NT(7657),
      VT = NT.n(oT)()((function(TT) {
        return {
          x: TT.left,
          y: TT.top,
          width: TT.width,
          height: TT.height
        }
      }), (function(TT) {
        return ["l", TT.left, "t", TT.top, "w", TT.width, "h", TT.height].join("")
      })),
      hT = NT(7602);
    var mT = (0, dT.createContext)(void 0),
      WT = (0, dT.createContext)(void 0),
      BT = (0, dT.createContext)(void 0),
      FT = (0, dT.createContext)({}),
      RT = (0, dT.createContext)(void 0),
      ST = (0, dT.createContext)(0),
      AT = (0, dT.createContext)(0),
      DT = function(TT) {
        var wT = TT.state,
          NT = wT.xAxisMap,
          yT = wT.yAxisMap,
          rT = wT.offset,
          xT = TT.clipPathId,
          YT = TT.children,
          GT = TT.width,
          oT = TT.height,
          hT = VT(rT);
        return dT.createElement(mT.Provider, {
          value: NT
        }, dT.createElement(WT.Provider, {
          value: yT
        }, dT.createElement(FT.Provider, {
          value: rT
        }, dT.createElement(BT.Provider, {
          value: hT
        }, dT.createElement(RT.Provider, {
          value: xT
        }, dT.createElement(ST.Provider, {
          value: oT
        }, dT.createElement(AT.Provider, {
          value: GT
        }, YT)))))))
      },
      MT = function() {
        return (0, dT.useContext)(RT)
      };
    var uT = function(TT) {
        var wT = (0, dT.useContext)(mT);
        null == wT && (0, yT.b)(!1);
        var NT = wT[TT];
        return null == NT && (0, yT.b)(!1), NT
      },
      fT = function() {
        var TT = (0, dT.useContext)(mT);
        return (0, hT.j)(TT)
      },
      kT = function() {
        var TT = (0, dT.useContext)(WT);
        return xT()(TT, (function(TT) {
          return GT()(TT.domain, Number.isFinite)
        })) || (0, hT.j)(TT)
      },
      XT = function(TT) {
        var wT = (0, dT.useContext)(WT);
        null == wT && (0, yT.b)(!1);
        var NT = wT[TT];
        return null == NT && (0, yT.b)(!1), NT
      },
      UT = function() {
        return (0, dT.useContext)(BT)
      },
      lT = function() {
        return (0, dT.useContext)(FT)
      },
      bT = function() {
        return (0, dT.useContext)(AT)
      },
      gT = function() {
        return (0, dT.useContext)(ST)
      }
  },
  8730: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => IT
    });
    var dT = NT(78);

    function yT() {}

    function rT(TT, wT, NT) {
      TT._context.bezierCurveTo((2 * TT._x0 + TT._x1) / 3, (2 * TT._y0 + TT._y1) / 3, (TT._x0 + 2 * TT._x1) / 3, (TT._y0 + 2 * TT._y1) / 3, (TT._x0 + 4 * TT._x1 + wT) / 6, (TT._y0 + 4 * TT._y1 + NT) / 6)
    }

    function xT(TT) {
      this._context = TT
    }

    function YT(TT) {
      this._context = TT
    }

    function GT(TT) {
      this._context = TT
    }
    xT.prototype = {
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
            rT(this, this._x1, this._y1);
          case 2:
            this._context.lineTo(this._x1, this._y1)
        }(this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line
      },
      point: function(TT, wT) {
        switch (TT = +TT, wT = +wT, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(TT, wT) : this._context.moveTo(TT, wT);
            break;
          case 1:
            this._point = 2;
            break;
          case 2:
            this._point = 3, this._context.lineTo((5 * this._x0 + this._x1) / 6, (5 * this._y0 + this._y1) / 6);
          default:
            rT(this, TT, wT)
        }
        this._x0 = this._x1, this._x1 = TT, this._y0 = this._y1, this._y1 = wT
      }
    }, YT.prototype = {
      areaStart: yT,
      areaEnd: yT,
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
      point: function(TT, wT) {
        switch (TT = +TT, wT = +wT, this._point) {
          case 0:
            this._point = 1, this._x2 = TT, this._y2 = wT;
            break;
          case 1:
            this._point = 2, this._x3 = TT, this._y3 = wT;
            break;
          case 2:
            this._point = 3, this._x4 = TT, this._y4 = wT, this._context.moveTo((this._x0 + 4 * this._x1 + TT) / 6, (this._y0 + 4 * this._y1 + wT) / 6);
            break;
          default:
            rT(this, TT, wT)
        }
        this._x0 = this._x1, this._x1 = TT, this._y0 = this._y1, this._y1 = wT
      }
    }, GT.prototype = {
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
      point: function(TT, wT) {
        switch (TT = +TT, wT = +wT, this._point) {
          case 0:
            this._point = 1;
            break;
          case 1:
            this._point = 2;
            break;
          case 2:
            this._point = 3;
            var NT = (this._x0 + 4 * this._x1 + TT) / 6,
              dT = (this._y0 + 4 * this._y1 + wT) / 6;
            this._line ? this._context.lineTo(NT, dT) : this._context.moveTo(NT, dT);
            break;
          case 3:
            this._point = 4;
          default:
            rT(this, TT, wT)
        }
        this._x0 = this._x1, this._x1 = TT, this._y0 = this._y1, this._y1 = wT
      }
    };
    class oT {
      constructor(TT, wT) {
        this._context = TT, this._x = wT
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
      point(TT, wT) {
        switch (TT = +TT, wT = +wT, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(TT, wT) : this._context.moveTo(TT, wT);
            break;
          case 1:
            this._point = 2;
          default:
            this._x ? this._context.bezierCurveTo(this._x0 = (this._x0 + TT) / 2, this._y0, this._x0, wT, TT, wT) : this._context.bezierCurveTo(this._x0, this._y0 = (this._y0 + wT) / 2, TT, this._y0, TT, wT)
        }
        this._x0 = TT, this._y0 = wT
      }
    }

    function VT(TT) {
      this._context = TT
    }

    function hT(TT) {
      this._context = TT
    }

    function mT(TT) {
      return new hT(TT)
    }

    function WT(TT) {
      return TT < 0 ? -1 : 1
    }

    function BT(TT, wT, NT) {
      var dT = TT._x1 - TT._x0,
        yT = wT - TT._x1,
        rT = (TT._y1 - TT._y0) / (dT || yT < 0 && -0),
        xT = (NT - TT._y1) / (yT || dT < 0 && -0),
        YT = (rT * yT + xT * dT) / (dT + yT);
      return (WT(rT) + WT(xT)) * Math.min(Math.abs(rT), Math.abs(xT), .5 * Math.abs(YT)) || 0
    }

    function FT(TT, wT) {
      var NT = TT._x1 - TT._x0;
      return NT ? (3 * (TT._y1 - TT._y0) / NT - wT) / 2 : wT
    }

    function RT(TT, wT, NT) {
      var dT = TT._x0,
        yT = TT._y0,
        rT = TT._x1,
        xT = TT._y1,
        YT = (rT - dT) / 3;
      TT._context.bezierCurveTo(dT + YT, yT + YT * wT, rT - YT, xT - YT * NT, rT, xT)
    }

    function ST(TT) {
      this._context = TT
    }

    function AT(TT) {
      this._context = new DT(TT)
    }

    function DT(TT) {
      this._context = TT
    }

    function MT(TT) {
      this._context = TT
    }

    function uT(TT) {
      var wT, NT, dT = TT.length - 1,
        yT = new Array(dT),
        rT = new Array(dT),
        xT = new Array(dT);
      for (yT[0] = 0, rT[0] = 2, xT[0] = TT[0] + 2 * TT[1], wT = 1; wT < dT - 1; ++wT) yT[wT] = 1, rT[wT] = 4, xT[wT] = 4 * TT[wT] + 2 * TT[wT + 1];
      for (yT[dT - 1] = 2, rT[dT - 1] = 7, xT[dT - 1] = 8 * TT[dT - 1] + TT[dT], wT = 1; wT < dT; ++wT) NT = yT[wT] / rT[wT - 1], rT[wT] -= NT, xT[wT] -= NT * xT[wT - 1];
      for (yT[dT - 1] = xT[dT - 1] / rT[dT - 1], wT = dT - 2; wT >= 0; --wT) yT[wT] = (xT[wT] - yT[wT + 1]) / rT[wT];
      for (rT[dT - 1] = (TT[dT] + yT[dT - 1]) / 2, wT = 0; wT < dT - 1; ++wT) rT[wT] = 2 * TT[wT + 1] - yT[wT + 1];
      return [yT, rT]
    }

    function fT(TT, wT) {
      this._context = TT, this._t = wT
    }
    VT.prototype = {
      areaStart: yT,
      areaEnd: yT,
      lineStart: function() {
        this._point = 0
      },
      lineEnd: function() {
        this._point && this._context.closePath()
      },
      point: function(TT, wT) {
        TT = +TT, wT = +wT, this._point ? this._context.lineTo(TT, wT) : (this._point = 1, this._context.moveTo(TT, wT))
      }
    }, hT.prototype = {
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
      point: function(TT, wT) {
        switch (TT = +TT, wT = +wT, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(TT, wT) : this._context.moveTo(TT, wT);
            break;
          case 1:
            this._point = 2;
          default:
            this._context.lineTo(TT, wT)
        }
      }
    }, ST.prototype = {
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
            RT(this, this._t0, FT(this, this._t0))
        }(this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line
      },
      point: function(TT, wT) {
        var NT = NaN;
        if (wT = +wT, (TT = +TT) !== this._x1 || wT !== this._y1) {
          switch (this._point) {
            case 0:
              this._point = 1, this._line ? this._context.lineTo(TT, wT) : this._context.moveTo(TT, wT);
              break;
            case 1:
              this._point = 2;
              break;
            case 2:
              this._point = 3, RT(this, FT(this, NT = BT(this, TT, wT)), NT);
              break;
            default:
              RT(this, this._t0, NT = BT(this, TT, wT))
          }
          this._x0 = this._x1, this._x1 = TT, this._y0 = this._y1, this._y1 = wT, this._t0 = NT
        }
      }
    }, (AT.prototype = Object.create(ST.prototype)).point = function(TT, wT) {
      ST.prototype.point.call(this, wT, TT)
    }, DT.prototype = {
      moveTo: function(TT, wT) {
        this._context.moveTo(wT, TT)
      },
      closePath: function() {
        this._context.closePath()
      },
      lineTo: function(TT, wT) {
        this._context.lineTo(wT, TT)
      },
      bezierCurveTo: function(TT, wT, NT, dT, yT, rT) {
        this._context.bezierCurveTo(wT, TT, dT, NT, rT, yT)
      }
    }, MT.prototype = {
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
        var TT = this._x,
          wT = this._y,
          NT = TT.length;
        if (NT)
          if (this._line ? this._context.lineTo(TT[0], wT[0]) : this._context.moveTo(TT[0], wT[0]), 2 === NT) this._context.lineTo(TT[1], wT[1]);
          else
            for (var dT = uT(TT), yT = uT(wT), rT = 0, xT = 1; xT < NT; ++rT, ++xT) this._context.bezierCurveTo(dT[0][rT], yT[0][rT], dT[1][rT], yT[1][rT], TT[xT], wT[xT]);
        (this._line || 0 !== this._line && 1 === NT) && this._context.closePath(), this._line = 1 - this._line, this._x = this._y = null
      },
      point: function(TT, wT) {
        this._x.push(+TT), this._y.push(+wT)
      }
    }, fT.prototype = {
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
      point: function(TT, wT) {
        switch (TT = +TT, wT = +wT, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(TT, wT) : this._context.moveTo(TT, wT);
            break;
          case 1:
            this._point = 2;
          default:
            if (this._t <= 0) this._context.lineTo(this._x, wT), this._context.lineTo(TT, wT);
            else {
              var NT = this._x * (1 - this._t) + TT * this._t;
              this._context.lineTo(NT, this._y), this._context.lineTo(NT, wT)
            }
        }
        this._x = TT, this._y = wT
      }
    };
    var kT = NT(8595),
      XT = NT(8496),
      UT = NT(8498);

    function lT(TT) {
      return TT[0]
    }

    function bT(TT) {
      return TT[1]
    }

    function gT(TT, wT) {
      var NT = (0, XT.e)(!0),
        dT = null,
        yT = mT,
        rT = null,
        xT = (0, UT.b)(YT);

      function YT(YT) {
        var GT, oT, VT, hT = (YT = (0, kT.e)(YT)).length,
          mT = !1;
        for (null == dT && (rT = yT(VT = xT())), GT = 0; GT <= hT; ++GT) !(GT < hT && NT(oT = YT[GT], GT, YT)) === mT && ((mT = !mT) ? rT.lineStart() : rT.lineEnd()), mT && rT.point(+TT(oT, GT, YT), +wT(oT, GT, YT));
        if (VT) return rT = null, VT + "" || null
      }
      return TT = "function" === typeof TT ? TT : void 0 === TT ? lT : (0, XT.e)(TT), wT = "function" === typeof wT ? wT : void 0 === wT ? bT : (0, XT.e)(wT), YT.x = function(wT) {
        return arguments.length ? (TT = "function" === typeof wT ? wT : (0, XT.e)(+wT), YT) : TT
      }, YT.y = function(TT) {
        return arguments.length ? (wT = "function" === typeof TT ? TT : (0, XT.e)(+TT), YT) : wT
      }, YT.defined = function(TT) {
        return arguments.length ? (NT = "function" === typeof TT ? TT : (0, XT.e)(!!TT), YT) : NT
      }, YT.curve = function(TT) {
        return arguments.length ? (yT = TT, null != dT && (rT = yT(dT)), YT) : yT
      }, YT.context = function(TT) {
        return arguments.length ? (null == TT ? dT = rT = null : rT = yT(dT = TT), YT) : dT
      }, YT
    }

    function eT(TT, wT, NT) {
      var dT = null,
        yT = (0, XT.e)(!0),
        rT = null,
        xT = mT,
        YT = null,
        GT = (0, UT.b)(oT);

      function oT(oT) {
        var VT, hT, mT, WT, BT, FT = (oT = (0, kT.e)(oT)).length,
          RT = !1,
          ST = new Array(FT),
          AT = new Array(FT);
        for (null == rT && (YT = xT(BT = GT())), VT = 0; VT <= FT; ++VT) {
          if (!(VT < FT && yT(WT = oT[VT], VT, oT)) === RT)
            if (RT = !RT) hT = VT, YT.areaStart(), YT.lineStart();
            else {
              for (YT.lineEnd(), YT.lineStart(), mT = VT - 1; mT >= hT; --mT) YT.point(ST[mT], AT[mT]);
              YT.lineEnd(), YT.areaEnd()
            } RT && (ST[VT] = +TT(WT, VT, oT), AT[VT] = +wT(WT, VT, oT), YT.point(dT ? +dT(WT, VT, oT) : ST[VT], NT ? +NT(WT, VT, oT) : AT[VT]))
        }
        if (BT) return YT = null, BT + "" || null
      }

      function VT() {
        return gT().defined(yT).curve(xT).context(rT)
      }
      return TT = "function" === typeof TT ? TT : void 0 === TT ? lT : (0, XT.e)(+TT), wT = "function" === typeof wT ? wT : void 0 === wT ? (0, XT.e)(0) : (0, XT.e)(+wT), NT = "function" === typeof NT ? NT : void 0 === NT ? bT : (0, XT.e)(+NT), oT.x = function(wT) {
        return arguments.length ? (TT = "function" === typeof wT ? wT : (0, XT.e)(+wT), dT = null, oT) : TT
      }, oT.x0 = function(wT) {
        return arguments.length ? (TT = "function" === typeof wT ? wT : (0, XT.e)(+wT), oT) : TT
      }, oT.x1 = function(TT) {
        return arguments.length ? (dT = null == TT ? null : "function" === typeof TT ? TT : (0, XT.e)(+TT), oT) : dT
      }, oT.y = function(TT) {
        return arguments.length ? (wT = "function" === typeof TT ? TT : (0, XT.e)(+TT), NT = null, oT) : wT
      }, oT.y0 = function(TT) {
        return arguments.length ? (wT = "function" === typeof TT ? TT : (0, XT.e)(+TT), oT) : wT
      }, oT.y1 = function(TT) {
        return arguments.length ? (NT = null == TT ? null : "function" === typeof TT ? TT : (0, XT.e)(+TT), oT) : NT
      }, oT.lineX0 = oT.lineY0 = function() {
        return VT().x(TT).y(wT)
      }, oT.lineY1 = function() {
        return VT().x(TT).y(NT)
      }, oT.lineX1 = function() {
        return VT().x(dT).y(wT)
      }, oT.defined = function(TT) {
        return arguments.length ? (yT = "function" === typeof TT ? TT : (0, XT.e)(!!TT), oT) : yT
      }, oT.curve = function(TT) {
        return arguments.length ? (xT = TT, null != rT && (YT = xT(rT)), oT) : xT
      }, oT.context = function(TT) {
        return arguments.length ? (null == TT ? rT = YT = null : YT = xT(rT = TT), oT) : rT
      }, oT
    }
    var LT = NT(8451),
      ET = NT.n(LT),
      iT = NT(7698),
      cT = NT.n(iT),
      KT = NT(7505),
      jT = NT(7871),
      PT = NT(7848),
      qT = NT(7602);

    function zT(TT) {
      return zT = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(TT) {
        return typeof TT
      } : function(TT) {
        return TT && "function" == typeof Symbol && TT.constructor === Symbol && TT !== Symbol.prototype ? "symbol" : typeof TT
      }, zT(TT)
    }

    function sT() {
      return sT = Object.assign ? Object.assign.bind() : function(TT) {
        for (var wT = 1; wT < arguments.length; wT++) {
          var NT = arguments[wT];
          for (var dT in NT) Object.prototype.hasOwnProperty.call(NT, dT) && (TT[dT] = NT[dT])
        }
        return TT
      }, sT.apply(this, arguments)
    }

    function aT(TT, wT) {
      var NT = Object.keys(TT);
      if (Object.getOwnPropertySymbols) {
        var dT = Object.getOwnPropertySymbols(TT);
        wT && (dT = dT.filter((function(wT) {
          return Object.getOwnPropertyDescriptor(TT, wT).enumerable
        }))), NT.push.apply(NT, dT)
      }
      return NT
    }

    function pT(TT) {
      for (var wT = 1; wT < arguments.length; wT++) {
        var NT = null != arguments[wT] ? arguments[wT] : {};
        wT % 2 ? aT(Object(NT), !0).forEach((function(wT) {
          nT(TT, wT, NT[wT])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(TT, Object.getOwnPropertyDescriptors(NT)) : aT(Object(NT)).forEach((function(wT) {
          Object.defineProperty(TT, wT, Object.getOwnPropertyDescriptor(NT, wT))
        }))
      }
      return TT
    }

    function nT(TT, wT, NT) {
      return (wT = function(TT) {
        var wT = function(TT, wT) {
          if ("object" != zT(TT) || !TT) return TT;
          var NT = TT[Symbol.toPrimitive];
          if (void 0 !== NT) {
            var dT = NT.call(TT, wT || "default");
            if ("object" != zT(dT)) return dT;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === wT ? String : Number)(TT)
        }(TT, "string");
        return "symbol" == zT(wT) ? wT : wT + ""
      }(wT)) in TT ? Object.defineProperty(TT, wT, {
        value: NT,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : TT[wT] = NT, TT
    }
    var vT = {
        curveBasisClosed: function(TT) {
          return new YT(TT)
        },
        curveBasisOpen: function(TT) {
          return new GT(TT)
        },
        curveBasis: function(TT) {
          return new xT(TT)
        },
        curveBumpX: function(TT) {
          return new oT(TT, !0)
        },
        curveBumpY: function(TT) {
          return new oT(TT, !1)
        },
        curveLinearClosed: function(TT) {
          return new VT(TT)
        },
        curveLinear: mT,
        curveMonotoneX: function(TT) {
          return new ST(TT)
        },
        curveMonotoneY: function(TT) {
          return new AT(TT)
        },
        curveNatural: function(TT) {
          return new MT(TT)
        },
        curveStep: function(TT) {
          return new fT(TT, .5)
        },
        curveStepAfter: function(TT) {
          return new fT(TT, 1)
        },
        curveStepBefore: function(TT) {
          return new fT(TT, 0)
        }
      },
      JT = function(TT) {
        return TT.x === +TT.x && TT.y === +TT.y
      },
      OT = function(TT) {
        return TT.x
      },
      CT = function(TT) {
        return TT.y
      },
      ZT = function(TT) {
        var wT, NT = TT.type,
          dT = void 0 === NT ? "linear" : NT,
          yT = TT.points,
          rT = void 0 === yT ? [] : yT,
          xT = TT.baseLine,
          YT = TT.layout,
          GT = TT.connectNulls,
          oT = void 0 !== GT && GT,
          VT = function(TT, wT) {
            if (cT()(TT)) return TT;
            var NT = "curve".concat(ET()(TT));
            return "curveMonotone" !== NT && "curveBump" !== NT || !wT ? vT[NT] || mT : vT["".concat(NT).concat("vertical" === wT ? "Y" : "X")]
          }(dT, YT),
          hT = oT ? rT.filter((function(TT) {
            return JT(TT)
          })) : rT;
        if (Array.isArray(xT)) {
          var WT = oT ? xT.filter((function(TT) {
              return JT(TT)
            })) : xT,
            BT = hT.map((function(TT, wT) {
              return pT(pT({}, TT), {}, {
                base: WT[wT]
              })
            }));
          return (wT = "vertical" === YT ? eT().y(CT).x1(OT).x0((function(TT) {
            return TT.base.x
          })) : eT().x(OT).y1(CT).y0((function(TT) {
            return TT.base.y
          }))).defined(JT).curve(VT), wT(BT)
        }
        return (wT = "vertical" === YT && (0, qT.x)(xT) ? eT().y(CT).x1(OT).x0(xT) : (0, qT.x)(xT) ? eT().x(OT).y1(CT).y0(xT) : gT().x(OT).y(CT)).defined(JT).curve(VT), wT(hT)
      },
      IT = function(TT) {
        var wT = TT.className,
          NT = TT.points,
          yT = TT.path,
          rT = TT.pathRef;
        if ((!NT || !NT.length) && !yT) return null;
        var xT = NT && NT.length ? ZT(TT) : yT;
        return dT.createElement("path", sT({}, (0, PT.e)(TT, !1), (0, jT.q)(TT), {
          className: (0, KT.c)("recharts-curve", wT),
          d: xT,
          ref: rT
        }))
      }
  },
  8505: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => GT
    });
    var dT = NT(78),
      yT = NT(7505),
      rT = NT(7871),
      xT = NT(7848);

    function YT() {
      return YT = Object.assign ? Object.assign.bind() : function(TT) {
        for (var wT = 1; wT < arguments.length; wT++) {
          var NT = arguments[wT];
          for (var dT in NT) Object.prototype.hasOwnProperty.call(NT, dT) && (TT[dT] = NT[dT])
        }
        return TT
      }, YT.apply(this, arguments)
    }
    var GT = function(TT) {
      var wT = TT.cx,
        NT = TT.cy,
        GT = TT.r,
        oT = TT.className,
        VT = (0, yT.c)("recharts-dot", oT);
      return wT === +wT && NT === +NT && GT === +GT ? dT.createElement("circle", YT({}, (0, xT.e)(TT, !1), (0, rT.q)(TT), {
        className: VT,
        cx: wT,
        cy: NT,
        r: GT
      })) : null
    }
  },
  8511: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => ST,
      d: () => FT
    });
    var dT = NT(78),
      yT = NT(7505),
      rT = NT(8515),
      xT = NT(7848);

    function YT(TT) {
      return YT = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(TT) {
        return typeof TT
      } : function(TT) {
        return TT && "function" == typeof Symbol && TT.constructor === Symbol && TT !== Symbol.prototype ? "symbol" : typeof TT
      }, YT(TT)
    }

    function GT() {
      return GT = Object.assign ? Object.assign.bind() : function(TT) {
        for (var wT = 1; wT < arguments.length; wT++) {
          var NT = arguments[wT];
          for (var dT in NT) Object.prototype.hasOwnProperty.call(NT, dT) && (TT[dT] = NT[dT])
        }
        return TT
      }, GT.apply(this, arguments)
    }

    function oT(TT, wT) {
      return function(TT) {
        if (Array.isArray(TT)) return TT
      }(TT) || function(TT, wT) {
        var NT = null == TT ? null : "undefined" != typeof Symbol && TT[Symbol.iterator] || TT["@@iterator"];
        if (null != NT) {
          var dT, yT, rT, xT, YT = [],
            GT = !0,
            oT = !1;
          try {
            if (rT = (NT = NT.call(TT)).next, 0 === wT) {
              if (Object(NT) !== NT) return;
              GT = !1
            } else
              for (; !(GT = (dT = rT.call(NT)).done) && (YT.push(dT.value), YT.length !== wT); GT = !0);
          } catch (TT) {
            oT = !0, yT = TT
          } finally {
            try {
              if (!GT && null != NT.return && (xT = NT.return(), Object(xT) !== xT)) return
            } finally {
              if (oT) throw yT
            }
          }
          return YT
        }
      }(TT, wT) || function(TT, wT) {
        if (!TT) return;
        if ("string" === typeof TT) return VT(TT, wT);
        var NT = Object.prototype.toString.call(TT).slice(8, -1);
        "Object" === NT && TT.constructor && (NT = TT.constructor.name);
        if ("Map" === NT || "Set" === NT) return Array.from(TT);
        if ("Arguments" === NT || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(NT)) return VT(TT, wT)
      }(TT, wT) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function VT(TT, wT) {
      (null == wT || wT > TT.length) && (wT = TT.length);
      for (var NT = 0, dT = new Array(wT); NT < wT; NT++) dT[NT] = TT[NT];
      return dT
    }

    function hT(TT, wT) {
      var NT = Object.keys(TT);
      if (Object.getOwnPropertySymbols) {
        var dT = Object.getOwnPropertySymbols(TT);
        wT && (dT = dT.filter((function(wT) {
          return Object.getOwnPropertyDescriptor(TT, wT).enumerable
        }))), NT.push.apply(NT, dT)
      }
      return NT
    }

    function mT(TT) {
      for (var wT = 1; wT < arguments.length; wT++) {
        var NT = null != arguments[wT] ? arguments[wT] : {};
        wT % 2 ? hT(Object(NT), !0).forEach((function(wT) {
          WT(TT, wT, NT[wT])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(TT, Object.getOwnPropertyDescriptors(NT)) : hT(Object(NT)).forEach((function(wT) {
          Object.defineProperty(TT, wT, Object.getOwnPropertyDescriptor(NT, wT))
        }))
      }
      return TT
    }

    function WT(TT, wT, NT) {
      return (wT = function(TT) {
        var wT = function(TT, wT) {
          if ("object" != YT(TT) || !TT) return TT;
          var NT = TT[Symbol.toPrimitive];
          if (void 0 !== NT) {
            var dT = NT.call(TT, wT || "default");
            if ("object" != YT(dT)) return dT;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === wT ? String : Number)(TT)
        }(TT, "string");
        return "symbol" == YT(wT) ? wT : wT + ""
      }(wT)) in TT ? Object.defineProperty(TT, wT, {
        value: NT,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : TT[wT] = NT, TT
    }
    var BT = function(TT, wT, NT, dT, yT) {
        var rT, xT = Math.min(Math.abs(NT) / 2, Math.abs(dT) / 2),
          YT = dT >= 0 ? 1 : -1,
          GT = NT >= 0 ? 1 : -1,
          oT = dT >= 0 && NT >= 0 || dT < 0 && NT < 0 ? 1 : 0;
        if (xT > 0 && yT instanceof Array) {
          for (var VT = [0, 0, 0, 0], hT = 0; hT < 4; hT++) VT[hT] = yT[hT] > xT ? xT : yT[hT];
          rT = "M".concat(TT, ",").concat(wT + YT * VT[0]), VT[0] > 0 && (rT += "A ".concat(VT[0], ",").concat(VT[0], ",0,0,").concat(oT, ",").concat(TT + GT * VT[0], ",").concat(wT)), rT += "L ".concat(TT + NT - GT * VT[1], ",").concat(wT), VT[1] > 0 && (rT += "A ".concat(VT[1], ",").concat(VT[1], ",0,0,").concat(oT, ",\n        ").concat(TT + NT, ",").concat(wT + YT * VT[1])), rT += "L ".concat(TT + NT, ",").concat(wT + dT - YT * VT[2]), VT[2] > 0 && (rT += "A ".concat(VT[2], ",").concat(VT[2], ",0,0,").concat(oT, ",\n        ").concat(TT + NT - GT * VT[2], ",").concat(wT + dT)), rT += "L ".concat(TT + GT * VT[3], ",").concat(wT + dT), VT[3] > 0 && (rT += "A ".concat(VT[3], ",").concat(VT[3], ",0,0,").concat(oT, ",\n        ").concat(TT, ",").concat(wT + dT - YT * VT[3])), rT += "Z"
        } else if (xT > 0 && yT === +yT && yT > 0) {
          var mT = Math.min(xT, yT);
          rT = "M ".concat(TT, ",").concat(wT + YT * mT, "\n            A ").concat(mT, ",").concat(mT, ",0,0,").concat(oT, ",").concat(TT + GT * mT, ",").concat(wT, "\n            L ").concat(TT + NT - GT * mT, ",").concat(wT, "\n            A ").concat(mT, ",").concat(mT, ",0,0,").concat(oT, ",").concat(TT + NT, ",").concat(wT + YT * mT, "\n            L ").concat(TT + NT, ",").concat(wT + dT - YT * mT, "\n            A ").concat(mT, ",").concat(mT, ",0,0,").concat(oT, ",").concat(TT + NT - GT * mT, ",").concat(wT + dT, "\n            L ").concat(TT + GT * mT, ",").concat(wT + dT, "\n            A ").concat(mT, ",").concat(mT, ",0,0,").concat(oT, ",").concat(TT, ",").concat(wT + dT - YT * mT, " Z")
        } else rT = "M ".concat(TT, ",").concat(wT, " h ").concat(NT, " v ").concat(dT, " h ").concat(-NT, " Z");
        return rT
      },
      FT = function(TT, wT) {
        if (!TT || !wT) return !1;
        var NT = TT.x,
          dT = TT.y,
          yT = wT.x,
          rT = wT.y,
          xT = wT.width,
          YT = wT.height;
        if (Math.abs(xT) > 0 && Math.abs(YT) > 0) {
          var GT = Math.min(yT, yT + xT),
            oT = Math.max(yT, yT + xT),
            VT = Math.min(rT, rT + YT),
            hT = Math.max(rT, rT + YT);
          return NT >= GT && NT <= oT && dT >= VT && dT <= hT
        }
        return !1
      },
      RT = {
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
      ST = function(TT) {
        var wT = mT(mT({}, RT), TT),
          NT = (0, dT.useRef)(),
          YT = oT((0, dT.useState)(-1), 2),
          VT = YT[0],
          hT = YT[1];
        (0, dT.useEffect)((function() {
          if (NT.current && NT.current.getTotalLength) try {
            var TT = NT.current.getTotalLength();
            TT && hT(TT)
          } catch (wT) {}
        }), []);
        var WT = wT.x,
          FT = wT.y,
          ST = wT.width,
          AT = wT.height,
          DT = wT.radius,
          MT = wT.className,
          uT = wT.animationEasing,
          fT = wT.animationDuration,
          kT = wT.animationBegin,
          XT = wT.isAnimationActive,
          UT = wT.isUpdateAnimationActive;
        if (WT !== +WT || FT !== +FT || ST !== +ST || AT !== +AT || 0 === ST || 0 === AT) return null;
        var lT = (0, yT.c)("recharts-rectangle", MT);
        return UT ? dT.createElement(rT.d, {
          canBegin: VT > 0,
          from: {
            width: ST,
            height: AT,
            x: WT,
            y: FT
          },
          to: {
            width: ST,
            height: AT,
            x: WT,
            y: FT
          },
          duration: fT,
          animationEasing: uT,
          isActive: UT
        }, (function(TT) {
          var yT = TT.width,
            YT = TT.height,
            oT = TT.x,
            hT = TT.y;
          return dT.createElement(rT.d, {
            canBegin: VT > 0,
            from: "0px ".concat(-1 === VT ? 1 : VT, "px"),
            to: "".concat(VT, "px 0px"),
            attributeName: "strokeDasharray",
            Jh: kT,
            duration: fT,
            isActive: XT,
            easing: uT
          }, dT.createElement("path", GT({}, (0, xT.e)(wT, !0), {
            className: lT,
            d: BT(oT, hT, yT, YT, DT),
            ref: NT
          })))
        })) : dT.createElement("path", GT({}, (0, xT.e)(wT, !0), {
          className: lT,
          d: BT(WT, FT, ST, AT, DT)
        }))
      }
  },
  8685: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => RT
    });
    var dT = NT(78),
      yT = NT(7505),
      rT = NT(7848),
      xT = NT(8604),
      YT = NT(7602);

    function GT(TT) {
      return GT = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(TT) {
        return typeof TT
      } : function(TT) {
        return TT && "function" == typeof Symbol && TT.constructor === Symbol && TT !== Symbol.prototype ? "symbol" : typeof TT
      }, GT(TT)
    }

    function oT() {
      return oT = Object.assign ? Object.assign.bind() : function(TT) {
        for (var wT = 1; wT < arguments.length; wT++) {
          var NT = arguments[wT];
          for (var dT in NT) Object.prototype.hasOwnProperty.call(NT, dT) && (TT[dT] = NT[dT])
        }
        return TT
      }, oT.apply(this, arguments)
    }

    function VT(TT, wT) {
      var NT = Object.keys(TT);
      if (Object.getOwnPropertySymbols) {
        var dT = Object.getOwnPropertySymbols(TT);
        wT && (dT = dT.filter((function(wT) {
          return Object.getOwnPropertyDescriptor(TT, wT).enumerable
        }))), NT.push.apply(NT, dT)
      }
      return NT
    }

    function hT(TT) {
      for (var wT = 1; wT < arguments.length; wT++) {
        var NT = null != arguments[wT] ? arguments[wT] : {};
        wT % 2 ? VT(Object(NT), !0).forEach((function(wT) {
          mT(TT, wT, NT[wT])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(TT, Object.getOwnPropertyDescriptors(NT)) : VT(Object(NT)).forEach((function(wT) {
          Object.defineProperty(TT, wT, Object.getOwnPropertyDescriptor(NT, wT))
        }))
      }
      return TT
    }

    function mT(TT, wT, NT) {
      return (wT = function(TT) {
        var wT = function(TT, wT) {
          if ("object" != GT(TT) || !TT) return TT;
          var NT = TT[Symbol.toPrimitive];
          if (void 0 !== NT) {
            var dT = NT.call(TT, wT || "default");
            if ("object" != GT(dT)) return dT;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === wT ? String : Number)(TT)
        }(TT, "string");
        return "symbol" == GT(wT) ? wT : wT + ""
      }(wT)) in TT ? Object.defineProperty(TT, wT, {
        value: NT,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : TT[wT] = NT, TT
    }
    var WT = function(TT) {
        var wT = TT.cx,
          NT = TT.cy,
          dT = TT.radius,
          yT = TT.angle,
          rT = TT.sign,
          YT = TT.isExternal,
          GT = TT.cornerRadius,
          oT = TT.cornerIsExternal,
          VT = GT * (YT ? 1 : -1) + dT,
          hT = Math.asin(GT / VT) / xT.e,
          mT = oT ? yT : yT + rT * hT,
          WT = oT ? yT - rT * hT : yT;
        return {
          center: (0, xT.h)(wT, NT, VT, mT),
          circleTangency: (0, xT.h)(wT, NT, dT, mT),
          lineTangency: (0, xT.h)(wT, NT, VT * Math.cos(hT * xT.e), WT),
          Lh: hT
        }
      },
      BT = function(TT) {
        var wT = TT.cx,
          NT = TT.cy,
          dT = TT.innerRadius,
          yT = TT.outerRadius,
          rT = TT.startAngle,
          GT = function(TT, wT) {
            return (0, YT.F)(wT - TT) * Math.min(Math.abs(wT - TT), 359.999)
          }(rT, TT.endAngle),
          oT = rT + GT,
          VT = (0, xT.h)(wT, NT, yT, rT),
          hT = (0, xT.h)(wT, NT, yT, oT),
          mT = "M ".concat(VT.x, ",").concat(VT.y, "\n    A ").concat(yT, ",").concat(yT, ",0,\n    ").concat(+(Math.abs(GT) > 180), ",").concat(+(rT > oT), ",\n    ").concat(hT.x, ",").concat(hT.y, "\n  ");
        if (dT > 0) {
          var WT = (0, xT.h)(wT, NT, dT, rT),
            BT = (0, xT.h)(wT, NT, dT, oT);
          mT += "L ".concat(BT.x, ",").concat(BT.y, "\n            A ").concat(dT, ",").concat(dT, ",0,\n            ").concat(+(Math.abs(GT) > 180), ",").concat(+(rT <= oT), ",\n            ").concat(WT.x, ",").concat(WT.y, " Z")
        } else mT += "L ".concat(wT, ",").concat(NT, " Z");
        return mT
      },
      FT = {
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
      RT = function(TT) {
        var wT = hT(hT({}, FT), TT),
          NT = wT.cx,
          xT = wT.cy,
          GT = wT.innerRadius,
          VT = wT.outerRadius,
          mT = wT.cornerRadius,
          RT = wT.forceCornerRadius,
          ST = wT.cornerIsExternal,
          AT = wT.startAngle,
          DT = wT.endAngle,
          MT = wT.className;
        if (VT < GT || AT === DT) return null;
        var uT, fT = (0, yT.c)("recharts-sector", MT),
          kT = VT - GT,
          XT = (0, YT.o)(mT, kT, 0, !0);
        return uT = XT > 0 && Math.abs(AT - DT) < 360 ? function(TT) {
          var wT = TT.cx,
            NT = TT.cy,
            dT = TT.innerRadius,
            yT = TT.outerRadius,
            rT = TT.cornerRadius,
            xT = TT.forceCornerRadius,
            GT = TT.cornerIsExternal,
            oT = TT.startAngle,
            VT = TT.endAngle,
            hT = (0, YT.F)(VT - oT),
            mT = WT({
              cx: wT,
              cy: NT,
              radius: yT,
              angle: oT,
              sign: hT,
              cornerRadius: rT,
              cornerIsExternal: GT
            }),
            FT = mT.circleTangency,
            RT = mT.lineTangency,
            ST = mT.Lh,
            AT = WT({
              cx: wT,
              cy: NT,
              radius: yT,
              angle: VT,
              sign: -hT,
              cornerRadius: rT,
              cornerIsExternal: GT
            }),
            DT = AT.circleTangency,
            MT = AT.lineTangency,
            uT = AT.Lh,
            fT = GT ? Math.abs(oT - VT) : Math.abs(oT - VT) - ST - uT;
          if (fT < 0) return xT ? "M ".concat(RT.x, ",").concat(RT.y, "\n        a").concat(rT, ",").concat(rT, ",0,0,1,").concat(2 * rT, ",0\n        a").concat(rT, ",").concat(rT, ",0,0,1,").concat(2 * -rT, ",0\n      ") : BT({
            cx: wT,
            cy: NT,
            innerRadius: dT,
            outerRadius: yT,
            startAngle: oT,
            endAngle: VT
          });
          var kT = "M ".concat(RT.x, ",").concat(RT.y, "\n    A").concat(rT, ",").concat(rT, ",0,0,").concat(+(hT < 0), ",").concat(FT.x, ",").concat(FT.y, "\n    A").concat(yT, ",").concat(yT, ",0,").concat(+(fT > 180), ",").concat(+(hT < 0), ",").concat(DT.x, ",").concat(DT.y, "\n    A").concat(rT, ",").concat(rT, ",0,0,").concat(+(hT < 0), ",").concat(MT.x, ",").concat(MT.y, "\n  ");
          if (dT > 0) {
            var XT = WT({
                cx: wT,
                cy: NT,
                radius: dT,
                angle: oT,
                sign: hT,
                isExternal: !0,
                cornerRadius: rT,
                cornerIsExternal: GT
              }),
              UT = XT.circleTangency,
              lT = XT.lineTangency,
              bT = XT.Lh,
              gT = WT({
                cx: wT,
                cy: NT,
                radius: dT,
                angle: VT,
                sign: -hT,
                isExternal: !0,
                cornerRadius: rT,
                cornerIsExternal: GT
              }),
              eT = gT.circleTangency,
              LT = gT.lineTangency,
              ET = gT.Lh,
              iT = GT ? Math.abs(oT - VT) : Math.abs(oT - VT) - bT - ET;
            if (iT < 0 && 0 === rT) return "".concat(kT, "L").concat(wT, ",").concat(NT, "Z");
            kT += "L".concat(LT.x, ",").concat(LT.y, "\n      A").concat(rT, ",").concat(rT, ",0,0,").concat(+(hT < 0), ",").concat(eT.x, ",").concat(eT.y, "\n      A").concat(dT, ",").concat(dT, ",0,").concat(+(iT > 180), ",").concat(+(hT > 0), ",").concat(UT.x, ",").concat(UT.y, "\n      A").concat(rT, ",").concat(rT, ",0,0,").concat(+(hT < 0), ",").concat(lT.x, ",").concat(lT.y, "Z")
          } else kT += "L".concat(wT, ",").concat(NT, "Z");
          return kT
        }({
          cx: NT,
          cy: xT,
          innerRadius: GT,
          outerRadius: VT,
          cornerRadius: Math.min(XT, kT / 2),
          forceCornerRadius: RT,
          cornerIsExternal: ST,
          startAngle: AT,
          endAngle: DT
        }) : BT({
          cx: NT,
          cy: xT,
          innerRadius: GT,
          outerRadius: VT,
          startAngle: AT,
          endAngle: DT
        }), dT.createElement("path", oT({}, (0, rT.e)(wT, !0), {
          className: fT,
          d: uT,
          role: "img"
        }))
      }
  },
  8448: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => pT
    });
    var dT = NT(78),
      yT = NT(8451),
      rT = NT.n(yT);
    Math.abs, Math.atan2;
    const xT = Math.cos,
      YT = (Math.max, Math.min, Math.sin),
      GT = Math.sqrt,
      oT = Math.PI,
      VT = 2 * oT;
    const hT = {
        draw(TT, wT) {
          const NT = GT(wT / oT);
          TT.moveTo(NT, 0), TT.arc(0, 0, NT, 0, VT)
        }
      },
      mT = {
        draw(TT, wT) {
          const NT = GT(wT / 5) / 2;
          TT.moveTo(-3 * NT, -NT), TT.lineTo(-NT, -NT), TT.lineTo(-NT, -3 * NT), TT.lineTo(NT, -3 * NT), TT.lineTo(NT, -NT), TT.lineTo(3 * NT, -NT), TT.lineTo(3 * NT, NT), TT.lineTo(NT, NT), TT.lineTo(NT, 3 * NT), TT.lineTo(-NT, 3 * NT), TT.lineTo(-NT, NT), TT.lineTo(-3 * NT, NT), TT.closePath()
        }
      },
      WT = GT(1 / 3),
      BT = 2 * WT,
      FT = {
        draw(TT, wT) {
          const NT = GT(wT / BT),
            dT = NT * WT;
          TT.moveTo(0, -NT), TT.lineTo(dT, 0), TT.lineTo(0, NT), TT.lineTo(-dT, 0), TT.closePath()
        }
      },
      RT = {
        draw(TT, wT) {
          const NT = GT(wT),
            dT = -NT / 2;
          TT.rect(dT, dT, NT, NT)
        }
      },
      ST = YT(oT / 10) / YT(7 * oT / 10),
      AT = YT(VT / 10) * ST,
      DT = -xT(VT / 10) * ST,
      MT = {
        draw(TT, wT) {
          const NT = GT(.8908130915292852 * wT),
            dT = AT * NT,
            yT = DT * NT;
          TT.moveTo(0, -NT), TT.lineTo(dT, yT);
          for (let rT = 1; rT < 5; ++rT) {
            const wT = VT * rT / 5,
              GT = xT(wT),
              oT = YT(wT);
            TT.lineTo(oT * NT, -GT * NT), TT.lineTo(GT * dT - oT * yT, oT * dT + GT * yT)
          }
          TT.closePath()
        }
      },
      uT = GT(3),
      fT = {
        draw(TT, wT) {
          const NT = -GT(wT / (3 * uT));
          TT.moveTo(0, 2 * NT), TT.lineTo(-uT * NT, -NT), TT.lineTo(uT * NT, -NT), TT.closePath()
        }
      },
      kT = -.5,
      XT = GT(3) / 2,
      UT = 1 / GT(12),
      lT = 3 * (UT / 2 + 1),
      bT = {
        draw(TT, wT) {
          const NT = GT(wT / lT),
            dT = NT / 2,
            yT = NT * UT,
            rT = dT,
            xT = NT * UT + NT,
            YT = -rT,
            oT = xT;
          TT.moveTo(dT, yT), TT.lineTo(rT, xT), TT.lineTo(YT, oT), TT.lineTo(kT * dT - XT * yT, XT * dT + kT * yT), TT.lineTo(kT * rT - XT * xT, XT * rT + kT * xT), TT.lineTo(kT * YT - XT * oT, XT * YT + kT * oT), TT.lineTo(kT * dT + XT * yT, kT * yT - XT * dT), TT.lineTo(kT * rT + XT * xT, kT * xT - XT * rT), TT.lineTo(kT * YT + XT * oT, kT * oT - XT * YT), TT.closePath()
        }
      };
    var gT = NT(8496),
      eT = NT(8498);
    GT(3), GT(3);
    var LT = NT(7505),
      ET = NT(7848);

    function iT(TT) {
      return iT = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(TT) {
        return typeof TT
      } : function(TT) {
        return TT && "function" == typeof Symbol && TT.constructor === Symbol && TT !== Symbol.prototype ? "symbol" : typeof TT
      }, iT(TT)
    }
    var cT = ["type", "size", "sizeType"];

    function KT() {
      return KT = Object.assign ? Object.assign.bind() : function(TT) {
        for (var wT = 1; wT < arguments.length; wT++) {
          var NT = arguments[wT];
          for (var dT in NT) Object.prototype.hasOwnProperty.call(NT, dT) && (TT[dT] = NT[dT])
        }
        return TT
      }, KT.apply(this, arguments)
    }

    function jT(TT, wT) {
      var NT = Object.keys(TT);
      if (Object.getOwnPropertySymbols) {
        var dT = Object.getOwnPropertySymbols(TT);
        wT && (dT = dT.filter((function(wT) {
          return Object.getOwnPropertyDescriptor(TT, wT).enumerable
        }))), NT.push.apply(NT, dT)
      }
      return NT
    }

    function PT(TT) {
      for (var wT = 1; wT < arguments.length; wT++) {
        var NT = null != arguments[wT] ? arguments[wT] : {};
        wT % 2 ? jT(Object(NT), !0).forEach((function(wT) {
          qT(TT, wT, NT[wT])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(TT, Object.getOwnPropertyDescriptors(NT)) : jT(Object(NT)).forEach((function(wT) {
          Object.defineProperty(TT, wT, Object.getOwnPropertyDescriptor(NT, wT))
        }))
      }
      return TT
    }

    function qT(TT, wT, NT) {
      return (wT = function(TT) {
        var wT = function(TT, wT) {
          if ("object" != iT(TT) || !TT) return TT;
          var NT = TT[Symbol.toPrimitive];
          if (void 0 !== NT) {
            var dT = NT.call(TT, wT || "default");
            if ("object" != iT(dT)) return dT;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === wT ? String : Number)(TT)
        }(TT, "string");
        return "symbol" == iT(wT) ? wT : wT + ""
      }(wT)) in TT ? Object.defineProperty(TT, wT, {
        value: NT,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : TT[wT] = NT, TT
    }

    function zT(TT, wT) {
      if (null == TT) return {};
      var NT, dT, yT = function(TT, wT) {
        if (null == TT) return {};
        var NT = {};
        for (var dT in TT)
          if (Object.prototype.hasOwnProperty.call(TT, dT)) {
            if (wT.indexOf(dT) >= 0) continue;
            NT[dT] = TT[dT]
          } return NT
      }(TT, wT);
      if (Object.getOwnPropertySymbols) {
        var rT = Object.getOwnPropertySymbols(TT);
        for (dT = 0; dT < rT.length; dT++) NT = rT[dT], wT.indexOf(NT) >= 0 || Object.prototype.propertyIsEnumerable.call(TT, NT) && (yT[NT] = TT[NT])
      }
      return yT
    }
    var sT = {
        symbolCircle: hT,
        symbolCross: mT,
        symbolDiamond: FT,
        symbolSquare: RT,
        symbolStar: MT,
        symbolTriangle: fT,
        symbolWye: bT
      },
      aT = Math.PI / 180,
      pT = function(TT) {
        var wT = TT.type,
          NT = void 0 === wT ? "circle" : wT,
          yT = TT.size,
          xT = void 0 === yT ? 64 : yT,
          YT = TT.sizeType,
          GT = void 0 === YT ? "area" : YT,
          oT = PT(PT({}, zT(TT, cT)), {}, {
            type: NT,
            size: xT,
            sizeType: GT
          }),
          VT = oT.className,
          mT = oT.cx,
          WT = oT.cy,
          BT = (0, ET.e)(oT, !0);
        return mT === +mT && WT === +WT && xT === +xT ? dT.createElement("path", KT({}, BT, {
          className: (0, LT.c)("recharts-symbols", VT),
          transform: "translate(".concat(mT, ", ").concat(WT, ")"),
          d: function() {
            var TT = function(TT) {
                var wT = "symbol".concat(rT()(TT));
                return sT[wT] || hT
              }(NT),
              wT = function(TT, wT) {
                let NT = null,
                  dT = (0, eT.b)(yT);

                function yT() {
                  let yT;
                  if (NT || (NT = yT = dT()), TT.apply(this, arguments).draw(NT, +wT.apply(this, arguments)), yT) return NT = null, yT + "" || null
                }
                return TT = "function" === typeof TT ? TT : (0, gT.e)(TT || hT), wT = "function" === typeof wT ? wT : (0, gT.e)(void 0 === wT ? 64 : +wT), yT.type = function(wT) {
                  return arguments.length ? (TT = "function" === typeof wT ? wT : (0, gT.e)(wT), yT) : TT
                }, yT.size = function(TT) {
                  return arguments.length ? (wT = "function" === typeof TT ? TT : (0, gT.e)(+TT), yT) : wT
                }, yT.context = function(TT) {
                  return arguments.length ? (NT = null == TT ? null : TT, yT) : NT
                }, yT
              }().type(TT).size(function(TT, wT, NT) {
                if ("area" === wT) return TT;
                switch (NT) {
                  case "cross":
                    return 5 * TT * TT / 9;
                  case "diamond":
                    return .5 * TT * TT / Math.sqrt(3);
                  case "square":
                    return TT * TT;
                  case "star":
                    var dT = 18 * aT;
                    return 1.25 * TT * TT * (Math.tan(dT) - Math.tan(2 * dT) * Math.pow(Math.tan(dT), 2));
                  case "triangle":
                    return Math.sqrt(3) * TT * TT / 4;
                  case "wye":
                    return (21 - 10 * Math.sqrt(3)) * TT * TT / 8;
                  default:
                    return Math.PI * TT * TT / 4
                }
              }(xT, GT, NT));
            return wT()
          }()
        })) : null
      };
    pT.registerSymbol = function(TT, wT) {
      sT["symbol".concat(rT()(TT))] = wT
    }
  },
  8661: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => qT,
      e: () => JT,
      i: () => zT,
      j: () => sT,
      k: () => aT
    });
    var dT = NT(78),
      yT = NT(7698),
      rT = NT.n(yT),
      xT = NT(8670),
      YT = NT.n(xT),
      GT = NT(8681),
      oT = NT.n(GT),
      VT = NT(8573),
      hT = NT.n(VT),
      mT = NT(8511),
      WT = NT(7505),
      BT = NT(8515),
      FT = NT(7848);

    function RT(TT) {
      return RT = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(TT) {
        return typeof TT
      } : function(TT) {
        return TT && "function" == typeof Symbol && TT.constructor === Symbol && TT !== Symbol.prototype ? "symbol" : typeof TT
      }, RT(TT)
    }

    function ST() {
      return ST = Object.assign ? Object.assign.bind() : function(TT) {
        for (var wT = 1; wT < arguments.length; wT++) {
          var NT = arguments[wT];
          for (var dT in NT) Object.prototype.hasOwnProperty.call(NT, dT) && (TT[dT] = NT[dT])
        }
        return TT
      }, ST.apply(this, arguments)
    }

    function AT(TT, wT) {
      return function(TT) {
        if (Array.isArray(TT)) return TT
      }(TT) || function(TT, wT) {
        var NT = null == TT ? null : "undefined" != typeof Symbol && TT[Symbol.iterator] || TT["@@iterator"];
        if (null != NT) {
          var dT, yT, rT, xT, YT = [],
            GT = !0,
            oT = !1;
          try {
            if (rT = (NT = NT.call(TT)).next, 0 === wT) {
              if (Object(NT) !== NT) return;
              GT = !1
            } else
              for (; !(GT = (dT = rT.call(NT)).done) && (YT.push(dT.value), YT.length !== wT); GT = !0);
          } catch (TT) {
            oT = !0, yT = TT
          } finally {
            try {
              if (!GT && null != NT.return && (xT = NT.return(), Object(xT) !== xT)) return
            } finally {
              if (oT) throw yT
            }
          }
          return YT
        }
      }(TT, wT) || function(TT, wT) {
        if (!TT) return;
        if ("string" === typeof TT) return DT(TT, wT);
        var NT = Object.prototype.toString.call(TT).slice(8, -1);
        "Object" === NT && TT.constructor && (NT = TT.constructor.name);
        if ("Map" === NT || "Set" === NT) return Array.from(TT);
        if ("Arguments" === NT || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(NT)) return DT(TT, wT)
      }(TT, wT) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function DT(TT, wT) {
      (null == wT || wT > TT.length) && (wT = TT.length);
      for (var NT = 0, dT = new Array(wT); NT < wT; NT++) dT[NT] = TT[NT];
      return dT
    }

    function MT(TT, wT) {
      var NT = Object.keys(TT);
      if (Object.getOwnPropertySymbols) {
        var dT = Object.getOwnPropertySymbols(TT);
        wT && (dT = dT.filter((function(wT) {
          return Object.getOwnPropertyDescriptor(TT, wT).enumerable
        }))), NT.push.apply(NT, dT)
      }
      return NT
    }

    function uT(TT) {
      for (var wT = 1; wT < arguments.length; wT++) {
        var NT = null != arguments[wT] ? arguments[wT] : {};
        wT % 2 ? MT(Object(NT), !0).forEach((function(wT) {
          fT(TT, wT, NT[wT])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(TT, Object.getOwnPropertyDescriptors(NT)) : MT(Object(NT)).forEach((function(wT) {
          Object.defineProperty(TT, wT, Object.getOwnPropertyDescriptor(NT, wT))
        }))
      }
      return TT
    }

    function fT(TT, wT, NT) {
      return (wT = function(TT) {
        var wT = function(TT, wT) {
          if ("object" != RT(TT) || !TT) return TT;
          var NT = TT[Symbol.toPrimitive];
          if (void 0 !== NT) {
            var dT = NT.call(TT, wT || "default");
            if ("object" != RT(dT)) return dT;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === wT ? String : Number)(TT)
        }(TT, "string");
        return "symbol" == RT(wT) ? wT : wT + ""
      }(wT)) in TT ? Object.defineProperty(TT, wT, {
        value: NT,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : TT[wT] = NT, TT
    }
    var kT = function(TT, wT, NT, dT, yT) {
        var rT, xT = NT - dT;
        return rT = "M ".concat(TT, ",").concat(wT), rT += "L ".concat(TT + NT, ",").concat(wT), rT += "L ".concat(TT + NT - xT / 2, ",").concat(wT + yT), rT += "L ".concat(TT + NT - xT / 2 - dT, ",").concat(wT + yT), rT += "L ".concat(TT, ",").concat(wT, " Z")
      },
      XT = {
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
      UT = function(TT) {
        var wT = uT(uT({}, XT), TT),
          NT = (0, dT.useRef)(),
          yT = AT((0, dT.useState)(-1), 2),
          rT = yT[0],
          xT = yT[1];
        (0, dT.useEffect)((function() {
          if (NT.current && NT.current.getTotalLength) try {
            var TT = NT.current.getTotalLength();
            TT && xT(TT)
          } catch (wT) {}
        }), []);
        var YT = wT.x,
          GT = wT.y,
          oT = wT.upperWidth,
          VT = wT.lowerWidth,
          hT = wT.height,
          mT = wT.className,
          RT = wT.animationEasing,
          DT = wT.animationDuration,
          MT = wT.animationBegin,
          fT = wT.isUpdateAnimationActive;
        if (YT !== +YT || GT !== +GT || oT !== +oT || VT !== +VT || hT !== +hT || 0 === oT && 0 === VT || 0 === hT) return null;
        var UT = (0, WT.c)("recharts-trapezoid", mT);
        return fT ? dT.createElement(BT.d, {
          canBegin: rT > 0,
          from: {
            upperWidth: 0,
            lowerWidth: 0,
            height: hT,
            x: YT,
            y: GT
          },
          to: {
            upperWidth: oT,
            lowerWidth: VT,
            height: hT,
            x: YT,
            y: GT
          },
          duration: DT,
          animationEasing: RT,
          isActive: fT
        }, (function(TT) {
          var yT = TT.upperWidth,
            xT = TT.lowerWidth,
            YT = TT.height,
            GT = TT.x,
            oT = TT.y;
          return dT.createElement(BT.d, {
            canBegin: rT > 0,
            from: "0px ".concat(-1 === rT ? 1 : rT, "px"),
            to: "".concat(rT, "px 0px"),
            attributeName: "strokeDasharray",
            Jh: MT,
            duration: DT,
            easing: RT
          }, dT.createElement("path", ST({}, (0, FT.e)(wT, !0), {
            className: UT,
            d: kT(GT, oT, yT, xT, YT),
            ref: NT
          })))
        })) : dT.createElement("g", null, dT.createElement("path", ST({}, (0, FT.e)(wT, !0), {
          className: UT,
          d: kT(YT, GT, oT, VT, hT)
        })))
      },
      lT = NT(8685),
      bT = NT(8358),
      gT = NT(8448),
      eT = ["option", "shapeType", "propTransformer", "activeClassName", "isActive"];

    function LT(TT) {
      return LT = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(TT) {
        return typeof TT
      } : function(TT) {
        return TT && "function" == typeof Symbol && TT.constructor === Symbol && TT !== Symbol.prototype ? "symbol" : typeof TT
      }, LT(TT)
    }

    function ET(TT, wT) {
      if (null == TT) return {};
      var NT, dT, yT = function(TT, wT) {
        if (null == TT) return {};
        var NT = {};
        for (var dT in TT)
          if (Object.prototype.hasOwnProperty.call(TT, dT)) {
            if (wT.indexOf(dT) >= 0) continue;
            NT[dT] = TT[dT]
          } return NT
      }(TT, wT);
      if (Object.getOwnPropertySymbols) {
        var rT = Object.getOwnPropertySymbols(TT);
        for (dT = 0; dT < rT.length; dT++) NT = rT[dT], wT.indexOf(NT) >= 0 || Object.prototype.propertyIsEnumerable.call(TT, NT) && (yT[NT] = TT[NT])
      }
      return yT
    }

    function iT(TT, wT) {
      var NT = Object.keys(TT);
      if (Object.getOwnPropertySymbols) {
        var dT = Object.getOwnPropertySymbols(TT);
        wT && (dT = dT.filter((function(wT) {
          return Object.getOwnPropertyDescriptor(TT, wT).enumerable
        }))), NT.push.apply(NT, dT)
      }
      return NT
    }

    function cT(TT) {
      for (var wT = 1; wT < arguments.length; wT++) {
        var NT = null != arguments[wT] ? arguments[wT] : {};
        wT % 2 ? iT(Object(NT), !0).forEach((function(wT) {
          KT(TT, wT, NT[wT])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(TT, Object.getOwnPropertyDescriptors(NT)) : iT(Object(NT)).forEach((function(wT) {
          Object.defineProperty(TT, wT, Object.getOwnPropertyDescriptor(NT, wT))
        }))
      }
      return TT
    }

    function KT(TT, wT, NT) {
      return (wT = function(TT) {
        var wT = function(TT, wT) {
          if ("object" != LT(TT) || !TT) return TT;
          var NT = TT[Symbol.toPrimitive];
          if (void 0 !== NT) {
            var dT = NT.call(TT, wT || "default");
            if ("object" != LT(dT)) return dT;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === wT ? String : Number)(TT)
        }(TT, "string");
        return "symbol" == LT(wT) ? wT : wT + ""
      }(wT)) in TT ? Object.defineProperty(TT, wT, {
        value: NT,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : TT[wT] = NT, TT
    }

    function jT(TT, wT) {
      return cT(cT({}, wT), TT)
    }

    function PT(TT) {
      var wT = TT.shapeType,
        NT = TT.elementProps;
      switch (wT) {
        case "rectangle":
          return dT.createElement(mT.c, NT);
        case "trapezoid":
          return dT.createElement(UT, NT);
        case "sector":
          return dT.createElement(lT.d, NT);
        case "symbols":
          if (function(TT) {
              return "symbols" === TT
            }(wT)) return dT.createElement(gT.c, NT);
          break;
        default:
          return null
      }
    }

    function qT(TT) {
      var wT, NT = TT.option,
        yT = TT.shapeType,
        xT = TT.propTransformer,
        GT = void 0 === xT ? jT : xT,
        VT = TT.activeClassName,
        hT = void 0 === VT ? "recharts-active-shape" : VT,
        mT = TT.isActive,
        WT = ET(TT, eT);
      if ((0, dT.isValidElement)(NT)) wT = (0, dT.cloneElement)(NT, cT(cT({}, WT), function(TT) {
        return (0, dT.isValidElement)(TT) ? TT.props : TT
      }(NT)));
      else if (rT()(NT)) wT = NT(WT);
      else if (YT()(NT) && !oT()(NT)) {
        var BT = GT(NT, WT);
        wT = dT.createElement(PT, {
          shapeType: yT,
          elementProps: BT
        })
      } else {
        var FT = WT;
        wT = dT.createElement(PT, {
          shapeType: yT,
          elementProps: FT
        })
      }
      return mT ? dT.createElement(bT.c, {
        className: hT
      }, wT) : wT
    }

    function zT(TT, wT) {
      return null != wT && "trapezoids" in TT.props
    }

    function sT(TT, wT) {
      return null != wT && "sectors" in TT.props
    }

    function aT(TT, wT) {
      return null != wT && "points" in TT.props
    }

    function pT(TT, wT) {
      var NT, dT, yT = TT.x === (null === wT || void 0 === wT || null === (NT = wT.labelViewBox) || void 0 === NT ? void 0 : NT.x) || TT.x === wT.x,
        rT = TT.y === (null === wT || void 0 === wT || null === (dT = wT.labelViewBox) || void 0 === dT ? void 0 : dT.y) || TT.y === wT.y;
      return yT && rT
    }

    function nT(TT, wT) {
      var NT = TT.endAngle === wT.endAngle,
        dT = TT.startAngle === wT.startAngle;
      return NT && dT
    }

    function vT(TT, wT) {
      var NT = TT.x === wT.x,
        dT = TT.y === wT.y,
        yT = TT.z === wT.z;
      return NT && dT && yT
    }

    function JT(TT) {
      var wT = TT.activeTooltipItem,
        NT = TT.graphicalItem,
        dT = TT.itemData,
        yT = function(TT, wT) {
          var NT;
          return zT(TT, wT) ? NT = "trapezoids" : sT(TT, wT) ? NT = "sectors" : aT(TT, wT) && (NT = "points"), NT
        }(NT, wT),
        rT = function(TT, wT) {
          var NT, dT;
          return zT(TT, wT) ? null === (NT = wT.tooltipPayload) || void 0 === NT || null === (NT = NT[0]) || void 0 === NT || null === (NT = NT.payload) || void 0 === NT ? void 0 : NT.payload : sT(TT, wT) ? null === (dT = wT.tooltipPayload) || void 0 === dT || null === (dT = dT[0]) || void 0 === dT || null === (dT = dT.payload) || void 0 === dT ? void 0 : dT.payload : aT(TT, wT) ? wT.payload : {}
        }(NT, wT),
        xT = dT.filter((function(TT, dT) {
          var xT = hT()(rT, TT),
            YT = NT.props[yT].filter((function(TT) {
              var dT = function(TT, wT) {
                var NT;
                return zT(TT, wT) ? NT = pT : sT(TT, wT) ? NT = nT : aT(TT, wT) && (NT = vT), NT
              }(NT, wT);
              return dT(TT, wT)
            })),
            GT = NT.props[yT].indexOf(YT[YT.length - 1]);
          return xT && dT === GT
        }));
      return dT.indexOf(xT[xT.length - 1])
    }
  },
  8619: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => uT,
      d: () => ST,
      g: () => fT,
      k: () => DT,
      l: () => AT
    });
    var dT = NT(8626),
      yT = NT.n(dT),
      rT = NT(8637),
      xT = NT.n(rT),
      YT = NT(8534),
      GT = NT(7848),
      oT = NT(7602),
      VT = NT(8644);

    function hT(TT) {
      return hT = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(TT) {
        return typeof TT
      } : function(TT) {
        return TT && "function" == typeof Symbol && TT.constructor === Symbol && TT !== Symbol.prototype ? "symbol" : typeof TT
      }, hT(TT)
    }

    function mT(TT, wT) {
      for (var NT = 0; NT < wT.length; NT++) {
        var dT = wT[NT];
        dT.enumerable = dT.enumerable || !1, dT.configurable = !0, "value" in dT && (dT.writable = !0), Object.defineProperty(TT, RT(dT.key), dT)
      }
    }

    function WT(TT, wT) {
      var NT = Object.keys(TT);
      if (Object.getOwnPropertySymbols) {
        var dT = Object.getOwnPropertySymbols(TT);
        wT && (dT = dT.filter((function(wT) {
          return Object.getOwnPropertyDescriptor(TT, wT).enumerable
        }))), NT.push.apply(NT, dT)
      }
      return NT
    }

    function BT(TT) {
      for (var wT = 1; wT < arguments.length; wT++) {
        var NT = null != arguments[wT] ? arguments[wT] : {};
        wT % 2 ? WT(Object(NT), !0).forEach((function(wT) {
          FT(TT, wT, NT[wT])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(TT, Object.getOwnPropertyDescriptors(NT)) : WT(Object(NT)).forEach((function(wT) {
          Object.defineProperty(TT, wT, Object.getOwnPropertyDescriptor(NT, wT))
        }))
      }
      return TT
    }

    function FT(TT, wT, NT) {
      return (wT = RT(wT)) in TT ? Object.defineProperty(TT, wT, {
        value: NT,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : TT[wT] = NT, TT
    }

    function RT(TT) {
      var wT = function(TT, wT) {
        if ("object" != hT(TT) || !TT) return TT;
        var NT = TT[Symbol.toPrimitive];
        if (void 0 !== NT) {
          var dT = NT.call(TT, wT || "default");
          if ("object" != hT(dT)) return dT;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === wT ? String : Number)(TT)
      }(TT, "string");
      return "symbol" == hT(wT) ? wT : wT + ""
    }
    var ST = function(TT, wT, NT, dT, yT) {
        var rT = TT.width,
          xT = TT.height,
          hT = TT.layout,
          mT = TT.children,
          WT = Object.keys(wT),
          RT = {
            left: NT.left,
            leftMirror: NT.left,
            right: rT - NT.right,
            rightMirror: rT - NT.right,
            top: NT.top,
            topMirror: NT.top,
            bottom: xT - NT.bottom,
            bottomMirror: xT - NT.bottom
          },
          ST = !!(0, GT.j)(mT, VT.d);
        return WT.reduce((function(rT, xT) {
          var GT, VT, mT, WT, AT, DT = wT[xT],
            MT = DT.orientation,
            uT = DT.domain,
            fT = DT.padding,
            kT = void 0 === fT ? {} : fT,
            XT = DT.mirror,
            UT = DT.reversed,
            lT = "".concat(MT).concat(XT ? "Mirror" : "");
          if ("number" === DT.type && ("gap" === DT.padding || "no-gap" === DT.padding)) {
            var bT = uT[1] - uT[0],
              gT = 1 / 0,
              eT = DT.categoricalDomain.sort(oT.e);
            if (eT.forEach((function(TT, wT) {
                wT > 0 && (gT = Math.min((TT || 0) - (eT[wT - 1] || 0), gT))
              })), Number.isFinite(gT)) {
              var LT = gT / bT,
                ET = "vertical" === DT.layout ? NT.height : NT.width;
              if ("gap" === DT.padding && (GT = LT * ET / 2), "no-gap" === DT.padding) {
                var iT = (0, oT.o)(TT.barCategoryGap, LT * ET),
                  cT = LT * ET / 2;
                GT = cT - iT - (cT - iT) / ET * iT
              }
            }
          }
          VT = "xAxis" === dT ? [NT.left + (kT.left || 0) + (GT || 0), NT.left + NT.width - (kT.right || 0) - (GT || 0)] : "yAxis" === dT ? "horizontal" === hT ? [NT.top + NT.height - (kT.bottom || 0), NT.top + (kT.top || 0)] : [NT.top + (kT.top || 0) + (GT || 0), NT.top + NT.height - (kT.bottom || 0) - (GT || 0)] : DT.range, UT && (VT = [VT[1], VT[0]]);
          var KT = (0, YT.jb)(DT, yT, ST),
            jT = KT.scale,
            PT = KT.realScaleType;
          jT.domain(uT).range(VT), (0, YT.j)(jT);
          var qT = (0, YT.S)(jT, BT(BT({}, DT), {}, {
            realScaleType: PT
          }));
          "xAxis" === dT ? (AT = "top" === MT && !XT || "bottom" === MT && XT, mT = NT.left, WT = RT[lT] - AT * DT.height) : "yAxis" === dT && (AT = "left" === MT && !XT || "right" === MT && XT, mT = RT[lT] - AT * DT.width, WT = NT.top);
          var zT = BT(BT(BT({}, DT), qT), {}, {
            realScaleType: PT,
            x: mT,
            y: WT,
            scale: jT,
            width: "xAxis" === dT ? NT.width : DT.width,
            height: "yAxis" === dT ? NT.height : DT.height
          });
          return zT.bandSize = (0, YT.q)(zT, qT), DT.hide || "xAxis" !== dT ? DT.hide || (RT[lT] += (AT ? -1 : 1) * zT.width) : RT[lT] += (AT ? -1 : 1) * zT.height, BT(BT({}, rT), {}, FT({}, xT, zT))
        }), {})
      },
      AT = function(TT, wT) {
        var NT = TT.x,
          dT = TT.y,
          yT = wT.x,
          rT = wT.y;
        return {
          x: Math.min(NT, yT),
          y: Math.min(dT, rT),
          width: Math.abs(yT - NT),
          height: Math.abs(rT - dT)
        }
      },
      DT = function(TT) {
        var wT = TT.x1,
          NT = TT.y1,
          dT = TT.x2,
          yT = TT.y2;
        return AT({
          x: wT,
          y: NT
        }, {
          x: dT,
          y: yT
        })
      },
      MT = function() {
        function TT(wT) {
          ! function(TT, wT) {
            if (!(TT instanceof wT)) throw new TypeError("Cannot call a class as a function")
          }(this, TT), this.scale = wT
        }
        return wT = TT, NT = [{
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
          value: function(TT) {
            var wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              NT = wT.bandAware,
              dT = wT.position;
            if (void 0 !== TT) {
              if (dT) switch (dT) {
                case "start":
                default:
                  return this.scale(TT);
                case "middle":
                  var yT = this.bandwidth ? this.bandwidth() / 2 : 0;
                  return this.scale(TT) + yT;
                case "end":
                  var rT = this.bandwidth ? this.bandwidth() : 0;
                  return this.scale(TT) + rT
              }
              if (NT) {
                var xT = this.bandwidth ? this.bandwidth() / 2 : 0;
                return this.scale(TT) + xT
              }
              return this.scale(TT)
            }
          }
        }, {
          key: "isInRange",
          value: function(TT) {
            var wT = this.range(),
              NT = wT[0],
              dT = wT[wT.length - 1];
            return NT <= dT ? TT >= NT && TT <= dT : TT >= dT && TT <= NT
          }
        }], dT = [{
          key: "create",
          value: function(wT) {
            return new TT(wT)
          }
        }], NT && mT(wT.prototype, NT), dT && mT(wT, dT), Object.defineProperty(wT, "prototype", {
          writable: !1
        }), wT;
        var wT, NT, dT
      }();
    FT(MT, "EPS", 1e-4);
    var uT = function(TT) {
      var wT = Object.keys(TT).reduce((function(wT, NT) {
        return BT(BT({}, wT), {}, FT({}, NT, MT.create(TT[NT])))
      }), {});
      return BT(BT({}, wT), {}, {
        apply: function(TT) {
          var NT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            dT = NT.bandAware,
            rT = NT.position;
          return yT()(TT, (function(TT, NT) {
            return wT[NT].apply(TT, {
              bandAware: dT,
              position: rT
            })
          }))
        },
        isInRange: function(TT) {
          return xT()(TT, (function(TT, NT) {
            return wT[NT].isInRange(TT)
          }))
        }
      })
    };
    var fT = function(TT) {
      var wT = TT.width,
        NT = TT.height,
        dT = function(TT) {
          return (TT % 180 + 180) % 180
        }(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0),
        yT = dT * Math.PI / 180,
        rT = Math.atan(NT / wT),
        xT = yT > rT && yT < Math.PI - rT ? NT / Math.sin(yT) : wT / Math.cos(yT);
      return Math.abs(xT)
    }
  },
  8534: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => Kx,
      g: () => Lx,
      j: () => Ox,
      m: () => nx,
      o: () => Cx,
      q: () => GY,
      s: () => cx,
      u: () => ix,
      v: () => NY,
      x: () => wY,
      A: () => TY,
      E: () => sx,
      I: () => ex,
      J: () => qx,
      K: () => yY,
      N: () => Ex,
      O: () => Qx,
      P: () => dY,
      Q: () => ax,
      S: () => Hx,
      W: () => VY,
      _: () => gx,
      $: () => zx,
      bb: () => oY,
      fb: () => Px,
      jb: () => vx,
      lb: () => YY,
      pb: () => Zx
    });
    var dT = {};
    NT.r(dT), NT.d(dT, {
      scaleBand: () => yT.e,
      scaleDiverging: () => hr,
      scaleDivergingLog: () => mr,
      scaleDivergingPow: () => Br,
      scaleDivergingSqrt: () => Fr,
      scaleDivergingSymlog: () => Wr,
      scaleIdentity: () => Iw,
      scaleImplicit: () => VN.h,
      scaleLinear: () => Zw,
      scaleLog: () => rN,
      scaleOrdinal: () => VN.d,
      scalePoint: () => yT.i,
      scalePow: () => FN,
      scaleQuantile: () => bN,
      scaleQuantize: () => gN,
      scaleRadial: () => AN,
      scaleSequential: () => yr,
      scaleSequentialLog: () => rr,
      scaleSequentialPow: () => Yr,
      scaleSequentialQuantile: () => or,
      scaleSequentialSqrt: () => Gr,
      scaleSequentialSymlog: () => xr,
      scaleSqrt: () => RN,
      scaleSymlog: () => oN,
      scaleThreshold: () => eN,
      scaleTime: () => Tr,
      scaleUtc: () => wr,
      tickFormat: () => Ow
    });
    var yT = NT(8537);
    const rT = Math.sqrt(50),
      xT = Math.sqrt(10),
      YT = Math.sqrt(2);

    function GT(TT, wT, NT) {
      const dT = (wT - TT) / Math.max(0, NT),
        yT = Math.floor(Math.log10(dT)),
        oT = dT / Math.pow(10, yT),
        VT = oT >= rT ? 10 : oT >= xT ? 5 : oT >= YT ? 2 : 1;
      let hT, mT, WT;
      return yT < 0 ? (WT = Math.pow(10, -yT) / VT, hT = Math.round(TT * WT), mT = Math.round(wT * WT), hT / WT < TT && ++hT, mT / WT > wT && --mT, WT = -WT) : (WT = Math.pow(10, yT) * VT, hT = Math.round(TT / WT), mT = Math.round(wT / WT), hT * WT < TT && ++hT, mT * WT > wT && --mT), mT < hT && .5 <= NT && NT < 2 ? GT(TT, wT, 2 * NT) : [hT, mT, WT]
    }

    function oT(TT, wT, NT) {
      if (!((NT = +NT) > 0)) return [];
      if ((TT = +TT) === (wT = +wT)) return [TT];
      const dT = wT < TT,
        [yT, rT, xT] = dT ? GT(wT, TT, NT) : GT(TT, wT, NT);
      if (!(rT >= yT)) return [];
      const YT = rT - yT + 1,
        oT = new Array(YT);
      if (dT)
        if (xT < 0)
          for (let GT = 0; GT < YT; ++GT) oT[GT] = (rT - GT) / -xT;
        else
          for (let GT = 0; GT < YT; ++GT) oT[GT] = (rT - GT) * xT;
      else if (xT < 0)
        for (let GT = 0; GT < YT; ++GT) oT[GT] = (yT + GT) / -xT;
      else
        for (let GT = 0; GT < YT; ++GT) oT[GT] = (yT + GT) * xT;
      return oT
    }

    function VT(TT, wT, NT) {
      return GT(TT = +TT, wT = +wT, NT = +NT)[2]
    }

    function hT(TT, wT, NT) {
      NT = +NT;
      const dT = (wT = +wT) < (TT = +TT),
        yT = dT ? VT(wT, TT, NT) : VT(TT, wT, NT);
      return (dT ? -1 : 1) * (yT < 0 ? 1 / -yT : yT)
    }

    function mT(TT, wT) {
      return null == TT || null == wT ? NaN : TT < wT ? -1 : TT > wT ? 1 : TT >= wT ? 0 : NaN
    }

    function WT(TT, wT) {
      return null == TT || null == wT ? NaN : wT < TT ? -1 : wT > TT ? 1 : wT >= TT ? 0 : NaN
    }

    function BT(TT) {
      let wT, NT, dT;

      function yT(TT, dT) {
        let yT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          rT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : TT.length;
        if (yT < rT) {
          if (0 !== wT(dT, dT)) return rT;
          do {
            const wT = yT + rT >>> 1;
            NT(TT[wT], dT) < 0 ? yT = wT + 1 : rT = wT
          } while (yT < rT)
        }
        return yT
      }
      return 2 !== TT.length ? (wT = mT, NT = (wT, NT) => mT(TT(wT), NT), dT = (wT, NT) => TT(wT) - NT) : (wT = TT === mT || TT === WT ? TT : FT, NT = TT, dT = TT), {
        left: yT,
        center: function(TT, wT) {
          let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
          const rT = yT(TT, wT, NT, (arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : TT.length) - 1);
          return rT > NT && dT(TT[rT - 1], wT) > -dT(TT[rT], wT) ? rT - 1 : rT
        },
        right: function(TT, dT) {
          let yT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            rT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : TT.length;
          if (yT < rT) {
            if (0 !== wT(dT, dT)) return rT;
            do {
              const wT = yT + rT >>> 1;
              NT(TT[wT], dT) <= 0 ? yT = wT + 1 : rT = wT
            } while (yT < rT)
          }
          return yT
        }
      }
    }

    function FT() {
      return 0
    }

    function RT(TT) {
      return null === TT ? NaN : +TT
    }
    const ST = BT(mT),
      AT = ST.right,
      DT = (ST.left, BT(RT).center, AT);

    function MT(TT, wT, NT) {
      TT.prototype = wT.prototype = NT, NT.constructor = TT
    }

    function uT(TT, wT) {
      var NT = Object.create(TT.prototype);
      for (var dT in wT) NT[dT] = wT[dT];
      return NT
    }

    function fT() {}
    var kT = .7,
      XT = 1 / kT,
      UT = "\\s*([+-]?\\d+)\\s*",
      lT = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",
      bT = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",
      gT = /^#([0-9a-f]{3,8})$/,
      eT = new RegExp(`^rgb\\(${UT},${UT},${UT}\\)$`),
      LT = new RegExp(`^rgb\\(${bT},${bT},${bT}\\)$`),
      ET = new RegExp(`^rgba\\(${UT},${UT},${UT},${lT}\\)$`),
      iT = new RegExp(`^rgba\\(${bT},${bT},${bT},${lT}\\)$`),
      cT = new RegExp(`^hsl\\(${lT},${bT},${bT}\\)$`),
      KT = new RegExp(`^hsla\\(${lT},${bT},${bT},${lT}\\)$`),
      jT = {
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

    function PT() {
      return this.rgb().formatHex()
    }

    function qT() {
      return this.rgb().formatRgb()
    }

    function zT(TT) {
      var wT, NT;
      return TT = (TT + "").trim().toLowerCase(), (wT = gT.exec(TT)) ? (NT = wT[1].length, wT = parseInt(wT[1], 16), 6 === NT ? sT(wT) : 3 === NT ? new nT(wT >> 8 & 15 | wT >> 4 & 240, wT >> 4 & 15 | 240 & wT, (15 & wT) << 4 | 15 & wT, 1) : 8 === NT ? aT(wT >> 24 & 255, wT >> 16 & 255, wT >> 8 & 255, (255 & wT) / 255) : 4 === NT ? aT(wT >> 12 & 15 | wT >> 8 & 240, wT >> 8 & 15 | wT >> 4 & 240, wT >> 4 & 15 | 240 & wT, ((15 & wT) << 4 | 15 & wT) / 255) : null) : (wT = eT.exec(TT)) ? new nT(wT[1], wT[2], wT[3], 1) : (wT = LT.exec(TT)) ? new nT(255 * wT[1] / 100, 255 * wT[2] / 100, 255 * wT[3] / 100, 1) : (wT = ET.exec(TT)) ? aT(wT[1], wT[2], wT[3], wT[4]) : (wT = iT.exec(TT)) ? aT(255 * wT[1] / 100, 255 * wT[2] / 100, 255 * wT[3] / 100, wT[4]) : (wT = cT.exec(TT)) ? IT(wT[1], wT[2] / 100, wT[3] / 100, 1) : (wT = KT.exec(TT)) ? IT(wT[1], wT[2] / 100, wT[3] / 100, wT[4]) : jT.hasOwnProperty(TT) ? sT(jT[TT]) : "transparent" === TT ? new nT(NaN, NaN, NaN, 0) : null
    }

    function sT(TT) {
      return new nT(TT >> 16 & 255, TT >> 8 & 255, 255 & TT, 1)
    }

    function aT(TT, wT, NT, dT) {
      return dT <= 0 && (TT = wT = NT = NaN), new nT(TT, wT, NT, dT)
    }

    function pT(TT, wT, NT, dT) {
      return 1 === arguments.length ? ((yT = TT) instanceof fT || (yT = zT(yT)), yT ? new nT((yT = yT.rgb()).r, yT.g, yT.b, yT.opacity) : new nT) : new nT(TT, wT, NT, null == dT ? 1 : dT);
      var yT
    }

    function nT(TT, wT, NT, dT) {
      this.r = +TT, this.g = +wT, this.b = +NT, this.opacity = +dT
    }

    function vT() {
      return `#${ZT(this.r)}${ZT(this.g)}${ZT(this.b)}`
    }

    function JT() {
      const TT = OT(this.opacity);
      return `${1===TT?"rgb(":"rgba("}${CT(this.r)}, ${CT(this.g)}, ${CT(this.b)}${1===TT?")":`, ${TT})`}`
    }

    function OT(TT) {
      return isNaN(TT) ? 1 : Math.max(0, Math.min(1, TT))
    }

    function CT(TT) {
      return Math.max(0, Math.min(255, Math.round(TT) || 0))
    }

    function ZT(TT) {
      return ((TT = CT(TT)) < 16 ? "0" : "") + TT.toString(16)
    }

    function IT(TT, wT, NT, dT) {
      return dT <= 0 ? TT = wT = NT = NaN : NT <= 0 || NT >= 1 ? TT = wT = NaN : wT <= 0 && (TT = NaN), new QT(TT, wT, NT, dT)
    }

    function tT(TT) {
      if (TT instanceof QT) return new QT(TT.h, TT.s, TT.l, TT.opacity);
      if (TT instanceof fT || (TT = zT(TT)), !TT) return new QT;
      if (TT instanceof QT) return TT;
      var wT = (TT = TT.rgb()).r / 255,
        NT = TT.g / 255,
        dT = TT.b / 255,
        yT = Math.min(wT, NT, dT),
        rT = Math.max(wT, NT, dT),
        xT = NaN,
        YT = rT - yT,
        GT = (rT + yT) / 2;
      return YT ? (xT = wT === rT ? (NT - dT) / YT + 6 * (NT < dT) : NT === rT ? (dT - wT) / YT + 2 : (wT - NT) / YT + 4, YT /= GT < .5 ? rT + yT : 2 - rT - yT, xT *= 60) : YT = GT > 0 && GT < 1 ? 0 : xT, new QT(xT, YT, GT, TT.opacity)
    }

    function QT(TT, wT, NT, dT) {
      this.h = +TT, this.s = +wT, this.l = +NT, this.opacity = +dT
    }

    function HT(TT) {
      return (TT = (TT || 0) % 360) < 0 ? TT + 360 : TT
    }

    function Tw(TT) {
      return Math.max(0, Math.min(1, TT || 0))
    }

    function ww(TT, wT, NT) {
      return 255 * (TT < 60 ? wT + (NT - wT) * TT / 60 : TT < 180 ? NT : TT < 240 ? wT + (NT - wT) * (240 - TT) / 60 : wT)
    }

    function Nw(TT, wT, NT, dT, yT) {
      var rT = TT * TT,
        xT = rT * TT;
      return ((1 - 3 * TT + 3 * rT - xT) * wT + (4 - 6 * rT + 3 * xT) * NT + (1 + 3 * TT + 3 * rT - 3 * xT) * dT + xT * yT) / 6
    }
    MT(fT, zT, {
      copy(TT) {
        return Object.assign(new this.constructor, this, TT)
      },
      displayable() {
        return this.rgb().displayable()
      },
      hex: PT,
      formatHex: PT,
      formatHex8: function() {
        return this.rgb().formatHex8()
      },
      formatHsl: function() {
        return tT(this).formatHsl()
      },
      formatRgb: qT,
      toString: qT
    }), MT(nT, pT, uT(fT, {
      brighter(TT) {
        return TT = null == TT ? XT : Math.pow(XT, TT), new nT(this.r * TT, this.g * TT, this.b * TT, this.opacity)
      },
      darker(TT) {
        return TT = null == TT ? kT : Math.pow(kT, TT), new nT(this.r * TT, this.g * TT, this.b * TT, this.opacity)
      },
      rgb() {
        return this
      },
      clamp() {
        return new nT(CT(this.r), CT(this.g), CT(this.b), OT(this.opacity))
      },
      displayable() {
        return -.5 <= this.r && this.r < 255.5 && -.5 <= this.g && this.g < 255.5 && -.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1
      },
      hex: vT,
      formatHex: vT,
      formatHex8: function() {
        return `#${ZT(this.r)}${ZT(this.g)}${ZT(this.b)}${ZT(255*(isNaN(this.opacity)?1:this.opacity))}`
      },
      formatRgb: JT,
      toString: JT
    })), MT(QT, (function(TT, wT, NT, dT) {
      return 1 === arguments.length ? tT(TT) : new QT(TT, wT, NT, null == dT ? 1 : dT)
    }), uT(fT, {
      brighter(TT) {
        return TT = null == TT ? XT : Math.pow(XT, TT), new QT(this.h, this.s, this.l * TT, this.opacity)
      },
      darker(TT) {
        return TT = null == TT ? kT : Math.pow(kT, TT), new QT(this.h, this.s, this.l * TT, this.opacity)
      },
      rgb() {
        var TT = this.h % 360 + 360 * (this.h < 0),
          wT = isNaN(TT) || isNaN(this.s) ? 0 : this.s,
          NT = this.l,
          dT = NT + (NT < .5 ? NT : 1 - NT) * wT,
          yT = 2 * NT - dT;
        return new nT(ww(TT >= 240 ? TT - 240 : TT + 120, yT, dT), ww(TT, yT, dT), ww(TT < 120 ? TT + 240 : TT - 120, yT, dT), this.opacity)
      },
      clamp() {
        return new QT(HT(this.h), Tw(this.s), Tw(this.l), OT(this.opacity))
      },
      displayable() {
        return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1
      },
      formatHsl() {
        const TT = OT(this.opacity);
        return `${1===TT?"hsl(":"hsla("}${HT(this.h)}, ${100*Tw(this.s)}%, ${100*Tw(this.l)}%${1===TT?")":`, ${TT})`}`
      }
    }));
    const dw = TT => () => TT;

    function yw(TT, wT) {
      return function(NT) {
        return TT + NT * wT
      }
    }

    function rw(TT) {
      return 1 === (TT = +TT) ? xw : function(wT, NT) {
        return NT - wT ? function(TT, wT, NT) {
          return TT = Math.pow(TT, NT), wT = Math.pow(wT, NT) - TT, NT = 1 / NT,
            function(dT) {
              return Math.pow(TT + dT * wT, NT)
            }
        }(wT, NT, TT) : dw(isNaN(wT) ? NT : wT)
      }
    }

    function xw(TT, wT) {
      var NT = wT - TT;
      return NT ? yw(TT, NT) : dw(isNaN(TT) ? wT : TT)
    }
    const Yw = function TT(wT) {
      var NT = rw(wT);

      function dT(TT, wT) {
        var dT = NT((TT = pT(TT)).r, (wT = pT(wT)).r),
          yT = NT(TT.g, wT.g),
          rT = NT(TT.b, wT.b),
          xT = xw(TT.opacity, wT.opacity);
        return function(wT) {
          return TT.r = dT(wT), TT.g = yT(wT), TT.b = rT(wT), TT.opacity = xT(wT), TT + ""
        }
      }
      return dT.gamma = TT, dT
    }(1);

    function Gw(TT) {
      return function(wT) {
        var NT, dT, yT = wT.length,
          rT = new Array(yT),
          xT = new Array(yT),
          YT = new Array(yT);
        for (NT = 0; NT < yT; ++NT) dT = pT(wT[NT]), rT[NT] = dT.r || 0, xT[NT] = dT.g || 0, YT[NT] = dT.b || 0;
        return rT = TT(rT), xT = TT(xT), YT = TT(YT), dT.opacity = 1,
          function(TT) {
            return dT.r = rT(TT), dT.g = xT(TT), dT.b = YT(TT), dT + ""
          }
      }
    }
    Gw((function(TT) {
      var wT = TT.length - 1;
      return function(NT) {
        var dT = NT <= 0 ? NT = 0 : NT >= 1 ? (NT = 1, wT - 1) : Math.floor(NT * wT),
          yT = TT[dT],
          rT = TT[dT + 1],
          xT = dT > 0 ? TT[dT - 1] : 2 * yT - rT,
          YT = dT < wT - 1 ? TT[dT + 2] : 2 * rT - yT;
        return Nw((NT - dT / wT) * wT, xT, yT, rT, YT)
      }
    })), Gw((function(TT) {
      var wT = TT.length;
      return function(NT) {
        var dT = Math.floor(((NT %= 1) < 0 ? ++NT : NT) * wT),
          yT = TT[(dT + wT - 1) % wT],
          rT = TT[dT % wT],
          xT = TT[(dT + 1) % wT],
          YT = TT[(dT + 2) % wT];
        return Nw((NT - dT / wT) * wT, yT, rT, xT, YT)
      }
    }));

    function ow(TT, wT) {
      var NT, dT = wT ? wT.length : 0,
        yT = TT ? Math.min(dT, TT.length) : 0,
        rT = new Array(yT),
        xT = new Array(dT);
      for (NT = 0; NT < yT; ++NT) rT[NT] = Sw(TT[NT], wT[NT]);
      for (; NT < dT; ++NT) xT[NT] = wT[NT];
      return function(TT) {
        for (NT = 0; NT < yT; ++NT) xT[NT] = rT[NT](TT);
        return xT
      }
    }

    function Vw(TT, wT) {
      var NT = new Date;
      return TT = +TT, wT = +wT,
        function(dT) {
          return NT.setTime(TT * (1 - dT) + wT * dT), NT
        }
    }

    function hw(TT, wT) {
      return TT = +TT, wT = +wT,
        function(NT) {
          return TT * (1 - NT) + wT * NT
        }
    }

    function mw(TT, wT) {
      var NT, dT = {},
        yT = {};
      for (NT in null !== TT && "object" === typeof TT || (TT = {}), null !== wT && "object" === typeof wT || (wT = {}), wT) NT in TT ? dT[NT] = Sw(TT[NT], wT[NT]) : yT[NT] = wT[NT];
      return function(TT) {
        for (NT in dT) yT[NT] = dT[NT](TT);
        return yT
      }
    }
    var Ww = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,
      Bw = new RegExp(Ww.source, "g");

    function Fw(TT, wT) {
      var NT, dT, yT, rT = Ww.lastIndex = Bw.lastIndex = 0,
        xT = -1,
        YT = [],
        GT = [];
      for (TT += "", wT += "";
        (NT = Ww.exec(TT)) && (dT = Bw.exec(wT));)(yT = dT.index) > rT && (yT = wT.slice(rT, yT), YT[xT] ? YT[xT] += yT : YT[++xT] = yT), (NT = NT[0]) === (dT = dT[0]) ? YT[xT] ? YT[xT] += dT : YT[++xT] = dT : (YT[++xT] = null, GT.push({
        i: xT,
        x: hw(NT, dT)
      })), rT = Bw.lastIndex;
      return rT < wT.length && (yT = wT.slice(rT), YT[xT] ? YT[xT] += yT : YT[++xT] = yT), YT.length < 2 ? GT[0] ? function(TT) {
        return function(wT) {
          return TT(wT) + ""
        }
      }(GT[0].x) : function(TT) {
        return function() {
          return TT
        }
      }(wT) : (wT = GT.length, function(TT) {
        for (var NT, dT = 0; dT < wT; ++dT) YT[(NT = GT[dT]).i] = NT.x(TT);
        return YT.join("")
      })
    }

    function Rw(TT, wT) {
      wT || (wT = []);
      var NT, dT = TT ? Math.min(wT.length, TT.length) : 0,
        yT = wT.slice();
      return function(rT) {
        for (NT = 0; NT < dT; ++NT) yT[NT] = TT[NT] * (1 - rT) + wT[NT] * rT;
        return yT
      }
    }

    function Sw(TT, wT) {
      var NT, dT, yT = typeof wT;
      return null == wT || "boolean" === yT ? dw(wT) : ("number" === yT ? hw : "string" === yT ? (NT = zT(wT)) ? (wT = NT, Yw) : Fw : wT instanceof zT ? Yw : wT instanceof Date ? Vw : (dT = wT, !ArrayBuffer.isView(dT) || dT instanceof DataView ? Array.isArray(wT) ? ow : "function" !== typeof wT.valueOf && "function" !== typeof wT.toString || isNaN(wT) ? mw : hw : Rw))(TT, wT)
    }

    function Aw(TT, wT) {
      return TT = +TT, wT = +wT,
        function(NT) {
          return Math.round(TT * (1 - NT) + wT * NT)
        }
    }

    function Dw(TT) {
      return +TT
    }
    var Mw = [0, 1];

    function uw(TT) {
      return TT
    }

    function fw(TT, wT) {
      return (wT -= TT = +TT) ? function(NT) {
        return (NT - TT) / wT
      } : (NT = isNaN(wT) ? NaN : .5, function() {
        return NT
      });
      var NT
    }

    function kw(TT, wT, NT) {
      var dT = TT[0],
        yT = TT[1],
        rT = wT[0],
        xT = wT[1];
      return yT < dT ? (dT = fw(yT, dT), rT = NT(xT, rT)) : (dT = fw(dT, yT), rT = NT(rT, xT)),
        function(TT) {
          return rT(dT(TT))
        }
    }

    function Xw(TT, wT, NT) {
      var dT = Math.min(TT.length, wT.length) - 1,
        yT = new Array(dT),
        rT = new Array(dT),
        xT = -1;
      for (TT[dT] < TT[0] && (TT = TT.slice().reverse(), wT = wT.slice().reverse()); ++xT < dT;) yT[xT] = fw(TT[xT], TT[xT + 1]), rT[xT] = NT(wT[xT], wT[xT + 1]);
      return function(wT) {
        var NT = DT(TT, wT, 1, dT) - 1;
        return rT[NT](yT[NT](wT))
      }
    }

    function Uw(TT, wT) {
      return wT.domain(TT.domain()).range(TT.range()).interpolate(TT.interpolate()).clamp(TT.clamp()).unknown(TT.unknown())
    }

    function lw() {
      var TT, wT, NT, dT, yT, rT, xT = Mw,
        YT = Mw,
        GT = Sw,
        oT = uw;

      function VT() {
        var TT = Math.min(xT.length, YT.length);
        return oT !== uw && (oT = function(TT, wT) {
          var NT;
          return TT > wT && (NT = TT, TT = wT, wT = NT),
            function(NT) {
              return Math.max(TT, Math.min(wT, NT))
            }
        }(xT[0], xT[TT - 1])), dT = TT > 2 ? Xw : kw, yT = rT = null, hT
      }

      function hT(wT) {
        return null == wT || isNaN(wT = +wT) ? NT : (yT || (yT = dT(xT.map(TT), YT, GT)))(TT(oT(wT)))
      }
      return hT.invert = function(NT) {
          return oT(wT((rT || (rT = dT(YT, xT.map(TT), hw)))(NT)))
        }, hT.domain = function(TT) {
          return arguments.length ? (xT = Array.from(TT, Dw), VT()) : xT.slice()
        }, hT.range = function(TT) {
          return arguments.length ? (YT = Array.from(TT), VT()) : YT.slice()
        }, hT.rangeRound = function(TT) {
          return YT = Array.from(TT), GT = Aw, VT()
        }, hT.clamp = function(TT) {
          return arguments.length ? (oT = !!TT || uw, VT()) : oT !== uw
        }, hT.interpolate = function(TT) {
          return arguments.length ? (GT = TT, VT()) : GT
        }, hT.unknown = function(TT) {
          return arguments.length ? (NT = TT, hT) : NT
        },
        function(NT, dT) {
          return TT = NT, wT = dT, VT()
        }
    }

    function bw() {
      return lw()(uw, uw)
    }
    var gw, ew = NT(8544),
      Lw = /^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;

    function Ew(TT) {
      if (!(wT = Lw.exec(TT))) throw new Error("invalid format: " + TT);
      var wT;
      return new iw({
        fill: wT[1],
        align: wT[2],
        sign: wT[3],
        symbol: wT[4],
        zero: wT[5],
        width: wT[6],
        comma: wT[7],
        precision: wT[8] && wT[8].slice(1),
        trim: wT[9],
        type: wT[10]
      })
    }

    function iw(TT) {
      this.fill = void 0 === TT.fill ? " " : TT.fill + "", this.align = void 0 === TT.align ? ">" : TT.align + "", this.sign = void 0 === TT.sign ? "-" : TT.sign + "", this.symbol = void 0 === TT.symbol ? "" : TT.symbol + "", this.zero = !!TT.zero, this.width = void 0 === TT.width ? void 0 : +TT.width, this.comma = !!TT.comma, this.precision = void 0 === TT.precision ? void 0 : +TT.precision, this.trim = !!TT.trim, this.type = void 0 === TT.type ? "" : TT.type + ""
    }

    function Kw(TT, wT) {
      if (!isFinite(TT) || 0 === TT) return null;
      var NT = (TT = wT ? TT.toExponential(wT - 1) : TT.toExponential()).indexOf("e"),
        dT = TT.slice(0, NT);
      return [dT.length > 1 ? dT[0] + dT.slice(2) : dT, +TT.slice(NT + 1)]
    }

    function jw(TT) {
      return (TT = Kw(Math.abs(TT))) ? TT[1] : NaN
    }

    function Pw(TT, wT) {
      var NT = Kw(TT, wT);
      if (!NT) return TT + "";
      var dT = NT[0],
        yT = NT[1];
      return yT < 0 ? "0." + new Array(-yT).join("0") + dT : dT.length > yT + 1 ? dT.slice(0, yT + 1) + "." + dT.slice(yT + 1) : dT + new Array(yT - dT.length + 2).join("0")
    }
    Ew.prototype = iw.prototype, iw.prototype.toString = function() {
      return this.fill + this.align + this.sign + this.symbol + (this.zero ? "0" : "") + (void 0 === this.width ? "" : Math.max(1, 0 | this.width)) + (this.comma ? "," : "") + (void 0 === this.precision ? "" : "." + Math.max(0, 0 | this.precision)) + (this.trim ? "~" : "") + this.type
    };
    const qw = {
      "%": (TT, wT) => (100 * TT).toFixed(wT),
      b: TT => Math.round(TT).toString(2),
      c: TT => TT + "",
      d: function(TT) {
        return Math.abs(TT = Math.round(TT)) >= 1e21 ? TT.toLocaleString("en").replace(/,/g, "") : TT.toString(10)
      },
      e: (TT, wT) => TT.toExponential(wT),
      f: (TT, wT) => TT.toFixed(wT),
      g: (TT, wT) => TT.toPrecision(wT),
      o: TT => Math.round(TT).toString(8),
      p: (TT, wT) => Pw(100 * TT, wT),
      r: Pw,
      s: function(TT, wT) {
        var NT = Kw(TT, wT);
        if (!NT) return gw = void 0, TT.toPrecision(wT);
        var dT = NT[0],
          yT = NT[1],
          rT = yT - (gw = 3 * Math.max(-8, Math.min(8, Math.floor(yT / 3)))) + 1,
          xT = dT.length;
        return rT === xT ? dT : rT > xT ? dT + new Array(rT - xT + 1).join("0") : rT > 0 ? dT.slice(0, rT) + "." + dT.slice(rT) : "0." + new Array(1 - rT).join("0") + Kw(TT, Math.max(0, wT + rT - 1))[0]
      },
      X: TT => Math.round(TT).toString(16).toUpperCase(),
      x: TT => Math.round(TT).toString(16)
    };

    function zw(TT) {
      return TT
    }
    var sw, aw, pw, nw = Array.prototype.map,
      vw = ["y", "z", "a", "f", "p", "n", "\xb5", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"];

    function Jw(TT) {
      var wT, NT, dT = void 0 === TT.grouping || void 0 === TT.thousands ? zw : (wT = nw.call(TT.grouping, Number), NT = TT.thousands + "", function(TT, dT) {
          for (var yT = TT.length, rT = [], xT = 0, YT = wT[0], GT = 0; yT > 0 && YT > 0 && (GT + YT + 1 > dT && (YT = Math.max(1, dT - GT)), rT.push(TT.substring(yT -= YT, yT + YT)), !((GT += YT + 1) > dT));) YT = wT[xT = (xT + 1) % wT.length];
          return rT.reverse().join(NT)
        }),
        yT = void 0 === TT.currency ? "" : TT.currency[0] + "",
        rT = void 0 === TT.currency ? "" : TT.currency[1] + "",
        xT = void 0 === TT.decimal ? "." : TT.decimal + "",
        YT = void 0 === TT.numerals ? zw : function(TT) {
          return function(wT) {
            return wT.replace(/[0-9]/g, (function(wT) {
              return TT[+wT]
            }))
          }
        }(nw.call(TT.numerals, String)),
        GT = void 0 === TT.percent ? "%" : TT.percent + "",
        oT = void 0 === TT.minus ? "\u2212" : TT.minus + "",
        VT = void 0 === TT.nan ? "NaN" : TT.nan + "";

      function hT(TT, wT) {
        var NT = (TT = Ew(TT)).fill,
          hT = TT.align,
          mT = TT.sign,
          WT = TT.symbol,
          BT = TT.zero,
          FT = TT.width,
          RT = TT.comma,
          ST = TT.precision,
          AT = TT.trim,
          DT = TT.type;
        "n" === DT ? (RT = !0, DT = "g") : qw[DT] || (void 0 === ST && (ST = 12), AT = !0, DT = "g"), (BT || "0" === NT && "=" === hT) && (BT = !0, NT = "0", hT = "=");
        var MT = (wT && void 0 !== wT.prefix ? wT.prefix : "") + ("$" === WT ? yT : "#" === WT && /[boxX]/.test(DT) ? "0" + DT.toLowerCase() : ""),
          uT = ("$" === WT ? rT : /[%p]/.test(DT) ? GT : "") + (wT && void 0 !== wT.suffix ? wT.suffix : ""),
          fT = qw[DT],
          kT = /[defgprs%]/.test(DT);

        function XT(TT) {
          var wT, yT, rT, GT = MT,
            WT = uT;
          if ("c" === DT) WT = fT(TT) + WT, TT = "";
          else {
            var XT = (TT = +TT) < 0 || 1 / TT < 0;
            if (TT = isNaN(TT) ? VT : fT(Math.abs(TT), ST), AT && (TT = function(TT) {
                TT: for (var wT, NT = TT.length, dT = 1, yT = -1; dT < NT; ++dT) switch (TT[dT]) {
                  case ".":
                    yT = wT = dT;
                    break;
                  case "0":
                    0 === yT && (yT = dT), wT = dT;
                    break;
                  default:
                    if (!+TT[dT]) break TT;
                    yT > 0 && (yT = 0)
                }
                return yT > 0 ? TT.slice(0, yT) + TT.slice(wT + 1) : TT
              }(TT)), XT && 0 === +TT && "+" !== mT && (XT = !1), GT = (XT ? "(" === mT ? mT : oT : "-" === mT || "(" === mT ? "" : mT) + GT, WT = ("s" !== DT || isNaN(TT) || void 0 === gw ? "" : vw[8 + gw / 3]) + WT + (XT && "(" === mT ? ")" : ""), kT)
              for (wT = -1, yT = TT.length; ++wT < yT;)
                if (48 > (rT = TT.charCodeAt(wT)) || rT > 57) {
                  WT = (46 === rT ? xT + TT.slice(wT + 1) : TT.slice(wT)) + WT, TT = TT.slice(0, wT);
                  break
                }
          }
          RT && !BT && (TT = dT(TT, 1 / 0));
          var UT = GT.length + TT.length + WT.length,
            lT = UT < FT ? new Array(FT - UT + 1).join(NT) : "";
          switch (RT && BT && (TT = dT(lT + TT, lT.length ? FT - WT.length : 1 / 0), lT = ""), hT) {
            case "<":
              TT = GT + TT + WT + lT;
              break;
            case "=":
              TT = GT + lT + TT + WT;
              break;
            case "^":
              TT = lT.slice(0, UT = lT.length >> 1) + GT + TT + WT + lT.slice(UT);
              break;
            default:
              TT = lT + GT + TT + WT
          }
          return YT(TT)
        }
        return ST = void 0 === ST ? 6 : /[gprs]/.test(DT) ? Math.max(1, Math.min(21, ST)) : Math.max(0, Math.min(20, ST)), XT.toString = function() {
          return TT + ""
        }, XT
      }
      return {
        format: hT,
        formatPrefix: function(TT, wT) {
          var NT = 3 * Math.max(-8, Math.min(8, Math.floor(jw(wT) / 3))),
            dT = Math.pow(10, -NT),
            yT = hT(((TT = Ew(TT)).type = "f", TT), {
              suffix: vw[8 + NT / 3]
            });
          return function(TT) {
            return yT(dT * TT)
          }
        }
      }
    }

    function Ow(TT, wT, NT, dT) {
      var yT, rT = hT(TT, wT, NT);
      switch ((dT = Ew(null == dT ? ",f" : dT)).type) {
        case "s":
          var xT = Math.max(Math.abs(TT), Math.abs(wT));
          return null != dT.precision || isNaN(yT = function(TT, wT) {
            return Math.max(0, 3 * Math.max(-8, Math.min(8, Math.floor(jw(wT) / 3))) - jw(Math.abs(TT)))
          }(rT, xT)) || (dT.precision = yT), pw(dT, xT);
        case "":
        case "e":
        case "g":
        case "p":
        case "r":
          null != dT.precision || isNaN(yT = function(TT, wT) {
            return TT = Math.abs(TT), wT = Math.abs(wT) - TT, Math.max(0, jw(wT) - jw(TT)) + 1
          }(rT, Math.max(Math.abs(TT), Math.abs(wT)))) || (dT.precision = yT - ("e" === dT.type));
          break;
        case "f":
        case "%":
          null != dT.precision || isNaN(yT = function(TT) {
            return Math.max(0, -jw(Math.abs(TT)))
          }(rT)) || (dT.precision = yT - 2 * ("%" === dT.type))
      }
      return aw(dT)
    }

    function Cw(TT) {
      var wT = TT.domain;
      return TT.ticks = function(TT) {
        var NT = wT();
        return oT(NT[0], NT[NT.length - 1], null == TT ? 10 : TT)
      }, TT.tickFormat = function(TT, NT) {
        var dT = wT();
        return Ow(dT[0], dT[dT.length - 1], null == TT ? 10 : TT, NT)
      }, TT.nice = function(NT) {
        null == NT && (NT = 10);
        var dT, yT, rT = wT(),
          xT = 0,
          YT = rT.length - 1,
          GT = rT[xT],
          oT = rT[YT],
          hT = 10;
        for (oT < GT && (yT = GT, GT = oT, oT = yT, yT = xT, xT = YT, YT = yT); hT-- > 0;) {
          if ((yT = VT(GT, oT, NT)) === dT) return rT[xT] = GT, rT[YT] = oT, wT(rT);
          if (yT > 0) GT = Math.floor(GT / yT) * yT, oT = Math.ceil(oT / yT) * yT;
          else {
            if (!(yT < 0)) break;
            GT = Math.ceil(GT * yT) / yT, oT = Math.floor(oT * yT) / yT
          }
          dT = yT
        }
        return TT
      }, TT
    }

    function Zw() {
      var TT = bw();
      return TT.copy = function() {
        return Uw(TT, Zw())
      }, ew.d.apply(TT, arguments), Cw(TT)
    }

    function Iw(TT) {
      var wT;

      function NT(TT) {
        return null == TT || isNaN(TT = +TT) ? wT : TT
      }
      return NT.invert = NT, NT.domain = NT.range = function(wT) {
        return arguments.length ? (TT = Array.from(wT, Dw), NT) : TT.slice()
      }, NT.unknown = function(TT) {
        return arguments.length ? (wT = TT, NT) : wT
      }, NT.copy = function() {
        return Iw(TT).unknown(wT)
      }, TT = arguments.length ? Array.from(TT, Dw) : [0, 1], Cw(NT)
    }

    function tw(TT, wT) {
      var NT, dT = 0,
        yT = (TT = TT.slice()).length - 1,
        rT = TT[dT],
        xT = TT[yT];
      return xT < rT && (NT = dT, dT = yT, yT = NT, NT = rT, rT = xT, xT = NT), TT[dT] = wT.floor(rT), TT[yT] = wT.ceil(xT), TT
    }

    function Qw(TT) {
      return Math.log(TT)
    }

    function Hw(TT) {
      return Math.exp(TT)
    }

    function TN(TT) {
      return -Math.log(-TT)
    }

    function wN(TT) {
      return -Math.exp(-TT)
    }

    function NN(TT) {
      return isFinite(TT) ? +("1e" + TT) : TT < 0 ? 0 : TT
    }

    function dN(TT) {
      return (wT, NT) => -TT(-wT, NT)
    }

    function yN(TT) {
      const wT = TT(Qw, Hw),
        NT = wT.domain;
      let dT, yT, rT = 10;

      function xT() {
        return dT = function(TT) {
          return TT === Math.E ? Math.log : 10 === TT && Math.log10 || 2 === TT && Math.log2 || (TT = Math.log(TT), wT => Math.log(wT) / TT)
        }(rT), yT = function(TT) {
          return 10 === TT ? NN : TT === Math.E ? Math.exp : wT => Math.pow(TT, wT)
        }(rT), NT()[0] < 0 ? (dT = dN(dT), yT = dN(yT), TT(TN, wN)) : TT(Qw, Hw), wT
      }
      return wT.base = function(TT) {
        return arguments.length ? (rT = +TT, xT()) : rT
      }, wT.domain = function(TT) {
        return arguments.length ? (NT(TT), xT()) : NT()
      }, wT.ticks = TT => {
        const wT = NT();
        let xT = wT[0],
          YT = wT[wT.length - 1];
        const GT = YT < xT;
        GT && ([xT, YT] = [YT, xT]);
        let VT, hT, mT = dT(xT),
          WT = dT(YT);
        const BT = null == TT ? 10 : +TT;
        let FT = [];
        if (!(rT % 1) && WT - mT < BT) {
          if (mT = Math.floor(mT), WT = Math.ceil(WT), xT > 0) {
            for (; mT <= WT; ++mT)
              for (VT = 1; VT < rT; ++VT)
                if (hT = mT < 0 ? VT / yT(-mT) : VT * yT(mT), !(hT < xT)) {
                  if (hT > YT) break;
                  FT.push(hT)
                }
          } else
            for (; mT <= WT; ++mT)
              for (VT = rT - 1; VT >= 1; --VT)
                if (hT = mT > 0 ? VT / yT(-mT) : VT * yT(mT), !(hT < xT)) {
                  if (hT > YT) break;
                  FT.push(hT)
                } 2 * FT.length < BT && (FT = oT(xT, YT, BT))
        } else FT = oT(mT, WT, Math.min(WT - mT, BT)).map(yT);
        return GT ? FT.reverse() : FT
      }, wT.tickFormat = (TT, NT) => {
        if (null == TT && (TT = 10), null == NT && (NT = 10 === rT ? "s" : ","), "function" !== typeof NT && (rT % 1 || null != (NT = Ew(NT)).precision || (NT.trim = !0), NT = aw(NT)), TT === 1 / 0) return NT;
        const xT = Math.max(1, rT * TT / wT.ticks().length);
        return TT => {
          let wT = TT / yT(Math.round(dT(TT)));
          return wT * rT < rT - .5 && (wT *= rT), wT <= xT ? NT(TT) : ""
        }
      }, wT.nice = () => NT(tw(NT(), {
        floor: TT => yT(Math.floor(dT(TT))),
        ceil: TT => yT(Math.ceil(dT(TT)))
      })), wT
    }

    function rN() {
      const TT = yN(lw()).domain([1, 10]);
      return TT.copy = () => Uw(TT, rN()).base(TT.base()), ew.d.apply(TT, arguments), TT
    }

    function xN(TT) {
      return function(wT) {
        return Math.sign(wT) * Math.log1p(Math.abs(wT / TT))
      }
    }

    function YN(TT) {
      return function(wT) {
        return Math.sign(wT) * Math.expm1(Math.abs(wT)) * TT
      }
    }

    function GN(TT) {
      var wT = 1,
        NT = TT(xN(wT), YN(wT));
      return NT.constant = function(NT) {
        return arguments.length ? TT(xN(wT = +NT), YN(wT)) : wT
      }, Cw(NT)
    }

    function oN() {
      var TT = GN(lw());
      return TT.copy = function() {
        return Uw(TT, oN()).constant(TT.constant())
      }, ew.d.apply(TT, arguments)
    }
    sw = Jw({
      thousands: ",",
      grouping: [3],
      currency: ["$", ""]
    }), aw = sw.format, pw = sw.formatPrefix;
    var VN = NT(8546);

    function hN(TT) {
      return function(wT) {
        return wT < 0 ? -Math.pow(-wT, TT) : Math.pow(wT, TT)
      }
    }

    function mN(TT) {
      return TT < 0 ? -Math.sqrt(-TT) : Math.sqrt(TT)
    }

    function WN(TT) {
      return TT < 0 ? -TT * TT : TT * TT
    }

    function BN(TT) {
      var wT = TT(uw, uw),
        NT = 1;
      return wT.exponent = function(wT) {
        return arguments.length ? 1 === (NT = +wT) ? TT(uw, uw) : .5 === NT ? TT(mN, WN) : TT(hN(NT), hN(1 / NT)) : NT
      }, Cw(wT)
    }

    function FN() {
      var TT = BN(lw());
      return TT.copy = function() {
        return Uw(TT, FN()).exponent(TT.exponent())
      }, ew.d.apply(TT, arguments), TT
    }

    function RN() {
      return FN.apply(null, arguments).exponent(.5)
    }

    function SN(TT) {
      return Math.sign(TT) * TT * TT
    }

    function AN() {
      var TT, wT = bw(),
        NT = [0, 1],
        dT = !1;

      function yT(NT) {
        var yT = function(TT) {
          return Math.sign(TT) * Math.sqrt(Math.abs(TT))
        }(wT(NT));
        return isNaN(yT) ? TT : dT ? Math.round(yT) : yT
      }
      return yT.invert = function(TT) {
        return wT.invert(SN(TT))
      }, yT.domain = function(TT) {
        return arguments.length ? (wT.domain(TT), yT) : wT.domain()
      }, yT.range = function(TT) {
        return arguments.length ? (wT.range((NT = Array.from(TT, Dw)).map(SN)), yT) : NT.slice()
      }, yT.rangeRound = function(TT) {
        return yT.range(TT).round(!0)
      }, yT.round = function(TT) {
        return arguments.length ? (dT = !!TT, yT) : dT
      }, yT.clamp = function(TT) {
        return arguments.length ? (wT.clamp(TT), yT) : wT.clamp()
      }, yT.unknown = function(wT) {
        return arguments.length ? (TT = wT, yT) : TT
      }, yT.copy = function() {
        return AN(wT.domain(), NT).round(dT).clamp(wT.clamp()).unknown(TT)
      }, ew.d.apply(yT, arguments), Cw(yT)
    }

    function DN(TT, wT) {
      let NT;
      if (void 0 === wT)
        for (const dT of TT) null != dT && (NT < dT || void 0 === NT && dT >= dT) && (NT = dT);
      else {
        let dT = -1;
        for (let yT of TT) null != (yT = wT(yT, ++dT, TT)) && (NT < yT || void 0 === NT && yT >= yT) && (NT = yT)
      }
      return NT
    }

    function MN(TT, wT) {
      let NT;
      if (void 0 === wT)
        for (const dT of TT) null != dT && (NT > dT || void 0 === NT && dT >= dT) && (NT = dT);
      else {
        let dT = -1;
        for (let yT of TT) null != (yT = wT(yT, ++dT, TT)) && (NT > yT || void 0 === NT && yT >= yT) && (NT = yT)
      }
      return NT
    }

    function uN() {
      let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mT;
      if (TT === mT) return fN;
      if ("function" !== typeof TT) throw new TypeError("compare is not a function");
      return (wT, NT) => {
        const dT = TT(wT, NT);
        return dT || 0 === dT ? dT : (0 === TT(NT, NT)) - (0 === TT(wT, wT))
      }
    }

    function fN(TT, wT) {
      return (null == TT || !(TT >= TT)) - (null == wT || !(wT >= wT)) || (TT < wT ? -1 : TT > wT ? 1 : 0)
    }

    function kN(TT, wT) {
      let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1 / 0,
        yT = arguments.length > 4 ? arguments[4] : void 0;
      if (wT = Math.floor(wT), NT = Math.floor(Math.max(0, NT)), dT = Math.floor(Math.min(TT.length - 1, dT)), !(NT <= wT && wT <= dT)) return TT;
      for (yT = void 0 === yT ? fN : uN(yT); dT > NT;) {
        if (dT - NT > 600) {
          const rT = dT - NT + 1,
            xT = wT - NT + 1,
            YT = Math.log(rT),
            GT = .5 * Math.exp(2 * YT / 3),
            oT = .5 * Math.sqrt(YT * GT * (rT - GT) / rT) * (xT - rT / 2 < 0 ? -1 : 1);
          kN(TT, wT, Math.max(NT, Math.floor(wT - xT * GT / rT + oT)), Math.min(dT, Math.floor(wT + (rT - xT) * GT / rT + oT)), yT)
        }
        const rT = TT[wT];
        let xT = NT,
          YT = dT;
        for (XN(TT, NT, wT), yT(TT[dT], rT) > 0 && XN(TT, NT, dT); xT < YT;) {
          for (XN(TT, xT, YT), ++xT, --YT; yT(TT[xT], rT) < 0;) ++xT;
          for (; yT(TT[YT], rT) > 0;) --YT
        }
        0 === yT(TT[NT], rT) ? XN(TT, NT, YT) : (++YT, XN(TT, YT, dT)), YT <= wT && (NT = YT + 1), wT <= YT && (dT = YT - 1)
      }
      return TT
    }

    function XN(TT, wT, NT) {
      const dT = TT[wT];
      TT[wT] = TT[NT], TT[NT] = dT
    }

    function UN(TT, wT, NT) {
      if (TT = Float64Array.from(function*(TT, wT) {
          if (void 0 === wT)
            for (let NT of TT) null != NT && (NT = +NT) >= NT && (yield NT);
          else {
            let NT = -1;
            for (let dT of TT) null != (dT = wT(dT, ++NT, TT)) && (dT = +dT) >= dT && (yield dT)
          }
        }(TT, NT)), (dT = TT.length) && !isNaN(wT = +wT)) {
        if (wT <= 0 || dT < 2) return MN(TT);
        if (wT >= 1) return DN(TT);
        var dT, yT = (dT - 1) * wT,
          rT = Math.floor(yT),
          xT = DN(kN(TT, rT).subarray(0, rT + 1));
        return xT + (MN(TT.subarray(rT + 1)) - xT) * (yT - rT)
      }
    }

    function lN(TT, wT) {
      let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : RT;
      if ((dT = TT.length) && !isNaN(wT = +wT)) {
        if (wT <= 0 || dT < 2) return +NT(TT[0], 0, TT);
        if (wT >= 1) return +NT(TT[dT - 1], dT - 1, TT);
        var dT, yT = (dT - 1) * wT,
          rT = Math.floor(yT),
          xT = +NT(TT[rT], rT, TT);
        return xT + (+NT(TT[rT + 1], rT + 1, TT) - xT) * (yT - rT)
      }
    }

    function bN() {
      var TT, wT = [],
        NT = [],
        dT = [];

      function yT() {
        var TT = 0,
          yT = Math.max(1, NT.length);
        for (dT = new Array(yT - 1); ++TT < yT;) dT[TT - 1] = lN(wT, TT / yT);
        return rT
      }

      function rT(wT) {
        return null == wT || isNaN(wT = +wT) ? TT : NT[DT(dT, wT)]
      }
      return rT.invertExtent = function(TT) {
        var yT = NT.indexOf(TT);
        return yT < 0 ? [NaN, NaN] : [yT > 0 ? dT[yT - 1] : wT[0], yT < dT.length ? dT[yT] : wT[wT.length - 1]]
      }, rT.domain = function(TT) {
        if (!arguments.length) return wT.slice();
        wT = [];
        for (let NT of TT) null == NT || isNaN(NT = +NT) || wT.push(NT);
        return wT.sort(mT), yT()
      }, rT.range = function(TT) {
        return arguments.length ? (NT = Array.from(TT), yT()) : NT.slice()
      }, rT.unknown = function(wT) {
        return arguments.length ? (TT = wT, rT) : TT
      }, rT.quantiles = function() {
        return dT.slice()
      }, rT.copy = function() {
        return bN().domain(wT).range(NT).unknown(TT)
      }, ew.d.apply(rT, arguments)
    }

    function gN() {
      var TT, wT = 0,
        NT = 1,
        dT = 1,
        yT = [.5],
        rT = [0, 1];

      function xT(wT) {
        return null != wT && wT <= wT ? rT[DT(yT, wT, 0, dT)] : TT
      }

      function YT() {
        var TT = -1;
        for (yT = new Array(dT); ++TT < dT;) yT[TT] = ((TT + 1) * NT - (TT - dT) * wT) / (dT + 1);
        return xT
      }
      return xT.domain = function(TT) {
        return arguments.length ? ([wT, NT] = TT, wT = +wT, NT = +NT, YT()) : [wT, NT]
      }, xT.range = function(TT) {
        return arguments.length ? (dT = (rT = Array.from(TT)).length - 1, YT()) : rT.slice()
      }, xT.invertExtent = function(TT) {
        var xT = rT.indexOf(TT);
        return xT < 0 ? [NaN, NaN] : xT < 1 ? [wT, yT[0]] : xT >= dT ? [yT[dT - 1], NT] : [yT[xT - 1], yT[xT]]
      }, xT.unknown = function(wT) {
        return arguments.length ? (TT = wT, xT) : xT
      }, xT.thresholds = function() {
        return yT.slice()
      }, xT.copy = function() {
        return gN().domain([wT, NT]).range(rT).unknown(TT)
      }, ew.d.apply(Cw(xT), arguments)
    }

    function eN() {
      var TT, wT = [.5],
        NT = [0, 1],
        dT = 1;

      function yT(yT) {
        return null != yT && yT <= yT ? NT[DT(wT, yT, 0, dT)] : TT
      }
      return yT.domain = function(TT) {
        return arguments.length ? (wT = Array.from(TT), dT = Math.min(wT.length, NT.length - 1), yT) : wT.slice()
      }, yT.range = function(TT) {
        return arguments.length ? (NT = Array.from(TT), dT = Math.min(wT.length, NT.length - 1), yT) : NT.slice()
      }, yT.invertExtent = function(TT) {
        var dT = NT.indexOf(TT);
        return [wT[dT - 1], wT[dT]]
      }, yT.unknown = function(wT) {
        return arguments.length ? (TT = wT, yT) : TT
      }, yT.copy = function() {
        return eN().domain(wT).range(NT).unknown(TT)
      }, ew.d.apply(yT, arguments)
    }
    const LN = 1e3,
      EN = 6e4,
      iN = 36e5,
      cN = 864e5,
      KN = 6048e5,
      jN = 2592e6,
      PN = 31536e6,
      qN = new Date,
      zN = new Date;

    function sN(TT, wT, NT, dT) {
      function yT(wT) {
        return TT(wT = 0 === arguments.length ? new Date : new Date(+wT)), wT
      }
      return yT.floor = wT => (TT(wT = new Date(+wT)), wT), yT.ceil = NT => (TT(NT = new Date(NT - 1)), wT(NT, 1), TT(NT), NT), yT.round = TT => {
        const wT = yT(TT),
          NT = yT.ceil(TT);
        return TT - wT < NT - TT ? wT : NT
      }, yT.offset = (TT, NT) => (wT(TT = new Date(+TT), null == NT ? 1 : Math.floor(NT)), TT), yT.range = (NT, dT, rT) => {
        const xT = [];
        if (NT = yT.ceil(NT), rT = null == rT ? 1 : Math.floor(rT), !(NT < dT) || !(rT > 0)) return xT;
        let YT;
        do {
          xT.push(YT = new Date(+NT)), wT(NT, rT), TT(NT)
        } while (YT < NT && NT < dT);
        return xT
      }, yT.filter = NT => sN((wT => {
        if (wT >= wT)
          for (; TT(wT), !NT(wT);) wT.setTime(wT - 1)
      }), ((TT, dT) => {
        if (TT >= TT)
          if (dT < 0)
            for (; ++dT <= 0;)
              for (; wT(TT, -1), !NT(TT););
          else
            for (; --dT >= 0;)
              for (; wT(TT, 1), !NT(TT););
      })), NT && (yT.count = (wT, dT) => (qN.setTime(+wT), zN.setTime(+dT), TT(qN), TT(zN), Math.floor(NT(qN, zN))), yT.every = TT => (TT = Math.floor(TT), isFinite(TT) && TT > 0 ? TT > 1 ? yT.filter(dT ? wT => dT(wT) % TT === 0 : wT => yT.count(0, wT) % TT === 0) : yT : null)), yT
    }
    const aN = sN((() => {}), ((TT, wT) => {
      TT.setTime(+TT + wT)
    }), ((TT, wT) => wT - TT));
    aN.every = TT => (TT = Math.floor(TT), isFinite(TT) && TT > 0 ? TT > 1 ? sN((wT => {
      wT.setTime(Math.floor(wT / TT) * TT)
    }), ((wT, NT) => {
      wT.setTime(+wT + NT * TT)
    }), ((wT, NT) => (NT - wT) / TT)) : aN : null);
    aN.range;
    const pN = sN((TT => {
        TT.setTime(TT - TT.getMilliseconds())
      }), ((TT, wT) => {
        TT.setTime(+TT + wT * LN)
      }), ((TT, wT) => (wT - TT) / LN), (TT => TT.getUTCSeconds())),
      nN = (pN.range, sN((TT => {
        TT.setTime(TT - TT.getMilliseconds() - TT.getSeconds() * LN)
      }), ((TT, wT) => {
        TT.setTime(+TT + wT * EN)
      }), ((TT, wT) => (wT - TT) / EN), (TT => TT.getMinutes()))),
      vN = (nN.range, sN((TT => {
        TT.setUTCSeconds(0, 0)
      }), ((TT, wT) => {
        TT.setTime(+TT + wT * EN)
      }), ((TT, wT) => (wT - TT) / EN), (TT => TT.getUTCMinutes()))),
      JN = (vN.range, sN((TT => {
        TT.setTime(TT - TT.getMilliseconds() - TT.getSeconds() * LN - TT.getMinutes() * EN)
      }), ((TT, wT) => {
        TT.setTime(+TT + wT * iN)
      }), ((TT, wT) => (wT - TT) / iN), (TT => TT.getHours()))),
      ON = (JN.range, sN((TT => {
        TT.setUTCMinutes(0, 0, 0)
      }), ((TT, wT) => {
        TT.setTime(+TT + wT * iN)
      }), ((TT, wT) => (wT - TT) / iN), (TT => TT.getUTCHours()))),
      CN = (ON.range, sN((TT => TT.setHours(0, 0, 0, 0)), ((TT, wT) => TT.setDate(TT.getDate() + wT)), ((TT, wT) => (wT - TT - (wT.getTimezoneOffset() - TT.getTimezoneOffset()) * EN) / cN), (TT => TT.getDate() - 1))),
      ZN = (CN.range, sN((TT => {
        TT.setUTCHours(0, 0, 0, 0)
      }), ((TT, wT) => {
        TT.setUTCDate(TT.getUTCDate() + wT)
      }), ((TT, wT) => (wT - TT) / cN), (TT => TT.getUTCDate() - 1))),
      IN = (ZN.range, sN((TT => {
        TT.setUTCHours(0, 0, 0, 0)
      }), ((TT, wT) => {
        TT.setUTCDate(TT.getUTCDate() + wT)
      }), ((TT, wT) => (wT - TT) / cN), (TT => Math.floor(TT / cN))));
    IN.range;

    function tN(TT) {
      return sN((wT => {
        wT.setDate(wT.getDate() - (wT.getDay() + 7 - TT) % 7), wT.setHours(0, 0, 0, 0)
      }), ((TT, wT) => {
        TT.setDate(TT.getDate() + 7 * wT)
      }), ((TT, wT) => (wT - TT - (wT.getTimezoneOffset() - TT.getTimezoneOffset()) * EN) / KN))
    }
    const QN = tN(0),
      HN = tN(1),
      Td = tN(2),
      wd = tN(3),
      Nd = tN(4),
      dd = tN(5),
      yd = tN(6);
    QN.range, HN.range, Td.range, wd.range, Nd.range, dd.range, yd.range;

    function rd(TT) {
      return sN((wT => {
        wT.setUTCDate(wT.getUTCDate() - (wT.getUTCDay() + 7 - TT) % 7), wT.setUTCHours(0, 0, 0, 0)
      }), ((TT, wT) => {
        TT.setUTCDate(TT.getUTCDate() + 7 * wT)
      }), ((TT, wT) => (wT - TT) / KN))
    }
    const xd = rd(0),
      Yd = rd(1),
      Gd = rd(2),
      od = rd(3),
      Vd = rd(4),
      hd = rd(5),
      md = rd(6),
      Wd = (xd.range, Yd.range, Gd.range, od.range, Vd.range, hd.range, md.range, sN((TT => {
        TT.setDate(1), TT.setHours(0, 0, 0, 0)
      }), ((TT, wT) => {
        TT.setMonth(TT.getMonth() + wT)
      }), ((TT, wT) => wT.getMonth() - TT.getMonth() + 12 * (wT.getFullYear() - TT.getFullYear())), (TT => TT.getMonth()))),
      Bd = (Wd.range, sN((TT => {
        TT.setUTCDate(1), TT.setUTCHours(0, 0, 0, 0)
      }), ((TT, wT) => {
        TT.setUTCMonth(TT.getUTCMonth() + wT)
      }), ((TT, wT) => wT.getUTCMonth() - TT.getUTCMonth() + 12 * (wT.getUTCFullYear() - TT.getUTCFullYear())), (TT => TT.getUTCMonth()))),
      Fd = (Bd.range, sN((TT => {
        TT.setMonth(0, 1), TT.setHours(0, 0, 0, 0)
      }), ((TT, wT) => {
        TT.setFullYear(TT.getFullYear() + wT)
      }), ((TT, wT) => wT.getFullYear() - TT.getFullYear()), (TT => TT.getFullYear())));
    Fd.every = TT => isFinite(TT = Math.floor(TT)) && TT > 0 ? sN((wT => {
      wT.setFullYear(Math.floor(wT.getFullYear() / TT) * TT), wT.setMonth(0, 1), wT.setHours(0, 0, 0, 0)
    }), ((wT, NT) => {
      wT.setFullYear(wT.getFullYear() + NT * TT)
    })) : null;
    Fd.range;
    const Rd = sN((TT => {
      TT.setUTCMonth(0, 1), TT.setUTCHours(0, 0, 0, 0)
    }), ((TT, wT) => {
      TT.setUTCFullYear(TT.getUTCFullYear() + wT)
    }), ((TT, wT) => wT.getUTCFullYear() - TT.getUTCFullYear()), (TT => TT.getUTCFullYear()));
    Rd.every = TT => isFinite(TT = Math.floor(TT)) && TT > 0 ? sN((wT => {
      wT.setUTCFullYear(Math.floor(wT.getUTCFullYear() / TT) * TT), wT.setUTCMonth(0, 1), wT.setUTCHours(0, 0, 0, 0)
    }), ((wT, NT) => {
      wT.setUTCFullYear(wT.getUTCFullYear() + NT * TT)
    })) : null;
    Rd.range;

    function Sd(TT, wT, NT, dT, yT, rT) {
      const xT = [
        [pN, 1, LN],
        [pN, 5, 5e3],
        [pN, 15, 15e3],
        [pN, 30, 3e4],
        [rT, 1, EN],
        [rT, 5, 3e5],
        [rT, 15, 9e5],
        [rT, 30, 18e5],
        [yT, 1, iN],
        [yT, 3, 108e5],
        [yT, 6, 216e5],
        [yT, 12, 432e5],
        [dT, 1, cN],
        [dT, 2, 1728e5],
        [NT, 1, KN],
        [wT, 1, jN],
        [wT, 3, 7776e6],
        [TT, 1, PN]
      ];

      function YT(wT, NT, dT) {
        const yT = Math.abs(NT - wT) / dT,
          rT = BT((TT => {
            let [, , wT] = TT;
            return wT
          })).right(xT, yT);
        if (rT === xT.length) return TT.every(hT(wT / PN, NT / PN, dT));
        if (0 === rT) return aN.every(Math.max(hT(wT, NT, dT), 1));
        const [YT, GT] = xT[yT / xT[rT - 1][2] < xT[rT][2] / yT ? rT - 1 : rT];
        return YT.every(GT)
      }
      return [function(TT, wT, NT) {
        const dT = wT < TT;
        dT && ([TT, wT] = [wT, TT]);
        const yT = NT && "function" === typeof NT.range ? NT : YT(TT, wT, NT),
          rT = yT ? yT.range(TT, +wT + 1) : [];
        return dT ? rT.reverse() : rT
      }, YT]
    }
    const [Ad, Dd] = Sd(Rd, Bd, xd, IN, ON, vN), [Md, ud] = Sd(Fd, Wd, QN, CN, JN, nN);

    function fd(TT) {
      if (0 <= TT.y && TT.y < 100) {
        var wT = new Date(-1, TT.m, TT.d, TT.H, TT.M, TT.S, TT.L);
        return wT.setFullYear(TT.y), wT
      }
      return new Date(TT.y, TT.m, TT.d, TT.H, TT.M, TT.S, TT.L)
    }

    function kd(TT) {
      if (0 <= TT.y && TT.y < 100) {
        var wT = new Date(Date.UTC(-1, TT.m, TT.d, TT.H, TT.M, TT.S, TT.L));
        return wT.setUTCFullYear(TT.y), wT
      }
      return new Date(Date.UTC(TT.y, TT.m, TT.d, TT.H, TT.M, TT.S, TT.L))
    }

    function Xd(TT, wT, NT) {
      return {
        y: TT,
        m: wT,
        d: NT,
        H: 0,
        M: 0,
        S: 0,
        L: 0
      }
    }
    var Ud, ld, bd, gd = {
        "-": "",
        _: " ",
        0: "0"
      },
      ed = /^\s*\d+/,
      Ld = /^%/,
      Ed = /[\\^$*+?|[\]().{}]/g;

    function cd(TT, wT, NT) {
      var dT = TT < 0 ? "-" : "",
        yT = (dT ? -TT : TT) + "",
        rT = yT.length;
      return dT + (rT < NT ? new Array(NT - rT + 1).join(wT) + yT : yT)
    }

    function Kd(TT) {
      return TT.replace(Ed, "\\$&")
    }

    function jd(TT) {
      return new RegExp("^(?:" + TT.map(Kd).join("|") + ")", "i")
    }

    function Pd(TT) {
      return new Map(TT.map(((TT, wT) => [TT.toLowerCase(), wT])))
    }

    function qd(TT, wT, NT) {
      var dT = ed.exec(wT.slice(NT, NT + 1));
      return dT ? (TT.w = +dT[0], NT + dT[0].length) : -1
    }

    function zd(TT, wT, NT) {
      var dT = ed.exec(wT.slice(NT, NT + 1));
      return dT ? (TT.u = +dT[0], NT + dT[0].length) : -1
    }

    function sd(TT, wT, NT) {
      var dT = ed.exec(wT.slice(NT, NT + 2));
      return dT ? (TT.U = +dT[0], NT + dT[0].length) : -1
    }

    function pd(TT, wT, NT) {
      var dT = ed.exec(wT.slice(NT, NT + 2));
      return dT ? (TT.V = +dT[0], NT + dT[0].length) : -1
    }

    function nd(TT, wT, NT) {
      var dT = ed.exec(wT.slice(NT, NT + 2));
      return dT ? (TT.W = +dT[0], NT + dT[0].length) : -1
    }

    function vd(TT, wT, NT) {
      var dT = ed.exec(wT.slice(NT, NT + 4));
      return dT ? (TT.y = +dT[0], NT + dT[0].length) : -1
    }

    function Jd(TT, wT, NT) {
      var dT = ed.exec(wT.slice(NT, NT + 2));
      return dT ? (TT.y = +dT[0] + (+dT[0] > 68 ? 1900 : 2e3), NT + dT[0].length) : -1
    }

    function Od(TT, wT, NT) {
      var dT = /^(Z)|([+-]\d\d)(?::?(\d\d))?/.exec(wT.slice(NT, NT + 6));
      return dT ? (TT.Z = dT[1] ? 0 : -(dT[2] + (dT[3] || "00")), NT + dT[0].length) : -1
    }

    function Cd(TT, wT, NT) {
      var dT = ed.exec(wT.slice(NT, NT + 1));
      return dT ? (TT.q = 3 * dT[0] - 3, NT + dT[0].length) : -1
    }

    function Zd(TT, wT, NT) {
      var dT = ed.exec(wT.slice(NT, NT + 2));
      return dT ? (TT.m = dT[0] - 1, NT + dT[0].length) : -1
    }

    function Id(TT, wT, NT) {
      var dT = ed.exec(wT.slice(NT, NT + 2));
      return dT ? (TT.d = +dT[0], NT + dT[0].length) : -1
    }

    function td(TT, wT, NT) {
      var dT = ed.exec(wT.slice(NT, NT + 3));
      return dT ? (TT.m = 0, TT.d = +dT[0], NT + dT[0].length) : -1
    }

    function Qd(TT, wT, NT) {
      var dT = ed.exec(wT.slice(NT, NT + 2));
      return dT ? (TT.H = +dT[0], NT + dT[0].length) : -1
    }

    function Hd(TT, wT, NT) {
      var dT = ed.exec(wT.slice(NT, NT + 2));
      return dT ? (TT.M = +dT[0], NT + dT[0].length) : -1
    }

    function Ty(TT, wT, NT) {
      var dT = ed.exec(wT.slice(NT, NT + 2));
      return dT ? (TT.S = +dT[0], NT + dT[0].length) : -1
    }

    function wy(TT, wT, NT) {
      var dT = ed.exec(wT.slice(NT, NT + 3));
      return dT ? (TT.L = +dT[0], NT + dT[0].length) : -1
    }

    function Ny(TT, wT, NT) {
      var dT = ed.exec(wT.slice(NT, NT + 6));
      return dT ? (TT.L = Math.floor(dT[0] / 1e3), NT + dT[0].length) : -1
    }

    function dy(TT, wT, NT) {
      var dT = Ld.exec(wT.slice(NT, NT + 1));
      return dT ? NT + dT[0].length : -1
    }

    function yy(TT, wT, NT) {
      var dT = ed.exec(wT.slice(NT));
      return dT ? (TT.Q = +dT[0], NT + dT[0].length) : -1
    }

    function ry(TT, wT, NT) {
      var dT = ed.exec(wT.slice(NT));
      return dT ? (TT.s = +dT[0], NT + dT[0].length) : -1
    }

    function xy(TT, wT) {
      return cd(TT.getDate(), wT, 2)
    }

    function Yy(TT, wT) {
      return cd(TT.getHours(), wT, 2)
    }

    function Gy(TT, wT) {
      return cd(TT.getHours() % 12 || 12, wT, 2)
    }

    function oy(TT, wT) {
      return cd(1 + CN.count(Fd(TT), TT), wT, 3)
    }

    function Vy(TT, wT) {
      return cd(TT.getMilliseconds(), wT, 3)
    }

    function hy(TT, wT) {
      return Vy(TT, wT) + "000"
    }

    function my(TT, wT) {
      return cd(TT.getMonth() + 1, wT, 2)
    }

    function Wy(TT, wT) {
      return cd(TT.getMinutes(), wT, 2)
    }

    function By(TT, wT) {
      return cd(TT.getSeconds(), wT, 2)
    }

    function Fy(TT) {
      var wT = TT.getDay();
      return 0 === wT ? 7 : wT
    }

    function Ry(TT, wT) {
      return cd(QN.count(Fd(TT) - 1, TT), wT, 2)
    }

    function Sy(TT) {
      var wT = TT.getDay();
      return wT >= 4 || 0 === wT ? Nd(TT) : Nd.ceil(TT)
    }

    function Ay(TT, wT) {
      return TT = Sy(TT), cd(Nd.count(Fd(TT), TT) + (4 === Fd(TT).getDay()), wT, 2)
    }

    function Dy(TT) {
      return TT.getDay()
    }

    function My(TT, wT) {
      return cd(HN.count(Fd(TT) - 1, TT), wT, 2)
    }

    function uy(TT, wT) {
      return cd(TT.getFullYear() % 100, wT, 2)
    }

    function fy(TT, wT) {
      return cd((TT = Sy(TT)).getFullYear() % 100, wT, 2)
    }

    function ky(TT, wT) {
      return cd(TT.getFullYear() % 1e4, wT, 4)
    }

    function Xy(TT, wT) {
      var NT = TT.getDay();
      return cd((TT = NT >= 4 || 0 === NT ? Nd(TT) : Nd.ceil(TT)).getFullYear() % 1e4, wT, 4)
    }

    function Uy(TT) {
      var wT = TT.getTimezoneOffset();
      return (wT > 0 ? "-" : (wT *= -1, "+")) + cd(wT / 60 | 0, "0", 2) + cd(wT % 60, "0", 2)
    }

    function ly(TT, wT) {
      return cd(TT.getUTCDate(), wT, 2)
    }

    function by(TT, wT) {
      return cd(TT.getUTCHours(), wT, 2)
    }

    function gy(TT, wT) {
      return cd(TT.getUTCHours() % 12 || 12, wT, 2)
    }

    function ey(TT, wT) {
      return cd(1 + ZN.count(Rd(TT), TT), wT, 3)
    }

    function Ly(TT, wT) {
      return cd(TT.getUTCMilliseconds(), wT, 3)
    }

    function Ey(TT, wT) {
      return Ly(TT, wT) + "000"
    }

    function iy(TT, wT) {
      return cd(TT.getUTCMonth() + 1, wT, 2)
    }

    function cy(TT, wT) {
      return cd(TT.getUTCMinutes(), wT, 2)
    }

    function Ky(TT, wT) {
      return cd(TT.getUTCSeconds(), wT, 2)
    }

    function jy(TT) {
      var wT = TT.getUTCDay();
      return 0 === wT ? 7 : wT
    }

    function Py(TT, wT) {
      return cd(xd.count(Rd(TT) - 1, TT), wT, 2)
    }

    function qy(TT) {
      var wT = TT.getUTCDay();
      return wT >= 4 || 0 === wT ? Vd(TT) : Vd.ceil(TT)
    }

    function zy(TT, wT) {
      return TT = qy(TT), cd(Vd.count(Rd(TT), TT) + (4 === Rd(TT).getUTCDay()), wT, 2)
    }

    function sy(TT) {
      return TT.getUTCDay()
    }

    function ay(TT, wT) {
      return cd(Yd.count(Rd(TT) - 1, TT), wT, 2)
    }

    function py(TT, wT) {
      return cd(TT.getUTCFullYear() % 100, wT, 2)
    }

    function ny(TT, wT) {
      return cd((TT = qy(TT)).getUTCFullYear() % 100, wT, 2)
    }

    function vy(TT, wT) {
      return cd(TT.getUTCFullYear() % 1e4, wT, 4)
    }

    function Jy(TT, wT) {
      var NT = TT.getUTCDay();
      return cd((TT = NT >= 4 || 0 === NT ? Vd(TT) : Vd.ceil(TT)).getUTCFullYear() % 1e4, wT, 4)
    }

    function Oy() {
      return "+0000"
    }

    function Cy() {
      return "%"
    }

    function Zy(TT) {
      return +TT
    }

    function Iy(TT) {
      return Math.floor(+TT / 1e3)
    }

    function ty(TT) {
      return new Date(TT)
    }

    function Qy(TT) {
      return TT instanceof Date ? +TT : +new Date(+TT)
    }

    function Hy(TT, wT, NT, dT, yT, rT, xT, YT, GT, oT) {
      var VT = bw(),
        hT = VT.invert,
        mT = VT.domain,
        WT = oT(".%L"),
        BT = oT(":%S"),
        FT = oT("%I:%M"),
        RT = oT("%I %p"),
        ST = oT("%a %d"),
        AT = oT("%b %d"),
        DT = oT("%B"),
        MT = oT("%Y");

      function uT(TT) {
        return (GT(TT) < TT ? WT : YT(TT) < TT ? BT : xT(TT) < TT ? FT : rT(TT) < TT ? RT : dT(TT) < TT ? yT(TT) < TT ? ST : AT : NT(TT) < TT ? DT : MT)(TT)
      }
      return VT.invert = function(TT) {
        return new Date(hT(TT))
      }, VT.domain = function(TT) {
        return arguments.length ? mT(Array.from(TT, Qy)) : mT().map(ty)
      }, VT.ticks = function(wT) {
        var NT = mT();
        return TT(NT[0], NT[NT.length - 1], null == wT ? 10 : wT)
      }, VT.tickFormat = function(TT, wT) {
        return null == wT ? uT : oT(wT)
      }, VT.nice = function(TT) {
        var NT = mT();
        return TT && "function" === typeof TT.range || (TT = wT(NT[0], NT[NT.length - 1], null == TT ? 10 : TT)), TT ? mT(tw(NT, TT)) : VT
      }, VT.copy = function() {
        return Uw(VT, Hy(TT, wT, NT, dT, yT, rT, xT, YT, GT, oT))
      }, VT
    }

    function Tr() {
      return ew.d.apply(Hy(Md, ud, Fd, Wd, QN, CN, JN, nN, pN, ld).domain([new Date(2e3, 0, 1), new Date(2e3, 0, 2)]), arguments)
    }

    function wr() {
      return ew.d.apply(Hy(Ad, Dd, Rd, Bd, xd, ZN, ON, vN, pN, bd).domain([Date.UTC(2e3, 0, 1), Date.UTC(2e3, 0, 2)]), arguments)
    }

    function Nr() {
      var TT, wT, NT, dT, yT, rT = 0,
        xT = 1,
        YT = uw,
        GT = !1;

      function oT(wT) {
        return null == wT || isNaN(wT = +wT) ? yT : YT(0 === NT ? .5 : (wT = (dT(wT) - TT) * NT, GT ? Math.max(0, Math.min(1, wT)) : wT))
      }

      function VT(TT) {
        return function(wT) {
          var NT, dT;
          return arguments.length ? ([NT, dT] = wT, YT = TT(NT, dT), oT) : [YT(0), YT(1)]
        }
      }
      return oT.domain = function(yT) {
          return arguments.length ? ([rT, xT] = yT, TT = dT(rT = +rT), wT = dT(xT = +xT), NT = TT === wT ? 0 : 1 / (wT - TT), oT) : [rT, xT]
        }, oT.clamp = function(TT) {
          return arguments.length ? (GT = !!TT, oT) : GT
        }, oT.interpolator = function(TT) {
          return arguments.length ? (YT = TT, oT) : YT
        }, oT.range = VT(Sw), oT.rangeRound = VT(Aw), oT.unknown = function(TT) {
          return arguments.length ? (yT = TT, oT) : yT
        },
        function(yT) {
          return dT = yT, TT = yT(rT), wT = yT(xT), NT = TT === wT ? 0 : 1 / (wT - TT), oT
        }
    }

    function dr(TT, wT) {
      return wT.domain(TT.domain()).interpolator(TT.interpolator()).clamp(TT.clamp()).unknown(TT.unknown())
    }

    function yr() {
      var TT = Cw(Nr()(uw));
      return TT.copy = function() {
        return dr(TT, yr())
      }, ew.b.apply(TT, arguments)
    }

    function rr() {
      var TT = yN(Nr()).domain([1, 10]);
      return TT.copy = function() {
        return dr(TT, rr()).base(TT.base())
      }, ew.b.apply(TT, arguments)
    }

    function xr() {
      var TT = GN(Nr());
      return TT.copy = function() {
        return dr(TT, xr()).constant(TT.constant())
      }, ew.b.apply(TT, arguments)
    }

    function Yr() {
      var TT = BN(Nr());
      return TT.copy = function() {
        return dr(TT, Yr()).exponent(TT.exponent())
      }, ew.b.apply(TT, arguments)
    }

    function Gr() {
      return Yr.apply(null, arguments).exponent(.5)
    }

    function or() {
      var TT = [],
        wT = uw;

      function NT(NT) {
        if (null != NT && !isNaN(NT = +NT)) return wT((DT(TT, NT, 1) - 1) / (TT.length - 1))
      }
      return NT.domain = function(wT) {
        if (!arguments.length) return TT.slice();
        TT = [];
        for (let NT of wT) null == NT || isNaN(NT = +NT) || TT.push(NT);
        return TT.sort(mT), NT
      }, NT.interpolator = function(TT) {
        return arguments.length ? (wT = TT, NT) : wT
      }, NT.range = function() {
        return TT.map(((NT, dT) => wT(dT / (TT.length - 1))))
      }, NT.quantiles = function(wT) {
        return Array.from({
          length: wT + 1
        }, ((NT, dT) => UN(TT, dT / wT)))
      }, NT.copy = function() {
        return or(wT).domain(TT)
      }, ew.b.apply(NT, arguments)
    }

    function Vr() {
      var TT, wT, NT, dT, yT, rT, xT, YT = 0,
        GT = .5,
        oT = 1,
        VT = 1,
        hT = uw,
        mT = !1;

      function WT(TT) {
        return isNaN(TT = +TT) ? xT : (TT = .5 + ((TT = +rT(TT)) - wT) * (VT * TT < VT * wT ? dT : yT), hT(mT ? Math.max(0, Math.min(1, TT)) : TT))
      }

      function BT(TT) {
        return function(wT) {
          var NT, dT, yT;
          return arguments.length ? ([NT, dT, yT] = wT, hT = function(TT, wT) {
            void 0 === wT && (wT = TT, TT = Sw);
            for (var NT = 0, dT = wT.length - 1, yT = wT[0], rT = new Array(dT < 0 ? 0 : dT); NT < dT;) rT[NT] = TT(yT, yT = wT[++NT]);
            return function(TT) {
              var wT = Math.max(0, Math.min(dT - 1, Math.floor(TT *= dT)));
              return rT[wT](TT - wT)
            }
          }(TT, [NT, dT, yT]), WT) : [hT(0), hT(.5), hT(1)]
        }
      }
      return WT.domain = function(xT) {
          return arguments.length ? ([YT, GT, oT] = xT, TT = rT(YT = +YT), wT = rT(GT = +GT), NT = rT(oT = +oT), dT = TT === wT ? 0 : .5 / (wT - TT), yT = wT === NT ? 0 : .5 / (NT - wT), VT = wT < TT ? -1 : 1, WT) : [YT, GT, oT]
        }, WT.clamp = function(TT) {
          return arguments.length ? (mT = !!TT, WT) : mT
        }, WT.interpolator = function(TT) {
          return arguments.length ? (hT = TT, WT) : hT
        }, WT.range = BT(Sw), WT.rangeRound = BT(Aw), WT.unknown = function(TT) {
          return arguments.length ? (xT = TT, WT) : xT
        },
        function(xT) {
          return rT = xT, TT = xT(YT), wT = xT(GT), NT = xT(oT), dT = TT === wT ? 0 : .5 / (wT - TT), yT = wT === NT ? 0 : .5 / (NT - wT), VT = wT < TT ? -1 : 1, WT
        }
    }

    function hr() {
      var TT = Cw(Vr()(uw));
      return TT.copy = function() {
        return dr(TT, hr())
      }, ew.b.apply(TT, arguments)
    }

    function mr() {
      var TT = yN(Vr()).domain([.1, 1, 10]);
      return TT.copy = function() {
        return dr(TT, mr()).base(TT.base())
      }, ew.b.apply(TT, arguments)
    }

    function Wr() {
      var TT = GN(Vr());
      return TT.copy = function() {
        return dr(TT, Wr()).constant(TT.constant())
      }, ew.b.apply(TT, arguments)
    }

    function Br() {
      var TT = BN(Vr());
      return TT.copy = function() {
        return dr(TT, Br()).exponent(TT.exponent())
      }, ew.b.apply(TT, arguments)
    }

    function Fr() {
      return Br.apply(null, arguments).exponent(.5)
    }

    function Rr(TT, wT) {
      if ((yT = TT.length) > 1)
        for (var NT, dT, yT, rT = 1, xT = TT[wT[0]], YT = xT.length; rT < yT; ++rT)
          for (dT = xT, xT = TT[wT[rT]], NT = 0; NT < YT; ++NT) xT[NT][1] += xT[NT][0] = isNaN(dT[NT][1]) ? dT[NT][0] : dT[NT][1]
    }! function(TT) {
      Ud = function(TT) {
        var wT = TT.dateTime,
          NT = TT.date,
          dT = TT.time,
          yT = TT.periods,
          rT = TT.days,
          xT = TT.shortDays,
          YT = TT.months,
          GT = TT.shortMonths,
          oT = jd(yT),
          VT = Pd(yT),
          hT = jd(rT),
          mT = Pd(rT),
          WT = jd(xT),
          BT = Pd(xT),
          FT = jd(YT),
          RT = Pd(YT),
          ST = jd(GT),
          AT = Pd(GT),
          DT = {
            a: function(TT) {
              return xT[TT.getDay()]
            },
            A: function(TT) {
              return rT[TT.getDay()]
            },
            b: function(TT) {
              return GT[TT.getMonth()]
            },
            B: function(TT) {
              return YT[TT.getMonth()]
            },
            c: null,
            d: xy,
            e: xy,
            f: hy,
            g: fy,
            G: Xy,
            H: Yy,
            I: Gy,
            j: oy,
            L: Vy,
            m: my,
            M: Wy,
            p: function(TT) {
              return yT[+(TT.getHours() >= 12)]
            },
            q: function(TT) {
              return 1 + ~~(TT.getMonth() / 3)
            },
            Q: Zy,
            s: Iy,
            S: By,
            u: Fy,
            U: Ry,
            V: Ay,
            w: Dy,
            W: My,
            x: null,
            X: null,
            y: uy,
            Y: ky,
            Z: Uy,
            "%": Cy
          },
          MT = {
            a: function(TT) {
              return xT[TT.getUTCDay()]
            },
            A: function(TT) {
              return rT[TT.getUTCDay()]
            },
            b: function(TT) {
              return GT[TT.getUTCMonth()]
            },
            B: function(TT) {
              return YT[TT.getUTCMonth()]
            },
            c: null,
            d: ly,
            e: ly,
            f: Ey,
            g: ny,
            G: Jy,
            H: by,
            I: gy,
            j: ey,
            L: Ly,
            m: iy,
            M: cy,
            p: function(TT) {
              return yT[+(TT.getUTCHours() >= 12)]
            },
            q: function(TT) {
              return 1 + ~~(TT.getUTCMonth() / 3)
            },
            Q: Zy,
            s: Iy,
            S: Ky,
            u: jy,
            U: Py,
            V: zy,
            w: sy,
            W: ay,
            x: null,
            X: null,
            y: py,
            Y: vy,
            Z: Oy,
            "%": Cy
          },
          uT = {
            a: function(TT, wT, NT) {
              var dT = WT.exec(wT.slice(NT));
              return dT ? (TT.w = BT.get(dT[0].toLowerCase()), NT + dT[0].length) : -1
            },
            A: function(TT, wT, NT) {
              var dT = hT.exec(wT.slice(NT));
              return dT ? (TT.w = mT.get(dT[0].toLowerCase()), NT + dT[0].length) : -1
            },
            b: function(TT, wT, NT) {
              var dT = ST.exec(wT.slice(NT));
              return dT ? (TT.m = AT.get(dT[0].toLowerCase()), NT + dT[0].length) : -1
            },
            B: function(TT, wT, NT) {
              var dT = FT.exec(wT.slice(NT));
              return dT ? (TT.m = RT.get(dT[0].toLowerCase()), NT + dT[0].length) : -1
            },
            c: function(TT, NT, dT) {
              return XT(TT, wT, NT, dT)
            },
            d: Id,
            e: Id,
            f: Ny,
            g: Jd,
            G: vd,
            H: Qd,
            I: Qd,
            j: td,
            L: wy,
            m: Zd,
            M: Hd,
            p: function(TT, wT, NT) {
              var dT = oT.exec(wT.slice(NT));
              return dT ? (TT.p = VT.get(dT[0].toLowerCase()), NT + dT[0].length) : -1
            },
            q: Cd,
            Q: yy,
            s: ry,
            S: Ty,
            u: zd,
            U: sd,
            V: pd,
            w: qd,
            W: nd,
            x: function(TT, wT, dT) {
              return XT(TT, NT, wT, dT)
            },
            X: function(TT, wT, NT) {
              return XT(TT, dT, wT, NT)
            },
            y: Jd,
            Y: vd,
            Z: Od,
            "%": dy
          };

        function fT(TT, wT) {
          return function(NT) {
            var dT, yT, rT, xT = [],
              YT = -1,
              GT = 0,
              oT = TT.length;
            for (NT instanceof Date || (NT = new Date(+NT)); ++YT < oT;) 37 === TT.charCodeAt(YT) && (xT.push(TT.slice(GT, YT)), null != (yT = gd[dT = TT.charAt(++YT)]) ? dT = TT.charAt(++YT) : yT = "e" === dT ? " " : "0", (rT = wT[dT]) && (dT = rT(NT, yT)), xT.push(dT), GT = YT + 1);
            return xT.push(TT.slice(GT, YT)), xT.join("")
          }
        }

        function kT(TT, wT) {
          return function(NT) {
            var dT, yT, rT = Xd(1900, void 0, 1);
            if (XT(rT, TT, NT += "", 0) != NT.length) return null;
            if ("Q" in rT) return new Date(rT.Q);
            if ("s" in rT) return new Date(1e3 * rT.s + ("L" in rT ? rT.L : 0));
            if (wT && !("Z" in rT) && (rT.Z = 0), "p" in rT && (rT.H = rT.H % 12 + 12 * rT.p), void 0 === rT.m && (rT.m = "q" in rT ? rT.q : 0), "V" in rT) {
              if (rT.V < 1 || rT.V > 53) return null;
              "w" in rT || (rT.w = 1), "Z" in rT ? (yT = (dT = kd(Xd(rT.y, 0, 1))).getUTCDay(), dT = yT > 4 || 0 === yT ? Yd.ceil(dT) : Yd(dT), dT = ZN.offset(dT, 7 * (rT.V - 1)), rT.y = dT.getUTCFullYear(), rT.m = dT.getUTCMonth(), rT.d = dT.getUTCDate() + (rT.w + 6) % 7) : (yT = (dT = fd(Xd(rT.y, 0, 1))).getDay(), dT = yT > 4 || 0 === yT ? HN.ceil(dT) : HN(dT), dT = CN.offset(dT, 7 * (rT.V - 1)), rT.y = dT.getFullYear(), rT.m = dT.getMonth(), rT.d = dT.getDate() + (rT.w + 6) % 7)
            } else("W" in rT || "U" in rT) && ("w" in rT || (rT.w = "u" in rT ? rT.u % 7 : "W" in rT ? 1 : 0), yT = "Z" in rT ? kd(Xd(rT.y, 0, 1)).getUTCDay() : fd(Xd(rT.y, 0, 1)).getDay(), rT.m = 0, rT.d = "W" in rT ? (rT.w + 6) % 7 + 7 * rT.W - (yT + 5) % 7 : rT.w + 7 * rT.U - (yT + 6) % 7);
            return "Z" in rT ? (rT.H += rT.Z / 100 | 0, rT.M += rT.Z % 100, kd(rT)) : fd(rT)
          }
        }

        function XT(TT, wT, NT, dT) {
          for (var yT, rT, xT = 0, YT = wT.length, GT = NT.length; xT < YT;) {
            if (dT >= GT) return -1;
            if (37 === (yT = wT.charCodeAt(xT++))) {
              if (yT = wT.charAt(xT++), !(rT = uT[yT in gd ? wT.charAt(xT++) : yT]) || (dT = rT(TT, NT, dT)) < 0) return -1
            } else if (yT != NT.charCodeAt(dT++)) return -1
          }
          return dT
        }
        return DT.x = fT(NT, DT), DT.X = fT(dT, DT), DT.c = fT(wT, DT), MT.x = fT(NT, MT), MT.X = fT(dT, MT), MT.c = fT(wT, MT), {
          format: function(TT) {
            var wT = fT(TT += "", DT);
            return wT.toString = function() {
              return TT
            }, wT
          },
          parse: function(TT) {
            var wT = kT(TT += "", !1);
            return wT.toString = function() {
              return TT
            }, wT
          },
          utcFormat: function(TT) {
            var wT = fT(TT += "", MT);
            return wT.toString = function() {
              return TT
            }, wT
          },
          utcParse: function(TT) {
            var wT = kT(TT += "", !0);
            return wT.toString = function() {
              return TT
            }, wT
          }
        }
      }(TT), ld = Ud.format, Ud.parse, bd = Ud.utcFormat, Ud.utcParse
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
    var Sr = NT(8595),
      Ar = NT(8496);

    function Dr(TT) {
      for (var wT = TT.length, NT = new Array(wT); --wT >= 0;) NT[wT] = wT;
      return NT
    }

    function Mr(TT, wT) {
      return TT[wT]
    }

    function ur(TT) {
      const wT = [];
      return wT.key = TT, wT
    }
    var fr = NT(8552),
      kr = NT.n(fr),
      Xr = NT(8560),
      Ur = NT.n(Xr),
      lr = NT(7834),
      br = NT.n(lr),
      gr = NT(7698),
      er = NT.n(gr),
      Lr = NT(7611),
      Er = NT.n(Lr),
      ir = NT(7627),
      cr = NT.n(ir),
      Kr = NT(8567),
      jr = NT.n(Kr),
      Pr = NT(7616),
      qr = NT.n(Pr),
      zr = NT(8451),
      sr = NT.n(zr),
      ar = NT(8573),
      pr = NT.n(ar),
      nr = NT(7926),
      vr = NT.n(nr),
      Jr = NT(8580),
      Or = NT.n(Jr);

    function Cr(TT) {
      return function(TT) {
        if (Array.isArray(TT)) return Zr(TT)
      }(TT) || function(TT) {
        if ("undefined" !== typeof Symbol && Symbol.iterator in Object(TT)) return Array.from(TT)
      }(TT) || function(TT, wT) {
        if (!TT) return;
        if ("string" === typeof TT) return Zr(TT, wT);
        var NT = Object.prototype.toString.call(TT).slice(8, -1);
        "Object" === NT && TT.constructor && (NT = TT.constructor.name);
        if ("Map" === NT || "Set" === NT) return Array.from(TT);
        if ("Arguments" === NT || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(NT)) return Zr(TT, wT)
      }(TT) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Zr(TT, wT) {
      (null == wT || wT > TT.length) && (wT = TT.length);
      for (var NT = 0, dT = new Array(wT); NT < wT; NT++) dT[NT] = TT[NT];
      return dT
    }
    var Ir = function(TT) {
        return TT
      },
      tr = {
        "@@functional/placeholder": !0
      },
      Qr = function(TT) {
        return TT === tr
      },
      Hr = function(TT) {
        return function wT() {
          return 0 === arguments.length || 1 === arguments.length && Qr(arguments.length <= 0 ? void 0 : arguments[0]) ? wT : TT.apply(void 0, arguments)
        }
      },
      Tx = function TT(wT, NT) {
        return 1 === wT ? NT : Hr((function() {
          for (var dT = arguments.length, yT = new Array(dT), rT = 0; rT < dT; rT++) yT[rT] = arguments[rT];
          var xT = yT.filter((function(TT) {
            return TT !== tr
          })).length;
          return xT >= wT ? NT.apply(void 0, yT) : TT(wT - xT, Hr((function() {
            for (var TT = arguments.length, wT = new Array(TT), dT = 0; dT < TT; dT++) wT[dT] = arguments[dT];
            var rT = yT.map((function(TT) {
              return Qr(TT) ? wT.shift() : TT
            }));
            return NT.apply(void 0, Cr(rT).concat(wT))
          })))
        }))
      },
      wx = function(TT) {
        return Tx(TT.length, TT)
      },
      Nx = function(TT, wT) {
        for (var NT = [], dT = TT; dT < wT; ++dT) NT[dT - TT] = dT;
        return NT
      },
      dx = wx((function(TT, wT) {
        return Array.isArray(wT) ? wT.map(TT) : Object.keys(wT).map((function(TT) {
          return wT[TT]
        })).map(TT)
      })),
      yx = function() {
        for (var TT = arguments.length, wT = new Array(TT), NT = 0; NT < TT; NT++) wT[NT] = arguments[NT];
        if (!wT.length) return Ir;
        var dT = wT.reverse(),
          yT = dT[0],
          rT = dT.slice(1);
        return function() {
          return rT.reduce((function(TT, wT) {
            return wT(TT)
          }), yT.apply(void 0, arguments))
        }
      },
      rx = function(TT) {
        return Array.isArray(TT) ? TT.reverse() : TT.split("").reverse.join("")
      },
      xx = function(TT) {
        var wT = null,
          NT = null;
        return function() {
          for (var dT = arguments.length, yT = new Array(dT), rT = 0; rT < dT; rT++) yT[rT] = arguments[rT];
          return wT && yT.every((function(TT, NT) {
            return TT === wT[NT]
          })) ? NT : (wT = yT, NT = TT.apply(void 0, yT))
        }
      };
    const Yx = {
      rangeStep: function(TT, wT, NT) {
        for (var dT = new(Or())(TT), yT = 0, rT = []; dT.lt(wT) && yT < 1e5;) rT.push(dT.toNumber()), dT = dT.add(NT), yT++;
        return rT
      },
      getDigitCount: function(TT) {
        return 0 === TT ? 1 : Math.floor(new(Or())(TT).abs().log(10).toNumber()) + 1
      },
      interpolateNumber: wx((function(TT, wT, NT) {
        var dT = +TT;
        return dT + NT * (+wT - dT)
      })),
      uninterpolateNumber: wx((function(TT, wT, NT) {
        var dT = wT - +TT;
        return (NT - TT) / (dT = dT || 1 / 0)
      })),
      uninterpolateTruncation: wx((function(TT, wT, NT) {
        var dT = wT - +TT;
        return dT = dT || 1 / 0, Math.max(0, Math.min(1, (NT - TT) / dT))
      }))
    };

    function Gx(TT) {
      return function(TT) {
        if (Array.isArray(TT)) return hx(TT)
      }(TT) || function(TT) {
        if ("undefined" !== typeof Symbol && Symbol.iterator in Object(TT)) return Array.from(TT)
      }(TT) || Vx(TT) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function ox(TT, wT) {
      return function(TT) {
        if (Array.isArray(TT)) return TT
      }(TT) || function(TT, wT) {
        if ("undefined" === typeof Symbol || !(Symbol.iterator in Object(TT))) return;
        var NT = [],
          dT = !0,
          yT = !1,
          rT = void 0;
        try {
          for (var xT, YT = TT[Symbol.iterator](); !(dT = (xT = YT.next()).done) && (NT.push(xT.value), !wT || NT.length !== wT); dT = !0);
        } catch (GT) {
          yT = !0, rT = GT
        } finally {
          try {
            dT || null == YT.return || YT.return()
          } finally {
            if (yT) throw rT
          }
        }
        return NT
      }(TT, wT) || Vx(TT, wT) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Vx(TT, wT) {
      if (TT) {
        if ("string" === typeof TT) return hx(TT, wT);
        var NT = Object.prototype.toString.call(TT).slice(8, -1);
        return "Object" === NT && TT.constructor && (NT = TT.constructor.name), "Map" === NT || "Set" === NT ? Array.from(TT) : "Arguments" === NT || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(NT) ? hx(TT, wT) : void 0
      }
    }

    function hx(TT, wT) {
      (null == wT || wT > TT.length) && (wT = TT.length);
      for (var NT = 0, dT = new Array(wT); NT < wT; NT++) dT[NT] = TT[NT];
      return dT
    }

    function mx(TT) {
      var wT = ox(TT, 2),
        NT = wT[0],
        dT = wT[1],
        yT = NT,
        rT = dT;
      return NT > dT && (yT = dT, rT = NT), [yT, rT]
    }

    function Wx(TT, wT, NT) {
      if (TT.lte(0)) return new(Or())(0);
      var dT = Yx.getDigitCount(TT.toNumber()),
        yT = new(Or())(10).pow(dT),
        rT = TT.div(yT),
        xT = 1 !== dT ? .05 : .1,
        YT = new(Or())(Math.ceil(rT.div(xT).toNumber())).add(NT).mul(xT).mul(yT);
      return wT ? YT : new(Or())(Math.ceil(YT))
    }

    function Bx(TT, wT, NT) {
      var dT = 1,
        yT = new(Or())(TT);
      if (!yT.isint() && NT) {
        var rT = Math.abs(TT);
        rT < 1 ? (dT = new(Or())(10).pow(Yx.getDigitCount(TT) - 1), yT = new(Or())(Math.floor(yT.div(dT).toNumber())).mul(dT)) : rT > 1 && (yT = new(Or())(Math.floor(TT)))
      } else 0 === TT ? yT = new(Or())(Math.floor((wT - 1) / 2)) : NT || (yT = new(Or())(Math.floor(TT)));
      var xT = Math.floor((wT - 1) / 2);
      return yx(dx((function(TT) {
        return yT.add(new(Or())(TT - xT).mul(dT)).toNumber()
      })), Nx)(0, wT)
    }

    function Fx(TT, wT, NT, dT) {
      var yT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      if (!Number.isFinite((wT - TT) / (NT - 1))) return {
        step: new(Or())(0),
        tickMin: new(Or())(0),
        tickMax: new(Or())(0)
      };
      var rT, xT = Wx(new(Or())(wT).sub(TT).div(NT - 1), dT, yT);
      rT = TT <= 0 && wT >= 0 ? new(Or())(0) : (rT = new(Or())(TT).add(wT).div(2)).sub(new(Or())(rT).mod(xT));
      var YT = Math.ceil(rT.sub(TT).div(xT).toNumber()),
        GT = Math.ceil(new(Or())(wT).sub(rT).div(xT).toNumber()),
        oT = YT + GT + 1;
      return oT > NT ? Fx(TT, wT, NT, dT, yT + 1) : (oT < NT && (GT = wT > 0 ? GT + (NT - oT) : GT, YT = wT > 0 ? YT : YT + (NT - oT)), {
        step: xT,
        tickMin: rT.sub(new(Or())(YT).mul(xT)),
        tickMax: rT.add(new(Or())(GT).mul(xT))
      })
    }
    var Rx = xx((function(TT) {
        var wT = ox(TT, 2),
          NT = wT[0],
          dT = wT[1],
          yT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6,
          rT = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          xT = Math.max(yT, 2),
          YT = ox(mx([NT, dT]), 2),
          GT = YT[0],
          oT = YT[1];
        if (GT === -1 / 0 || oT === 1 / 0) {
          var VT = oT === 1 / 0 ? [GT].concat(Gx(Nx(0, yT - 1).map((function() {
            return 1 / 0
          })))) : [].concat(Gx(Nx(0, yT - 1).map((function() {
            return -1 / 0
          }))), [oT]);
          return NT > dT ? rx(VT) : VT
        }
        if (GT === oT) return Bx(GT, yT, rT);
        var hT = Fx(GT, oT, xT, rT),
          mT = hT.step,
          WT = hT.tickMin,
          BT = hT.tickMax,
          FT = Yx.rangeStep(WT, BT.add(new(Or())(.1).mul(mT)), mT);
        return NT > dT ? rx(FT) : FT
      })),
      Sx = (xx((function(TT) {
        var wT = ox(TT, 2),
          NT = wT[0],
          dT = wT[1],
          yT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6,
          rT = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          xT = Math.max(yT, 2),
          YT = ox(mx([NT, dT]), 2),
          GT = YT[0],
          oT = YT[1];
        if (GT === -1 / 0 || oT === 1 / 0) return [NT, dT];
        if (GT === oT) return Bx(GT, yT, rT);
        var VT = Wx(new(Or())(oT).sub(GT).div(xT - 1), rT, 0),
          hT = yx(dx((function(TT) {
            return new(Or())(GT).add(new(Or())(TT).mul(VT)).toNumber()
          })), Nx)(0, xT).filter((function(TT) {
            return TT >= GT && TT <= oT
          }));
        return NT > dT ? rx(hT) : hT
      })), xx((function(TT, wT) {
        var NT = ox(TT, 2),
          dT = NT[0],
          yT = NT[1],
          rT = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          xT = ox(mx([dT, yT]), 2),
          YT = xT[0],
          GT = xT[1];
        if (YT === -1 / 0 || GT === 1 / 0) return [dT, yT];
        if (YT === GT) return [YT];
        var oT = Math.max(wT, 2),
          VT = Wx(new(Or())(GT).sub(YT).div(oT - 1), rT, 0),
          hT = [].concat(Gx(Yx.rangeStep(new(Or())(YT), new(Or())(GT).sub(new(Or())(.99).mul(VT)), VT)), [GT]);
        return dT > yT ? rx(hT) : hT
      }))),
      Ax = NT(8583),
      Dx = NT(7602),
      Mx = NT(7848),
      ux = NT(8590);

    function fx(TT) {
      return fx = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(TT) {
        return typeof TT
      } : function(TT) {
        return TT && "function" == typeof Symbol && TT.constructor === Symbol && TT !== Symbol.prototype ? "symbol" : typeof TT
      }, fx(TT)
    }

    function kx(TT) {
      return function(TT) {
        if (Array.isArray(TT)) return Xx(TT)
      }(TT) || function(TT) {
        if ("undefined" !== typeof Symbol && null != TT[Symbol.iterator] || null != TT["@@iterator"]) return Array.from(TT)
      }(TT) || function(TT, wT) {
        if (!TT) return;
        if ("string" === typeof TT) return Xx(TT, wT);
        var NT = Object.prototype.toString.call(TT).slice(8, -1);
        "Object" === NT && TT.constructor && (NT = TT.constructor.name);
        if ("Map" === NT || "Set" === NT) return Array.from(TT);
        if ("Arguments" === NT || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(NT)) return Xx(TT, wT)
      }(TT) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Xx(TT, wT) {
      (null == wT || wT > TT.length) && (wT = TT.length);
      for (var NT = 0, dT = new Array(wT); NT < wT; NT++) dT[NT] = TT[NT];
      return dT
    }

    function Ux(TT, wT) {
      var NT = Object.keys(TT);
      if (Object.getOwnPropertySymbols) {
        var dT = Object.getOwnPropertySymbols(TT);
        wT && (dT = dT.filter((function(wT) {
          return Object.getOwnPropertyDescriptor(TT, wT).enumerable
        }))), NT.push.apply(NT, dT)
      }
      return NT
    }

    function lx(TT) {
      for (var wT = 1; wT < arguments.length; wT++) {
        var NT = null != arguments[wT] ? arguments[wT] : {};
        wT % 2 ? Ux(Object(NT), !0).forEach((function(wT) {
          bx(TT, wT, NT[wT])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(TT, Object.getOwnPropertyDescriptors(NT)) : Ux(Object(NT)).forEach((function(wT) {
          Object.defineProperty(TT, wT, Object.getOwnPropertyDescriptor(NT, wT))
        }))
      }
      return TT
    }

    function bx(TT, wT, NT) {
      return (wT = function(TT) {
        var wT = function(TT, wT) {
          if ("object" != fx(TT) || !TT) return TT;
          var NT = TT[Symbol.toPrimitive];
          if (void 0 !== NT) {
            var dT = NT.call(TT, wT || "default");
            if ("object" != fx(dT)) return dT;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === wT ? String : Number)(TT)
        }(TT, "string");
        return "symbol" == fx(wT) ? wT : wT + ""
      }(wT)) in TT ? Object.defineProperty(TT, wT, {
        value: NT,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : TT[wT] = NT, TT
    }

    function gx(TT, wT, NT) {
      return br()(TT) || br()(wT) ? NT : (0, Dx.w)(wT) ? cr()(TT, wT, NT) : er()(wT) ? wT(TT) : NT
    }

    function ex(TT, wT, NT, dT) {
      var yT = jr()(TT, (function(TT) {
        return gx(TT, wT)
      }));
      if ("number" === NT) {
        var rT = yT.filter((function(TT) {
          return (0, Dx.x)(TT) || parseFloat(TT)
        }));
        return rT.length ? [Ur()(rT), kr()(rT)] : [1 / 0, -1 / 0]
      }
      return (dT ? yT.filter((function(TT) {
        return !br()(TT)
      })) : yT).map((function(TT) {
        return (0, Dx.w)(TT) || TT instanceof Date ? TT : ""
      }))
    }
    var Lx = function(TT) {
        var wT, NT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          dT = arguments.length > 2 ? arguments[2] : void 0,
          yT = arguments.length > 3 ? arguments[3] : void 0,
          rT = -1,
          xT = null !== (wT = null === NT || void 0 === NT ? void 0 : NT.length) && void 0 !== wT ? wT : 0;
        if (xT <= 1) return 0;
        if (yT && "angleAxis" === yT.axisType && Math.abs(Math.abs(yT.range[1] - yT.range[0]) - 360) <= 1e-6)
          for (var YT = yT.range, GT = 0; GT < xT; GT++) {
            var oT = GT > 0 ? dT[GT - 1].coordinate : dT[xT - 1].coordinate,
              VT = dT[GT].coordinate,
              hT = GT >= xT - 1 ? dT[0].coordinate : dT[GT + 1].coordinate,
              mT = void 0;
            if ((0, Dx.F)(VT - oT) !== (0, Dx.F)(hT - VT)) {
              var WT = [];
              if ((0, Dx.F)(hT - VT) === (0, Dx.F)(YT[1] - YT[0])) {
                mT = hT;
                var BT = VT + YT[1] - YT[0];
                WT[0] = Math.min(BT, (BT + oT) / 2), WT[1] = Math.max(BT, (BT + oT) / 2)
              } else {
                mT = oT;
                var FT = hT + YT[1] - YT[0];
                WT[0] = Math.min(VT, (FT + VT) / 2), WT[1] = Math.max(VT, (FT + VT) / 2)
              }
              var RT = [Math.min(VT, (mT + VT) / 2), Math.max(VT, (mT + VT) / 2)];
              if (TT > RT[0] && TT <= RT[1] || TT >= WT[0] && TT <= WT[1]) {
                rT = dT[GT].index;
                break
              }
            } else {
              var ST = Math.min(oT, hT),
                AT = Math.max(oT, hT);
              if (TT > (ST + VT) / 2 && TT <= (AT + VT) / 2) {
                rT = dT[GT].index;
                break
              }
            }
          } else
            for (var DT = 0; DT < xT; DT++)
              if (0 === DT && TT <= (NT[DT].coordinate + NT[DT + 1].coordinate) / 2 || DT > 0 && DT < xT - 1 && TT > (NT[DT].coordinate + NT[DT - 1].coordinate) / 2 && TT <= (NT[DT].coordinate + NT[DT + 1].coordinate) / 2 || DT === xT - 1 && TT > (NT[DT].coordinate + NT[DT - 1].coordinate) / 2) {
                rT = NT[DT].index;
                break
              } return rT
      },
      Ex = function(TT) {
        var wT, NT, dT = TT.type.displayName,
          yT = null !== (wT = TT.type) && void 0 !== wT && wT.defaultProps ? lx(lx({}, TT.type.defaultProps), TT.props) : TT.props,
          rT = yT.stroke,
          xT = yT.fill;
        switch (dT) {
          case "Line":
            NT = rT;
            break;
          case "Area":
          case "Radar":
            NT = rT && "none" !== rT ? rT : xT;
            break;
          default:
            NT = xT
        }
        return NT
      },
      ix = function(TT) {
        var wT = TT.barSize,
          NT = TT.totalSize,
          dT = TT.stackGroups,
          yT = void 0 === dT ? {} : dT;
        if (!yT) return {};
        for (var rT = {}, xT = Object.keys(yT), YT = 0, GT = xT.length; YT < GT; YT++)
          for (var oT = yT[xT[YT]].stackGroups, VT = Object.keys(oT), hT = 0, mT = VT.length; hT < mT; hT++) {
            var WT = oT[VT[hT]],
              BT = WT.items,
              FT = WT.cateAxisId,
              RT = BT.filter((function(TT) {
                return (0, Mx.k)(TT.type).indexOf("Bar") >= 0
              }));
            if (RT && RT.length) {
              var ST = RT[0].type.defaultProps,
                AT = void 0 !== ST ? lx(lx({}, ST), RT[0].props) : RT[0].props,
                DT = AT.barSize,
                MT = AT[FT];
              rT[MT] || (rT[MT] = []);
              var uT = br()(DT) ? wT : DT;
              rT[MT].push({
                item: RT[0],
                stackList: RT.slice(1),
                barSize: br()(uT) ? void 0 : (0, Dx.o)(uT, NT, 0)
              })
            }
          }
        return rT
      },
      cx = function(TT) {
        var wT = TT.barGap,
          NT = TT.barCategoryGap,
          dT = TT.bandSize,
          yT = TT.sizeList,
          rT = void 0 === yT ? [] : yT,
          xT = TT.maxBarSize,
          YT = rT.length;
        if (YT < 1) return null;
        var GT, oT = (0, Dx.o)(wT, dT, 0, !0),
          VT = [];
        if (rT[0].barSize === +rT[0].barSize) {
          var hT = !1,
            mT = dT / YT,
            WT = rT.reduce((function(TT, wT) {
              return TT + wT.barSize || 0
            }), 0);
          (WT += (YT - 1) * oT) >= dT && (WT -= (YT - 1) * oT, oT = 0), WT >= dT && mT > 0 && (hT = !0, WT = YT * (mT *= .9));
          var BT = {
            offset: ((dT - WT) / 2 | 0) - oT,
            size: 0
          };
          GT = rT.reduce((function(TT, wT) {
            var NT = {
                item: wT.item,
                position: {
                  offset: BT.offset + BT.size + oT,
                  size: hT ? mT : wT.barSize
                }
              },
              dT = [].concat(kx(TT), [NT]);
            return BT = dT[dT.length - 1].position, wT.stackList && wT.stackList.length && wT.stackList.forEach((function(TT) {
              dT.push({
                item: TT,
                position: BT
              })
            })), dT
          }), VT)
        } else {
          var FT = (0, Dx.o)(NT, dT, 0, !0);
          dT - 2 * FT - (YT - 1) * oT <= 0 && (oT = 0);
          var RT = (dT - 2 * FT - (YT - 1) * oT) / YT;
          RT > 1 && (RT >>= 0);
          var ST = xT === +xT ? Math.min(RT, xT) : RT;
          GT = rT.reduce((function(TT, wT, NT) {
            var dT = [].concat(kx(TT), [{
              item: wT.item,
              position: {
                offset: FT + (RT + oT) * NT + (RT - ST) / 2,
                size: ST
              }
            }]);
            return wT.stackList && wT.stackList.length && wT.stackList.forEach((function(TT) {
              dT.push({
                item: TT,
                position: dT[dT.length - 1].position
              })
            })), dT
          }), VT)
        }
        return GT
      },
      Kx = function(TT, wT, NT, dT) {
        var yT = NT.children,
          rT = NT.width,
          xT = NT.margin,
          YT = rT - (xT.left || 0) - (xT.right || 0),
          GT = (0, ux.e)({
            children: yT,
            legendWidth: YT
          });
        if (GT) {
          var oT = dT || {},
            VT = oT.width,
            hT = oT.height,
            mT = GT.align,
            WT = GT.verticalAlign,
            BT = GT.layout;
          if (("vertical" === BT || "horizontal" === BT && "middle" === WT) && "center" !== mT && (0, Dx.x)(TT[mT])) return lx(lx({}, TT), {}, bx({}, mT, TT[mT] + (VT || 0)));
          if (("horizontal" === BT || "vertical" === BT && "center" === mT) && "middle" !== WT && (0, Dx.x)(TT[WT])) return lx(lx({}, TT), {}, bx({}, WT, TT[WT] + (hT || 0)))
        }
        return TT
      },
      jx = function(TT, wT, NT, dT, yT) {
        var rT = wT.props.children,
          xT = (0, Mx.g)(rT, Ax.d).filter((function(TT) {
            return function(TT, wT, NT) {
              return !!br()(wT) || ("horizontal" === TT ? "yAxis" === wT : "vertical" === TT || "x" === NT ? "xAxis" === wT : "y" !== NT || "yAxis" === wT)
            }(dT, yT, TT.props.direction)
          }));
        if (xT && xT.length) {
          var YT = xT.map((function(TT) {
            return TT.props.dataKey
          }));
          return TT.reduce((function(TT, wT) {
            var dT = gx(wT, NT);
            if (br()(dT)) return TT;
            var yT = Array.isArray(dT) ? [Ur()(dT), kr()(dT)] : [dT, dT],
              rT = YT.reduce((function(TT, NT) {
                var dT = gx(wT, NT, 0),
                  rT = yT[0] - Math.abs(Array.isArray(dT) ? dT[0] : dT),
                  xT = yT[1] + Math.abs(Array.isArray(dT) ? dT[1] : dT);
                return [Math.min(rT, TT[0]), Math.max(xT, TT[1])]
              }), [1 / 0, -1 / 0]);
            return [Math.min(rT[0], TT[0]), Math.max(rT[1], TT[1])]
          }), [1 / 0, -1 / 0])
        }
        return null
      },
      Px = function(TT, wT, NT, dT, yT) {
        var rT = wT.map((function(wT) {
          return jx(TT, wT, NT, yT, dT)
        })).filter((function(TT) {
          return !br()(TT)
        }));
        return rT && rT.length ? rT.reduce((function(TT, wT) {
          return [Math.min(TT[0], wT[0]), Math.max(TT[1], wT[1])]
        }), [1 / 0, -1 / 0]) : null
      },
      qx = function(TT, wT, NT, dT, yT) {
        var rT = wT.map((function(wT) {
          var rT = wT.props.dataKey;
          return "number" === NT && rT && jx(TT, wT, rT, dT) || ex(TT, rT, NT, yT)
        }));
        if ("number" === NT) return rT.reduce((function(TT, wT) {
          return [Math.min(TT[0], wT[0]), Math.max(TT[1], wT[1])]
        }), [1 / 0, -1 / 0]);
        var xT = {};
        return rT.reduce((function(TT, wT) {
          for (var NT = 0, dT = wT.length; NT < dT; NT++) xT[wT[NT]] || (xT[wT[NT]] = !0, TT.push(wT[NT]));
          return TT
        }), [])
      },
      zx = function(TT, wT) {
        return "horizontal" === TT && "xAxis" === wT || "vertical" === TT && "yAxis" === wT || "centric" === TT && "angleAxis" === wT || "radial" === TT && "radiusAxis" === wT
      },
      sx = function(TT, wT, NT, dT) {
        if (dT) return TT.map((function(TT) {
          return TT.coordinate
        }));
        var yT, rT, xT = TT.map((function(TT) {
          return TT.coordinate === wT && (yT = !0), TT.coordinate === NT && (rT = !0), TT.coordinate
        }));
        return yT || xT.push(wT), rT || xT.push(NT), xT
      },
      ax = function(TT, wT, NT) {
        if (!TT) return null;
        var dT = TT.scale,
          yT = TT.duplicateDomain,
          rT = TT.type,
          xT = TT.range,
          YT = "scaleBand" === TT.realScaleType ? dT.bandwidth() / 2 : 2,
          GT = (wT || NT) && "category" === rT && dT.bandwidth ? dT.bandwidth() / YT : 0;
        return GT = "angleAxis" === TT.axisType && (null === xT || void 0 === xT ? void 0 : xT.length) >= 2 ? 2 * (0, Dx.F)(xT[0] - xT[1]) * GT : GT, wT && (TT.ticks || TT.niceTicks) ? (TT.ticks || TT.niceTicks).map((function(TT) {
          var wT = yT ? yT.indexOf(TT) : TT;
          return {
            coordinate: dT(wT) + GT,
            value: TT,
            offset: GT
          }
        })).filter((function(TT) {
          return !qr()(TT.coordinate)
        })) : TT.isCategorical && TT.categoricalDomain ? TT.categoricalDomain.map((function(TT, wT) {
          return {
            coordinate: dT(TT) + GT,
            value: TT,
            index: wT,
            offset: GT
          }
        })) : dT.ticks && !NT ? dT.ticks(TT.tickCount).map((function(TT) {
          return {
            coordinate: dT(TT) + GT,
            value: TT,
            offset: GT
          }
        })) : dT.domain().map((function(TT, wT) {
          return {
            coordinate: dT(TT) + GT,
            value: yT ? yT[TT] : TT,
            index: wT,
            offset: GT
          }
        }))
      },
      px = new WeakMap,
      nx = function(TT, wT) {
        if ("function" !== typeof wT) return TT;
        px.has(TT) || px.set(TT, new WeakMap);
        var NT = px.get(TT);
        if (NT.has(wT)) return NT.get(wT);
        var dT = function() {
          TT.apply(void 0, arguments), wT.apply(void 0, arguments)
        };
        return NT.set(wT, dT), dT
      },
      vx = function(TT, wT, NT) {
        var rT = TT.scale,
          xT = TT.type,
          YT = TT.layout,
          GT = TT.axisType;
        if ("auto" === rT) return "radial" === YT && "radiusAxis" === GT ? {
          scale: yT.e(),
          realScaleType: "band"
        } : "radial" === YT && "angleAxis" === GT ? {
          scale: Zw(),
          realScaleType: "linear"
        } : "category" === xT && wT && (wT.indexOf("LineChart") >= 0 || wT.indexOf("AreaChart") >= 0 || wT.indexOf("ComposedChart") >= 0 && !NT) ? {
          scale: yT.i(),
          realScaleType: "point"
        } : "category" === xT ? {
          scale: yT.e(),
          realScaleType: "band"
        } : {
          scale: Zw(),
          realScaleType: "linear"
        };
        if (Er()(rT)) {
          var oT = "scale".concat(sr()(rT));
          return {
            scale: (dT[oT] || yT.i)(),
            realScaleType: dT[oT] ? oT : "point"
          }
        }
        return er()(rT) ? {
          scale: rT
        } : {
          scale: yT.i(),
          realScaleType: "point"
        }
      },
      Jx = 1e-4,
      Ox = function(TT) {
        var wT = TT.domain();
        if (wT && !(wT.length <= 2)) {
          var NT = wT.length,
            dT = TT.range(),
            yT = Math.min(dT[0], dT[1]) - Jx,
            rT = Math.max(dT[0], dT[1]) + Jx,
            xT = TT(wT[0]),
            YT = TT(wT[NT - 1]);
          (xT < yT || xT > rT || YT < yT || YT > rT) && TT.domain([wT[0], wT[NT - 1]])
        }
      },
      Cx = function(TT, wT) {
        if (!TT) return null;
        for (var NT = 0, dT = TT.length; NT < dT; NT++)
          if (TT[NT].item === wT) return TT[NT].position;
        return null
      },
      Zx = function(TT, wT) {
        if (!wT || 2 !== wT.length || !(0, Dx.x)(wT[0]) || !(0, Dx.x)(wT[1])) return TT;
        var NT = Math.min(wT[0], wT[1]),
          dT = Math.max(wT[0], wT[1]),
          yT = [TT[0], TT[1]];
        return (!(0, Dx.x)(TT[0]) || TT[0] < NT) && (yT[0] = NT), (!(0, Dx.x)(TT[1]) || TT[1] > dT) && (yT[1] = dT), yT[0] > dT && (yT[0] = dT), yT[1] < NT && (yT[1] = NT), yT
      },
      Ix = {
        sign: function(TT) {
          var wT = TT.length;
          if (!(wT <= 0))
            for (var NT = 0, dT = TT[0].length; NT < dT; ++NT)
              for (var yT = 0, rT = 0, xT = 0; xT < wT; ++xT) {
                var YT = qr()(TT[xT][NT][1]) ? TT[xT][NT][0] : TT[xT][NT][1];
                YT >= 0 ? (TT[xT][NT][0] = yT, TT[xT][NT][1] = yT + YT, yT = TT[xT][NT][1]) : (TT[xT][NT][0] = rT, TT[xT][NT][1] = rT + YT, rT = TT[xT][NT][1])
              }
        },
        expand: function(TT, wT) {
          if ((dT = TT.length) > 0) {
            for (var NT, dT, yT, rT = 0, xT = TT[0].length; rT < xT; ++rT) {
              for (yT = NT = 0; NT < dT; ++NT) yT += TT[NT][rT][1] || 0;
              if (yT)
                for (NT = 0; NT < dT; ++NT) TT[NT][rT][1] /= yT
            }
            Rr(TT, wT)
          }
        },
        none: Rr,
        silhouette: function(TT, wT) {
          if ((NT = TT.length) > 0) {
            for (var NT, dT = 0, yT = TT[wT[0]], rT = yT.length; dT < rT; ++dT) {
              for (var xT = 0, YT = 0; xT < NT; ++xT) YT += TT[xT][dT][1] || 0;
              yT[dT][1] += yT[dT][0] = -YT / 2
            }
            Rr(TT, wT)
          }
        },
        wiggle: function(TT, wT) {
          if ((yT = TT.length) > 0 && (dT = (NT = TT[wT[0]]).length) > 0) {
            for (var NT, dT, yT, rT = 0, xT = 1; xT < dT; ++xT) {
              for (var YT = 0, GT = 0, oT = 0; YT < yT; ++YT) {
                for (var VT = TT[wT[YT]], hT = VT[xT][1] || 0, mT = (hT - (VT[xT - 1][1] || 0)) / 2, WT = 0; WT < YT; ++WT) {
                  var BT = TT[wT[WT]];
                  mT += (BT[xT][1] || 0) - (BT[xT - 1][1] || 0)
                }
                GT += hT, oT += mT * hT
              }
              NT[xT - 1][1] += NT[xT - 1][0] = rT, GT && (rT -= oT / GT)
            }
            NT[xT - 1][1] += NT[xT - 1][0] = rT, Rr(TT, wT)
          }
        },
        positive: function(TT) {
          var wT = TT.length;
          if (!(wT <= 0))
            for (var NT = 0, dT = TT[0].length; NT < dT; ++NT)
              for (var yT = 0, rT = 0; rT < wT; ++rT) {
                var xT = qr()(TT[rT][NT][1]) ? TT[rT][NT][0] : TT[rT][NT][1];
                xT >= 0 ? (TT[rT][NT][0] = yT, TT[rT][NT][1] = yT + xT, yT = TT[rT][NT][1]) : (TT[rT][NT][0] = 0, TT[rT][NT][1] = 0)
              }
        }
      },
      tx = function(TT, wT, NT) {
        var dT = wT.map((function(TT) {
            return TT.props.dataKey
          })),
          yT = Ix[NT],
          rT = function() {
            var TT = (0, Ar.e)([]),
              wT = Dr,
              NT = Rr,
              dT = Mr;

            function yT(yT) {
              var rT, xT, YT = Array.from(TT.apply(this, arguments), ur),
                GT = YT.length,
                oT = -1;
              for (const TT of yT)
                for (rT = 0, ++oT; rT < GT; ++rT)(YT[rT][oT] = [0, +dT(TT, YT[rT].key, oT, yT)]).data = TT;
              for (rT = 0, xT = (0, Sr.e)(wT(YT)); rT < GT; ++rT) YT[xT[rT]].index = rT;
              return NT(YT, xT), YT
            }
            return yT.keys = function(wT) {
              return arguments.length ? (TT = "function" === typeof wT ? wT : (0, Ar.e)(Array.from(wT)), yT) : TT
            }, yT.value = function(TT) {
              return arguments.length ? (dT = "function" === typeof TT ? TT : (0, Ar.e)(+TT), yT) : dT
            }, yT.order = function(TT) {
              return arguments.length ? (wT = null == TT ? Dr : "function" === typeof TT ? TT : (0, Ar.e)(Array.from(TT)), yT) : wT
            }, yT.offset = function(TT) {
              return arguments.length ? (NT = null == TT ? Rr : TT, yT) : NT
            }, yT
          }().keys(dT).value((function(TT, wT) {
            return +gx(TT, wT, 0)
          })).order(Dr).offset(yT);
        return rT(TT)
      },
      Qx = function(TT, wT, NT, dT, yT, rT) {
        if (!TT) return null;
        var xT = (rT ? wT.reverse() : wT).reduce((function(TT, wT) {
          var yT, rT = null !== (yT = wT.type) && void 0 !== yT && yT.defaultProps ? lx(lx({}, wT.type.defaultProps), wT.props) : wT.props,
            xT = rT.stackId;
          if (rT.hide) return TT;
          var YT = rT[NT],
            GT = TT[YT] || {
              hasStack: !1,
              stackGroups: {}
            };
          if ((0, Dx.w)(xT)) {
            var oT = GT.stackGroups[xT] || {
              numericAxisId: NT,
              cateAxisId: dT,
              items: []
            };
            oT.items.push(wT), GT.hasStack = !0, GT.stackGroups[xT] = oT
          } else GT.stackGroups[(0, Dx.I)("_stackId_")] = {
            numericAxisId: NT,
            cateAxisId: dT,
            items: [wT]
          };
          return lx(lx({}, TT), {}, bx({}, YT, GT))
        }), {});
        return Object.keys(xT).reduce((function(wT, rT) {
          var YT = xT[rT];
          if (YT.hasStack) {
            YT.stackGroups = Object.keys(YT.stackGroups).reduce((function(wT, rT) {
              var xT = YT.stackGroups[rT];
              return lx(lx({}, wT), {}, bx({}, rT, {
                numericAxisId: NT,
                cateAxisId: dT,
                items: xT.items,
                stackedData: tx(TT, xT.items, yT)
              }))
            }), {})
          }
          return lx(lx({}, wT), {}, bx({}, rT, YT))
        }), {})
      },
      Hx = function(TT, wT) {
        var NT = wT.realScaleType,
          dT = wT.type,
          yT = wT.tickCount,
          rT = wT.originalDomain,
          xT = wT.allowDecimals,
          YT = NT || wT.scale;
        if ("auto" !== YT && "linear" !== YT) return null;
        if (yT && "number" === dT && rT && ("auto" === rT[0] || "auto" === rT[1])) {
          var GT = TT.domain();
          if (!GT.length) return null;
          var oT = Rx(GT, yT, xT);
          return TT.domain([Ur()(oT), kr()(oT)]), {
            niceTicks: oT
          }
        }
        if (yT && "number" === dT) {
          var VT = TT.domain();
          return {
            niceTicks: Sx(VT, yT, xT)
          }
        }
        return null
      };

    function TY(TT) {
      var wT = TT.axis,
        NT = TT.ticks,
        dT = TT.bandSize,
        yT = TT.entry,
        rT = TT.index,
        xT = TT.dataKey;
      if ("category" === wT.type) {
        if (!wT.allowDuplicatedCategory && wT.dataKey && !br()(yT[wT.dataKey])) {
          var YT = (0, Dx.i)(NT, "value", yT[wT.dataKey]);
          if (YT) return YT.coordinate + dT / 2
        }
        return NT[rT] ? NT[rT].coordinate + dT / 2 : null
      }
      var GT = gx(yT, br()(xT) ? wT.dataKey : xT);
      return br()(GT) ? null : wT.scale(GT)
    }
    var wY = function(TT) {
        var wT = TT.axis,
          NT = TT.ticks,
          dT = TT.offset,
          yT = TT.bandSize,
          rT = TT.entry,
          xT = TT.index;
        if ("category" === wT.type) return NT[xT] ? NT[xT].coordinate + dT : null;
        var YT = gx(rT, wT.dataKey, wT.domain[xT]);
        return br()(YT) ? null : wT.scale(YT) - yT / 2 + dT
      },
      NY = function(TT) {
        var wT = TT.numericAxis,
          NT = wT.scale.domain();
        if ("number" === wT.type) {
          var dT = Math.min(NT[0], NT[1]),
            yT = Math.max(NT[0], NT[1]);
          return dT <= 0 && yT >= 0 ? 0 : yT < 0 ? yT : dT
        }
        return NT[0]
      },
      dY = function(TT, wT) {
        var NT, dT = (null !== (NT = TT.type) && void 0 !== NT && NT.defaultProps ? lx(lx({}, TT.type.defaultProps), TT.props) : TT.props).stackId;
        if ((0, Dx.w)(dT)) {
          var yT = wT[dT];
          if (yT) {
            var rT = yT.items.indexOf(TT);
            return rT >= 0 ? yT.stackedData[rT] : null
          }
        }
        return null
      },
      yY = function(TT, wT, NT) {
        return Object.keys(TT).reduce((function(dT, yT) {
          var rT = TT[yT].stackedData.reduce((function(TT, dT) {
            var yT = dT.slice(wT, NT + 1).reduce((function(TT, wT) {
              return [Ur()(wT.concat([TT[0]]).filter(Dx.x)), kr()(wT.concat([TT[1]]).filter(Dx.x))]
            }), [1 / 0, -1 / 0]);
            return [Math.min(TT[0], yT[0]), Math.max(TT[1], yT[1])]
          }), [1 / 0, -1 / 0]);
          return [Math.min(rT[0], dT[0]), Math.max(rT[1], dT[1])]
        }), [1 / 0, -1 / 0]).map((function(TT) {
          return TT === 1 / 0 || TT === -1 / 0 ? 0 : TT
        }))
      },
      rY = /^dataMin[\s]*-[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,
      xY = /^dataMax[\s]*\+[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,
      YY = function(TT, wT, NT) {
        if (er()(TT)) return TT(wT, NT);
        if (!Array.isArray(TT)) return wT;
        var dT = [];
        if ((0, Dx.x)(TT[0])) dT[0] = NT ? TT[0] : Math.min(TT[0], wT[0]);
        else if (rY.test(TT[0])) {
          var yT = +rY.exec(TT[0])[1];
          dT[0] = wT[0] - yT
        } else er()(TT[0]) ? dT[0] = TT[0](wT[0]) : dT[0] = wT[0];
        if ((0, Dx.x)(TT[1])) dT[1] = NT ? TT[1] : Math.max(TT[1], wT[1]);
        else if (xY.test(TT[1])) {
          var rT = +xY.exec(TT[1])[1];
          dT[1] = wT[1] + rT
        } else er()(TT[1]) ? dT[1] = TT[1](wT[1]) : dT[1] = wT[1];
        return dT
      },
      GY = function(TT, wT, NT) {
        if (TT && TT.scale && TT.scale.bandwidth) {
          var dT = TT.scale.bandwidth();
          if (!NT || dT > 0) return dT
        }
        if (TT && wT && wT.length >= 2) {
          for (var yT = vr()(wT, (function(TT) {
              return TT.coordinate
            })), rT = 1 / 0, xT = 1, YT = yT.length; xT < YT; xT++) {
            var GT = yT[xT],
              oT = yT[xT - 1];
            rT = Math.min((GT.coordinate || 0) - (oT.coordinate || 0), rT)
          }
          return rT === 1 / 0 ? 0 : rT
        }
        return NT ? void 0 : 0
      },
      oY = function(TT, wT, NT) {
        return TT && TT.length ? pr()(TT, cr()(NT, "type.defaultProps.domain")) ? wT : TT : wT
      },
      VY = function(TT, wT) {
        var NT = TT.type.defaultProps ? lx(lx({}, TT.type.defaultProps), TT.props) : TT.props,
          dT = NT.dataKey,
          yT = NT.name,
          rT = NT.unit,
          xT = NT.formatter,
          YT = NT.tooltipType,
          GT = NT.chartType,
          oT = NT.hide;
        return lx(lx({}, (0, Mx.e)(TT, !1)), {}, {
          dataKey: dT,
          unit: rT,
          formatter: xT,
          name: yT || dT,
          color: Ex(TT),
          value: gx(wT, dT),
          type: YT,
          payload: wT,
          chartType: GT,
          hide: oT
        })
      }
  },
  8530: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => mT,
      e: () => hT
    });
    var dT = NT(8365);

    function yT(TT) {
      return yT = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(TT) {
        return typeof TT
      } : function(TT) {
        return TT && "function" == typeof Symbol && TT.constructor === Symbol && TT !== Symbol.prototype ? "symbol" : typeof TT
      }, yT(TT)
    }

    function rT(TT, wT) {
      var NT = Object.keys(TT);
      if (Object.getOwnPropertySymbols) {
        var dT = Object.getOwnPropertySymbols(TT);
        wT && (dT = dT.filter((function(wT) {
          return Object.getOwnPropertyDescriptor(TT, wT).enumerable
        }))), NT.push.apply(NT, dT)
      }
      return NT
    }

    function xT(TT) {
      for (var wT = 1; wT < arguments.length; wT++) {
        var NT = null != arguments[wT] ? arguments[wT] : {};
        wT % 2 ? rT(Object(NT), !0).forEach((function(wT) {
          YT(TT, wT, NT[wT])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(TT, Object.getOwnPropertyDescriptors(NT)) : rT(Object(NT)).forEach((function(wT) {
          Object.defineProperty(TT, wT, Object.getOwnPropertyDescriptor(NT, wT))
        }))
      }
      return TT
    }

    function YT(TT, wT, NT) {
      return (wT = function(TT) {
        var wT = function(TT, wT) {
          if ("object" != yT(TT) || !TT) return TT;
          var NT = TT[Symbol.toPrimitive];
          if (void 0 !== NT) {
            var dT = NT.call(TT, wT || "default");
            if ("object" != yT(dT)) return dT;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === wT ? String : Number)(TT)
        }(TT, "string");
        return "symbol" == yT(wT) ? wT : wT + ""
      }(wT)) in TT ? Object.defineProperty(TT, wT, {
        value: NT,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : TT[wT] = NT, TT
    }
    var GT = {
        widthCache: {},
        cacheCount: 0
      },
      oT = {
        position: "absolute",
        top: "-20000px",
        left: 0,
        padding: 0,
        margin: 0,
        border: "none",
        whiteSpace: "pre"
      },
      VT = "recharts_measurement_span";
    var hT = function(TT) {
        var wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (void 0 === TT || null === TT || dT.d.isSsr) return {
          width: 0,
          height: 0
        };
        var NT = function(TT) {
            var wT = xT({}, TT);
            return Object.keys(wT).forEach((function(TT) {
              wT[TT] || delete wT[TT]
            })), wT
          }(wT),
          yT = JSON.stringify({
            text: TT,
            copyStyle: NT
          });
        if (GT.widthCache[yT]) return GT.widthCache[yT];
        try {
          var rT = document.getElementById(VT);
          rT || ((rT = document.createElement("span")).setAttribute("id", VT), rT.setAttribute("aria-hidden", "true"), document.body.appendChild(rT));
          var YT = xT(xT({}, oT), NT);
          Object.assign(rT.style, YT), rT.textContent = "".concat(TT);
          var hT = rT.getBoundingClientRect(),
            mT = {
              width: hT.width,
              height: hT.height
            };
          return GT.widthCache[yT] = mT, ++GT.cacheCount > 2e3 && (GT.cacheCount = 0, GT.widthCache = {}), mT
        } catch (WT) {
          return {
            width: 0,
            height: 0
          }
        }
      },
      mT = function(TT) {
        return {
          top: TT.top + window.scrollY - document.documentElement.clientTop,
          left: TT.left + window.scrollX - document.documentElement.clientLeft
        }
      }
  },
  7602: (TT, wT, NT) => {
    NT.d(wT, {
      B: () => BT,
      F: () => WT,
      I: () => DT,
      e: () => lT,
      i: () => XT,
      j: () => uT,
      m: () => UT,
      o: () => MT,
      q: () => fT,
      r: () => kT,
      t: () => RT,
      w: () => ST,
      x: () => FT
    });
    var dT = NT(7611),
      yT = NT.n(dT),
      rT = NT(7616),
      xT = NT.n(rT),
      YT = NT(7627),
      GT = NT.n(YT),
      oT = NT(7624),
      VT = NT.n(oT),
      hT = NT(7834),
      mT = NT.n(hT),
      WT = function(TT) {
        return 0 === TT ? 0 : TT > 0 ? 1 : -1
      },
      BT = function(TT) {
        return yT()(TT) && TT.indexOf("%") === TT.length - 1
      },
      FT = function(TT) {
        return VT()(TT) && !xT()(TT)
      },
      RT = function(TT) {
        return mT()(TT)
      },
      ST = function(TT) {
        return FT(TT) || yT()(TT)
      },
      AT = 0,
      DT = function(TT) {
        var wT = ++AT;
        return "".concat(TT || "").concat(wT)
      },
      MT = function(TT, wT) {
        var NT, dT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          rT = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (!FT(TT) && !yT()(TT)) return dT;
        if (BT(TT)) {
          var YT = TT.indexOf("%");
          NT = wT * parseFloat(TT.slice(0, YT)) / 100
        } else NT = +TT;
        return xT()(NT) && (NT = dT), rT && NT > wT && (NT = wT), NT
      },
      uT = function(TT) {
        if (!TT) return null;
        var wT = Object.keys(TT);
        return wT && wT.length ? TT[wT[0]] : null
      },
      fT = function(TT) {
        if (!Array.isArray(TT)) return !1;
        for (var wT = TT.length, NT = {}, dT = 0; dT < wT; dT++) {
          if (NT[TT[dT]]) return !0;
          NT[TT[dT]] = !0
        }
        return !1
      },
      kT = function(TT, wT) {
        return FT(TT) && FT(wT) ? function(NT) {
          return TT + NT * (wT - TT)
        } : function() {
          return wT
        }
      };

    function XT(TT, wT, NT) {
      return TT && TT.length ? TT.find((function(TT) {
        return TT && ("function" === typeof wT ? wT(TT) : GT()(TT, wT)) === NT
      })) : null
    }
    var UT = function(TT) {
        if (!TT || !TT.length) return null;
        for (var wT = TT.length, NT = 0, dT = 0, yT = 0, rT = 0, xT = 1 / 0, YT = -1 / 0, GT = 0, oT = 0, VT = 0; VT < wT; VT++) NT += GT = TT[VT].cx || 0, dT += oT = TT[VT].cy || 0, yT += GT * oT, rT += GT * GT, xT = Math.min(xT, GT), YT = Math.max(YT, GT);
        var hT = wT * rT !== NT * NT ? (wT * yT - NT * dT) / (wT * rT - NT * NT) : 0;
        return {
          xmin: xT,
          xmax: YT,
          a: hT,
          b: (dT - hT * NT) / wT
        }
      },
      lT = function(TT, wT) {
        return FT(TT) && FT(wT) ? TT - wT : yT()(TT) && yT()(wT) ? TT.localeCompare(wT) : TT instanceof Date && wT instanceof Date ? TT.getTime() - wT.getTime() : String(TT).localeCompare(String(wT))
      }
  },
  8365: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => dT
    });
    var dT = {
      isSsr: !("undefined" !== typeof window && window.document && window.document.createElement && window.setTimeout),
      get: function(TT) {
        return dT[TT]
      },
      set: function(TT, wT) {
        if ("string" === typeof TT) dT[TT] = wT;
        else {
          var NT = Object.keys(TT);
          NT && NT.length && NT.forEach((function(wT) {
            dT[wT] = TT[wT]
          }))
        }
      }
    }
  },
  8610: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => dT
    });
    var dT = function(TT, wT) {
      var NT = TT.alwaysShow,
        dT = TT.ifOverflow;
      return NT && (dT = "extendDomain"), dT === wT
    }
  },
  7843: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => dT
    });
    var dT = function(TT, wT) {
      for (var NT = arguments.length, dT = new Array(NT > 2 ? NT - 2 : 0), yT = 2; yT < NT; yT++) dT[yT - 2] = arguments[yT]
    }
  },
  8604: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => YT,
      g: () => mT,
      h: () => oT
    });
    NT(7834), NT(78), NT(7698);

    function dT(TT) {
      return dT = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(TT) {
        return typeof TT
      } : function(TT) {
        return TT && "function" == typeof Symbol && TT.constructor === Symbol && TT !== Symbol.prototype ? "symbol" : typeof TT
      }, dT(TT)
    }

    function yT(TT, wT) {
      var NT = Object.keys(TT);
      if (Object.getOwnPropertySymbols) {
        var dT = Object.getOwnPropertySymbols(TT);
        wT && (dT = dT.filter((function(wT) {
          return Object.getOwnPropertyDescriptor(TT, wT).enumerable
        }))), NT.push.apply(NT, dT)
      }
      return NT
    }

    function rT(TT) {
      for (var wT = 1; wT < arguments.length; wT++) {
        var NT = null != arguments[wT] ? arguments[wT] : {};
        wT % 2 ? yT(Object(NT), !0).forEach((function(wT) {
          xT(TT, wT, NT[wT])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(TT, Object.getOwnPropertyDescriptors(NT)) : yT(Object(NT)).forEach((function(wT) {
          Object.defineProperty(TT, wT, Object.getOwnPropertyDescriptor(NT, wT))
        }))
      }
      return TT
    }

    function xT(TT, wT, NT) {
      return (wT = function(TT) {
        var wT = function(TT, wT) {
          if ("object" != dT(TT) || !TT) return TT;
          var NT = TT[Symbol.toPrimitive];
          if (void 0 !== NT) {
            var yT = NT.call(TT, wT || "default");
            if ("object" != dT(yT)) return yT;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === wT ? String : Number)(TT)
        }(TT, "string");
        return "symbol" == dT(wT) ? wT : wT + ""
      }(wT)) in TT ? Object.defineProperty(TT, wT, {
        value: NT,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : TT[wT] = NT, TT
    }
    var YT = Math.PI / 180,
      GT = function(TT) {
        return 180 * TT / Math.PI
      },
      oT = function(TT, wT, NT, dT) {
        return {
          x: TT + Math.cos(-YT * dT) * NT,
          y: wT + Math.sin(-YT * dT) * NT
        }
      },
      VT = function(TT, wT) {
        var NT = TT.x,
          dT = TT.y,
          yT = wT.cx,
          rT = wT.cy,
          xT = function(TT, wT) {
            var NT = TT.x,
              dT = TT.y,
              yT = wT.x,
              rT = wT.y;
            return Math.sqrt(Math.pow(NT - yT, 2) + Math.pow(dT - rT, 2))
          }({
            x: NT,
            y: dT
          }, {
            x: yT,
            y: rT
          });
        if (xT <= 0) return {
          radius: xT
        };
        var YT = (NT - yT) / xT,
          oT = Math.acos(YT);
        return dT > rT && (oT = 2 * Math.PI - oT), {
          radius: xT,
          angle: GT(oT),
          angleInRadian: oT
        }
      },
      hT = function(TT, wT) {
        var NT = wT.startAngle,
          dT = wT.endAngle,
          yT = Math.floor(NT / 360),
          rT = Math.floor(dT / 360);
        return TT + 360 * Math.min(yT, rT)
      },
      mT = function(TT, wT) {
        var NT = TT.x,
          dT = TT.y,
          yT = VT({
            x: NT,
            y: dT
          }, wT),
          xT = yT.radius,
          YT = yT.angle,
          GT = wT.innerRadius,
          oT = wT.outerRadius;
        if (xT < GT || xT > oT) return !1;
        if (0 === xT) return !0;
        var mT, WT = function(TT) {
            var wT = TT.startAngle,
              NT = TT.endAngle,
              dT = Math.floor(wT / 360),
              yT = Math.floor(NT / 360),
              rT = Math.min(dT, yT);
            return {
              startAngle: wT - 360 * rT,
              endAngle: NT - 360 * rT
            }
          }(wT),
          BT = WT.startAngle,
          FT = WT.endAngle,
          RT = YT;
        if (BT <= FT) {
          for (; RT > FT;) RT -= 360;
          for (; RT < BT;) RT += 360;
          mT = RT >= BT && RT <= FT
        } else {
          for (; RT > BT;) RT -= 360;
          for (; RT < FT;) RT += 360;
          mT = RT >= FT && RT <= BT
        }
        return mT ? rT(rT({}, wT), {}, {
          radius: xT,
          angle: hT(RT, wT)
        }) : null
      }
  },
  7848: (TT, wT, NT) => {
    NT.d(wT, {
      A: () => eT,
      e: () => cT,
      g: () => bT,
      j: () => gT,
      k: () => kT,
      m: () => qT,
      p: () => iT,
      s: () => KT,
      v: () => zT,
      z: () => PT
    });
    var dT = NT(7627),
      yT = NT.n(dT),
      rT = NT(7834),
      xT = NT.n(rT),
      YT = NT(7611),
      GT = NT.n(YT),
      oT = NT(7698),
      VT = NT.n(oT),
      hT = NT(7522),
      mT = NT.n(hT),
      WT = NT(78),
      BT = NT(7856),
      FT = NT(7602),
      RT = NT(7867),
      ST = NT(7871),
      AT = ["children"],
      DT = ["children"];

    function MT(TT, wT) {
      if (null == TT) return {};
      var NT, dT, yT = function(TT, wT) {
        if (null == TT) return {};
        var NT = {};
        for (var dT in TT)
          if (Object.prototype.hasOwnProperty.call(TT, dT)) {
            if (wT.indexOf(dT) >= 0) continue;
            NT[dT] = TT[dT]
          } return NT
      }(TT, wT);
      if (Object.getOwnPropertySymbols) {
        var rT = Object.getOwnPropertySymbols(TT);
        for (dT = 0; dT < rT.length; dT++) NT = rT[dT], wT.indexOf(NT) >= 0 || Object.prototype.propertyIsEnumerable.call(TT, NT) && (yT[NT] = TT[NT])
      }
      return yT
    }

    function uT(TT) {
      return uT = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(TT) {
        return typeof TT
      } : function(TT) {
        return TT && "function" == typeof Symbol && TT.constructor === Symbol && TT !== Symbol.prototype ? "symbol" : typeof TT
      }, uT(TT)
    }
    var fT = {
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
      kT = function(TT) {
        return "string" === typeof TT ? TT : TT ? TT.displayName || TT.name || "Component" : ""
      },
      XT = null,
      UT = null,
      lT = function TT(wT) {
        if (wT === XT && Array.isArray(UT)) return UT;
        var NT = [];
        return WT.Children.forEach(wT, (function(wT) {
          xT()(wT) || ((0, BT.isFragment)(wT) ? NT = NT.concat(TT(wT.props.children)) : NT.push(wT))
        })), UT = NT, XT = wT, NT
      };

    function bT(TT, wT) {
      var NT = [],
        dT = [];
      return dT = Array.isArray(wT) ? wT.map((function(TT) {
        return kT(TT)
      })) : [kT(wT)], lT(TT).forEach((function(TT) {
        var wT = yT()(TT, "type.displayName") || yT()(TT, "type.name"); - 1 !== dT.indexOf(wT) && NT.push(TT)
      })), NT
    }

    function gT(TT, wT) {
      var NT = bT(TT, wT);
      return NT && NT[0]
    }
    var eT = function(TT) {
        if (!TT || !TT.props) return !1;
        var wT = TT.props,
          NT = wT.width,
          dT = wT.height;
        return !(!(0, FT.x)(NT) || NT <= 0 || !(0, FT.x)(dT) || dT <= 0)
      },
      LT = ["a", "altGlyph", "altGlyphDef", "altGlyphItem", "animate", "animateColor", "animateMotion", "animateTransform", "circle", "clipPath", "color-profile", "cursor", "defs", "desc", "ellipse", "feBlend", "feColormatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence", "filter", "font", "font-face", "font-face-format", "font-face-name", "font-face-url", "foreignObject", "g", "glyph", "glyphRef", "hkern", "image", "line", "lineGradient", "marker", "mask", "metadata", "missing-glyph", "mpath", "path", "pattern", "polygon", "polyline", "radialGradient", "rect", "script", "set", "stop", "style", "svg", "switch", "symbol", "text", "textPath", "title", "tref", "tspan", "use", "view", "vkern"],
      ET = function(TT) {
        return TT && TT.type && GT()(TT.type) && LT.indexOf(TT.type) >= 0
      },
      iT = function(TT) {
        return TT && "object" === uT(TT) && "clipDot" in TT
      },
      cT = function(TT, wT, NT) {
        if (!TT || "function" === typeof TT || "boolean" === typeof TT) return null;
        var dT = TT;
        if ((0, WT.isValidElement)(TT) && (dT = TT.props), !mT()(dT)) return null;
        var yT = {};
        return Object.keys(dT).forEach((function(TT) {
          var rT;
          (function(TT, wT, NT, dT) {
            var yT, rT = null !== (yT = null === ST.i || void 0 === ST.i ? void 0 : ST.i[dT]) && void 0 !== yT ? yT : [];
            return wT.startsWith("data-") || !VT()(TT) && (dT && rT.includes(wT) || ST.m.includes(wT)) || NT && ST.e.includes(wT)
          })(null === (rT = dT) || void 0 === rT ? void 0 : rT[TT], TT, wT, NT) && (yT[TT] = dT[TT])
        })), yT
      },
      KT = function TT(wT, NT) {
        if (wT === NT) return !0;
        var dT = WT.Children.count(wT);
        if (dT !== WT.Children.count(NT)) return !1;
        if (0 === dT) return !0;
        if (1 === dT) return jT(Array.isArray(wT) ? wT[0] : wT, Array.isArray(NT) ? NT[0] : NT);
        for (var yT = 0; yT < dT; yT++) {
          var rT = wT[yT],
            xT = NT[yT];
          if (Array.isArray(rT) || Array.isArray(xT)) {
            if (!TT(rT, xT)) return !1
          } else if (!jT(rT, xT)) return !1
        }
        return !0
      },
      jT = function(TT, wT) {
        if (xT()(TT) && xT()(wT)) return !0;
        if (!xT()(TT) && !xT()(wT)) {
          var NT = TT.props || {},
            dT = NT.children,
            yT = MT(NT, AT),
            rT = wT.props || {},
            YT = rT.children,
            GT = MT(rT, DT);
          return dT && YT ? (0, RT.e)(yT, GT) && KT(dT, YT) : !dT && !YT && (0, RT.e)(yT, GT)
        }
        return !1
      },
      PT = function(TT, wT) {
        var NT = [],
          dT = {};
        return lT(TT).forEach((function(TT, yT) {
          if (ET(TT)) NT.push(TT);
          else if (TT) {
            var rT = kT(TT.type),
              xT = wT[rT] || {},
              YT = xT.handler,
              GT = xT.once;
            if (YT && (!GT || !dT[rT])) {
              var oT = YT(TT, rT, yT);
              NT.push(oT), dT[rT] = !0
            }
          }
        })), NT
      },
      qT = function(TT) {
        var wT = TT && TT.type;
        return wT && fT[wT] ? fT[wT] : null
      },
      zT = function(TT, wT) {
        return lT(wT).indexOf(TT)
      }
  },
  7867: (TT, wT, NT) => {
    function dT(TT, wT) {
      for (var NT in TT)
        if ({}.hasOwnProperty.call(TT, NT) && (!{}.hasOwnProperty.call(wT, NT) || TT[NT] !== wT[NT])) return !1;
      for (var dT in wT)
        if ({}.hasOwnProperty.call(wT, dT) && !{}.hasOwnProperty.call(TT, dT)) return !1;
      return !0
    }
    NT.d(wT, {
      e: () => dT
    })
  },
  8590: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => VT
    });
    var dT = NT(8443),
      yT = NT(8534),
      rT = NT(7848);

    function xT(TT) {
      return xT = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(TT) {
        return typeof TT
      } : function(TT) {
        return TT && "function" == typeof Symbol && TT.constructor === Symbol && TT !== Symbol.prototype ? "symbol" : typeof TT
      }, xT(TT)
    }

    function YT(TT, wT) {
      var NT = Object.keys(TT);
      if (Object.getOwnPropertySymbols) {
        var dT = Object.getOwnPropertySymbols(TT);
        wT && (dT = dT.filter((function(wT) {
          return Object.getOwnPropertyDescriptor(TT, wT).enumerable
        }))), NT.push.apply(NT, dT)
      }
      return NT
    }

    function GT(TT) {
      for (var wT = 1; wT < arguments.length; wT++) {
        var NT = null != arguments[wT] ? arguments[wT] : {};
        wT % 2 ? YT(Object(NT), !0).forEach((function(wT) {
          oT(TT, wT, NT[wT])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(TT, Object.getOwnPropertyDescriptors(NT)) : YT(Object(NT)).forEach((function(wT) {
          Object.defineProperty(TT, wT, Object.getOwnPropertyDescriptor(NT, wT))
        }))
      }
      return TT
    }

    function oT(TT, wT, NT) {
      return (wT = function(TT) {
        var wT = function(TT, wT) {
          if ("object" != xT(TT) || !TT) return TT;
          var NT = TT[Symbol.toPrimitive];
          if (void 0 !== NT) {
            var dT = NT.call(TT, wT || "default");
            if ("object" != xT(dT)) return dT;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === wT ? String : Number)(TT)
        }(TT, "string");
        return "symbol" == xT(wT) ? wT : wT + ""
      }(wT)) in TT ? Object.defineProperty(TT, wT, {
        value: NT,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : TT[wT] = NT, TT
    }
    var VT = function(TT) {
      var wT = TT.children,
        NT = TT.formattedGraphicalItems,
        xT = TT.legendWidth,
        YT = TT.legendContent,
        oT = (0, rT.j)(wT, dT.e);
      if (!oT) return null;
      var VT, hT = dT.e.defaultProps,
        mT = void 0 !== hT ? GT(GT({}, hT), oT.props) : {};
      return VT = oT.props && oT.props.payload ? oT.props && oT.props.payload : "children" === YT ? (NT || []).reduce((function(TT, wT) {
        var NT = wT.item,
          dT = wT.props,
          yT = dT.sectors || dT.data || [];
        return TT.concat(yT.map((function(TT) {
          return {
            type: oT.props.iconType || NT.props.legendType,
            value: TT.name,
            color: TT.fill,
            payload: TT
          }
        })))
      }), []) : (NT || []).map((function(TT) {
        var wT = TT.item,
          NT = wT.type.defaultProps,
          dT = void 0 !== NT ? GT(GT({}, NT), wT.props) : {},
          rT = dT.dataKey,
          xT = dT.name,
          YT = dT.legendType;
        return {
          inactive: dT.hide,
          dataKey: rT,
          type: mT.iconType || YT || "square",
          color: (0, yT.N)(wT),
          value: xT || rT,
          payload: dT
        }
      })), GT(GT(GT({}, mT), dT.e.getWithHeight(oT, xT)), {}, {
        payload: VT,
        item: oT
      })
    }
  },
  8373: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => YT
    });
    var dT = NT(8380),
      yT = NT.n(dT),
      rT = NT(7698),
      xT = NT.n(rT);

    function YT(TT, wT, NT) {
      return !0 === wT ? yT()(TT, NT) : xT()(wT) ? yT()(TT, wT) : TT
    }
  },
  7871: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => VT,
      i: () => oT,
      m: () => YT,
      q: () => hT,
      r: () => mT
    });
    var dT = NT(78),
      yT = NT(7522),
      rT = NT.n(yT);

    function xT(TT) {
      return xT = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(TT) {
        return typeof TT
      } : function(TT) {
        return TT && "function" == typeof Symbol && TT.constructor === Symbol && TT !== Symbol.prototype ? "symbol" : typeof TT
      }, xT(TT)
    }
    var YT = ["aria-activedescendant", "aria-atomic", "aria-autocomplete", "aria-busy", "aria-checked", "aria-colcount", "aria-colindex", "aria-colspan", "aria-controls", "aria-current", "aria-describedby", "aria-details", "aria-disabled", "aria-errormessage", "aria-expanded", "aria-flowto", "aria-haspopup", "aria-hidden", "aria-invalid", "aria-keyshortcuts", "aria-label", "aria-labelledby", "aria-level", "aria-live", "aria-modal", "aria-multiline", "aria-multiselectable", "aria-orientation", "aria-owns", "aria-placeholder", "aria-posinset", "aria-pressed", "aria-readonly", "aria-relevant", "aria-required", "aria-roledescription", "aria-rowcount", "aria-rowindex", "aria-rowspan", "aria-selected", "aria-setsize", "aria-sort", "aria-valuemax", "aria-valuemin", "aria-valuenow", "aria-valuetext", "className", "color", "height", "id", "lang", "max", "media", "method", "min", "name", "style", "target", "width", "role", "tabIndex", "accentHeight", "accumulate", "additive", "alignmentBaseline", "allowReorder", "alphabetic", "amplitude", "arabicForm", "ascent", "attributeName", "attributeType", "autoReverse", "azimuth", "baseFrequency", "baselineShift", "baseProfile", "bbox", "Jh", "bias", "by", "calcMode", "capHeight", "clip", "clipPath", "clipPathUnits", "clipRule", "colorInterpolation", "colorInterpolationFilters", "colorProfile", "colorRendering", "contentScriptType", "contentStyleType", "cursor", "cx", "cy", "d", "decelerate", "descent", "diffuseConstant", "direction", "display", "divisor", "dominantBaseline", "dur", "dx", "dy", "edgeMode", "elevation", "enableBackground", "end", "exponent", "externalResourcesRequired", "fill", "fillOpacity", "fillRule", "filter", "filterRes", "filterUnits", "floodColor", "floodOpacity", "focusable", "fontFamily", "fontSize", "fontSizeAdjust", "fontStretch", "fontStyle", "fontVariant", "fontWeight", "format", "from", "fx", "fy", "g1", "g2", "glyphName", "glyphOrientationHorizontal", "glyphOrientationVertical", "glyphRef", "gradientTransform", "gradientUnits", "hanging", "horizAdvX", "horizOriginX", "href", "ideographic", "imageRendering", "in2", "in", "intercept", "k1", "k2", "k3", "k4", "k", "kernelMatrix", "kernelUnitLength", "kerning", "keyPoints", "keySplines", "keyTimes", "lengthAdjust", "letterSpacing", "lightingColor", "limitingConeAngle", "local", "markerEnd", "markerHeight", "markerMid", "markerStart", "markerUnits", "markerWidth", "mask", "maskContentUnits", "maskUnits", "mathematical", "mode", "numOctaves", "offset", "opacity", "operator", "order", "orient", "orientation", "origin", "overflow", "overlinePosition", "overlineThickness", "paintOrder", "panose1", "pathLength", "patternContentUnits", "patternTransform", "patternUnits", "pointerEvents", "pointsAtX", "pointsAtY", "pointsAtZ", "preserveAlpha", "preserveAspectRatio", "primitiveUnits", "r", "radius", "refX", "refY", "renderingIntent", "repeatCount", "repeatDur", "requiredExtensions", "requiredFeatures", "restart", "result", "rotate", "rx", "ry", "seed", "shapeRendering", "slope", "spacing", "specularConstant", "specularExponent", "speed", "spreadMethod", "startOffset", "stdDeviation", "stemh", "stemv", "stitchTiles", "stopColor", "stopOpacity", "strikethroughPosition", "strikethroughThickness", "string", "stroke", "strokeDasharray", "strokeDashoffset", "strokeLinecap", "strokeLinejoin", "strokeMiterlimit", "strokeOpacity", "strokeWidth", "surfaceScale", "systemLanguage", "tableValues", "targetX", "targetY", "textAnchor", "textDecoration", "textLength", "textRendering", "to", "transform", "u1", "u2", "underlinePosition", "underlineThickness", "unicode", "unicodeBidi", "unicodeRange", "unitsPerEm", "vAlphabetic", "values", "vectorEffect", "version", "vertAdvY", "vertOriginX", "vertOriginY", "vHanging", "vIdeographic", "viewTarget", "visibility", "vMathematical", "widths", "wordSpacing", "writingMode", "x1", "x2", "x", "xChannelSelector", "xHeight", "xlinkActuate", "xlinkArcrole", "xlinkHref", "xlinkRole", "xlinkShow", "xlinkTitle", "xlinkType", "xmlBase", "xmlLang", "xmlns", "xmlnsXlink", "xmlSpace", "y1", "y2", "y", "yChannelSelector", "z", "zoomAndPan", "ref", "key", "angle"],
      GT = ["points", "pathLength"],
      oT = {
        svg: ["viewBox", "children"],
        polygon: GT,
        polyline: GT
      },
      VT = ["dangerouslySetInnerHTML", "onCopy", "onCopyCapture", "onCut", "onCutCapture", "onPaste", "onPasteCapture", "onCompositionEnd", "onCompositionEndCapture", "onCompositionStart", "onCompositionStartCapture", "onCompositionUpdate", "onCompositionUpdateCapture", "onFocus", "onFocusCapture", "onBlur", "onBlurCapture", "onChange", "onChangeCapture", "onBeforeInput", "onBeforeInputCapture", "onInput", "onInputCapture", "onReset", "onResetCapture", "onSubmit", "onSubmitCapture", "onInvalid", "onInvalidCapture", "onLoad", "onLoadCapture", "onError", "onErrorCapture", "onKeyDown", "onKeyDownCapture", "onKeyPress", "onKeyPressCapture", "onKeyUp", "onKeyUpCapture", "onAbort", "onAbortCapture", "onCanPlay", "onCanPlayCapture", "onCanPlayThrough", "onCanPlayThroughCapture", "onDurationChange", "onDurationChangeCapture", "onEmptied", "onEmptiedCapture", "onEncrypted", "onEncryptedCapture", "onEnded", "onEndedCapture", "onLoadedData", "onLoadedDataCapture", "onLoadedMetadata", "onLoadedMetadataCapture", "onLoadStart", "onLoadStartCapture", "onPause", "onPauseCapture", "onPlay", "onPlayCapture", "onPlaying", "onPlayingCapture", "onProgress", "onProgressCapture", "onRateChange", "onRateChangeCapture", "onSeeked", "onSeekedCapture", "onSeeking", "onSeekingCapture", "onStalled", "onStalledCapture", "onSuspend", "onSuspendCapture", "onTimeUpdate", "onTimeUpdateCapture", "onVolumeChange", "onVolumeChangeCapture", "onWaiting", "onWaitingCapture", "onAuxClick", "onAuxClickCapture", "onClick", "onClickCapture", "onContextMenu", "onContextMenuCapture", "onDoubleClick", "onDoubleClickCapture", "onDrag", "onDragCapture", "onDragEnd", "onDragEndCapture", "onDragEnter", "onDragEnterCapture", "onDragExit", "onDragExitCapture", "onDragLeave", "onDragLeaveCapture", "onDragOver", "onDragOverCapture", "onDragStart", "onDragStartCapture", "onDrop", "onDropCapture", "onMouseDown", "onMouseDownCapture", "onMouseEnter", "onMouseLeave", "onMouseMove", "onMouseMoveCapture", "onMouseOut", "onMouseOutCapture", "onMouseOver", "onMouseOverCapture", "onMouseUp", "onMouseUpCapture", "onSelect", "onSelectCapture", "onTouchCancel", "onTouchCancelCapture", "onTouchEnd", "onTouchEndCapture", "onTouchMove", "onTouchMoveCapture", "onTouchStart", "onTouchStartCapture", "onPointerDown", "onPointerDownCapture", "onPointerMove", "onPointerMoveCapture", "onPointerUp", "onPointerUpCapture", "onPointerCancel", "onPointerCancelCapture", "onPointerEnter", "onPointerEnterCapture", "onPointerLeave", "onPointerLeaveCapture", "onPointerOver", "onPointerOverCapture", "onPointerOut", "onPointerOutCapture", "onGotPointerCapture", "onGotPointerCaptureCapture", "onLostPointerCapture", "onLostPointerCaptureCapture", "onScroll", "onScrollCapture", "onWheel", "onWheelCapture", "onAnimationStart", "onAnimationStartCapture", "onAnimationEnd", "onAnimationEndCapture", "onAnimationIteration", "onAnimationIterationCapture", "onTransitionEnd", "onTransitionEndCapture"],
      hT = function(TT, wT) {
        if (!TT || "function" === typeof TT || "boolean" === typeof TT) return null;
        var NT = TT;
        if ((0, dT.isValidElement)(TT) && (NT = TT.props), !rT()(NT)) return null;
        var yT = {};
        return Object.keys(NT).forEach((function(TT) {
          VT.includes(TT) && (yT[TT] = wT || function(wT) {
            return NT[TT](NT, wT)
          })
        })), yT
      },
      mT = function(TT, wT, NT) {
        if (!rT()(TT) || "object" !== xT(TT)) return null;
        var dT = null;
        return Object.keys(TT).forEach((function(yT) {
          var rT = TT[yT];
          VT.includes(yT) && "function" === typeof rT && (dT || (dT = {}), dT[yT] = function(TT, wT, NT) {
            return function(dT) {
              return TT(wT, NT, dT), null
            }
          }(rT, wT, NT))
        })), dT
      }
  },
  7864: (TT, wT) => {
    var NT, dT = Symbol.for("react.element"),
      yT = Symbol.for("react.portal"),
      rT = Symbol.for("react.fragment"),
      xT = Symbol.for("react.strict_mode"),
      YT = Symbol.for("react.profiler"),
      GT = Symbol.for("react.provider"),
      oT = Symbol.for("react.context"),
      VT = Symbol.for("react.server_context"),
      hT = Symbol.for("react.forward_ref"),
      mT = Symbol.for("react.suspense"),
      WT = Symbol.for("react.suspense_list"),
      BT = Symbol.for("react.memo"),
      FT = Symbol.for("react.lazy"),
      RT = Symbol.for("react.offscreen");

    function ST(TT) {
      if ("object" === typeof TT && null !== TT) {
        var wT = TT.$$typeof;
        switch (wT) {
          case dT:
            switch (TT = TT.type) {
              case rT:
              case YT:
              case xT:
              case mT:
              case WT:
                return TT;
              default:
                switch (TT = TT && TT.$$typeof) {
                  case VT:
                  case oT:
                  case hT:
                  case FT:
                  case BT:
                  case GT:
                    return TT;
                  default:
                    return wT
                }
            }
          case yT:
            return wT
        }
      }
    }
    NT = Symbol.for("react.module.reference"), wT.isFragment = function(TT) {
      return ST(TT) === rT
    }
  },
  7856: (TT, wT, NT) => {
    TT.exports = NT(7864)
  },
  7505: (TT, wT, NT) => {
    function dT(TT) {
      var wT, NT, yT = "";
      if ("string" == typeof TT || "number" == typeof TT) yT += TT;
      else if ("object" == typeof TT)
        if (Array.isArray(TT)) {
          var rT = TT.length;
          for (wT = 0; wT < rT; wT++) TT[wT] && (NT = dT(TT[wT])) && (yT && (yT += " "), yT += NT)
        } else
          for (NT in TT) TT[NT] && (yT && (yT += " "), yT += NT);
      return yT
    }
    NT.d(wT, {
      c: () => yT
    });
    const yT = function() {
      for (var TT, wT, NT = 0, yT = "", rT = arguments.length; NT < rT; NT++)(TT = arguments[NT]) && (wT = dT(TT)) && (yT && (yT += " "), yT += wT);
      return yT
    }
  },
  8537: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => rT,
      i: () => YT
    });
    var dT = NT(8544),
      yT = NT(8546);

    function rT() {
      var TT, wT, NT = (0, yT.d)().unknown(void 0),
        xT = NT.domain,
        YT = NT.range,
        GT = 0,
        oT = 1,
        VT = !1,
        hT = 0,
        mT = 0,
        WT = .5;

      function BT() {
        var NT = xT().length,
          dT = oT < GT,
          yT = dT ? oT : GT,
          rT = dT ? GT : oT;
        TT = (rT - yT) / Math.max(1, NT - hT + 2 * mT), VT && (TT = Math.floor(TT)), yT += (rT - yT - TT * (NT - hT)) * WT, wT = TT * (1 - hT), VT && (yT = Math.round(yT), wT = Math.round(wT));
        var BT = function(TT, wT, NT) {
          TT = +TT, wT = +wT, NT = (yT = arguments.length) < 2 ? (wT = TT, TT = 0, 1) : yT < 3 ? 1 : +NT;
          for (var dT = -1, yT = 0 | Math.max(0, Math.ceil((wT - TT) / NT)), rT = new Array(yT); ++dT < yT;) rT[dT] = TT + dT * NT;
          return rT
        }(NT).map((function(wT) {
          return yT + TT * wT
        }));
        return YT(dT ? BT.reverse() : BT)
      }
      return delete NT.unknown, NT.domain = function(TT) {
        return arguments.length ? (xT(TT), BT()) : xT()
      }, NT.range = function(TT) {
        return arguments.length ? ([GT, oT] = TT, GT = +GT, oT = +oT, BT()) : [GT, oT]
      }, NT.rangeRound = function(TT) {
        return [GT, oT] = TT, GT = +GT, oT = +oT, VT = !0, BT()
      }, NT.bandwidth = function() {
        return wT
      }, NT.step = function() {
        return TT
      }, NT.round = function(TT) {
        return arguments.length ? (VT = !!TT, BT()) : VT
      }, NT.padding = function(TT) {
        return arguments.length ? (hT = Math.min(1, mT = +TT), BT()) : hT
      }, NT.paddingInner = function(TT) {
        return arguments.length ? (hT = Math.min(1, TT), BT()) : hT
      }, NT.paddingOuter = function(TT) {
        return arguments.length ? (mT = +TT, BT()) : mT
      }, NT.align = function(TT) {
        return arguments.length ? (WT = Math.max(0, Math.min(1, TT)), BT()) : WT
      }, NT.copy = function() {
        return rT(xT(), [GT, oT]).round(VT).paddingInner(hT).paddingOuter(mT).align(WT)
      }, dT.d.apply(BT(), arguments)
    }

    function xT(TT) {
      var wT = TT.copy;
      return TT.padding = TT.paddingOuter, delete TT.paddingInner, delete TT.paddingOuter, TT.copy = function() {
        return xT(wT())
      }, TT
    }

    function YT() {
      return xT(rT.apply(null, arguments).paddingInner(1))
    }
  },
  8544: (TT, wT, NT) => {
    function dT(TT, wT) {
      switch (arguments.length) {
        case 0:
          break;
        case 1:
          this.range(TT);
          break;
        default:
          this.range(wT).domain(TT)
      }
      return this
    }

    function yT(TT, wT) {
      switch (arguments.length) {
        case 0:
          break;
        case 1:
          "function" === typeof TT ? this.interpolator(TT) : this.range(TT);
          break;
        default:
          this.domain(TT), "function" === typeof wT ? this.interpolator(wT) : this.range(wT)
      }
      return this
    }
    NT.d(wT, {
      b: () => yT,
      d: () => dT
    })
  },
  8546: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => VT,
      h: () => oT
    });
    class dT extends Map {
      constructor(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : YT;
        if (super(), Object.defineProperties(this, {
            _intern: {
              value: new Map
            },
            _key: {
              value: wT
            }
          }), null != TT)
          for (const [NT, dT] of TT) this.set(NT, dT)
      }
      get(TT) {
        return super.get(yT(this, TT))
      }
      has(TT) {
        return super.has(yT(this, TT))
      }
      set(TT, wT) {
        return super.set(rT(this, TT), wT)
      }
      delete(TT) {
        return super.delete(xT(this, TT))
      }
    }
    Set;

    function yT(TT, wT) {
      let {
        _intern: NT,
        _key: dT
      } = TT;
      const yT = dT(wT);
      return NT.has(yT) ? NT.get(yT) : wT
    }

    function rT(TT, wT) {
      let {
        _intern: NT,
        _key: dT
      } = TT;
      const yT = dT(wT);
      return NT.has(yT) ? NT.get(yT) : (NT.set(yT, wT), wT)
    }

    function xT(TT, wT) {
      let {
        _intern: NT,
        _key: dT
      } = TT;
      const yT = dT(wT);
      return NT.has(yT) && (wT = NT.get(yT), NT.delete(yT)), wT
    }

    function YT(TT) {
      return null !== TT && "object" === typeof TT ? TT.valueOf() : TT
    }
    var GT = NT(8544);
    const oT = Symbol("implicit");

    function VT() {
      var TT = new dT,
        wT = [],
        NT = [],
        yT = oT;

      function rT(dT) {
        let rT = TT.get(dT);
        if (void 0 === rT) {
          if (yT !== oT) return yT;
          TT.set(dT, rT = wT.push(dT) - 1)
        }
        return NT[rT % NT.length]
      }
      return rT.domain = function(NT) {
        if (!arguments.length) return wT.slice();
        wT = [], TT = new dT;
        for (const dT of NT) TT.has(dT) || TT.set(dT, wT.push(dT) - 1);
        return rT
      }, rT.range = function(TT) {
        return arguments.length ? (NT = Array.from(TT), rT) : NT.slice()
      }, rT.unknown = function(TT) {
        return arguments.length ? (yT = TT, rT) : yT
      }, rT.copy = function() {
        return VT(wT, NT).unknown(yT)
      }, GT.d.apply(rT, arguments), rT
    }
  },
  8595: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => dT
    });
    Array.prototype.slice;

    function dT(TT) {
      return "object" === typeof TT && "length" in TT ? TT : Array.from(TT)
    }
  },
  8496: (TT, wT, NT) => {
    function dT(TT) {
      return function() {
        return TT
      }
    }
    NT.d(wT, {
      e: () => dT
    })
  },
  8498: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => oT
    });
    const dT = Math.PI,
      yT = 2 * dT,
      rT = 1e-6,
      xT = yT - rT;

    function YT(TT) {
      this._ += TT[0];
      for (let wT = 1, NT = TT.length; wT < NT; ++wT) this._ += arguments[wT] + TT[wT]
    }
    class GT {
      constructor(TT) {
        this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == TT ? YT : function(TT) {
          let wT = Math.floor(TT);
          if (!(wT >= 0)) throw new Error(`invalid digits: ${TT}`);
          if (wT > 15) return YT;
          const NT = 10 ** wT;
          return function(TT) {
            this._ += TT[0];
            for (let wT = 1, dT = TT.length; wT < dT; ++wT) this._ += Math.round(arguments[wT] * NT) / NT + TT[wT]
          }
        }(TT)
      }
      moveTo(TT, wT) {
        this._append`M${this._x0=this._x1=+TT},${this._y0=this._y1=+wT}`
      }
      closePath() {
        null !== this._x1 && (this._x1 = this._x0, this._y1 = this._y0, this._append`Z`)
      }
      lineTo(TT, wT) {
        this._append`L${this._x1=+TT},${this._y1=+wT}`
      }
      quadraticCurveTo(TT, wT, NT, dT) {
        this._append`Q${+TT},${+wT},${this._x1=+NT},${this._y1=+dT}`
      }
      bezierCurveTo(TT, wT, NT, dT, yT, rT) {
        this._append`C${+TT},${+wT},${+NT},${+dT},${this._x1=+yT},${this._y1=+rT}`
      }
      arcTo(TT, wT, NT, yT, xT) {
        if (TT = +TT, wT = +wT, NT = +NT, yT = +yT, (xT = +xT) < 0) throw new Error(`negative radius: ${xT}`);
        let YT = this._x1,
          GT = this._y1,
          oT = NT - TT,
          VT = yT - wT,
          hT = YT - TT,
          mT = GT - wT,
          WT = hT * hT + mT * mT;
        if (null === this._x1) this._append`M${this._x1=TT},${this._y1=wT}`;
        else if (WT > rT)
          if (Math.abs(mT * oT - VT * hT) > rT && xT) {
            let BT = NT - YT,
              FT = yT - GT,
              RT = oT * oT + VT * VT,
              ST = BT * BT + FT * FT,
              AT = Math.sqrt(RT),
              DT = Math.sqrt(WT),
              MT = xT * Math.tan((dT - Math.acos((RT + WT - ST) / (2 * AT * DT))) / 2),
              uT = MT / DT,
              fT = MT / AT;
            Math.abs(uT - 1) > rT && this._append`L${TT+uT*hT},${wT+uT*mT}`, this._append`A${xT},${xT},0,0,${+(mT*BT>hT*FT)},${this._x1=TT+fT*oT},${this._y1=wT+fT*VT}`
          } else this._append`L${this._x1=TT},${this._y1=wT}`;
        else;
      }
      arc(TT, wT, NT, YT, GT, oT) {
        if (TT = +TT, wT = +wT, oT = !!oT, (NT = +NT) < 0) throw new Error(`negative radius: ${NT}`);
        let VT = NT * Math.cos(YT),
          hT = NT * Math.sin(YT),
          mT = TT + VT,
          WT = wT + hT,
          BT = 1 ^ oT,
          FT = oT ? YT - GT : GT - YT;
        null === this._x1 ? this._append`M${mT},${WT}` : (Math.abs(this._x1 - mT) > rT || Math.abs(this._y1 - WT) > rT) && this._append`L${mT},${WT}`, NT && (FT < 0 && (FT = FT % yT + yT), FT > xT ? this._append`A${NT},${NT},0,1,${BT},${TT-VT},${wT-hT}A${NT},${NT},0,1,${BT},${this._x1=mT},${this._y1=WT}` : FT > rT && this._append`A${NT},${NT},0,${+(FT>=dT)},${BT},${this._x1=TT+NT*Math.cos(GT)},${this._y1=wT+NT*Math.sin(GT)}`)
      }
      rect(TT, wT, NT, dT) {
        this._append`M${this._x0=this._x1=+TT},${this._y0=this._y1=+wT}h${NT=+NT}v${+dT}h${-NT}Z`
      }
      toString() {
        return this._
      }
    }

    function oT(TT) {
      let wT = 3;
      return TT.digits = function(NT) {
        if (!arguments.length) return wT;
        if (null == NT) wT = null;
        else {
          const TT = Math.floor(NT);
          if (!(TT >= 0)) throw new RangeError(`invalid digits: ${NT}`);
          wT = TT
        }
        return TT
      }, () => new GT(wT)
    }
    GT.prototype
  },
  8340: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => rT
    });
    var dT = !0,
      yT = "Invariant failed";

    function rT(TT, wT) {
      if (!TT) {
        if (dT) throw new Error(yT);
        var NT = "function" === typeof wT ? wT() : wT,
          rT = NT ? "".concat(yT, ": ").concat(NT) : yT;
        throw new Error(rT)
      }
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);