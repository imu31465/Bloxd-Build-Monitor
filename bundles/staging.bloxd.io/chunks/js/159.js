/*! For license information please see a7xjci.159.0e793cac.chunk.js.LICENSE.txt */
export const id = 159;
export const ids = [159];
export const modules = {
  9493: function(UU, jU, eU) {
    var nU;
    ! function() {
      var FU, OU = 1e9,
        pU = {
          precision: 20,
          rounding: 4,
          toExpNeg: -7,
          toExpPos: 21,
          LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
        },
        KU = !0,
        TU = "[DecimalError] ",
        wU = TU + "Invalid argument: ",
        qU = TU + "Exponent out of range: ",
        uU = Math.floor,
        AU = Math.pow,
        lU = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
        JU = 1e7,
        WU = 9007199254740991,
        aU = uU(1286742750677284.5),
        zU = {};

      function fU(UU, jU) {
        var eU, nU, FU, OU, pU, TU, wU, qU, uU = UU.constructor,
          AU = uU.precision;
        if (!UU.s || !jU.s) return jU.s || (jU = new uU(UU)), KU ? oU(jU, AU) : jU;
        if (wU = UU.d, qU = jU.d, pU = UU.e, FU = jU.e, wU = wU.slice(), OU = pU - FU) {
          for (OU < 0 ? (nU = wU, OU = -OU, TU = qU.length) : (nU = qU, FU = pU, TU = wU.length), OU > (TU = (pU = Math.ceil(AU / 7)) > TU ? pU + 1 : TU + 1) && (OU = TU, nU.length = 1), nU.reverse(); OU--;) nU.push(0);
          nU.reverse()
        }
        for ((TU = wU.length) - (OU = qU.length) < 0 && (OU = TU, nU = qU, qU = wU, wU = nU), eU = 0; OU;) eU = (wU[--OU] = wU[OU] + qU[OU] + eU) / JU | 0, wU[OU] %= JU;
        for (eU && (wU.unshift(eU), ++FU), TU = wU.length; 0 == wU[--TU];) wU.pop();
        return jU.d = wU, jU.e = FU, KU ? oU(jU, AU) : jU
      }

      function tU(UU, jU, eU) {
        if (UU !== ~~UU || UU < jU || UU > eU) throw Error(wU + UU)
      }

      function HU(UU) {
        var jU, eU, nU, FU = UU.length - 1,
          OU = "",
          pU = UU[0];
        if (FU > 0) {
          for (OU += pU, jU = 1; jU < FU; jU++)(eU = 7 - (nU = UU[jU] + "").length) && (OU += cU(eU)), OU += nU;
          (eU = 7 - (nU = (pU = UU[jU]) + "").length) && (OU += cU(eU))
        } else if (0 === pU) return "0";
        for (; pU % 10 === 0;) pU /= 10;
        return OU + pU
      }
      zU.absoluteValue = zU.abs = function() {
        var UU = new this.constructor(this);
        return UU.s && (UU.s = 1), UU
      }, zU.comparedTo = zU.cmp = function(UU) {
        var jU, eU, nU, FU, OU = this;
        if (UU = new OU.constructor(UU), OU.s !== UU.s) return OU.s || -UU.s;
        if (OU.e !== UU.e) return OU.e > UU.e ^ OU.s < 0 ? 1 : -1;
        for (jU = 0, eU = (nU = OU.d.length) < (FU = UU.d.length) ? nU : FU; jU < eU; ++jU)
          if (OU.d[jU] !== UU.d[jU]) return OU.d[jU] > UU.d[jU] ^ OU.s < 0 ? 1 : -1;
        return nU === FU ? 0 : nU > FU ^ OU.s < 0 ? 1 : -1
      }, zU.decimalPlaces = zU.dp = function() {
        var UU = this,
          jU = UU.d.length - 1,
          eU = 7 * (jU - UU.e);
        if (jU = UU.d[jU])
          for (; jU % 10 == 0; jU /= 10) eU--;
        return eU < 0 ? 0 : eU
      }, zU.dividedBy = zU.div = function(UU) {
        return DU(this, new this.constructor(UU))
      }, zU.dividedToIntegerBy = zU.idiv = function(UU) {
        var jU = this.constructor;
        return oU(DU(this, new jU(UU), 0, 1), jU.precision)
      }, zU.equals = zU.eq = function(UU) {
        return !this.cmp(UU)
      }, zU.exponent = function() {
        return LU(this)
      }, zU.greaterThan = zU.gt = function(UU) {
        return this.cmp(UU) > 0
      }, zU.greaterThanOrEqualTo = zU.gte = function(UU) {
        return this.cmp(UU) >= 0
      }, zU.isInteger = zU.isint = function() {
        return this.e > this.d.length - 2
      }, zU.isNegative = zU.isneg = function() {
        return this.s < 0
      }, zU.isPositive = zU.ispos = function() {
        return this.s > 0
      }, zU.isZero = function() {
        return 0 === this.s
      }, zU.lessThan = zU.lt = function(UU) {
        return this.cmp(UU) < 0
      }, zU.lessThanOrEqualTo = zU.lte = function(UU) {
        return this.cmp(UU) < 1
      }, zU.logarithm = zU.log = function(UU) {
        var jU, eU = this,
          nU = eU.constructor,
          OU = nU.precision,
          pU = OU + 5;
        if (void 0 === UU) UU = new nU(10);
        else if ((UU = new nU(UU)).s < 1 || UU.eq(FU)) throw Error(TU + "NaN");
        if (eU.s < 1) throw Error(TU + (eU.s ? "NaN" : "-Infinity"));
        return eU.eq(FU) ? new nU(0) : (KU = !1, jU = DU(NU(eU, pU), NU(UU, pU), pU), KU = !0, oU(jU, OU))
      }, zU.minus = zU.sub = function(UU) {
        var jU = this;
        return UU = new jU.constructor(UU), jU.s == UU.s ? EU(jU, UU) : fU(jU, (UU.s = -UU.s, UU))
      }, zU.modulo = zU.mod = function(UU) {
        var jU, eU = this,
          nU = eU.constructor,
          FU = nU.precision;
        if (!(UU = new nU(UU)).s) throw Error(TU + "NaN");
        return eU.s ? (KU = !1, jU = DU(eU, UU, 0, 1).times(UU), KU = !0, eU.minus(jU)) : oU(new nU(eU), FU)
      }, zU.naturalExponential = zU.exp = function() {
        return RU(this)
      }, zU.naturalLogarithm = zU.ln = function() {
        return NU(this)
      }, zU.negated = zU.neg = function() {
        var UU = new this.constructor(this);
        return UU.s = -UU.s || 0, UU
      }, zU.plus = zU.add = function(UU) {
        var jU = this;
        return UU = new jU.constructor(UU), jU.s == UU.s ? fU(jU, UU) : EU(jU, (UU.s = -UU.s, UU))
      }, zU.precision = zU.sd = function(UU) {
        var jU, eU, nU, FU = this;
        if (void 0 !== UU && UU !== !!UU && 1 !== UU && 0 !== UU) throw Error(wU + UU);
        if (jU = LU(FU) + 1, eU = 7 * (nU = FU.d.length - 1) + 1, nU = FU.d[nU]) {
          for (; nU % 10 == 0; nU /= 10) eU--;
          for (nU = FU.d[0]; nU >= 10; nU /= 10) eU++
        }
        return UU && jU > eU ? jU : eU
      }, zU.squareRoot = zU.sqrt = function() {
        var UU, jU, eU, nU, FU, OU, pU, wU = this,
          qU = wU.constructor;
        if (wU.s < 1) {
          if (!wU.s) return new qU(0);
          throw Error(TU + "NaN")
        }
        for (UU = LU(wU), KU = !1, 0 == (FU = Math.sqrt(+wU)) || FU == 1 / 0 ? (((jU = HU(wU.d)).length + UU) % 2 == 0 && (jU += "0"), FU = Math.sqrt(jU), UU = uU((UU + 1) / 2) - (UU < 0 || UU % 2), nU = new qU(jU = FU == 1 / 0 ? "1e" + UU : (jU = FU.toExponential()).slice(0, jU.indexOf("e") + 1) + UU)) : nU = new qU(FU.toString()), FU = pU = (eU = qU.precision) + 3;;)
          if (nU = (OU = nU).plus(DU(wU, OU, pU + 2)).times(.5), HU(OU.d).slice(0, pU) === (jU = HU(nU.d)).slice(0, pU)) {
            if (jU = jU.slice(pU - 3, pU + 1), FU == pU && "4999" == jU) {
              if (oU(OU, eU + 1, 0), OU.times(OU).eq(wU)) {
                nU = OU;
                break
              }
            } else if ("9999" != jU) break;
            pU += 4
          } return KU = !0, oU(nU, eU)
      }, zU.times = zU.mul = function(UU) {
        var jU, eU, nU, FU, OU, pU, TU, wU, qU, uU = this,
          AU = uU.constructor,
          lU = uU.d,
          WU = (UU = new AU(UU)).d;
        if (!uU.s || !UU.s) return new AU(0);
        for (UU.s *= uU.s, eU = uU.e + UU.e, (wU = lU.length) < (qU = WU.length) && (OU = lU, lU = WU, WU = OU, pU = wU, wU = qU, qU = pU), OU = [], nU = pU = wU + qU; nU--;) OU.push(0);
        for (nU = qU; --nU >= 0;) {
          for (jU = 0, FU = wU + nU; FU > nU;) TU = OU[FU] + WU[nU] * lU[FU - nU - 1] + jU, OU[FU--] = TU % JU | 0, jU = TU / JU | 0;
          OU[FU] = (OU[FU] + jU) % JU | 0
        }
        for (; !OU[--pU];) OU.pop();
        return jU ? ++eU : OU.shift(), UU.d = OU, UU.e = eU, KU ? oU(UU, AU.precision) : UU
      }, zU.toDecimalPlaces = zU.todp = function(UU, jU) {
        var eU = this,
          nU = eU.constructor;
        return eU = new nU(eU), void 0 === UU ? eU : (tU(UU, 0, OU), void 0 === jU ? jU = nU.rounding : tU(jU, 0, 8), oU(eU, UU + LU(eU) + 1, jU))
      }, zU.toExponential = function(UU, jU) {
        var eU, nU = this,
          FU = nU.constructor;
        return void 0 === UU ? eU = BU(nU, !0) : (tU(UU, 0, OU), void 0 === jU ? jU = FU.rounding : tU(jU, 0, 8), eU = BU(nU = oU(new FU(nU), UU + 1, jU), !0, UU + 1)), eU
      }, zU.toFixed = function(UU, jU) {
        var eU, nU, FU = this,
          pU = FU.constructor;
        return void 0 === UU ? BU(FU) : (tU(UU, 0, OU), void 0 === jU ? jU = pU.rounding : tU(jU, 0, 8), eU = BU((nU = oU(new pU(FU), UU + LU(FU) + 1, jU)).abs(), !1, UU + LU(nU) + 1), FU.isneg() && !FU.isZero() ? "-" + eU : eU)
      }, zU.toInteger = zU.toint = function() {
        var UU = this,
          jU = UU.constructor;
        return oU(new jU(UU), LU(UU) + 1, jU.rounding)
      }, zU.toNumber = function() {
        return +this
      }, zU.toPower = zU.pow = function(UU) {
        var jU, eU, nU, OU, pU, wU, qU = this,
          AU = qU.constructor,
          lU = +(UU = new AU(UU));
        if (!UU.s) return new AU(FU);
        if (!(qU = new AU(qU)).s) {
          if (UU.s < 1) throw Error(TU + "Infinity");
          return qU
        }
        if (qU.eq(FU)) return qU;
        if (nU = AU.precision, UU.eq(FU)) return oU(qU, nU);
        if (wU = (jU = UU.e) >= (eU = UU.d.length - 1), pU = qU.s, wU) {
          if ((eU = lU < 0 ? -lU : lU) <= WU) {
            for (OU = new AU(FU), jU = Math.ceil(nU / 7 + 4), KU = !1; eU % 2 && ZU((OU = OU.times(qU)).d, jU), 0 !== (eU = uU(eU / 2));) ZU((qU = qU.times(qU)).d, jU);
            return KU = !0, UU.s < 0 ? new AU(FU).div(OU) : oU(OU, nU)
          }
        } else if (pU < 0) throw Error(TU + "NaN");
        return pU = pU < 0 && 1 & UU.d[Math.max(jU, eU)] ? -1 : 1, qU.s = 1, KU = !1, OU = UU.times(NU(qU, nU + 12)), KU = !0, (OU = RU(OU)).s = pU, OU
      }, zU.toPrecision = function(UU, jU) {
        var eU, nU, FU = this,
          pU = FU.constructor;
        return void 0 === UU ? nU = BU(FU, (eU = LU(FU)) <= pU.toExpNeg || eU >= pU.toExpPos) : (tU(UU, 1, OU), void 0 === jU ? jU = pU.rounding : tU(jU, 0, 8), nU = BU(FU = oU(new pU(FU), UU, jU), UU <= (eU = LU(FU)) || eU <= pU.toExpNeg, UU)), nU
      }, zU.toSignificantDigits = zU.tosd = function(UU, jU) {
        var eU = this.constructor;
        return void 0 === UU ? (UU = eU.precision, jU = eU.rounding) : (tU(UU, 1, OU), void 0 === jU ? jU = eU.rounding : tU(jU, 0, 8)), oU(new eU(this), UU, jU)
      }, zU.toString = zU.valueOf = zU.val = zU.toJSON = function() {
        var UU = this,
          jU = LU(UU),
          eU = UU.constructor;
        return BU(UU, jU <= eU.toExpNeg || jU >= eU.toExpPos)
      };
      var DU = function() {
        function UU(UU, jU) {
          var eU, nU = 0,
            FU = UU.length;
          for (UU = UU.slice(); FU--;) eU = UU[FU] * jU + nU, UU[FU] = eU % JU | 0, nU = eU / JU | 0;
          return nU && UU.unshift(nU), UU
        }

        function jU(UU, jU, eU, nU) {
          var FU, OU;
          if (eU != nU) OU = eU > nU ? 1 : -1;
          else
            for (FU = OU = 0; FU < eU; FU++)
              if (UU[FU] != jU[FU]) {
                OU = UU[FU] > jU[FU] ? 1 : -1;
                break
              } return OU
        }

        function eU(UU, jU, eU) {
          for (var nU = 0; eU--;) UU[eU] -= nU, nU = UU[eU] < jU[eU] ? 1 : 0, UU[eU] = nU * JU + UU[eU] - jU[eU];
          for (; !UU[0] && UU.length > 1;) UU.shift()
        }
        return function(nU, FU, OU, pU) {
          var KU, wU, qU, uU, AU, lU, WU, aU, zU, fU, tU, HU, DU, RU, SU, cU, NU, XU, EU = nU.constructor,
            BU = nU.s == FU.s ? 1 : -1,
            ZU = nU.d,
            rU = FU.d;
          if (!nU.s) return new EU(nU);
          if (!FU.s) throw Error(TU + "Division by zero");
          for (wU = nU.e - FU.e, NU = rU.length, SU = ZU.length, aU = (WU = new EU(BU)).d = [], qU = 0; rU[qU] == (ZU[qU] || 0);) ++qU;
          if (rU[qU] > (ZU[qU] || 0) && --wU, (HU = null == OU ? OU = EU.precision : pU ? OU + (LU(nU) - LU(FU)) + 1 : OU) < 0) return new EU(0);
          if (HU = HU / 7 + 2 | 0, qU = 0, 1 == NU)
            for (uU = 0, rU = rU[0], HU++;
              (qU < SU || uU) && HU--; qU++) DU = uU * JU + (ZU[qU] || 0), aU[qU] = DU / rU | 0, uU = DU % rU | 0;
          else {
            for ((uU = JU / (rU[0] + 1) | 0) > 1 && (rU = UU(rU, uU), ZU = UU(ZU, uU), NU = rU.length, SU = ZU.length), RU = NU, fU = (zU = ZU.slice(0, NU)).length; fU < NU;) zU[fU++] = 0;
            (XU = rU.slice()).unshift(0), cU = rU[0], rU[1] >= JU / 2 && ++cU;
            do {
              uU = 0, (KU = jU(rU, zU, NU, fU)) < 0 ? (tU = zU[0], NU != fU && (tU = tU * JU + (zU[1] || 0)), (uU = tU / cU | 0) > 1 ? (uU >= JU && (uU = JU - 1), 1 == (KU = jU(AU = UU(rU, uU), zU, lU = AU.length, fU = zU.length)) && (uU--, eU(AU, NU < lU ? XU : rU, lU))) : (0 == uU && (KU = uU = 1), AU = rU.slice()), (lU = AU.length) < fU && AU.unshift(0), eU(zU, AU, fU), -1 == KU && (KU = jU(rU, zU, NU, fU = zU.length)) < 1 && (uU++, eU(zU, NU < fU ? XU : rU, fU)), fU = zU.length) : 0 === KU && (uU++, zU = [0]), aU[qU++] = uU, KU && zU[0] ? zU[fU++] = ZU[RU] || 0 : (zU = [ZU[RU]], fU = 1)
            } while ((RU++ < SU || void 0 !== zU[0]) && HU--)
          }
          return aU[0] || aU.shift(), WU.e = wU, oU(WU, pU ? OU + LU(WU) + 1 : OU)
        }
      }();

      function RU(UU, jU) {
        var eU, nU, OU, pU, TU, wU = 0,
          uU = 0,
          lU = UU.constructor,
          JU = lU.precision;
        if (LU(UU) > 16) throw Error(qU + LU(UU));
        if (!UU.s) return new lU(FU);
        for (null == jU ? (KU = !1, TU = JU) : TU = jU, pU = new lU(.03125); UU.abs().gte(.1);) UU = UU.times(pU), uU += 5;
        for (TU += Math.log(AU(2, uU)) / Math.LN10 * 2 + 5 | 0, eU = nU = OU = new lU(FU), lU.precision = TU;;) {
          if (nU = oU(nU.times(UU), TU), eU = eU.times(++wU), HU((pU = OU.plus(DU(nU, eU, TU))).d).slice(0, TU) === HU(OU.d).slice(0, TU)) {
            for (; uU--;) OU = oU(OU.times(OU), TU);
            return lU.precision = JU, null == jU ? (KU = !0, oU(OU, JU)) : OU
          }
          OU = pU
        }
      }

      function LU(UU) {
        for (var jU = 7 * UU.e, eU = UU.d[0]; eU >= 10; eU /= 10) jU++;
        return jU
      }

      function SU(UU, jU, eU) {
        if (jU > UU.LN10.sd()) throw KU = !0, eU && (UU.precision = eU), Error(TU + "LN10 precision limit exceeded");
        return oU(new UU(UU.LN10), jU)
      }

      function cU(UU) {
        for (var jU = ""; UU--;) jU += "0";
        return jU
      }

      function NU(UU, jU) {
        var eU, nU, OU, pU, wU, qU, uU, AU, lU, JU = 1,
          WU = UU,
          aU = WU.d,
          zU = WU.constructor,
          fU = zU.precision;
        if (WU.s < 1) throw Error(TU + (WU.s ? "NaN" : "-Infinity"));
        if (WU.eq(FU)) return new zU(0);
        if (null == jU ? (KU = !1, AU = fU) : AU = jU, WU.eq(10)) return null == jU && (KU = !0), SU(zU, AU);
        if (AU += 10, zU.precision = AU, nU = (eU = HU(aU)).charAt(0), pU = LU(WU), !(Math.abs(pU) < 15e14)) return uU = SU(zU, AU + 2, fU).times(pU + ""), WU = NU(new zU(nU + "." + eU.slice(1)), AU - 10).plus(uU), zU.precision = fU, null == jU ? (KU = !0, oU(WU, fU)) : WU;
        for (; nU < 7 && 1 != nU || 1 == nU && eU.charAt(1) > 3;) nU = (eU = HU((WU = WU.times(UU)).d)).charAt(0), JU++;
        for (pU = LU(WU), nU > 1 ? (WU = new zU("0." + eU), pU++) : WU = new zU(nU + "." + eU.slice(1)), qU = wU = WU = DU(WU.minus(FU), WU.plus(FU), AU), lU = oU(WU.times(WU), AU), OU = 3;;) {
          if (wU = oU(wU.times(lU), AU), HU((uU = qU.plus(DU(wU, new zU(OU), AU))).d).slice(0, AU) === HU(qU.d).slice(0, AU)) return qU = qU.times(2), 0 !== pU && (qU = qU.plus(SU(zU, AU + 2, fU).times(pU + ""))), qU = DU(qU, new zU(JU), AU), zU.precision = fU, null == jU ? (KU = !0, oU(qU, fU)) : qU;
          qU = uU, OU += 2
        }
      }

      function XU(UU, jU) {
        var eU, nU, FU;
        for ((eU = jU.indexOf(".")) > -1 && (jU = jU.replace(".", "")), (nU = jU.search(/e/i)) > 0 ? (eU < 0 && (eU = nU), eU += +jU.slice(nU + 1), jU = jU.substring(0, nU)) : eU < 0 && (eU = jU.length), nU = 0; 48 === jU.charCodeAt(nU);) ++nU;
        for (FU = jU.length; 48 === jU.charCodeAt(FU - 1);) --FU;
        if (jU = jU.slice(nU, FU)) {
          if (FU -= nU, eU = eU - nU - 1, UU.e = uU(eU / 7), UU.d = [], nU = (eU + 1) % 7, eU < 0 && (nU += 7), nU < FU) {
            for (nU && UU.d.push(+jU.slice(0, nU)), FU -= 7; nU < FU;) UU.d.push(+jU.slice(nU, nU += 7));
            nU = 7 - (jU = jU.slice(nU)).length
          } else nU -= FU;
          for (; nU--;) jU += "0";
          if (UU.d.push(+jU), KU && (UU.e > aU || UU.e < -aU)) throw Error(qU + eU)
        } else UU.s = 0, UU.e = 0, UU.d = [0];
        return UU
      }

      function oU(UU, jU, eU) {
        var nU, FU, OU, pU, TU, wU, lU, WU, zU = UU.d;
        for (pU = 1, OU = zU[0]; OU >= 10; OU /= 10) pU++;
        if ((nU = jU - pU) < 0) nU += 7, FU = jU, lU = zU[WU = 0];
        else {
          if ((WU = Math.ceil((nU + 1) / 7)) >= (OU = zU.length)) return UU;
          for (lU = OU = zU[WU], pU = 1; OU >= 10; OU /= 10) pU++;
          FU = (nU %= 7) - 7 + pU
        }
        if (void 0 !== eU && (TU = lU / (OU = AU(10, pU - FU - 1)) % 10 | 0, wU = jU < 0 || void 0 !== zU[WU + 1] || lU % OU, wU = eU < 4 ? (TU || wU) && (0 == eU || eU == (UU.s < 0 ? 3 : 2)) : TU > 5 || 5 == TU && (4 == eU || wU || 6 == eU && (nU > 0 ? FU > 0 ? lU / AU(10, pU - FU) : 0 : zU[WU - 1]) % 10 & 1 || eU == (UU.s < 0 ? 8 : 7))), jU < 1 || !zU[0]) return wU ? (OU = LU(UU), zU.length = 1, jU = jU - OU - 1, zU[0] = AU(10, (7 - jU % 7) % 7), UU.e = uU(-jU / 7) || 0) : (zU.length = 1, zU[0] = UU.e = UU.s = 0), UU;
        if (0 == nU ? (zU.length = WU, OU = 1, WU--) : (zU.length = WU + 1, OU = AU(10, 7 - nU), zU[WU] = FU > 0 ? (lU / AU(10, pU - FU) % AU(10, FU) | 0) * OU : 0), wU)
          for (;;) {
            if (0 == WU) {
              (zU[0] += OU) == JU && (zU[0] = 1, ++UU.e);
              break
            }
            if (zU[WU] += OU, zU[WU] != JU) break;
            zU[WU--] = 0, OU = 1
          }
        for (nU = zU.length; 0 === zU[--nU];) zU.pop();
        if (KU && (UU.e > aU || UU.e < -aU)) throw Error(qU + LU(UU));
        return UU
      }

      function EU(UU, jU) {
        var eU, nU, FU, OU, pU, TU, wU, qU, uU, AU, lU = UU.constructor,
          WU = lU.precision;
        if (!UU.s || !jU.s) return jU.s ? jU.s = -jU.s : jU = new lU(UU), KU ? oU(jU, WU) : jU;
        if (wU = UU.d, AU = jU.d, nU = jU.e, qU = UU.e, wU = wU.slice(), pU = qU - nU) {
          for ((uU = pU < 0) ? (eU = wU, pU = -pU, TU = AU.length) : (eU = AU, nU = qU, TU = wU.length), pU > (FU = Math.max(Math.ceil(WU / 7), TU) + 2) && (pU = FU, eU.length = 1), eU.reverse(), FU = pU; FU--;) eU.push(0);
          eU.reverse()
        } else {
          for ((uU = (FU = wU.length) < (TU = AU.length)) && (TU = FU), FU = 0; FU < TU; FU++)
            if (wU[FU] != AU[FU]) {
              uU = wU[FU] < AU[FU];
              break
            } pU = 0
        }
        for (uU && (eU = wU, wU = AU, AU = eU, jU.s = -jU.s), TU = wU.length, FU = AU.length - TU; FU > 0; --FU) wU[TU++] = 0;
        for (FU = AU.length; FU > pU;) {
          if (wU[--FU] < AU[FU]) {
            for (OU = FU; OU && 0 === wU[--OU];) wU[OU] = JU - 1;
            --wU[OU], wU[FU] += JU
          }
          wU[FU] -= AU[FU]
        }
        for (; 0 === wU[--TU];) wU.pop();
        for (; 0 === wU[0]; wU.shift()) --nU;
        return wU[0] ? (jU.d = wU, jU.e = nU, KU ? oU(jU, WU) : jU) : new lU(0)
      }

      function BU(UU, jU, eU) {
        var nU, FU = LU(UU),
          OU = HU(UU.d),
          pU = OU.length;
        return jU ? (eU && (nU = eU - pU) > 0 ? OU = OU.charAt(0) + "." + OU.slice(1) + cU(nU) : pU > 1 && (OU = OU.charAt(0) + "." + OU.slice(1)), OU = OU + (FU < 0 ? "e" : "e+") + FU) : FU < 0 ? (OU = "0." + cU(-FU - 1) + OU, eU && (nU = eU - pU) > 0 && (OU += cU(nU))) : FU >= pU ? (OU += cU(FU + 1 - pU), eU && (nU = eU - FU - 1) > 0 && (OU = OU + "." + cU(nU))) : ((nU = FU + 1) < pU && (OU = OU.slice(0, nU) + "." + OU.slice(nU)), eU && (nU = eU - pU) > 0 && (FU + 1 === pU && (OU += "."), OU += cU(nU))), UU.s < 0 ? "-" + OU : OU
      }

      function ZU(UU, jU) {
        if (UU.length > jU) return UU.length = jU, !0
      }

      function rU(UU) {
        if (!UU || "object" !== typeof UU) throw Error(TU + "Object expected");
        var jU, eU, nU, FU = ["precision", 1, OU, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
        for (jU = 0; jU < FU.length; jU += 3)
          if (void 0 !== (nU = UU[eU = FU[jU]])) {
            if (!(uU(nU) === nU && nU >= FU[jU + 1] && nU <= FU[jU + 2])) throw Error(wU + eU + ": " + nU);
            this[eU] = nU
          } if (void 0 !== (nU = UU[eU = "LN10"])) {
          if (nU != Math.LN10) throw Error(wU + eU + ": " + nU);
          this[eU] = new this(nU)
        }
        return this
      }
      pU = function UU(jU) {
        var eU, nU, FU;

        function OU(UU) {
          var jU = this;
          if (!(jU instanceof OU)) return new OU(UU);
          if (jU.constructor = OU, UU instanceof OU) return jU.s = UU.s, jU.e = UU.e, void(jU.d = (UU = UU.d) ? UU.slice() : UU);
          if ("number" === typeof UU) {
            if (0 * UU !== 0) throw Error(wU + UU);
            if (UU > 0) jU.s = 1;
            else {
              if (!(UU < 0)) return jU.s = 0, jU.e = 0, void(jU.d = [0]);
              UU = -UU, jU.s = -1
            }
            return UU === ~~UU && UU < 1e7 ? (jU.e = 0, void(jU.d = [UU])) : XU(jU, UU.toString())
          }
          if ("string" !== typeof UU) throw Error(wU + UU);
          if (45 === UU.charCodeAt(0) ? (UU = UU.slice(1), jU.s = -1) : jU.s = 1, !lU.test(UU)) throw Error(wU + UU);
          XU(jU, UU)
        }
        if (OU.prototype = zU, OU.ROUND_UP = 0, OU.ROUND_DOWN = 1, OU.ROUND_CEIL = 2, OU.ROUND_FLOOR = 3, OU.ROUND_HALF_UP = 4, OU.ROUND_HALF_DOWN = 5, OU.ROUND_HALF_EVEN = 6, OU.ROUND_HALF_CEIL = 7, OU.ROUND_HALF_FLOOR = 8, OU.clone = UU, OU.config = OU.set = rU, void 0 === jU && (jU = {}), jU)
          for (FU = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], eU = 0; eU < FU.length;) jU.hasOwnProperty(nU = FU[eU++]) || (jU[nU] = this[nU]);
        return OU.config(jU), OU
      }(pU), pU.default = pU.Decimal = pU, FU = new pU(1), void 0 === (nU = function() {
        return pU
      }.call(jU, eU, jU, UU)) || (UU.exports = nU)
    }()
  },
  9044: (UU, jU, eU) => {
    var nU = eU(8466)(eU(8314), "DataView");
    UU.exports = nU
  },
  8450: (UU, jU, eU) => {
    var nU = eU(8459),
      FU = eU(8500),
      OU = eU(8505),
      pU = eU(8510),
      KU = eU(8519);

    function TU(UU) {
      var jU = -1,
        eU = null == UU ? 0 : UU.length;
      for (this.clear(); ++jU < eU;) {
        var nU = UU[jU];
        this.set(nU[0], nU[1])
      }
    }
    TU.prototype.clear = nU, TU.prototype.delete = FU, TU.prototype.get = OU, TU.prototype.has = pU, TU.prototype.set = KU, UU.exports = TU
  },
  8525: (UU, jU, eU) => {
    var nU = eU(8531),
      FU = eU(8540),
      OU = eU(8558),
      pU = eU(8563),
      KU = eU(8570);

    function TU(UU) {
      var jU = -1,
        eU = null == UU ? 0 : UU.length;
      for (this.clear(); ++jU < eU;) {
        var nU = UU[jU];
        this.set(nU[0], nU[1])
      }
    }
    TU.prototype.clear = nU, TU.prototype.delete = FU, TU.prototype.get = OU, TU.prototype.has = pU, TU.prototype.set = KU, UU.exports = TU
  },
  8574: (UU, jU, eU) => {
    var nU = eU(8466)(eU(8314), "Map");
    UU.exports = nU
  },
  8433: (UU, jU, eU) => {
    var nU = eU(8442),
      FU = eU(8579),
      OU = eU(8600),
      pU = eU(8606),
      KU = eU(8612);

    function TU(UU) {
      var jU = -1,
        eU = null == UU ? 0 : UU.length;
      for (this.clear(); ++jU < eU;) {
        var nU = UU[jU];
        this.set(nU[0], nU[1])
      }
    }
    TU.prototype.clear = nU, TU.prototype.delete = FU, TU.prototype.get = OU, TU.prototype.has = pU, TU.prototype.set = KU, UU.exports = TU
  },
  9051: (UU, jU, eU) => {
    var nU = eU(8466)(eU(8314), "Promise");
    UU.exports = nU
  },
  9053: (UU, jU, eU) => {
    var nU = eU(8466)(eU(8314), "Set");
    UU.exports = nU
  },
  8861: (UU, jU, eU) => {
    var nU = eU(8433),
      FU = eU(8864),
      OU = eU(8867);

    function pU(UU) {
      var jU = -1,
        eU = null == UU ? 0 : UU.length;
      for (this.__data__ = new nU; ++jU < eU;) this.add(UU[jU])
    }
    pU.prototype.add = pU.prototype.push = FU, pU.prototype.has = OU, UU.exports = pU
  },
  8810: (UU, jU, eU) => {
    var nU = eU(8525),
      FU = eU(8813),
      OU = eU(8815),
      pU = eU(8823),
      KU = eU(8825),
      TU = eU(8834);

    function wU(UU) {
      var jU = this.__data__ = new nU(UU);
      this.size = jU.size
    }
    wU.prototype.clear = FU, wU.prototype.delete = OU, wU.prototype.get = pU, wU.prototype.has = KU, wU.prototype.set = TU, UU.exports = wU
  },
  8347: (UU, jU, eU) => {
    var nU = eU(8314).Symbol;
    UU.exports = nU
  },
  8895: (UU, jU, eU) => {
    var nU = eU(8314).Uint8Array;
    UU.exports = nU
  },
  9060: (UU, jU, eU) => {
    var nU = eU(8466)(eU(8314), "WeakMap");
    UU.exports = nU
  },
  9193: UU => {
    UU.exports = function(UU, jU, eU) {
      switch (eU.length) {
        case 0:
          return UU.call(jU);
        case 1:
          return UU.call(jU, eU[0]);
        case 2:
          return UU.call(jU, eU[0], eU[1]);
        case 3:
          return UU.call(jU, eU[0], eU[1], eU[2])
      }
      return UU.apply(jU, eU)
    }
  },
  9539: UU => {
    UU.exports = function(UU, jU) {
      for (var eU = -1, nU = null == UU ? 0 : UU.length; ++eU < nU;)
        if (!jU(UU[eU], eU, UU)) return !1;
      return !0
    }
  },
  8942: UU => {
    UU.exports = function(UU, jU) {
      for (var eU = -1, nU = null == UU ? 0 : UU.length, FU = 0, OU = []; ++eU < nU;) {
        var pU = UU[eU];
        jU(pU, eU, UU) && (OU[FU++] = pU)
      }
      return OU
    }
  },
  9278: (UU, jU, eU) => {
    var nU = eU(9284);
    UU.exports = function(UU, jU) {
      return !!(null == UU ? 0 : UU.length) && nU(UU, jU, 0) > -1
    }
  },
  9304: UU => {
    UU.exports = function(UU, jU, eU) {
      for (var nU = -1, FU = null == UU ? 0 : UU.length; ++nU < FU;)
        if (eU(jU, UU[nU])) return !0;
      return !1
    }
  },
  8960: (UU, jU, eU) => {
    var nU = eU(8967),
      FU = eU(8764),
      OU = eU(8374),
      pU = eU(8971),
      KU = eU(8728),
      TU = eU(8985),
      wU = Object.prototype.hasOwnProperty;
    UU.exports = function(UU, jU) {
      var eU = OU(UU),
        qU = !eU && FU(UU),
        uU = !eU && !qU && pU(UU),
        AU = !eU && !qU && !uU && TU(UU),
        lU = eU || qU || uU || AU,
        JU = lU ? nU(UU.length, String) : [],
        WU = JU.length;
      for (var aU in UU) !jU && !wU.call(UU, aU) || lU && ("length" == aU || uU && ("offset" == aU || "parent" == aU) || AU && ("buffer" == aU || "byteLength" == aU || "byteOffset" == aU) || KU(aU, WU)) || JU.push(aU);
      return JU
    }
  },
  8628: UU => {
    UU.exports = function(UU, jU) {
      for (var eU = -1, nU = null == UU ? 0 : UU.length, FU = Array(nU); ++eU < nU;) FU[eU] = jU(UU[eU], eU, UU);
      return FU
    }
  },
  8748: UU => {
    UU.exports = function(UU, jU) {
      for (var eU = -1, nU = jU.length, FU = UU.length; ++eU < nU;) UU[FU + eU] = jU[eU];
      return UU
    }
  },
  8876: UU => {
    UU.exports = function(UU, jU) {
      for (var eU = -1, nU = null == UU ? 0 : UU.length; ++eU < nU;)
        if (jU(UU[eU], eU, UU)) return !0;
      return !1
    }
  },
  9360: UU => {
    UU.exports = function(UU) {
      return UU.split("")
    }
  },
  8546: (UU, jU, eU) => {
    var nU = eU(8555);
    UU.exports = function(UU, jU) {
      for (var eU = UU.length; eU--;)
        if (nU(UU[eU][0], jU)) return eU;
      return -1
    }
  },
  9528: (UU, jU, eU) => {
    var nU = eU(9223);
    UU.exports = function(UU, jU, eU) {
      "__proto__" == jU && nU ? nU(UU, jU, {
        configurable: !0,
        enumerable: !0,
        value: eU,
        writable: !0
      }) : UU[jU] = eU
    }
  },
  9143: (UU, jU, eU) => {
    var nU = eU(9151),
      FU = eU(9170)(nU);
    UU.exports = FU
  },
  9548: (UU, jU, eU) => {
    var nU = eU(9143);
    UU.exports = function(UU, jU) {
      var eU = !0;
      return nU(UU, (function(UU, nU, FU) {
        return eU = !!jU(UU, nU, FU)
      })), eU
    }
  },
  9447: (UU, jU, eU) => {
    var nU = eU(8338);
    UU.exports = function(UU, jU, eU) {
      for (var FU = -1, OU = UU.length; ++FU < OU;) {
        var pU = UU[FU],
          KU = jU(pU);
        if (null != KU && (void 0 === TU ? KU === KU && !nU(KU) : eU(KU, TU))) var TU = KU,
          wU = pU
      }
      return wU
    }
  },
  9288: UU => {
    UU.exports = function(UU, jU, eU, nU) {
      for (var FU = UU.length, OU = eU + (nU ? 1 : -1); nU ? OU-- : ++OU < FU;)
        if (jU(UU[OU], OU, UU)) return OU;
      return -1
    }
  },
  8743: (UU, jU, eU) => {
    var nU = eU(8748),
      FU = eU(8756);
    UU.exports = function UU(jU, eU, OU, pU, KU) {
      var TU = -1,
        wU = jU.length;
      for (OU || (OU = FU), KU || (KU = []); ++TU < wU;) {
        var qU = jU[TU];
        eU > 0 && OU(qU) ? eU > 1 ? UU(qU, eU - 1, OU, pU, KU) : nU(KU, qU) : pU || (KU[KU.length] = qU)
      }
      return KU
    }
  },
  9154: (UU, jU, eU) => {
    var nU = eU(9163)();
    UU.exports = nU
  },
  9151: (UU, jU, eU) => {
    var nU = eU(9154),
      FU = eU(8953);
    UU.exports = function(UU, jU) {
      return UU && nU(UU, jU, FU)
    }
  },
  8395: (UU, jU, eU) => {
    var nU = eU(8400),
      FU = eU(8636);
    UU.exports = function(UU, jU) {
      for (var eU = 0, OU = (jU = nU(jU, UU)).length; null != UU && eU < OU;) UU = UU[FU(jU[eU++])];
      return eU && eU == OU ? UU : void 0
    }
  },
  8926: (UU, jU, eU) => {
    var nU = eU(8748),
      FU = eU(8374);
    UU.exports = function(UU, jU, eU) {
      var OU = jU(UU);
      return FU(UU) ? OU : nU(OU, eU(UU))
    }
  },
  8345: (UU, jU, eU) => {
    var nU = eU(8347),
      FU = eU(8350),
      OU = eU(8356),
      pU = nU ? nU.toStringTag : void 0;
    UU.exports = function(UU) {
      return null == UU ? void 0 === UU ? "[object Undefined]" : "[object Null]" : pU && pU in Object(UU) ? FU(UU) : OU(UU)
    }
  },
  9456: UU => {
    UU.exports = function(UU, jU) {
      return UU > jU
    }
  },
  9100: UU => {
    UU.exports = function(UU, jU) {
      return null != UU && jU in Object(UU)
    }
  },
  9284: (UU, jU, eU) => {
    var nU = eU(9288),
      FU = eU(9295),
      OU = eU(9297);
    UU.exports = function(UU, jU, eU) {
      return jU === jU ? OU(UU, jU, eU) : nU(UU, FU, eU)
    }
  },
  8771: (UU, jU, eU) => {
    var nU = eU(8345),
      FU = eU(8361);
    UU.exports = function(UU) {
      return FU(UU) && "[object Arguments]" == nU(UU)
    }
  },
  8840: (UU, jU, eU) => {
    var nU = eU(8849),
      FU = eU(8361);
    UU.exports = function UU(jU, eU, OU, pU, KU) {
      return jU === eU || (null == jU || null == eU || !FU(jU) && !FU(eU) ? jU !== jU && eU !== eU : nU(jU, eU, OU, pU, UU, KU))
    }
  },
  8849: (UU, jU, eU) => {
    var nU = eU(8810),
      FU = eU(8853),
      OU = eU(8888),
      pU = eU(8912),
      KU = eU(9042),
      TU = eU(8374),
      wU = eU(8971),
      qU = eU(8985),
      uU = "[object Arguments]",
      AU = "[object Array]",
      lU = "[object Object]",
      JU = Object.prototype.hasOwnProperty;
    UU.exports = function(UU, jU, eU, WU, aU, zU) {
      var fU = TU(UU),
        tU = TU(jU),
        HU = fU ? AU : KU(UU),
        DU = tU ? AU : KU(jU),
        RU = (HU = HU == uU ? lU : HU) == lU,
        LU = (DU = DU == uU ? lU : DU) == lU,
        SU = HU == DU;
      if (SU && wU(UU)) {
        if (!wU(jU)) return !1;
        fU = !0, RU = !1
      }
      if (SU && !RU) return zU || (zU = new nU), fU || qU(UU) ? FU(UU, jU, eU, WU, aU, zU) : OU(UU, jU, HU, eU, WU, aU, zU);
      if (!(1 & eU)) {
        var cU = RU && JU.call(UU, "__wrapped__"),
          NU = LU && JU.call(jU, "__wrapped__");
        if (cU || NU) {
          var XU = cU ? UU.value() : UU,
            oU = NU ? jU.value() : jU;
          return zU || (zU = new nU), aU(XU, oU, eU, WU, zU)
        }
      }
      return !!SU && (zU || (zU = new nU), pU(UU, jU, eU, WU, aU, zU))
    }
  },
  8803: (UU, jU, eU) => {
    var nU = eU(8810),
      FU = eU(8840);
    UU.exports = function(UU, jU, eU, OU) {
      var pU = eU.length,
        KU = pU,
        TU = !OU;
      if (null == UU) return !KU;
      for (UU = Object(UU); pU--;) {
        var wU = eU[pU];
        if (TU && wU[2] ? wU[1] !== UU[wU[0]] : !(wU[0] in UU)) return !1
      }
      for (; ++pU < KU;) {
        var qU = (wU = eU[pU])[0],
          uU = UU[qU],
          AU = wU[1];
        if (TU && wU[2]) {
          if (void 0 === uU && !(qU in UU)) return !1
        } else {
          var lU = new nU;
          if (OU) var JU = OU(uU, AU, qU, UU, jU, lU);
          if (!(void 0 === JU ? FU(AU, uU, 3, OU, lU) : JU)) return !1
        }
      }
      return !0
    }
  },
  9295: UU => {
    UU.exports = function(UU) {
      return UU !== UU
    }
  },
  8470: (UU, jU, eU) => {
    var nU = eU(8476),
      FU = eU(8478),
      OU = eU(8303),
      pU = eU(8491),
      KU = /^\[object .+?Constructor\]$/,
      TU = Function.prototype,
      wU = Object.prototype,
      qU = TU.toString,
      uU = wU.hasOwnProperty,
      AU = RegExp("^" + qU.call(uU).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
    UU.exports = function(UU) {
      return !(!OU(UU) || FU(UU)) && (nU(UU) ? AU : KU).test(pU(UU))
    }
  },
  8991: (UU, jU, eU) => {
    var nU = eU(8345),
      FU = eU(8719),
      OU = eU(8361),
      pU = {};
    pU["[object Float32Array]"] = pU["[object Float64Array]"] = pU["[object Int8Array]"] = pU["[object Int16Array]"] = pU["[object Int32Array]"] = pU["[object Uint8Array]"] = pU["[object Uint8ClampedArray]"] = pU["[object Uint16Array]"] = pU["[object Uint32Array]"] = !0, pU["[object Arguments]"] = pU["[object Array]"] = pU["[object ArrayBuffer]"] = pU["[object Boolean]"] = pU["[object DataView]"] = pU["[object Date]"] = pU["[object Error]"] = pU["[object Function]"] = pU["[object Map]"] = pU["[object Number]"] = pU["[object Object]"] = pU["[object RegExp]"] = pU["[object Set]"] = pU["[object String]"] = pU["[object WeakMap]"] = !1, UU.exports = function(UU) {
      return OU(UU) && FU(UU.length) && !!pU[nU(UU)]
    }
  },
  8786: (UU, jU, eU) => {
    var nU = eU(8794),
      FU = eU(9092),
      OU = eU(9111),
      pU = eU(8374),
      KU = eU(9118);
    UU.exports = function(UU) {
      return "function" == typeof UU ? UU : null == UU ? OU : "object" == typeof UU ? pU(UU) ? FU(UU[0], UU[1]) : nU(UU) : KU(UU)
    }
  },
  9010: (UU, jU, eU) => {
    var nU = eU(9019),
      FU = eU(9027),
      OU = Object.prototype.hasOwnProperty;
    UU.exports = function(UU) {
      if (!nU(UU)) return FU(UU);
      var jU = [];
      for (var eU in Object(UU)) OU.call(UU, eU) && "constructor" != eU && jU.push(eU);
      return jU
    }
  },
  9473: UU => {
    UU.exports = function(UU, jU) {
      return UU < jU
    }
  },
  9135: (UU, jU, eU) => {
    var nU = eU(9143),
      FU = eU(8715);
    UU.exports = function(UU, jU) {
      var eU = -1,
        OU = FU(UU) ? Array(UU.length) : [];
      return nU(UU, (function(UU, nU, FU) {
        OU[++eU] = jU(UU, nU, FU)
      })), OU
    }
  },
  8794: (UU, jU, eU) => {
    var nU = eU(8803),
      FU = eU(9067),
      OU = eU(9084);
    UU.exports = function(UU) {
      var jU = FU(UU);
      return 1 == jU.length && jU[0][2] ? OU(jU[0][0], jU[0][1]) : function(eU) {
        return eU === UU || nU(eU, UU, jU)
      }
    }
  },
  9092: (UU, jU, eU) => {
    var nU = eU(8840),
      FU = eU(8392),
      OU = eU(9097),
      pU = eU(8406),
      KU = eU(9076),
      TU = eU(9084),
      wU = eU(8636);
    UU.exports = function(UU, jU) {
      return pU(UU) && KU(jU) ? TU(wU(UU), jU) : function(eU) {
        var pU = FU(eU, UU);
        return void 0 === pU && pU === jU ? OU(eU, UU) : nU(jU, pU, 3)
      }
    }
  },
  8780: (UU, jU, eU) => {
    var nU = eU(8628),
      FU = eU(8395),
      OU = eU(8786),
      pU = eU(9135),
      KU = eU(9172),
      TU = eU(9e3),
      wU = eU(9181),
      qU = eU(9111),
      uU = eU(8374);
    UU.exports = function(UU, jU, eU) {
      jU = jU.length ? nU(jU, (function(UU) {
        return uU(UU) ? function(jU) {
          return FU(jU, 1 === UU.length ? UU[0] : UU)
        } : UU
      })) : [qU];
      var AU = -1;
      jU = nU(jU, TU(OU));
      var lU = pU(UU, (function(UU, eU, FU) {
        return {
          criteria: nU(jU, (function(jU) {
            return jU(UU)
          })),
          index: ++AU,
          value: UU
        }
      }));
      return KU(lU, (function(UU, jU) {
        return wU(UU, jU, eU)
      }))
    }
  },
  9123: UU => {
    UU.exports = function(UU) {
      return function(jU) {
        return null == jU ? void 0 : jU[UU]
      }
    }
  },
  9126: (UU, jU, eU) => {
    var nU = eU(8395);
    UU.exports = function(UU) {
      return function(jU) {
        return nU(jU, UU)
      }
    }
  },
  8709: UU => {
    var jU = Math.ceil,
      eU = Math.max;
    UU.exports = function(UU, nU, FU, OU) {
      for (var pU = -1, KU = eU(jU((nU - UU) / (FU || 1)), 0), TU = Array(KU); KU--;) TU[OU ? KU : ++pU] = UU, UU += FU;
      return TU
    }
  },
  9186: (UU, jU, eU) => {
    var nU = eU(9111),
      FU = eU(9190),
      OU = eU(9196);
    UU.exports = function(UU, jU) {
      return OU(FU(UU, jU, nU), UU + "")
    }
  },
  9205: (UU, jU, eU) => {
    var nU = eU(9214),
      FU = eU(9223),
      OU = eU(9111),
      pU = FU ? function(UU, jU) {
        return FU(UU, "toString", {
          configurable: !0,
          enumerable: !1,
          value: nU(jU),
          writable: !0
        })
      } : OU;
    UU.exports = pU
  },
  9338: UU => {
    UU.exports = function(UU, jU, eU) {
      var nU = -1,
        FU = UU.length;
      jU < 0 && (jU = -jU > FU ? 0 : FU + jU), (eU = eU > FU ? FU : eU) < 0 && (eU += FU), FU = jU > eU ? 0 : eU - jU >>> 0, jU >>>= 0;
      for (var OU = Array(FU); ++nU < FU;) OU[nU] = UU[nU + jU];
      return OU
    }
  },
  9615: (UU, jU, eU) => {
    var nU = eU(9143);
    UU.exports = function(UU, jU) {
      var eU;
      return nU(UU, (function(UU, nU, FU) {
        return !(eU = jU(UU, nU, FU))
      })), !!eU
    }
  },
  9172: UU => {
    UU.exports = function(UU, jU) {
      var eU = UU.length;
      for (UU.sort(jU); eU--;) UU[eU] = UU[eU].value;
      return UU
    }
  },
  8967: UU => {
    UU.exports = function(UU, jU) {
      for (var eU = -1, nU = Array(UU); ++eU < UU;) nU[eU] = jU(eU);
      return nU
    }
  },
  8621: (UU, jU, eU) => {
    var nU = eU(8347),
      FU = eU(8628),
      OU = eU(8374),
      pU = eU(8338),
      KU = nU ? nU.prototype : void 0,
      TU = KU ? KU.toString : void 0;
    UU.exports = function UU(jU) {
      if ("string" == typeof jU) return jU;
      if (OU(jU)) return FU(jU, UU) + "";
      if (pU(jU)) return TU ? TU.call(jU) : "";
      var eU = jU + "";
      return "0" == eU && 1 / jU == -1 / 0 ? "-0" : eU
    }
  },
  8327: (UU, jU, eU) => {
    var nU = eU(8330),
      FU = /^\s+/;
    UU.exports = function(UU) {
      return UU ? UU.slice(0, nU(UU) + 1).replace(FU, "") : UU
    }
  },
  9e3: UU => {
    UU.exports = function(UU) {
      return function(jU) {
        return UU(jU)
      }
    }
  },
  9273: (UU, jU, eU) => {
    var nU = eU(8861),
      FU = eU(9278),
      OU = eU(9304),
      pU = eU(8880),
      KU = eU(9311),
      TU = eU(8903);
    UU.exports = function(UU, jU, eU) {
      var wU = -1,
        qU = FU,
        uU = UU.length,
        AU = !0,
        lU = [],
        JU = lU;
      if (eU) AU = !1, qU = OU;
      else if (uU >= 200) {
        var WU = jU ? null : KU(UU);
        if (WU) return TU(WU);
        AU = !1, qU = pU, JU = new nU
      } else JU = jU ? [] : lU;
      UU: for (; ++wU < uU;) {
        var aU = UU[wU],
          zU = jU ? jU(aU) : aU;
        if (aU = eU || 0 !== aU ? aU : 0, AU && zU === zU) {
          for (var fU = JU.length; fU--;)
            if (JU[fU] === zU) continue UU;
          jU && JU.push(zU), lU.push(aU)
        } else qU(JU, zU, eU) || (JU !== lU && JU.push(zU), lU.push(aU))
      }
      return lU
    }
  },
  8880: UU => {
    UU.exports = function(UU, jU) {
      return UU.has(jU)
    }
  },
  8400: (UU, jU, eU) => {
    var nU = eU(8374),
      FU = eU(8406),
      OU = eU(8414),
      pU = eU(8617);
    UU.exports = function(UU, jU) {
      return nU(UU) ? UU : FU(UU, jU) ? [UU] : OU(pU(UU))
    }
  },
  9336: (UU, jU, eU) => {
    var nU = eU(9338);
    UU.exports = function(UU, jU, eU) {
      var FU = UU.length;
      return eU = void 0 === eU ? FU : eU, !jU && eU >= FU ? UU : nU(UU, jU, eU)
    }
  },
  9184: (UU, jU, eU) => {
    var nU = eU(8338);
    UU.exports = function(UU, jU) {
      if (UU !== jU) {
        var eU = void 0 !== UU,
          FU = null === UU,
          OU = UU === UU,
          pU = nU(UU),
          KU = void 0 !== jU,
          TU = null === jU,
          wU = jU === jU,
          qU = nU(jU);
        if (!TU && !qU && !pU && UU > jU || pU && KU && wU && !TU && !qU || FU && KU && wU || !eU && wU || !OU) return 1;
        if (!FU && !pU && !qU && UU < jU || qU && eU && OU && !FU && !pU || TU && eU && OU || !KU && OU || !wU) return -1
      }
      return 0
    }
  },
  9181: (UU, jU, eU) => {
    var nU = eU(9184);
    UU.exports = function(UU, jU, eU) {
      for (var FU = -1, OU = UU.criteria, pU = jU.criteria, KU = OU.length, TU = eU.length; ++FU < KU;) {
        var wU = nU(OU[FU], pU[FU]);
        if (wU) return FU >= TU ? wU : wU * ("desc" == eU[FU] ? -1 : 1)
      }
      return UU.index - jU.index
    }
  },
  8487: (UU, jU, eU) => {
    var nU = eU(8314)["__core-js_shared__"];
    UU.exports = nU
  },
  9170: (UU, jU, eU) => {
    var nU = eU(8715);
    UU.exports = function(UU, jU) {
      return function(eU, FU) {
        if (null == eU) return eU;
        if (!nU(eU)) return UU(eU, FU);
        for (var OU = eU.length, pU = jU ? OU : -1, KU = Object(eU);
          (jU ? pU-- : ++pU < OU) && !1 !== FU(KU[pU], pU, KU););
        return eU
      }
    }
  },
  9163: UU => {
    UU.exports = function(UU) {
      return function(jU, eU, nU) {
        for (var FU = -1, OU = Object(jU), pU = nU(jU), KU = pU.length; KU--;) {
          var TU = pU[UU ? KU : ++FU];
          if (!1 === eU(OU[TU], TU, OU)) break
        }
        return jU
      }
    }
  },
  9331: (UU, jU, eU) => {
    var nU = eU(9336),
      FU = eU(9347),
      OU = eU(9354),
      pU = eU(8617);
    UU.exports = function(UU) {
      return function(jU) {
        jU = pU(jU);
        var eU = FU(jU) ? OU(jU) : void 0,
          KU = eU ? eU[0] : jU.charAt(0),
          TU = eU ? nU(eU, 1).join("") : jU.slice(1);
        return KU[UU]() + TU
      }
    }
  },
  9636: (UU, jU, eU) => {
    var nU = eU(8786),
      FU = eU(8715),
      OU = eU(8953);
    UU.exports = function(UU) {
      return function(jU, eU, pU) {
        var KU = Object(jU);
        if (!FU(jU)) {
          var TU = nU(eU, 3);
          jU = OU(jU), eU = function(UU) {
            return TU(KU[UU], UU, KU)
          }
        }
        var wU = UU(jU, eU, pU);
        return wU > -1 ? KU[TU ? jU[wU] : wU] : void 0
      }
    }
  },
  8701: (UU, jU, eU) => {
    var nU = eU(8709),
      FU = eU(8712),
      OU = eU(8732);
    UU.exports = function(UU) {
      return function(jU, eU, pU) {
        return pU && "number" != typeof pU && FU(jU, eU, pU) && (eU = pU = void 0), jU = OU(jU), void 0 === eU ? (eU = jU, jU = 0) : eU = OU(eU), pU = void 0 === pU ? jU < eU ? 1 : -1 : OU(pU), nU(jU, eU, pU, UU)
      }
    }
  },
  9311: (UU, jU, eU) => {
    var nU = eU(9053),
      FU = eU(9315),
      OU = eU(8903),
      pU = nU && 1 / OU(new nU([, -0]))[1] == 1 / 0 ? function(UU) {
        return new nU(UU)
      } : FU;
    UU.exports = pU
  },
  9223: (UU, jU, eU) => {
    var nU = eU(8466),
      FU = function() {
        try {
          var UU = nU(Object, "defineProperty");
          return UU({}, "", {}), UU
        } catch (jU) {}
      }();
    UU.exports = FU
  },
  8853: (UU, jU, eU) => {
    var nU = eU(8861),
      FU = eU(8876),
      OU = eU(8880);
    UU.exports = function(UU, jU, eU, pU, KU, TU) {
      var wU = 1 & eU,
        qU = UU.length,
        uU = jU.length;
      if (qU != uU && !(wU && uU > qU)) return !1;
      var AU = TU.get(UU),
        lU = TU.get(jU);
      if (AU && lU) return AU == jU && lU == UU;
      var JU = -1,
        WU = !0,
        aU = 2 & eU ? new nU : void 0;
      for (TU.set(UU, jU), TU.set(jU, UU); ++JU < qU;) {
        var zU = UU[JU],
          fU = jU[JU];
        if (pU) var tU = wU ? pU(fU, zU, JU, jU, UU, TU) : pU(zU, fU, JU, UU, jU, TU);
        if (void 0 !== tU) {
          if (tU) continue;
          WU = !1;
          break
        }
        if (aU) {
          if (!FU(jU, (function(UU, jU) {
              if (!OU(aU, jU) && (zU === UU || KU(zU, UU, eU, pU, TU))) return aU.push(jU)
            }))) {
            WU = !1;
            break
          }
        } else if (zU !== fU && !KU(zU, fU, eU, pU, TU)) {
          WU = !1;
          break
        }
      }
      return TU.delete(UU), TU.delete(jU), WU
    }
  },
  8888: (UU, jU, eU) => {
    var nU = eU(8347),
      FU = eU(8895),
      OU = eU(8555),
      pU = eU(8853),
      KU = eU(8900),
      TU = eU(8903),
      wU = nU ? nU.prototype : void 0,
      qU = wU ? wU.valueOf : void 0;
    UU.exports = function(UU, jU, eU, nU, wU, uU, AU) {
      switch (eU) {
        case "[object DataView]":
          if (UU.byteLength != jU.byteLength || UU.byteOffset != jU.byteOffset) return !1;
          UU = UU.buffer, jU = jU.buffer;
        case "[object ArrayBuffer]":
          return !(UU.byteLength != jU.byteLength || !uU(new FU(UU), new FU(jU)));
        case "[object Boolean]":
        case "[object Date]":
        case "[object Number]":
          return OU(+UU, +jU);
        case "[object Error]":
          return UU.name == jU.name && UU.message == jU.message;
        case "[object RegExp]":
        case "[object String]":
          return UU == jU + "";
        case "[object Map]":
          var lU = KU;
        case "[object Set]":
          var JU = 1 & nU;
          if (lU || (lU = TU), UU.size != jU.size && !JU) return !1;
          var WU = AU.get(UU);
          if (WU) return WU == jU;
          nU |= 2, AU.set(UU, jU);
          var aU = pU(lU(UU), lU(jU), nU, wU, uU, AU);
          return AU.delete(UU), aU;
        case "[object Symbol]":
          if (qU) return qU.call(UU) == qU.call(jU)
      }
      return !1
    }
  },
  8912: (UU, jU, eU) => {
    var nU = eU(8920),
      FU = Object.prototype.hasOwnProperty;
    UU.exports = function(UU, jU, eU, OU, pU, KU) {
      var TU = 1 & eU,
        wU = nU(UU),
        qU = wU.length;
      if (qU != nU(jU).length && !TU) return !1;
      for (var uU = qU; uU--;) {
        var AU = wU[uU];
        if (!(TU ? AU in jU : FU.call(jU, AU))) return !1
      }
      var lU = KU.get(UU),
        JU = KU.get(jU);
      if (lU && JU) return lU == jU && JU == UU;
      var WU = !0;
      KU.set(UU, jU), KU.set(jU, UU);
      for (var aU = TU; ++uU < qU;) {
        var zU = UU[AU = wU[uU]],
          fU = jU[AU];
        if (OU) var tU = TU ? OU(fU, zU, AU, jU, UU, KU) : OU(zU, fU, AU, UU, jU, KU);
        if (!(void 0 === tU ? zU === fU || pU(zU, fU, eU, OU, KU) : tU)) {
          WU = !1;
          break
        }
        aU || (aU = "constructor" == AU)
      }
      if (WU && !aU) {
        var HU = UU.constructor,
          DU = jU.constructor;
        HU == DU || !("constructor" in UU) || !("constructor" in jU) || "function" == typeof HU && HU instanceof HU && "function" == typeof DU && DU instanceof DU || (WU = !1)
      }
      return KU.delete(UU), KU.delete(jU), WU
    }
  },
  8316: (UU, jU, eU) => {
    var nU = "object" == typeof eU.g && eU.g && eU.g.Object === Object && eU.g;
    UU.exports = nU
  },
  8920: (UU, jU, eU) => {
    var nU = eU(8926),
      FU = eU(8933),
      OU = eU(8953);
    UU.exports = function(UU) {
      return nU(UU, OU, FU)
    }
  },
  8585: (UU, jU, eU) => {
    var nU = eU(8591);
    UU.exports = function(UU, jU) {
      var eU = UU.__data__;
      return nU(jU) ? eU["string" == typeof jU ? "string" : "hash"] : eU.map
    }
  },
  9067: (UU, jU, eU) => {
    var nU = eU(9076),
      FU = eU(8953);
    UU.exports = function(UU) {
      for (var jU = FU(UU), eU = jU.length; eU--;) {
        var OU = jU[eU],
          pU = UU[OU];
        jU[eU] = [OU, pU, nU(pU)]
      }
      return jU
    }
  },
  8466: (UU, jU, eU) => {
    var nU = eU(8470),
      FU = eU(8494);
    UU.exports = function(UU, jU) {
      var eU = FU(UU, jU);
      return nU(eU) ? eU : void 0
    }
  },
  9591: (UU, jU, eU) => {
    var nU = eU(9036)(Object.getPrototypeOf, Object);
    UU.exports = nU
  },
  8350: (UU, jU, eU) => {
    var nU = eU(8347),
      FU = Object.prototype,
      OU = FU.hasOwnProperty,
      pU = FU.toString,
      KU = nU ? nU.toStringTag : void 0;
    UU.exports = function(UU) {
      var jU = OU.call(UU, KU),
        eU = UU[KU];
      try {
        UU[KU] = void 0;
        var nU = !0
      } catch (TU) {}
      var FU = pU.call(UU);
      return nU && (jU ? UU[KU] = eU : delete UU[KU]), FU
    }
  },
  8933: (UU, jU, eU) => {
    var nU = eU(8942),
      FU = eU(8950),
      OU = Object.prototype.propertyIsEnumerable,
      pU = Object.getOwnPropertySymbols,
      KU = pU ? function(UU) {
        return null == UU ? [] : (UU = Object(UU), nU(pU(UU), (function(jU) {
          return OU.call(UU, jU)
        })))
      } : FU;
    UU.exports = KU
  },
  9042: (UU, jU, eU) => {
    var nU = eU(9044),
      FU = eU(8574),
      OU = eU(9051),
      pU = eU(9053),
      KU = eU(9060),
      TU = eU(8345),
      wU = eU(8491),
      qU = "[object Map]",
      uU = "[object Promise]",
      AU = "[object Set]",
      lU = "[object WeakMap]",
      JU = "[object DataView]",
      WU = wU(nU),
      aU = wU(FU),
      zU = wU(OU),
      fU = wU(pU),
      tU = wU(KU),
      HU = TU;
    (nU && HU(new nU(new ArrayBuffer(1))) != JU || FU && HU(new FU) != qU || OU && HU(OU.resolve()) != uU || pU && HU(new pU) != AU || KU && HU(new KU) != lU) && (HU = function(UU) {
      var jU = TU(UU),
        eU = "[object Object]" == jU ? UU.constructor : void 0,
        nU = eU ? wU(eU) : "";
      if (nU) switch (nU) {
        case WU:
          return JU;
        case aU:
          return qU;
        case zU:
          return uU;
        case fU:
          return AU;
        case tU:
          return lU
      }
      return jU
    }), UU.exports = HU
  },
  8494: UU => {
    UU.exports = function(UU, jU) {
      return null == UU ? void 0 : UU[jU]
    }
  },
  9105: (UU, jU, eU) => {
    var nU = eU(8400),
      FU = eU(8764),
      OU = eU(8374),
      pU = eU(8728),
      KU = eU(8719),
      TU = eU(8636);
    UU.exports = function(UU, jU, eU) {
      for (var wU = -1, qU = (jU = nU(jU, UU)).length, uU = !1; ++wU < qU;) {
        var AU = TU(jU[wU]);
        if (!(uU = null != UU && eU(UU, AU))) break;
        UU = UU[AU]
      }
      return uU || ++wU != qU ? uU : !!(qU = null == UU ? 0 : UU.length) && KU(qU) && pU(AU, qU) && (OU(UU) || FU(UU))
    }
  },
  9347: UU => {
    var jU = RegExp("[\\u200d\\ud800-\\udfff\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff\\ufe0e\\ufe0f]");
    UU.exports = function(UU) {
      return jU.test(UU)
    }
  },
  8459: (UU, jU, eU) => {
    var nU = eU(8464);
    UU.exports = function() {
      this.__data__ = nU ? nU(null) : {}, this.size = 0
    }
  },
  8500: UU => {
    UU.exports = function(UU) {
      var jU = this.has(UU) && delete this.__data__[UU];
      return this.size -= jU ? 1 : 0, jU
    }
  },
  8505: (UU, jU, eU) => {
    var nU = eU(8464),
      FU = Object.prototype.hasOwnProperty;
    UU.exports = function(UU) {
      var jU = this.__data__;
      if (nU) {
        var eU = jU[UU];
        return "__lodash_hash_undefined__" === eU ? void 0 : eU
      }
      return FU.call(jU, UU) ? jU[UU] : void 0
    }
  },
  8510: (UU, jU, eU) => {
    var nU = eU(8464),
      FU = Object.prototype.hasOwnProperty;
    UU.exports = function(UU) {
      var jU = this.__data__;
      return nU ? void 0 !== jU[UU] : FU.call(jU, UU)
    }
  },
  8519: (UU, jU, eU) => {
    var nU = eU(8464);
    UU.exports = function(UU, jU) {
      var eU = this.__data__;
      return this.size += this.has(UU) ? 0 : 1, eU[UU] = nU && void 0 === jU ? "__lodash_hash_undefined__" : jU, this
    }
  },
  8756: (UU, jU, eU) => {
    var nU = eU(8347),
      FU = eU(8764),
      OU = eU(8374),
      pU = nU ? nU.isConcatSpreadable : void 0;
    UU.exports = function(UU) {
      return OU(UU) || FU(UU) || !!(pU && UU && UU[pU])
    }
  },
  8728: UU => {
    var jU = /^(?:0|[1-9]\d*)$/;
    UU.exports = function(UU, eU) {
      var nU = typeof UU;
      return !!(eU = null == eU ? 9007199254740991 : eU) && ("number" == nU || "symbol" != nU && jU.test(UU)) && UU > -1 && UU % 1 == 0 && UU < eU
    }
  },
  8712: (UU, jU, eU) => {
    var nU = eU(8555),
      FU = eU(8715),
      OU = eU(8728),
      pU = eU(8303);
    UU.exports = function(UU, jU, eU) {
      if (!pU(eU)) return !1;
      var KU = typeof jU;
      return !!("number" == KU ? FU(eU) && OU(jU, eU.length) : "string" == KU && jU in eU) && nU(eU[jU], UU)
    }
  },
  8406: (UU, jU, eU) => {
    var nU = eU(8374),
      FU = eU(8338),
      OU = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
      pU = /^\w*$/;
    UU.exports = function(UU, jU) {
      if (nU(UU)) return !1;
      var eU = typeof UU;
      return !("number" != eU && "symbol" != eU && "boolean" != eU && null != UU && !FU(UU)) || (pU.test(UU) || !OU.test(UU) || null != jU && UU in Object(jU))
    }
  },
  8591: UU => {
    UU.exports = function(UU) {
      var jU = typeof UU;
      return "string" == jU || "number" == jU || "symbol" == jU || "boolean" == jU ? "__proto__" !== UU : null === UU
    }
  },
  8478: (UU, jU, eU) => {
    var nU = eU(8487),
      FU = function() {
        var UU = /[^.]+$/.exec(nU && nU.keys && nU.keys.IE_PROTO || "");
        return UU ? "Symbol(src)_1." + UU : ""
      }();
    UU.exports = function(UU) {
      return !!FU && FU in UU
    }
  },
  9019: UU => {
    var jU = Object.prototype;
    UU.exports = function(UU) {
      var eU = UU && UU.constructor;
      return UU === ("function" == typeof eU && eU.prototype || jU)
    }
  },
  9076: (UU, jU, eU) => {
    var nU = eU(8303);
    UU.exports = function(UU) {
      return UU === UU && !nU(UU)
    }
  },
  8531: UU => {
    UU.exports = function() {
      this.__data__ = [], this.size = 0
    }
  },
  8540: (UU, jU, eU) => {
    var nU = eU(8546),
      FU = Array.prototype.splice;
    UU.exports = function(UU) {
      var jU = this.__data__,
        eU = nU(jU, UU);
      return !(eU < 0) && (eU == jU.length - 1 ? jU.pop() : FU.call(jU, eU, 1), --this.size, !0)
    }
  },
  8558: (UU, jU, eU) => {
    var nU = eU(8546);
    UU.exports = function(UU) {
      var jU = this.__data__,
        eU = nU(jU, UU);
      return eU < 0 ? void 0 : jU[eU][1]
    }
  },
  8563: (UU, jU, eU) => {
    var nU = eU(8546);
    UU.exports = function(UU) {
      return nU(this.__data__, UU) > -1
    }
  },
  8570: (UU, jU, eU) => {
    var nU = eU(8546);
    UU.exports = function(UU, jU) {
      var eU = this.__data__,
        FU = nU(eU, UU);
      return FU < 0 ? (++this.size, eU.push([UU, jU])) : eU[FU][1] = jU, this
    }
  },
  8442: (UU, jU, eU) => {
    var nU = eU(8450),
      FU = eU(8525),
      OU = eU(8574);
    UU.exports = function() {
      this.size = 0, this.__data__ = {
        hash: new nU,
        map: new(OU || FU),
        string: new nU
      }
    }
  },
  8579: (UU, jU, eU) => {
    var nU = eU(8585);
    UU.exports = function(UU) {
      var jU = nU(this, UU).delete(UU);
      return this.size -= jU ? 1 : 0, jU
    }
  },
  8600: (UU, jU, eU) => {
    var nU = eU(8585);
    UU.exports = function(UU) {
      return nU(this, UU).get(UU)
    }
  },
  8606: (UU, jU, eU) => {
    var nU = eU(8585);
    UU.exports = function(UU) {
      return nU(this, UU).has(UU)
    }
  },
  8612: (UU, jU, eU) => {
    var nU = eU(8585);
    UU.exports = function(UU, jU) {
      var eU = nU(this, UU),
        FU = eU.size;
      return eU.set(UU, jU), this.size += eU.size == FU ? 0 : 1, this
    }
  },
  8900: UU => {
    UU.exports = function(UU) {
      var jU = -1,
        eU = Array(UU.size);
      return UU.forEach((function(UU, nU) {
        eU[++jU] = [nU, UU]
      })), eU
    }
  },
  9084: UU => {
    UU.exports = function(UU, jU) {
      return function(eU) {
        return null != eU && (eU[UU] === jU && (void 0 !== jU || UU in Object(eU)))
      }
    }
  },
  8418: (UU, jU, eU) => {
    var nU = eU(8425);
    UU.exports = function(UU) {
      var jU = nU(UU, (function(UU) {
          return 500 === eU.size && eU.clear(), UU
        })),
        eU = jU.cache;
      return jU
    }
  },
  8464: (UU, jU, eU) => {
    var nU = eU(8466)(Object, "create");
    UU.exports = nU
  },
  9027: (UU, jU, eU) => {
    var nU = eU(9036)(Object.keys, Object);
    UU.exports = nU
  },
  9002: (UU, jU, eU) => {
    UU = eU.nmd(UU);
    var nU = eU(8316),
      FU = jU && !jU.nodeType && jU,
      OU = FU && UU && !UU.nodeType && UU,
      pU = OU && OU.exports === FU && nU.process,
      KU = function() {
        try {
          var UU = OU && OU.require && OU.require("util").types;
          return UU || pU && pU.binding && pU.binding("util")
        } catch (jU) {}
      }();
    UU.exports = KU
  },
  8356: UU => {
    var jU = Object.prototype.toString;
    UU.exports = function(UU) {
      return jU.call(UU)
    }
  },
  9036: UU => {
    UU.exports = function(UU, jU) {
      return function(eU) {
        return UU(jU(eU))
      }
    }
  },
  9190: (UU, jU, eU) => {
    var nU = eU(9193),
      FU = Math.max;
    UU.exports = function(UU, jU, eU) {
      return jU = FU(void 0 === jU ? UU.length - 1 : jU, 0),
        function() {
          for (var OU = arguments, pU = -1, KU = FU(OU.length - jU, 0), TU = Array(KU); ++pU < KU;) TU[pU] = OU[jU + pU];
          pU = -1;
          for (var wU = Array(jU + 1); ++pU < jU;) wU[pU] = OU[pU];
          return wU[jU] = eU(TU), nU(UU, this, wU)
        }
    }
  },
  8314: (UU, jU, eU) => {
    var nU = eU(8316),
      FU = "object" == typeof self && self && self.Object === Object && self,
      OU = nU || FU || Function("return this")();
    UU.exports = OU
  },
  8864: UU => {
    UU.exports = function(UU) {
      return this.__data__.set(UU, "__lodash_hash_undefined__"), this
    }
  },
  8867: UU => {
    UU.exports = function(UU) {
      return this.__data__.has(UU)
    }
  },
  8903: UU => {
    UU.exports = function(UU) {
      var jU = -1,
        eU = Array(UU.size);
      return UU.forEach((function(UU) {
        eU[++jU] = UU
      })), eU
    }
  },
  9196: (UU, jU, eU) => {
    var nU = eU(9205),
      FU = eU(9226)(nU);
    UU.exports = FU
  },
  9226: UU => {
    var jU = Date.now;
    UU.exports = function(UU) {
      var eU = 0,
        nU = 0;
      return function() {
        var FU = jU(),
          OU = 16 - (FU - nU);
        if (nU = FU, OU > 0) {
          if (++eU >= 800) return arguments[0]
        } else eU = 0;
        return UU.apply(void 0, arguments)
      }
    }
  },
  8813: (UU, jU, eU) => {
    var nU = eU(8525);
    UU.exports = function() {
      this.__data__ = new nU, this.size = 0
    }
  },
  8815: UU => {
    UU.exports = function(UU) {
      var jU = this.__data__,
        eU = jU.delete(UU);
      return this.size = jU.size, eU
    }
  },
  8823: UU => {
    UU.exports = function(UU) {
      return this.__data__.get(UU)
    }
  },
  8825: UU => {
    UU.exports = function(UU) {
      return this.__data__.has(UU)
    }
  },
  8834: (UU, jU, eU) => {
    var nU = eU(8525),
      FU = eU(8574),
      OU = eU(8433);
    UU.exports = function(UU, jU) {
      var eU = this.__data__;
      if (eU instanceof nU) {
        var pU = eU.__data__;
        if (!FU || pU.length < 199) return pU.push([UU, jU]), this.size = ++eU.size, this;
        eU = this.__data__ = new OU(pU)
      }
      return eU.set(UU, jU), this.size = eU.size, this
    }
  },
  9297: UU => {
    UU.exports = function(UU, jU, eU) {
      for (var nU = eU - 1, FU = UU.length; ++nU < FU;)
        if (UU[nU] === jU) return nU;
      return -1
    }
  },
  9354: (UU, jU, eU) => {
    var nU = eU(9360),
      FU = eU(9347),
      OU = eU(9364);
    UU.exports = function(UU) {
      return FU(UU) ? OU(UU) : nU(UU)
    }
  },
  8414: (UU, jU, eU) => {
    var nU = eU(8418),
      FU = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
      OU = /\\(\\)?/g,
      pU = nU((function(UU) {
        var jU = [];
        return 46 === UU.charCodeAt(0) && jU.push(""), UU.replace(FU, (function(UU, eU, nU, FU) {
          jU.push(nU ? FU.replace(OU, "$1") : eU || UU)
        })), jU
      }));
    UU.exports = pU
  },
  8636: (UU, jU, eU) => {
    var nU = eU(8338);
    UU.exports = function(UU) {
      if ("string" == typeof UU || nU(UU)) return UU;
      var jU = UU + "";
      return "0" == jU && 1 / UU == -1 / 0 ? "-0" : jU
    }
  },
  8491: UU => {
    var jU = Function.prototype.toString;
    UU.exports = function(UU) {
      if (null != UU) {
        try {
          return jU.call(UU)
        } catch (eU) {}
        try {
          return UU + ""
        } catch (eU) {}
      }
      return ""
    }
  },
  8330: UU => {
    var jU = /\s/;
    UU.exports = function(UU) {
      for (var eU = UU.length; eU-- && jU.test(UU.charAt(eU)););
      return eU
    }
  },
  9364: UU => {
    var jU = "\\ud800-\\udfff",
      eU = "[" + jU + "]",
      nU = "[\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff]",
      FU = "\\ud83c[\\udffb-\\udfff]",
      OU = "[^" + jU + "]",
      pU = "(?:\\ud83c[\\udde6-\\uddff]){2}",
      KU = "[\\ud800-\\udbff][\\udc00-\\udfff]",
      TU = "(?:" + nU + "|" + FU + ")" + "?",
      wU = "[\\ufe0e\\ufe0f]?",
      qU = wU + TU + ("(?:\\u200d(?:" + [OU, pU, KU].join("|") + ")" + wU + TU + ")*"),
      uU = "(?:" + [OU + nU + "?", nU, pU, KU, eU].join("|") + ")",
      AU = RegExp(FU + "(?=" + FU + ")|" + uU + qU, "g");
    UU.exports = function(UU) {
      return UU.match(AU) || []
    }
  },
  9214: UU => {
    UU.exports = function(UU) {
      return function() {
        return UU
      }
    }
  },
  8296: (UU, jU, eU) => {
    var nU = eU(8303),
      FU = eU(8305),
      OU = eU(8321),
      pU = Math.max,
      KU = Math.min;
    UU.exports = function(UU, jU, eU) {
      var TU, wU, qU, uU, AU, lU, JU = 0,
        WU = !1,
        aU = !1,
        zU = !0;
      if ("function" != typeof UU) throw new TypeError("Expected a function");

      function fU(jU) {
        var eU = TU,
          nU = wU;
        return TU = wU = void 0, JU = jU, uU = UU.apply(nU, eU)
      }

      function tU(UU) {
        var eU = UU - lU;
        return void 0 === lU || eU >= jU || eU < 0 || aU && UU - JU >= qU
      }

      function HU() {
        var UU = FU();
        if (tU(UU)) return DU(UU);
        AU = setTimeout(HU, function(UU) {
          var eU = jU - (UU - lU);
          return aU ? KU(eU, qU - (UU - JU)) : eU
        }(UU))
      }

      function DU(UU) {
        return AU = void 0, zU && TU ? fU(UU) : (TU = wU = void 0, uU)
      }

      function RU() {
        var UU = FU(),
          eU = tU(UU);
        if (TU = arguments, wU = this, lU = UU, eU) {
          if (void 0 === AU) return function(UU) {
            return JU = UU, AU = setTimeout(HU, jU), WU ? fU(UU) : uU
          }(lU);
          if (aU) return clearTimeout(AU), AU = setTimeout(HU, jU), fU(lU)
        }
        return void 0 === AU && (AU = setTimeout(HU, jU)), uU
      }
      return jU = OU(jU) || 0, nU(eU) && (WU = !!eU.leading, qU = (aU = "maxWait" in eU) ? pU(OU(eU.maxWait) || 0, jU) : qU, zU = "trailing" in eU ? !!eU.trailing : zU), RU.cancel = function() {
        void 0 !== AU && clearTimeout(AU), JU = 0, TU = lU = wU = AU = void 0
      }, RU.flush = function() {
        return void 0 === AU ? uU : DU(FU())
      }, RU
    }
  },
  8555: UU => {
    UU.exports = function(UU, jU) {
      return UU === jU || UU !== UU && jU !== jU
    }
  },
  9535: (UU, jU, eU) => {
    var nU = eU(9539),
      FU = eU(9548),
      OU = eU(8786),
      pU = eU(8374),
      KU = eU(8712);
    UU.exports = function(UU, jU, eU) {
      var TU = pU(UU) ? nU : FU;
      return eU && KU(UU, jU, eU) && (jU = void 0), TU(UU, OU(jU, 3))
    }
  },
  9628: (UU, jU, eU) => {
    var nU = eU(9636)(eU(9645));
    UU.exports = nU
  },
  9645: (UU, jU, eU) => {
    var nU = eU(9288),
      FU = eU(8786),
      OU = eU(9654),
      pU = Math.max;
    UU.exports = function(UU, jU, eU) {
      var KU = null == UU ? 0 : UU.length;
      if (!KU) return -1;
      var TU = null == eU ? 0 : OU(eU);
      return TU < 0 && (TU = pU(KU + TU, 0)), nU(UU, FU(jU, 3), TU)
    }
  },
  9480: (UU, jU, eU) => {
    var nU = eU(8743),
      FU = eU(9488);
    UU.exports = function(UU, jU) {
      return nU(FU(UU, jU), 1)
    }
  },
  8392: (UU, jU, eU) => {
    var nU = eU(8395);
    UU.exports = function(UU, jU, eU) {
      var FU = null == UU ? void 0 : nU(UU, jU);
      return void 0 === FU ? eU : FU
    }
  },
  9097: (UU, jU, eU) => {
    var nU = eU(9100),
      FU = eU(9105);
    UU.exports = function(UU, jU) {
      return null != UU && FU(UU, jU, nU)
    }
  },
  9111: UU => {
    UU.exports = function(UU) {
      return UU
    }
  },
  8764: (UU, jU, eU) => {
    var nU = eU(8771),
      FU = eU(8361),
      OU = Object.prototype,
      pU = OU.hasOwnProperty,
      KU = OU.propertyIsEnumerable,
      TU = nU(function() {
        return arguments
      }()) ? nU : function(UU) {
        return FU(UU) && pU.call(UU, "callee") && !KU.call(UU, "callee")
      };
    UU.exports = TU
  },
  8374: UU => {
    var jU = Array.isArray;
    UU.exports = jU
  },
  8715: (UU, jU, eU) => {
    var nU = eU(8476),
      FU = eU(8719);
    UU.exports = function(UU) {
      return null != UU && FU(UU.length) && !nU(UU)
    }
  },
  9598: (UU, jU, eU) => {
    var nU = eU(8345),
      FU = eU(8361);
    UU.exports = function(UU) {
      return !0 === UU || !1 === UU || FU(UU) && "[object Boolean]" == nU(UU)
    }
  },
  8971: (UU, jU, eU) => {
    UU = eU.nmd(UU);
    var nU = eU(8314),
      FU = eU(8976),
      OU = jU && !jU.nodeType && jU,
      pU = OU && UU && !UU.nodeType && UU,
      KU = pU && pU.exports === OU ? nU.lu : void 0,
      TU = (KU ? KU.isBuffer : void 0) || FU;
    UU.exports = TU
  },
  9490: (UU, jU, eU) => {
    var nU = eU(8840);
    UU.exports = function(UU, jU) {
      return nU(UU, jU)
    }
  },
  8476: (UU, jU, eU) => {
    var nU = eU(8345),
      FU = eU(8303);
    UU.exports = function(UU) {
      if (!FU(UU)) return !1;
      var jU = nU(UU);
      return "[object Function]" == jU || "[object GeneratorFunction]" == jU || "[object AsyncFunction]" == jU || "[object Proxy]" == jU
    }
  },
  8719: UU => {
    UU.exports = function(UU) {
      return "number" == typeof UU && UU > -1 && UU % 1 == 0 && UU <= 9007199254740991
    }
  },
  8378: (UU, jU, eU) => {
    var nU = eU(8385);
    UU.exports = function(UU) {
      return nU(UU) && UU != +UU
    }
  },
  8643: UU => {
    UU.exports = function(UU) {
      return null == UU
    }
  },
  8385: (UU, jU, eU) => {
    var nU = eU(8345),
      FU = eU(8361);
    UU.exports = function(UU) {
      return "number" == typeof UU || FU(UU) && "[object Number]" == nU(UU)
    }
  },
  8303: UU => {
    UU.exports = function(UU) {
      var jU = typeof UU;
      return null != UU && ("object" == jU || "function" == jU)
    }
  },
  8361: UU => {
    UU.exports = function(UU) {
      return null != UU && "object" == typeof UU
    }
  },
  9583: (UU, jU, eU) => {
    var nU = eU(8345),
      FU = eU(9591),
      OU = eU(8361),
      pU = Function.prototype,
      KU = Object.prototype,
      TU = pU.toString,
      wU = KU.hasOwnProperty,
      qU = TU.call(Object);
    UU.exports = function(UU) {
      if (!OU(UU) || "[object Object]" != nU(UU)) return !1;
      var jU = FU(UU);
      if (null === jU) return !0;
      var eU = wU.call(jU, "constructor") && jU.constructor;
      return "function" == typeof eU && eU instanceof eU && TU.call(eU) == qU
    }
  },
  8371: (UU, jU, eU) => {
    var nU = eU(8345),
      FU = eU(8374),
      OU = eU(8361);
    UU.exports = function(UU) {
      return "string" == typeof UU || !FU(UU) && OU(UU) && "[object String]" == nU(UU)
    }
  },
  8338: (UU, jU, eU) => {
    var nU = eU(8345),
      FU = eU(8361);
    UU.exports = function(UU) {
      return "symbol" == typeof UU || FU(UU) && "[object Symbol]" == nU(UU)
    }
  },
  8985: (UU, jU, eU) => {
    var nU = eU(8991),
      FU = eU(9e3),
      OU = eU(9002),
      pU = OU && OU.isTypedArray,
      KU = pU ? FU(pU) : nU;
    UU.exports = KU
  },
  8953: (UU, jU, eU) => {
    var nU = eU(8960),
      FU = eU(9010),
      OU = eU(8715);
    UU.exports = function(UU) {
      return OU(UU) ? nU(UU) : FU(UU)
    }
  },
  9572: UU => {
    UU.exports = function(UU) {
      var jU = null == UU ? 0 : UU.length;
      return jU ? UU[jU - 1] : void 0
    }
  },
  9488: (UU, jU, eU) => {
    var nU = eU(8628),
      FU = eU(8786),
      OU = eU(9135),
      pU = eU(8374);
    UU.exports = function(UU, jU) {
      return (pU(UU) ? nU : OU)(UU, FU(jU, 3))
    }
  },
  9525: (UU, jU, eU) => {
    var nU = eU(9528),
      FU = eU(9151),
      OU = eU(8786);
    UU.exports = function(UU, jU) {
      var eU = {};
      return jU = OU(jU, 3), FU(UU, (function(UU, FU, OU) {
        nU(eU, FU, jU(UU, FU, OU))
      })), eU
    }
  },
  9441: (UU, jU, eU) => {
    var nU = eU(9447),
      FU = eU(9456),
      OU = eU(9111);
    UU.exports = function(UU) {
      return UU && UU.length ? nU(UU, OU, FU) : void 0
    }
  },
  8425: (UU, jU, eU) => {
    var nU = eU(8433);

    function FU(UU, jU) {
      if ("function" != typeof UU || null != jU && "function" != typeof jU) throw new TypeError("Expected a function");
      var eU = function() {
        var nU = arguments,
          FU = jU ? jU.apply(this, nU) : nU[0],
          OU = eU.cache;
        if (OU.has(FU)) return OU.get(FU);
        var pU = UU.apply(this, nU);
        return eU.cache = OU.set(FU, pU) || OU, pU
      };
      return eU.cache = new(FU.Cache || nU), eU
    }
    FU.Cache = nU, UU.exports = FU
  },
  9465: (UU, jU, eU) => {
    var nU = eU(9447),
      FU = eU(9473),
      OU = eU(9111);
    UU.exports = function(UU) {
      return UU && UU.length ? nU(UU, OU, FU) : void 0
    }
  },
  9315: UU => {
    UU.exports = function() {}
  },
  8305: (UU, jU, eU) => {
    var nU = eU(8314);
    UU.exports = function() {
      return nU.Date.now()
    }
  },
  9118: (UU, jU, eU) => {
    var nU = eU(9123),
      FU = eU(9126),
      OU = eU(8406),
      pU = eU(8636);
    UU.exports = function(UU) {
      return OU(UU) ? nU(pU(UU)) : FU(UU)
    }
  },
  8694: (UU, jU, eU) => {
    var nU = eU(8701)();
    UU.exports = nU
  },
  9612: (UU, jU, eU) => {
    var nU = eU(8876),
      FU = eU(8786),
      OU = eU(9615),
      pU = eU(8374),
      KU = eU(8712);
    UU.exports = function(UU, jU, eU) {
      var TU = pU(UU) ? nU : OU;
      return eU && KU(UU, jU, eU) && (jU = void 0), TU(UU, FU(jU, 3))
    }
  },
  8739: (UU, jU, eU) => {
    var nU = eU(8743),
      FU = eU(8780),
      OU = eU(9186),
      pU = eU(8712),
      KU = OU((function(UU, jU) {
        if (null == UU) return [];
        var eU = jU.length;
        return eU > 1 && pU(UU, jU[0], jU[1]) ? jU = [] : eU > 2 && pU(jU[0], jU[1], jU[2]) && (jU = [jU[0]]), FU(UU, nU(jU, 1), [])
      }));
    UU.exports = KU
  },
  8950: UU => {
    UU.exports = function() {
      return []
    }
  },
  8976: UU => {
    UU.exports = function() {
      return !1
    }
  },
  8288: (UU, jU, eU) => {
    var nU = eU(8296),
      FU = eU(8303);
    UU.exports = function(UU, jU, eU) {
      var OU = !0,
        pU = !0;
      if ("function" != typeof UU) throw new TypeError("Expected a function");
      return FU(eU) && (OU = "leading" in eU ? !!eU.leading : OU, pU = "trailing" in eU ? !!eU.trailing : pU), nU(UU, jU, {
        leading: OU,
        maxWait: jU,
        trailing: pU
      })
    }
  },
  8732: (UU, jU, eU) => {
    var nU = eU(8321),
      FU = 1 / 0;
    UU.exports = function(UU) {
      return UU ? (UU = nU(UU)) === FU || UU === -1 / 0 ? 17976931348623157e292 * (UU < 0 ? -1 : 1) : UU === UU ? UU : 0 : 0 === UU ? UU : 0
    }
  },
  9654: (UU, jU, eU) => {
    var nU = eU(8732);
    UU.exports = function(UU) {
      var jU = nU(UU),
        eU = jU % 1;
      return jU === jU ? eU ? jU - eU : jU : 0
    }
  },
  8321: (UU, jU, eU) => {
    var nU = eU(8327),
      FU = eU(8303),
      OU = eU(8338),
      pU = /^[-+]0x[0-9a-f]+$/i,
      KU = /^0b[01]+$/i,
      TU = /^0o[0-7]+$/i,
      wU = parseInt;
    UU.exports = function(UU) {
      if ("number" == typeof UU) return UU;
      if (OU(UU)) return NaN;
      if (FU(UU)) {
        var jU = "function" == typeof UU.valueOf ? UU.valueOf() : UU;
        UU = FU(jU) ? jU + "" : jU
      }
      if ("string" != typeof UU) return 0 === UU ? UU : +UU;
      UU = nU(UU);
      var eU = KU.test(UU);
      return eU || TU.test(UU) ? wU(UU.slice(2), eU ? 2 : 8) : pU.test(UU) ? NaN : +UU
    }
  },
  8617: (UU, jU, eU) => {
    var nU = eU(8621);
    UU.exports = function(UU) {
      return null == UU ? "" : nU(UU)
    }
  },
  9266: (UU, jU, eU) => {
    var nU = eU(8786),
      FU = eU(9273);
    UU.exports = function(UU, jU) {
      return UU && UU.length ? FU(UU, nU(jU, 2)) : []
    }
  },
  9324: (UU, jU, eU) => {
    var nU = eU(9331)("toUpperCase");
    UU.exports = nU
  },
  8181: (UU, jU, eU) => {
    var nU = eU(8187);

    function FU() {}

    function OU() {}
    OU.resetWarningCache = FU, UU.exports = function() {
      function UU(UU, jU, eU, FU, OU, pU) {
        if (pU !== nU) {
          var KU = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw KU.name = "Invariant Violation", KU
        }
      }

      function jU() {
        return UU
      }
      UU.isRequired = UU;
      var eU = {
        array: UU,
        bigint: UU,
        bool: UU,
        func: UU,
        number: UU,
        object: UU,
        string: UU,
        symbol: UU,
        any: UU,
        arrayOf: jU,
        element: UU,
        elementType: UU,
        instanceOf: jU,
        node: UU,
        objectOf: jU,
        oneOf: jU,
        oneOfType: jU,
        shape: jU,
        exact: jU,
        checkPropTypes: OU,
        resetWarningCache: FU
      };
      return eU.PropTypes = eU, eU
    }
  },
  8179: (UU, jU, eU) => {
    UU.exports = eU(8181)()
  },
  8187: UU => {
    UU.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  9390: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => Gj
    });
    var nU = eU(70),
      FU = eU(8179),
      OU = eU.n(FU);
    const {
      getOwnPropertyNames: pU,
      getOwnPropertySymbols: KU
    } = Object, {
      hasOwnProperty: TU
    } = Object.prototype;

    function wU(UU, jU) {
      return function(eU, nU, FU) {
        return UU(eU, nU, FU) && jU(eU, nU, FU)
      }
    }

    function qU(UU) {
      return function(jU, eU, nU) {
        if (!jU || !eU || "object" !== typeof jU || "object" !== typeof eU) return UU(jU, eU, nU);
        const {
          cache: FU
        } = nU, OU = FU.get(jU), pU = FU.get(eU);
        if (OU && pU) return OU === eU && pU === jU;
        FU.set(jU, eU), FU.set(eU, jU);
        const KU = UU(jU, eU, nU);
        return FU.delete(jU), FU.delete(eU), KU
      }
    }

    function uU(UU) {
      return pU(UU).concat(KU(UU))
    }
    const AU = Object.hasOwn || ((UU, jU) => TU.call(UU, jU));

    function lU(UU, jU) {
      return UU === jU || !UU && !jU && UU !== UU && jU !== jU
    }
    const {
      getOwnPropertyDescriptor: JU,
      keys: WU
    } = Object;

    function aU(UU, jU) {
      return UU.byteLength === jU.byteLength && EU(new Uint8Array(UU), new Uint8Array(jU))
    }

    function zU(UU, jU, eU) {
      let nU = UU.length;
      if (jU.length !== nU) return !1;
      for (; nU-- > 0;)
        if (!eU.equals(UU[nU], jU[nU], nU, nU, UU, jU, eU)) return !1;
      return !0
    }

    function fU(UU, jU) {
      return UU.byteLength === jU.byteLength && EU(new Uint8Array(UU.buffer, UU.byteOffset, UU.byteLength), new Uint8Array(jU.buffer, jU.byteOffset, jU.byteLength))
    }

    function tU(UU, jU) {
      return lU(UU.getTime(), jU.getTime())
    }

    function HU(UU, jU) {
      return UU.name === jU.name && UU.message === jU.message && UU.cause === jU.cause && UU.stack === jU.stack
    }

    function DU(UU, jU) {
      return UU === jU
    }

    function RU(UU, jU, eU) {
      const nU = UU.size;
      if (nU !== jU.size) return !1;
      if (!nU) return !0;
      const FU = new Array(nU),
        OU = UU.entries();
      let pU, KU, TU = 0;
      for (;
        (pU = OU.next()) && !pU.done;) {
        const nU = jU.entries();
        let OU = !1,
          wU = 0;
        for (;
          (KU = nU.next()) && !KU.done;) {
          if (FU[wU]) {
            wU++;
            continue
          }
          const nU = pU.value,
            qU = KU.value;
          if (eU.equals(nU[0], qU[0], TU, wU, UU, jU, eU) && eU.equals(nU[1], qU[1], nU[0], qU[0], UU, jU, eU)) {
            OU = FU[wU] = !0;
            break
          }
          wU++
        }
        if (!OU) return !1;
        TU++
      }
      return !0
    }
    const LU = lU;

    function SU(UU, jU, eU) {
      const nU = WU(UU);
      let FU = nU.length;
      if (WU(jU).length !== FU) return !1;
      for (; FU-- > 0;)
        if (!ZU(UU, jU, eU, nU[FU])) return !1;
      return !0
    }

    function cU(UU, jU, eU) {
      const nU = uU(UU);
      let FU, OU, pU, KU = nU.length;
      if (uU(jU).length !== KU) return !1;
      for (; KU-- > 0;) {
        if (FU = nU[KU], !ZU(UU, jU, eU, FU)) return !1;
        if (OU = JU(UU, FU), pU = JU(jU, FU), (OU || pU) && (!OU || !pU || OU.configurable !== pU.configurable || OU.enumerable !== pU.enumerable || OU.writable !== pU.writable)) return !1
      }
      return !0
    }

    function NU(UU, jU) {
      return lU(UU.valueOf(), jU.valueOf())
    }

    function XU(UU, jU) {
      return UU.source === jU.source && UU.flags === jU.flags
    }

    function oU(UU, jU, eU) {
      const nU = UU.size;
      if (nU !== jU.size) return !1;
      if (!nU) return !0;
      const FU = new Array(nU),
        OU = UU.values();
      let pU, KU;
      for (;
        (pU = OU.next()) && !pU.done;) {
        const nU = jU.values();
        let OU = !1,
          TU = 0;
        for (;
          (KU = nU.next()) && !KU.done;) {
          if (!FU[TU] && eU.equals(pU.value, KU.value, pU.value, KU.value, UU, jU, eU)) {
            OU = FU[TU] = !0;
            break
          }
          TU++
        }
        if (!OU) return !1
      }
      return !0
    }

    function EU(UU, jU) {
      let eU = UU.byteLength;
      if (jU.byteLength !== eU || UU.byteOffset !== jU.byteOffset) return !1;
      for (; eU-- > 0;)
        if (UU[eU] !== jU[eU]) return !1;
      return !0
    }

    function BU(UU, jU) {
      return UU.hostname === jU.hostname && UU.pathname === jU.pathname && UU.protocol === jU.protocol && UU.port === jU.port && UU.hash === jU.hash && UU.username === jU.username && UU.password === jU.password
    }

    function ZU(UU, jU, eU, nU) {
      return !("_owner" !== nU && "__o" !== nU && "__v" !== nU || !UU.$$typeof && !jU.$$typeof) || AU(jU, nU) && eU.equals(UU[nU], jU[nU], nU, nU, UU, jU, eU)
    }
    const rU = {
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
      YU = Object.prototype.toString;

    function IU(UU) {
      let {
        areArrayBuffersEqual: jU,
        areArraysEqual: eU,
        areDataViewsEqual: nU,
        areDatesEqual: FU,
        areErrorsEqual: OU,
        areFunctionsEqual: pU,
        areMapsEqual: KU,
        areNumbersEqual: TU,
        areObjectsEqual: wU,
        arePrimitiveWrappersEqual: qU,
        areRegExpsEqual: uU,
        areSetsEqual: AU,
        areTypedArraysEqual: lU,
        areUrlsEqual: JU,
        unknownTagComparators: WU
      } = UU;
      return function(UU, aU, zU) {
        if (UU === aU) return !0;
        if (null == UU || null == aU) return !1;
        const fU = typeof UU;
        if (fU !== typeof aU) return !1;
        if ("object" !== fU) return "number" === fU ? TU(UU, aU, zU) : "function" === fU && pU(UU, aU, zU);
        const tU = UU.constructor;
        if (tU !== aU.constructor) return !1;
        if (tU === Object) return wU(UU, aU, zU);
        if (Array.isArray(UU)) return eU(UU, aU, zU);
        if (tU === Date) return FU(UU, aU, zU);
        if (tU === RegExp) return uU(UU, aU, zU);
        if (tU === Map) return KU(UU, aU, zU);
        if (tU === Set) return AU(UU, aU, zU);
        const HU = YU.call(UU);
        if ("[object Date]" === HU) return FU(UU, aU, zU);
        if ("[object RegExp]" === HU) return uU(UU, aU, zU);
        if ("[object Map]" === HU) return KU(UU, aU, zU);
        if ("[object Set]" === HU) return AU(UU, aU, zU);
        if ("[object Object]" === HU) return "function" !== typeof UU.then && "function" !== typeof aU.then && wU(UU, aU, zU);
        if ("[object URL]" === HU) return JU(UU, aU, zU);
        if ("[object Error]" === HU) return OU(UU, aU, zU);
        if ("[object Arguments]" === HU) return wU(UU, aU, zU);
        if (rU[HU]) return lU(UU, aU, zU);
        if ("[object ArrayBuffer]" === HU) return jU(UU, aU, zU);
        if ("[object DataView]" === HU) return nU(UU, aU, zU);
        if ("[object Boolean]" === HU || "[object Number]" === HU || "[object String]" === HU) return qU(UU, aU, zU);
        if (WU) {
          let jU = WU[HU];
          if (!jU) {
            const eU = null != (DU = UU) ? DU[Symbol.toStringTag] : void 0;
            eU && (jU = WU[eU])
          }
          if (jU) return jU(UU, aU, zU)
        }
        var DU;
        return !1
      }
    }
    const GU = hU();
    hU({
      strict: !0
    }), hU({
      circular: !0
    }), hU({
      circular: !0,
      strict: !0
    }), hU({
      createInternalComparator: () => lU
    }), hU({
      strict: !0,
      createInternalComparator: () => lU
    }), hU({
      circular: !0,
      createInternalComparator: () => lU
    }), hU({
      circular: !0,
      createInternalComparator: () => lU,
      strict: !0
    });

    function hU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        circular: jU = !1,
        createInternalComparator: eU,
        createState: nU,
        strict: FU = !1
      } = UU, OU = function(UU) {
        let {
          circular: jU,
          createCustomConfig: eU,
          strict: nU
        } = UU, FU = {
          areArrayBuffersEqual: aU,
          areArraysEqual: nU ? cU : zU,
          areDataViewsEqual: fU,
          areDatesEqual: tU,
          areErrorsEqual: HU,
          areFunctionsEqual: DU,
          areMapsEqual: nU ? wU(RU, cU) : RU,
          areNumbersEqual: LU,
          areObjectsEqual: nU ? cU : SU,
          arePrimitiveWrappersEqual: NU,
          areRegExpsEqual: XU,
          areSetsEqual: nU ? wU(oU, cU) : oU,
          areTypedArraysEqual: nU ? wU(EU, cU) : EU,
          areUrlsEqual: BU,
          unknownTagComparators: void 0
        };
        if (eU && (FU = Object.assign({}, FU, eU(FU))), jU) {
          const UU = qU(FU.areArraysEqual),
            jU = qU(FU.areMapsEqual),
            eU = qU(FU.areObjectsEqual),
            nU = qU(FU.areSetsEqual);
          FU = Object.assign({}, FU, {
            areArraysEqual: UU,
            areMapsEqual: jU,
            areObjectsEqual: eU,
            areSetsEqual: nU
          })
        }
        return FU
      }(UU), pU = IU(OU);
      var KU;
      return function(UU) {
        let {
          circular: jU,
          comparator: eU,
          createState: nU,
          equals: FU,
          strict: OU
        } = UU;
        if (nU) return function(UU, pU) {
          const {
            cache: KU = (jU ? new WeakMap : void 0),
            meta: TU
          } = nU();
          return eU(UU, pU, {
            cache: KU,
            equals: FU,
            meta: TU,
            strict: OU
          })
        };
        if (jU) return function(UU, jU) {
          return eU(UU, jU, {
            cache: new WeakMap,
            equals: FU,
            meta: void 0,
            strict: OU
          })
        };
        const pU = {
          cache: void 0,
          equals: FU,
          meta: void 0,
          strict: OU
        };
        return function(UU, jU) {
          return eU(UU, jU, pU)
        }
      }({
        circular: jU,
        comparator: pU,
        createState: nU,
        equals: eU ? eU(pU) : (KU = pU, function(UU, jU, eU, nU, FU, OU, pU) {
          return KU(UU, jU, pU)
        }),
        strict: FU
      })
    }

    function VU(UU) {
      var jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        eU = -1;
      requestAnimationFrame((function nU(FU) {
        eU < 0 && (eU = FU), FU - eU > jU ? (UU(FU), eU = -1) : function(UU) {
          "undefined" !== typeof requestAnimationFrame && requestAnimationFrame(UU)
        }(nU)
      }))
    }

    function yU(UU) {
      return yU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, yU(UU)
    }

    function iU(UU) {
      return function(UU) {
        if (Array.isArray(UU)) return UU
      }(UU) || function(UU) {
        if ("undefined" !== typeof Symbol && null != UU[Symbol.iterator] || null != UU["@@iterator"]) return Array.from(UU)
      }(UU) || function(UU, jU) {
        if (!UU) return;
        if ("string" === typeof UU) return gU(UU, jU);
        var eU = Object.prototype.toString.call(UU).slice(8, -1);
        "Object" === eU && UU.constructor && (eU = UU.constructor.name);
        if ("Map" === eU || "Set" === eU) return Array.from(UU);
        if ("Arguments" === eU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eU)) return gU(UU, jU)
      }(UU) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function gU(UU, jU) {
      (null == jU || jU > UU.length) && (jU = UU.length);
      for (var eU = 0, nU = new Array(jU); eU < jU; eU++) nU[eU] = UU[eU];
      return nU
    }

    function QU() {
      var UU = function() {
          return null
        },
        jU = !1,
        eU = function eU(nU) {
          if (!jU) {
            if (Array.isArray(nU)) {
              if (!nU.length) return;
              var FU = iU(nU),
                OU = FU[0],
                pU = FU.slice(1);
              return "number" === typeof OU ? void VU(eU.bind(null, pU), OU) : (eU(OU), void VU(eU.bind(null, pU)))
            }
            "object" === yU(nU) && UU(nU), "function" === typeof nU && nU()
          }
        };
      return {
        stop: function() {
          jU = !0
        },
        start: function(UU) {
          jU = !1, eU(UU)
        },
        subscribe: function(jU) {
          return UU = jU,
            function() {
              UU = function() {
                return null
              }
            }
        }
      }
    }

    function CU(UU) {
      return CU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, CU(UU)
    }

    function mU(UU, jU) {
      var eU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var nU = Object.getOwnPropertySymbols(UU);
        jU && (nU = nU.filter((function(jU) {
          return Object.getOwnPropertyDescriptor(UU, jU).enumerable
        }))), eU.push.apply(eU, nU)
      }
      return eU
    }

    function kU(UU) {
      for (var jU = 1; jU < arguments.length; jU++) {
        var eU = null != arguments[jU] ? arguments[jU] : {};
        jU % 2 ? mU(Object(eU), !0).forEach((function(jU) {
          sU(UU, jU, eU[jU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(eU)) : mU(Object(eU)).forEach((function(jU) {
          Object.defineProperty(UU, jU, Object.getOwnPropertyDescriptor(eU, jU))
        }))
      }
      return UU
    }

    function sU(UU, jU, eU) {
      return (jU = function(UU) {
        var jU = function(UU, jU) {
          if ("object" !== CU(UU) || null === UU) return UU;
          var eU = UU[Symbol.toPrimitive];
          if (void 0 !== eU) {
            var nU = eU.call(UU, jU || "default");
            if ("object" !== CU(nU)) return nU;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === jU ? String : Number)(UU)
        }(UU, "string");
        return "symbol" === CU(jU) ? jU : String(jU)
      }(jU)) in UU ? Object.defineProperty(UU, jU, {
        value: eU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[jU] = eU, UU
    }
    var bU = function(UU) {
        return UU
      },
      MU = function(UU, jU) {
        return Object.keys(jU).reduce((function(eU, nU) {
          return kU(kU({}, eU), {}, sU({}, nU, UU(nU, jU[nU])))
        }), {})
      },
      xU = function(UU, jU, eU) {
        return UU.map((function(UU) {
          return "".concat((nU = UU, nU.replace(/([A-Z])/g, (function(UU) {
            return "-".concat(UU.toLowerCase())
          }))), " ").concat(jU, "ms ").concat(eU);
          var nU
        })).join(",")
      };

    function vU(UU, jU) {
      return function(UU) {
        if (Array.isArray(UU)) return UU
      }(UU) || function(UU, jU) {
        var eU = null == UU ? null : "undefined" != typeof Symbol && UU[Symbol.iterator] || UU["@@iterator"];
        if (null != eU) {
          var nU, FU, OU, pU, KU = [],
            TU = !0,
            wU = !1;
          try {
            if (OU = (eU = eU.call(UU)).next, 0 === jU) {
              if (Object(eU) !== eU) return;
              TU = !1
            } else
              for (; !(TU = (nU = OU.call(eU)).done) && (KU.push(nU.value), KU.length !== jU); TU = !0);
          } catch (UU) {
            wU = !0, FU = UU
          } finally {
            try {
              if (!TU && null != eU.return && (pU = eU.return(), Object(pU) !== pU)) return
            } finally {
              if (wU) throw FU
            }
          }
          return KU
        }
      }(UU, jU) || dU(UU, jU) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function PU(UU) {
      return function(UU) {
        if (Array.isArray(UU)) return Uj(UU)
      }(UU) || function(UU) {
        if ("undefined" !== typeof Symbol && null != UU[Symbol.iterator] || null != UU["@@iterator"]) return Array.from(UU)
      }(UU) || dU(UU) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function dU(UU, jU) {
      if (UU) {
        if ("string" === typeof UU) return Uj(UU, jU);
        var eU = Object.prototype.toString.call(UU).slice(8, -1);
        return "Object" === eU && UU.constructor && (eU = UU.constructor.name), "Map" === eU || "Set" === eU ? Array.from(UU) : "Arguments" === eU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eU) ? Uj(UU, jU) : void 0
      }
    }

    function Uj(UU, jU) {
      (null == jU || jU > UU.length) && (jU = UU.length);
      for (var eU = 0, nU = new Array(jU); eU < jU; eU++) nU[eU] = UU[eU];
      return nU
    }
    var jj = 1e-4,
      ej = function(UU, jU) {
        return [0, 3 * UU, 3 * jU - 6 * UU, 3 * UU - 3 * jU + 1]
      },
      nj = function(UU, jU) {
        return UU.map((function(UU, eU) {
          return UU * Math.pow(jU, eU)
        })).reduce((function(UU, jU) {
          return UU + jU
        }))
      },
      Fj = function(UU, jU) {
        return function(eU) {
          var nU = ej(UU, jU);
          return nj(nU, eU)
        }
      },
      Oj = function() {
        for (var UU = arguments.length, jU = new Array(UU), eU = 0; eU < UU; eU++) jU[eU] = arguments[eU];
        var nU = jU[0],
          FU = jU[1],
          OU = jU[2],
          pU = jU[3];
        if (1 === jU.length) switch (jU[0]) {
          case "linear":
            nU = 0, FU = 0, OU = 1, pU = 1;
            break;
          case "ease":
            nU = .25, FU = .1, OU = .25, pU = 1;
            break;
          case "ease-in":
            nU = .42, FU = 0, OU = 1, pU = 1;
            break;
          case "ease-out":
            nU = .42, FU = 0, OU = .58, pU = 1;
            break;
          case "ease-in-out":
            nU = 0, FU = 0, OU = .58, pU = 1;
            break;
          default:
            var KU = jU[0].split("(");
            if ("cubic-bezier" === KU[0] && 4 === KU[1].split(")")[0].split(",").length) {
              var TU = vU(KU[1].split(")")[0].split(",").map((function(UU) {
                return parseFloat(UU)
              })), 4);
              nU = TU[0], FU = TU[1], OU = TU[2], pU = TU[3]
            }
        } [nU, OU, FU, pU].every((function(UU) {
          return "number" === typeof UU && UU >= 0 && UU <= 1
        }));
        var wU, qU, uU = Fj(nU, OU),
          AU = Fj(FU, pU),
          lU = (wU = nU, qU = OU, function(UU) {
            var jU = ej(wU, qU),
              eU = [].concat(PU(jU.map((function(UU, jU) {
                return UU * jU
              })).slice(1)), [0]);
            return nj(eU, UU)
          }),
          JU = function(UU) {
            for (var jU, eU = UU > 1 ? 1 : UU, nU = eU, FU = 0; FU < 8; ++FU) {
              var OU = uU(nU) - eU,
                pU = lU(nU);
              if (Math.abs(OU - eU) < jj || pU < jj) return AU(nU);
              nU = (jU = nU - OU / pU) > 1 ? 1 : jU < 0 ? 0 : jU
            }
            return AU(nU)
          };
        return JU.isStepper = !1, JU
      },
      pj = function() {
        for (var UU = arguments.length, jU = new Array(UU), eU = 0; eU < UU; eU++) jU[eU] = arguments[eU];
        var nU = jU[0];
        if ("string" === typeof nU) switch (nU) {
          case "ease":
          case "ease-in-out":
          case "ease-out":
          case "ease-in":
          case "linear":
            return Oj(nU);
          case "spring":
            return function() {
              var UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                jU = UU.stiff,
                eU = void 0 === jU ? 100 : jU,
                nU = UU.damping,
                FU = void 0 === nU ? 8 : nU,
                OU = UU.dt,
                pU = void 0 === OU ? 17 : OU,
                KU = function(UU, jU, nU) {
                  var OU = nU + (-(UU - jU) * eU - nU * FU) * pU / 1e3,
                    KU = nU * pU / 1e3 + UU;
                  return Math.abs(KU - jU) < jj && Math.abs(OU) < jj ? [jU, 0] : [KU, OU]
                };
              return KU.isStepper = !0, KU.dt = pU, KU
            }();
          default:
            if ("cubic-bezier" === nU.split("(")[0]) return Oj(nU)
        }
        return "function" === typeof nU ? nU : null
      };

    function Kj(UU) {
      return Kj = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, Kj(UU)
    }

    function Tj(UU) {
      return function(UU) {
        if (Array.isArray(UU)) return Jj(UU)
      }(UU) || function(UU) {
        if ("undefined" !== typeof Symbol && null != UU[Symbol.iterator] || null != UU["@@iterator"]) return Array.from(UU)
      }(UU) || lj(UU) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function wj(UU, jU) {
      var eU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var nU = Object.getOwnPropertySymbols(UU);
        jU && (nU = nU.filter((function(jU) {
          return Object.getOwnPropertyDescriptor(UU, jU).enumerable
        }))), eU.push.apply(eU, nU)
      }
      return eU
    }

    function qj(UU) {
      for (var jU = 1; jU < arguments.length; jU++) {
        var eU = null != arguments[jU] ? arguments[jU] : {};
        jU % 2 ? wj(Object(eU), !0).forEach((function(jU) {
          uj(UU, jU, eU[jU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(eU)) : wj(Object(eU)).forEach((function(jU) {
          Object.defineProperty(UU, jU, Object.getOwnPropertyDescriptor(eU, jU))
        }))
      }
      return UU
    }

    function uj(UU, jU, eU) {
      return (jU = function(UU) {
        var jU = function(UU, jU) {
          if ("object" !== Kj(UU) || null === UU) return UU;
          var eU = UU[Symbol.toPrimitive];
          if (void 0 !== eU) {
            var nU = eU.call(UU, jU || "default");
            if ("object" !== Kj(nU)) return nU;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === jU ? String : Number)(UU)
        }(UU, "string");
        return "symbol" === Kj(jU) ? jU : String(jU)
      }(jU)) in UU ? Object.defineProperty(UU, jU, {
        value: eU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[jU] = eU, UU
    }

    function Aj(UU, jU) {
      return function(UU) {
        if (Array.isArray(UU)) return UU
      }(UU) || function(UU, jU) {
        var eU = null == UU ? null : "undefined" != typeof Symbol && UU[Symbol.iterator] || UU["@@iterator"];
        if (null != eU) {
          var nU, FU, OU, pU, KU = [],
            TU = !0,
            wU = !1;
          try {
            if (OU = (eU = eU.call(UU)).next, 0 === jU) {
              if (Object(eU) !== eU) return;
              TU = !1
            } else
              for (; !(TU = (nU = OU.call(eU)).done) && (KU.push(nU.value), KU.length !== jU); TU = !0);
          } catch (UU) {
            wU = !0, FU = UU
          } finally {
            try {
              if (!TU && null != eU.return && (pU = eU.return(), Object(pU) !== pU)) return
            } finally {
              if (wU) throw FU
            }
          }
          return KU
        }
      }(UU, jU) || lj(UU, jU) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function lj(UU, jU) {
      if (UU) {
        if ("string" === typeof UU) return Jj(UU, jU);
        var eU = Object.prototype.toString.call(UU).slice(8, -1);
        return "Object" === eU && UU.constructor && (eU = UU.constructor.name), "Map" === eU || "Set" === eU ? Array.from(UU) : "Arguments" === eU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eU) ? Jj(UU, jU) : void 0
      }
    }

    function Jj(UU, jU) {
      (null == jU || jU > UU.length) && (jU = UU.length);
      for (var eU = 0, nU = new Array(jU); eU < jU; eU++) nU[eU] = UU[eU];
      return nU
    }
    var Wj = function(UU, jU, eU) {
        return UU + (jU - UU) * eU
      },
      aj = function(UU) {
        return UU.from !== UU.to
      },
      zj = function UU(jU, eU, nU) {
        var FU = MU((function(UU, eU) {
          if (aj(eU)) {
            var nU = Aj(jU(eU.from, eU.to, eU.xW), 2),
              FU = nU[0],
              OU = nU[1];
            return qj(qj({}, eU), {}, {
              from: FU,
              xW: OU
            })
          }
          return eU
        }), eU);
        return nU < 1 ? MU((function(UU, jU) {
          return aj(jU) ? qj(qj({}, jU), {}, {
            xW: Wj(jU.xW, FU[UU].xW, nU),
            from: Wj(jU.from, FU[UU].from, nU)
          }) : jU
        }), eU) : UU(jU, FU, nU - 1)
      };
    const fj = function(UU, jU, eU, nU, FU) {
      var OU, pU, KU, TU, wU = (OU = UU, pU = jU, [Object.keys(OU), Object.keys(pU)].reduce((function(UU, jU) {
          return UU.filter((function(UU) {
            return jU.includes(UU)
          }))
        }))),
        qU = wU.reduce((function(eU, nU) {
          return qj(qj({}, eU), {}, uj({}, nU, [UU[nU], jU[nU]]))
        }), {}),
        uU = wU.reduce((function(eU, nU) {
          return qj(qj({}, eU), {}, uj({}, nU, {
            from: UU[nU],
            xW: 0,
            to: jU[nU]
          }))
        }), {}),
        AU = -1,
        lU = function() {
          return null
        };
      return lU = eU.isStepper ? function(nU) {
          KU || (KU = nU);
          var OU = (nU - KU) / eU.dt;
          uU = zj(eU, uU, OU), FU(qj(qj(qj({}, UU), jU), MU((function(UU, jU) {
            return jU.from
          }), uU))), KU = nU, Object.values(uU).filter(aj).length && (AU = requestAnimationFrame(lU))
        } : function(OU) {
          TU || (TU = OU);
          var pU = (OU - TU) / nU,
            KU = MU((function(UU, jU) {
              return Wj.apply(void 0, Tj(jU).concat([eU(pU)]))
            }), qU);
          if (FU(qj(qj(qj({}, UU), jU), KU)), pU < 1) AU = requestAnimationFrame(lU);
          else {
            var wU = MU((function(UU, jU) {
              return Wj.apply(void 0, Tj(jU).concat([eU(1)]))
            }), qU);
            FU(qj(qj(qj({}, UU), jU), wU))
          }
        },
        function() {
          return requestAnimationFrame(lU),
            function() {
              cancelAnimationFrame(AU)
            }
        }
    };

    function tj(UU) {
      return tj = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, tj(UU)
    }
    var Hj = ["children", "Bu", "duration", "attributeName", "easing", "isActive", "steps", "from", "to", "canBegin", "onAnimationEnd", "shouldReAnimate", "onAnimationReStart"];

    function Dj(UU, jU) {
      if (null == UU) return {};
      var eU, nU, FU = function(UU, jU) {
        if (null == UU) return {};
        var eU, nU, FU = {},
          OU = Object.keys(UU);
        for (nU = 0; nU < OU.length; nU++) eU = OU[nU], jU.indexOf(eU) >= 0 || (FU[eU] = UU[eU]);
        return FU
      }(UU, jU);
      if (Object.getOwnPropertySymbols) {
        var OU = Object.getOwnPropertySymbols(UU);
        for (nU = 0; nU < OU.length; nU++) eU = OU[nU], jU.indexOf(eU) >= 0 || Object.prototype.propertyIsEnumerable.call(UU, eU) && (FU[eU] = UU[eU])
      }
      return FU
    }

    function Rj(UU) {
      return function(UU) {
        if (Array.isArray(UU)) return Lj(UU)
      }(UU) || function(UU) {
        if ("undefined" !== typeof Symbol && null != UU[Symbol.iterator] || null != UU["@@iterator"]) return Array.from(UU)
      }(UU) || function(UU, jU) {
        if (!UU) return;
        if ("string" === typeof UU) return Lj(UU, jU);
        var eU = Object.prototype.toString.call(UU).slice(8, -1);
        "Object" === eU && UU.constructor && (eU = UU.constructor.name);
        if ("Map" === eU || "Set" === eU) return Array.from(UU);
        if ("Arguments" === eU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eU)) return Lj(UU, jU)
      }(UU) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Lj(UU, jU) {
      (null == jU || jU > UU.length) && (jU = UU.length);
      for (var eU = 0, nU = new Array(jU); eU < jU; eU++) nU[eU] = UU[eU];
      return nU
    }

    function Sj(UU, jU) {
      var eU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var nU = Object.getOwnPropertySymbols(UU);
        jU && (nU = nU.filter((function(jU) {
          return Object.getOwnPropertyDescriptor(UU, jU).enumerable
        }))), eU.push.apply(eU, nU)
      }
      return eU
    }

    function cj(UU) {
      for (var jU = 1; jU < arguments.length; jU++) {
        var eU = null != arguments[jU] ? arguments[jU] : {};
        jU % 2 ? Sj(Object(eU), !0).forEach((function(jU) {
          Nj(UU, jU, eU[jU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(eU)) : Sj(Object(eU)).forEach((function(jU) {
          Object.defineProperty(UU, jU, Object.getOwnPropertyDescriptor(eU, jU))
        }))
      }
      return UU
    }

    function Nj(UU, jU, eU) {
      return (jU = oj(jU)) in UU ? Object.defineProperty(UU, jU, {
        value: eU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[jU] = eU, UU
    }

    function Xj(UU, jU) {
      for (var eU = 0; eU < jU.length; eU++) {
        var nU = jU[eU];
        nU.enumerable = nU.enumerable || !1, nU.configurable = !0, "value" in nU && (nU.writable = !0), Object.defineProperty(UU, oj(nU.key), nU)
      }
    }

    function oj(UU) {
      var jU = function(UU, jU) {
        if ("object" !== tj(UU) || null === UU) return UU;
        var eU = UU[Symbol.toPrimitive];
        if (void 0 !== eU) {
          var nU = eU.call(UU, jU || "default");
          if ("object" !== tj(nU)) return nU;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === jU ? String : Number)(UU)
      }(UU, "string");
      return "symbol" === tj(jU) ? jU : String(jU)
    }

    function Ej(UU, jU) {
      return Ej = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(UU, jU) {
        return UU.__proto__ = jU, UU
      }, Ej(UU, jU)
    }

    function Bj(UU) {
      var jU = function() {
        if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" === typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
        } catch (UU) {
          return !1
        }
      }();
      return function() {
        var eU, nU = Yj(UU);
        if (jU) {
          var FU = Yj(this).constructor;
          eU = Reflect.construct(nU, arguments, FU)
        } else eU = nU.apply(this, arguments);
        return Zj(this, eU)
      }
    }

    function Zj(UU, jU) {
      if (jU && ("object" === tj(jU) || "function" === typeof jU)) return jU;
      if (void 0 !== jU) throw new TypeError("Derived constructors may only return object or undefined");
      return rj(UU)
    }

    function rj(UU) {
      if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return UU
    }

    function Yj(UU) {
      return Yj = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(UU) {
        return UU.__proto__ || Object.getPrototypeOf(UU)
      }, Yj(UU)
    }
    var Ij = function(UU) {
      ! function(UU, jU) {
        if ("function" !== typeof jU && null !== jU) throw new TypeError("Super expression must either be null or a function");
        UU.prototype = Object.create(jU && jU.prototype, {
          constructor: {
            value: UU,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(UU, "prototype", {
          writable: !1
        }), jU && Ej(UU, jU)
      }(pU, UU);
      var jU, eU, FU, OU = Bj(pU);

      function pU(UU, jU) {
        var eU;
        ! function(UU, jU) {
          if (!(UU instanceof jU)) throw new TypeError("Cannot call a class as a function")
        }(this, pU);
        var nU = (eU = OU.call(this, UU, jU)).props,
          FU = nU.isActive,
          KU = nU.attributeName,
          TU = nU.from,
          wU = nU.to,
          qU = nU.steps,
          uU = nU.children,
          AU = nU.duration;
        if (eU.handleStyleChange = eU.handleStyleChange.bind(rj(eU)), eU.changeStyle = eU.changeStyle.bind(rj(eU)), !FU || AU <= 0) return eU.state = {
          style: {}
        }, "function" === typeof uU && (eU.state = {
          style: wU
        }), Zj(eU);
        if (qU && qU.length) eU.state = {
          style: qU[0].style
        };
        else if (TU) {
          if ("function" === typeof uU) return eU.state = {
            style: TU
          }, Zj(eU);
          eU.state = {
            style: KU ? Nj({}, KU, TU) : TU
          }
        } else eU.state = {
          style: {}
        };
        return eU
      }
      return jU = pU, (eU = [{
        key: "componentDidMount",
        value: function() {
          var UU = this.props,
            jU = UU.isActive,
            eU = UU.canBegin;
          this.mounted = !0, jU && eU && this.runAnimation(this.props)
        }
      }, {
        key: "componentDidUpdate",
        value: function(UU) {
          var jU = this.props,
            eU = jU.isActive,
            nU = jU.canBegin,
            FU = jU.attributeName,
            OU = jU.shouldReAnimate,
            pU = jU.to,
            KU = jU.from,
            TU = this.state.style;
          if (nU)
            if (eU) {
              if (!(GU(UU.to, pU) && UU.canBegin && UU.isActive)) {
                var wU = !UU.canBegin || !UU.isActive;
                this.manager && this.manager.stop(), this.stopJSAnimation && this.stopJSAnimation();
                var qU = wU || OU ? KU : UU.to;
                if (this.state && TU) {
                  var uU = {
                    style: FU ? Nj({}, FU, qU) : qU
                  };
                  (FU && TU[FU] !== qU || !FU && TU !== qU) && this.setState(uU)
                }
                this.runAnimation(cj(cj({}, this.props), {}, {
                  from: qU,
                  Bu: 0
                }))
              }
            } else {
              var AU = {
                style: FU ? Nj({}, FU, pU) : pU
              };
              this.state && TU && (FU && TU[FU] !== pU || !FU && TU !== pU) && this.setState(AU)
            }
        }
      }, {
        key: "componentWillUnmount",
        value: function() {
          this.mounted = !1;
          var UU = this.props.onAnimationEnd;
          this.unSubscribe && this.unSubscribe(), this.manager && (this.manager.stop(), this.manager = null), this.stopJSAnimation && this.stopJSAnimation(), UU && UU()
        }
      }, {
        key: "handleStyleChange",
        value: function(UU) {
          this.changeStyle(UU)
        }
      }, {
        key: "changeStyle",
        value: function(UU) {
          this.mounted && this.setState({
            style: UU
          })
        }
      }, {
        key: "runJSAnimation",
        value: function(UU) {
          var jU = this,
            eU = UU.from,
            nU = UU.to,
            FU = UU.duration,
            OU = UU.easing,
            pU = UU.Bu,
            KU = UU.onAnimationEnd,
            TU = UU.onAnimationStart,
            wU = fj(eU, nU, pj(OU), FU, this.changeStyle);
          this.manager.start([TU, pU, function() {
            jU.stopJSAnimation = wU()
          }, FU, KU])
        }
      }, {
        key: "runStepAnimation",
        value: function(UU) {
          var jU = this,
            eU = UU.steps,
            nU = UU.Bu,
            FU = UU.onAnimationStart,
            OU = eU[0],
            pU = OU.style,
            KU = OU.duration,
            TU = void 0 === KU ? 0 : KU;
          return this.manager.start([FU].concat(Rj(eU.reduce((function(UU, nU, FU) {
            if (0 === FU) return UU;
            var OU = nU.duration,
              pU = nU.easing,
              KU = void 0 === pU ? "ease" : pU,
              TU = nU.style,
              wU = nU.properties,
              qU = nU.onAnimationEnd,
              uU = FU > 0 ? eU[FU - 1] : nU,
              AU = wU || Object.keys(TU);
            if ("function" === typeof KU || "spring" === KU) return [].concat(Rj(UU), [jU.runJSAnimation.bind(jU, {
              from: uU.style,
              to: TU,
              duration: OU,
              easing: KU
            }), OU]);
            var lU = xU(AU, OU, KU),
              JU = cj(cj(cj({}, uU.style), TU), {}, {
                transition: lU
              });
            return [].concat(Rj(UU), [JU, OU, qU]).filter(bU)
          }), [pU, Math.max(TU, nU)])), [UU.onAnimationEnd]))
        }
      }, {
        key: "runAnimation",
        value: function(UU) {
          this.manager || (this.manager = QU());
          var jU = UU.Bu,
            eU = UU.duration,
            nU = UU.attributeName,
            FU = UU.to,
            OU = UU.easing,
            pU = UU.onAnimationStart,
            KU = UU.onAnimationEnd,
            TU = UU.steps,
            wU = UU.children,
            qU = this.manager;
          if (this.unSubscribe = qU.subscribe(this.handleStyleChange), "function" !== typeof OU && "function" !== typeof wU && "spring" !== OU)
            if (TU.length > 1) this.runStepAnimation(UU);
            else {
              var uU = nU ? Nj({}, nU, FU) : FU,
                AU = xU(Object.keys(uU), eU, OU);
              qU.start([pU, jU, cj(cj({}, uU), {}, {
                transition: AU
              }), eU, KU])
            }
          else this.runJSAnimation(UU)
        }
      }, {
        key: "render",
        value: function() {
          var UU = this.props,
            jU = UU.children,
            eU = (UU.Bu, UU.duration),
            FU = (UU.attributeName, UU.easing, UU.isActive),
            OU = (UU.steps, UU.from, UU.to, UU.canBegin, UU.onAnimationEnd, UU.shouldReAnimate, UU.onAnimationReStart, Dj(UU, Hj)),
            pU = nU.Children.count(jU),
            KU = this.state.style;
          if ("function" === typeof jU) return jU(KU);
          if (!FU || 0 === pU || eU <= 0) return jU;
          var TU = function(UU) {
            var jU = UU.props,
              eU = jU.style,
              FU = void 0 === eU ? {} : eU,
              pU = jU.className;
            return (0, nU.cloneElement)(UU, cj(cj({}, OU), {}, {
              style: cj(cj({}, FU), KU),
              className: pU
            }))
          };
          return 1 === pU ? TU(nU.Children.only(jU)) : nU.createElement("div", null, nU.Children.map(jU, (function(UU) {
            return TU(UU)
          })))
        }
      }]) && Xj(jU.prototype, eU), FU && Xj(jU, FU), Object.defineProperty(jU, "prototype", {
        writable: !1
      }), pU
    }(nU.PureComponent);
    Ij.displayName = "Animate", Ij.defaultProps = {
      Bu: 0,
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
    }, Ij.propTypes = {
      from: OU().oneOfType([OU().object, OU().string]),
      to: OU().oneOfType([OU().object, OU().string]),
      attributeName: OU().string,
      duration: OU().number,
      Bu: OU().number,
      easing: OU().oneOfType([OU().string, OU().func]),
      steps: OU().arrayOf(OU().shape({
        duration: OU().number.isRequired,
        style: OU().object.isRequired,
        easing: OU().oneOfType([OU().oneOf(["ease", "ease-in", "ease-out", "ease-in-out", "linear"]), OU().func]),
        properties: OU().arrayOf("string"),
        onAnimationEnd: OU().func
      })),
      children: OU().oneOfType([OU().node, OU().func]),
      isActive: OU().bool,
      canBegin: OU().bool,
      onAnimationEnd: OU().func,
      shouldReAnimate: OU().bool,
      onAnimationStart: OU().func,
      onAnimationReStart: OU().func
    };
    const Gj = Ij
  },
  9669: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => iU
    });
    var nU, FU = eU(70),
      OU = eU(8283),
      pU = eU(9390),
      KU = eU(8476),
      TU = eU.n(KU),
      wU = eU(9441),
      qU = eU.n(wU),
      uU = eU(8643),
      AU = eU.n(uU),
      lU = eU(8378),
      JU = eU.n(lU),
      WU = eU(9490),
      aU = eU.n(WU),
      zU = eU(9662),
      fU = eU(9379),
      tU = eU(9242),
      HU = eU(9564),
      DU = eU(9255),
      RU = eU(8368),
      LU = eU(9417),
      SU = eU(8654),
      cU = ["layout", "type", "stroke", "connectNulls", "isRange", "ref"],
      NU = ["key"];

    function XU(UU) {
      return XU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, XU(UU)
    }

    function oU(UU, jU) {
      if (null == UU) return {};
      var eU, nU, FU = function(UU, jU) {
        if (null == UU) return {};
        var eU = {};
        for (var nU in UU)
          if (Object.prototype.hasOwnProperty.call(UU, nU)) {
            if (jU.indexOf(nU) >= 0) continue;
            eU[nU] = UU[nU]
          } return eU
      }(UU, jU);
      if (Object.getOwnPropertySymbols) {
        var OU = Object.getOwnPropertySymbols(UU);
        for (nU = 0; nU < OU.length; nU++) eU = OU[nU], jU.indexOf(eU) >= 0 || Object.prototype.propertyIsEnumerable.call(UU, eU) && (FU[eU] = UU[eU])
      }
      return FU
    }

    function EU() {
      return EU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var jU = 1; jU < arguments.length; jU++) {
          var eU = arguments[jU];
          for (var nU in eU) Object.prototype.hasOwnProperty.call(eU, nU) && (UU[nU] = eU[nU])
        }
        return UU
      }, EU.apply(this, arguments)
    }

    function BU(UU, jU) {
      var eU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var nU = Object.getOwnPropertySymbols(UU);
        jU && (nU = nU.filter((function(jU) {
          return Object.getOwnPropertyDescriptor(UU, jU).enumerable
        }))), eU.push.apply(eU, nU)
      }
      return eU
    }

    function ZU(UU) {
      for (var jU = 1; jU < arguments.length; jU++) {
        var eU = null != arguments[jU] ? arguments[jU] : {};
        jU % 2 ? BU(Object(eU), !0).forEach((function(jU) {
          VU(UU, jU, eU[jU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(eU)) : BU(Object(eU)).forEach((function(jU) {
          Object.defineProperty(UU, jU, Object.getOwnPropertyDescriptor(eU, jU))
        }))
      }
      return UU
    }

    function rU(UU, jU) {
      for (var eU = 0; eU < jU.length; eU++) {
        var nU = jU[eU];
        nU.enumerable = nU.enumerable || !1, nU.configurable = !0, "value" in nU && (nU.writable = !0), Object.defineProperty(UU, yU(nU.key), nU)
      }
    }

    function YU(UU, jU, eU) {
      return jU = GU(jU),
        function(UU, jU) {
          if (jU && ("object" === XU(jU) || "function" === typeof jU)) return jU;
          if (void 0 !== jU) throw new TypeError("Derived constructors may only return object or undefined");
          return function(UU) {
            if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return UU
          }(UU)
        }(UU, IU() ? Reflect.construct(jU, eU || [], GU(UU).constructor) : jU.apply(UU, eU))
    }

    function IU() {
      try {
        var UU = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (UU) {}
      return (IU = function() {
        return !!UU
      })()
    }

    function GU(UU) {
      return GU = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(UU) {
        return UU.__proto__ || Object.getPrototypeOf(UU)
      }, GU(UU)
    }

    function hU(UU, jU) {
      return hU = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(UU, jU) {
        return UU.__proto__ = jU, UU
      }, hU(UU, jU)
    }

    function VU(UU, jU, eU) {
      return (jU = yU(jU)) in UU ? Object.defineProperty(UU, jU, {
        value: eU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[jU] = eU, UU
    }

    function yU(UU) {
      var jU = function(UU, jU) {
        if ("object" != XU(UU) || !UU) return UU;
        var eU = UU[Symbol.toPrimitive];
        if (void 0 !== eU) {
          var nU = eU.call(UU, jU || "default");
          if ("object" != XU(nU)) return nU;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === jU ? String : Number)(UU)
      }(UU, "string");
      return "symbol" == XU(jU) ? jU : jU + ""
    }
    var iU = function(UU) {
      function jU() {
        var UU;
        ! function(UU, jU) {
          if (!(UU instanceof jU)) throw new TypeError("Cannot call a class as a function")
        }(this, jU);
        for (var eU = arguments.length, nU = new Array(eU), FU = 0; FU < eU; FU++) nU[FU] = arguments[FU];
        return VU(UU = YU(this, jU, [].concat(nU)), "state", {
          isAnimationFinished: !0
        }), VU(UU, "id", (0, RU.H)("recharts-area-")), VU(UU, "handleAnimationEnd", (function() {
          var jU = UU.props.onAnimationEnd;
          UU.setState({
            isAnimationFinished: !0
          }), TU()(jU) && jU()
        })), VU(UU, "handleAnimationStart", (function() {
          var jU = UU.props.onAnimationStart;
          UU.setState({
            isAnimationFinished: !1
          }), TU()(jU) && jU()
        })), UU
      }
      return function(UU, jU) {
        if ("function" !== typeof jU && null !== jU) throw new TypeError("Super expression must either be null or a function");
        UU.prototype = Object.create(jU && jU.prototype, {
          constructor: {
            value: UU,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(UU, "prototype", {
          writable: !1
        }), jU && hU(UU, jU)
      }(jU, UU), eU = jU, nU = [{
        key: "renderDots",
        value: function(UU, eU, nU) {
          var OU = this.props.isAnimationActive,
            pU = this.state.isAnimationFinished;
          if (OU && !pU) return null;
          var KU = this.props,
            TU = KU.dot,
            wU = KU.points,
            qU = KU.dataKey,
            uU = (0, SU.b)(this.props, !1),
            AU = (0, SU.b)(TU, !0),
            lU = wU.map((function(UU, eU) {
              var nU = ZU(ZU(ZU({
                key: "dot-".concat(eU),
                r: 3
              }, uU), AU), {}, {
                index: eU,
                cx: UU.x,
                cy: UU.y,
                dataKey: qU,
                value: UU.value,
                payload: UU.payload,
                points: wU
              });
              return jU.renderDotItem(TU, nU)
            })),
            JU = {
              clipPath: UU ? "url(#clipPath-".concat(eU ? "" : "dots-").concat(nU, ")") : null
            };
          return FU.createElement(tU.c, EU({
            className: "recharts-area-dots"
          }, JU), lU)
        }
      }, {
        key: "renderHorizontalRect",
        value: function(UU) {
          var jU = this.props,
            eU = jU.baseLine,
            nU = jU.points,
            OU = jU.strokeWidth,
            pU = nU[0].x,
            KU = nU[nU.length - 1].x,
            TU = UU * Math.abs(pU - KU),
            wU = qU()(nU.map((function(UU) {
              return UU.y || 0
            })));
          return (0, RU.B)(eU) && "number" === typeof eU ? wU = Math.max(eU, wU) : eU && Array.isArray(eU) && eU.length && (wU = Math.max(qU()(eU.map((function(UU) {
            return UU.y || 0
          }))), wU)), (0, RU.B)(wU) ? FU.createElement("rect", {
            x: pU < KU ? pU : pU - TU,
            y: 0,
            width: TU,
            height: Math.floor(wU + (OU ? parseInt("".concat(OU), 10) : 1))
          }) : null
        }
      }, {
        key: "renderVerticalRect",
        value: function(UU) {
          var jU = this.props,
            eU = jU.baseLine,
            nU = jU.points,
            OU = jU.strokeWidth,
            pU = nU[0].y,
            KU = nU[nU.length - 1].y,
            TU = UU * Math.abs(pU - KU),
            wU = qU()(nU.map((function(UU) {
              return UU.x || 0
            })));
          return (0, RU.B)(eU) && "number" === typeof eU ? wU = Math.max(eU, wU) : eU && Array.isArray(eU) && eU.length && (wU = Math.max(qU()(eU.map((function(UU) {
            return UU.x || 0
          }))), wU)), (0, RU.B)(wU) ? FU.createElement("rect", {
            x: 0,
            y: pU < KU ? pU : pU - TU,
            width: wU + (OU ? parseInt("".concat(OU), 10) : 1),
            height: Math.floor(TU)
          }) : null
        }
      }, {
        key: "renderClipRect",
        value: function(UU) {
          return "vertical" === this.props.layout ? this.renderVerticalRect(UU) : this.renderHorizontalRect(UU)
        }
      }, {
        key: "renderAreaStatically",
        value: function(UU, jU, eU, nU) {
          var OU = this.props,
            pU = OU.layout,
            KU = OU.type,
            TU = OU.stroke,
            wU = OU.connectNulls,
            qU = OU.isRange,
            uU = (OU.ref, oU(OU, cU));
          return FU.createElement(tU.c, {
            clipPath: eU ? "url(#clipPath-".concat(nU, ")") : null
          }, FU.createElement(zU.c, EU({}, (0, SU.b)(uU, !0), {
            points: UU,
            connectNulls: wU,
            type: KU,
            baseLine: jU,
            layout: pU,
            stroke: "none",
            className: "recharts-area-area"
          })), "none" !== TU && FU.createElement(zU.c, EU({}, (0, SU.b)(this.props, !1), {
            className: "recharts-area-curve",
            layout: pU,
            type: KU,
            connectNulls: wU,
            fill: "none",
            points: UU
          })), "none" !== TU && qU && FU.createElement(zU.c, EU({}, (0, SU.b)(this.props, !1), {
            className: "recharts-area-curve",
            layout: pU,
            type: KU,
            connectNulls: wU,
            fill: "none",
            points: jU
          })))
        }
      }, {
        key: "renderAreaWithAnimation",
        value: function(UU, jU) {
          var eU = this,
            nU = this.props,
            OU = nU.points,
            KU = nU.baseLine,
            TU = nU.isAnimationActive,
            wU = nU.animationBegin,
            qU = nU.animationDuration,
            uU = nU.animationEasing,
            lU = nU.animationId,
            WU = this.state,
            aU = WU.prevPoints,
            zU = WU.prevBaseLine;
          return FU.createElement(pU.d, {
            Bu: wU,
            duration: qU,
            isActive: TU,
            easing: uU,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "area-".concat(lU),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(nU) {
            var pU = nU.t;
            if (aU) {
              var TU, wU = aU.length / OU.length,
                qU = OU.map((function(UU, jU) {
                  var eU = Math.floor(jU * wU);
                  if (aU[eU]) {
                    var nU = aU[eU],
                      FU = (0, RU.r)(nU.x, UU.x),
                      OU = (0, RU.r)(nU.y, UU.y);
                    return ZU(ZU({}, UU), {}, {
                      x: FU(pU),
                      y: OU(pU)
                    })
                  }
                  return UU
                }));
              return TU = (0, RU.B)(KU) && "number" === typeof KU ? (0, RU.r)(zU, KU)(pU) : AU()(KU) || JU()(KU) ? (0, RU.r)(zU, 0)(pU) : KU.map((function(UU, jU) {
                var eU = Math.floor(jU * wU);
                if (zU[eU]) {
                  var nU = zU[eU],
                    FU = (0, RU.r)(nU.x, UU.x),
                    OU = (0, RU.r)(nU.y, UU.y);
                  return ZU(ZU({}, UU), {}, {
                    x: FU(pU),
                    y: OU(pU)
                  })
                }
                return UU
              })), eU.renderAreaStatically(qU, TU, UU, jU)
            }
            return FU.createElement(tU.c, null, FU.createElement("defs", null, FU.createElement("clipPath", {
              id: "animationClipPath-".concat(jU)
            }, eU.renderClipRect(pU))), FU.createElement(tU.c, {
              clipPath: "url(#animationClipPath-".concat(jU, ")")
            }, eU.renderAreaStatically(OU, KU, UU, jU)))
          }))
        }
      }, {
        key: "renderArea",
        value: function(UU, jU) {
          var eU = this.props,
            nU = eU.points,
            FU = eU.baseLine,
            OU = eU.isAnimationActive,
            pU = this.state,
            KU = pU.prevPoints,
            TU = pU.prevBaseLine,
            wU = pU.totalLength;
          return OU && nU && nU.length && (!KU && wU > 0 || !aU()(KU, nU) || !aU()(TU, FU)) ? this.renderAreaWithAnimation(UU, jU) : this.renderAreaStatically(nU, FU, UU, jU)
        }
      }, {
        key: "render",
        value: function() {
          var UU, jU = this.props,
            eU = jU.hide,
            nU = jU.dot,
            pU = jU.points,
            KU = jU.className,
            TU = jU.top,
            wU = jU.left,
            qU = jU.xAxis,
            uU = jU.yAxis,
            lU = jU.width,
            JU = jU.height,
            WU = jU.isAnimationActive,
            aU = jU.id;
          if (eU || !pU || !pU.length) return null;
          var zU = this.state.isAnimationFinished,
            fU = 1 === pU.length,
            DU = (0, OU.e)("recharts-area", KU),
            RU = qU && qU.allowDataOverflow,
            LU = uU && uU.allowDataOverflow,
            cU = RU || LU,
            NU = AU()(aU) ? this.id : aU,
            XU = null !== (UU = (0, SU.b)(nU, !1)) && void 0 !== UU ? UU : {
              r: 3,
              strokeWidth: 2
            },
            oU = XU.r,
            EU = void 0 === oU ? 3 : oU,
            BU = XU.strokeWidth,
            ZU = void 0 === BU ? 2 : BU,
            rU = ((0, SU.r)(nU) ? nU : {}).clipDot,
            YU = void 0 === rU || rU,
            IU = 2 * EU + ZU;
          return FU.createElement(tU.c, {
            className: DU
          }, RU || LU ? FU.createElement("defs", null, FU.createElement("clipPath", {
            id: "clipPath-".concat(NU)
          }, FU.createElement("rect", {
            x: RU ? wU : wU - lU / 2,
            y: LU ? TU : TU - JU / 2,
            width: RU ? lU : 2 * lU,
            height: LU ? JU : 2 * JU
          })), !YU && FU.createElement("clipPath", {
            id: "clipPath-dots-".concat(NU)
          }, FU.createElement("rect", {
            x: wU - IU / 2,
            y: TU - IU / 2,
            width: lU + IU,
            height: JU + IU
          }))) : null, fU ? null : this.renderArea(cU, NU), (nU || fU) && this.renderDots(cU, YU, NU), (!WU || zU) && HU.c.renderCallByParent(this.props, pU))
        }
      }], KU = [{
        key: "getDerivedStateFromProps",
        value: function(UU, jU) {
          return UU.animationId !== jU.prevAnimationId ? {
            prevAnimationId: UU.animationId,
            curPoints: UU.points,
            curBaseLine: UU.baseLine,
            prevPoints: jU.curPoints,
            prevBaseLine: jU.curBaseLine
          } : UU.points !== jU.curPoints || UU.baseLine !== jU.curBaseLine ? {
            curPoints: UU.points,
            curBaseLine: UU.baseLine
          } : null
        }
      }], nU && rU(eU.prototype, nU), KU && rU(eU, KU), Object.defineProperty(eU, "prototype", {
        writable: !1
      }), eU;
      var eU, nU, KU
    }(FU.PureComponent);
    nU = iU, VU(iU, "displayName", "Area"), VU(iU, "defaultProps", {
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
      isAnimationActive: !DU.b.isSsr,
      animationBegin: 0,
      animationDuration: 1500,
      animationEasing: "ease"
    }), VU(iU, "getBaseValue", (function(UU, jU, eU, nU) {
      var FU = UU.layout,
        OU = UU.baseValue,
        pU = jU.props.baseValue,
        KU = null !== pU && void 0 !== pU ? pU : OU;
      if ((0, RU.B)(KU) && "number" === typeof KU) return KU;
      var TU = "horizontal" === FU ? nU : eU,
        wU = TU.scale.domain();
      if ("number" === TU.type) {
        var qU = Math.max(wU[0], wU[1]),
          uU = Math.min(wU[0], wU[1]);
        return "dataMin" === KU ? uU : "dataMax" === KU || qU < 0 ? qU : Math.max(Math.min(wU[0], wU[1]), 0)
      }
      return "dataMin" === KU ? wU[0] : "dataMax" === KU ? wU[1] : wU[0]
    })), VU(iU, "getComposedData", (function(UU) {
      var jU, eU = UU.props,
        FU = UU.item,
        OU = UU.xAxis,
        pU = UU.yAxis,
        KU = UU.xAxisTicks,
        TU = UU.yAxisTicks,
        wU = UU.bandSize,
        qU = UU.dataKey,
        uU = UU.stackedData,
        AU = UU.dataStartIndex,
        lU = UU.displayedData,
        JU = UU.offset,
        WU = eU.layout,
        aU = uU && uU.length,
        zU = nU.getBaseValue(eU, FU, OU, pU),
        fU = "horizontal" === WU,
        tU = !1,
        HU = lU.map((function(UU, jU) {
          var eU;
          aU ? eU = uU[AU + jU] : (eU = (0, LU.bb)(UU, qU), Array.isArray(eU) ? tU = !0 : eU = [zU, eU]);
          var nU = null == eU[1] || aU && null == (0, LU.bb)(UU, qU);
          return fU ? {
            x: (0, LU.y)({
              axis: OU,
              ticks: KU,
              bandSize: wU,
              entry: UU,
              index: jU
            }),
            y: nU ? null : pU.scale(eU[1]),
            value: eU,
            payload: UU
          } : {
            x: nU ? null : OU.scale(eU[1]),
            y: (0, LU.y)({
              axis: pU,
              ticks: TU,
              bandSize: wU,
              entry: UU,
              index: jU
            }),
            value: eU,
            payload: UU
          }
        }));
      return jU = aU || tU ? HU.map((function(UU) {
        var jU = Array.isArray(UU.value) ? UU.value[0] : null;
        return fU ? {
          x: UU.x,
          y: null != jU && null != UU.y ? pU.scale(jU) : null
        } : {
          x: null != jU ? OU.scale(jU) : null,
          y: UU.y
        }
      })) : fU ? pU.scale(zU) : OU.scale(zU), ZU({
        points: HU,
        baseLine: jU,
        layout: WU,
        isRange: tU
      }, JU)
    })), VU(iU, "renderDotItem", (function(UU, jU) {
      var eU;
      if (FU.isValidElement(UU)) eU = FU.cloneElement(UU, jU);
      else if (TU()(UU)) eU = UU(jU);
      else {
        var nU = (0, OU.e)("recharts-area-dot", "boolean" !== typeof UU ? UU.className : ""),
          pU = jU.key,
          KU = oU(jU, NU);
        eU = FU.createElement(fU.c, EU({}, KU, {
          key: pU,
          className: nU
        }))
      }
      return eU
    }))
  },
  9554: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => kU
    });
    var nU = eU(70),
      FU = eU(8283),
      OU = eU(9390),
      pU = eU(9490),
      KU = eU.n(pU),
      TU = eU(8643),
      wU = eU.n(TU),
      qU = eU(9242),
      uU = eU(9498),
      AU = eU(9562),
      lU = eU(9564),
      JU = eU(8368),
      WU = eU(8654),
      aU = eU(9255),
      zU = eU(9417),
      fU = eU(8676),
      tU = eU(9234),
      HU = eU(9574),
      DU = ["x", "y"];

    function RU(UU) {
      return RU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, RU(UU)
    }

    function LU() {
      return LU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var jU = 1; jU < arguments.length; jU++) {
          var eU = arguments[jU];
          for (var nU in eU) Object.prototype.hasOwnProperty.call(eU, nU) && (UU[nU] = eU[nU])
        }
        return UU
      }, LU.apply(this, arguments)
    }

    function SU(UU, jU) {
      var eU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var nU = Object.getOwnPropertySymbols(UU);
        jU && (nU = nU.filter((function(jU) {
          return Object.getOwnPropertyDescriptor(UU, jU).enumerable
        }))), eU.push.apply(eU, nU)
      }
      return eU
    }

    function cU(UU) {
      for (var jU = 1; jU < arguments.length; jU++) {
        var eU = null != arguments[jU] ? arguments[jU] : {};
        jU % 2 ? SU(Object(eU), !0).forEach((function(jU) {
          NU(UU, jU, eU[jU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(eU)) : SU(Object(eU)).forEach((function(jU) {
          Object.defineProperty(UU, jU, Object.getOwnPropertyDescriptor(eU, jU))
        }))
      }
      return UU
    }

    function NU(UU, jU, eU) {
      return (jU = function(UU) {
        var jU = function(UU, jU) {
          if ("object" != RU(UU) || !UU) return UU;
          var eU = UU[Symbol.toPrimitive];
          if (void 0 !== eU) {
            var nU = eU.call(UU, jU || "default");
            if ("object" != RU(nU)) return nU;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === jU ? String : Number)(UU)
        }(UU, "string");
        return "symbol" == RU(jU) ? jU : jU + ""
      }(jU)) in UU ? Object.defineProperty(UU, jU, {
        value: eU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[jU] = eU, UU
    }

    function XU(UU, jU) {
      if (null == UU) return {};
      var eU, nU, FU = function(UU, jU) {
        if (null == UU) return {};
        var eU = {};
        for (var nU in UU)
          if (Object.prototype.hasOwnProperty.call(UU, nU)) {
            if (jU.indexOf(nU) >= 0) continue;
            eU[nU] = UU[nU]
          } return eU
      }(UU, jU);
      if (Object.getOwnPropertySymbols) {
        var OU = Object.getOwnPropertySymbols(UU);
        for (nU = 0; nU < OU.length; nU++) eU = OU[nU], jU.indexOf(eU) >= 0 || Object.prototype.propertyIsEnumerable.call(UU, eU) && (FU[eU] = UU[eU])
      }
      return FU
    }

    function oU(UU, jU) {
      var eU = UU.x,
        nU = UU.y,
        FU = XU(UU, DU),
        OU = "".concat(eU),
        pU = parseInt(OU, 10),
        KU = "".concat(nU),
        TU = parseInt(KU, 10),
        wU = "".concat(jU.height || FU.height),
        qU = parseInt(wU, 10),
        uU = "".concat(jU.width || FU.width),
        AU = parseInt(uU, 10);
      return cU(cU(cU(cU(cU({}, jU), FU), pU ? {
        x: pU
      } : {}), TU ? {
        y: TU
      } : {}), {}, {
        height: qU,
        width: AU,
        name: jU.name,
        radius: jU.radius
      })
    }

    function EU(UU) {
      return nU.createElement(HU.d, LU({
        shapeType: "rectangle",
        propTransformer: oU,
        activeClassName: "recharts-active-bar"
      }, UU))
    }
    var BU, ZU = ["value", "background"];

    function rU(UU) {
      return rU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, rU(UU)
    }

    function YU(UU, jU) {
      if (null == UU) return {};
      var eU, nU, FU = function(UU, jU) {
        if (null == UU) return {};
        var eU = {};
        for (var nU in UU)
          if (Object.prototype.hasOwnProperty.call(UU, nU)) {
            if (jU.indexOf(nU) >= 0) continue;
            eU[nU] = UU[nU]
          } return eU
      }(UU, jU);
      if (Object.getOwnPropertySymbols) {
        var OU = Object.getOwnPropertySymbols(UU);
        for (nU = 0; nU < OU.length; nU++) eU = OU[nU], jU.indexOf(eU) >= 0 || Object.prototype.propertyIsEnumerable.call(UU, eU) && (FU[eU] = UU[eU])
      }
      return FU
    }

    function IU() {
      return IU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var jU = 1; jU < arguments.length; jU++) {
          var eU = arguments[jU];
          for (var nU in eU) Object.prototype.hasOwnProperty.call(eU, nU) && (UU[nU] = eU[nU])
        }
        return UU
      }, IU.apply(this, arguments)
    }

    function GU(UU, jU) {
      var eU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var nU = Object.getOwnPropertySymbols(UU);
        jU && (nU = nU.filter((function(jU) {
          return Object.getOwnPropertyDescriptor(UU, jU).enumerable
        }))), eU.push.apply(eU, nU)
      }
      return eU
    }

    function hU(UU) {
      for (var jU = 1; jU < arguments.length; jU++) {
        var eU = null != arguments[jU] ? arguments[jU] : {};
        jU % 2 ? GU(Object(eU), !0).forEach((function(jU) {
          CU(UU, jU, eU[jU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(eU)) : GU(Object(eU)).forEach((function(jU) {
          Object.defineProperty(UU, jU, Object.getOwnPropertyDescriptor(eU, jU))
        }))
      }
      return UU
    }

    function VU(UU, jU) {
      for (var eU = 0; eU < jU.length; eU++) {
        var nU = jU[eU];
        nU.enumerable = nU.enumerable || !1, nU.configurable = !0, "value" in nU && (nU.writable = !0), Object.defineProperty(UU, mU(nU.key), nU)
      }
    }

    function yU(UU, jU, eU) {
      return jU = gU(jU),
        function(UU, jU) {
          if (jU && ("object" === rU(jU) || "function" === typeof jU)) return jU;
          if (void 0 !== jU) throw new TypeError("Derived constructors may only return object or undefined");
          return function(UU) {
            if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return UU
          }(UU)
        }(UU, iU() ? Reflect.construct(jU, eU || [], gU(UU).constructor) : jU.apply(UU, eU))
    }

    function iU() {
      try {
        var UU = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (UU) {}
      return (iU = function() {
        return !!UU
      })()
    }

    function gU(UU) {
      return gU = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(UU) {
        return UU.__proto__ || Object.getPrototypeOf(UU)
      }, gU(UU)
    }

    function QU(UU, jU) {
      return QU = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(UU, jU) {
        return UU.__proto__ = jU, UU
      }, QU(UU, jU)
    }

    function CU(UU, jU, eU) {
      return (jU = mU(jU)) in UU ? Object.defineProperty(UU, jU, {
        value: eU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[jU] = eU, UU
    }

    function mU(UU) {
      var jU = function(UU, jU) {
        if ("object" != rU(UU) || !UU) return UU;
        var eU = UU[Symbol.toPrimitive];
        if (void 0 !== eU) {
          var nU = eU.call(UU, jU || "default");
          if ("object" != rU(nU)) return nU;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === jU ? String : Number)(UU)
      }(UU, "string");
      return "symbol" == rU(jU) ? jU : jU + ""
    }
    var kU = function(UU) {
      function jU() {
        var UU;
        ! function(UU, jU) {
          if (!(UU instanceof jU)) throw new TypeError("Cannot call a class as a function")
        }(this, jU);
        for (var eU = arguments.length, nU = new Array(eU), FU = 0; FU < eU; FU++) nU[FU] = arguments[FU];
        return CU(UU = yU(this, jU, [].concat(nU)), "state", {
          isAnimationFinished: !1
        }), CU(UU, "id", (0, JU.H)("recharts-bar-")), CU(UU, "handleAnimationEnd", (function() {
          var jU = UU.props.onAnimationEnd;
          UU.setState({
            isAnimationFinished: !0
          }), jU && jU()
        })), CU(UU, "handleAnimationStart", (function() {
          var jU = UU.props.onAnimationStart;
          UU.setState({
            isAnimationFinished: !1
          }), jU && jU()
        })), UU
      }
      return function(UU, jU) {
        if ("function" !== typeof jU && null !== jU) throw new TypeError("Super expression must either be null or a function");
        UU.prototype = Object.create(jU && jU.prototype, {
          constructor: {
            value: UU,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(UU, "prototype", {
          writable: !1
        }), jU && QU(UU, jU)
      }(jU, UU), eU = jU, pU = [{
        key: "renderRectanglesStatically",
        value: function(UU) {
          var jU = this,
            eU = this.props,
            FU = eU.shape,
            OU = eU.dataKey,
            pU = eU.activeIndex,
            KU = eU.activeBar,
            TU = (0, WU.b)(this.props, !1);
          return UU && UU.map((function(UU, eU) {
            var wU = eU === pU,
              uU = wU ? KU : FU,
              AU = hU(hU(hU({}, TU), UU), {}, {
                isActive: wU,
                option: uU,
                index: eU,
                dataKey: OU,
                onAnimationStart: jU.handleAnimationStart,
                onAnimationEnd: jU.handleAnimationEnd
              });
            return nU.createElement(qU.c, IU({
              className: "recharts-bar-rectangle"
            }, (0, fU.n)(jU.props, UU, eU), {
              key: "rectangle-".concat(null === UU || void 0 === UU ? void 0 : UU.x, "-").concat(null === UU || void 0 === UU ? void 0 : UU.y, "-").concat(null === UU || void 0 === UU ? void 0 : UU.value, "-").concat(eU)
            }), nU.createElement(EU, AU))
          }))
        }
      }, {
        key: "renderRectanglesWithAnimation",
        value: function() {
          var UU = this,
            jU = this.props,
            eU = jU.data,
            FU = jU.layout,
            pU = jU.isAnimationActive,
            KU = jU.animationBegin,
            TU = jU.animationDuration,
            wU = jU.animationEasing,
            uU = jU.animationId,
            AU = this.state.prevData;
          return nU.createElement(OU.d, {
            Bu: KU,
            duration: TU,
            isActive: pU,
            easing: wU,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "bar-".concat(uU),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(jU) {
            var OU = jU.t,
              pU = eU.map((function(UU, jU) {
                var eU = AU && AU[jU];
                if (eU) {
                  var nU = (0, JU.r)(eU.x, UU.x),
                    pU = (0, JU.r)(eU.y, UU.y),
                    KU = (0, JU.r)(eU.width, UU.width),
                    TU = (0, JU.r)(eU.height, UU.height);
                  return hU(hU({}, UU), {}, {
                    x: nU(OU),
                    y: pU(OU),
                    width: KU(OU),
                    height: TU(OU)
                  })
                }
                if ("horizontal" === FU) {
                  var wU = (0, JU.r)(0, UU.height)(OU);
                  return hU(hU({}, UU), {}, {
                    y: UU.y + UU.height - wU,
                    height: wU
                  })
                }
                var qU = (0, JU.r)(0, UU.width)(OU);
                return hU(hU({}, UU), {}, {
                  width: qU
                })
              }));
            return nU.createElement(qU.c, null, UU.renderRectanglesStatically(pU))
          }))
        }
      }, {
        key: "renderRectangles",
        value: function() {
          var UU = this.props,
            jU = UU.data,
            eU = UU.isAnimationActive,
            nU = this.state.prevData;
          return !(eU && jU && jU.length) || nU && KU()(nU, jU) ? this.renderRectanglesStatically(jU) : this.renderRectanglesWithAnimation()
        }
      }, {
        key: "renderBackground",
        value: function() {
          var UU = this,
            jU = this.props,
            eU = jU.data,
            FU = jU.dataKey,
            OU = jU.activeIndex,
            pU = (0, WU.b)(this.props.background, !1);
          return eU.map((function(jU, eU) {
            jU.value;
            var KU = jU.background,
              TU = YU(jU, ZU);
            if (!KU) return null;
            var wU = hU(hU(hU(hU(hU({}, TU), {}, {
              fill: "#eee"
            }, KU), pU), (0, fU.n)(UU.props, jU, eU)), {}, {
              onAnimationStart: UU.handleAnimationStart,
              onAnimationEnd: UU.handleAnimationEnd,
              dataKey: FU,
              index: eU,
              className: "recharts-bar-background-rectangle"
            });
            return nU.createElement(EU, IU({
              key: "background-bar-".concat(eU),
              option: UU.props.background,
              isActive: eU === OU
            }, wU))
          }))
        }
      }, {
        key: "renderErrorBar",
        value: function(UU, jU) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var eU = this.props,
            FU = eU.data,
            OU = eU.xAxis,
            pU = eU.yAxis,
            KU = eU.layout,
            TU = eU.children,
            wU = (0, WU.f)(TU, uU.b);
          if (!wU) return null;
          var AU = "vertical" === KU ? FU[0].height / 2 : FU[0].width / 2,
            lU = function(UU, jU) {
              var eU = Array.isArray(UU.value) ? UU.value[1] : UU.value;
              return {
                x: UU.x,
                y: UU.y,
                value: eU,
                errorVal: (0, zU.bb)(UU, jU)
              }
            },
            JU = {
              clipPath: UU ? "url(#clipPath-".concat(jU, ")") : null
            };
          return nU.createElement(qU.c, JU, wU.map((function(UU) {
            return nU.cloneElement(UU, {
              key: "error-bar-".concat(jU, "-").concat(UU.props.dataKey),
              data: FU,
              xAxis: OU,
              yAxis: pU,
              layout: KU,
              offset: AU,
              dataPointFormatter: lU
            })
          })))
        }
      }, {
        key: "render",
        value: function() {
          var UU = this.props,
            jU = UU.hide,
            eU = UU.data,
            OU = UU.className,
            pU = UU.xAxis,
            KU = UU.yAxis,
            TU = UU.left,
            uU = UU.top,
            AU = UU.width,
            JU = UU.height,
            WU = UU.isAnimationActive,
            aU = UU.background,
            zU = UU.id;
          if (jU || !eU || !eU.length) return null;
          var fU = this.state.isAnimationFinished,
            tU = (0, FU.e)("recharts-bar", OU),
            HU = pU && pU.allowDataOverflow,
            DU = KU && KU.allowDataOverflow,
            RU = HU || DU,
            LU = wU()(zU) ? this.id : zU;
          return nU.createElement(qU.c, {
            className: tU
          }, HU || DU ? nU.createElement("defs", null, nU.createElement("clipPath", {
            id: "clipPath-".concat(LU)
          }, nU.createElement("rect", {
            x: HU ? TU : TU - AU / 2,
            y: DU ? uU : uU - JU / 2,
            width: HU ? AU : 2 * AU,
            height: DU ? JU : 2 * JU
          }))) : null, nU.createElement(qU.c, {
            className: "recharts-bar-rectangles",
            clipPath: RU ? "url(#clipPath-".concat(LU, ")") : null
          }, aU ? this.renderBackground() : null, this.renderRectangles()), this.renderErrorBar(RU, LU), (!WU || fU) && lU.c.renderCallByParent(this.props, eU))
        }
      }], TU = [{
        key: "getDerivedStateFromProps",
        value: function(UU, jU) {
          return UU.animationId !== jU.prevAnimationId ? {
            prevAnimationId: UU.animationId,
            curData: UU.data,
            prevData: jU.curData
          } : UU.data !== jU.curData ? {
            curData: UU.data
          } : null
        }
      }], pU && VU(eU.prototype, pU), TU && VU(eU, TU), Object.defineProperty(eU, "prototype", {
        writable: !1
      }), eU;
      var eU, pU, TU
    }(nU.PureComponent);
    BU = kU, CU(kU, "displayName", "Bar"), CU(kU, "defaultProps", {
      xAxisId: 0,
      yAxisId: 0,
      legendType: "rect",
      minPointSize: 0,
      hide: !1,
      data: [],
      layout: "vertical",
      activeBar: !1,
      isAnimationActive: !aU.b.isSsr,
      animationBegin: 0,
      animationDuration: 400,
      animationEasing: "ease"
    }), CU(kU, "getComposedData", (function(UU) {
      var jU = UU.props,
        eU = UU.item,
        nU = UU.barPosition,
        FU = UU.bandSize,
        OU = UU.xAxis,
        pU = UU.yAxis,
        KU = UU.xAxisTicks,
        TU = UU.yAxisTicks,
        wU = UU.stackedData,
        qU = UU.dataStartIndex,
        uU = UU.displayedData,
        lU = UU.offset,
        aU = (0, zU.i)(nU, eU);
      if (!aU) return null;
      var fU = jU.layout,
        HU = eU.type.defaultProps,
        DU = void 0 !== HU ? hU(hU({}, HU), eU.props) : eU.props,
        RU = DU.dataKey,
        LU = DU.children,
        SU = DU.minPointSize,
        cU = "horizontal" === fU ? pU : OU,
        NU = wU ? cU.scale.domain() : null,
        XU = (0, zU.u)({
          numericAxis: cU
        }),
        oU = (0, WU.f)(LU, AU.b),
        EU = uU.map((function(UU, jU) {
          var nU, uU, AU, lU, WU, HU;
          wU ? nU = (0, zU.pb)(wU[qU + jU], NU) : (nU = (0, zU.bb)(UU, RU), Array.isArray(nU) || (nU = [XU, nU]));
          var DU = function(UU) {
            var jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return function(eU, nU) {
              if ("number" === typeof UU) return UU;
              var FU = (0, JU.B)(eU) || (0, JU.v)(eU);
              return FU ? UU(eU, nU) : (FU || (0, tU.d)(!1), jU)
            }
          }(SU, BU.defaultProps.minPointSize)(nU[1], jU);
          if ("horizontal" === fU) {
            var LU, cU = [pU.scale(nU[0]), pU.scale(nU[1])],
              EU = cU[0],
              ZU = cU[1];
            uU = (0, zU.w)({
              axis: OU,
              ticks: KU,
              bandSize: FU,
              offset: aU.offset,
              entry: UU,
              index: jU
            }), AU = null !== (LU = null !== ZU && void 0 !== ZU ? ZU : EU) && void 0 !== LU ? LU : void 0, lU = aU.size;
            var rU = EU - ZU;
            if (WU = Number.isNaN(rU) ? 0 : rU, HU = {
                x: uU,
                y: pU.y,
                width: lU,
                height: pU.height
              }, Math.abs(DU) > 0 && Math.abs(WU) < Math.abs(DU)) {
              var YU = (0, JU.E)(WU || DU) * (Math.abs(DU) - Math.abs(WU));
              AU -= YU, WU += YU
            }
          } else {
            var IU = [OU.scale(nU[0]), OU.scale(nU[1])],
              GU = IU[0],
              VU = IU[1];
            if (uU = GU, AU = (0, zU.w)({
                axis: pU,
                ticks: TU,
                bandSize: FU,
                offset: aU.offset,
                entry: UU,
                index: jU
              }), lU = VU - GU, WU = aU.size, HU = {
                x: OU.x,
                y: AU,
                width: OU.width,
                height: WU
              }, Math.abs(DU) > 0 && Math.abs(lU) < Math.abs(DU)) lU += (0, JU.E)(lU || DU) * (Math.abs(DU) - Math.abs(lU))
          }
          return hU(hU(hU({}, UU), {}, {
            x: uU,
            y: AU,
            width: lU,
            height: WU,
            value: wU ? nU : nU[1],
            payload: UU,
            background: HU
          }, oU && oU[jU] && oU[jU].props), {}, {
            tooltipPayload: [(0, zU.ab)(eU, UU)],
            tooltipPosition: {
              x: uU + lU / 2,
              y: AU + WU / 2
            }
          })
        }));
      return hU({
        data: EU,
        layout: fU
      }, lU)
    }))
  },
  9689: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => rU
    });
    var nU = eU(70),
      FU = eU(8476),
      OU = eU.n(FU),
      pU = eU(8392),
      KU = eU.n(pU),
      TU = eU(8283),
      wU = eU(8674),
      qU = eU(9242),
      uU = eU(9399),
      AU = eU(9510),
      lU = eU(8368),
      JU = eU(8676),
      WU = eU(8654),
      aU = eU(9698),
      zU = ["viewBox"],
      fU = ["viewBox"],
      tU = ["ticks"];

    function HU(UU) {
      return HU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, HU(UU)
    }

    function DU() {
      return DU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var jU = 1; jU < arguments.length; jU++) {
          var eU = arguments[jU];
          for (var nU in eU) Object.prototype.hasOwnProperty.call(eU, nU) && (UU[nU] = eU[nU])
        }
        return UU
      }, DU.apply(this, arguments)
    }

    function RU(UU, jU) {
      var eU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var nU = Object.getOwnPropertySymbols(UU);
        jU && (nU = nU.filter((function(jU) {
          return Object.getOwnPropertyDescriptor(UU, jU).enumerable
        }))), eU.push.apply(eU, nU)
      }
      return eU
    }

    function LU(UU) {
      for (var jU = 1; jU < arguments.length; jU++) {
        var eU = null != arguments[jU] ? arguments[jU] : {};
        jU % 2 ? RU(Object(eU), !0).forEach((function(jU) {
          BU(UU, jU, eU[jU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(eU)) : RU(Object(eU)).forEach((function(jU) {
          Object.defineProperty(UU, jU, Object.getOwnPropertyDescriptor(eU, jU))
        }))
      }
      return UU
    }

    function SU(UU, jU) {
      if (null == UU) return {};
      var eU, nU, FU = function(UU, jU) {
        if (null == UU) return {};
        var eU = {};
        for (var nU in UU)
          if (Object.prototype.hasOwnProperty.call(UU, nU)) {
            if (jU.indexOf(nU) >= 0) continue;
            eU[nU] = UU[nU]
          } return eU
      }(UU, jU);
      if (Object.getOwnPropertySymbols) {
        var OU = Object.getOwnPropertySymbols(UU);
        for (nU = 0; nU < OU.length; nU++) eU = OU[nU], jU.indexOf(eU) >= 0 || Object.prototype.propertyIsEnumerable.call(UU, eU) && (FU[eU] = UU[eU])
      }
      return FU
    }

    function cU(UU, jU) {
      for (var eU = 0; eU < jU.length; eU++) {
        var nU = jU[eU];
        nU.enumerable = nU.enumerable || !1, nU.configurable = !0, "value" in nU && (nU.writable = !0), Object.defineProperty(UU, ZU(nU.key), nU)
      }
    }

    function NU(UU, jU, eU) {
      return jU = oU(jU),
        function(UU, jU) {
          if (jU && ("object" === HU(jU) || "function" === typeof jU)) return jU;
          if (void 0 !== jU) throw new TypeError("Derived constructors may only return object or undefined");
          return function(UU) {
            if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return UU
          }(UU)
        }(UU, XU() ? Reflect.construct(jU, eU || [], oU(UU).constructor) : jU.apply(UU, eU))
    }

    function XU() {
      try {
        var UU = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (UU) {}
      return (XU = function() {
        return !!UU
      })()
    }

    function oU(UU) {
      return oU = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(UU) {
        return UU.__proto__ || Object.getPrototypeOf(UU)
      }, oU(UU)
    }

    function EU(UU, jU) {
      return EU = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(UU, jU) {
        return UU.__proto__ = jU, UU
      }, EU(UU, jU)
    }

    function BU(UU, jU, eU) {
      return (jU = ZU(jU)) in UU ? Object.defineProperty(UU, jU, {
        value: eU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[jU] = eU, UU
    }

    function ZU(UU) {
      var jU = function(UU, jU) {
        if ("object" != HU(UU) || !UU) return UU;
        var eU = UU[Symbol.toPrimitive];
        if (void 0 !== eU) {
          var nU = eU.call(UU, jU || "default");
          if ("object" != HU(nU)) return nU;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === jU ? String : Number)(UU)
      }(UU, "string");
      return "symbol" == HU(jU) ? jU : jU + ""
    }
    var rU = function(UU) {
      function jU(UU) {
        var eU;
        return function(UU, jU) {
          if (!(UU instanceof jU)) throw new TypeError("Cannot call a class as a function")
        }(this, jU), (eU = NU(this, jU, [UU])).state = {
          fontSize: "",
          letterSpacing: ""
        }, eU
      }
      return function(UU, jU) {
        if ("function" !== typeof jU && null !== jU) throw new TypeError("Super expression must either be null or a function");
        UU.prototype = Object.create(jU && jU.prototype, {
          constructor: {
            value: UU,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(UU, "prototype", {
          writable: !1
        }), jU && EU(UU, jU)
      }(jU, UU), eU = jU, pU = [{
        key: "renderTickItem",
        value: function(UU, jU, eU) {
          var FU = (0, TU.e)(jU.className, "recharts-cartesian-axis-tick-value");
          return nU.isValidElement(UU) ? nU.cloneElement(UU, LU(LU({}, jU), {}, {
            className: FU
          })) : OU()(UU) ? UU(LU(LU({}, jU), {}, {
            className: FU
          })) : nU.createElement(uU.b, DU({}, jU, {
            className: "recharts-cartesian-axis-tick-value"
          }), eU)
        }
      }], (FU = [{
        key: "shouldComponentUpdate",
        value: function(UU, jU) {
          var eU = UU.viewBox,
            nU = SU(UU, zU),
            FU = this.props,
            OU = FU.viewBox,
            pU = SU(FU, fU);
          return !(0, wU.c)(eU, OU) || !(0, wU.c)(nU, pU) || !(0, wU.c)(jU, this.state)
        }
      }, {
        key: "componentDidMount",
        value: function() {
          var UU = this.layerReference;
          if (UU) {
            var jU = UU.getElementsByClassName("recharts-cartesian-axis-tick-value")[0];
            jU && this.setState({
              fontSize: window.getComputedStyle(jU).fontSize,
              letterSpacing: window.getComputedStyle(jU).letterSpacing
            })
          }
        }
      }, {
        key: "getTickLineCoord",
        value: function(UU) {
          var jU, eU, nU, FU, OU, pU, KU = this.props,
            TU = KU.x,
            wU = KU.y,
            qU = KU.width,
            uU = KU.height,
            AU = KU.orientation,
            JU = KU.tickSize,
            WU = KU.mirror,
            aU = KU.tickMargin,
            zU = WU ? -1 : 1,
            fU = UU.tickSize || JU,
            tU = (0, lU.B)(UU.tickCoord) ? UU.tickCoord : UU.coordinate;
          switch (AU) {
            case "top":
              jU = eU = UU.coordinate, pU = (nU = (FU = wU + +!WU * uU) - zU * fU) - zU * aU, OU = tU;
              break;
            case "left":
              nU = FU = UU.coordinate, OU = (jU = (eU = TU + +!WU * qU) - zU * fU) - zU * aU, pU = tU;
              break;
            case "right":
              nU = FU = UU.coordinate, OU = (jU = (eU = TU + +WU * qU) + zU * fU) + zU * aU, pU = tU;
              break;
            default:
              jU = eU = UU.coordinate, pU = (nU = (FU = wU + +WU * uU) + zU * fU) + zU * aU, OU = tU
          }
          return {
            line: {
              x1: jU,
              y1: nU,
              x2: eU,
              y2: FU
            },
            yu: {
              x: OU,
              y: pU
            }
          }
        }
      }, {
        key: "getTickTextAnchor",
        value: function() {
          var UU, jU = this.props,
            eU = jU.orientation,
            nU = jU.mirror;
          switch (eU) {
            case "left":
              UU = nU ? "start" : "end";
              break;
            case "right":
              UU = nU ? "end" : "start";
              break;
            default:
              UU = "middle"
          }
          return UU
        }
      }, {
        key: "getTickVerticalAnchor",
        value: function() {
          var UU = this.props,
            jU = UU.orientation,
            eU = UU.mirror,
            nU = "end";
          switch (jU) {
            case "left":
            case "right":
              nU = "middle";
              break;
            case "top":
              nU = eU ? "start" : "end";
              break;
            default:
              nU = eU ? "end" : "start"
          }
          return nU
        }
      }, {
        key: "renderAxisLine",
        value: function() {
          var UU = this.props,
            jU = UU.x,
            eU = UU.y,
            FU = UU.width,
            OU = UU.height,
            pU = UU.orientation,
            wU = UU.mirror,
            qU = UU.axisLine,
            uU = LU(LU(LU({}, (0, WU.b)(this.props, !1)), (0, WU.b)(qU, !1)), {}, {
              fill: "none"
            });
          if ("top" === pU || "bottom" === pU) {
            var AU = +("top" === pU && !wU || "bottom" === pU && wU);
            uU = LU(LU({}, uU), {}, {
              x1: jU,
              y1: eU + AU * OU,
              x2: jU + FU,
              y2: eU + AU * OU
            })
          } else {
            var lU = +("left" === pU && !wU || "right" === pU && wU);
            uU = LU(LU({}, uU), {}, {
              x1: jU + lU * FU,
              y1: eU,
              x2: jU + lU * FU,
              y2: eU + OU
            })
          }
          return nU.createElement("line", DU({}, uU, {
            className: (0, TU.e)("recharts-cartesian-axis-line", KU()(qU, "className"))
          }))
        }
      }, {
        key: "renderTicks",
        value: function(UU, eU, FU) {
          var pU = this,
            wU = this.props,
            uU = wU.tickLine,
            AU = wU.stroke,
            lU = wU.yu,
            zU = wU.tickFormatter,
            fU = wU.unit,
            tU = (0, aU.b)(LU(LU({}, this.props), {}, {
              ticks: UU
            }), eU, FU),
            HU = this.getTickTextAnchor(),
            RU = this.getTickVerticalAnchor(),
            SU = (0, WU.b)(this.props, !1),
            cU = (0, WU.b)(lU, !1),
            NU = LU(LU({}, SU), {}, {
              fill: "none"
            }, (0, WU.b)(uU, !1)),
            XU = tU.map((function(UU, eU) {
              var FU = pU.getTickLineCoord(UU),
                wU = FU.line,
                WU = FU.yu,
                aU = LU(LU(LU(LU({
                  textAnchor: HU,
                  verticalAnchor: RU
                }, SU), {}, {
                  stroke: "none",
                  fill: AU
                }, cU), WU), {}, {
                  index: eU,
                  payload: UU,
                  visibleTicksCount: tU.length,
                  tickFormatter: zU
                });
              return nU.createElement(qU.c, DU({
                className: "recharts-cartesian-axis-tick",
                key: "tick-".concat(UU.value, "-").concat(UU.coordinate, "-").concat(UU.tickCoord)
              }, (0, JU.n)(pU.props, UU, eU)), uU && nU.createElement("line", DU({}, NU, wU, {
                className: (0, TU.e)("recharts-cartesian-axis-tick-line", KU()(uU, "className"))
              })), lU && jU.renderTickItem(lU, aU, "".concat(OU()(zU) ? zU(UU.value, eU) : UU.value).concat(fU || "")))
            }));
          return nU.createElement("g", {
            className: "recharts-cartesian-axis-ticks"
          }, XU)
        }
      }, {
        key: "render",
        value: function() {
          var UU = this,
            jU = this.props,
            eU = jU.axisLine,
            FU = jU.width,
            pU = jU.height,
            KU = jU.ticksGenerator,
            wU = jU.className;
          if (jU.hide) return null;
          var uU = this.props,
            lU = uU.ticks,
            JU = SU(uU, tU),
            WU = lU;
          return OU()(KU) && (WU = lU && lU.length > 0 ? KU(this.props) : KU(JU)), FU <= 0 || pU <= 0 || !WU || !WU.length ? null : nU.createElement(qU.c, {
            className: (0, TU.e)("recharts-cartesian-axis", wU),
            ref: function(jU) {
              UU.layerReference = jU
            }
          }, eU && this.renderAxisLine(), this.renderTicks(WU, this.state.fontSize, this.state.letterSpacing), AU.b.renderCallByParent(this.props))
        }
      }]) && cU(eU.prototype, FU), pU && cU(eU, pU), Object.defineProperty(eU, "prototype", {
        writable: !1
      }), eU;
      var eU, FU, pU
    }(nU.Component);
    BU(rU, "displayName", "CartesianAxis"), BU(rU, "defaultProps", {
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
      yu: !0,
      mirror: !1,
      minTickGap: 5,
      tickSize: 6,
      tickMargin: 2,
      interval: "preserveEnd"
    })
  },
  9703: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => BU
    });
    var nU = eU(70),
      FU = eU(8476),
      OU = eU.n(FU),
      pU = eU(8651),
      KU = eU(8368),
      TU = eU(8654),
      wU = eU(9417),
      qU = eU(9698),
      uU = eU(9689),
      AU = eU(9620),
      lU = ["x1", "y1", "x2", "y2", "key"],
      JU = ["offset"];

    function WU(UU) {
      return WU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, WU(UU)
    }

    function aU(UU, jU) {
      var eU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var nU = Object.getOwnPropertySymbols(UU);
        jU && (nU = nU.filter((function(jU) {
          return Object.getOwnPropertyDescriptor(UU, jU).enumerable
        }))), eU.push.apply(eU, nU)
      }
      return eU
    }

    function zU(UU) {
      for (var jU = 1; jU < arguments.length; jU++) {
        var eU = null != arguments[jU] ? arguments[jU] : {};
        jU % 2 ? aU(Object(eU), !0).forEach((function(jU) {
          fU(UU, jU, eU[jU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(eU)) : aU(Object(eU)).forEach((function(jU) {
          Object.defineProperty(UU, jU, Object.getOwnPropertyDescriptor(eU, jU))
        }))
      }
      return UU
    }

    function fU(UU, jU, eU) {
      return (jU = function(UU) {
        var jU = function(UU, jU) {
          if ("object" != WU(UU) || !UU) return UU;
          var eU = UU[Symbol.toPrimitive];
          if (void 0 !== eU) {
            var nU = eU.call(UU, jU || "default");
            if ("object" != WU(nU)) return nU;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === jU ? String : Number)(UU)
        }(UU, "string");
        return "symbol" == WU(jU) ? jU : jU + ""
      }(jU)) in UU ? Object.defineProperty(UU, jU, {
        value: eU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[jU] = eU, UU
    }

    function tU() {
      return tU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var jU = 1; jU < arguments.length; jU++) {
          var eU = arguments[jU];
          for (var nU in eU) Object.prototype.hasOwnProperty.call(eU, nU) && (UU[nU] = eU[nU])
        }
        return UU
      }, tU.apply(this, arguments)
    }

    function HU(UU, jU) {
      if (null == UU) return {};
      var eU, nU, FU = function(UU, jU) {
        if (null == UU) return {};
        var eU = {};
        for (var nU in UU)
          if (Object.prototype.hasOwnProperty.call(UU, nU)) {
            if (jU.indexOf(nU) >= 0) continue;
            eU[nU] = UU[nU]
          } return eU
      }(UU, jU);
      if (Object.getOwnPropertySymbols) {
        var OU = Object.getOwnPropertySymbols(UU);
        for (nU = 0; nU < OU.length; nU++) eU = OU[nU], jU.indexOf(eU) >= 0 || Object.prototype.propertyIsEnumerable.call(UU, eU) && (FU[eU] = UU[eU])
      }
      return FU
    }
    var DU = function(UU) {
      var jU = UU.fill;
      if (!jU || "none" === jU) return null;
      var eU = UU.fillOpacity,
        FU = UU.x,
        OU = UU.y,
        pU = UU.width,
        KU = UU.height,
        TU = UU.ry;
      return nU.createElement("rect", {
        x: FU,
        y: OU,
        ry: TU,
        width: pU,
        height: KU,
        stroke: "none",
        fill: jU,
        fillOpacity: eU,
        className: "recharts-cartesian-grid-bg"
      })
    };

    function RU(UU, jU) {
      var eU;
      if (nU.isValidElement(UU)) eU = nU.cloneElement(UU, jU);
      else if (OU()(UU)) eU = UU(jU);
      else {
        var FU = jU.x1,
          pU = jU.y1,
          KU = jU.x2,
          wU = jU.y2,
          qU = jU.key,
          uU = HU(jU, lU),
          AU = (0, TU.b)(uU, !1),
          WU = (AU.offset, HU(AU, JU));
        eU = nU.createElement("line", tU({}, WU, {
          x1: FU,
          y1: pU,
          x2: KU,
          y2: wU,
          fill: "none",
          key: qU
        }))
      }
      return eU
    }

    function LU(UU) {
      var jU = UU.x,
        eU = UU.width,
        FU = UU.horizontal,
        OU = void 0 === FU || FU,
        pU = UU.horizontalPoints;
      if (!OU || !pU || !pU.length) return null;
      var KU = pU.map((function(nU, FU) {
        var pU = zU(zU({}, UU), {}, {
          x1: jU,
          y1: nU,
          x2: jU + eU,
          y2: nU,
          key: "line-".concat(FU),
          index: FU
        });
        return RU(OU, pU)
      }));
      return nU.createElement("g", {
        className: "recharts-cartesian-grid-horizontal"
      }, KU)
    }

    function SU(UU) {
      var jU = UU.y,
        eU = UU.height,
        FU = UU.vertical,
        OU = void 0 === FU || FU,
        pU = UU.verticalPoints;
      if (!OU || !pU || !pU.length) return null;
      var KU = pU.map((function(nU, FU) {
        var pU = zU(zU({}, UU), {}, {
          x1: nU,
          y1: jU,
          x2: nU,
          y2: jU + eU,
          key: "line-".concat(FU),
          index: FU
        });
        return RU(OU, pU)
      }));
      return nU.createElement("g", {
        className: "recharts-cartesian-grid-vertical"
      }, KU)
    }

    function cU(UU) {
      var jU = UU.horizontalFill,
        eU = UU.fillOpacity,
        FU = UU.x,
        OU = UU.y,
        pU = UU.width,
        KU = UU.height,
        TU = UU.horizontalPoints,
        wU = UU.horizontal;
      if (!(void 0 === wU || wU) || !jU || !jU.length) return null;
      var qU = TU.map((function(UU) {
        return Math.round(UU + OU - OU)
      })).sort((function(UU, jU) {
        return UU - jU
      }));
      OU !== qU[0] && qU.unshift(0);
      var uU = qU.map((function(UU, TU) {
        var wU = !qU[TU + 1] ? OU + KU - UU : qU[TU + 1] - UU;
        if (wU <= 0) return null;
        var uU = TU % jU.length;
        return nU.createElement("rect", {
          key: "react-".concat(TU),
          y: UU,
          x: FU,
          height: wU,
          width: pU,
          stroke: "none",
          fill: jU[uU],
          fillOpacity: eU,
          className: "recharts-cartesian-grid-bg"
        })
      }));
      return nU.createElement("g", {
        className: "recharts-cartesian-gridstripes-horizontal"
      }, uU)
    }

    function NU(UU) {
      var jU = UU.vertical,
        eU = void 0 === jU || jU,
        FU = UU.verticalFill,
        OU = UU.fillOpacity,
        pU = UU.x,
        KU = UU.y,
        TU = UU.width,
        wU = UU.height,
        qU = UU.verticalPoints;
      if (!eU || !FU || !FU.length) return null;
      var uU = qU.map((function(UU) {
        return Math.round(UU + pU - pU)
      })).sort((function(UU, jU) {
        return UU - jU
      }));
      pU !== uU[0] && uU.unshift(0);
      var AU = uU.map((function(UU, jU) {
        var eU = !uU[jU + 1] ? pU + TU - UU : uU[jU + 1] - UU;
        if (eU <= 0) return null;
        var qU = jU % FU.length;
        return nU.createElement("rect", {
          key: "react-".concat(jU),
          x: UU,
          y: KU,
          width: eU,
          height: wU,
          stroke: "none",
          fill: FU[qU],
          fillOpacity: OU,
          className: "recharts-cartesian-grid-bg"
        })
      }));
      return nU.createElement("g", {
        className: "recharts-cartesian-gridstripes-vertical"
      }, AU)
    }
    var XU = function(UU, jU) {
        var eU = UU.xAxis,
          nU = UU.width,
          FU = UU.height,
          OU = UU.offset;
        return (0, wU.A)((0, qU.b)(zU(zU(zU({}, uU.e.defaultProps), eU), {}, {
          ticks: (0, wU.X)(eU, !0),
          viewBox: {
            x: 0,
            y: 0,
            width: nU,
            height: FU
          }
        })), OU.left, OU.left + OU.width, jU)
      },
      oU = function(UU, jU) {
        var eU = UU.yAxis,
          nU = UU.width,
          FU = UU.height,
          OU = UU.offset;
        return (0, wU.A)((0, qU.b)(zU(zU(zU({}, uU.e.defaultProps), eU), {}, {
          ticks: (0, wU.X)(eU, !0),
          viewBox: {
            x: 0,
            y: 0,
            width: nU,
            height: FU
          }
        })), OU.top, OU.top + OU.height, jU)
      },
      EU = {
        horizontal: !0,
        vertical: !0,
        horizontalPoints: [],
        verticalPoints: [],
        stroke: "#ccc",
        fill: "none",
        verticalFill: [],
        horizontalFill: []
      };

    function BU(UU) {
      var jU, eU, FU, TU, wU, qU, uU = (0, AU.l)(),
        lU = (0, AU.h)(),
        JU = (0, AU.s)(),
        aU = zU(zU({}, UU), {}, {
          stroke: null !== (jU = UU.stroke) && void 0 !== jU ? jU : EU.stroke,
          fill: null !== (eU = UU.fill) && void 0 !== eU ? eU : EU.fill,
          horizontal: null !== (FU = UU.horizontal) && void 0 !== FU ? FU : EU.horizontal,
          horizontalFill: null !== (TU = UU.horizontalFill) && void 0 !== TU ? TU : EU.horizontalFill,
          vertical: null !== (wU = UU.vertical) && void 0 !== wU ? wU : EU.vertical,
          verticalFill: null !== (qU = UU.verticalFill) && void 0 !== qU ? qU : EU.verticalFill,
          x: (0, KU.B)(UU.x) ? UU.x : JU.left,
          y: (0, KU.B)(UU.y) ? UU.y : JU.top,
          width: (0, KU.B)(UU.width) ? UU.width : JU.width,
          height: (0, KU.B)(UU.height) ? UU.height : JU.height
        }),
        fU = aU.x,
        HU = aU.y,
        RU = aU.width,
        BU = aU.height,
        ZU = aU.syncWithTicks,
        rU = aU.horizontalValues,
        YU = aU.verticalValues,
        IU = (0, AU.g)(),
        GU = (0, AU.C)();
      if (!(0, KU.B)(RU) || RU <= 0 || !(0, KU.B)(BU) || BU <= 0 || !(0, KU.B)(fU) || fU !== +fU || !(0, KU.B)(HU) || HU !== +HU) return null;
      var hU = aU.verticalCoordinatesGenerator || XU,
        VU = aU.horizontalCoordinatesGenerator || oU,
        yU = aU.horizontalPoints,
        iU = aU.verticalPoints;
      if ((!yU || !yU.length) && OU()(VU)) {
        var gU = rU && rU.length,
          QU = VU({
            yAxis: GU ? zU(zU({}, GU), {}, {
              ticks: gU ? rU : GU.ticks
            }) : void 0,
            width: uU,
            height: lU,
            offset: JU
          }, !!gU || ZU);
        (0, pU.d)(Array.isArray(QU), "horizontalCoordinatesGenerator should return Array but instead it returned [".concat(WU(QU), "]")), Array.isArray(QU) && (yU = QU)
      }
      if ((!iU || !iU.length) && OU()(hU)) {
        var CU = YU && YU.length,
          mU = hU({
            xAxis: IU ? zU(zU({}, IU), {}, {
              ticks: CU ? YU : IU.ticks
            }) : void 0,
            width: uU,
            height: lU,
            offset: JU
          }, !!CU || ZU);
        (0, pU.d)(Array.isArray(mU), "verticalCoordinatesGenerator should return Array but instead it returned [".concat(WU(mU), "]")), Array.isArray(mU) && (iU = mU)
      }
      return nU.createElement("g", {
        className: "recharts-cartesian-grid"
      }, nU.createElement(DU, {
        fill: aU.fill,
        fillOpacity: aU.fillOpacity,
        x: aU.x,
        y: aU.y,
        width: aU.width,
        height: aU.height,
        ry: aU.ry
      }), nU.createElement(LU, tU({}, aU, {
        offset: JU,
        horizontalPoints: yU,
        xAxis: IU,
        yAxis: GU
      })), nU.createElement(SU, tU({}, aU, {
        offset: JU,
        verticalPoints: iU,
        xAxis: IU,
        yAxis: GU
      })), nU.createElement(cU, tU({}, aU, {
        horizontalPoints: yU
      })), nU.createElement(NU, tU({}, aU, {
        verticalPoints: iU
      })))
    }
    BU.displayName = "CartesianGrid"
  },
  9498: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => HU
    });
    var nU = eU(70),
      FU = eU(9234),
      OU = eU(9242),
      pU = eU(8654),
      KU = ["offset", "layout", "width", "dataKey", "data", "dataPointFormatter", "xAxis", "yAxis"];

    function TU(UU) {
      return TU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, TU(UU)
    }

    function wU() {
      return wU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var jU = 1; jU < arguments.length; jU++) {
          var eU = arguments[jU];
          for (var nU in eU) Object.prototype.hasOwnProperty.call(eU, nU) && (UU[nU] = eU[nU])
        }
        return UU
      }, wU.apply(this, arguments)
    }

    function qU(UU, jU) {
      return function(UU) {
        if (Array.isArray(UU)) return UU
      }(UU) || function(UU, jU) {
        var eU = null == UU ? null : "undefined" != typeof Symbol && UU[Symbol.iterator] || UU["@@iterator"];
        if (null != eU) {
          var nU, FU, OU, pU, KU = [],
            TU = !0,
            wU = !1;
          try {
            if (OU = (eU = eU.call(UU)).next, 0 === jU) {
              if (Object(eU) !== eU) return;
              TU = !1
            } else
              for (; !(TU = (nU = OU.call(eU)).done) && (KU.push(nU.value), KU.length !== jU); TU = !0);
          } catch (UU) {
            wU = !0, FU = UU
          } finally {
            try {
              if (!TU && null != eU.return && (pU = eU.return(), Object(pU) !== pU)) return
            } finally {
              if (wU) throw FU
            }
          }
          return KU
        }
      }(UU, jU) || function(UU, jU) {
        if (!UU) return;
        if ("string" === typeof UU) return uU(UU, jU);
        var eU = Object.prototype.toString.call(UU).slice(8, -1);
        "Object" === eU && UU.constructor && (eU = UU.constructor.name);
        if ("Map" === eU || "Set" === eU) return Array.from(UU);
        if ("Arguments" === eU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eU)) return uU(UU, jU)
      }(UU, jU) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function uU(UU, jU) {
      (null == jU || jU > UU.length) && (jU = UU.length);
      for (var eU = 0, nU = new Array(jU); eU < jU; eU++) nU[eU] = UU[eU];
      return nU
    }

    function AU(UU, jU) {
      if (null == UU) return {};
      var eU, nU, FU = function(UU, jU) {
        if (null == UU) return {};
        var eU = {};
        for (var nU in UU)
          if (Object.prototype.hasOwnProperty.call(UU, nU)) {
            if (jU.indexOf(nU) >= 0) continue;
            eU[nU] = UU[nU]
          } return eU
      }(UU, jU);
      if (Object.getOwnPropertySymbols) {
        var OU = Object.getOwnPropertySymbols(UU);
        for (nU = 0; nU < OU.length; nU++) eU = OU[nU], jU.indexOf(eU) >= 0 || Object.prototype.propertyIsEnumerable.call(UU, eU) && (FU[eU] = UU[eU])
      }
      return FU
    }

    function lU(UU, jU) {
      for (var eU = 0; eU < jU.length; eU++) {
        var nU = jU[eU];
        nU.enumerable = nU.enumerable || !1, nU.configurable = !0, "value" in nU && (nU.writable = !0), Object.defineProperty(UU, tU(nU.key), nU)
      }
    }

    function JU(UU, jU, eU) {
      return jU = aU(jU),
        function(UU, jU) {
          if (jU && ("object" === TU(jU) || "function" === typeof jU)) return jU;
          if (void 0 !== jU) throw new TypeError("Derived constructors may only return object or undefined");
          return function(UU) {
            if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return UU
          }(UU)
        }(UU, WU() ? Reflect.construct(jU, eU || [], aU(UU).constructor) : jU.apply(UU, eU))
    }

    function WU() {
      try {
        var UU = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (UU) {}
      return (WU = function() {
        return !!UU
      })()
    }

    function aU(UU) {
      return aU = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(UU) {
        return UU.__proto__ || Object.getPrototypeOf(UU)
      }, aU(UU)
    }

    function zU(UU, jU) {
      return zU = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(UU, jU) {
        return UU.__proto__ = jU, UU
      }, zU(UU, jU)
    }

    function fU(UU, jU, eU) {
      return (jU = tU(jU)) in UU ? Object.defineProperty(UU, jU, {
        value: eU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[jU] = eU, UU
    }

    function tU(UU) {
      var jU = function(UU, jU) {
        if ("object" != TU(UU) || !UU) return UU;
        var eU = UU[Symbol.toPrimitive];
        if (void 0 !== eU) {
          var nU = eU.call(UU, jU || "default");
          if ("object" != TU(nU)) return nU;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === jU ? String : Number)(UU)
      }(UU, "string");
      return "symbol" == TU(jU) ? jU : jU + ""
    }
    var HU = function(UU) {
      function jU() {
        return function(UU, jU) {
          if (!(UU instanceof jU)) throw new TypeError("Cannot call a class as a function")
        }(this, jU), JU(this, jU, arguments)
      }
      return function(UU, jU) {
        if ("function" !== typeof jU && null !== jU) throw new TypeError("Super expression must either be null or a function");
        UU.prototype = Object.create(jU && jU.prototype, {
          constructor: {
            value: UU,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(UU, "prototype", {
          writable: !1
        }), jU && zU(UU, jU)
      }(jU, UU), eU = jU, (TU = [{
        key: "render",
        value: function() {
          var UU = this.props,
            jU = UU.offset,
            eU = UU.layout,
            TU = UU.width,
            uU = UU.dataKey,
            lU = UU.data,
            JU = UU.dataPointFormatter,
            WU = UU.xAxis,
            aU = UU.yAxis,
            zU = AU(UU, KU),
            fU = (0, pU.b)(zU, !1);
          "x" === this.props.direction && "number" !== WU.type && (0, FU.d)(!1);
          var tU = lU.map((function(UU) {
            var FU = JU(UU, uU),
              pU = FU.x,
              KU = FU.y,
              AU = FU.value,
              lU = FU.errorVal;
            if (!lU) return null;
            var zU, tU, HU = [];
            if (Array.isArray(lU)) {
              var DU = qU(lU, 2);
              zU = DU[0], tU = DU[1]
            } else zU = tU = lU;
            if ("vertical" === eU) {
              var RU = WU.scale,
                LU = KU + jU,
                SU = LU + TU,
                cU = LU - TU,
                NU = RU(AU - zU),
                XU = RU(AU + tU);
              HU.push({
                x1: XU,
                y1: SU,
                x2: XU,
                y2: cU
              }), HU.push({
                x1: NU,
                y1: LU,
                x2: XU,
                y2: LU
              }), HU.push({
                x1: NU,
                y1: SU,
                x2: NU,
                y2: cU
              })
            } else if ("horizontal" === eU) {
              var oU = aU.scale,
                EU = pU + jU,
                BU = EU - TU,
                ZU = EU + TU,
                rU = oU(AU - zU),
                YU = oU(AU + tU);
              HU.push({
                x1: BU,
                y1: YU,
                x2: ZU,
                y2: YU
              }), HU.push({
                x1: EU,
                y1: rU,
                x2: EU,
                y2: YU
              }), HU.push({
                x1: BU,
                y1: rU,
                x2: ZU,
                y2: rU
              })
            }
            return nU.createElement(OU.c, wU({
              className: "recharts-errorBar",
              key: "bar-".concat(HU.map((function(UU) {
                return "".concat(UU.x1, "-").concat(UU.x2, "-").concat(UU.y1, "-").concat(UU.y2)
              })))
            }, fU), HU.map((function(UU) {
              return nU.createElement("line", wU({}, UU, {
                key: "line-".concat(UU.x1, "-").concat(UU.x2, "-").concat(UU.y1, "-").concat(UU.y2)
              }))
            })))
          }));
          return nU.createElement(OU.c, {
            className: "recharts-errorBars"
          }, tU)
        }
      }]) && lU(eU.prototype, TU), uU && lU(eU, uU), Object.defineProperty(eU, "prototype", {
        writable: !1
      }), eU;
      var eU, TU, uU
    }(nU.Component);
    fU(HU, "defaultProps", {
      stroke: "black",
      strokeWidth: 1.5,
      width: 5,
      offset: 0,
      layout: "horizontal"
    }), fU(HU, "displayName", "ErrorBar")
  },
  9677: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => VU
    });
    var nU = eU(70),
      FU = eU(9390),
      OU = eU(8476),
      pU = eU.n(OU),
      KU = eU(8643),
      TU = eU.n(KU),
      wU = eU(9490),
      qU = eU.n(wU),
      uU = eU(8283),
      AU = eU(9662),
      lU = eU(9379),
      JU = eU(9242),
      WU = eU(9564),
      aU = eU(9498),
      zU = eU(8368),
      fU = eU(8654),
      tU = eU(9255),
      HU = eU(9417),
      DU = ["type", "layout", "connectNulls", "ref"],
      RU = ["key"];

    function LU(UU) {
      return LU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, LU(UU)
    }

    function SU(UU, jU) {
      if (null == UU) return {};
      var eU, nU, FU = function(UU, jU) {
        if (null == UU) return {};
        var eU = {};
        for (var nU in UU)
          if (Object.prototype.hasOwnProperty.call(UU, nU)) {
            if (jU.indexOf(nU) >= 0) continue;
            eU[nU] = UU[nU]
          } return eU
      }(UU, jU);
      if (Object.getOwnPropertySymbols) {
        var OU = Object.getOwnPropertySymbols(UU);
        for (nU = 0; nU < OU.length; nU++) eU = OU[nU], jU.indexOf(eU) >= 0 || Object.prototype.propertyIsEnumerable.call(UU, eU) && (FU[eU] = UU[eU])
      }
      return FU
    }

    function cU() {
      return cU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var jU = 1; jU < arguments.length; jU++) {
          var eU = arguments[jU];
          for (var nU in eU) Object.prototype.hasOwnProperty.call(eU, nU) && (UU[nU] = eU[nU])
        }
        return UU
      }, cU.apply(this, arguments)
    }

    function NU(UU, jU) {
      var eU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var nU = Object.getOwnPropertySymbols(UU);
        jU && (nU = nU.filter((function(jU) {
          return Object.getOwnPropertyDescriptor(UU, jU).enumerable
        }))), eU.push.apply(eU, nU)
      }
      return eU
    }

    function XU(UU) {
      for (var jU = 1; jU < arguments.length; jU++) {
        var eU = null != arguments[jU] ? arguments[jU] : {};
        jU % 2 ? NU(Object(eU), !0).forEach((function(jU) {
          GU(UU, jU, eU[jU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(eU)) : NU(Object(eU)).forEach((function(jU) {
          Object.defineProperty(UU, jU, Object.getOwnPropertyDescriptor(eU, jU))
        }))
      }
      return UU
    }

    function oU(UU) {
      return function(UU) {
        if (Array.isArray(UU)) return EU(UU)
      }(UU) || function(UU) {
        if ("undefined" !== typeof Symbol && null != UU[Symbol.iterator] || null != UU["@@iterator"]) return Array.from(UU)
      }(UU) || function(UU, jU) {
        if (!UU) return;
        if ("string" === typeof UU) return EU(UU, jU);
        var eU = Object.prototype.toString.call(UU).slice(8, -1);
        "Object" === eU && UU.constructor && (eU = UU.constructor.name);
        if ("Map" === eU || "Set" === eU) return Array.from(UU);
        if ("Arguments" === eU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eU)) return EU(UU, jU)
      }(UU) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function EU(UU, jU) {
      (null == jU || jU > UU.length) && (jU = UU.length);
      for (var eU = 0, nU = new Array(jU); eU < jU; eU++) nU[eU] = UU[eU];
      return nU
    }

    function BU(UU, jU) {
      for (var eU = 0; eU < jU.length; eU++) {
        var nU = jU[eU];
        nU.enumerable = nU.enumerable || !1, nU.configurable = !0, "value" in nU && (nU.writable = !0), Object.defineProperty(UU, hU(nU.key), nU)
      }
    }

    function ZU(UU, jU, eU) {
      return jU = YU(jU),
        function(UU, jU) {
          if (jU && ("object" === LU(jU) || "function" === typeof jU)) return jU;
          if (void 0 !== jU) throw new TypeError("Derived constructors may only return object or undefined");
          return function(UU) {
            if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return UU
          }(UU)
        }(UU, rU() ? Reflect.construct(jU, eU || [], YU(UU).constructor) : jU.apply(UU, eU))
    }

    function rU() {
      try {
        var UU = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (UU) {}
      return (rU = function() {
        return !!UU
      })()
    }

    function YU(UU) {
      return YU = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(UU) {
        return UU.__proto__ || Object.getPrototypeOf(UU)
      }, YU(UU)
    }

    function IU(UU, jU) {
      return IU = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(UU, jU) {
        return UU.__proto__ = jU, UU
      }, IU(UU, jU)
    }

    function GU(UU, jU, eU) {
      return (jU = hU(jU)) in UU ? Object.defineProperty(UU, jU, {
        value: eU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[jU] = eU, UU
    }

    function hU(UU) {
      var jU = function(UU, jU) {
        if ("object" != LU(UU) || !UU) return UU;
        var eU = UU[Symbol.toPrimitive];
        if (void 0 !== eU) {
          var nU = eU.call(UU, jU || "default");
          if ("object" != LU(nU)) return nU;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === jU ? String : Number)(UU)
      }(UU, "string");
      return "symbol" == LU(jU) ? jU : jU + ""
    }
    var VU = function(UU) {
      function jU() {
        var UU;
        ! function(UU, jU) {
          if (!(UU instanceof jU)) throw new TypeError("Cannot call a class as a function")
        }(this, jU);
        for (var eU = arguments.length, nU = new Array(eU), FU = 0; FU < eU; FU++) nU[FU] = arguments[FU];
        return GU(UU = ZU(this, jU, [].concat(nU)), "state", {
          isAnimationFinished: !0,
          totalLength: 0
        }), GU(UU, "generateSimpleStrokeDasharray", (function(UU, jU) {
          return "".concat(jU, "px ").concat(UU - jU, "px")
        })), GU(UU, "getStrokeDasharray", (function(eU, nU, FU) {
          var OU = FU.reduce((function(UU, jU) {
            return UU + jU
          }));
          if (!OU) return UU.generateSimpleStrokeDasharray(nU, eU);
          for (var pU = Math.floor(eU / OU), KU = eU % OU, TU = nU - eU, wU = [], qU = 0, uU = 0; qU < FU.length; uU += FU[qU], ++qU)
            if (uU + FU[qU] > KU) {
              wU = [].concat(oU(FU.slice(0, qU)), [KU - uU]);
              break
            } var AU = wU.length % 2 === 0 ? [0, TU] : [TU];
          return [].concat(oU(jU.repeat(FU, pU)), oU(wU), AU).map((function(UU) {
            return "".concat(UU, "px")
          })).join(", ")
        })), GU(UU, "id", (0, zU.H)("recharts-line-")), GU(UU, "pathRef", (function(jU) {
          UU.mainCurve = jU
        })), GU(UU, "handleAnimationEnd", (function() {
          UU.setState({
            isAnimationFinished: !0
          }), UU.props.onAnimationEnd && UU.props.onAnimationEnd()
        })), GU(UU, "handleAnimationStart", (function() {
          UU.setState({
            isAnimationFinished: !1
          }), UU.props.onAnimationStart && UU.props.onAnimationStart()
        })), UU
      }
      return function(UU, jU) {
        if ("function" !== typeof jU && null !== jU) throw new TypeError("Super expression must either be null or a function");
        UU.prototype = Object.create(jU && jU.prototype, {
          constructor: {
            value: UU,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(UU, "prototype", {
          writable: !1
        }), jU && IU(UU, jU)
      }(jU, UU), eU = jU, OU = [{
        key: "componentDidMount",
        value: function() {
          if (this.props.isAnimationActive) {
            var UU = this.getTotalLength();
            this.setState({
              totalLength: UU
            })
          }
        }
      }, {
        key: "componentDidUpdate",
        value: function() {
          if (this.props.isAnimationActive) {
            var UU = this.getTotalLength();
            UU !== this.state.totalLength && this.setState({
              totalLength: UU
            })
          }
        }
      }, {
        key: "getTotalLength",
        value: function() {
          var UU = this.mainCurve;
          try {
            return UU && UU.getTotalLength && UU.getTotalLength() || 0
          } catch (jU) {
            return 0
          }
        }
      }, {
        key: "renderErrorBar",
        value: function(UU, jU) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var eU = this.props,
            FU = eU.points,
            OU = eU.xAxis,
            pU = eU.yAxis,
            KU = eU.layout,
            TU = eU.children,
            wU = (0, fU.f)(TU, aU.b);
          if (!wU) return null;
          var qU = function(UU, jU) {
              return {
                x: UU.x,
                y: UU.y,
                value: UU.value,
                errorVal: (0, HU.bb)(UU.payload, jU)
              }
            },
            uU = {
              clipPath: UU ? "url(#clipPath-".concat(jU, ")") : null
            };
          return nU.createElement(JU.c, uU, wU.map((function(UU) {
            return nU.cloneElement(UU, {
              key: "bar-".concat(UU.props.dataKey),
              data: FU,
              xAxis: OU,
              yAxis: pU,
              layout: KU,
              dataPointFormatter: qU
            })
          })))
        }
      }, {
        key: "renderDots",
        value: function(UU, eU, FU) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var OU = this.props,
            pU = OU.dot,
            KU = OU.points,
            TU = OU.dataKey,
            wU = (0, fU.b)(this.props, !1),
            qU = (0, fU.b)(pU, !0),
            uU = KU.map((function(UU, eU) {
              var nU = XU(XU(XU({
                key: "dot-".concat(eU),
                r: 3
              }, wU), qU), {}, {
                index: eU,
                cx: UU.x,
                cy: UU.y,
                value: UU.value,
                dataKey: TU,
                payload: UU.payload,
                points: KU
              });
              return jU.renderDotItem(pU, nU)
            })),
            AU = {
              clipPath: UU ? "url(#clipPath-".concat(eU ? "" : "dots-").concat(FU, ")") : null
            };
          return nU.createElement(JU.c, cU({
            className: "recharts-line-dots",
            key: "dots"
          }, AU), uU)
        }
      }, {
        key: "renderCurveStatically",
        value: function(UU, jU, eU, FU) {
          var OU = this.props,
            pU = OU.type,
            KU = OU.layout,
            TU = OU.connectNulls,
            wU = (OU.ref, SU(OU, DU)),
            qU = XU(XU(XU({}, (0, fU.b)(wU, !0)), {}, {
              fill: "none",
              className: "recharts-line-curve",
              clipPath: jU ? "url(#clipPath-".concat(eU, ")") : null,
              points: UU
            }, FU), {}, {
              type: pU,
              layout: KU,
              connectNulls: TU
            });
          return nU.createElement(AU.c, cU({}, qU, {
            pathRef: this.pathRef
          }))
        }
      }, {
        key: "renderCurveWithAnimation",
        value: function(UU, jU) {
          var eU = this,
            OU = this.props,
            pU = OU.points,
            KU = OU.strokeDasharray,
            TU = OU.isAnimationActive,
            wU = OU.animationBegin,
            qU = OU.animationDuration,
            uU = OU.animationEasing,
            AU = OU.animationId,
            lU = OU.animateNewValues,
            JU = OU.width,
            WU = OU.height,
            aU = this.state,
            fU = aU.prevPoints,
            tU = aU.totalLength;
          return nU.createElement(FU.d, {
            Bu: wU,
            duration: qU,
            isActive: TU,
            easing: uU,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "line-".concat(AU),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(nU) {
            var FU = nU.t;
            if (fU) {
              var OU = fU.length / pU.length,
                TU = pU.map((function(UU, jU) {
                  var eU = Math.floor(jU * OU);
                  if (fU[eU]) {
                    var nU = fU[eU],
                      pU = (0, zU.r)(nU.x, UU.x),
                      KU = (0, zU.r)(nU.y, UU.y);
                    return XU(XU({}, UU), {}, {
                      x: pU(FU),
                      y: KU(FU)
                    })
                  }
                  if (lU) {
                    var TU = (0, zU.r)(2 * JU, UU.x),
                      wU = (0, zU.r)(WU / 2, UU.y);
                    return XU(XU({}, UU), {}, {
                      x: TU(FU),
                      y: wU(FU)
                    })
                  }
                  return XU(XU({}, UU), {}, {
                    x: UU.x,
                    y: UU.y
                  })
                }));
              return eU.renderCurveStatically(TU, UU, jU)
            }
            var wU, qU = (0, zU.r)(0, tU)(FU);
            if (KU) {
              var uU = "".concat(KU).split(/[,\s]+/gim).map((function(UU) {
                return parseFloat(UU)
              }));
              wU = eU.getStrokeDasharray(qU, tU, uU)
            } else wU = eU.generateSimpleStrokeDasharray(tU, qU);
            return eU.renderCurveStatically(pU, UU, jU, {
              strokeDasharray: wU
            })
          }))
        }
      }, {
        key: "renderCurve",
        value: function(UU, jU) {
          var eU = this.props,
            nU = eU.points,
            FU = eU.isAnimationActive,
            OU = this.state,
            pU = OU.prevPoints,
            KU = OU.totalLength;
          return FU && nU && nU.length && (!pU && KU > 0 || !qU()(pU, nU)) ? this.renderCurveWithAnimation(UU, jU) : this.renderCurveStatically(nU, UU, jU)
        }
      }, {
        key: "render",
        value: function() {
          var UU, jU = this.props,
            eU = jU.hide,
            FU = jU.dot,
            OU = jU.points,
            pU = jU.className,
            KU = jU.xAxis,
            wU = jU.yAxis,
            qU = jU.top,
            AU = jU.left,
            lU = jU.width,
            aU = jU.height,
            zU = jU.isAnimationActive,
            tU = jU.id;
          if (eU || !OU || !OU.length) return null;
          var HU = this.state.isAnimationFinished,
            DU = 1 === OU.length,
            RU = (0, uU.e)("recharts-line", pU),
            LU = KU && KU.allowDataOverflow,
            SU = wU && wU.allowDataOverflow,
            cU = LU || SU,
            NU = TU()(tU) ? this.id : tU,
            XU = null !== (UU = (0, fU.b)(FU, !1)) && void 0 !== UU ? UU : {
              r: 3,
              strokeWidth: 2
            },
            oU = XU.r,
            EU = void 0 === oU ? 3 : oU,
            BU = XU.strokeWidth,
            ZU = void 0 === BU ? 2 : BU,
            rU = ((0, fU.r)(FU) ? FU : {}).clipDot,
            YU = void 0 === rU || rU,
            IU = 2 * EU + ZU;
          return nU.createElement(JU.c, {
            className: RU
          }, LU || SU ? nU.createElement("defs", null, nU.createElement("clipPath", {
            id: "clipPath-".concat(NU)
          }, nU.createElement("rect", {
            x: LU ? AU : AU - lU / 2,
            y: SU ? qU : qU - aU / 2,
            width: LU ? lU : 2 * lU,
            height: SU ? aU : 2 * aU
          })), !YU && nU.createElement("clipPath", {
            id: "clipPath-dots-".concat(NU)
          }, nU.createElement("rect", {
            x: AU - IU / 2,
            y: qU - IU / 2,
            width: lU + IU,
            height: aU + IU
          }))) : null, !DU && this.renderCurve(cU, NU), this.renderErrorBar(cU, NU), (DU || FU) && this.renderDots(cU, YU, NU), (!zU || HU) && WU.c.renderCallByParent(this.props, OU))
        }
      }], KU = [{
        key: "getDerivedStateFromProps",
        value: function(UU, jU) {
          return UU.animationId !== jU.prevAnimationId ? {
            prevAnimationId: UU.animationId,
            curPoints: UU.points,
            prevPoints: jU.curPoints
          } : UU.points !== jU.curPoints ? {
            curPoints: UU.points
          } : null
        }
      }, {
        key: "repeat",
        value: function(UU, jU) {
          for (var eU = UU.length % 2 !== 0 ? [].concat(oU(UU), [0]) : UU, nU = [], FU = 0; FU < jU; ++FU) nU = [].concat(oU(nU), oU(eU));
          return nU
        }
      }, {
        key: "renderDotItem",
        value: function(UU, jU) {
          var eU;
          if (nU.isValidElement(UU)) eU = nU.cloneElement(UU, jU);
          else if (pU()(UU)) eU = UU(jU);
          else {
            var FU = jU.key,
              OU = SU(jU, RU),
              KU = (0, uU.e)("recharts-line-dot", "boolean" !== typeof UU ? UU.className : "");
            eU = nU.createElement(lU.c, cU({
              key: FU
            }, OU, {
              className: KU
            }))
          }
          return eU
        }
      }], OU && BU(eU.prototype, OU), KU && BU(eU, KU), Object.defineProperty(eU, "prototype", {
        writable: !1
      }), eU;
      var eU, OU, KU
    }(nU.PureComponent);
    GU(VU, "displayName", "Line"), GU(VU, "defaultProps", {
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
      isAnimationActive: !tU.b.isSsr,
      animateNewValues: !0,
      animationBegin: 0,
      animationDuration: 1500,
      animationEasing: "ease",
      hide: !1,
      label: !1
    }), GU(VU, "getComposedData", (function(UU) {
      var jU = UU.props,
        eU = UU.xAxis,
        nU = UU.yAxis,
        FU = UU.xAxisTicks,
        OU = UU.yAxisTicks,
        pU = UU.dataKey,
        KU = UU.bandSize,
        wU = UU.displayedData,
        qU = UU.offset,
        uU = jU.layout;
      return XU({
        points: wU.map((function(UU, jU) {
          var wU = (0, HU.bb)(UU, pU);
          return "horizontal" === uU ? {
            x: (0, HU.y)({
              axis: eU,
              ticks: FU,
              bandSize: KU,
              entry: UU,
              index: jU
            }),
            y: TU()(wU) ? null : nU.scale(wU),
            value: wU,
            payload: UU
          } : {
            x: TU()(wU) ? null : eU.scale(wU),
            y: (0, HU.y)({
              axis: nU,
              ticks: OU,
              bandSize: KU,
              entry: UU,
              index: jU
            }),
            value: wU,
            payload: UU
          }
        })),
        layout: uU
      }, qU)
    }))
  },
  9604: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => ZU
    });
    var nU = eU(70),
      FU = eU(8476),
      OU = eU.n(FU),
      pU = eU(9612),
      KU = eU.n(pU),
      TU = eU(8283),
      wU = eU(9242),
      qU = eU(9510),
      uU = eU(9517),
      AU = eU(8368),
      lU = eU(9522),
      JU = eU(8651),
      WU = eU(8654),
      aU = eU(9620);

    function zU(UU) {
      return zU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, zU(UU)
    }

    function fU(UU, jU) {
      for (var eU = 0; eU < jU.length; eU++) {
        var nU = jU[eU];
        nU.enumerable = nU.enumerable || !1, nU.configurable = !0, "value" in nU && (nU.writable = !0), Object.defineProperty(UU, NU(nU.key), nU)
      }
    }

    function tU(UU, jU, eU) {
      return jU = DU(jU),
        function(UU, jU) {
          if (jU && ("object" === zU(jU) || "function" === typeof jU)) return jU;
          if (void 0 !== jU) throw new TypeError("Derived constructors may only return object or undefined");
          return function(UU) {
            if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return UU
          }(UU)
        }(UU, HU() ? Reflect.construct(jU, eU || [], DU(UU).constructor) : jU.apply(UU, eU))
    }

    function HU() {
      try {
        var UU = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (UU) {}
      return (HU = function() {
        return !!UU
      })()
    }

    function DU(UU) {
      return DU = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(UU) {
        return UU.__proto__ || Object.getPrototypeOf(UU)
      }, DU(UU)
    }

    function RU(UU, jU) {
      return RU = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(UU, jU) {
        return UU.__proto__ = jU, UU
      }, RU(UU, jU)
    }

    function LU(UU, jU) {
      var eU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var nU = Object.getOwnPropertySymbols(UU);
        jU && (nU = nU.filter((function(jU) {
          return Object.getOwnPropertyDescriptor(UU, jU).enumerable
        }))), eU.push.apply(eU, nU)
      }
      return eU
    }

    function SU(UU) {
      for (var jU = 1; jU < arguments.length; jU++) {
        var eU = null != arguments[jU] ? arguments[jU] : {};
        jU % 2 ? LU(Object(eU), !0).forEach((function(jU) {
          cU(UU, jU, eU[jU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(eU)) : LU(Object(eU)).forEach((function(jU) {
          Object.defineProperty(UU, jU, Object.getOwnPropertyDescriptor(eU, jU))
        }))
      }
      return UU
    }

    function cU(UU, jU, eU) {
      return (jU = NU(jU)) in UU ? Object.defineProperty(UU, jU, {
        value: eU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[jU] = eU, UU
    }

    function NU(UU) {
      var jU = function(UU, jU) {
        if ("object" != zU(UU) || !UU) return UU;
        var eU = UU[Symbol.toPrimitive];
        if (void 0 !== eU) {
          var nU = eU.call(UU, jU || "default");
          if ("object" != zU(nU)) return nU;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === jU ? String : Number)(UU)
      }(UU, "string");
      return "symbol" == zU(jU) ? jU : jU + ""
    }

    function XU(UU, jU) {
      return function(UU) {
        if (Array.isArray(UU)) return UU
      }(UU) || function(UU, jU) {
        var eU = null == UU ? null : "undefined" != typeof Symbol && UU[Symbol.iterator] || UU["@@iterator"];
        if (null != eU) {
          var nU, FU, OU, pU, KU = [],
            TU = !0,
            wU = !1;
          try {
            if (OU = (eU = eU.call(UU)).next, 0 === jU) {
              if (Object(eU) !== eU) return;
              TU = !1
            } else
              for (; !(TU = (nU = OU.call(eU)).done) && (KU.push(nU.value), KU.length !== jU); TU = !0);
          } catch (UU) {
            wU = !0, FU = UU
          } finally {
            try {
              if (!TU && null != eU.return && (pU = eU.return(), Object(pU) !== pU)) return
            } finally {
              if (wU) throw FU
            }
          }
          return KU
        }
      }(UU, jU) || function(UU, jU) {
        if (!UU) return;
        if ("string" === typeof UU) return oU(UU, jU);
        var eU = Object.prototype.toString.call(UU).slice(8, -1);
        "Object" === eU && UU.constructor && (eU = UU.constructor.name);
        if ("Map" === eU || "Set" === eU) return Array.from(UU);
        if ("Arguments" === eU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eU)) return oU(UU, jU)
      }(UU, jU) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function oU(UU, jU) {
      (null == jU || jU > UU.length) && (jU = UU.length);
      for (var eU = 0, nU = new Array(jU); eU < jU; eU++) nU[eU] = UU[eU];
      return nU
    }

    function EU() {
      return EU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var jU = 1; jU < arguments.length; jU++) {
          var eU = arguments[jU];
          for (var nU in eU) Object.prototype.hasOwnProperty.call(eU, nU) && (UU[nU] = eU[nU])
        }
        return UU
      }, EU.apply(this, arguments)
    }

    function BU(UU) {
      var jU = UU.x,
        eU = UU.y,
        FU = UU.segment,
        pU = UU.xAxisId,
        zU = UU.yAxisId,
        fU = UU.shape,
        tU = UU.className,
        HU = UU.alwaysShow,
        DU = (0, aU.o)(),
        RU = (0, aU.x)(pU),
        LU = (0, aU.y)(zU),
        cU = (0, aU.v)();
      if (!DU || !cU) return null;
      (0, JU.d)(void 0 === HU, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.');
      var NU = function(UU, jU, eU, nU, FU, OU, pU, TU, wU) {
        var qU = FU.x,
          AU = FU.y,
          lU = FU.width,
          JU = FU.height;
        if (eU) {
          var WU = wU.y,
            aU = UU.y.apply(WU, {
              position: OU
            });
          if ((0, uU.e)(wU, "discard") && !UU.y.isInRange(aU)) return null;
          var zU = [{
            x: qU + lU,
            y: aU
          }, {
            x: qU,
            y: aU
          }];
          return "left" === TU ? zU.reverse() : zU
        }
        if (jU) {
          var fU = wU.x,
            tU = UU.x.apply(fU, {
              position: OU
            });
          if ((0, uU.e)(wU, "discard") && !UU.x.isInRange(tU)) return null;
          var HU = [{
            x: tU,
            y: AU + JU
          }, {
            x: tU,
            y: AU
          }];
          return "top" === pU ? HU.reverse() : HU
        }
        if (nU) {
          var DU = wU.segment.map((function(jU) {
            return UU.apply(jU, {
              position: OU
            })
          }));
          return (0, uU.e)(wU, "discard") && KU()(DU, (function(jU) {
            return !UU.isInRange(jU)
          })) ? null : DU
        }
        return null
      }((0, lU.e)({
        x: RU.scale,
        y: LU.scale
      }), (0, AU.y)(jU), (0, AU.y)(eU), FU && 2 === FU.length, cU, UU.position, RU.orientation, LU.orientation, UU);
      if (!NU) return null;
      var oU = XU(NU, 2),
        BU = oU[0],
        ZU = BU.x,
        rU = BU.y,
        YU = oU[1],
        IU = YU.x,
        GU = YU.y,
        hU = SU(SU({
          clipPath: (0, uU.e)(UU, "hidden") ? "url(#".concat(DU, ")") : void 0
        }, (0, WU.b)(UU, !0)), {}, {
          x1: ZU,
          y1: rU,
          x2: IU,
          y2: GU
        });
      return nU.createElement(wU.c, {
        className: (0, TU.e)("recharts-reference-line", tU)
      }, function(UU, jU) {
        return nU.isValidElement(UU) ? nU.cloneElement(UU, jU) : OU()(UU) ? UU(jU) : nU.createElement("line", EU({}, jU, {
          className: "recharts-reference-line-line"
        }))
      }(fU, hU), qU.b.renderCallByParent(UU, (0, lU.k)({
        x1: ZU,
        y1: rU,
        x2: IU,
        y2: GU
      })))
    }
    var ZU = function(UU) {
      function jU() {
        return function(UU, jU) {
          if (!(UU instanceof jU)) throw new TypeError("Cannot call a class as a function")
        }(this, jU), tU(this, jU, arguments)
      }
      return function(UU, jU) {
        if ("function" !== typeof jU && null !== jU) throw new TypeError("Super expression must either be null or a function");
        UU.prototype = Object.create(jU && jU.prototype, {
          constructor: {
            value: UU,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(UU, "prototype", {
          writable: !1
        }), jU && RU(UU, jU)
      }(jU, UU), eU = jU, (FU = [{
        key: "render",
        value: function() {
          return nU.createElement(BU, this.props)
        }
      }]) && fU(eU.prototype, FU), OU && fU(eU, OU), Object.defineProperty(eU, "prototype", {
        writable: !1
      }), eU;
      var eU, FU, OU
    }(nU.Component);
    cU(ZU, "displayName", "ReferenceLine"), cU(ZU, "defaultProps", {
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
  9681: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => fU
    });
    var nU = eU(70),
      FU = eU(8283),
      OU = eU(9620),
      pU = eU(9689),
      KU = eU(9417);

    function TU(UU) {
      return TU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, TU(UU)
    }

    function wU(UU, jU) {
      for (var eU = 0; eU < jU.length; eU++) {
        var nU = jU[eU];
        nU.enumerable = nU.enumerable || !1, nU.configurable = !0, "value" in nU && (nU.writable = !0), Object.defineProperty(UU, WU(nU.key), nU)
      }
    }

    function qU(UU, jU, eU) {
      return jU = AU(jU),
        function(UU, jU) {
          if (jU && ("object" === TU(jU) || "function" === typeof jU)) return jU;
          if (void 0 !== jU) throw new TypeError("Derived constructors may only return object or undefined");
          return function(UU) {
            if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return UU
          }(UU)
        }(UU, uU() ? Reflect.construct(jU, eU || [], AU(UU).constructor) : jU.apply(UU, eU))
    }

    function uU() {
      try {
        var UU = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (UU) {}
      return (uU = function() {
        return !!UU
      })()
    }

    function AU(UU) {
      return AU = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(UU) {
        return UU.__proto__ || Object.getPrototypeOf(UU)
      }, AU(UU)
    }

    function lU(UU, jU) {
      return lU = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(UU, jU) {
        return UU.__proto__ = jU, UU
      }, lU(UU, jU)
    }

    function JU(UU, jU, eU) {
      return (jU = WU(jU)) in UU ? Object.defineProperty(UU, jU, {
        value: eU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[jU] = eU, UU
    }

    function WU(UU) {
      var jU = function(UU, jU) {
        if ("object" != TU(UU) || !UU) return UU;
        var eU = UU[Symbol.toPrimitive];
        if (void 0 !== eU) {
          var nU = eU.call(UU, jU || "default");
          if ("object" != TU(nU)) return nU;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === jU ? String : Number)(UU)
      }(UU, "string");
      return "symbol" == TU(jU) ? jU : jU + ""
    }

    function aU() {
      return aU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var jU = 1; jU < arguments.length; jU++) {
          var eU = arguments[jU];
          for (var nU in eU) Object.prototype.hasOwnProperty.call(eU, nU) && (UU[nU] = eU[nU])
        }
        return UU
      }, aU.apply(this, arguments)
    }

    function zU(UU) {
      var jU = UU.xAxisId,
        eU = (0, OU.l)(),
        TU = (0, OU.h)(),
        wU = (0, OU.x)(jU);
      return null == wU ? null : nU.createElement(pU.e, aU({}, wU, {
        className: (0, FU.e)("recharts-".concat(wU.axisType, " ").concat(wU.axisType), wU.className),
        viewBox: {
          x: 0,
          y: 0,
          width: eU,
          height: TU
        },
        ticksGenerator: function(UU) {
          return (0, KU.X)(UU, !0)
        }
      }))
    }
    var fU = function(UU) {
      function jU() {
        return function(UU, jU) {
          if (!(UU instanceof jU)) throw new TypeError("Cannot call a class as a function")
        }(this, jU), qU(this, jU, arguments)
      }
      return function(UU, jU) {
        if ("function" !== typeof jU && null !== jU) throw new TypeError("Super expression must either be null or a function");
        UU.prototype = Object.create(jU && jU.prototype, {
          constructor: {
            value: UU,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(UU, "prototype", {
          writable: !1
        }), jU && lU(UU, jU)
      }(jU, UU), eU = jU, (FU = [{
        key: "render",
        value: function() {
          return nU.createElement(zU, this.props)
        }
      }]) && wU(eU.prototype, FU), OU && wU(eU, OU), Object.defineProperty(eU, "prototype", {
        writable: !1
      }), eU;
      var eU, FU, OU
    }(nU.Component);
    JU(fU, "displayName", "XAxis"), JU(fU, "defaultProps", {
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
  9701: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => fU
    });
    var nU = eU(70),
      FU = eU(8283),
      OU = eU(9620),
      pU = eU(9689),
      KU = eU(9417);

    function TU(UU) {
      return TU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, TU(UU)
    }

    function wU(UU, jU) {
      for (var eU = 0; eU < jU.length; eU++) {
        var nU = jU[eU];
        nU.enumerable = nU.enumerable || !1, nU.configurable = !0, "value" in nU && (nU.writable = !0), Object.defineProperty(UU, WU(nU.key), nU)
      }
    }

    function qU(UU, jU, eU) {
      return jU = AU(jU),
        function(UU, jU) {
          if (jU && ("object" === TU(jU) || "function" === typeof jU)) return jU;
          if (void 0 !== jU) throw new TypeError("Derived constructors may only return object or undefined");
          return function(UU) {
            if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return UU
          }(UU)
        }(UU, uU() ? Reflect.construct(jU, eU || [], AU(UU).constructor) : jU.apply(UU, eU))
    }

    function uU() {
      try {
        var UU = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (UU) {}
      return (uU = function() {
        return !!UU
      })()
    }

    function AU(UU) {
      return AU = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(UU) {
        return UU.__proto__ || Object.getPrototypeOf(UU)
      }, AU(UU)
    }

    function lU(UU, jU) {
      return lU = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(UU, jU) {
        return UU.__proto__ = jU, UU
      }, lU(UU, jU)
    }

    function JU(UU, jU, eU) {
      return (jU = WU(jU)) in UU ? Object.defineProperty(UU, jU, {
        value: eU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[jU] = eU, UU
    }

    function WU(UU) {
      var jU = function(UU, jU) {
        if ("object" != TU(UU) || !UU) return UU;
        var eU = UU[Symbol.toPrimitive];
        if (void 0 !== eU) {
          var nU = eU.call(UU, jU || "default");
          if ("object" != TU(nU)) return nU;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === jU ? String : Number)(UU)
      }(UU, "string");
      return "symbol" == TU(jU) ? jU : jU + ""
    }

    function aU() {
      return aU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var jU = 1; jU < arguments.length; jU++) {
          var eU = arguments[jU];
          for (var nU in eU) Object.prototype.hasOwnProperty.call(eU, nU) && (UU[nU] = eU[nU])
        }
        return UU
      }, aU.apply(this, arguments)
    }
    var zU = function(UU) {
        var jU = UU.yAxisId,
          eU = (0, OU.l)(),
          TU = (0, OU.h)(),
          wU = (0, OU.y)(jU);
        return null == wU ? null : nU.createElement(pU.e, aU({}, wU, {
          className: (0, FU.e)("recharts-".concat(wU.axisType, " ").concat(wU.axisType), wU.className),
          viewBox: {
            x: 0,
            y: 0,
            width: eU,
            height: TU
          },
          ticksGenerator: function(UU) {
            return (0, KU.X)(UU, !0)
          }
        }))
      },
      fU = function(UU) {
        function jU() {
          return function(UU, jU) {
            if (!(UU instanceof jU)) throw new TypeError("Cannot call a class as a function")
          }(this, jU), qU(this, jU, arguments)
        }
        return function(UU, jU) {
          if ("function" !== typeof jU && null !== jU) throw new TypeError("Super expression must either be null or a function");
          UU.prototype = Object.create(jU && jU.prototype, {
            constructor: {
              value: UU,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(UU, "prototype", {
            writable: !1
          }), jU && lU(UU, jU)
        }(jU, UU), eU = jU, (FU = [{
          key: "render",
          value: function() {
            return nU.createElement(zU, this.props)
          }
        }]) && wU(eU.prototype, FU), OU && wU(eU, OU), Object.defineProperty(eU, "prototype", {
          writable: !1
        }), eU;
        var eU, FU, OU
      }(nU.Component);
    JU(fU, "displayName", "YAxis"), JU(fU, "defaultProps", {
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
  9698: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => WU
    });
    var nU = eU(8476),
      FU = eU.n(nU),
      OU = eU(8368),
      pU = eU(9408),
      KU = eU(9255),
      TU = eU(9522);

    function wU(UU, jU, eU) {
      if (jU < 1) return [];
      if (1 === jU && void 0 === eU) return UU;
      for (var nU = [], FU = 0; FU < UU.length; FU += jU) {
        if (void 0 !== eU && !0 !== eU(UU[FU])) return;
        nU.push(UU[FU])
      }
      return nU
    }

    function qU(UU, jU, eU, nU, FU) {
      if (UU * jU < UU * nU || UU * jU > UU * FU) return !1;
      var OU = eU();
      return UU * (jU - UU * OU / 2 - nU) >= 0 && UU * (jU + UU * OU / 2 - FU) <= 0
    }

    function uU(UU) {
      return uU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, uU(UU)
    }

    function AU(UU, jU) {
      var eU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var nU = Object.getOwnPropertySymbols(UU);
        jU && (nU = nU.filter((function(jU) {
          return Object.getOwnPropertyDescriptor(UU, jU).enumerable
        }))), eU.push.apply(eU, nU)
      }
      return eU
    }

    function lU(UU) {
      for (var jU = 1; jU < arguments.length; jU++) {
        var eU = null != arguments[jU] ? arguments[jU] : {};
        jU % 2 ? AU(Object(eU), !0).forEach((function(jU) {
          JU(UU, jU, eU[jU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(eU)) : AU(Object(eU)).forEach((function(jU) {
          Object.defineProperty(UU, jU, Object.getOwnPropertyDescriptor(eU, jU))
        }))
      }
      return UU
    }

    function JU(UU, jU, eU) {
      return (jU = function(UU) {
        var jU = function(UU, jU) {
          if ("object" != uU(UU) || !UU) return UU;
          var eU = UU[Symbol.toPrimitive];
          if (void 0 !== eU) {
            var nU = eU.call(UU, jU || "default");
            if ("object" != uU(nU)) return nU;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === jU ? String : Number)(UU)
        }(UU, "string");
        return "symbol" == uU(jU) ? jU : jU + ""
      }(jU)) in UU ? Object.defineProperty(UU, jU, {
        value: eU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[jU] = eU, UU
    }

    function WU(UU, jU, eU) {
      var nU = UU.yu,
        uU = UU.ticks,
        AU = UU.viewBox,
        JU = UU.minTickGap,
        WU = UU.orientation,
        aU = UU.interval,
        zU = UU.tickFormatter,
        fU = UU.unit,
        tU = UU.angle;
      if (!uU || !uU.length || !nU) return [];
      if ((0, OU.B)(aU) || KU.b.isSsr) return function(UU, jU) {
        return wU(UU, jU + 1)
      }(uU, "number" === typeof aU && (0, OU.B)(aU) ? aU : 0);
      var HU = [],
        DU = "top" === WU || "bottom" === WU ? "width" : "height",
        RU = fU && "width" === DU ? (0, pU.f)(fU, {
          fontSize: jU,
          letterSpacing: eU
        }) : {
          width: 0,
          height: 0
        },
        LU = function(UU, nU) {
          var OU = FU()(zU) ? zU(UU.value, nU) : UU.value;
          return "width" === DU ? function(UU, jU, eU) {
            var nU = {
              width: UU.width + jU.width,
              height: UU.height + jU.height
            };
            return (0, TU.j)(nU, eU)
          }((0, pU.f)(OU, {
            fontSize: jU,
            letterSpacing: eU
          }), RU, tU) : (0, pU.f)(OU, {
            fontSize: jU,
            letterSpacing: eU
          })[DU]
        },
        SU = uU.length >= 2 ? (0, OU.E)(uU[1].coordinate - uU[0].coordinate) : 1,
        cU = function(UU, jU, eU) {
          var nU = "width" === eU,
            FU = UU.x,
            OU = UU.y,
            pU = UU.width,
            KU = UU.height;
          return 1 === jU ? {
            start: nU ? FU : OU,
            end: nU ? FU + pU : OU + KU
          } : {
            start: nU ? FU + pU : OU + KU,
            end: nU ? FU : OU
          }
        }(AU, SU, DU);
      return "equidistantPreserveStart" === aU ? function(UU, jU, eU, nU, FU) {
        for (var OU, pU = (nU || []).slice(), KU = jU.start, TU = jU.end, uU = 0, AU = 1, lU = KU, JU = function() {
            var jU = null === nU || void 0 === nU ? void 0 : nU[uU];
            if (void 0 === jU) return {
              v: wU(nU, AU)
            };
            var OU, pU = uU,
              JU = function() {
                return void 0 === OU && (OU = eU(jU, pU)), OU
              },
              WU = jU.coordinate,
              aU = 0 === uU || qU(UU, WU, JU, lU, TU);
            aU || (uU = 0, lU = KU, AU += 1), aU && (lU = WU + UU * (JU() / 2 + FU), uU += AU)
          }; AU <= pU.length;)
          if (OU = JU()) return OU.v;
        return []
      }(SU, cU, LU, uU, JU) : (HU = "preserveStart" === aU || "preserveStartEnd" === aU ? function(UU, jU, eU, nU, FU, OU) {
        var pU = (nU || []).slice(),
          KU = pU.length,
          TU = jU.start,
          wU = jU.end;
        if (OU) {
          var uU = nU[KU - 1],
            AU = eU(uU, KU - 1),
            JU = UU * (uU.coordinate + UU * AU / 2 - wU);
          pU[KU - 1] = uU = lU(lU({}, uU), {}, {
            tickCoord: JU > 0 ? uU.coordinate - JU * UU : uU.coordinate
          }), qU(UU, uU.tickCoord, (function() {
            return AU
          }), TU, wU) && (wU = uU.tickCoord - UU * (AU / 2 + FU), pU[KU - 1] = lU(lU({}, uU), {}, {
            isShow: !0
          }))
        }
        for (var WU = OU ? KU - 1 : KU, aU = function(jU) {
            var nU, OU = pU[jU],
              KU = function() {
                return void 0 === nU && (nU = eU(OU, jU)), nU
              };
            if (0 === jU) {
              var uU = UU * (OU.coordinate - UU * KU() / 2 - TU);
              pU[jU] = OU = lU(lU({}, OU), {}, {
                tickCoord: uU < 0 ? OU.coordinate - uU * UU : OU.coordinate
              })
            } else pU[jU] = OU = lU(lU({}, OU), {}, {
              tickCoord: OU.coordinate
            });
            qU(UU, OU.tickCoord, KU, TU, wU) && (TU = OU.tickCoord + UU * (KU() / 2 + FU), pU[jU] = lU(lU({}, OU), {}, {
              isShow: !0
            }))
          }, zU = 0; zU < WU; zU++) aU(zU);
        return pU
      }(SU, cU, LU, uU, JU, "preserveStartEnd" === aU) : function(UU, jU, eU, nU, FU) {
        for (var OU = (nU || []).slice(), pU = OU.length, KU = jU.start, TU = jU.end, wU = function(jU) {
            var nU, wU = OU[jU],
              uU = function() {
                return void 0 === nU && (nU = eU(wU, jU)), nU
              };
            if (jU === pU - 1) {
              var AU = UU * (wU.coordinate + UU * uU() / 2 - TU);
              OU[jU] = wU = lU(lU({}, wU), {}, {
                tickCoord: AU > 0 ? wU.coordinate - AU * UU : wU.coordinate
              })
            } else OU[jU] = wU = lU(lU({}, wU), {}, {
              tickCoord: wU.coordinate
            });
            qU(UU, wU.tickCoord, uU, KU, TU) && (TU = wU.tickCoord - UU * (uU() / 2 + FU), OU[jU] = lU(lU({}, wU), {}, {
              isShow: !0
            }))
          }, uU = pU - 1; uU >= 0; uU--) wU(uU);
        return OU
      }(SU, cU, LU, uU, JU), HU.filter((function(UU) {
        return UU.isShow
      })))
    }
  },
  9707: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => TU
    });
    var nU = eU(8687),
      FU = eU(9554),
      OU = eU(9681),
      pU = eU(9701),
      KU = eU(9522),
      TU = (0, nU.d)({
        chartName: "BarChart",
        GraphicalChild: FU.b,
        defaultTooltipEventType: "axis",
        validateTooltipEventTypes: ["axis", "item"],
        axisComponents: [{
          axisType: "xAxis",
          AxisComp: OU.e
        }, {
          axisType: "yAxis",
          AxisComp: pU.d
        }],
        formatAxisMap: KU.g
      })
  },
  8685: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => Fj
    });
    var nU = eU(8687),
      FU = eU(9669),
      OU = eU(9554),
      pU = eU(9677),
      KU = eU(70),
      TU = eU(9390),
      wU = eU(8643),
      qU = eU.n(wU),
      uU = eU(9490),
      AU = eU.n(uU),
      lU = eU(8476),
      JU = eU.n(lU),
      WU = eU(8283),
      aU = eU(9242),
      zU = eU(9564),
      fU = eU(8654),
      tU = eU(9255);

    function HU(UU) {
      return HU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, HU(UU)
    }

    function DU(UU, jU) {
      for (var eU = 0; eU < jU.length; eU++) {
        var nU = jU[eU];
        nU.enumerable = nU.enumerable || !1, nU.configurable = !0, "value" in nU && (nU.writable = !0), Object.defineProperty(UU, XU(nU.key), nU)
      }
    }

    function RU(UU, jU, eU) {
      return jU = SU(jU),
        function(UU, jU) {
          if (jU && ("object" === HU(jU) || "function" === typeof jU)) return jU;
          if (void 0 !== jU) throw new TypeError("Derived constructors may only return object or undefined");
          return function(UU) {
            if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return UU
          }(UU)
        }(UU, LU() ? Reflect.construct(jU, eU || [], SU(UU).constructor) : jU.apply(UU, eU))
    }

    function LU() {
      try {
        var UU = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (UU) {}
      return (LU = function() {
        return !!UU
      })()
    }

    function SU(UU) {
      return SU = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(UU) {
        return UU.__proto__ || Object.getPrototypeOf(UU)
      }, SU(UU)
    }

    function cU(UU, jU) {
      return cU = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(UU, jU) {
        return UU.__proto__ = jU, UU
      }, cU(UU, jU)
    }

    function NU(UU, jU, eU) {
      return (jU = XU(jU)) in UU ? Object.defineProperty(UU, jU, {
        value: eU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[jU] = eU, UU
    }

    function XU(UU) {
      var jU = function(UU, jU) {
        if ("object" != HU(UU) || !UU) return UU;
        var eU = UU[Symbol.toPrimitive];
        if (void 0 !== eU) {
          var nU = eU.call(UU, jU || "default");
          if ("object" != HU(nU)) return nU;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === jU ? String : Number)(UU)
      }(UU, "string");
      return "symbol" == HU(jU) ? jU : jU + ""
    }
    var oU = function(UU) {
      function jU() {
        return function(UU, jU) {
          if (!(UU instanceof jU)) throw new TypeError("Cannot call a class as a function")
        }(this, jU), RU(this, jU, arguments)
      }
      return function(UU, jU) {
        if ("function" !== typeof jU && null !== jU) throw new TypeError("Super expression must either be null or a function");
        UU.prototype = Object.create(jU && jU.prototype, {
          constructor: {
            value: UU,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(UU, "prototype", {
          writable: !1
        }), jU && cU(UU, jU)
      }(jU, UU), eU = jU, (nU = [{
        key: "render",
        value: function() {
          return null
        }
      }]) && DU(eU.prototype, nU), FU && DU(eU, FU), Object.defineProperty(eU, "prototype", {
        writable: !1
      }), eU;
      var eU, nU, FU
    }(KU.Component);
    NU(oU, "displayName", "ZAxis"), NU(oU, "defaultProps", {
      zAxisId: 0,
      range: [64, 64],
      scale: "auto",
      type: "number"
    });
    var EU = eU(9662),
      BU = eU(9498),
      ZU = eU(9562),
      rU = eU(8368),
      YU = eU(9417),
      IU = eU(8676),
      GU = eU(9322),
      hU = eU(9574),
      VU = ["option", "isActive"];

    function yU() {
      return yU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var jU = 1; jU < arguments.length; jU++) {
          var eU = arguments[jU];
          for (var nU in eU) Object.prototype.hasOwnProperty.call(eU, nU) && (UU[nU] = eU[nU])
        }
        return UU
      }, yU.apply(this, arguments)
    }

    function iU(UU, jU) {
      if (null == UU) return {};
      var eU, nU, FU = function(UU, jU) {
        if (null == UU) return {};
        var eU = {};
        for (var nU in UU)
          if (Object.prototype.hasOwnProperty.call(UU, nU)) {
            if (jU.indexOf(nU) >= 0) continue;
            eU[nU] = UU[nU]
          } return eU
      }(UU, jU);
      if (Object.getOwnPropertySymbols) {
        var OU = Object.getOwnPropertySymbols(UU);
        for (nU = 0; nU < OU.length; nU++) eU = OU[nU], jU.indexOf(eU) >= 0 || Object.prototype.propertyIsEnumerable.call(UU, eU) && (FU[eU] = UU[eU])
      }
      return FU
    }

    function gU(UU) {
      var jU = UU.option,
        eU = UU.isActive,
        nU = iU(UU, VU);
      return "string" === typeof jU ? KU.createElement(hU.d, yU({
        option: KU.createElement(GU.b, yU({
          type: jU
        }, nU)),
        isActive: eU,
        shapeType: "symbols"
      }, nU)) : KU.createElement(hU.d, yU({
        option: jU,
        isActive: eU,
        shapeType: "symbols"
      }, nU))
    }

    function QU(UU) {
      return QU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, QU(UU)
    }

    function CU() {
      return CU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var jU = 1; jU < arguments.length; jU++) {
          var eU = arguments[jU];
          for (var nU in eU) Object.prototype.hasOwnProperty.call(eU, nU) && (UU[nU] = eU[nU])
        }
        return UU
      }, CU.apply(this, arguments)
    }

    function mU(UU, jU) {
      var eU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var nU = Object.getOwnPropertySymbols(UU);
        jU && (nU = nU.filter((function(jU) {
          return Object.getOwnPropertyDescriptor(UU, jU).enumerable
        }))), eU.push.apply(eU, nU)
      }
      return eU
    }

    function kU(UU) {
      for (var jU = 1; jU < arguments.length; jU++) {
        var eU = null != arguments[jU] ? arguments[jU] : {};
        jU % 2 ? mU(Object(eU), !0).forEach((function(jU) {
          PU(UU, jU, eU[jU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(eU)) : mU(Object(eU)).forEach((function(jU) {
          Object.defineProperty(UU, jU, Object.getOwnPropertyDescriptor(eU, jU))
        }))
      }
      return UU
    }

    function sU(UU, jU) {
      for (var eU = 0; eU < jU.length; eU++) {
        var nU = jU[eU];
        nU.enumerable = nU.enumerable || !1, nU.configurable = !0, "value" in nU && (nU.writable = !0), Object.defineProperty(UU, dU(nU.key), nU)
      }
    }

    function bU(UU, jU, eU) {
      return jU = xU(jU),
        function(UU, jU) {
          if (jU && ("object" === QU(jU) || "function" === typeof jU)) return jU;
          if (void 0 !== jU) throw new TypeError("Derived constructors may only return object or undefined");
          return function(UU) {
            if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return UU
          }(UU)
        }(UU, MU() ? Reflect.construct(jU, eU || [], xU(UU).constructor) : jU.apply(UU, eU))
    }

    function MU() {
      try {
        var UU = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (UU) {}
      return (MU = function() {
        return !!UU
      })()
    }

    function xU(UU) {
      return xU = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(UU) {
        return UU.__proto__ || Object.getPrototypeOf(UU)
      }, xU(UU)
    }

    function vU(UU, jU) {
      return vU = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(UU, jU) {
        return UU.__proto__ = jU, UU
      }, vU(UU, jU)
    }

    function PU(UU, jU, eU) {
      return (jU = dU(jU)) in UU ? Object.defineProperty(UU, jU, {
        value: eU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[jU] = eU, UU
    }

    function dU(UU) {
      var jU = function(UU, jU) {
        if ("object" != QU(UU) || !UU) return UU;
        var eU = UU[Symbol.toPrimitive];
        if (void 0 !== eU) {
          var nU = eU.call(UU, jU || "default");
          if ("object" != QU(nU)) return nU;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === jU ? String : Number)(UU)
      }(UU, "string");
      return "symbol" == QU(jU) ? jU : jU + ""
    }
    var Uj = function(UU) {
      function jU() {
        var UU;
        ! function(UU, jU) {
          if (!(UU instanceof jU)) throw new TypeError("Cannot call a class as a function")
        }(this, jU);
        for (var eU = arguments.length, nU = new Array(eU), FU = 0; FU < eU; FU++) nU[FU] = arguments[FU];
        return PU(UU = bU(this, jU, [].concat(nU)), "state", {
          isAnimationFinished: !1
        }), PU(UU, "handleAnimationEnd", (function() {
          UU.setState({
            isAnimationFinished: !0
          })
        })), PU(UU, "handleAnimationStart", (function() {
          UU.setState({
            isAnimationFinished: !1
          })
        })), PU(UU, "id", (0, rU.H)("recharts-scatter-")), UU
      }
      return function(UU, jU) {
        if ("function" !== typeof jU && null !== jU) throw new TypeError("Super expression must either be null or a function");
        UU.prototype = Object.create(jU && jU.prototype, {
          constructor: {
            value: UU,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(UU, "prototype", {
          writable: !1
        }), jU && vU(UU, jU)
      }(jU, UU), eU = jU, nU = [{
        key: "renderSymbolsStatically",
        value: function(UU) {
          var jU = this,
            eU = this.props,
            nU = eU.shape,
            FU = eU.activeShape,
            OU = eU.activeIndex,
            pU = (0, fU.b)(this.props, !1);
          return UU.map((function(UU, eU) {
            var TU = OU === eU,
              wU = TU ? FU : nU,
              qU = kU(kU({}, pU), UU);
            return KU.createElement(aU.c, CU({
              className: "recharts-scatter-symbol",
              key: "symbol-".concat(null === UU || void 0 === UU ? void 0 : UU.cx, "-").concat(null === UU || void 0 === UU ? void 0 : UU.cy, "-").concat(null === UU || void 0 === UU ? void 0 : UU.size, "-").concat(eU)
            }, (0, IU.n)(jU.props, UU, eU), {
              role: "img"
            }), KU.createElement(gU, CU({
              option: wU,
              isActive: TU,
              key: "symbol-".concat(eU)
            }, qU)))
          }))
        }
      }, {
        key: "renderSymbolsWithAnimation",
        value: function() {
          var UU = this,
            jU = this.props,
            eU = jU.points,
            nU = jU.isAnimationActive,
            FU = jU.animationBegin,
            OU = jU.animationDuration,
            pU = jU.animationEasing,
            wU = jU.animationId,
            qU = this.state.prevPoints;
          return KU.createElement(TU.d, {
            Bu: FU,
            duration: OU,
            isActive: nU,
            easing: pU,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "pie-".concat(wU),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(jU) {
            var nU = jU.t,
              FU = eU.map((function(UU, jU) {
                var eU = qU && qU[jU];
                if (eU) {
                  var FU = (0, rU.r)(eU.cx, UU.cx),
                    OU = (0, rU.r)(eU.cy, UU.cy),
                    pU = (0, rU.r)(eU.size, UU.size);
                  return kU(kU({}, UU), {}, {
                    cx: FU(nU),
                    cy: OU(nU),
                    size: pU(nU)
                  })
                }
                var KU = (0, rU.r)(0, UU.size);
                return kU(kU({}, UU), {}, {
                  size: KU(nU)
                })
              }));
            return KU.createElement(aU.c, null, UU.renderSymbolsStatically(FU))
          }))
        }
      }, {
        key: "renderSymbols",
        value: function() {
          var UU = this.props,
            jU = UU.points,
            eU = UU.isAnimationActive,
            nU = this.state.prevPoints;
          return !(eU && jU && jU.length) || nU && AU()(nU, jU) ? this.renderSymbolsStatically(jU) : this.renderSymbolsWithAnimation()
        }
      }, {
        key: "renderErrorBar",
        value: function() {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var UU = this.props,
            jU = UU.points,
            eU = UU.xAxis,
            nU = UU.yAxis,
            FU = UU.children,
            OU = (0, fU.f)(FU, BU.b);
          return OU ? OU.map((function(UU, FU) {
            var OU = UU.props,
              pU = OU.direction,
              TU = OU.dataKey;
            return KU.cloneElement(UU, {
              key: "".concat(pU, "-").concat(TU, "-").concat(jU[FU]),
              data: jU,
              xAxis: eU,
              yAxis: nU,
              layout: "x" === pU ? "vertical" : "horizontal",
              dataPointFormatter: function(UU, jU) {
                return {
                  x: UU.cx,
                  y: UU.cy,
                  value: "x" === pU ? +UU.node.x : +UU.node.y,
                  errorVal: (0, YU.bb)(UU, jU)
                }
              }
            })
          })) : null
        }
      }, {
        key: "renderLine",
        value: function() {
          var UU, jU, eU = this.props,
            nU = eU.points,
            FU = eU.line,
            OU = eU.lineType,
            pU = eU.lineJointType,
            TU = (0, fU.b)(this.props, !1),
            wU = (0, fU.b)(FU, !1);
          if ("joint" === OU) UU = nU.map((function(UU) {
            return {
              x: UU.cx,
              y: UU.cy
            }
          }));
          else if ("fitting" === OU) {
            var qU = (0, rU.n)(nU),
              uU = qU.xmin,
              AU = qU.xmax,
              lU = qU.a,
              WU = qU.b,
              zU = function(UU) {
                return lU * UU + WU
              };
            UU = [{
              x: uU,
              y: zU(uU)
            }, {
              x: AU,
              y: zU(AU)
            }]
          }
          var tU = kU(kU(kU({}, TU), {}, {
            fill: "none",
            stroke: TU && TU.fill
          }, wU), {}, {
            points: UU
          });
          return jU = KU.isValidElement(FU) ? KU.cloneElement(FU, tU) : JU()(FU) ? FU(tU) : KU.createElement(EU.c, CU({}, tU, {
            type: pU
          })), KU.createElement(aU.c, {
            className: "recharts-scatter-line",
            key: "recharts-scatter-line"
          }, jU)
        }
      }, {
        key: "render",
        value: function() {
          var UU = this.props,
            jU = UU.hide,
            eU = UU.points,
            nU = UU.line,
            FU = UU.className,
            OU = UU.xAxis,
            pU = UU.yAxis,
            TU = UU.left,
            wU = UU.top,
            uU = UU.width,
            AU = UU.height,
            lU = UU.id,
            JU = UU.isAnimationActive;
          if (jU || !eU || !eU.length) return null;
          var fU = this.state.isAnimationFinished,
            tU = (0, WU.e)("recharts-scatter", FU),
            HU = OU && OU.allowDataOverflow,
            DU = pU && pU.allowDataOverflow,
            RU = HU || DU,
            LU = qU()(lU) ? this.id : lU;
          return KU.createElement(aU.c, {
            className: tU,
            clipPath: RU ? "url(#clipPath-".concat(LU, ")") : null
          }, HU || DU ? KU.createElement("defs", null, KU.createElement("clipPath", {
            id: "clipPath-".concat(LU)
          }, KU.createElement("rect", {
            x: HU ? TU : TU - uU / 2,
            y: DU ? wU : wU - AU / 2,
            width: HU ? uU : 2 * uU,
            height: DU ? AU : 2 * AU
          }))) : null, nU && this.renderLine(), this.renderErrorBar(), KU.createElement(aU.c, {
            key: "recharts-scatter-symbols"
          }, this.renderSymbols()), (!JU || fU) && zU.c.renderCallByParent(this.props, eU))
        }
      }], FU = [{
        key: "getDerivedStateFromProps",
        value: function(UU, jU) {
          return UU.animationId !== jU.prevAnimationId ? {
            prevAnimationId: UU.animationId,
            curPoints: UU.points,
            prevPoints: jU.curPoints
          } : UU.points !== jU.curPoints ? {
            curPoints: UU.points
          } : null
        }
      }], nU && sU(eU.prototype, nU), FU && sU(eU, FU), Object.defineProperty(eU, "prototype", {
        writable: !1
      }), eU;
      var eU, nU, FU
    }(KU.PureComponent);
    PU(Uj, "displayName", "Scatter"), PU(Uj, "defaultProps", {
      xAxisId: 0,
      yAxisId: 0,
      zAxisId: 0,
      legendType: "circle",
      lineType: "joint",
      lineJointType: "linear",
      data: [],
      shape: "circle",
      hide: !1,
      isAnimationActive: !tU.b.isSsr,
      animationBegin: 0,
      animationDuration: 400,
      animationEasing: "linear"
    }), PU(Uj, "getComposedData", (function(UU) {
      var jU = UU.xAxis,
        eU = UU.yAxis,
        nU = UU.zAxis,
        FU = UU.item,
        OU = UU.displayedData,
        pU = UU.xAxisTicks,
        KU = UU.yAxisTicks,
        TU = UU.offset,
        wU = FU.props.tooltipType,
        uU = (0, fU.f)(FU.props.children, ZU.b),
        AU = qU()(jU.dataKey) ? FU.props.dataKey : jU.dataKey,
        lU = qU()(eU.dataKey) ? FU.props.dataKey : eU.dataKey,
        JU = nU && nU.dataKey,
        WU = nU ? nU.range : oU.defaultProps.range,
        aU = WU && WU[0],
        zU = jU.scale.bandwidth ? jU.scale.bandwidth() : 0,
        tU = eU.scale.bandwidth ? eU.scale.bandwidth() : 0,
        HU = OU.map((function(UU, OU) {
          var TU = (0, YU.bb)(UU, AU),
            WU = (0, YU.bb)(UU, lU),
            fU = !qU()(JU) && (0, YU.bb)(UU, JU) || "-",
            HU = [{
              name: qU()(jU.dataKey) ? FU.props.name : jU.name || jU.dataKey,
              unit: jU.unit || "",
              value: TU,
              payload: UU,
              dataKey: AU,
              type: wU
            }, {
              name: qU()(eU.dataKey) ? FU.props.name : eU.name || eU.dataKey,
              unit: eU.unit || "",
              value: WU,
              payload: UU,
              dataKey: lU,
              type: wU
            }];
          "-" !== fU && HU.push({
            name: nU.name || nU.dataKey,
            unit: nU.unit || "",
            value: fU,
            payload: UU,
            dataKey: JU,
            type: wU
          });
          var DU = (0, YU.y)({
              axis: jU,
              ticks: pU,
              bandSize: zU,
              entry: UU,
              index: OU,
              dataKey: AU
            }),
            RU = (0, YU.y)({
              axis: eU,
              ticks: KU,
              bandSize: tU,
              entry: UU,
              index: OU,
              dataKey: lU
            }),
            LU = "-" !== fU ? nU.scale(fU) : aU,
            SU = Math.sqrt(Math.max(LU, 0) / Math.PI);
          return kU(kU({}, UU), {}, {
            cx: DU,
            cy: RU,
            x: DU - SU,
            y: RU - SU,
            xAxis: jU,
            yAxis: eU,
            zAxis: nU,
            width: 2 * SU,
            height: 2 * SU,
            size: LU,
            node: {
              x: TU,
              y: WU,
              z: fU
            },
            tooltipPayload: HU,
            tooltipPosition: {
              x: DU,
              y: RU
            },
            payload: UU
          }, uU && uU[OU] && uU[OU].props)
        }));
      return kU({
        points: HU
      }, TU)
    }));
    var jj = eU(9681),
      ej = eU(9701),
      nj = eU(9522),
      Fj = (0, nU.d)({
        chartName: "ComposedChart",
        GraphicalChild: [pU.b, FU.b, OU.b, Uj],
        axisComponents: [{
          axisType: "xAxis",
          AxisComp: jj.e
        }, {
          axisType: "yAxis",
          AxisComp: ej.d
        }, {
          axisType: "zAxis",
          AxisComp: oU
        }],
        formatAxisMap: nj.g
      })
  },
  8687: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => ye
    });
    var nU = eU(70),
      FU = eU(8643),
      OU = eU.n(FU),
      pU = eU(8476),
      KU = eU.n(pU),
      TU = eU(8694),
      wU = eU.n(TU),
      qU = eU(8392),
      uU = eU.n(qU),
      AU = eU(8739),
      lU = eU.n(AU),
      JU = eU(8288),
      WU = eU.n(JU),
      aU = eU(8283),
      zU = eU(9234),
      fU = eU(9236),
      tU = eU(9242),
      HU = eU(9247),
      DU = eU(9317),
      RU = eU(9379),
      LU = eU(9384),
      SU = eU(8654),
      cU = eU(9425),
      NU = eU(9399),
      XU = eU(9417),
      oU = eU(8368);

    function EU(UU) {
      return EU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, EU(UU)
    }

    function BU(UU, jU) {
      var eU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var nU = Object.getOwnPropertySymbols(UU);
        jU && (nU = nU.filter((function(jU) {
          return Object.getOwnPropertyDescriptor(UU, jU).enumerable
        }))), eU.push.apply(eU, nU)
      }
      return eU
    }

    function ZU(UU) {
      for (var jU = 1; jU < arguments.length; jU++) {
        var eU = null != arguments[jU] ? arguments[jU] : {};
        jU % 2 ? BU(Object(eU), !0).forEach((function(jU) {
          rU(UU, jU, eU[jU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(eU)) : BU(Object(eU)).forEach((function(jU) {
          Object.defineProperty(UU, jU, Object.getOwnPropertyDescriptor(eU, jU))
        }))
      }
      return UU
    }

    function rU(UU, jU, eU) {
      return (jU = function(UU) {
        var jU = function(UU, jU) {
          if ("object" != EU(UU) || !UU) return UU;
          var eU = UU[Symbol.toPrimitive];
          if (void 0 !== eU) {
            var nU = eU.call(UU, jU || "default");
            if ("object" != EU(nU)) return nU;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === jU ? String : Number)(UU)
        }(UU, "string");
        return "symbol" == EU(jU) ? jU : jU + ""
      }(jU)) in UU ? Object.defineProperty(UU, jU, {
        value: eU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[jU] = eU, UU
    }
    var YU = ["Webkit", "Moz", "O", "ms"];

    function IU(UU) {
      return IU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, IU(UU)
    }

    function GU() {
      return GU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var jU = 1; jU < arguments.length; jU++) {
          var eU = arguments[jU];
          for (var nU in eU) Object.prototype.hasOwnProperty.call(eU, nU) && (UU[nU] = eU[nU])
        }
        return UU
      }, GU.apply(this, arguments)
    }

    function hU(UU, jU) {
      var eU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var nU = Object.getOwnPropertySymbols(UU);
        jU && (nU = nU.filter((function(jU) {
          return Object.getOwnPropertyDescriptor(UU, jU).enumerable
        }))), eU.push.apply(eU, nU)
      }
      return eU
    }

    function VU(UU) {
      for (var jU = 1; jU < arguments.length; jU++) {
        var eU = null != arguments[jU] ? arguments[jU] : {};
        jU % 2 ? hU(Object(eU), !0).forEach((function(jU) {
          mU(UU, jU, eU[jU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(eU)) : hU(Object(eU)).forEach((function(jU) {
          Object.defineProperty(UU, jU, Object.getOwnPropertyDescriptor(eU, jU))
        }))
      }
      return UU
    }

    function yU(UU, jU) {
      for (var eU = 0; eU < jU.length; eU++) {
        var nU = jU[eU];
        nU.enumerable = nU.enumerable || !1, nU.configurable = !0, "value" in nU && (nU.writable = !0), Object.defineProperty(UU, kU(nU.key), nU)
      }
    }

    function iU(UU, jU, eU) {
      return jU = QU(jU),
        function(UU, jU) {
          if (jU && ("object" === IU(jU) || "function" === typeof jU)) return jU;
          if (void 0 !== jU) throw new TypeError("Derived constructors may only return object or undefined");
          return function(UU) {
            if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return UU
          }(UU)
        }(UU, gU() ? Reflect.construct(jU, eU || [], QU(UU).constructor) : jU.apply(UU, eU))
    }

    function gU() {
      try {
        var UU = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (UU) {}
      return (gU = function() {
        return !!UU
      })()
    }

    function QU(UU) {
      return QU = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(UU) {
        return UU.__proto__ || Object.getPrototypeOf(UU)
      }, QU(UU)
    }

    function CU(UU, jU) {
      return CU = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(UU, jU) {
        return UU.__proto__ = jU, UU
      }, CU(UU, jU)
    }

    function mU(UU, jU, eU) {
      return (jU = kU(jU)) in UU ? Object.defineProperty(UU, jU, {
        value: eU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[jU] = eU, UU
    }

    function kU(UU) {
      var jU = function(UU, jU) {
        if ("object" != IU(UU) || !UU) return UU;
        var eU = UU[Symbol.toPrimitive];
        if (void 0 !== eU) {
          var nU = eU.call(UU, jU || "default");
          if ("object" != IU(nU)) return nU;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === jU ? String : Number)(UU)
      }(UU, "string");
      return "symbol" == IU(jU) ? jU : jU + ""
    }
    var sU = function(UU) {
        return UU.changedTouches && !!UU.changedTouches.length
      },
      bU = function(UU) {
        function jU(UU) {
          var eU;
          return function(UU, jU) {
            if (!(UU instanceof jU)) throw new TypeError("Cannot call a class as a function")
          }(this, jU), mU(eU = iU(this, jU, [UU]), "handleDrag", (function(UU) {
            eU.leaveTimer && (clearTimeout(eU.leaveTimer), eU.leaveTimer = null), eU.state.isTravellerMoving ? eU.handleTravellerMove(UU) : eU.state.isSlideMoving && eU.handleSlideDrag(UU)
          })), mU(eU, "handleTouchMove", (function(UU) {
            null != UU.changedTouches && UU.changedTouches.length > 0 && eU.handleDrag(UU.changedTouches[0])
          })), mU(eU, "handleDragEnd", (function() {
            eU.setState({
              isTravellerMoving: !1,
              isSlideMoving: !1
            }, (function() {
              var UU = eU.props,
                jU = UU.endIndex,
                nU = UU.onDragEnd,
                FU = UU.startIndex;
              null === nU || void 0 === nU || nU({
                endIndex: jU,
                startIndex: FU
              })
            })), eU.detachDragEndListener()
          })), mU(eU, "handleLeaveWrapper", (function() {
            (eU.state.isTravellerMoving || eU.state.isSlideMoving) && (eU.leaveTimer = window.setTimeout(eU.handleDragEnd, eU.props.leaveTimeOut))
          })), mU(eU, "handleEnterSlideOrTraveller", (function() {
            eU.setState({
              isTextActive: !0
            })
          })), mU(eU, "handleLeaveSlideOrTraveller", (function() {
            eU.setState({
              isTextActive: !1
            })
          })), mU(eU, "handleSlideDragStart", (function(UU) {
            var jU = sU(UU) ? UU.changedTouches[0] : UU;
            eU.setState({
              isTravellerMoving: !1,
              isSlideMoving: !0,
              slideMoveStartX: jU.pageX
            }), eU.attachDragEndListener()
          })), eU.travellerDragStartHandlers = {
            startX: eU.handleTravellerDragStart.bind(eU, "startX"),
            endX: eU.handleTravellerDragStart.bind(eU, "endX")
          }, eU.state = {}, eU
        }
        return function(UU, jU) {
          if ("function" !== typeof jU && null !== jU) throw new TypeError("Super expression must either be null or a function");
          UU.prototype = Object.create(jU && jU.prototype, {
            constructor: {
              value: UU,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(UU, "prototype", {
            writable: !1
          }), jU && CU(UU, jU)
        }(jU, UU), eU = jU, FU = [{
          key: "componentWillUnmount",
          value: function() {
            this.leaveTimer && (clearTimeout(this.leaveTimer), this.leaveTimer = null), this.detachDragEndListener()
          }
        }, {
          key: "getIndex",
          value: function(UU) {
            var eU = UU.startX,
              nU = UU.endX,
              FU = this.state.scaleValues,
              OU = this.props,
              pU = OU.gap,
              KU = OU.data.length - 1,
              TU = Math.min(eU, nU),
              wU = Math.max(eU, nU),
              qU = jU.getIndexInRange(FU, TU),
              uU = jU.getIndexInRange(FU, wU);
            return {
              startIndex: qU - qU % pU,
              endIndex: uU === KU ? KU : uU - uU % pU
            }
          }
        }, {
          key: "getTextOfTick",
          value: function(UU) {
            var jU = this.props,
              eU = jU.data,
              nU = jU.tickFormatter,
              FU = jU.dataKey,
              OU = (0, XU.bb)(eU[UU], FU, UU);
            return KU()(nU) ? nU(OU, UU) : OU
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
          value: function(UU) {
            var jU = this.state,
              eU = jU.slideMoveStartX,
              nU = jU.startX,
              FU = jU.endX,
              OU = this.props,
              pU = OU.x,
              KU = OU.width,
              TU = OU.travellerWidth,
              wU = OU.startIndex,
              qU = OU.endIndex,
              uU = OU.onChange,
              AU = UU.pageX - eU;
            AU > 0 ? AU = Math.min(AU, pU + KU - TU - FU, pU + KU - TU - nU) : AU < 0 && (AU = Math.max(AU, pU - nU, pU - FU));
            var lU = this.getIndex({
              startX: nU + AU,
              endX: FU + AU
            });
            lU.startIndex === wU && lU.endIndex === qU || !uU || uU(lU), this.setState({
              startX: nU + AU,
              endX: FU + AU,
              slideMoveStartX: UU.pageX
            })
          }
        }, {
          key: "handleTravellerDragStart",
          value: function(UU, jU) {
            var eU = sU(jU) ? jU.changedTouches[0] : jU;
            this.setState({
              isSlideMoving: !1,
              isTravellerMoving: !0,
              movingTravellerId: UU,
              brushMoveStartX: eU.pageX
            }), this.attachDragEndListener()
          }
        }, {
          key: "handleTravellerMove",
          value: function(UU) {
            var jU = this.state,
              eU = jU.brushMoveStartX,
              nU = jU.movingTravellerId,
              FU = jU.endX,
              OU = jU.startX,
              pU = this.state[nU],
              KU = this.props,
              TU = KU.x,
              wU = KU.width,
              qU = KU.travellerWidth,
              uU = KU.onChange,
              AU = KU.gap,
              lU = KU.data,
              JU = {
                startX: this.state.startX,
                endX: this.state.endX
              },
              WU = UU.pageX - eU;
            WU > 0 ? WU = Math.min(WU, TU + wU - qU - pU) : WU < 0 && (WU = Math.max(WU, TU - pU)), JU[nU] = pU + WU;
            var aU = this.getIndex(JU),
              zU = aU.startIndex,
              fU = aU.endIndex;
            this.setState(mU(mU({}, nU, pU + WU), "brushMoveStartX", UU.pageX), (function() {
              uU && function() {
                var UU = lU.length - 1;
                return "startX" === nU && (FU > OU ? zU % AU === 0 : fU % AU === 0) || FU < OU && fU === UU || "endX" === nU && (FU > OU ? fU % AU === 0 : zU % AU === 0) || FU > OU && fU === UU
              }() && uU(aU)
            }))
          }
        }, {
          key: "handleTravellerMoveKeyboard",
          value: function(UU, jU) {
            var eU = this,
              nU = this.state,
              FU = nU.scaleValues,
              OU = nU.startX,
              pU = nU.endX,
              KU = this.state[jU],
              TU = FU.indexOf(KU);
            if (-1 !== TU) {
              var wU = TU + UU;
              if (!(-1 === wU || wU >= FU.length)) {
                var qU = FU[wU];
                "startX" === jU && qU >= pU || "endX" === jU && qU <= OU || this.setState(mU({}, jU, qU), (function() {
                  eU.props.onChange(eU.getIndex({
                    startX: eU.state.startX,
                    endX: eU.state.endX
                  }))
                }))
              }
            }
          }
        }, {
          key: "renderBackground",
          value: function() {
            var UU = this.props,
              jU = UU.x,
              eU = UU.y,
              FU = UU.width,
              OU = UU.height,
              pU = UU.fill,
              KU = UU.stroke;
            return nU.createElement("rect", {
              stroke: KU,
              fill: pU,
              x: jU,
              y: eU,
              width: FU,
              height: OU
            })
          }
        }, {
          key: "renderPanorama",
          value: function() {
            var UU = this.props,
              jU = UU.x,
              eU = UU.y,
              FU = UU.width,
              OU = UU.height,
              pU = UU.data,
              KU = UU.children,
              TU = UU.padding,
              wU = nU.Children.only(KU);
            return wU ? nU.cloneElement(wU, {
              x: jU,
              y: eU,
              width: FU,
              height: OU,
              margin: TU,
              compact: !0,
              data: pU
            }) : null
          }
        }, {
          key: "renderTravellerLayer",
          value: function(UU, eU) {
            var FU, OU, pU = this,
              KU = this.props,
              TU = KU.y,
              wU = KU.travellerWidth,
              qU = KU.height,
              uU = KU.traveller,
              AU = KU.ariaLabel,
              lU = KU.data,
              JU = KU.startIndex,
              WU = KU.endIndex,
              aU = Math.max(UU, this.props.x),
              zU = VU(VU({}, (0, SU.b)(this.props, !1)), {}, {
                x: aU,
                y: TU,
                width: wU,
                height: qU
              }),
              fU = AU || "Min value: ".concat(null === (FU = lU[JU]) || void 0 === FU ? void 0 : FU.name, ", Max value: ").concat(null === (OU = lU[WU]) || void 0 === OU ? void 0 : OU.name);
            return nU.createElement(tU.c, {
              tabIndex: 0,
              role: "slider",
              "aria-label": fU,
              "aria-valuenow": UU,
              className: "recharts-brush-traveller",
              onMouseEnter: this.handleEnterSlideOrTraveller,
              onMouseLeave: this.handleLeaveSlideOrTraveller,
              onMouseDown: this.travellerDragStartHandlers[eU],
              onTouchStart: this.travellerDragStartHandlers[eU],
              onKeyDown: function(UU) {
                ["ArrowLeft", "ArrowRight"].includes(UU.key) && (UU.preventDefault(), UU.stopPropagation(), pU.handleTravellerMoveKeyboard("ArrowRight" === UU.key ? 1 : -1, eU))
              },
              onFocus: function() {
                pU.setState({
                  isTravellerFocused: !0
                })
              },
              onBlur: function() {
                pU.setState({
                  isTravellerFocused: !1
                })
              },
              style: {
                cursor: "col-resize"
              }
            }, jU.renderTraveller(uU, zU))
          }
        }, {
          key: "renderSlide",
          value: function(UU, jU) {
            var eU = this.props,
              FU = eU.y,
              OU = eU.height,
              pU = eU.stroke,
              KU = eU.travellerWidth,
              TU = Math.min(UU, jU) + KU,
              wU = Math.max(Math.abs(jU - UU) - KU, 0);
            return nU.createElement("rect", {
              className: "recharts-brush-slide",
              onMouseEnter: this.handleEnterSlideOrTraveller,
              onMouseLeave: this.handleLeaveSlideOrTraveller,
              onMouseDown: this.handleSlideDragStart,
              onTouchStart: this.handleSlideDragStart,
              style: {
                cursor: "move"
              },
              stroke: "none",
              fill: pU,
              fillOpacity: .2,
              x: TU,
              y: FU,
              width: wU,
              height: OU
            })
          }
        }, {
          key: "renderText",
          value: function() {
            var UU = this.props,
              jU = UU.startIndex,
              eU = UU.endIndex,
              FU = UU.y,
              OU = UU.height,
              pU = UU.travellerWidth,
              KU = UU.stroke,
              TU = this.state,
              wU = TU.startX,
              qU = TU.endX,
              uU = {
                pointerEvents: "none",
                fill: KU
              };
            return nU.createElement(tU.c, {
              className: "recharts-brush-texts"
            }, nU.createElement(NU.b, GU({
              textAnchor: "end",
              verticalAnchor: "middle",
              x: Math.min(wU, qU) - 5,
              y: FU + OU / 2
            }, uU), this.getTextOfTick(jU)), nU.createElement(NU.b, GU({
              textAnchor: "start",
              verticalAnchor: "middle",
              x: Math.max(wU, qU) + pU + 5,
              y: FU + OU / 2
            }, uU), this.getTextOfTick(eU)))
          }
        }, {
          key: "render",
          value: function() {
            var UU = this.props,
              jU = UU.data,
              eU = UU.className,
              FU = UU.children,
              OU = UU.x,
              pU = UU.y,
              KU = UU.width,
              TU = UU.height,
              wU = UU.alwaysShowText,
              qU = this.state,
              uU = qU.startX,
              AU = qU.endX,
              lU = qU.isTextActive,
              JU = qU.isSlideMoving,
              WU = qU.isTravellerMoving,
              zU = qU.isTravellerFocused;
            if (!jU || !jU.length || !(0, oU.B)(OU) || !(0, oU.B)(pU) || !(0, oU.B)(KU) || !(0, oU.B)(TU) || KU <= 0 || TU <= 0) return null;
            var fU = (0, aU.e)("recharts-brush", eU),
              HU = 1 === nU.Children.count(FU),
              DU = function(UU, jU) {
                if (!UU) return null;
                var eU = UU.replace(/(\w)/, (function(UU) {
                    return UU.toUpperCase()
                  })),
                  nU = YU.reduce((function(UU, nU) {
                    return ZU(ZU({}, UU), {}, rU({}, nU + eU, jU))
                  }), {});
                return nU[UU] = jU, nU
              }("userSelect", "none");
            return nU.createElement(tU.c, {
              className: fU,
              onMouseLeave: this.handleLeaveWrapper,
              onTouchMove: this.handleTouchMove,
              style: DU
            }, this.renderBackground(), HU && this.renderPanorama(), this.renderSlide(uU, AU), this.renderTravellerLayer(uU, "startX"), this.renderTravellerLayer(AU, "endX"), (lU || JU || WU || zU || wU) && this.renderText())
          }
        }], OU = [{
          key: "renderDefaultTraveller",
          value: function(UU) {
            var jU = UU.x,
              eU = UU.y,
              FU = UU.width,
              OU = UU.height,
              pU = UU.stroke,
              KU = Math.floor(eU + OU / 2) - 1;
            return nU.createElement(nU.Fragment, null, nU.createElement("rect", {
              x: jU,
              y: eU,
              width: FU,
              height: OU,
              fill: pU,
              stroke: "none"
            }), nU.createElement("line", {
              x1: jU + 1,
              y1: KU,
              x2: jU + FU - 1,
              y2: KU,
              fill: "none",
              stroke: "#fff"
            }), nU.createElement("line", {
              x1: jU + 1,
              y1: KU + 2,
              x2: jU + FU - 1,
              y2: KU + 2,
              fill: "none",
              stroke: "#fff"
            }))
          }
        }, {
          key: "renderTraveller",
          value: function(UU, eU) {
            return nU.isValidElement(UU) ? nU.cloneElement(UU, eU) : KU()(UU) ? UU(eU) : jU.renderDefaultTraveller(eU)
          }
        }, {
          key: "getDerivedStateFromProps",
          value: function(UU, jU) {
            var eU = UU.data,
              nU = UU.width,
              FU = UU.x,
              OU = UU.travellerWidth,
              pU = UU.updateId,
              KU = UU.startIndex,
              TU = UU.endIndex;
            if (eU !== jU.prevData || pU !== jU.prevUpdateId) return VU({
              prevData: eU,
              prevTravellerWidth: OU,
              prevUpdateId: pU,
              prevX: FU,
              prevWidth: nU
            }, eU && eU.length ? function(UU) {
              var jU = UU.data,
                eU = UU.startIndex,
                nU = UU.endIndex,
                FU = UU.x,
                OU = UU.width,
                pU = UU.travellerWidth;
              if (!jU || !jU.length) return {};
              var KU = jU.length,
                TU = (0, cU.g)().domain(wU()(0, KU)).range([FU, FU + OU - pU]),
                qU = TU.domain().map((function(UU) {
                  return TU(UU)
                }));
              return {
                isTextActive: !1,
                isSlideMoving: !1,
                isTravellerMoving: !1,
                isTravellerFocused: !1,
                startX: TU(eU),
                endX: TU(nU),
                scale: TU,
                scaleValues: qU
              }
            }({
              data: eU,
              width: nU,
              x: FU,
              travellerWidth: OU,
              startIndex: KU,
              endIndex: TU
            }) : {
              scale: null,
              scaleValues: null
            });
            if (jU.scale && (nU !== jU.prevWidth || FU !== jU.prevX || OU !== jU.prevTravellerWidth)) {
              jU.scale.range([FU, FU + nU - OU]);
              var qU = jU.scale.domain().map((function(UU) {
                return jU.scale(UU)
              }));
              return {
                prevData: eU,
                prevTravellerWidth: OU,
                prevUpdateId: pU,
                prevX: FU,
                prevWidth: nU,
                startX: jU.scale(UU.startIndex),
                endX: jU.scale(UU.endIndex),
                scaleValues: qU
              }
            }
            return null
          }
        }, {
          key: "getIndexInRange",
          value: function(UU, jU) {
            for (var eU = 0, nU = UU.length - 1; nU - eU > 1;) {
              var FU = Math.floor((eU + nU) / 2);
              UU[FU] > jU ? nU = FU : eU = FU
            }
            return jU >= UU[nU] ? nU : eU
          }
        }], FU && yU(eU.prototype, FU), OU && yU(eU, OU), Object.defineProperty(eU, "prototype", {
          writable: !1
        }), eU;
        var eU, FU, OU
      }(nU.PureComponent);
    mU(bU, "displayName", "Brush"), mU(bU, "defaultProps", {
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
    var MU = eU(9408),
      xU = eU(9501),
      vU = eU(9510),
      PU = eU(9517),
      dU = eU(9522),
      Uj = eU(8651);

    function jj() {
      return jj = Object.assign ? Object.assign.bind() : function(UU) {
        for (var jU = 1; jU < arguments.length; jU++) {
          var eU = arguments[jU];
          for (var nU in eU) Object.prototype.hasOwnProperty.call(eU, nU) && (UU[nU] = eU[nU])
        }
        return UU
      }, jj.apply(this, arguments)
    }

    function ej(UU) {
      return ej = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, ej(UU)
    }

    function nj(UU, jU) {
      var eU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var nU = Object.getOwnPropertySymbols(UU);
        jU && (nU = nU.filter((function(jU) {
          return Object.getOwnPropertyDescriptor(UU, jU).enumerable
        }))), eU.push.apply(eU, nU)
      }
      return eU
    }

    function Fj(UU) {
      for (var jU = 1; jU < arguments.length; jU++) {
        var eU = null != arguments[jU] ? arguments[jU] : {};
        jU % 2 ? nj(Object(eU), !0).forEach((function(jU) {
          qj(UU, jU, eU[jU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(eU)) : nj(Object(eU)).forEach((function(jU) {
          Object.defineProperty(UU, jU, Object.getOwnPropertyDescriptor(eU, jU))
        }))
      }
      return UU
    }

    function Oj(UU, jU) {
      for (var eU = 0; eU < jU.length; eU++) {
        var nU = jU[eU];
        nU.enumerable = nU.enumerable || !1, nU.configurable = !0, "value" in nU && (nU.writable = !0), Object.defineProperty(UU, uj(nU.key), nU)
      }
    }

    function pj(UU, jU, eU) {
      return jU = Tj(jU),
        function(UU, jU) {
          if (jU && ("object" === ej(jU) || "function" === typeof jU)) return jU;
          if (void 0 !== jU) throw new TypeError("Derived constructors may only return object or undefined");
          return function(UU) {
            if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return UU
          }(UU)
        }(UU, Kj() ? Reflect.construct(jU, eU || [], Tj(UU).constructor) : jU.apply(UU, eU))
    }

    function Kj() {
      try {
        var UU = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (UU) {}
      return (Kj = function() {
        return !!UU
      })()
    }

    function Tj(UU) {
      return Tj = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(UU) {
        return UU.__proto__ || Object.getPrototypeOf(UU)
      }, Tj(UU)
    }

    function wj(UU, jU) {
      return wj = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(UU, jU) {
        return UU.__proto__ = jU, UU
      }, wj(UU, jU)
    }

    function qj(UU, jU, eU) {
      return (jU = uj(jU)) in UU ? Object.defineProperty(UU, jU, {
        value: eU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[jU] = eU, UU
    }

    function uj(UU) {
      var jU = function(UU, jU) {
        if ("object" != ej(UU) || !UU) return UU;
        var eU = UU[Symbol.toPrimitive];
        if (void 0 !== eU) {
          var nU = eU.call(UU, jU || "default");
          if ("object" != ej(nU)) return nU;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === jU ? String : Number)(UU)
      }(UU, "string");
      return "symbol" == ej(jU) ? jU : jU + ""
    }
    var Aj = function(UU) {
      function jU() {
        return function(UU, jU) {
          if (!(UU instanceof jU)) throw new TypeError("Cannot call a class as a function")
        }(this, jU), pj(this, jU, arguments)
      }
      return function(UU, jU) {
        if ("function" !== typeof jU && null !== jU) throw new TypeError("Super expression must either be null or a function");
        UU.prototype = Object.create(jU && jU.prototype, {
          constructor: {
            value: UU,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(UU, "prototype", {
          writable: !1
        }), jU && wj(UU, jU)
      }(jU, UU), eU = jU, (FU = [{
        key: "render",
        value: function() {
          var UU = this.props,
            eU = UU.x,
            FU = UU.y,
            OU = UU.r,
            pU = UU.alwaysShow,
            KU = UU.clipPathId,
            TU = (0, oU.y)(eU),
            wU = (0, oU.y)(FU);
          if ((0, Uj.d)(void 0 === pU, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.'), !TU || !wU) return null;
          var qU = function(UU) {
            var jU = UU.x,
              eU = UU.y,
              nU = UU.xAxis,
              FU = UU.yAxis,
              OU = (0, dU.e)({
                x: nU.scale,
                y: FU.scale
              }),
              pU = OU.apply({
                x: jU,
                y: eU
              }, {
                bandAware: !0
              });
            return (0, PU.e)(UU, "discard") && !OU.isInRange(pU) ? null : pU
          }(this.props);
          if (!qU) return null;
          var uU = qU.x,
            AU = qU.y,
            lU = this.props,
            JU = lU.shape,
            WU = lU.className,
            zU = Fj(Fj({
              clipPath: (0, PU.e)(this.props, "hidden") ? "url(#".concat(KU, ")") : void 0
            }, (0, SU.b)(this.props, !0)), {}, {
              cx: uU,
              cy: AU
            });
          return nU.createElement(tU.c, {
            className: (0, aU.e)("recharts-reference-dot", WU)
          }, jU.renderDot(JU, zU), vU.b.renderCallByParent(this.props, {
            x: uU - OU,
            y: AU - OU,
            width: 2 * OU,
            height: 2 * OU
          }))
        }
      }]) && Oj(eU.prototype, FU), OU && Oj(eU, OU), Object.defineProperty(eU, "prototype", {
        writable: !1
      }), eU;
      var eU, FU, OU
    }(nU.Component);
    qj(Aj, "displayName", "ReferenceDot"), qj(Aj, "defaultProps", {
      isFront: !1,
      ifOverflow: "discard",
      xAxisId: 0,
      yAxisId: 0,
      r: 10,
      fill: "#fff",
      stroke: "#ccc",
      fillOpacity: 1,
      strokeWidth: 1
    }), qj(Aj, "renderDot", (function(UU, jU) {
      return nU.isValidElement(UU) ? nU.cloneElement(UU, jU) : KU()(UU) ? UU(jU) : nU.createElement(RU.c, jj({}, jU, {
        cx: jU.cx,
        cy: jU.cy,
        className: "recharts-reference-dot-dot"
      }))
    }));
    var lj = eU(9604);

    function Jj() {
      return Jj = Object.assign ? Object.assign.bind() : function(UU) {
        for (var jU = 1; jU < arguments.length; jU++) {
          var eU = arguments[jU];
          for (var nU in eU) Object.prototype.hasOwnProperty.call(eU, nU) && (UU[nU] = eU[nU])
        }
        return UU
      }, Jj.apply(this, arguments)
    }

    function Wj(UU) {
      return Wj = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, Wj(UU)
    }

    function aj(UU, jU) {
      var eU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var nU = Object.getOwnPropertySymbols(UU);
        jU && (nU = nU.filter((function(jU) {
          return Object.getOwnPropertyDescriptor(UU, jU).enumerable
        }))), eU.push.apply(eU, nU)
      }
      return eU
    }

    function zj(UU) {
      for (var jU = 1; jU < arguments.length; jU++) {
        var eU = null != arguments[jU] ? arguments[jU] : {};
        jU % 2 ? aj(Object(eU), !0).forEach((function(jU) {
          Lj(UU, jU, eU[jU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(eU)) : aj(Object(eU)).forEach((function(jU) {
          Object.defineProperty(UU, jU, Object.getOwnPropertyDescriptor(eU, jU))
        }))
      }
      return UU
    }

    function fj(UU, jU) {
      for (var eU = 0; eU < jU.length; eU++) {
        var nU = jU[eU];
        nU.enumerable = nU.enumerable || !1, nU.configurable = !0, "value" in nU && (nU.writable = !0), Object.defineProperty(UU, Sj(nU.key), nU)
      }
    }

    function tj(UU, jU, eU) {
      return jU = Dj(jU),
        function(UU, jU) {
          if (jU && ("object" === Wj(jU) || "function" === typeof jU)) return jU;
          if (void 0 !== jU) throw new TypeError("Derived constructors may only return object or undefined");
          return function(UU) {
            if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return UU
          }(UU)
        }(UU, Hj() ? Reflect.construct(jU, eU || [], Dj(UU).constructor) : jU.apply(UU, eU))
    }

    function Hj() {
      try {
        var UU = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (UU) {}
      return (Hj = function() {
        return !!UU
      })()
    }

    function Dj(UU) {
      return Dj = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(UU) {
        return UU.__proto__ || Object.getPrototypeOf(UU)
      }, Dj(UU)
    }

    function Rj(UU, jU) {
      return Rj = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(UU, jU) {
        return UU.__proto__ = jU, UU
      }, Rj(UU, jU)
    }

    function Lj(UU, jU, eU) {
      return (jU = Sj(jU)) in UU ? Object.defineProperty(UU, jU, {
        value: eU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[jU] = eU, UU
    }

    function Sj(UU) {
      var jU = function(UU, jU) {
        if ("object" != Wj(UU) || !UU) return UU;
        var eU = UU[Symbol.toPrimitive];
        if (void 0 !== eU) {
          var nU = eU.call(UU, jU || "default");
          if ("object" != Wj(nU)) return nU;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === jU ? String : Number)(UU)
      }(UU, "string");
      return "symbol" == Wj(jU) ? jU : jU + ""
    }
    var cj = function(UU) {
      function jU() {
        return function(UU, jU) {
          if (!(UU instanceof jU)) throw new TypeError("Cannot call a class as a function")
        }(this, jU), tj(this, jU, arguments)
      }
      return function(UU, jU) {
        if ("function" !== typeof jU && null !== jU) throw new TypeError("Super expression must either be null or a function");
        UU.prototype = Object.create(jU && jU.prototype, {
          constructor: {
            value: UU,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(UU, "prototype", {
          writable: !1
        }), jU && Rj(UU, jU)
      }(jU, UU), eU = jU, (FU = [{
        key: "render",
        value: function() {
          var UU = this.props,
            eU = UU.x1,
            FU = UU.x2,
            OU = UU.y1,
            pU = UU.y2,
            KU = UU.className,
            TU = UU.alwaysShow,
            wU = UU.clipPathId;
          (0, Uj.d)(void 0 === TU, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.');
          var qU = (0, oU.y)(eU),
            uU = (0, oU.y)(FU),
            AU = (0, oU.y)(OU),
            lU = (0, oU.y)(pU),
            JU = this.props.shape;
          if (!qU && !uU && !AU && !lU && !JU) return null;
          var WU = function(UU, jU, eU, nU, FU) {
            var OU = FU.x1,
              pU = FU.x2,
              KU = FU.y1,
              TU = FU.y2,
              wU = FU.xAxis,
              qU = FU.yAxis;
            if (!wU || !qU) return null;
            var uU = (0, dU.e)({
                x: wU.scale,
                y: qU.scale
              }),
              AU = {
                x: UU ? uU.x.apply(OU, {
                  position: "start"
                }) : uU.x.rangeMin,
                y: eU ? uU.y.apply(KU, {
                  position: "start"
                }) : uU.y.rangeMin
              },
              lU = {
                x: jU ? uU.x.apply(pU, {
                  position: "end"
                }) : uU.x.rangeMax,
                y: nU ? uU.y.apply(TU, {
                  position: "end"
                }) : uU.y.rangeMax
              };
            return !(0, PU.e)(FU, "discard") || uU.isInRange(AU) && uU.isInRange(lU) ? (0, dU.n)(AU, lU) : null
          }(qU, uU, AU, lU, this.props);
          if (!WU && !JU) return null;
          var zU = (0, PU.e)(this.props, "hidden") ? "url(#".concat(wU, ")") : void 0;
          return nU.createElement(tU.c, {
            className: (0, aU.e)("recharts-reference-area", KU)
          }, jU.renderRect(JU, zj(zj({
            clipPath: zU
          }, (0, SU.b)(this.props, !0)), WU)), vU.b.renderCallByParent(this.props, WU))
        }
      }]) && fj(eU.prototype, FU), OU && fj(eU, OU), Object.defineProperty(eU, "prototype", {
        writable: !1
      }), eU;
      var eU, FU, OU
    }(nU.Component);

    function Nj(UU) {
      return function(UU) {
        if (Array.isArray(UU)) return Xj(UU)
      }(UU) || function(UU) {
        if ("undefined" !== typeof Symbol && null != UU[Symbol.iterator] || null != UU["@@iterator"]) return Array.from(UU)
      }(UU) || function(UU, jU) {
        if (!UU) return;
        if ("string" === typeof UU) return Xj(UU, jU);
        var eU = Object.prototype.toString.call(UU).slice(8, -1);
        "Object" === eU && UU.constructor && (eU = UU.constructor.name);
        if ("Map" === eU || "Set" === eU) return Array.from(UU);
        if ("Arguments" === eU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eU)) return Xj(UU, jU)
      }(UU) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Xj(UU, jU) {
      (null == jU || jU > UU.length) && (jU = UU.length);
      for (var eU = 0, nU = new Array(jU); eU < jU; eU++) nU[eU] = UU[eU];
      return nU
    }
    Lj(cj, "displayName", "ReferenceArea"), Lj(cj, "defaultProps", {
      isFront: !1,
      ifOverflow: "discard",
      xAxisId: 0,
      yAxisId: 0,
      r: 10,
      fill: "#ccc",
      fillOpacity: .5,
      stroke: "none",
      strokeWidth: 1
    }), Lj(cj, "renderRect", (function(UU, jU) {
      return nU.isValidElement(UU) ? nU.cloneElement(UU, jU) : KU()(UU) ? UU(jU) : nU.createElement(LU.b, Jj({}, jU, {
        className: "recharts-reference-area-rect"
      }))
    }));
    var oj = function(UU, jU, eU, nU, FU) {
        var OU = (0, SU.f)(UU, lj.e),
          pU = (0, SU.f)(UU, Aj),
          KU = [].concat(Nj(OU), Nj(pU)),
          TU = (0, SU.f)(UU, cj),
          wU = "".concat(nU, "Id"),
          qU = nU[0],
          uU = jU;
        if (KU.length && (uU = KU.reduce((function(UU, jU) {
            if (jU.props[wU] === eU && (0, PU.e)(jU.props, "extendDomain") && (0, oU.B)(jU.props[qU])) {
              var nU = jU.props[qU];
              return [Math.min(UU[0], nU), Math.max(UU[1], nU)]
            }
            return UU
          }), uU)), TU.length) {
          var AU = "".concat(qU, "1"),
            lU = "".concat(qU, "2");
          uU = TU.reduce((function(UU, jU) {
            if (jU.props[wU] === eU && (0, PU.e)(jU.props, "extendDomain") && (0, oU.B)(jU.props[AU]) && (0, oU.B)(jU.props[lU])) {
              var nU = jU.props[AU],
                FU = jU.props[lU];
              return [Math.min(UU[0], nU, FU), Math.max(UU[1], nU, FU)]
            }
            return UU
          }), uU)
        }
        return FU && FU.length && (uU = FU.reduce((function(UU, jU) {
          return (0, oU.B)(jU) ? [Math.min(UU[0], jU), Math.max(UU[1], jU)] : UU
        }), uU)), uU
      },
      Ej = eU(9515),
      Bj = eU(8674),
      Zj = eU(29),
      rj = new(eU.n(Zj)()),
      Yj = "recharts.syncMouseEvents",
      Ij = eU(8676);

    function Gj(UU) {
      return Gj = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, Gj(UU)
    }

    function hj(UU, jU) {
      for (var eU = 0; eU < jU.length; eU++) {
        var nU = jU[eU];
        nU.enumerable = nU.enumerable || !1, nU.configurable = !0, "value" in nU && (nU.writable = !0), Object.defineProperty(UU, yj(nU.key), nU)
      }
    }

    function Vj(UU, jU, eU) {
      return (jU = yj(jU)) in UU ? Object.defineProperty(UU, jU, {
        value: eU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[jU] = eU, UU
    }

    function yj(UU) {
      var jU = function(UU, jU) {
        if ("object" != Gj(UU) || !UU) return UU;
        var eU = UU[Symbol.toPrimitive];
        if (void 0 !== eU) {
          var nU = eU.call(UU, jU || "default");
          if ("object" != Gj(nU)) return nU;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === jU ? String : Number)(UU)
      }(UU, "string");
      return "symbol" == Gj(jU) ? jU : jU + ""
    }
    var ij = function() {
      return UU = function UU() {
        ! function(UU, jU) {
          if (!(UU instanceof jU)) throw new TypeError("Cannot call a class as a function")
        }(this, UU), Vj(this, "activeIndex", 0), Vj(this, "coordinateList", []), Vj(this, "layout", "horizontal")
      }, (jU = [{
        key: "setDetails",
        value: function(UU) {
          var jU, eU = UU.coordinateList,
            nU = void 0 === eU ? null : eU,
            FU = UU.container,
            OU = void 0 === FU ? null : FU,
            pU = UU.layout,
            KU = void 0 === pU ? null : pU,
            TU = UU.offset,
            wU = void 0 === TU ? null : TU,
            qU = UU.mouseHandlerCallback,
            uU = void 0 === qU ? null : qU;
          this.coordinateList = null !== (jU = null !== nU && void 0 !== nU ? nU : this.coordinateList) && void 0 !== jU ? jU : [], this.container = null !== OU && void 0 !== OU ? OU : this.container, this.layout = null !== KU && void 0 !== KU ? KU : this.layout, this.offset = null !== wU && void 0 !== wU ? wU : this.offset, this.mouseHandlerCallback = null !== uU && void 0 !== uU ? uU : this.mouseHandlerCallback, this.activeIndex = Math.min(Math.max(this.activeIndex, 0), this.coordinateList.length - 1)
        }
      }, {
        key: "focus",
        value: function() {
          this.spoofMouse()
        }
      }, {
        key: "keyboardEvent",
        value: function(UU) {
          if (0 !== this.coordinateList.length) switch (UU.key) {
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
        value: function(UU) {
          this.activeIndex = UU
        }
      }, {
        key: "spoofMouse",
        value: function() {
          var UU, jU;
          if ("horizontal" === this.layout && 0 !== this.coordinateList.length) {
            var eU = this.container.getBoundingClientRect(),
              nU = eU.x,
              FU = eU.y,
              OU = eU.height,
              pU = this.coordinateList[this.activeIndex].coordinate,
              KU = (null === (UU = window) || void 0 === UU ? void 0 : UU.scrollX) || 0,
              TU = (null === (jU = window) || void 0 === jU ? void 0 : jU.scrollY) || 0,
              wU = nU + pU + KU,
              qU = FU + this.offset.top + OU / 2 + TU;
            this.mouseHandlerCallback({
              pageX: wU,
              pageY: qU
            })
          }
        }
      }]) && hj(UU.prototype, jU), eU && hj(UU, eU), Object.defineProperty(UU, "prototype", {
        writable: !1
      }), UU;
      var UU, jU, eU
    }();
    var gj = eU(9574),
      Qj = eU(9662);

    function Cj(UU) {
      return Cj = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, Cj(UU)
    }
    var mj = ["x", "y", "top", "left", "width", "height", "className"];

    function kj() {
      return kj = Object.assign ? Object.assign.bind() : function(UU) {
        for (var jU = 1; jU < arguments.length; jU++) {
          var eU = arguments[jU];
          for (var nU in eU) Object.prototype.hasOwnProperty.call(eU, nU) && (UU[nU] = eU[nU])
        }
        return UU
      }, kj.apply(this, arguments)
    }

    function sj(UU, jU) {
      var eU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var nU = Object.getOwnPropertySymbols(UU);
        jU && (nU = nU.filter((function(jU) {
          return Object.getOwnPropertyDescriptor(UU, jU).enumerable
        }))), eU.push.apply(eU, nU)
      }
      return eU
    }

    function bj(UU, jU, eU) {
      return (jU = function(UU) {
        var jU = function(UU, jU) {
          if ("object" != Cj(UU) || !UU) return UU;
          var eU = UU[Symbol.toPrimitive];
          if (void 0 !== eU) {
            var nU = eU.call(UU, jU || "default");
            if ("object" != Cj(nU)) return nU;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === jU ? String : Number)(UU)
        }(UU, "string");
        return "symbol" == Cj(jU) ? jU : jU + ""
      }(jU)) in UU ? Object.defineProperty(UU, jU, {
        value: eU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[jU] = eU, UU
    }

    function Mj(UU, jU) {
      if (null == UU) return {};
      var eU, nU, FU = function(UU, jU) {
        if (null == UU) return {};
        var eU = {};
        for (var nU in UU)
          if (Object.prototype.hasOwnProperty.call(UU, nU)) {
            if (jU.indexOf(nU) >= 0) continue;
            eU[nU] = UU[nU]
          } return eU
      }(UU, jU);
      if (Object.getOwnPropertySymbols) {
        var OU = Object.getOwnPropertySymbols(UU);
        for (nU = 0; nU < OU.length; nU++) eU = OU[nU], jU.indexOf(eU) >= 0 || Object.prototype.propertyIsEnumerable.call(UU, eU) && (FU[eU] = UU[eU])
      }
      return FU
    }
    var xj = function(UU, jU, eU, nU, FU, OU) {
        return "M".concat(UU, ",").concat(FU, "v").concat(nU, "M").concat(OU, ",").concat(jU, "h").concat(eU)
      },
      vj = function(UU) {
        var jU = UU.x,
          eU = void 0 === jU ? 0 : jU,
          FU = UU.y,
          OU = void 0 === FU ? 0 : FU,
          pU = UU.top,
          KU = void 0 === pU ? 0 : pU,
          TU = UU.left,
          wU = void 0 === TU ? 0 : TU,
          qU = UU.width,
          uU = void 0 === qU ? 0 : qU,
          AU = UU.height,
          lU = void 0 === AU ? 0 : AU,
          JU = UU.className,
          WU = function(UU) {
            for (var jU = 1; jU < arguments.length; jU++) {
              var eU = null != arguments[jU] ? arguments[jU] : {};
              jU % 2 ? sj(Object(eU), !0).forEach((function(jU) {
                bj(UU, jU, eU[jU])
              })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(eU)) : sj(Object(eU)).forEach((function(jU) {
                Object.defineProperty(UU, jU, Object.getOwnPropertyDescriptor(eU, jU))
              }))
            }
            return UU
          }({
            x: eU,
            y: OU,
            top: KU,
            left: wU,
            width: uU,
            height: lU
          }, Mj(UU, mj));
        return (0, oU.B)(eU) && (0, oU.B)(OU) && (0, oU.B)(uU) && (0, oU.B)(lU) && (0, oU.B)(KU) && (0, oU.B)(wU) ? nU.createElement("path", kj({}, (0, SU.b)(WU, !0), {
          className: (0, aU.e)("recharts-cross", JU),
          d: xj(eU, OU, uU, lU, KU, wU)
        })) : null
      };

    function Pj(UU) {
      var jU = UU.cx,
        eU = UU.cy,
        nU = UU.radius,
        FU = UU.startAngle,
        OU = UU.endAngle;
      return {
        points: [(0, Ej.g)(jU, eU, nU, FU), (0, Ej.g)(jU, eU, nU, OU)],
        cx: jU,
        cy: eU,
        radius: nU,
        startAngle: FU,
        endAngle: OU
      }
    }
    var dj = eU(9600);

    function Ue(UU, jU, eU) {
      var nU, FU, OU, pU;
      if ("horizontal" === UU) OU = nU = jU.x, FU = eU.top, pU = eU.top + eU.height;
      else if ("vertical" === UU) pU = FU = jU.y, nU = eU.left, OU = eU.left + eU.width;
      else if (null != jU.cx && null != jU.cy) {
        if ("centric" !== UU) return Pj(jU);
        var KU = jU.cx,
          TU = jU.cy,
          wU = jU.innerRadius,
          qU = jU.outerRadius,
          uU = jU.angle,
          AU = (0, Ej.g)(KU, TU, wU, uU),
          lU = (0, Ej.g)(KU, TU, qU, uU);
        nU = AU.x, FU = AU.y, OU = lU.x, pU = lU.y
      }
      return [{
        x: nU,
        y: FU
      }, {
        x: OU,
        y: pU
      }]
    }

    function je(UU) {
      return je = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, je(UU)
    }

    function ee(UU, jU) {
      var eU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var nU = Object.getOwnPropertySymbols(UU);
        jU && (nU = nU.filter((function(jU) {
          return Object.getOwnPropertyDescriptor(UU, jU).enumerable
        }))), eU.push.apply(eU, nU)
      }
      return eU
    }

    function ne(UU) {
      for (var jU = 1; jU < arguments.length; jU++) {
        var eU = null != arguments[jU] ? arguments[jU] : {};
        jU % 2 ? ee(Object(eU), !0).forEach((function(jU) {
          Fe(UU, jU, eU[jU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(eU)) : ee(Object(eU)).forEach((function(jU) {
          Object.defineProperty(UU, jU, Object.getOwnPropertyDescriptor(eU, jU))
        }))
      }
      return UU
    }

    function Fe(UU, jU, eU) {
      return (jU = function(UU) {
        var jU = function(UU, jU) {
          if ("object" != je(UU) || !UU) return UU;
          var eU = UU[Symbol.toPrimitive];
          if (void 0 !== eU) {
            var nU = eU.call(UU, jU || "default");
            if ("object" != je(nU)) return nU;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === jU ? String : Number)(UU)
        }(UU, "string");
        return "symbol" == je(jU) ? jU : jU + ""
      }(jU)) in UU ? Object.defineProperty(UU, jU, {
        value: eU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[jU] = eU, UU
    }

    function Oe(UU) {
      var jU, eU, FU, OU = UU.element,
        pU = UU.tooltipEventType,
        KU = UU.isActive,
        TU = UU.activeCoordinate,
        wU = UU.activePayload,
        qU = UU.offset,
        uU = UU.activeTooltipIndex,
        AU = UU.tooltipAxisBandSize,
        lU = UU.layout,
        JU = UU.chartName,
        WU = null !== (jU = OU.props.cursor) && void 0 !== jU ? jU : null === (eU = OU.type.defaultProps) || void 0 === eU ? void 0 : eU.cursor;
      if (!OU || !WU || !KU || !TU || "ScatterChart" !== JU && "axis" !== pU) return null;
      var zU = Qj.c;
      if ("ScatterChart" === JU) FU = TU, zU = vj;
      else if ("BarChart" === JU) FU = function(UU, jU, eU, nU) {
        var FU = nU / 2;
        return {
          stroke: "none",
          fill: "#ccc",
          x: "horizontal" === UU ? jU.x - FU : eU.left + .5,
          y: "horizontal" === UU ? eU.top + .5 : jU.y - FU,
          width: "horizontal" === UU ? nU : eU.width - 1,
          height: "horizontal" === UU ? eU.height - 1 : nU
        }
      }(lU, TU, qU, AU), zU = LU.b;
      else if ("radial" === lU) {
        var fU = Pj(TU),
          tU = fU.cx,
          HU = fU.cy,
          DU = fU.radius;
        FU = {
          cx: tU,
          cy: HU,
          startAngle: fU.startAngle,
          endAngle: fU.endAngle,
          innerRadius: DU,
          outerRadius: DU
        }, zU = dj.d
      } else FU = {
        points: Ue(lU, TU, qU)
      }, zU = Qj.c;
      var RU = ne(ne(ne(ne({
        stroke: "#ccc",
        pointerEvents: "none"
      }, qU), FU), (0, SU.b)(WU, !1)), {}, {
        payload: wU,
        payloadIndex: uU,
        className: (0, aU.e)("recharts-tooltip-cursor", WU.className)
      });
      return (0, nU.isValidElement)(WU) ? (0, nU.cloneElement)(WU, RU) : (0, nU.createElement)(zU, RU)
    }
    var pe = eU(9620),
      Ke = ["item"],
      Te = ["children", "className", "width", "height", "style", "compact", "title", "desc"];

    function we(UU) {
      return we = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, we(UU)
    }

    function qe() {
      return qe = Object.assign ? Object.assign.bind() : function(UU) {
        for (var jU = 1; jU < arguments.length; jU++) {
          var eU = arguments[jU];
          for (var nU in eU) Object.prototype.hasOwnProperty.call(eU, nU) && (UU[nU] = eU[nU])
        }
        return UU
      }, qe.apply(this, arguments)
    }

    function ue(UU, jU) {
      return function(UU) {
        if (Array.isArray(UU)) return UU
      }(UU) || function(UU, jU) {
        var eU = null == UU ? null : "undefined" != typeof Symbol && UU[Symbol.iterator] || UU["@@iterator"];
        if (null != eU) {
          var nU, FU, OU, pU, KU = [],
            TU = !0,
            wU = !1;
          try {
            if (OU = (eU = eU.call(UU)).next, 0 === jU) {
              if (Object(eU) !== eU) return;
              TU = !1
            } else
              for (; !(TU = (nU = OU.call(eU)).done) && (KU.push(nU.value), KU.length !== jU); TU = !0);
          } catch (UU) {
            wU = !0, FU = UU
          } finally {
            try {
              if (!TU && null != eU.return && (pU = eU.return(), Object(pU) !== pU)) return
            } finally {
              if (wU) throw FU
            }
          }
          return KU
        }
      }(UU, jU) || te(UU, jU) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Ae(UU, jU) {
      if (null == UU) return {};
      var eU, nU, FU = function(UU, jU) {
        if (null == UU) return {};
        var eU = {};
        for (var nU in UU)
          if (Object.prototype.hasOwnProperty.call(UU, nU)) {
            if (jU.indexOf(nU) >= 0) continue;
            eU[nU] = UU[nU]
          } return eU
      }(UU, jU);
      if (Object.getOwnPropertySymbols) {
        var OU = Object.getOwnPropertySymbols(UU);
        for (nU = 0; nU < OU.length; nU++) eU = OU[nU], jU.indexOf(eU) >= 0 || Object.prototype.propertyIsEnumerable.call(UU, eU) && (FU[eU] = UU[eU])
      }
      return FU
    }

    function le(UU, jU) {
      for (var eU = 0; eU < jU.length; eU++) {
        var nU = jU[eU];
        nU.enumerable = nU.enumerable || !1, nU.configurable = !0, "value" in nU && (nU.writable = !0), Object.defineProperty(UU, Se(nU.key), nU)
      }
    }

    function Je(UU, jU, eU) {
      return jU = ae(jU),
        function(UU, jU) {
          if (jU && ("object" === we(jU) || "function" === typeof jU)) return jU;
          if (void 0 !== jU) throw new TypeError("Derived constructors may only return object or undefined");
          return function(UU) {
            if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return UU
          }(UU)
        }(UU, We() ? Reflect.construct(jU, eU || [], ae(UU).constructor) : jU.apply(UU, eU))
    }

    function We() {
      try {
        var UU = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (UU) {}
      return (We = function() {
        return !!UU
      })()
    }

    function ae(UU) {
      return ae = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(UU) {
        return UU.__proto__ || Object.getPrototypeOf(UU)
      }, ae(UU)
    }

    function ze(UU, jU) {
      return ze = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(UU, jU) {
        return UU.__proto__ = jU, UU
      }, ze(UU, jU)
    }

    function fe(UU) {
      return function(UU) {
        if (Array.isArray(UU)) return He(UU)
      }(UU) || function(UU) {
        if ("undefined" !== typeof Symbol && null != UU[Symbol.iterator] || null != UU["@@iterator"]) return Array.from(UU)
      }(UU) || te(UU) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function te(UU, jU) {
      if (UU) {
        if ("string" === typeof UU) return He(UU, jU);
        var eU = Object.prototype.toString.call(UU).slice(8, -1);
        return "Object" === eU && UU.constructor && (eU = UU.constructor.name), "Map" === eU || "Set" === eU ? Array.from(UU) : "Arguments" === eU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eU) ? He(UU, jU) : void 0
      }
    }

    function He(UU, jU) {
      (null == jU || jU > UU.length) && (jU = UU.length);
      for (var eU = 0, nU = new Array(jU); eU < jU; eU++) nU[eU] = UU[eU];
      return nU
    }

    function De(UU, jU) {
      var eU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var nU = Object.getOwnPropertySymbols(UU);
        jU && (nU = nU.filter((function(jU) {
          return Object.getOwnPropertyDescriptor(UU, jU).enumerable
        }))), eU.push.apply(eU, nU)
      }
      return eU
    }

    function Re(UU) {
      for (var jU = 1; jU < arguments.length; jU++) {
        var eU = null != arguments[jU] ? arguments[jU] : {};
        jU % 2 ? De(Object(eU), !0).forEach((function(jU) {
          Le(UU, jU, eU[jU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(eU)) : De(Object(eU)).forEach((function(jU) {
          Object.defineProperty(UU, jU, Object.getOwnPropertyDescriptor(eU, jU))
        }))
      }
      return UU
    }

    function Le(UU, jU, eU) {
      return (jU = Se(jU)) in UU ? Object.defineProperty(UU, jU, {
        value: eU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[jU] = eU, UU
    }

    function Se(UU) {
      var jU = function(UU, jU) {
        if ("object" != we(UU) || !UU) return UU;
        var eU = UU[Symbol.toPrimitive];
        if (void 0 !== eU) {
          var nU = eU.call(UU, jU || "default");
          if ("object" != we(nU)) return nU;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === jU ? String : Number)(UU)
      }(UU, "string");
      return "symbol" == we(jU) ? jU : jU + ""
    }
    var ce = {
        xAxis: ["bottom", "top"],
        yAxis: ["left", "right"]
      },
      Ne = {
        width: "100%",
        height: "100%"
      },
      Xe = {
        x: 0,
        y: 0
      };

    function oe(UU) {
      return UU
    }
    var Ee = function(UU, jU) {
      var eU = jU.graphicalItems,
        nU = jU.dataStartIndex,
        FU = jU.dataEndIndex,
        OU = (null !== eU && void 0 !== eU ? eU : []).reduce((function(UU, jU) {
          var eU = jU.props.data;
          return eU && eU.length ? [].concat(fe(UU), fe(eU)) : UU
        }), []);
      return OU.length > 0 ? OU : UU && UU.length && (0, oU.B)(nU) && (0, oU.B)(FU) ? UU.slice(nU, FU + 1) : []
    };

    function Be(UU) {
      return "number" === UU ? [0, "auto"] : void 0
    }
    var Ze = function(UU, jU, eU, nU) {
        var FU = UU.graphicalItems,
          OU = UU.tooltipAxis,
          pU = Ee(jU, UU);
        return eU < 0 || !FU || !FU.length || eU >= pU.length ? null : FU.reduce((function(FU, KU) {
          var TU, wU, qU = null !== (TU = KU.props.data) && void 0 !== TU ? TU : jU;
          if (qU && UU.dataStartIndex + UU.dataEndIndex !== 0 && UU.dataEndIndex - UU.dataStartIndex >= eU && (qU = qU.slice(UU.dataStartIndex, UU.dataEndIndex + 1)), OU.dataKey && !OU.allowDuplicatedCategory) {
            var uU = void 0 === qU ? pU : qU;
            wU = (0, oU.g)(uU, OU.dataKey, nU)
          } else wU = qU && qU[eU] || pU[eU];
          return wU ? [].concat(fe(FU), [(0, XU.ab)(KU, wU)]) : FU
        }), [])
      },
      re = function(UU, jU, eU, nU) {
        var FU = nU || {
            x: UU.chartX,
            y: UU.chartY
          },
          OU = function(UU, jU) {
            return "horizontal" === jU ? UU.x : "vertical" === jU ? UU.y : "centric" === jU ? UU.angle : UU.radius
          }(FU, eU),
          pU = UU.orderedTooltipTicks,
          KU = UU.tooltipAxis,
          TU = UU.tooltipTicks,
          wU = (0, XU.d)(OU, pU, TU, KU);
        if (wU >= 0 && TU) {
          var qU = TU[wU] && TU[wU].value,
            uU = Ze(UU, jU, wU, qU),
            AU = function(UU, jU, eU, nU) {
              var FU = jU.find((function(UU) {
                return UU && UU.index === eU
              }));
              if (FU) {
                if ("horizontal" === UU) return {
                  x: FU.coordinate,
                  y: nU.y
                };
                if ("vertical" === UU) return {
                  x: nU.x,
                  y: FU.coordinate
                };
                if ("centric" === UU) {
                  var OU = FU.coordinate,
                    pU = nU.radius;
                  return Re(Re(Re({}, nU), (0, Ej.g)(nU.cx, nU.cy, pU, OU)), {}, {
                    angle: OU,
                    radius: pU
                  })
                }
                var KU = FU.coordinate,
                  TU = nU.angle;
                return Re(Re(Re({}, nU), (0, Ej.g)(nU.cx, nU.cy, KU, TU)), {}, {
                  angle: TU,
                  radius: KU
                })
              }
              return Xe
            }(eU, pU, wU, FU);
          return {
            activeTooltipIndex: wU,
            activeLabel: qU,
            activePayload: uU,
            activeCoordinate: AU
          }
        }
        return null
      },
      Ye = function(UU, jU) {
        var eU = jU.axes,
          nU = jU.graphicalItems,
          FU = jU.axisType,
          pU = jU.axisIdKey,
          KU = jU.stackGroups,
          TU = jU.dataStartIndex,
          qU = jU.dataEndIndex,
          uU = UU.layout,
          AU = UU.children,
          lU = UU.stackOffset,
          JU = (0, XU.eb)(uU, FU);
        return eU.reduce((function(jU, eU) {
          var WU, aU = void 0 !== eU.type.defaultProps ? Re(Re({}, eU.type.defaultProps), eU.props) : eU.props,
            zU = aU.type,
            fU = aU.dataKey,
            tU = aU.allowDataOverflow,
            HU = aU.allowDuplicatedCategory,
            DU = aU.scale,
            RU = aU.ticks,
            LU = aU.includeHidden,
            SU = aU[pU];
          if (jU[SU]) return jU;
          var cU, NU, EU, BU = Ee(UU.data, {
              graphicalItems: nU.filter((function(UU) {
                var jU;
                return (pU in UU.props ? UU.props[pU] : null === (jU = UU.type.defaultProps) || void 0 === jU ? void 0 : jU[pU]) === SU
              })),
              dataStartIndex: TU,
              dataEndIndex: qU
            }),
            ZU = BU.length;
          (function(UU, jU, eU) {
            if ("number" === eU && !0 === jU && Array.isArray(UU)) {
              var nU = null === UU || void 0 === UU ? void 0 : UU[0],
                FU = null === UU || void 0 === UU ? void 0 : UU[1];
              if (nU && FU && (0, oU.B)(nU) && (0, oU.B)(FU)) return !0
            }
            return !1
          })(aU.domain, tU, zU) && (cU = (0, XU.lb)(aU.domain, null, tU), !JU || "number" !== zU && "auto" === DU || (EU = (0, XU.D)(BU, fU, "category")));
          var rU = Be(zU);
          if (!cU || 0 === cU.length) {
            var YU, IU = null !== (YU = aU.domain) && void 0 !== YU ? YU : rU;
            if (fU) {
              if (cU = (0, XU.D)(BU, fU, zU), "category" === zU && JU) {
                var GU = (0, oU.q)(cU);
                HU && GU ? (NU = cU, cU = wU()(0, ZU)) : HU || (cU = (0, XU.fb)(IU, cU, eU).reduce((function(UU, jU) {
                  return UU.indexOf(jU) >= 0 ? UU : [].concat(fe(UU), [jU])
                }), []))
              } else if ("category" === zU) cU = HU ? cU.filter((function(UU) {
                return "" !== UU && !OU()(UU)
              })) : (0, XU.fb)(IU, cU, eU).reduce((function(UU, jU) {
                return UU.indexOf(jU) >= 0 || "" === jU || OU()(jU) ? UU : [].concat(fe(UU), [jU])
              }), []);
              else if ("number" === zU) {
                var hU = (0, XU.gb)(BU, nU.filter((function(UU) {
                  var jU, eU, nU = pU in UU.props ? UU.props[pU] : null === (jU = UU.type.defaultProps) || void 0 === jU ? void 0 : jU[pU],
                    FU = "hide" in UU.props ? UU.props.hide : null === (eU = UU.type.defaultProps) || void 0 === eU ? void 0 : eU.hide;
                  return nU === SU && (LU || !FU)
                })), fU, FU, uU);
                hU && (cU = hU)
              }!JU || "number" !== zU && "auto" === DU || (EU = (0, XU.D)(BU, fU, "category"))
            } else cU = JU ? wU()(0, ZU) : KU && KU[SU] && KU[SU].hasStack && "number" === zU ? "expand" === lU ? [0, 1] : (0, XU.L)(KU[SU].stackGroups, TU, qU) : (0, XU.H)(BU, nU.filter((function(UU) {
              var jU = pU in UU.props ? UU.props[pU] : UU.type.defaultProps[pU],
                eU = "hide" in UU.props ? UU.props.hide : UU.type.defaultProps.hide;
              return jU === SU && (LU || !eU)
            })), zU, uU, !0);
            if ("number" === zU) cU = oj(AU, cU, SU, FU, RU), IU && (cU = (0, XU.lb)(IU, cU, tU));
            else if ("category" === zU && IU) {
              var VU = IU;
              cU.every((function(UU) {
                return VU.indexOf(UU) >= 0
              })) && (cU = VU)
            }
          }
          return Re(Re({}, jU), {}, Le({}, SU, Re(Re({}, aU), {}, {
            axisType: FU,
            domain: cU,
            categoricalDomain: EU,
            duplicateDomain: NU,
            originalDomain: null !== (WU = aU.domain) && void 0 !== WU ? WU : rU,
            isCategorical: JU,
            layout: uU
          })))
        }), {})
      },
      Ie = function(UU, jU) {
        var eU = jU.axisType,
          nU = void 0 === eU ? "xAxis" : eU,
          FU = jU.AxisComp,
          OU = jU.graphicalItems,
          pU = jU.stackGroups,
          KU = jU.dataStartIndex,
          TU = jU.dataEndIndex,
          qU = UU.children,
          AU = "".concat(nU, "Id"),
          lU = (0, SU.f)(qU, FU),
          JU = {};
        return lU && lU.length ? JU = Ye(UU, {
          axes: lU,
          graphicalItems: OU,
          axisType: nU,
          axisIdKey: AU,
          stackGroups: pU,
          dataStartIndex: KU,
          dataEndIndex: TU
        }) : OU && OU.length && (JU = function(UU, jU) {
          var eU = jU.graphicalItems,
            nU = jU.Axis,
            FU = jU.axisType,
            OU = jU.axisIdKey,
            pU = jU.stackGroups,
            KU = jU.dataStartIndex,
            TU = jU.dataEndIndex,
            qU = UU.layout,
            AU = UU.children,
            lU = Ee(UU.data, {
              graphicalItems: eU,
              dataStartIndex: KU,
              dataEndIndex: TU
            }),
            JU = lU.length,
            WU = (0, XU.eb)(qU, FU),
            aU = -1;
          return eU.reduce((function(UU, jU) {
            var zU, fU = (void 0 !== jU.type.defaultProps ? Re(Re({}, jU.type.defaultProps), jU.props) : jU.props)[OU],
              tU = Be("number");
            return UU[fU] ? UU : (aU++, WU ? zU = wU()(0, JU) : pU && pU[fU] && pU[fU].hasStack ? (zU = (0, XU.L)(pU[fU].stackGroups, KU, TU), zU = oj(AU, zU, fU, FU)) : (zU = (0, XU.lb)(tU, (0, XU.H)(lU, eU.filter((function(UU) {
              var jU, eU, nU = OU in UU.props ? UU.props[OU] : null === (jU = UU.type.defaultProps) || void 0 === jU ? void 0 : jU[OU],
                FU = "hide" in UU.props ? UU.props.hide : null === (eU = UU.type.defaultProps) || void 0 === eU ? void 0 : eU.hide;
              return nU === fU && !FU
            })), "number", qU), nU.defaultProps.allowDataOverflow), zU = oj(AU, zU, fU, FU)), Re(Re({}, UU), {}, Le({}, fU, Re(Re({
              axisType: FU
            }, nU.defaultProps), {}, {
              hide: !0,
              orientation: uU()(ce, "".concat(FU, ".").concat(aU % 2), null),
              domain: zU,
              originalDomain: tU,
              isCategorical: WU,
              layout: qU
            }))))
          }), {})
        }(UU, {
          Axis: FU,
          graphicalItems: OU,
          axisType: nU,
          axisIdKey: AU,
          stackGroups: pU,
          dataStartIndex: KU,
          dataEndIndex: TU
        })), JU
      },
      Ge = function(UU) {
        var jU = UU.children,
          eU = UU.defaultShowTooltip,
          nU = (0, SU.i)(jU, bU),
          FU = 0,
          OU = 0;
        return UU.data && 0 !== UU.data.length && (OU = UU.data.length - 1), nU && nU.props && (nU.props.startIndex >= 0 && (FU = nU.props.startIndex), nU.props.endIndex >= 0 && (OU = nU.props.endIndex)), {
          chartX: 0,
          chartY: 0,
          dataStartIndex: FU,
          dataEndIndex: OU,
          activeTooltipIndex: -1,
          isTooltipActive: Boolean(eU)
        }
      },
      he = function(UU) {
        return "horizontal" === UU ? {
          numericAxisName: "yAxis",
          cateAxisName: "xAxis"
        } : "vertical" === UU ? {
          numericAxisName: "xAxis",
          cateAxisName: "yAxis"
        } : "centric" === UU ? {
          numericAxisName: "radiusAxis",
          cateAxisName: "angleAxis"
        } : {
          numericAxisName: "angleAxis",
          cateAxisName: "radiusAxis"
        }
      },
      Ve = function(UU, jU) {
        return "xAxis" === jU ? UU[jU].width : "yAxis" === jU ? UU[jU].height : void 0
      },
      ye = function(UU) {
        var jU = UU.chartName,
          eU = UU.GraphicalChild,
          FU = UU.defaultTooltipEventType,
          pU = void 0 === FU ? "axis" : FU,
          TU = UU.validateTooltipEventTypes,
          wU = void 0 === TU ? ["axis"] : TU,
          qU = UU.axisComponents,
          AU = UU.legendContent,
          JU = UU.formatAxisMap,
          cU = UU.defaultProps,
          NU = function(UU, jU) {
            var eU = jU.graphicalItems,
              nU = jU.stackGroups,
              FU = jU.offset,
              pU = jU.updateId,
              KU = jU.dataStartIndex,
              TU = jU.dataEndIndex,
              wU = UU.barSize,
              uU = UU.layout,
              AU = UU.barGap,
              lU = UU.barCategoryGap,
              JU = UU.maxBarSize,
              WU = he(uU),
              aU = WU.numericAxisName,
              fU = WU.cateAxisName,
              tU = function(UU) {
                return !(!UU || !UU.length) && UU.some((function(UU) {
                  var jU = (0, SU.l)(UU && UU.type);
                  return jU && jU.indexOf("Bar") >= 0
                }))
              }(eU),
              HU = [];
            return eU.forEach((function(eU, WU) {
              var DU = Ee(UU.data, {
                  graphicalItems: [eU],
                  dataStartIndex: KU,
                  dataEndIndex: TU
                }),
                RU = void 0 !== eU.type.defaultProps ? Re(Re({}, eU.type.defaultProps), eU.props) : eU.props,
                LU = RU.dataKey,
                cU = RU.maxBarSize,
                NU = RU["".concat(aU, "Id")],
                oU = RU["".concat(fU, "Id")],
                EU = qU.reduce((function(UU, eU) {
                  var nU = jU["".concat(eU.axisType, "Map")],
                    FU = RU["".concat(eU.axisType, "Id")];
                  nU && nU[FU] || "zAxis" === eU.axisType || (0, zU.d)(!1);
                  var OU = nU[FU];
                  return Re(Re({}, UU), {}, Le(Le({}, eU.axisType, OU), "".concat(eU.axisType, "Ticks"), (0, XU.X)(OU)))
                }), {}),
                BU = EU[fU],
                ZU = EU["".concat(fU, "Ticks")],
                rU = nU && nU[NU] && nU[NU].hasStack && (0, XU.T)(eU, nU[NU].stackGroups),
                YU = (0, SU.l)(eU.type).indexOf("Bar") >= 0,
                IU = (0, XU.m)(BU, ZU),
                GU = [],
                hU = tU && (0, XU.s)({
                  barSize: wU,
                  stackGroups: nU,
                  totalSize: Ve(EU, fU)
                });
              if (YU) {
                var VU, yU, iU = OU()(cU) ? JU : cU,
                  gU = null !== (VU = null !== (yU = (0, XU.m)(BU, ZU, !0)) && void 0 !== yU ? yU : iU) && void 0 !== VU ? VU : 0;
                GU = (0, XU.p)({
                  barGap: AU,
                  barCategoryGap: lU,
                  bandSize: gU !== IU ? gU : IU,
                  sizeList: hU[oU],
                  maxBarSize: iU
                }), gU !== IU && (GU = GU.map((function(UU) {
                  return Re(Re({}, UU), {}, {
                    position: Re(Re({}, UU.position), {}, {
                      offset: UU.position.offset - gU / 2
                    })
                  })
                })))
              }
              var QU = eU && eU.type && eU.type.getComposedData;
              QU && HU.push({
                props: Re(Re({}, QU(Re(Re({}, EU), {}, {
                  displayedData: DU,
                  props: UU,
                  dataKey: LU,
                  item: eU,
                  bandSize: IU,
                  barPosition: GU,
                  offset: FU,
                  stackedData: rU,
                  layout: uU,
                  dataStartIndex: KU,
                  dataEndIndex: TU
                }))), {}, Le(Le(Le({
                  key: eU.key || "item-".concat(WU)
                }, aU, EU[aU]), fU, EU[fU]), "animationId", pU)),
                childIndex: (0, SU.w)(eU, UU.children),
                item: eU
              })
            })), HU
          },
          EU = function(UU, nU) {
            var FU = UU.props,
              OU = UU.dataStartIndex,
              pU = UU.dataEndIndex,
              KU = UU.updateId;
            if (!(0, SU.C)({
                props: FU
              })) return null;
            var TU = FU.children,
              wU = FU.layout,
              AU = FU.stackOffset,
              WU = FU.data,
              aU = FU.reverseStackOrder,
              zU = he(wU),
              fU = zU.numericAxisName,
              tU = zU.cateAxisName,
              HU = (0, SU.f)(TU, eU),
              RU = (0, XU.Q)(WU, HU, "".concat(fU, "Id"), "".concat(tU, "Id"), AU, aU),
              LU = qU.reduce((function(UU, jU) {
                var eU = "".concat(jU.axisType, "Map");
                return Re(Re({}, UU), {}, Le({}, eU, Ie(FU, Re(Re({}, jU), {}, {
                  graphicalItems: HU,
                  stackGroups: jU.axisType === fU && RU,
                  dataStartIndex: OU,
                  dataEndIndex: pU
                }))))
              }), {}),
              cU = function(UU, jU) {
                var eU = UU.props,
                  nU = UU.graphicalItems,
                  FU = UU.xAxisMap,
                  OU = void 0 === FU ? {} : FU,
                  pU = UU.yAxisMap,
                  KU = void 0 === pU ? {} : pU,
                  TU = eU.width,
                  wU = eU.height,
                  qU = eU.children,
                  AU = eU.margin || {},
                  lU = (0, SU.i)(qU, bU),
                  JU = (0, SU.i)(qU, DU.e),
                  WU = Object.keys(KU).reduce((function(UU, jU) {
                    var eU = KU[jU],
                      nU = eU.orientation;
                    return eU.mirror || eU.hide ? UU : Re(Re({}, UU), {}, Le({}, nU, UU[nU] + eU.width))
                  }), {
                    left: AU.left || 0,
                    right: AU.right || 0
                  }),
                  aU = Object.keys(OU).reduce((function(UU, jU) {
                    var eU = OU[jU],
                      nU = eU.orientation;
                    return eU.mirror || eU.hide ? UU : Re(Re({}, UU), {}, Le({}, nU, uU()(UU, "".concat(nU)) + eU.height))
                  }), {
                    top: AU.top || 0,
                    bottom: AU.bottom || 0
                  }),
                  zU = Re(Re({}, aU), WU),
                  fU = zU.bottom;
                lU && (zU.bottom += lU.props.height || bU.defaultProps.height), JU && jU && (zU = (0, XU.c)(zU, nU, eU, jU));
                var tU = TU - zU.left - zU.right,
                  HU = wU - zU.top - zU.bottom;
                return Re(Re({
                  brushBottom: fU
                }, zU), {}, {
                  width: Math.max(tU, 0),
                  height: Math.max(HU, 0)
                })
              }(Re(Re({}, LU), {}, {
                props: FU,
                graphicalItems: HU
              }), null === nU || void 0 === nU ? void 0 : nU.legendBBox);
            Object.keys(LU).forEach((function(UU) {
              LU[UU] = JU(FU, LU[UU], cU, UU.replace("Map", ""), jU)
            }));
            var EU = function(UU) {
                var jU = (0, oU.k)(UU),
                  eU = (0, XU.X)(jU, !1, !0);
                return {
                  tooltipTicks: eU,
                  orderedTooltipTicks: lU()(eU, (function(UU) {
                    return UU.coordinate
                  })),
                  tooltipAxis: jU,
                  tooltipAxisBandSize: (0, XU.m)(jU, eU)
                }
              }(LU["".concat(tU, "Map")]),
              BU = NU(FU, Re(Re({}, LU), {}, {
                dataStartIndex: OU,
                dataEndIndex: pU,
                updateId: KU,
                graphicalItems: HU,
                stackGroups: RU,
                offset: cU
              }));
            return Re(Re({
              formattedGraphicalItems: BU,
              graphicalItems: HU,
              offset: cU,
              stackGroups: RU
            }, EU), LU)
          },
          BU = function(UU) {
            function eU(UU) {
              var FU, pU, TU;
              return function(UU, jU) {
                if (!(UU instanceof jU)) throw new TypeError("Cannot call a class as a function")
              }(this, eU), Le(TU = Je(this, eU, [UU]), "eventEmitterSymbol", Symbol("rechartsEventEmitter")), Le(TU, "accessibilityManager", new ij), Le(TU, "handleLegendBBoxUpdate", (function(UU) {
                if (UU) {
                  var jU = TU.state,
                    eU = jU.dataStartIndex,
                    nU = jU.dataEndIndex,
                    FU = jU.updateId;
                  TU.setState(Re({
                    legendBBox: UU
                  }, EU({
                    props: TU.props,
                    dataStartIndex: eU,
                    dataEndIndex: nU,
                    updateId: FU
                  }, Re(Re({}, TU.state), {}, {
                    legendBBox: UU
                  }))))
                }
              })), Le(TU, "handleReceiveSyncEvent", (function(UU, jU, eU) {
                if (TU.props.syncId === UU) {
                  if (eU === TU.eventEmitterSymbol && "function" !== typeof TU.props.syncMethod) return;
                  TU.applySyncEvent(jU)
                }
              })), Le(TU, "handleBrushChange", (function(UU) {
                var jU = UU.startIndex,
                  eU = UU.endIndex;
                if (jU !== TU.state.dataStartIndex || eU !== TU.state.dataEndIndex) {
                  var nU = TU.state.updateId;
                  TU.setState((function() {
                    return Re({
                      dataStartIndex: jU,
                      dataEndIndex: eU
                    }, EU({
                      props: TU.props,
                      dataStartIndex: jU,
                      dataEndIndex: eU,
                      updateId: nU
                    }, TU.state))
                  })), TU.triggerSyncEvent({
                    dataStartIndex: jU,
                    dataEndIndex: eU
                  })
                }
              })), Le(TU, "handleMouseEnter", (function(UU) {
                var jU = TU.getMouseInfo(UU);
                if (jU) {
                  var eU = Re(Re({}, jU), {}, {
                    isTooltipActive: !0
                  });
                  TU.setState(eU), TU.triggerSyncEvent(eU);
                  var nU = TU.props.onMouseEnter;
                  KU()(nU) && nU(eU, UU)
                }
              })), Le(TU, "triggeredAfterMouseMove", (function(UU) {
                var jU = TU.getMouseInfo(UU),
                  eU = jU ? Re(Re({}, jU), {}, {
                    isTooltipActive: !0
                  }) : {
                    isTooltipActive: !1
                  };
                TU.setState(eU), TU.triggerSyncEvent(eU);
                var nU = TU.props.onMouseMove;
                KU()(nU) && nU(eU, UU)
              })), Le(TU, "handleItemMouseEnter", (function(UU) {
                TU.setState((function() {
                  return {
                    isTooltipActive: !0,
                    activeItem: UU,
                    activePayload: UU.tooltipPayload,
                    activeCoordinate: UU.tooltipPosition || {
                      x: UU.cx,
                      y: UU.cy
                    }
                  }
                }))
              })), Le(TU, "handleItemMouseLeave", (function() {
                TU.setState((function() {
                  return {
                    isTooltipActive: !1
                  }
                }))
              })), Le(TU, "handleMouseMove", (function(UU) {
                UU.persist(), TU.throttleTriggeredAfterMouseMove(UU)
              })), Le(TU, "handleMouseLeave", (function(UU) {
                TU.throttleTriggeredAfterMouseMove.cancel();
                var jU = {
                  isTooltipActive: !1
                };
                TU.setState(jU), TU.triggerSyncEvent(jU);
                var eU = TU.props.onMouseLeave;
                KU()(eU) && eU(jU, UU)
              })), Le(TU, "handleOuterEvent", (function(UU) {
                var jU, eU = (0, SU.n)(UU),
                  nU = uU()(TU.props, "".concat(eU));
                eU && KU()(nU) && nU(null !== (jU = /.*touch.*/i.test(eU) ? TU.getMouseInfo(UU.changedTouches[0]) : TU.getMouseInfo(UU)) && void 0 !== jU ? jU : {}, UU)
              })), Le(TU, "handleClick", (function(UU) {
                var jU = TU.getMouseInfo(UU);
                if (jU) {
                  var eU = Re(Re({}, jU), {}, {
                    isTooltipActive: !0
                  });
                  TU.setState(eU), TU.triggerSyncEvent(eU);
                  var nU = TU.props.onClick;
                  KU()(nU) && nU(eU, UU)
                }
              })), Le(TU, "handleMouseDown", (function(UU) {
                var jU = TU.props.onMouseDown;
                KU()(jU) && jU(TU.getMouseInfo(UU), UU)
              })), Le(TU, "handleMouseUp", (function(UU) {
                var jU = TU.props.onMouseUp;
                KU()(jU) && jU(TU.getMouseInfo(UU), UU)
              })), Le(TU, "handleTouchMove", (function(UU) {
                null != UU.changedTouches && UU.changedTouches.length > 0 && TU.throttleTriggeredAfterMouseMove(UU.changedTouches[0])
              })), Le(TU, "handleTouchStart", (function(UU) {
                null != UU.changedTouches && UU.changedTouches.length > 0 && TU.handleMouseDown(UU.changedTouches[0])
              })), Le(TU, "handleTouchEnd", (function(UU) {
                null != UU.changedTouches && UU.changedTouches.length > 0 && TU.handleMouseUp(UU.changedTouches[0])
              })), Le(TU, "handleDoubleClick", (function(UU) {
                var jU = TU.props.onDoubleClick;
                KU()(jU) && jU(TU.getMouseInfo(UU), UU)
              })), Le(TU, "handleContextMenu", (function(UU) {
                var jU = TU.props.onContextMenu;
                KU()(jU) && jU(TU.getMouseInfo(UU), UU)
              })), Le(TU, "triggerSyncEvent", (function(UU) {
                void 0 !== TU.props.syncId && rj.emit(Yj, TU.props.syncId, UU, TU.eventEmitterSymbol)
              })), Le(TU, "applySyncEvent", (function(UU) {
                var jU = TU.props,
                  eU = jU.layout,
                  nU = jU.syncMethod,
                  FU = TU.state.updateId,
                  OU = UU.dataStartIndex,
                  pU = UU.dataEndIndex;
                if (void 0 !== UU.dataStartIndex || void 0 !== UU.dataEndIndex) TU.setState(Re({
                  dataStartIndex: OU,
                  dataEndIndex: pU
                }, EU({
                  props: TU.props,
                  dataStartIndex: OU,
                  dataEndIndex: pU,
                  updateId: FU
                }, TU.state)));
                else if (void 0 !== UU.activeTooltipIndex) {
                  var KU = UU.chartX,
                    wU = UU.chartY,
                    qU = UU.activeTooltipIndex,
                    uU = TU.state,
                    AU = uU.offset,
                    lU = uU.tooltipTicks;
                  if (!AU) return;
                  if ("function" === typeof nU) qU = nU(lU, UU);
                  else if ("value" === nU) {
                    qU = -1;
                    for (var JU = 0; JU < lU.length; JU++)
                      if (lU[JU].value === UU.activeLabel) {
                        qU = JU;
                        break
                      }
                  }
                  var WU = Re(Re({}, AU), {}, {
                      x: AU.left,
                      y: AU.top
                    }),
                    aU = Math.min(KU, WU.x + WU.width),
                    zU = Math.min(wU, WU.y + WU.height),
                    fU = lU[qU] && lU[qU].value,
                    tU = Ze(TU.state, TU.props.data, qU),
                    HU = lU[qU] ? {
                      x: "horizontal" === eU ? lU[qU].coordinate : aU,
                      y: "horizontal" === eU ? zU : lU[qU].coordinate
                    } : Xe;
                  TU.setState(Re(Re({}, UU), {}, {
                    activeLabel: fU,
                    activeCoordinate: HU,
                    activePayload: tU,
                    activeTooltipIndex: qU
                  }))
                } else TU.setState(UU)
              })), Le(TU, "renderCursor", (function(UU) {
                var eU, FU = TU.state,
                  OU = FU.isTooltipActive,
                  pU = FU.activeCoordinate,
                  KU = FU.activePayload,
                  wU = FU.offset,
                  qU = FU.activeTooltipIndex,
                  uU = FU.tooltipAxisBandSize,
                  AU = TU.getTooltipEventType(),
                  lU = null !== (eU = UU.props.active) && void 0 !== eU ? eU : OU,
                  JU = TU.props.layout,
                  WU = UU.key || "_recharts-cursor";
                return nU.createElement(Oe, {
                  key: WU,
                  activeCoordinate: pU,
                  activePayload: KU,
                  activeTooltipIndex: qU,
                  chartName: jU,
                  element: UU,
                  isActive: lU,
                  layout: JU,
                  offset: wU,
                  tooltipAxisBandSize: uU,
                  tooltipEventType: AU
                })
              })), Le(TU, "renderPolarAxis", (function(UU, jU, eU) {
                var FU = uU()(UU, "type.axisType"),
                  OU = uU()(TU.state, "".concat(FU, "Map")),
                  pU = UU.type.defaultProps,
                  KU = void 0 !== pU ? Re(Re({}, pU), UU.props) : UU.props,
                  wU = OU && OU[KU["".concat(FU, "Id")]];
                return (0, nU.cloneElement)(UU, Re(Re({}, wU), {}, {
                  className: (0, aU.e)(FU, wU.className),
                  key: UU.key || "".concat(jU, "-").concat(eU),
                  ticks: (0, XU.X)(wU, !0)
                }))
              })), Le(TU, "renderPolarGrid", (function(UU) {
                var jU = UU.props,
                  eU = jU.radialLines,
                  FU = jU.polarAngles,
                  OU = jU.polarRadius,
                  pU = TU.state,
                  KU = pU.radiusAxisMap,
                  wU = pU.angleAxisMap,
                  qU = (0, oU.k)(KU),
                  uU = (0, oU.k)(wU),
                  AU = uU.cx,
                  lU = uU.cy,
                  JU = uU.innerRadius,
                  WU = uU.outerRadius;
                return (0, nU.cloneElement)(UU, {
                  polarAngles: Array.isArray(FU) ? FU : (0, XU.X)(uU, !0).map((function(UU) {
                    return UU.coordinate
                  })),
                  polarRadius: Array.isArray(OU) ? OU : (0, XU.X)(qU, !0).map((function(UU) {
                    return UU.coordinate
                  })),
                  cx: AU,
                  cy: lU,
                  innerRadius: JU,
                  outerRadius: WU,
                  key: UU.key || "polar-grid",
                  radialLines: eU
                })
              })), Le(TU, "renderLegend", (function() {
                var UU = TU.state.formattedGraphicalItems,
                  jU = TU.props,
                  eU = jU.children,
                  FU = jU.width,
                  OU = jU.height,
                  pU = TU.props.margin || {},
                  KU = FU - (pU.left || 0) - (pU.right || 0),
                  wU = (0, xU.d)({
                    children: eU,
                    formattedGraphicalItems: UU,
                    legendWidth: KU,
                    legendContent: AU
                  });
                if (!wU) return null;
                var qU = wU.item,
                  uU = Ae(wU, Ke);
                return (0, nU.cloneElement)(qU, Re(Re({}, uU), {}, {
                  chartWidth: FU,
                  chartHeight: OU,
                  margin: pU,
                  onBBoxUpdate: TU.handleLegendBBoxUpdate
                }))
              })), Le(TU, "renderTooltip", (function() {
                var UU, jU = TU.props,
                  eU = jU.children,
                  FU = jU.accessibilityLayer,
                  OU = (0, SU.i)(eU, HU.b);
                if (!OU) return null;
                var pU = TU.state,
                  KU = pU.isTooltipActive,
                  wU = pU.activeCoordinate,
                  qU = pU.activePayload,
                  uU = pU.activeLabel,
                  AU = pU.offset,
                  lU = null !== (UU = OU.props.active) && void 0 !== UU ? UU : KU;
                return (0, nU.cloneElement)(OU, {
                  viewBox: Re(Re({}, AU), {}, {
                    x: AU.left,
                    y: AU.top
                  }),
                  active: lU,
                  label: uU,
                  payload: lU ? qU : [],
                  coordinate: wU,
                  accessibilityLayer: FU
                })
              })), Le(TU, "renderBrush", (function(UU) {
                var jU = TU.props,
                  eU = jU.margin,
                  FU = jU.data,
                  OU = TU.state,
                  pU = OU.offset,
                  KU = OU.dataStartIndex,
                  wU = OU.dataEndIndex,
                  qU = OU.updateId;
                return (0, nU.cloneElement)(UU, {
                  key: UU.key || "_recharts-brush",
                  onChange: (0, XU.f)(TU.handleBrushChange, UU.props.onChange),
                  data: FU,
                  x: (0, oU.B)(UU.props.x) ? UU.props.x : pU.left,
                  y: (0, oU.B)(UU.props.y) ? UU.props.y : pU.top + pU.height + pU.brushBottom - (eU.bottom || 0),
                  width: (0, oU.B)(UU.props.width) ? UU.props.width : pU.width,
                  startIndex: KU,
                  endIndex: wU,
                  updateId: "brush-".concat(qU)
                })
              })), Le(TU, "renderReferenceElement", (function(UU, jU, eU) {
                if (!UU) return null;
                var FU = TU.clipPathId,
                  OU = TU.state,
                  pU = OU.xAxisMap,
                  KU = OU.yAxisMap,
                  wU = OU.offset,
                  qU = UU.type.defaultProps || {},
                  uU = UU.props,
                  AU = uU.xAxisId,
                  lU = void 0 === AU ? qU.xAxisId : AU,
                  JU = uU.yAxisId,
                  WU = void 0 === JU ? qU.yAxisId : JU;
                return (0, nU.cloneElement)(UU, {
                  key: UU.key || "".concat(jU, "-").concat(eU),
                  xAxis: pU[lU],
                  yAxis: KU[WU],
                  viewBox: {
                    x: wU.left,
                    y: wU.top,
                    width: wU.width,
                    height: wU.height
                  },
                  clipPathId: FU
                })
              })), Le(TU, "renderActivePoints", (function(UU) {
                var jU = UU.item,
                  nU = UU.activePoint,
                  FU = UU.basePoint,
                  OU = UU.childIndex,
                  pU = UU.isRange,
                  KU = [],
                  TU = jU.props.key,
                  wU = void 0 !== jU.item.type.defaultProps ? Re(Re({}, jU.item.type.defaultProps), jU.item.props) : jU.item.props,
                  qU = wU.activeDot,
                  uU = Re(Re({
                    index: OU,
                    dataKey: wU.dataKey,
                    cx: nU.x,
                    cy: nU.y,
                    r: 4,
                    fill: (0, XU.O)(jU.item),
                    strokeWidth: 2,
                    stroke: "#fff",
                    payload: nU.payload,
                    value: nU.value
                  }, (0, SU.b)(qU, !1)), (0, Ij.j)(qU));
                return KU.push(eU.renderActiveDot(qU, uU, "".concat(TU, "-activePoint-").concat(OU))), FU ? KU.push(eU.renderActiveDot(qU, Re(Re({}, uU), {}, {
                  cx: FU.x,
                  cy: FU.y
                }), "".concat(TU, "-basePoint-").concat(OU))) : pU && KU.push(null), KU
              })), Le(TU, "renderGraphicChild", (function(UU, jU, eU) {
                var FU = TU.filterFormatItem(UU, jU, eU);
                if (!FU) return null;
                var pU = TU.getTooltipEventType(),
                  KU = TU.state,
                  wU = KU.isTooltipActive,
                  qU = KU.tooltipAxis,
                  uU = KU.activeTooltipIndex,
                  AU = KU.activeLabel,
                  lU = TU.props.children,
                  JU = (0, SU.i)(lU, HU.b),
                  WU = FU.props,
                  aU = WU.points,
                  zU = WU.isRange,
                  fU = WU.baseLine,
                  tU = void 0 !== FU.item.type.defaultProps ? Re(Re({}, FU.item.type.defaultProps), FU.item.props) : FU.item.props,
                  DU = tU.activeDot,
                  RU = tU.hide,
                  LU = tU.activeBar,
                  cU = tU.activeShape,
                  NU = Boolean(!RU && wU && JU && (DU || LU || cU)),
                  EU = {};
                "axis" !== pU && JU && "click" === JU.props.trigger ? EU = {
                  onClick: (0, XU.f)(TU.handleItemMouseEnter, UU.props.onClick)
                } : "axis" !== pU && (EU = {
                  onMouseLeave: (0, XU.f)(TU.handleItemMouseLeave, UU.props.onMouseLeave),
                  onMouseEnter: (0, XU.f)(TU.handleItemMouseEnter, UU.props.onMouseEnter)
                });
                var BU = (0, nU.cloneElement)(UU, Re(Re({}, FU.props), EU));
                if (NU) {
                  if (!(uU >= 0)) {
                    var ZU, rU = (null !== (ZU = TU.getItemByXY(TU.state.activeCoordinate)) && void 0 !== ZU ? ZU : {
                        graphicalItem: BU
                      }).graphicalItem,
                      YU = rU.item,
                      IU = void 0 === YU ? UU : YU,
                      GU = rU.childIndex,
                      hU = Re(Re(Re({}, FU.props), EU), {}, {
                        activeIndex: GU
                      });
                    return [(0, nU.cloneElement)(IU, hU), null, null]
                  }
                  var VU, yU;
                  if (qU.dataKey && !qU.allowDuplicatedCategory) {
                    var iU = "function" === typeof qU.dataKey ? function(UU) {
                      return "function" === typeof qU.dataKey ? qU.dataKey(UU.payload) : null
                    } : "payload.".concat(qU.dataKey.toString());
                    VU = (0, oU.g)(aU, iU, AU), yU = zU && fU && (0, oU.g)(fU, iU, AU)
                  } else VU = null === aU || void 0 === aU ? void 0 : aU[uU], yU = zU && fU && fU[uU];
                  if (cU || LU) {
                    var gU = void 0 !== UU.props.activeIndex ? UU.props.activeIndex : uU;
                    return [(0, nU.cloneElement)(UU, Re(Re(Re({}, FU.props), EU), {}, {
                      activeIndex: gU
                    })), null, null]
                  }
                  if (!OU()(VU)) return [BU].concat(fe(TU.renderActivePoints({
                    item: FU,
                    activePoint: VU,
                    basePoint: yU,
                    childIndex: uU,
                    isRange: zU
                  })))
                }
                return zU ? [BU, null, null] : [BU, null]
              })), Le(TU, "renderCustomized", (function(UU, jU, eU) {
                return (0, nU.cloneElement)(UU, Re(Re({
                  key: "recharts-customized-".concat(eU)
                }, TU.props), TU.state))
              })), Le(TU, "renderMap", {
                CartesianGrid: {
                  handler: oe,
                  once: !0
                },
                ReferenceArea: {
                  handler: TU.renderReferenceElement
                },
                ReferenceLine: {
                  handler: oe
                },
                ReferenceDot: {
                  handler: TU.renderReferenceElement
                },
                XAxis: {
                  handler: oe
                },
                YAxis: {
                  handler: oe
                },
                Brush: {
                  handler: TU.renderBrush,
                  once: !0
                },
                Bar: {
                  handler: TU.renderGraphicChild
                },
                Line: {
                  handler: TU.renderGraphicChild
                },
                Area: {
                  handler: TU.renderGraphicChild
                },
                Radar: {
                  handler: TU.renderGraphicChild
                },
                RadialBar: {
                  handler: TU.renderGraphicChild
                },
                Scatter: {
                  handler: TU.renderGraphicChild
                },
                Pie: {
                  handler: TU.renderGraphicChild
                },
                Funnel: {
                  handler: TU.renderGraphicChild
                },
                Tooltip: {
                  handler: TU.renderCursor,
                  once: !0
                },
                PolarGrid: {
                  handler: TU.renderPolarGrid,
                  once: !0
                },
                PolarAngleAxis: {
                  handler: TU.renderPolarAxis
                },
                PolarRadiusAxis: {
                  handler: TU.renderPolarAxis
                },
                Customized: {
                  handler: TU.renderCustomized
                }
              }), TU.clipPathId = "".concat(null !== (FU = UU.id) && void 0 !== FU ? FU : (0, oU.H)("recharts"), "-clip"), TU.throttleTriggeredAfterMouseMove = WU()(TU.triggeredAfterMouseMove, null !== (pU = UU.throttleDelay) && void 0 !== pU ? pU : 1e3 / 60), TU.state = {}, TU
            }
            return function(UU, jU) {
              if ("function" !== typeof jU && null !== jU) throw new TypeError("Super expression must either be null or a function");
              UU.prototype = Object.create(jU && jU.prototype, {
                constructor: {
                  value: UU,
                  writable: !0,
                  configurable: !0
                }
              }), Object.defineProperty(UU, "prototype", {
                writable: !1
              }), jU && ze(UU, jU)
            }(eU, UU), FU = eU, TU = [{
              key: "componentDidMount",
              value: function() {
                var UU, jU;
                this.addListener(), this.accessibilityManager.setDetails({
                  container: this.container,
                  offset: {
                    left: null !== (UU = this.props.margin.left) && void 0 !== UU ? UU : 0,
                    top: null !== (jU = this.props.margin.top) && void 0 !== jU ? jU : 0
                  },
                  coordinateList: this.state.tooltipTicks,
                  mouseHandlerCallback: this.triggeredAfterMouseMove,
                  layout: this.props.layout
                }), this.displayDefaultTooltip()
              }
            }, {
              key: "displayDefaultTooltip",
              value: function() {
                var UU = this.props,
                  jU = UU.children,
                  eU = UU.data,
                  nU = UU.height,
                  FU = UU.layout,
                  OU = (0, SU.i)(jU, HU.b);
                if (OU) {
                  var pU = OU.props.defaultIndex;
                  if (!("number" !== typeof pU || pU < 0 || pU > this.state.tooltipTicks.length - 1)) {
                    var KU = this.state.tooltipTicks[pU] && this.state.tooltipTicks[pU].value,
                      TU = Ze(this.state, eU, pU, KU),
                      wU = this.state.tooltipTicks[pU].coordinate,
                      qU = (this.state.offset.top + nU) / 2,
                      uU = "horizontal" === FU ? {
                        x: wU,
                        y: qU
                      } : {
                        y: wU,
                        x: qU
                      },
                      AU = this.state.formattedGraphicalItems.find((function(UU) {
                        return "Scatter" === UU.item.type.name
                      }));
                    AU && (uU = Re(Re({}, uU), AU.props.points[pU].tooltipPosition), TU = AU.props.points[pU].tooltipPayload);
                    var lU = {
                      activeTooltipIndex: pU,
                      isTooltipActive: !0,
                      activeLabel: KU,
                      activePayload: TU,
                      activeCoordinate: uU
                    };
                    this.setState(lU), this.renderCursor(OU), this.accessibilityManager.setIndex(pU)
                  }
                }
              }
            }, {
              key: "getSnapshotBeforeUpdate",
              value: function(UU, jU) {
                return this.props.accessibilityLayer ? (this.state.tooltipTicks !== jU.tooltipTicks && this.accessibilityManager.setDetails({
                  coordinateList: this.state.tooltipTicks
                }), this.props.layout !== UU.layout && this.accessibilityManager.setDetails({
                  layout: this.props.layout
                }), this.props.margin !== UU.margin && this.accessibilityManager.setDetails({
                  offset: {
                    left: null !== (eU = this.props.margin.left) && void 0 !== eU ? eU : 0,
                    top: null !== (nU = this.props.margin.top) && void 0 !== nU ? nU : 0
                  }
                }), null) : null;
                var eU, nU
              }
            }, {
              key: "componentDidUpdate",
              value: function(UU) {
                (0, SU.t)([(0, SU.i)(UU.children, HU.b)], [(0, SU.i)(this.props.children, HU.b)]) || this.displayDefaultTooltip()
              }
            }, {
              key: "componentWillUnmount",
              value: function() {
                this.removeListener(), this.throttleTriggeredAfterMouseMove.cancel()
              }
            }, {
              key: "getTooltipEventType",
              value: function() {
                var UU = (0, SU.i)(this.props.children, HU.b);
                if (UU && "boolean" === typeof UU.props.shared) {
                  var jU = UU.props.shared ? "axis" : "item";
                  return wU.indexOf(jU) >= 0 ? jU : pU
                }
                return pU
              }
            }, {
              key: "getMouseInfo",
              value: function(UU) {
                if (!this.container) return null;
                var jU = this.container,
                  eU = jU.getBoundingClientRect(),
                  nU = (0, MU.b)(eU),
                  FU = {
                    chartX: Math.round(UU.pageX - nU.left),
                    chartY: Math.round(UU.pageY - nU.top)
                  },
                  OU = eU.width / jU.offsetWidth || 1,
                  pU = this.inRange(FU.chartX, FU.chartY, OU);
                if (!pU) return null;
                var KU = this.state,
                  TU = KU.xAxisMap,
                  wU = KU.yAxisMap,
                  qU = this.getTooltipEventType(),
                  uU = re(this.state, this.props.data, this.props.layout, pU);
                if ("axis" !== qU && TU && wU) {
                  var AU = (0, oU.k)(TU).scale,
                    lU = (0, oU.k)(wU).scale,
                    JU = AU && AU.invert ? AU.invert(FU.chartX) : null,
                    WU = lU && lU.invert ? lU.invert(FU.chartY) : null;
                  return Re(Re({}, FU), {}, {
                    xValue: JU,
                    yValue: WU
                  }, uU)
                }
                return uU ? Re(Re({}, FU), uU) : null
              }
            }, {
              key: "inRange",
              value: function(UU, jU) {
                var eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
                  nU = this.props.layout,
                  FU = UU / eU,
                  OU = jU / eU;
                if ("horizontal" === nU || "vertical" === nU) {
                  var pU = this.state.offset;
                  return FU >= pU.left && FU <= pU.left + pU.width && OU >= pU.top && OU <= pU.top + pU.height ? {
                    x: FU,
                    y: OU
                  } : null
                }
                var KU = this.state,
                  TU = KU.angleAxisMap,
                  wU = KU.radiusAxisMap;
                if (TU && wU) {
                  var qU = (0, oU.k)(TU);
                  return (0, Ej.f)({
                    x: FU,
                    y: OU
                  }, qU)
                }
                return null
              }
            }, {
              key: "parseEventsOfWrapper",
              value: function() {
                var UU = this.props.children,
                  jU = this.getTooltipEventType(),
                  eU = (0, SU.i)(UU, HU.b),
                  nU = {};
                return eU && "axis" === jU && (nU = "click" === eU.props.trigger ? {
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
                }), Re(Re({}, (0, Ij.j)(this.props, this.handleOuterEvent)), nU)
              }
            }, {
              key: "addListener",
              value: function() {
                rj.on(Yj, this.handleReceiveSyncEvent)
              }
            }, {
              key: "removeListener",
              value: function() {
                rj.removeListener(Yj, this.handleReceiveSyncEvent)
              }
            }, {
              key: "filterFormatItem",
              value: function(UU, jU, eU) {
                for (var nU = this.state.formattedGraphicalItems, FU = 0, OU = nU.length; FU < OU; FU++) {
                  var pU = nU[FU];
                  if (pU.item === UU || pU.props.key === UU.key || jU === (0, SU.l)(pU.item.type) && eU === pU.childIndex) return pU
                }
                return null
              }
            }, {
              key: "renderClipPath",
              value: function() {
                var UU = this.clipPathId,
                  jU = this.state.offset,
                  eU = jU.left,
                  FU = jU.top,
                  OU = jU.height,
                  pU = jU.width;
                return nU.createElement("defs", null, nU.createElement("clipPath", {
                  id: UU
                }, nU.createElement("rect", {
                  x: eU,
                  y: FU,
                  height: OU,
                  width: pU
                })))
              }
            }, {
              key: "getXScales",
              value: function() {
                var UU = this.state.xAxisMap;
                return UU ? Object.entries(UU).reduce((function(UU, jU) {
                  var eU = ue(jU, 2),
                    nU = eU[0],
                    FU = eU[1];
                  return Re(Re({}, UU), {}, Le({}, nU, FU.scale))
                }), {}) : null
              }
            }, {
              key: "getYScales",
              value: function() {
                var UU = this.state.yAxisMap;
                return UU ? Object.entries(UU).reduce((function(UU, jU) {
                  var eU = ue(jU, 2),
                    nU = eU[0],
                    FU = eU[1];
                  return Re(Re({}, UU), {}, Le({}, nU, FU.scale))
                }), {}) : null
              }
            }, {
              key: "getXScaleByAxisId",
              value: function(UU) {
                var jU;
                return null === (jU = this.state.xAxisMap) || void 0 === jU || null === (jU = jU[UU]) || void 0 === jU ? void 0 : jU.scale
              }
            }, {
              key: "getYScaleByAxisId",
              value: function(UU) {
                var jU;
                return null === (jU = this.state.yAxisMap) || void 0 === jU || null === (jU = jU[UU]) || void 0 === jU ? void 0 : jU.scale
              }
            }, {
              key: "getItemByXY",
              value: function(UU) {
                var jU = this.state,
                  eU = jU.formattedGraphicalItems,
                  nU = jU.activeItem;
                if (eU && eU.length)
                  for (var FU = 0, OU = eU.length; FU < OU; FU++) {
                    var pU = eU[FU],
                      KU = pU.props,
                      TU = pU.item,
                      wU = void 0 !== TU.type.defaultProps ? Re(Re({}, TU.type.defaultProps), TU.props) : TU.props,
                      qU = (0, SU.l)(TU.type);
                    if ("Bar" === qU) {
                      var uU = (KU.data || []).find((function(jU) {
                        return (0, LU.c)(UU, jU)
                      }));
                      if (uU) return {
                        graphicalItem: pU,
                        payload: uU
                      }
                    } else if ("RadialBar" === qU) {
                      var AU = (KU.data || []).find((function(jU) {
                        return (0, Ej.f)(UU, jU)
                      }));
                      if (AU) return {
                        graphicalItem: pU,
                        payload: AU
                      }
                    } else if ((0, gj.g)(pU, nU) || (0, gj.j)(pU, nU) || (0, gj.m)(pU, nU)) {
                      var lU = (0, gj.e)({
                          graphicalItem: pU,
                          activeTooltipItem: nU,
                          itemData: wU.data
                        }),
                        JU = void 0 === wU.activeIndex ? lU : wU.activeIndex;
                      return {
                        graphicalItem: Re(Re({}, pU), {}, {
                          childIndex: JU
                        }),
                        payload: (0, gj.m)(pU, nU) ? wU.data[lU] : pU.props.data[lU]
                      }
                    }
                  }
                return null
              }
            }, {
              key: "render",
              value: function() {
                var UU = this;
                if (!(0, SU.C)(this)) return null;
                var jU, eU, FU = this.props,
                  OU = FU.children,
                  pU = FU.className,
                  KU = FU.width,
                  TU = FU.height,
                  wU = FU.style,
                  qU = FU.compact,
                  uU = FU.title,
                  AU = FU.desc,
                  lU = Ae(FU, Te),
                  JU = (0, SU.b)(lU, !1);
                if (qU) return nU.createElement(pe.c, {
                  state: this.state,
                  width: this.props.width,
                  height: this.props.height,
                  clipPathId: this.clipPathId
                }, nU.createElement(fU.b, qe({}, JU, {
                  width: KU,
                  height: TU,
                  title: uU,
                  desc: AU
                }), this.renderClipPath(), (0, SU.z)(OU, this.renderMap)));
                this.props.accessibilityLayer && (JU.tabIndex = null !== (jU = this.props.tabIndex) && void 0 !== jU ? jU : 0, JU.role = null !== (eU = this.props.role) && void 0 !== eU ? eU : "application", JU.onKeyDown = function(jU) {
                  UU.accessibilityManager.keyboardEvent(jU)
                }, JU.onFocus = function() {
                  UU.accessibilityManager.focus()
                });
                var WU = this.parseEventsOfWrapper();
                return nU.createElement(pe.c, {
                  state: this.state,
                  width: this.props.width,
                  height: this.props.height,
                  clipPathId: this.clipPathId
                }, nU.createElement("div", qe({
                  className: (0, aU.e)("recharts-wrapper", pU),
                  style: Re({
                    position: "relative",
                    cursor: "default",
                    width: KU,
                    height: TU
                  }, wU)
                }, WU, {
                  ref: function(jU) {
                    UU.container = jU
                  }
                }), nU.createElement(fU.b, qe({}, JU, {
                  width: KU,
                  height: TU,
                  title: uU,
                  desc: AU,
                  style: Ne
                }), this.renderClipPath(), (0, SU.z)(OU, this.renderMap)), this.renderLegend(), this.renderTooltip()))
              }
            }], TU && le(FU.prototype, TU), qU && le(FU, qU), Object.defineProperty(FU, "prototype", {
              writable: !1
            }), FU;
            var FU, TU, qU
          }(nU.Component);
        Le(BU, "displayName", jU), Le(BU, "defaultProps", Re({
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
        }, cU)), Le(BU, "getDerivedStateFromProps", (function(UU, jU) {
          var eU = UU.dataKey,
            nU = UU.data,
            FU = UU.children,
            pU = UU.width,
            KU = UU.height,
            TU = UU.layout,
            wU = UU.stackOffset,
            qU = UU.margin,
            uU = jU.dataStartIndex,
            AU = jU.dataEndIndex;
          if (void 0 === jU.updateId) {
            var lU = Ge(UU);
            return Re(Re(Re({}, lU), {}, {
              updateId: 0
            }, EU(Re(Re({
              props: UU
            }, lU), {}, {
              updateId: 0
            }), jU)), {}, {
              prevDataKey: eU,
              prevData: nU,
              prevWidth: pU,
              prevHeight: KU,
              prevLayout: TU,
              prevStackOffset: wU,
              prevMargin: qU,
              prevChildren: FU
            })
          }
          if (eU !== jU.prevDataKey || nU !== jU.prevData || pU !== jU.prevWidth || KU !== jU.prevHeight || TU !== jU.prevLayout || wU !== jU.prevStackOffset || !(0, Bj.c)(qU, jU.prevMargin)) {
            var JU = Ge(UU),
              WU = {
                chartX: jU.chartX,
                chartY: jU.chartY,
                isTooltipActive: jU.isTooltipActive
              },
              aU = Re(Re({}, re(jU, nU, TU)), {}, {
                updateId: jU.updateId + 1
              }),
              zU = Re(Re(Re({}, JU), WU), aU);
            return Re(Re(Re({}, zU), EU(Re({
              props: UU
            }, zU), jU)), {}, {
              prevDataKey: eU,
              prevData: nU,
              prevWidth: pU,
              prevHeight: KU,
              prevLayout: TU,
              prevStackOffset: wU,
              prevMargin: qU,
              prevChildren: FU
            })
          }
          if (!(0, SU.t)(FU, jU.prevChildren)) {
            var fU, tU, HU, DU, RU = (0, SU.i)(FU, bU),
              LU = RU && null !== (fU = null === (tU = RU.props) || void 0 === tU ? void 0 : tU.startIndex) && void 0 !== fU ? fU : uU,
              cU = RU && null !== (HU = null === (DU = RU.props) || void 0 === DU ? void 0 : DU.endIndex) && void 0 !== HU ? HU : AU,
              NU = LU !== uU || cU !== AU,
              XU = !OU()(nU) && !NU ? jU.updateId : jU.updateId + 1;
            return Re(Re({
              updateId: XU
            }, EU(Re(Re({
              props: UU
            }, jU), {}, {
              updateId: XU,
              dataStartIndex: LU,
              dataEndIndex: cU
            }), jU)), {}, {
              prevChildren: FU,
              dataStartIndex: LU,
              dataEndIndex: cU
            })
          }
          return null
        })), Le(BU, "renderActiveDot", (function(UU, jU, eU) {
          var FU;
          return FU = (0, nU.isValidElement)(UU) ? (0, nU.cloneElement)(UU, jU) : KU()(UU) ? UU(jU) : nU.createElement(RU.c, jU), nU.createElement(tU.c, {
            className: "recharts-active-dot",
            key: eU
          }, FU)
        }));
        var ZU = (0, nU.forwardRef)((function(UU, jU) {
          return nU.createElement(BU, qe({}, UU, {
            ref: jU
          }))
        }));
        return ZU.displayName = BU.displayName, ZU
      }
  },
  9562: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => nU
    });
    var nU = function(UU) {
      return null
    };
    nU.displayName = "Cell"
  },
  9510: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => EU
    });
    var nU = eU(70),
      FU = eU(8643),
      OU = eU.n(FU),
      pU = eU(8476),
      KU = eU.n(pU),
      TU = eU(8303),
      wU = eU.n(TU),
      qU = eU(8283),
      uU = eU(9399),
      AU = eU(8654),
      lU = eU(8368),
      JU = eU(9515);

    function WU(UU) {
      return WU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, WU(UU)
    }
    var aU = ["offset"];

    function zU(UU) {
      return function(UU) {
        if (Array.isArray(UU)) return fU(UU)
      }(UU) || function(UU) {
        if ("undefined" !== typeof Symbol && null != UU[Symbol.iterator] || null != UU["@@iterator"]) return Array.from(UU)
      }(UU) || function(UU, jU) {
        if (!UU) return;
        if ("string" === typeof UU) return fU(UU, jU);
        var eU = Object.prototype.toString.call(UU).slice(8, -1);
        "Object" === eU && UU.constructor && (eU = UU.constructor.name);
        if ("Map" === eU || "Set" === eU) return Array.from(UU);
        if ("Arguments" === eU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eU)) return fU(UU, jU)
      }(UU) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function fU(UU, jU) {
      (null == jU || jU > UU.length) && (jU = UU.length);
      for (var eU = 0, nU = new Array(jU); eU < jU; eU++) nU[eU] = UU[eU];
      return nU
    }

    function tU(UU, jU) {
      if (null == UU) return {};
      var eU, nU, FU = function(UU, jU) {
        if (null == UU) return {};
        var eU = {};
        for (var nU in UU)
          if (Object.prototype.hasOwnProperty.call(UU, nU)) {
            if (jU.indexOf(nU) >= 0) continue;
            eU[nU] = UU[nU]
          } return eU
      }(UU, jU);
      if (Object.getOwnPropertySymbols) {
        var OU = Object.getOwnPropertySymbols(UU);
        for (nU = 0; nU < OU.length; nU++) eU = OU[nU], jU.indexOf(eU) >= 0 || Object.prototype.propertyIsEnumerable.call(UU, eU) && (FU[eU] = UU[eU])
      }
      return FU
    }

    function HU(UU, jU) {
      var eU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var nU = Object.getOwnPropertySymbols(UU);
        jU && (nU = nU.filter((function(jU) {
          return Object.getOwnPropertyDescriptor(UU, jU).enumerable
        }))), eU.push.apply(eU, nU)
      }
      return eU
    }

    function DU(UU) {
      for (var jU = 1; jU < arguments.length; jU++) {
        var eU = null != arguments[jU] ? arguments[jU] : {};
        jU % 2 ? HU(Object(eU), !0).forEach((function(jU) {
          RU(UU, jU, eU[jU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(eU)) : HU(Object(eU)).forEach((function(jU) {
          Object.defineProperty(UU, jU, Object.getOwnPropertyDescriptor(eU, jU))
        }))
      }
      return UU
    }

    function RU(UU, jU, eU) {
      return (jU = function(UU) {
        var jU = function(UU, jU) {
          if ("object" != WU(UU) || !UU) return UU;
          var eU = UU[Symbol.toPrimitive];
          if (void 0 !== eU) {
            var nU = eU.call(UU, jU || "default");
            if ("object" != WU(nU)) return nU;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === jU ? String : Number)(UU)
        }(UU, "string");
        return "symbol" == WU(jU) ? jU : jU + ""
      }(jU)) in UU ? Object.defineProperty(UU, jU, {
        value: eU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[jU] = eU, UU
    }

    function LU() {
      return LU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var jU = 1; jU < arguments.length; jU++) {
          var eU = arguments[jU];
          for (var nU in eU) Object.prototype.hasOwnProperty.call(eU, nU) && (UU[nU] = eU[nU])
        }
        return UU
      }, LU.apply(this, arguments)
    }
    var SU = function(UU) {
        var jU = UU.value,
          eU = UU.formatter,
          nU = OU()(UU.children) ? jU : UU.children;
        return KU()(eU) ? eU(nU) : nU
      },
      cU = function(UU, jU, eU) {
        var FU, pU, KU = UU.position,
          TU = UU.viewBox,
          wU = UU.offset,
          uU = UU.className,
          AU = TU,
          WU = AU.cx,
          aU = AU.cy,
          zU = AU.innerRadius,
          fU = AU.outerRadius,
          tU = AU.startAngle,
          HU = AU.endAngle,
          DU = AU.clockWise,
          RU = (zU + fU) / 2,
          SU = function(UU, jU) {
            return (0, lU.E)(jU - UU) * Math.min(Math.abs(jU - UU), 360)
          }(tU, HU),
          cU = SU >= 0 ? 1 : -1;
        "insideStart" === KU ? (FU = tU + cU * wU, pU = DU) : "insideEnd" === KU ? (FU = HU - cU * wU, pU = !DU) : "end" === KU && (FU = HU + cU * wU, pU = DU), pU = SU <= 0 ? pU : !pU;
        var NU = (0, JU.g)(WU, aU, RU, FU),
          XU = (0, JU.g)(WU, aU, RU, FU + 359 * (pU ? 1 : -1)),
          oU = "M".concat(NU.x, ",").concat(NU.y, "\n    A").concat(RU, ",").concat(RU, ",0,1,").concat(pU ? 0 : 1, ",\n    ").concat(XU.x, ",").concat(XU.y),
          EU = OU()(UU.id) ? (0, lU.H)("recharts-radial-line-") : UU.id;
        return nU.createElement("text", LU({}, eU, {
          dominantBaseline: "central",
          className: (0, qU.e)("recharts-radial-bar-label", uU)
        }), nU.createElement("defs", null, nU.createElement("path", {
          id: EU,
          d: oU
        })), nU.createElement("textPath", {
          xlinkHref: "#".concat(EU)
        }, jU))
      },
      NU = function(UU) {
        var jU = UU.viewBox,
          eU = UU.offset,
          nU = UU.position,
          FU = jU,
          OU = FU.cx,
          pU = FU.cy,
          KU = FU.innerRadius,
          TU = FU.outerRadius,
          wU = (FU.startAngle + FU.endAngle) / 2;
        if ("outside" === nU) {
          var qU = (0, JU.g)(OU, pU, TU + eU, wU),
            uU = qU.x;
          return {
            x: uU,
            y: qU.y,
            textAnchor: uU >= OU ? "start" : "end",
            verticalAnchor: "middle"
          }
        }
        if ("center" === nU) return {
          x: OU,
          y: pU,
          textAnchor: "middle",
          verticalAnchor: "middle"
        };
        if ("centerTop" === nU) return {
          x: OU,
          y: pU,
          textAnchor: "middle",
          verticalAnchor: "start"
        };
        if ("centerBottom" === nU) return {
          x: OU,
          y: pU,
          textAnchor: "middle",
          verticalAnchor: "end"
        };
        var AU = (KU + TU) / 2,
          lU = (0, JU.g)(OU, pU, AU, wU);
        return {
          x: lU.x,
          y: lU.y,
          textAnchor: "middle",
          verticalAnchor: "middle"
        }
      },
      XU = function(UU) {
        var jU = UU.viewBox,
          eU = UU.parentViewBox,
          nU = UU.offset,
          FU = UU.position,
          OU = jU,
          pU = OU.x,
          KU = OU.y,
          TU = OU.width,
          qU = OU.height,
          uU = qU >= 0 ? 1 : -1,
          AU = uU * nU,
          JU = uU > 0 ? "end" : "start",
          WU = uU > 0 ? "start" : "end",
          aU = TU >= 0 ? 1 : -1,
          zU = aU * nU,
          fU = aU > 0 ? "end" : "start",
          tU = aU > 0 ? "start" : "end";
        if ("top" === FU) return DU(DU({}, {
          x: pU + TU / 2,
          y: KU - uU * nU,
          textAnchor: "middle",
          verticalAnchor: JU
        }), eU ? {
          height: Math.max(KU - eU.y, 0),
          width: TU
        } : {});
        if ("bottom" === FU) return DU(DU({}, {
          x: pU + TU / 2,
          y: KU + qU + AU,
          textAnchor: "middle",
          verticalAnchor: WU
        }), eU ? {
          height: Math.max(eU.y + eU.height - (KU + qU), 0),
          width: TU
        } : {});
        if ("left" === FU) {
          var HU = {
            x: pU - zU,
            y: KU + qU / 2,
            textAnchor: fU,
            verticalAnchor: "middle"
          };
          return DU(DU({}, HU), eU ? {
            width: Math.max(HU.x - eU.x, 0),
            height: qU
          } : {})
        }
        if ("right" === FU) {
          var RU = {
            x: pU + TU + zU,
            y: KU + qU / 2,
            textAnchor: tU,
            verticalAnchor: "middle"
          };
          return DU(DU({}, RU), eU ? {
            width: Math.max(eU.x + eU.width - RU.x, 0),
            height: qU
          } : {})
        }
        var LU = eU ? {
          width: TU,
          height: qU
        } : {};
        return "insideLeft" === FU ? DU({
          x: pU + zU,
          y: KU + qU / 2,
          textAnchor: tU,
          verticalAnchor: "middle"
        }, LU) : "insideRight" === FU ? DU({
          x: pU + TU - zU,
          y: KU + qU / 2,
          textAnchor: fU,
          verticalAnchor: "middle"
        }, LU) : "insideTop" === FU ? DU({
          x: pU + TU / 2,
          y: KU + AU,
          textAnchor: "middle",
          verticalAnchor: WU
        }, LU) : "insideBottom" === FU ? DU({
          x: pU + TU / 2,
          y: KU + qU - AU,
          textAnchor: "middle",
          verticalAnchor: JU
        }, LU) : "insideTopLeft" === FU ? DU({
          x: pU + zU,
          y: KU + AU,
          textAnchor: tU,
          verticalAnchor: WU
        }, LU) : "insideTopRight" === FU ? DU({
          x: pU + TU - zU,
          y: KU + AU,
          textAnchor: fU,
          verticalAnchor: WU
        }, LU) : "insideBottomLeft" === FU ? DU({
          x: pU + zU,
          y: KU + qU - AU,
          textAnchor: tU,
          verticalAnchor: JU
        }, LU) : "insideBottomRight" === FU ? DU({
          x: pU + TU - zU,
          y: KU + qU - AU,
          textAnchor: fU,
          verticalAnchor: JU
        }, LU) : wU()(FU) && ((0, lU.B)(FU.x) || (0, lU.D)(FU.x)) && ((0, lU.B)(FU.y) || (0, lU.D)(FU.y)) ? DU({
          x: pU + (0, lU.p)(FU.x, TU),
          y: KU + (0, lU.p)(FU.y, qU),
          textAnchor: "end",
          verticalAnchor: "end"
        }, LU) : DU({
          x: pU + TU / 2,
          y: KU + qU / 2,
          textAnchor: "middle",
          verticalAnchor: "middle"
        }, LU)
      },
      oU = function(UU) {
        return "cx" in UU && (0, lU.B)(UU.cx)
      };

    function EU(UU) {
      var jU, eU = UU.offset,
        FU = DU({
          offset: void 0 === eU ? 5 : eU
        }, tU(UU, aU)),
        pU = FU.viewBox,
        TU = FU.position,
        wU = FU.value,
        lU = FU.children,
        JU = FU.content,
        WU = FU.className,
        zU = void 0 === WU ? "" : WU,
        fU = FU.textBreakAll;
      if (!pU || OU()(wU) && OU()(lU) && !(0, nU.isValidElement)(JU) && !KU()(JU)) return null;
      if ((0, nU.isValidElement)(JU)) return (0, nU.cloneElement)(JU, FU);
      if (KU()(JU)) {
        if (jU = (0, nU.createElement)(JU, FU), (0, nU.isValidElement)(jU)) return jU
      } else jU = SU(FU);
      var HU = oU(pU),
        RU = (0, AU.b)(FU, !0);
      if (HU && ("insideStart" === TU || "insideEnd" === TU || "end" === TU)) return cU(FU, jU, RU);
      var EU = HU ? NU(FU) : XU(FU);
      return nU.createElement(uU.b, LU({
        className: (0, qU.e)("recharts-label", zU)
      }, RU, EU, {
        breakAll: fU
      }), jU)
    }
    EU.displayName = "Label";
    var BU = function(UU) {
      var jU = UU.cx,
        eU = UU.cy,
        nU = UU.angle,
        FU = UU.startAngle,
        OU = UU.endAngle,
        pU = UU.r,
        KU = UU.radius,
        TU = UU.innerRadius,
        wU = UU.outerRadius,
        qU = UU.x,
        uU = UU.y,
        AU = UU.top,
        JU = UU.left,
        WU = UU.width,
        aU = UU.height,
        zU = UU.clockWise,
        fU = UU.labelViewBox;
      if (fU) return fU;
      if ((0, lU.B)(WU) && (0, lU.B)(aU)) {
        if ((0, lU.B)(qU) && (0, lU.B)(uU)) return {
          x: qU,
          y: uU,
          width: WU,
          height: aU
        };
        if ((0, lU.B)(AU) && (0, lU.B)(JU)) return {
          x: AU,
          y: JU,
          width: WU,
          height: aU
        }
      }
      return (0, lU.B)(qU) && (0, lU.B)(uU) ? {
        x: qU,
        y: uU,
        width: 0,
        height: 0
      } : (0, lU.B)(jU) && (0, lU.B)(eU) ? {
        cx: jU,
        cy: eU,
        startAngle: FU || nU || 0,
        endAngle: OU || nU || 0,
        innerRadius: TU || 0,
        outerRadius: wU || KU || pU || 0,
        clockWise: zU
      } : UU.viewBox ? UU.viewBox : {}
    };
    EU.parseViewBox = BU, EU.renderCallByParent = function(UU, jU) {
      var eU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!UU || !UU.children && eU && !UU.label) return null;
      var FU = UU.children,
        OU = BU(UU),
        pU = (0, AU.f)(FU, EU).map((function(UU, eU) {
          return (0, nU.cloneElement)(UU, {
            viewBox: jU || OU,
            key: "label-".concat(eU)
          })
        }));
      if (!eU) return pU;
      var TU = function(UU, jU) {
        return UU ? !0 === UU ? nU.createElement(EU, {
          key: "label-implicit",
          viewBox: jU
        }) : (0, lU.y)(UU) ? nU.createElement(EU, {
          key: "label-implicit",
          viewBox: jU,
          value: UU
        }) : (0, nU.isValidElement)(UU) ? UU.type === EU ? (0, nU.cloneElement)(UU, {
          key: "label-implicit",
          viewBox: jU
        }) : nU.createElement(EU, {
          key: "label-implicit",
          content: UU,
          viewBox: jU
        }) : KU()(UU) ? nU.createElement(EU, {
          key: "label-implicit",
          content: UU,
          viewBox: jU
        }) : wU()(UU) ? nU.createElement(EU, LU({
          viewBox: jU
        }, UU, {
          key: "label-implicit"
        })) : null : null
      }(UU.label, jU || OU);
      return [TU].concat(zU(pU))
    }
  },
  9564: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => XU
    });
    var nU = eU(70),
      FU = eU(8643),
      OU = eU.n(FU),
      pU = eU(8303),
      KU = eU.n(pU),
      TU = eU(8476),
      wU = eU.n(TU),
      qU = eU(9572),
      uU = eU.n(qU),
      AU = eU(9510),
      lU = eU(9242),
      JU = eU(8654),
      WU = eU(9417);

    function aU(UU) {
      return aU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, aU(UU)
    }
    var zU = ["valueAccessor"],
      fU = ["data", "dataKey", "clockWise", "id", "textBreakAll"];

    function tU(UU) {
      return function(UU) {
        if (Array.isArray(UU)) return HU(UU)
      }(UU) || function(UU) {
        if ("undefined" !== typeof Symbol && null != UU[Symbol.iterator] || null != UU["@@iterator"]) return Array.from(UU)
      }(UU) || function(UU, jU) {
        if (!UU) return;
        if ("string" === typeof UU) return HU(UU, jU);
        var eU = Object.prototype.toString.call(UU).slice(8, -1);
        "Object" === eU && UU.constructor && (eU = UU.constructor.name);
        if ("Map" === eU || "Set" === eU) return Array.from(UU);
        if ("Arguments" === eU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eU)) return HU(UU, jU)
      }(UU) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function HU(UU, jU) {
      (null == jU || jU > UU.length) && (jU = UU.length);
      for (var eU = 0, nU = new Array(jU); eU < jU; eU++) nU[eU] = UU[eU];
      return nU
    }

    function DU() {
      return DU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var jU = 1; jU < arguments.length; jU++) {
          var eU = arguments[jU];
          for (var nU in eU) Object.prototype.hasOwnProperty.call(eU, nU) && (UU[nU] = eU[nU])
        }
        return UU
      }, DU.apply(this, arguments)
    }

    function RU(UU, jU) {
      var eU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var nU = Object.getOwnPropertySymbols(UU);
        jU && (nU = nU.filter((function(jU) {
          return Object.getOwnPropertyDescriptor(UU, jU).enumerable
        }))), eU.push.apply(eU, nU)
      }
      return eU
    }

    function LU(UU) {
      for (var jU = 1; jU < arguments.length; jU++) {
        var eU = null != arguments[jU] ? arguments[jU] : {};
        jU % 2 ? RU(Object(eU), !0).forEach((function(jU) {
          SU(UU, jU, eU[jU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(eU)) : RU(Object(eU)).forEach((function(jU) {
          Object.defineProperty(UU, jU, Object.getOwnPropertyDescriptor(eU, jU))
        }))
      }
      return UU
    }

    function SU(UU, jU, eU) {
      return (jU = function(UU) {
        var jU = function(UU, jU) {
          if ("object" != aU(UU) || !UU) return UU;
          var eU = UU[Symbol.toPrimitive];
          if (void 0 !== eU) {
            var nU = eU.call(UU, jU || "default");
            if ("object" != aU(nU)) return nU;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === jU ? String : Number)(UU)
        }(UU, "string");
        return "symbol" == aU(jU) ? jU : jU + ""
      }(jU)) in UU ? Object.defineProperty(UU, jU, {
        value: eU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[jU] = eU, UU
    }

    function cU(UU, jU) {
      if (null == UU) return {};
      var eU, nU, FU = function(UU, jU) {
        if (null == UU) return {};
        var eU = {};
        for (var nU in UU)
          if (Object.prototype.hasOwnProperty.call(UU, nU)) {
            if (jU.indexOf(nU) >= 0) continue;
            eU[nU] = UU[nU]
          } return eU
      }(UU, jU);
      if (Object.getOwnPropertySymbols) {
        var OU = Object.getOwnPropertySymbols(UU);
        for (nU = 0; nU < OU.length; nU++) eU = OU[nU], jU.indexOf(eU) >= 0 || Object.prototype.propertyIsEnumerable.call(UU, eU) && (FU[eU] = UU[eU])
      }
      return FU
    }
    var NU = function(UU) {
      return Array.isArray(UU.value) ? uU()(UU.value) : UU.value
    };

    function XU(UU) {
      var jU = UU.valueAccessor,
        eU = void 0 === jU ? NU : jU,
        FU = cU(UU, zU),
        pU = FU.data,
        KU = FU.dataKey,
        TU = FU.clockWise,
        wU = FU.id,
        qU = FU.textBreakAll,
        uU = cU(FU, fU);
      return pU && pU.length ? nU.createElement(lU.c, {
        className: "recharts-label-list"
      }, pU.map((function(UU, jU) {
        var FU = OU()(KU) ? eU(UU, jU) : (0, WU.bb)(UU && UU.payload, KU),
          pU = OU()(wU) ? {} : {
            id: "".concat(wU, "-").concat(jU)
          };
        return nU.createElement(AU.b, DU({}, (0, JU.b)(UU, !0), uU, pU, {
          parentViewBox: UU.parentViewBox,
          value: FU,
          textBreakAll: qU,
          viewBox: AU.b.parseViewBox(OU()(TU) ? UU : LU(LU({}, UU), {}, {
            clockWise: TU
          })),
          key: "label-".concat(jU),
          index: jU
        }))
      }))) : null
    }
    XU.displayName = "LabelList", XU.renderCallByParent = function(UU, jU) {
      var eU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!UU || !UU.children && eU && !UU.label) return null;
      var FU = UU.children,
        OU = (0, JU.f)(FU, XU).map((function(UU, eU) {
          return (0, nU.cloneElement)(UU, {
            data: jU,
            key: "labelList-".concat(eU)
          })
        }));
      return eU ? [function(UU, jU) {
        return UU ? !0 === UU ? nU.createElement(XU, {
          key: "labelList-implicit",
          data: jU
        }) : nU.isValidElement(UU) || wU()(UU) ? nU.createElement(XU, {
          key: "labelList-implicit",
          data: jU,
          content: UU
        }) : KU()(UU) ? nU.createElement(XU, DU({
          data: jU
        }, UU, {
          key: "labelList-implicit"
        })) : null : null
      }(UU.label, jU)].concat(tU(OU)) : OU
    }
  },
  9317: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => yU
    });
    var nU = eU(70),
      FU = eU(8476),
      OU = eU.n(FU),
      pU = eU(8283),
      KU = eU(8651),
      TU = eU(9236),
      wU = eU(9322),
      qU = eU(8676);

    function uU(UU) {
      return uU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, uU(UU)
    }

    function AU() {
      return AU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var jU = 1; jU < arguments.length; jU++) {
          var eU = arguments[jU];
          for (var nU in eU) Object.prototype.hasOwnProperty.call(eU, nU) && (UU[nU] = eU[nU])
        }
        return UU
      }, AU.apply(this, arguments)
    }

    function lU(UU, jU) {
      var eU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var nU = Object.getOwnPropertySymbols(UU);
        jU && (nU = nU.filter((function(jU) {
          return Object.getOwnPropertyDescriptor(UU, jU).enumerable
        }))), eU.push.apply(eU, nU)
      }
      return eU
    }

    function JU(UU, jU) {
      for (var eU = 0; eU < jU.length; eU++) {
        var nU = jU[eU];
        nU.enumerable = nU.enumerable || !1, nU.configurable = !0, "value" in nU && (nU.writable = !0), Object.defineProperty(UU, HU(nU.key), nU)
      }
    }

    function WU(UU, jU, eU) {
      return jU = zU(jU),
        function(UU, jU) {
          if (jU && ("object" === uU(jU) || "function" === typeof jU)) return jU;
          if (void 0 !== jU) throw new TypeError("Derived constructors may only return object or undefined");
          return function(UU) {
            if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return UU
          }(UU)
        }(UU, aU() ? Reflect.construct(jU, eU || [], zU(UU).constructor) : jU.apply(UU, eU))
    }

    function aU() {
      try {
        var UU = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (UU) {}
      return (aU = function() {
        return !!UU
      })()
    }

    function zU(UU) {
      return zU = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(UU) {
        return UU.__proto__ || Object.getPrototypeOf(UU)
      }, zU(UU)
    }

    function fU(UU, jU) {
      return fU = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(UU, jU) {
        return UU.__proto__ = jU, UU
      }, fU(UU, jU)
    }

    function tU(UU, jU, eU) {
      return (jU = HU(jU)) in UU ? Object.defineProperty(UU, jU, {
        value: eU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[jU] = eU, UU
    }

    function HU(UU) {
      var jU = function(UU, jU) {
        if ("object" != uU(UU) || !UU) return UU;
        var eU = UU[Symbol.toPrimitive];
        if (void 0 !== eU) {
          var nU = eU.call(UU, jU || "default");
          if ("object" != uU(nU)) return nU;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === jU ? String : Number)(UU)
      }(UU, "string");
      return "symbol" == uU(jU) ? jU : jU + ""
    }
    var DU = 32,
      RU = function(UU) {
        function jU() {
          return function(UU, jU) {
            if (!(UU instanceof jU)) throw new TypeError("Cannot call a class as a function")
          }(this, jU), WU(this, jU, arguments)
        }
        return function(UU, jU) {
          if ("function" !== typeof jU && null !== jU) throw new TypeError("Super expression must either be null or a function");
          UU.prototype = Object.create(jU && jU.prototype, {
            constructor: {
              value: UU,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(UU, "prototype", {
            writable: !1
          }), jU && fU(UU, jU)
        }(jU, UU), eU = jU, FU = [{
          key: "renderIcon",
          value: function(UU) {
            var jU = this.props.inactiveColor,
              eU = 16,
              FU = DU / 6,
              OU = DU / 3,
              pU = UU.inactive ? jU : UU.color;
            if ("plainline" === UU.type) return nU.createElement("line", {
              strokeWidth: 4,
              fill: "none",
              stroke: pU,
              strokeDasharray: UU.payload.strokeDasharray,
              x1: 0,
              y1: eU,
              x2: DU,
              y2: eU,
              className: "recharts-legend-icon"
            });
            if ("line" === UU.type) return nU.createElement("path", {
              strokeWidth: 4,
              fill: "none",
              stroke: pU,
              d: "M0,".concat(eU, "h").concat(OU, "\n            A").concat(FU, ",").concat(FU, ",0,1,1,").concat(2 * OU, ",").concat(eU, "\n            H").concat(DU, "M").concat(2 * OU, ",").concat(eU, "\n            A").concat(FU, ",").concat(FU, ",0,1,1,").concat(OU, ",").concat(eU),
              className: "recharts-legend-icon"
            });
            if ("rect" === UU.type) return nU.createElement("path", {
              stroke: "none",
              fill: pU,
              d: "M0,".concat(4, "h").concat(DU, "v").concat(24, "h").concat(-32, "z"),
              className: "recharts-legend-icon"
            });
            if (nU.isValidElement(UU.legendIcon)) {
              var KU = function(UU) {
                for (var jU = 1; jU < arguments.length; jU++) {
                  var eU = null != arguments[jU] ? arguments[jU] : {};
                  jU % 2 ? lU(Object(eU), !0).forEach((function(jU) {
                    tU(UU, jU, eU[jU])
                  })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(eU)) : lU(Object(eU)).forEach((function(jU) {
                    Object.defineProperty(UU, jU, Object.getOwnPropertyDescriptor(eU, jU))
                  }))
                }
                return UU
              }({}, UU);
              return delete KU.legendIcon, nU.cloneElement(UU.legendIcon, KU)
            }
            return nU.createElement(wU.b, {
              fill: pU,
              cx: eU,
              cy: eU,
              size: DU,
              sizeType: "diameter",
              type: UU.type
            })
          }
        }, {
          key: "renderItems",
          value: function() {
            var UU = this,
              jU = this.props,
              eU = jU.payload,
              FU = jU.iconSize,
              wU = jU.layout,
              uU = jU.formatter,
              lU = jU.inactiveColor,
              JU = {
                x: 0,
                y: 0,
                width: DU,
                height: DU
              },
              WU = {
                display: "horizontal" === wU ? "inline-block" : "block",
                marginRight: 10
              },
              aU = {
                display: "inline-block",
                verticalAlign: "middle",
                marginRight: 4
              };
            return eU.map((function(jU, eU) {
              var wU = jU.formatter || uU,
                zU = (0, pU.e)(tU(tU({
                  "recharts-legend-item": !0
                }, "legend-item-".concat(eU), !0), "inactive", jU.inactive));
              if ("none" === jU.type) return null;
              var fU = OU()(jU.value) ? null : jU.value;
              (0, KU.d)(!OU()(jU.value), 'The name property is also required when using a function for the dataKey of a chart\'s cartesian components. Ex: <Bar name="Name of my Data"/>');
              var HU = jU.inactive ? lU : jU.color;
              return nU.createElement("li", AU({
                className: zU,
                style: WU,
                key: "legend-item-".concat(eU)
              }, (0, qU.n)(UU.props, jU, eU)), nU.createElement(TU.b, {
                width: FU,
                height: FU,
                viewBox: JU,
                style: aU
              }, UU.renderIcon(jU)), nU.createElement("span", {
                className: "recharts-legend-item-text",
                style: {
                  color: HU
                }
              }, wU ? wU(fU, jU, eU) : fU))
            }))
          }
        }, {
          key: "render",
          value: function() {
            var UU = this.props,
              jU = UU.payload,
              eU = UU.layout,
              FU = UU.align;
            if (!jU || !jU.length) return null;
            var OU = {
              padding: 0,
              margin: 0,
              textAlign: "horizontal" === eU ? FU : "left"
            };
            return nU.createElement("ul", {
              className: "recharts-default-legend",
              style: OU
            }, this.renderItems())
          }
        }], FU && JU(eU.prototype, FU), uU && JU(eU, uU), Object.defineProperty(eU, "prototype", {
          writable: !1
        }), eU;
        var eU, FU, uU
      }(nU.PureComponent);
    tU(RU, "displayName", "Legend"), tU(RU, "defaultProps", {
      iconSize: 14,
      layout: "horizontal",
      align: "center",
      verticalAlign: "middle",
      inactiveColor: "#ccc"
    });
    var LU = eU(8368),
      SU = eU(9259);

    function cU(UU) {
      return cU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, cU(UU)
    }
    var NU = ["ref"];

    function XU(UU, jU) {
      var eU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var nU = Object.getOwnPropertySymbols(UU);
        jU && (nU = nU.filter((function(jU) {
          return Object.getOwnPropertyDescriptor(UU, jU).enumerable
        }))), eU.push.apply(eU, nU)
      }
      return eU
    }

    function oU(UU) {
      for (var jU = 1; jU < arguments.length; jU++) {
        var eU = null != arguments[jU] ? arguments[jU] : {};
        jU % 2 ? XU(Object(eU), !0).forEach((function(jU) {
          IU(UU, jU, eU[jU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(eU)) : XU(Object(eU)).forEach((function(jU) {
          Object.defineProperty(UU, jU, Object.getOwnPropertyDescriptor(eU, jU))
        }))
      }
      return UU
    }

    function EU(UU, jU) {
      for (var eU = 0; eU < jU.length; eU++) {
        var nU = jU[eU];
        nU.enumerable = nU.enumerable || !1, nU.configurable = !0, "value" in nU && (nU.writable = !0), Object.defineProperty(UU, GU(nU.key), nU)
      }
    }

    function BU(UU, jU, eU) {
      return jU = rU(jU),
        function(UU, jU) {
          if (jU && ("object" === cU(jU) || "function" === typeof jU)) return jU;
          if (void 0 !== jU) throw new TypeError("Derived constructors may only return object or undefined");
          return function(UU) {
            if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return UU
          }(UU)
        }(UU, ZU() ? Reflect.construct(jU, eU || [], rU(UU).constructor) : jU.apply(UU, eU))
    }

    function ZU() {
      try {
        var UU = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (UU) {}
      return (ZU = function() {
        return !!UU
      })()
    }

    function rU(UU) {
      return rU = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(UU) {
        return UU.__proto__ || Object.getPrototypeOf(UU)
      }, rU(UU)
    }

    function YU(UU, jU) {
      return YU = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(UU, jU) {
        return UU.__proto__ = jU, UU
      }, YU(UU, jU)
    }

    function IU(UU, jU, eU) {
      return (jU = GU(jU)) in UU ? Object.defineProperty(UU, jU, {
        value: eU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[jU] = eU, UU
    }

    function GU(UU) {
      var jU = function(UU, jU) {
        if ("object" != cU(UU) || !UU) return UU;
        var eU = UU[Symbol.toPrimitive];
        if (void 0 !== eU) {
          var nU = eU.call(UU, jU || "default");
          if ("object" != cU(nU)) return nU;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === jU ? String : Number)(UU)
      }(UU, "string");
      return "symbol" == cU(jU) ? jU : jU + ""
    }

    function hU(UU, jU) {
      if (null == UU) return {};
      var eU, nU, FU = function(UU, jU) {
        if (null == UU) return {};
        var eU = {};
        for (var nU in UU)
          if (Object.prototype.hasOwnProperty.call(UU, nU)) {
            if (jU.indexOf(nU) >= 0) continue;
            eU[nU] = UU[nU]
          } return eU
      }(UU, jU);
      if (Object.getOwnPropertySymbols) {
        var OU = Object.getOwnPropertySymbols(UU);
        for (nU = 0; nU < OU.length; nU++) eU = OU[nU], jU.indexOf(eU) >= 0 || Object.prototype.propertyIsEnumerable.call(UU, eU) && (FU[eU] = UU[eU])
      }
      return FU
    }

    function VU(UU) {
      return UU.value
    }
    var yU = function(UU) {
      function jU() {
        var UU;
        ! function(UU, jU) {
          if (!(UU instanceof jU)) throw new TypeError("Cannot call a class as a function")
        }(this, jU);
        for (var eU = arguments.length, nU = new Array(eU), FU = 0; FU < eU; FU++) nU[FU] = arguments[FU];
        return IU(UU = BU(this, jU, [].concat(nU)), "lastBoundingBox", {
          width: -1,
          height: -1
        }), UU
      }
      return function(UU, jU) {
        if ("function" !== typeof jU && null !== jU) throw new TypeError("Super expression must either be null or a function");
        UU.prototype = Object.create(jU && jU.prototype, {
          constructor: {
            value: UU,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(UU, "prototype", {
          writable: !1
        }), jU && YU(UU, jU)
      }(jU, UU), eU = jU, OU = [{
        key: "getWithHeight",
        value: function(UU, jU) {
          var eU = oU(oU({}, this.defaultProps), UU.props).layout;
          return "vertical" === eU && (0, LU.B)(UU.props.height) ? {
            height: UU.props.height
          } : "horizontal" === eU ? {
            width: UU.props.width || jU
          } : null
        }
      }], (FU = [{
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
            var UU = this.wrapperNode.getBoundingClientRect();
            return UU.height = this.wrapperNode.offsetHeight, UU.width = this.wrapperNode.offsetWidth, UU
          }
          return null
        }
      }, {
        key: "updateBBox",
        value: function() {
          var UU = this.props.onBBoxUpdate,
            jU = this.getBBox();
          jU ? (Math.abs(jU.width - this.lastBoundingBox.width) > 1 || Math.abs(jU.height - this.lastBoundingBox.height) > 1) && (this.lastBoundingBox.width = jU.width, this.lastBoundingBox.height = jU.height, UU && UU(jU)) : -1 === this.lastBoundingBox.width && -1 === this.lastBoundingBox.height || (this.lastBoundingBox.width = -1, this.lastBoundingBox.height = -1, UU && UU(null))
        }
      }, {
        key: "getBBoxSnapshot",
        value: function() {
          return this.lastBoundingBox.width >= 0 && this.lastBoundingBox.height >= 0 ? oU({}, this.lastBoundingBox) : {
            width: 0,
            height: 0
          }
        }
      }, {
        key: "getDefaultPosition",
        value: function(UU) {
          var jU, eU, nU = this.props,
            FU = nU.layout,
            OU = nU.align,
            pU = nU.verticalAlign,
            KU = nU.margin,
            TU = nU.chartWidth,
            wU = nU.chartHeight;
          return UU && (void 0 !== UU.left && null !== UU.left || void 0 !== UU.right && null !== UU.right) || (jU = "center" === OU && "vertical" === FU ? {
            left: ((TU || 0) - this.getBBoxSnapshot().width) / 2
          } : "right" === OU ? {
            right: KU && KU.right || 0
          } : {
            left: KU && KU.left || 0
          }), UU && (void 0 !== UU.top && null !== UU.top || void 0 !== UU.bottom && null !== UU.bottom) || (eU = "middle" === pU ? {
            top: ((wU || 0) - this.getBBoxSnapshot().height) / 2
          } : "bottom" === pU ? {
            bottom: KU && KU.bottom || 0
          } : {
            top: KU && KU.top || 0
          }), oU(oU({}, jU), eU)
        }
      }, {
        key: "render",
        value: function() {
          var UU = this,
            jU = this.props,
            eU = jU.content,
            FU = jU.width,
            OU = jU.height,
            pU = jU.wrapperStyle,
            KU = jU.payloadUniqBy,
            TU = jU.payload,
            wU = oU(oU({
              position: "absolute",
              width: FU || "auto",
              height: OU || "auto"
            }, this.getDefaultPosition(pU)), pU);
          return nU.createElement("div", {
            className: "recharts-legend-wrapper",
            style: wU,
            ref: function(jU) {
              UU.wrapperNode = jU
            }
          }, function(UU, jU) {
            if (nU.isValidElement(UU)) return nU.cloneElement(UU, jU);
            if ("function" === typeof UU) return nU.createElement(UU, jU);
            jU.ref;
            var eU = hU(jU, NU);
            return nU.createElement(RU, eU)
          }(eU, oU(oU({}, this.props), {}, {
            payload: (0, SU.d)(TU, KU, VU)
          })))
        }
      }]) && EU(eU.prototype, FU), OU && EU(eU, OU), Object.defineProperty(eU, "prototype", {
        writable: !1
      }), eU;
      var eU, FU, OU
    }(nU.PureComponent);
    IU(yU, "displayName", "Legend"), IU(yU, "defaultProps", {
      iconSize: 14,
      layout: "horizontal",
      align: "center",
      verticalAlign: "bottom"
    })
  },
  8275: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => aU
    });
    var nU = eU(8283),
      FU = eU(70),
      OU = eU(8288),
      pU = eU.n(OU),
      KU = eU(8368),
      TU = eU(8651),
      wU = eU(8654);

    function qU(UU) {
      return qU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, qU(UU)
    }

    function uU(UU, jU) {
      var eU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var nU = Object.getOwnPropertySymbols(UU);
        jU && (nU = nU.filter((function(jU) {
          return Object.getOwnPropertyDescriptor(UU, jU).enumerable
        }))), eU.push.apply(eU, nU)
      }
      return eU
    }

    function AU(UU) {
      for (var jU = 1; jU < arguments.length; jU++) {
        var eU = null != arguments[jU] ? arguments[jU] : {};
        jU % 2 ? uU(Object(eU), !0).forEach((function(jU) {
          lU(UU, jU, eU[jU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(eU)) : uU(Object(eU)).forEach((function(jU) {
          Object.defineProperty(UU, jU, Object.getOwnPropertyDescriptor(eU, jU))
        }))
      }
      return UU
    }

    function lU(UU, jU, eU) {
      return (jU = function(UU) {
        var jU = function(UU, jU) {
          if ("object" != qU(UU) || !UU) return UU;
          var eU = UU[Symbol.toPrimitive];
          if (void 0 !== eU) {
            var nU = eU.call(UU, jU || "default");
            if ("object" != qU(nU)) return nU;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === jU ? String : Number)(UU)
        }(UU, "string");
        return "symbol" == qU(jU) ? jU : jU + ""
      }(jU)) in UU ? Object.defineProperty(UU, jU, {
        value: eU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[jU] = eU, UU
    }

    function JU(UU, jU) {
      return function(UU) {
        if (Array.isArray(UU)) return UU
      }(UU) || function(UU, jU) {
        var eU = null == UU ? null : "undefined" != typeof Symbol && UU[Symbol.iterator] || UU["@@iterator"];
        if (null != eU) {
          var nU, FU, OU, pU, KU = [],
            TU = !0,
            wU = !1;
          try {
            if (OU = (eU = eU.call(UU)).next, 0 === jU) {
              if (Object(eU) !== eU) return;
              TU = !1
            } else
              for (; !(TU = (nU = OU.call(eU)).done) && (KU.push(nU.value), KU.length !== jU); TU = !0);
          } catch (UU) {
            wU = !0, FU = UU
          } finally {
            try {
              if (!TU && null != eU.return && (pU = eU.return(), Object(pU) !== pU)) return
            } finally {
              if (wU) throw FU
            }
          }
          return KU
        }
      }(UU, jU) || function(UU, jU) {
        if (!UU) return;
        if ("string" === typeof UU) return WU(UU, jU);
        var eU = Object.prototype.toString.call(UU).slice(8, -1);
        "Object" === eU && UU.constructor && (eU = UU.constructor.name);
        if ("Map" === eU || "Set" === eU) return Array.from(UU);
        if ("Arguments" === eU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eU)) return WU(UU, jU)
      }(UU, jU) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function WU(UU, jU) {
      (null == jU || jU > UU.length) && (jU = UU.length);
      for (var eU = 0, nU = new Array(jU); eU < jU; eU++) nU[eU] = UU[eU];
      return nU
    }
    var aU = (0, FU.forwardRef)((function(UU, jU) {
      var eU = UU.aspect,
        OU = UU.initialDimension,
        qU = void 0 === OU ? {
          width: -1,
          height: -1
        } : OU,
        uU = UU.width,
        lU = void 0 === uU ? "100%" : uU,
        WU = UU.height,
        aU = void 0 === WU ? "100%" : WU,
        zU = UU.minWidth,
        fU = void 0 === zU ? 0 : zU,
        tU = UU.minHeight,
        HU = UU.maxHeight,
        DU = UU.children,
        RU = UU.debounce,
        LU = void 0 === RU ? 0 : RU,
        SU = UU.id,
        cU = UU.className,
        NU = UU.nD,
        XU = UU.style,
        oU = void 0 === XU ? {} : XU,
        EU = (0, FU.useRef)(null),
        BU = (0, FU.useRef)();
      BU.current = NU, (0, FU.useImperativeHandle)(jU, (function() {
        return Object.defineProperty(EU.current, "current", {
          get: function() {
            return console.warn("The usage of ref.current.current is deprecated and will no longer be supported."), EU.current
          },
          configurable: !0
        })
      }));
      var ZU = JU((0, FU.useState)({
          containerWidth: qU.width,
          containerHeight: qU.height
        }), 2),
        rU = ZU[0],
        YU = ZU[1],
        IU = (0, FU.useCallback)((function(UU, jU) {
          YU((function(eU) {
            var nU = Math.round(UU),
              FU = Math.round(jU);
            return eU.containerWidth === nU && eU.containerHeight === FU ? eU : {
              containerWidth: nU,
              containerHeight: FU
            }
          }))
        }), []);
      (0, FU.useEffect)((function() {
        var UU = function(UU) {
          var jU, eU = UU[0].contentRect,
            nU = eU.width,
            FU = eU.height;
          IU(nU, FU), null === (jU = BU.current) || void 0 === jU || jU.call(BU, nU, FU)
        };
        LU > 0 && (UU = pU()(UU, LU, {
          trailing: !0,
          leading: !1
        }));
        var jU = new ResizeObserver(UU),
          eU = EU.current.getBoundingClientRect(),
          nU = eU.width,
          FU = eU.height;
        return IU(nU, FU), jU.observe(EU.current),
          function() {
            jU.disconnect()
          }
      }), [IU, LU]);
      var GU = (0, FU.useMemo)((function() {
        var UU = rU.containerWidth,
          jU = rU.containerHeight;
        if (UU < 0 || jU < 0) return null;
        (0, TU.d)((0, KU.D)(lU) || (0, KU.D)(aU), "The width(%s) and height(%s) are both fixed numbers,\n       maybe you don't need to use a ResponsiveContainer.", lU, aU), (0, TU.d)(!eU || eU > 0, "The aspect(%s) must be greater than zero.", eU);
        var nU = (0, KU.D)(lU) ? UU : lU,
          OU = (0, KU.D)(aU) ? jU : aU;
        eU && eU > 0 && (nU ? OU = nU / eU : OU && (nU = OU * eU), HU && OU > HU && (OU = HU)), (0, TU.d)(nU > 0 || OU > 0, "The width(%s) and height(%s) of chart should be greater than 0,\n       please check the style of container, or the props width(%s) and height(%s),\n       or add a minWidth(%s) or minHeight(%s) or use aspect(%s) to control the\n       height and width.", nU, OU, lU, aU, fU, tU, eU);
        var pU = !Array.isArray(DU) && (0, wU.l)(DU.type).endsWith("Chart");
        return FU.Children.map(DU, (function(UU) {
          return FU.isValidElement(UU) ? (0, FU.cloneElement)(UU, AU({
            width: nU,
            height: OU
          }, pU ? {
            style: AU({
              height: "100%",
              width: "100%",
              maxHeight: OU,
              maxWidth: nU
            }, UU.props.style)
          } : {})) : UU
        }))
      }), [eU, DU, aU, HU, tU, fU, rU, lU]);
      return FU.createElement("div", {
        id: SU ? "".concat(SU) : void 0,
        className: (0, nU.e)("recharts-responsive-container", cU),
        style: AU(AU({}, oU), {}, {
          width: lU,
          height: aU,
          minWidth: fU,
          minHeight: tU,
          maxHeight: HU
        }),
        ref: EU
      }, GU)
    }))
  },
  9399: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => iU
    });
    var nU = eU(70),
      FU = eU(8643),
      OU = eU.n(FU),
      pU = eU(8283),
      KU = eU(8368),
      TU = eU(9255),
      wU = eU(8654),
      qU = eU(9408);

    function uU(UU) {
      return uU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, uU(UU)
    }

    function AU(UU, jU) {
      return function(UU) {
        if (Array.isArray(UU)) return UU
      }(UU) || function(UU, jU) {
        var eU = null == UU ? null : "undefined" != typeof Symbol && UU[Symbol.iterator] || UU["@@iterator"];
        if (null != eU) {
          var nU, FU, OU, pU, KU = [],
            TU = !0,
            wU = !1;
          try {
            if (OU = (eU = eU.call(UU)).next, 0 === jU) {
              if (Object(eU) !== eU) return;
              TU = !1
            } else
              for (; !(TU = (nU = OU.call(eU)).done) && (KU.push(nU.value), KU.length !== jU); TU = !0);
          } catch (UU) {
            wU = !0, FU = UU
          } finally {
            try {
              if (!TU && null != eU.return && (pU = eU.return(), Object(pU) !== pU)) return
            } finally {
              if (wU) throw FU
            }
          }
          return KU
        }
      }(UU, jU) || function(UU, jU) {
        if (!UU) return;
        if ("string" === typeof UU) return lU(UU, jU);
        var eU = Object.prototype.toString.call(UU).slice(8, -1);
        "Object" === eU && UU.constructor && (eU = UU.constructor.name);
        if ("Map" === eU || "Set" === eU) return Array.from(UU);
        if ("Arguments" === eU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eU)) return lU(UU, jU)
      }(UU, jU) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function lU(UU, jU) {
      (null == jU || jU > UU.length) && (jU = UU.length);
      for (var eU = 0, nU = new Array(jU); eU < jU; eU++) nU[eU] = UU[eU];
      return nU
    }

    function JU(UU, jU) {
      for (var eU = 0; eU < jU.length; eU++) {
        var nU = jU[eU];
        nU.enumerable = nU.enumerable || !1, nU.configurable = !0, "value" in nU && (nU.writable = !0), Object.defineProperty(UU, WU(nU.key), nU)
      }
    }

    function WU(UU) {
      var jU = function(UU, jU) {
        if ("object" != uU(UU) || !UU) return UU;
        var eU = UU[Symbol.toPrimitive];
        if (void 0 !== eU) {
          var nU = eU.call(UU, jU || "default");
          if ("object" != uU(nU)) return nU;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === jU ? String : Number)(UU)
      }(UU, "string");
      return "symbol" == uU(jU) ? jU : jU + ""
    }
    var aU = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([*/])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,
      zU = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([+-])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,
      fU = /^px|cm|vh|vw|em|rem|%|mm|in|pt|pc|ex|ch|vmin|vmax|Q$/,
      tU = /(-?\d+(?:\.\d+)?)([a-zA-Z%]+)?/,
      HU = {
        cm: 96 / 2.54,
        mm: 96 / 25.4,
        pt: 96 / 72,
        pc: 16,
        in: 96,
        Q: 96 / 101.6,
        px: 1
      },
      DU = Object.keys(HU),
      RU = "NaN";
    var LU = function() {
      function UU(jU, eU) {
        ! function(UU, jU) {
          if (!(UU instanceof jU)) throw new TypeError("Cannot call a class as a function")
        }(this, UU), this.num = jU, this.unit = eU, this.num = jU, this.unit = eU, Number.isNaN(jU) && (this.unit = ""), "" === eU || fU.test(eU) || (this.num = NaN, this.unit = ""), DU.includes(eU) && (this.num = function(UU, jU) {
          return UU * HU[jU]
        }(jU, eU), this.unit = "px")
      }
      return jU = UU, nU = [{
        key: "parse",
        value: function(jU) {
          var eU, nU = AU(null !== (eU = tU.exec(jU)) && void 0 !== eU ? eU : [], 3),
            FU = nU[1],
            OU = nU[2];
          return new UU(parseFloat(FU), null !== OU && void 0 !== OU ? OU : "")
        }
      }], (eU = [{
        key: "add",
        value: function(jU) {
          return this.unit !== jU.unit ? new UU(NaN, "") : new UU(this.num + jU.num, this.unit)
        }
      }, {
        key: "subtract",
        value: function(jU) {
          return this.unit !== jU.unit ? new UU(NaN, "") : new UU(this.num - jU.num, this.unit)
        }
      }, {
        key: "multiply",
        value: function(jU) {
          return "" !== this.unit && "" !== jU.unit && this.unit !== jU.unit ? new UU(NaN, "") : new UU(this.num * jU.num, this.unit || jU.unit)
        }
      }, {
        key: "divide",
        value: function(jU) {
          return "" !== this.unit && "" !== jU.unit && this.unit !== jU.unit ? new UU(NaN, "") : new UU(this.num / jU.num, this.unit || jU.unit)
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
      }]) && JU(jU.prototype, eU), nU && JU(jU, nU), Object.defineProperty(jU, "prototype", {
        writable: !1
      }), jU;
      var jU, eU, nU
    }();

    function SU(UU) {
      if (UU.includes(RU)) return RU;
      for (var jU = UU; jU.includes("*") || jU.includes("/");) {
        var eU, nU = AU(null !== (eU = aU.exec(jU)) && void 0 !== eU ? eU : [], 4),
          FU = nU[1],
          OU = nU[2],
          pU = nU[3],
          KU = LU.parse(null !== FU && void 0 !== FU ? FU : ""),
          TU = LU.parse(null !== pU && void 0 !== pU ? pU : ""),
          wU = "*" === OU ? KU.multiply(TU) : KU.divide(TU);
        if (wU.isNaN()) return RU;
        jU = jU.replace(aU, wU.toString())
      }
      for (; jU.includes("+") || /.-\d+(?:\.\d+)?/.test(jU);) {
        var qU, uU = AU(null !== (qU = zU.exec(jU)) && void 0 !== qU ? qU : [], 4),
          lU = uU[1],
          JU = uU[2],
          WU = uU[3],
          fU = LU.parse(null !== lU && void 0 !== lU ? lU : ""),
          tU = LU.parse(null !== WU && void 0 !== WU ? WU : ""),
          HU = "+" === JU ? fU.add(tU) : fU.subtract(tU);
        if (HU.isNaN()) return RU;
        jU = jU.replace(zU, HU.toString())
      }
      return jU
    }
    var cU = /\(([^()]*)\)/;

    function NU(UU) {
      var jU = UU.replace(/\s+/g, "");
      return jU = function(UU) {
        for (var jU = UU; jU.includes("(");) {
          var eU = AU(cU.exec(jU), 2)[1];
          jU = jU.replace(cU, SU(eU))
        }
        return jU
      }(jU), jU = SU(jU)
    }

    function XU(UU) {
      var jU = function(UU) {
        try {
          return NU(UU)
        } catch (jU) {
          return RU
        }
      }(UU.slice(5, -1));
      return jU === RU ? "" : jU
    }
    var oU = ["x", "y", "lineHeight", "capHeight", "scaleToFit", "textAnchor", "verticalAnchor", "fill"],
      EU = ["dx", "dy", "angle", "className", "breakAll"];

    function BU() {
      return BU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var jU = 1; jU < arguments.length; jU++) {
          var eU = arguments[jU];
          for (var nU in eU) Object.prototype.hasOwnProperty.call(eU, nU) && (UU[nU] = eU[nU])
        }
        return UU
      }, BU.apply(this, arguments)
    }

    function ZU(UU, jU) {
      if (null == UU) return {};
      var eU, nU, FU = function(UU, jU) {
        if (null == UU) return {};
        var eU = {};
        for (var nU in UU)
          if (Object.prototype.hasOwnProperty.call(UU, nU)) {
            if (jU.indexOf(nU) >= 0) continue;
            eU[nU] = UU[nU]
          } return eU
      }(UU, jU);
      if (Object.getOwnPropertySymbols) {
        var OU = Object.getOwnPropertySymbols(UU);
        for (nU = 0; nU < OU.length; nU++) eU = OU[nU], jU.indexOf(eU) >= 0 || Object.prototype.propertyIsEnumerable.call(UU, eU) && (FU[eU] = UU[eU])
      }
      return FU
    }

    function rU(UU, jU) {
      return function(UU) {
        if (Array.isArray(UU)) return UU
      }(UU) || function(UU, jU) {
        var eU = null == UU ? null : "undefined" != typeof Symbol && UU[Symbol.iterator] || UU["@@iterator"];
        if (null != eU) {
          var nU, FU, OU, pU, KU = [],
            TU = !0,
            wU = !1;
          try {
            if (OU = (eU = eU.call(UU)).next, 0 === jU) {
              if (Object(eU) !== eU) return;
              TU = !1
            } else
              for (; !(TU = (nU = OU.call(eU)).done) && (KU.push(nU.value), KU.length !== jU); TU = !0);
          } catch (UU) {
            wU = !0, FU = UU
          } finally {
            try {
              if (!TU && null != eU.return && (pU = eU.return(), Object(pU) !== pU)) return
            } finally {
              if (wU) throw FU
            }
          }
          return KU
        }
      }(UU, jU) || function(UU, jU) {
        if (!UU) return;
        if ("string" === typeof UU) return YU(UU, jU);
        var eU = Object.prototype.toString.call(UU).slice(8, -1);
        "Object" === eU && UU.constructor && (eU = UU.constructor.name);
        if ("Map" === eU || "Set" === eU) return Array.from(UU);
        if ("Arguments" === eU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eU)) return YU(UU, jU)
      }(UU, jU) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function YU(UU, jU) {
      (null == jU || jU > UU.length) && (jU = UU.length);
      for (var eU = 0, nU = new Array(jU); eU < jU; eU++) nU[eU] = UU[eU];
      return nU
    }
    var IU = /[ \f\n\r\t\v\u2028\u2029]+/,
      GU = function(UU) {
        var jU = UU.children,
          eU = UU.breakAll,
          nU = UU.style;
        try {
          var FU = [];
          return OU()(jU) || (FU = eU ? jU.toString().split("") : jU.toString().split(IU)), {
            wordsWithComputedWidth: FU.map((function(UU) {
              return {
                word: UU,
                width: (0, qU.f)(UU, nU).width
              }
            })),
            spaceWidth: eU ? 0 : (0, qU.f)("\xa0", nU).width
          }
        } catch (pU) {
          return null
        }
      },
      hU = function(UU) {
        return [{
          words: OU()(UU) ? [] : UU.toString().split(IU)
        }]
      },
      VU = function(UU) {
        var jU = UU.width,
          eU = UU.scaleToFit,
          nU = UU.children,
          FU = UU.style,
          OU = UU.breakAll,
          pU = UU.maxLines;
        if ((jU || eU) && !TU.b.isSsr) {
          var wU = GU({
            breakAll: OU,
            children: nU,
            style: FU
          });
          return wU ? function(UU, jU, eU, nU, FU) {
            var OU = UU.maxLines,
              pU = UU.children,
              TU = UU.style,
              wU = UU.breakAll,
              qU = (0, KU.B)(OU),
              uU = pU,
              AU = function() {
                return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : []).reduce((function(UU, jU) {
                  var OU = jU.word,
                    pU = jU.width,
                    KU = UU[UU.length - 1];
                  if (KU && (null == nU || FU || KU.width + pU + eU < Number(nU))) KU.words.push(OU), KU.width += pU + eU;
                  else {
                    var TU = {
                      words: [OU],
                      width: pU
                    };
                    UU.push(TU)
                  }
                  return UU
                }), [])
              },
              lU = AU(jU);
            if (!qU) return lU;
            for (var JU, WU = function(UU) {
                var jU = uU.slice(0, UU),
                  eU = GU({
                    breakAll: wU,
                    style: TU,
                    children: jU + "\u2026"
                  }).wordsWithComputedWidth,
                  FU = AU(eU),
                  pU = FU.length > OU || function(UU) {
                    return UU.reduce((function(UU, jU) {
                      return UU.width > jU.width ? UU : jU
                    }))
                  }(FU).width > Number(nU);
                return [pU, FU]
              }, aU = 0, zU = uU.length - 1, fU = 0; aU <= zU && fU <= uU.length - 1;) {
              var tU = Math.floor((aU + zU) / 2),
                HU = rU(WU(tU - 1), 2),
                DU = HU[0],
                RU = HU[1],
                LU = rU(WU(tU), 1)[0];
              if (DU || LU || (aU = tU + 1), DU && LU && (zU = tU - 1), !DU && LU) {
                JU = RU;
                break
              }
              fU++
            }
            return JU || lU
          }({
            breakAll: OU,
            children: nU,
            maxLines: pU,
            style: FU
          }, wU.wordsWithComputedWidth, wU.spaceWidth, jU, eU) : hU(nU)
        }
        return hU(nU)
      },
      yU = "#808080",
      iU = function(UU) {
        var jU = UU.x,
          eU = void 0 === jU ? 0 : jU,
          FU = UU.y,
          OU = void 0 === FU ? 0 : FU,
          TU = UU.lineHeight,
          qU = void 0 === TU ? "1em" : TU,
          uU = UU.capHeight,
          AU = void 0 === uU ? "0.71em" : uU,
          lU = UU.scaleToFit,
          JU = void 0 !== lU && lU,
          WU = UU.textAnchor,
          aU = void 0 === WU ? "start" : WU,
          zU = UU.verticalAnchor,
          fU = void 0 === zU ? "end" : zU,
          tU = UU.fill,
          HU = void 0 === tU ? yU : tU,
          DU = ZU(UU, oU),
          RU = (0, nU.useMemo)((function() {
            return VU({
              breakAll: DU.breakAll,
              children: DU.children,
              maxLines: DU.maxLines,
              scaleToFit: JU,
              style: DU.style,
              width: DU.width
            })
          }), [DU.breakAll, DU.children, DU.maxLines, JU, DU.style, DU.width]),
          LU = DU.dx,
          SU = DU.dy,
          cU = DU.angle,
          NU = DU.className,
          rU = DU.breakAll,
          YU = ZU(DU, EU);
        if (!(0, KU.y)(eU) || !(0, KU.y)(OU)) return null;
        var IU, GU = eU + ((0, KU.B)(LU) ? LU : 0),
          hU = OU + ((0, KU.B)(SU) ? SU : 0);
        switch (fU) {
          case "start":
            IU = XU("calc(".concat(AU, ")"));
            break;
          case "middle":
            IU = XU("calc(".concat((RU.length - 1) / 2, " * -").concat(qU, " + (").concat(AU, " / 2))"));
            break;
          default:
            IU = XU("calc(".concat(RU.length - 1, " * -").concat(qU, ")"))
        }
        var iU = [];
        if (JU) {
          var gU = RU[0].width,
            QU = DU.width;
          iU.push("scale(".concat(((0, KU.B)(QU) ? QU / gU : 1) / gU, ")"))
        }
        return cU && iU.push("rotate(".concat(cU, ", ").concat(GU, ", ").concat(hU, ")")), iU.length && (YU.transform = iU.join(" ")), nU.createElement("text", BU({}, (0, wU.b)(YU, !0), {
          x: GU,
          y: hU,
          className: (0, pU.e)("recharts-text", NU),
          textAnchor: aU,
          fill: HU.includes("url") ? yU : HU
        }), RU.map((function(UU, jU) {
          var eU = UU.words.join(rU ? "" : " ");
          return nU.createElement("tspan", {
            x: GU,
            dy: 0 === jU ? IU : qU,
            key: "".concat(eU, "-").concat(jU)
          }, eU)
        })))
      }
  },
  9247: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => vU
    });
    var nU = eU(70),
      FU = eU(8739),
      OU = eU.n(FU),
      pU = eU(8643),
      KU = eU.n(pU),
      TU = eU(8283),
      wU = eU(8368);

    function qU(UU) {
      return qU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, qU(UU)
    }

    function uU() {
      return uU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var jU = 1; jU < arguments.length; jU++) {
          var eU = arguments[jU];
          for (var nU in eU) Object.prototype.hasOwnProperty.call(eU, nU) && (UU[nU] = eU[nU])
        }
        return UU
      }, uU.apply(this, arguments)
    }

    function AU(UU, jU) {
      return function(UU) {
        if (Array.isArray(UU)) return UU
      }(UU) || function(UU, jU) {
        var eU = null == UU ? null : "undefined" != typeof Symbol && UU[Symbol.iterator] || UU["@@iterator"];
        if (null != eU) {
          var nU, FU, OU, pU, KU = [],
            TU = !0,
            wU = !1;
          try {
            if (OU = (eU = eU.call(UU)).next, 0 === jU) {
              if (Object(eU) !== eU) return;
              TU = !1
            } else
              for (; !(TU = (nU = OU.call(eU)).done) && (KU.push(nU.value), KU.length !== jU); TU = !0);
          } catch (UU) {
            wU = !0, FU = UU
          } finally {
            try {
              if (!TU && null != eU.return && (pU = eU.return(), Object(pU) !== pU)) return
            } finally {
              if (wU) throw FU
            }
          }
          return KU
        }
      }(UU, jU) || function(UU, jU) {
        if (!UU) return;
        if ("string" === typeof UU) return lU(UU, jU);
        var eU = Object.prototype.toString.call(UU).slice(8, -1);
        "Object" === eU && UU.constructor && (eU = UU.constructor.name);
        if ("Map" === eU || "Set" === eU) return Array.from(UU);
        if ("Arguments" === eU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eU)) return lU(UU, jU)
      }(UU, jU) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function lU(UU, jU) {
      (null == jU || jU > UU.length) && (jU = UU.length);
      for (var eU = 0, nU = new Array(jU); eU < jU; eU++) nU[eU] = UU[eU];
      return nU
    }

    function JU(UU, jU) {
      var eU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var nU = Object.getOwnPropertySymbols(UU);
        jU && (nU = nU.filter((function(jU) {
          return Object.getOwnPropertyDescriptor(UU, jU).enumerable
        }))), eU.push.apply(eU, nU)
      }
      return eU
    }

    function WU(UU) {
      for (var jU = 1; jU < arguments.length; jU++) {
        var eU = null != arguments[jU] ? arguments[jU] : {};
        jU % 2 ? JU(Object(eU), !0).forEach((function(jU) {
          aU(UU, jU, eU[jU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(eU)) : JU(Object(eU)).forEach((function(jU) {
          Object.defineProperty(UU, jU, Object.getOwnPropertyDescriptor(eU, jU))
        }))
      }
      return UU
    }

    function aU(UU, jU, eU) {
      return (jU = function(UU) {
        var jU = function(UU, jU) {
          if ("object" != qU(UU) || !UU) return UU;
          var eU = UU[Symbol.toPrimitive];
          if (void 0 !== eU) {
            var nU = eU.call(UU, jU || "default");
            if ("object" != qU(nU)) return nU;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === jU ? String : Number)(UU)
        }(UU, "string");
        return "symbol" == qU(jU) ? jU : jU + ""
      }(jU)) in UU ? Object.defineProperty(UU, jU, {
        value: eU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[jU] = eU, UU
    }

    function zU(UU) {
      return Array.isArray(UU) && (0, wU.y)(UU[0]) && (0, wU.y)(UU[1]) ? UU.join(" ~ ") : UU
    }
    var fU = function(UU) {
      var jU = UU.separator,
        eU = void 0 === jU ? " : " : jU,
        FU = UU.contentStyle,
        pU = void 0 === FU ? {} : FU,
        qU = UU.itemStyle,
        lU = void 0 === qU ? {} : qU,
        JU = UU.labelStyle,
        aU = void 0 === JU ? {} : JU,
        fU = UU.payload,
        tU = UU.formatter,
        HU = UU.itemSorter,
        DU = UU.wrapperClassName,
        RU = UU.labelClassName,
        LU = UU.label,
        SU = UU.labelFormatter,
        cU = UU.accessibilityLayer,
        NU = void 0 !== cU && cU,
        XU = WU({
          margin: 0,
          padding: 10,
          backgroundColor: "#fff",
          border: "1px solid #ccc",
          whiteSpace: "nowrap"
        }, pU),
        oU = WU({
          margin: 0
        }, aU),
        EU = !KU()(LU),
        BU = EU ? LU : "",
        ZU = (0, TU.e)("recharts-default-tooltip", DU),
        rU = (0, TU.e)("recharts-tooltip-label", RU);
      EU && SU && void 0 !== fU && null !== fU && (BU = SU(LU, fU));
      var YU = NU ? {
        role: "status",
        "aria-live": "assertive"
      } : {};
      return nU.createElement("div", uU({
        className: ZU,
        style: XU
      }, YU), nU.createElement("p", {
        className: rU,
        style: oU
      }, nU.isValidElement(BU) ? BU : "".concat(BU)), function() {
        if (fU && fU.length) {
          var UU = (HU ? OU()(fU, HU) : fU).map((function(UU, jU) {
            if ("none" === UU.type) return null;
            var FU = WU({
                display: "block",
                paddingTop: 4,
                paddingBottom: 4,
                color: UU.color || "#000"
              }, lU),
              OU = UU.formatter || tU || zU,
              pU = UU.value,
              KU = UU.name,
              TU = pU,
              qU = KU;
            if (OU && null != TU && null != qU) {
              var uU = OU(pU, KU, UU, jU, fU);
              if (Array.isArray(uU)) {
                var JU = AU(uU, 2);
                TU = JU[0], qU = JU[1]
              } else TU = uU
            }
            return nU.createElement("li", {
              className: "recharts-tooltip-item",
              key: "tooltip-item-".concat(jU),
              style: FU
            }, (0, wU.y)(qU) ? nU.createElement("span", {
              className: "recharts-tooltip-item-name"
            }, qU) : null, (0, wU.y)(qU) ? nU.createElement("span", {
              className: "recharts-tooltip-item-separator"
            }, eU) : null, nU.createElement("span", {
              className: "recharts-tooltip-item-value"
            }, TU), nU.createElement("span", {
              className: "recharts-tooltip-item-unit"
            }, UU.unit || ""))
          }));
          return nU.createElement("ul", {
            className: "recharts-tooltip-item-list",
            style: {
              padding: 0,
              margin: 0
            }
          }, UU)
        }
        return null
      }())
    };

    function tU(UU) {
      return tU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, tU(UU)
    }

    function HU(UU, jU, eU) {
      return (jU = function(UU) {
        var jU = function(UU, jU) {
          if ("object" != tU(UU) || !UU) return UU;
          var eU = UU[Symbol.toPrimitive];
          if (void 0 !== eU) {
            var nU = eU.call(UU, jU || "default");
            if ("object" != tU(nU)) return nU;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === jU ? String : Number)(UU)
        }(UU, "string");
        return "symbol" == tU(jU) ? jU : jU + ""
      }(jU)) in UU ? Object.defineProperty(UU, jU, {
        value: eU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[jU] = eU, UU
    }
    var DU = "recharts-tooltip-wrapper",
      RU = {
        visibility: "hidden"
      };

    function LU(UU) {
      var jU = UU.coordinate,
        eU = UU.translateX,
        nU = UU.translateY;
      return (0, TU.e)(DU, HU(HU(HU(HU({}, "".concat(DU, "-right"), (0, wU.B)(eU) && jU && (0, wU.B)(jU.x) && eU >= jU.x), "".concat(DU, "-left"), (0, wU.B)(eU) && jU && (0, wU.B)(jU.x) && eU < jU.x), "".concat(DU, "-bottom"), (0, wU.B)(nU) && jU && (0, wU.B)(jU.y) && nU >= jU.y), "".concat(DU, "-top"), (0, wU.B)(nU) && jU && (0, wU.B)(jU.y) && nU < jU.y))
    }

    function SU(UU) {
      var jU = UU.allowEscapeViewBox,
        eU = UU.coordinate,
        nU = UU.key,
        FU = UU.offsetTopLeft,
        OU = UU.position,
        pU = UU.reverseDirection,
        KU = UU.tooltipDimension,
        TU = UU.viewBox,
        qU = UU.viewBoxDimension;
      if (OU && (0, wU.B)(OU[nU])) return OU[nU];
      var uU = eU[nU] - KU - FU,
        AU = eU[nU] + FU;
      return jU[nU] ? pU[nU] ? uU : AU : pU[nU] ? uU < TU[nU] ? Math.max(AU, TU[nU]) : Math.max(uU, TU[nU]) : AU + KU > TU[nU] + qU ? Math.max(uU, TU[nU]) : Math.max(AU, TU[nU])
    }

    function cU(UU) {
      return cU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, cU(UU)
    }

    function NU(UU, jU) {
      var eU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var nU = Object.getOwnPropertySymbols(UU);
        jU && (nU = nU.filter((function(jU) {
          return Object.getOwnPropertyDescriptor(UU, jU).enumerable
        }))), eU.push.apply(eU, nU)
      }
      return eU
    }

    function XU(UU) {
      for (var jU = 1; jU < arguments.length; jU++) {
        var eU = null != arguments[jU] ? arguments[jU] : {};
        jU % 2 ? NU(Object(eU), !0).forEach((function(jU) {
          YU(UU, jU, eU[jU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(eU)) : NU(Object(eU)).forEach((function(jU) {
          Object.defineProperty(UU, jU, Object.getOwnPropertyDescriptor(eU, jU))
        }))
      }
      return UU
    }

    function oU(UU, jU) {
      for (var eU = 0; eU < jU.length; eU++) {
        var nU = jU[eU];
        nU.enumerable = nU.enumerable || !1, nU.configurable = !0, "value" in nU && (nU.writable = !0), Object.defineProperty(UU, IU(nU.key), nU)
      }
    }

    function EU(UU, jU, eU) {
      return jU = ZU(jU),
        function(UU, jU) {
          if (jU && ("object" === cU(jU) || "function" === typeof jU)) return jU;
          if (void 0 !== jU) throw new TypeError("Derived constructors may only return object or undefined");
          return function(UU) {
            if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return UU
          }(UU)
        }(UU, BU() ? Reflect.construct(jU, eU || [], ZU(UU).constructor) : jU.apply(UU, eU))
    }

    function BU() {
      try {
        var UU = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (UU) {}
      return (BU = function() {
        return !!UU
      })()
    }

    function ZU(UU) {
      return ZU = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(UU) {
        return UU.__proto__ || Object.getPrototypeOf(UU)
      }, ZU(UU)
    }

    function rU(UU, jU) {
      return rU = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(UU, jU) {
        return UU.__proto__ = jU, UU
      }, rU(UU, jU)
    }

    function YU(UU, jU, eU) {
      return (jU = IU(jU)) in UU ? Object.defineProperty(UU, jU, {
        value: eU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[jU] = eU, UU
    }

    function IU(UU) {
      var jU = function(UU, jU) {
        if ("object" != cU(UU) || !UU) return UU;
        var eU = UU[Symbol.toPrimitive];
        if (void 0 !== eU) {
          var nU = eU.call(UU, jU || "default");
          if ("object" != cU(nU)) return nU;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === jU ? String : Number)(UU)
      }(UU, "string");
      return "symbol" == cU(jU) ? jU : jU + ""
    }
    var GU = function(UU) {
        function jU() {
          var UU;
          ! function(UU, jU) {
            if (!(UU instanceof jU)) throw new TypeError("Cannot call a class as a function")
          }(this, jU);
          for (var eU = arguments.length, nU = new Array(eU), FU = 0; FU < eU; FU++) nU[FU] = arguments[FU];
          return YU(UU = EU(this, jU, [].concat(nU)), "state", {
            dismissed: !1,
            dismissedAtCoordinate: {
              x: 0,
              y: 0
            },
            lastBoundingBox: {
              width: -1,
              height: -1
            }
          }), YU(UU, "handleKeyDown", (function(jU) {
            var eU, nU, FU, OU;
            "Escape" === jU.key && UU.setState({
              dismissed: !0,
              dismissedAtCoordinate: {
                x: null !== (eU = null === (nU = UU.props.coordinate) || void 0 === nU ? void 0 : nU.x) && void 0 !== eU ? eU : 0,
                y: null !== (FU = null === (OU = UU.props.coordinate) || void 0 === OU ? void 0 : OU.y) && void 0 !== FU ? FU : 0
              }
            })
          })), UU
        }
        return function(UU, jU) {
          if ("function" !== typeof jU && null !== jU) throw new TypeError("Super expression must either be null or a function");
          UU.prototype = Object.create(jU && jU.prototype, {
            constructor: {
              value: UU,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(UU, "prototype", {
            writable: !1
          }), jU && rU(UU, jU)
        }(jU, UU), eU = jU, (FU = [{
          key: "updateBBox",
          value: function() {
            if (this.wrapperNode && this.wrapperNode.getBoundingClientRect) {
              var UU = this.wrapperNode.getBoundingClientRect();
              (Math.abs(UU.width - this.state.lastBoundingBox.width) > 1 || Math.abs(UU.height - this.state.lastBoundingBox.height) > 1) && this.setState({
                lastBoundingBox: {
                  width: UU.width,
                  height: UU.height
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
            var UU, jU;
            this.props.active && this.updateBBox(), this.state.dismissed && ((null === (UU = this.props.coordinate) || void 0 === UU ? void 0 : UU.x) === this.state.dismissedAtCoordinate.x && (null === (jU = this.props.coordinate) || void 0 === jU ? void 0 : jU.y) === this.state.dismissedAtCoordinate.y || (this.state.dismissed = !1))
          }
        }, {
          key: "render",
          value: function() {
            var UU = this,
              jU = this.props,
              eU = jU.active,
              FU = jU.allowEscapeViewBox,
              OU = jU.animationDuration,
              pU = jU.animationEasing,
              KU = jU.children,
              TU = jU.coordinate,
              wU = jU.hasPayload,
              qU = jU.isAnimationActive,
              uU = jU.offset,
              AU = jU.position,
              lU = jU.reverseDirection,
              JU = jU.useTranslate3d,
              WU = jU.viewBox,
              aU = jU.wrapperStyle,
              zU = function(UU) {
                var jU, eU, nU = UU.allowEscapeViewBox,
                  FU = UU.coordinate,
                  OU = UU.offsetTopLeft,
                  pU = UU.position,
                  KU = UU.reverseDirection,
                  TU = UU.tooltipBox,
                  wU = UU.useTranslate3d,
                  qU = UU.viewBox;
                return {
                  cssProperties: TU.height > 0 && TU.width > 0 && FU ? function(UU) {
                    var jU = UU.translateX,
                      eU = UU.translateY;
                    return {
                      transform: UU.useTranslate3d ? "translate3d(".concat(jU, "px, ").concat(eU, "px, 0)") : "translate(".concat(jU, "px, ").concat(eU, "px)")
                    }
                  }({
                    translateX: jU = SU({
                      allowEscapeViewBox: nU,
                      coordinate: FU,
                      key: "x",
                      offsetTopLeft: OU,
                      position: pU,
                      reverseDirection: KU,
                      tooltipDimension: TU.width,
                      viewBox: qU,
                      viewBoxDimension: qU.width
                    }),
                    translateY: eU = SU({
                      allowEscapeViewBox: nU,
                      coordinate: FU,
                      key: "y",
                      offsetTopLeft: OU,
                      position: pU,
                      reverseDirection: KU,
                      tooltipDimension: TU.height,
                      viewBox: qU,
                      viewBoxDimension: qU.height
                    }),
                    useTranslate3d: wU
                  }) : RU,
                  cssClasses: LU({
                    translateX: jU,
                    translateY: eU,
                    coordinate: FU
                  })
                }
              }({
                allowEscapeViewBox: FU,
                coordinate: TU,
                offsetTopLeft: uU,
                position: AU,
                reverseDirection: lU,
                tooltipBox: this.state.lastBoundingBox,
                useTranslate3d: JU,
                viewBox: WU
              }),
              fU = zU.cssClasses,
              tU = zU.cssProperties,
              HU = XU(XU({
                transition: qU && eU ? "transform ".concat(OU, "ms ").concat(pU) : void 0
              }, tU), {}, {
                pointerEvents: "none",
                visibility: !this.state.dismissed && eU && wU ? "visible" : "hidden",
                position: "absolute",
                top: 0,
                left: 0
              }, aU);
            return nU.createElement("div", {
              tabIndex: -1,
              className: fU,
              style: HU,
              ref: function(jU) {
                UU.wrapperNode = jU
              }
            }, KU)
          }
        }]) && oU(eU.prototype, FU), OU && oU(eU, OU), Object.defineProperty(eU, "prototype", {
          writable: !1
        }), eU;
        var eU, FU, OU
      }(nU.PureComponent),
      hU = eU(9255),
      VU = eU(9259);

    function yU(UU) {
      return yU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, yU(UU)
    }

    function iU(UU, jU) {
      var eU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var nU = Object.getOwnPropertySymbols(UU);
        jU && (nU = nU.filter((function(jU) {
          return Object.getOwnPropertyDescriptor(UU, jU).enumerable
        }))), eU.push.apply(eU, nU)
      }
      return eU
    }

    function gU(UU) {
      for (var jU = 1; jU < arguments.length; jU++) {
        var eU = null != arguments[jU] ? arguments[jU] : {};
        jU % 2 ? iU(Object(eU), !0).forEach((function(jU) {
          bU(UU, jU, eU[jU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(eU)) : iU(Object(eU)).forEach((function(jU) {
          Object.defineProperty(UU, jU, Object.getOwnPropertyDescriptor(eU, jU))
        }))
      }
      return UU
    }

    function QU(UU, jU) {
      for (var eU = 0; eU < jU.length; eU++) {
        var nU = jU[eU];
        nU.enumerable = nU.enumerable || !1, nU.configurable = !0, "value" in nU && (nU.writable = !0), Object.defineProperty(UU, MU(nU.key), nU)
      }
    }

    function CU(UU, jU, eU) {
      return jU = kU(jU),
        function(UU, jU) {
          if (jU && ("object" === yU(jU) || "function" === typeof jU)) return jU;
          if (void 0 !== jU) throw new TypeError("Derived constructors may only return object or undefined");
          return function(UU) {
            if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return UU
          }(UU)
        }(UU, mU() ? Reflect.construct(jU, eU || [], kU(UU).constructor) : jU.apply(UU, eU))
    }

    function mU() {
      try {
        var UU = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (UU) {}
      return (mU = function() {
        return !!UU
      })()
    }

    function kU(UU) {
      return kU = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(UU) {
        return UU.__proto__ || Object.getPrototypeOf(UU)
      }, kU(UU)
    }

    function sU(UU, jU) {
      return sU = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(UU, jU) {
        return UU.__proto__ = jU, UU
      }, sU(UU, jU)
    }

    function bU(UU, jU, eU) {
      return (jU = MU(jU)) in UU ? Object.defineProperty(UU, jU, {
        value: eU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[jU] = eU, UU
    }

    function MU(UU) {
      var jU = function(UU, jU) {
        if ("object" != yU(UU) || !UU) return UU;
        var eU = UU[Symbol.toPrimitive];
        if (void 0 !== eU) {
          var nU = eU.call(UU, jU || "default");
          if ("object" != yU(nU)) return nU;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === jU ? String : Number)(UU)
      }(UU, "string");
      return "symbol" == yU(jU) ? jU : jU + ""
    }

    function xU(UU) {
      return UU.dataKey
    }
    var vU = function(UU) {
      function jU() {
        return function(UU, jU) {
          if (!(UU instanceof jU)) throw new TypeError("Cannot call a class as a function")
        }(this, jU), CU(this, jU, arguments)
      }
      return function(UU, jU) {
        if ("function" !== typeof jU && null !== jU) throw new TypeError("Super expression must either be null or a function");
        UU.prototype = Object.create(jU && jU.prototype, {
          constructor: {
            value: UU,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(UU, "prototype", {
          writable: !1
        }), jU && sU(UU, jU)
      }(jU, UU), eU = jU, (FU = [{
        key: "render",
        value: function() {
          var UU = this,
            jU = this.props,
            eU = jU.active,
            FU = jU.allowEscapeViewBox,
            OU = jU.animationDuration,
            pU = jU.animationEasing,
            KU = jU.content,
            TU = jU.coordinate,
            wU = jU.filterNull,
            qU = jU.isAnimationActive,
            uU = jU.offset,
            AU = jU.payload,
            lU = jU.payloadUniqBy,
            JU = jU.position,
            WU = jU.reverseDirection,
            aU = jU.useTranslate3d,
            zU = jU.viewBox,
            tU = jU.wrapperStyle,
            HU = null !== AU && void 0 !== AU ? AU : [];
          wU && HU.length && (HU = (0, VU.d)(AU.filter((function(jU) {
            return null != jU.value && (!0 !== jU.hide || UU.props.includeHidden)
          })), lU, xU));
          var DU = HU.length > 0;
          return nU.createElement(GU, {
            allowEscapeViewBox: FU,
            animationDuration: OU,
            animationEasing: pU,
            isAnimationActive: qU,
            active: eU,
            coordinate: TU,
            hasPayload: DU,
            offset: uU,
            position: JU,
            reverseDirection: WU,
            useTranslate3d: aU,
            viewBox: zU,
            wrapperStyle: tU
          }, function(UU, jU) {
            return nU.isValidElement(UU) ? nU.cloneElement(UU, jU) : "function" === typeof UU ? nU.createElement(UU, jU) : nU.createElement(fU, jU)
          }(KU, gU(gU({}, this.props), {}, {
            payload: HU
          })))
        }
      }]) && QU(eU.prototype, FU), OU && QU(eU, OU), Object.defineProperty(eU, "prototype", {
        writable: !1
      }), eU;
      var eU, FU, OU
    }(nU.PureComponent);
    bU(vU, "displayName", "Tooltip"), bU(vU, "defaultProps", {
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
      isAnimationActive: !hU.b.isSsr,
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
  9242: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => wU
    });
    var nU = eU(70),
      FU = eU(8283),
      OU = eU(8654),
      pU = ["children", "className"];

    function KU() {
      return KU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var jU = 1; jU < arguments.length; jU++) {
          var eU = arguments[jU];
          for (var nU in eU) Object.prototype.hasOwnProperty.call(eU, nU) && (UU[nU] = eU[nU])
        }
        return UU
      }, KU.apply(this, arguments)
    }

    function TU(UU, jU) {
      if (null == UU) return {};
      var eU, nU, FU = function(UU, jU) {
        if (null == UU) return {};
        var eU = {};
        for (var nU in UU)
          if (Object.prototype.hasOwnProperty.call(UU, nU)) {
            if (jU.indexOf(nU) >= 0) continue;
            eU[nU] = UU[nU]
          } return eU
      }(UU, jU);
      if (Object.getOwnPropertySymbols) {
        var OU = Object.getOwnPropertySymbols(UU);
        for (nU = 0; nU < OU.length; nU++) eU = OU[nU], jU.indexOf(eU) >= 0 || Object.prototype.propertyIsEnumerable.call(UU, eU) && (FU[eU] = UU[eU])
      }
      return FU
    }
    var wU = nU.forwardRef((function(UU, jU) {
      var eU = UU.children,
        wU = UU.className,
        qU = TU(UU, pU),
        uU = (0, FU.e)("recharts-layer", wU);
      return nU.createElement("g", KU({
        className: uU
      }, (0, OU.b)(qU, !0), {
        ref: jU
      }), eU)
    }))
  },
  9236: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => wU
    });
    var nU = eU(70),
      FU = eU(8283),
      OU = eU(8654),
      pU = ["children", "width", "height", "viewBox", "className", "style", "title", "desc"];

    function KU() {
      return KU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var jU = 1; jU < arguments.length; jU++) {
          var eU = arguments[jU];
          for (var nU in eU) Object.prototype.hasOwnProperty.call(eU, nU) && (UU[nU] = eU[nU])
        }
        return UU
      }, KU.apply(this, arguments)
    }

    function TU(UU, jU) {
      if (null == UU) return {};
      var eU, nU, FU = function(UU, jU) {
        if (null == UU) return {};
        var eU = {};
        for (var nU in UU)
          if (Object.prototype.hasOwnProperty.call(UU, nU)) {
            if (jU.indexOf(nU) >= 0) continue;
            eU[nU] = UU[nU]
          } return eU
      }(UU, jU);
      if (Object.getOwnPropertySymbols) {
        var OU = Object.getOwnPropertySymbols(UU);
        for (nU = 0; nU < OU.length; nU++) eU = OU[nU], jU.indexOf(eU) >= 0 || Object.prototype.propertyIsEnumerable.call(UU, eU) && (FU[eU] = UU[eU])
      }
      return FU
    }

    function wU(UU) {
      var jU = UU.children,
        eU = UU.width,
        wU = UU.height,
        qU = UU.viewBox,
        uU = UU.className,
        AU = UU.style,
        lU = UU.title,
        JU = UU.desc,
        WU = TU(UU, pU),
        aU = qU || {
          width: eU,
          height: wU,
          x: 0,
          y: 0
        },
        zU = (0, FU.e)("recharts-surface", uU);
      return nU.createElement("svg", KU({}, (0, OU.b)(WU, !0, "svg"), {
        className: zU,
        width: eU,
        height: wU,
        style: AU,
        viewBox: "".concat(aU.x, " ").concat(aU.y, " ").concat(aU.width, " ").concat(aU.height)
      }), nU.createElement("title", null, lU), nU.createElement("desc", null, JU), jU)
    }
  },
  9620: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => tU,
      g: () => RU,
      h: () => oU,
      l: () => XU,
      o: () => HU,
      s: () => NU,
      v: () => cU,
      x: () => DU,
      y: () => SU,
      C: () => LU
    });
    var nU = eU(70),
      FU = eU(9234),
      OU = eU(9628),
      pU = eU.n(OU),
      KU = eU(9535),
      TU = eU.n(KU),
      wU = eU(8425),
      qU = eU.n(wU)()((function(UU) {
        return {
          x: UU.left,
          y: UU.top,
          width: UU.width,
          height: UU.height
        }
      }), (function(UU) {
        return ["l", UU.left, "t", UU.top, "w", UU.width, "h", UU.height].join("")
      })),
      uU = eU(8368);
    var AU = (0, nU.createContext)(void 0),
      lU = (0, nU.createContext)(void 0),
      JU = (0, nU.createContext)(void 0),
      WU = (0, nU.createContext)({}),
      aU = (0, nU.createContext)(void 0),
      zU = (0, nU.createContext)(0),
      fU = (0, nU.createContext)(0),
      tU = function(UU) {
        var jU = UU.state,
          eU = jU.xAxisMap,
          FU = jU.yAxisMap,
          OU = jU.offset,
          pU = UU.clipPathId,
          KU = UU.children,
          TU = UU.width,
          wU = UU.height,
          uU = qU(OU);
        return nU.createElement(AU.Provider, {
          value: eU
        }, nU.createElement(lU.Provider, {
          value: FU
        }, nU.createElement(WU.Provider, {
          value: OU
        }, nU.createElement(JU.Provider, {
          value: uU
        }, nU.createElement(aU.Provider, {
          value: pU
        }, nU.createElement(zU.Provider, {
          value: wU
        }, nU.createElement(fU.Provider, {
          value: TU
        }, KU)))))))
      },
      HU = function() {
        return (0, nU.useContext)(aU)
      };
    var DU = function(UU) {
        var jU = (0, nU.useContext)(AU);
        null == jU && (0, FU.d)(!1);
        var eU = jU[UU];
        return null == eU && (0, FU.d)(!1), eU
      },
      RU = function() {
        var UU = (0, nU.useContext)(AU);
        return (0, uU.k)(UU)
      },
      LU = function() {
        var UU = (0, nU.useContext)(lU);
        return pU()(UU, (function(UU) {
          return TU()(UU.domain, Number.isFinite)
        })) || (0, uU.k)(UU)
      },
      SU = function(UU) {
        var jU = (0, nU.useContext)(lU);
        null == jU && (0, FU.d)(!1);
        var eU = jU[UU];
        return null == eU && (0, FU.d)(!1), eU
      },
      cU = function() {
        return (0, nU.useContext)(JU)
      },
      NU = function() {
        return (0, nU.useContext)(WU)
      },
      XU = function() {
        return (0, nU.useContext)(fU)
      },
      oU = function() {
        return (0, nU.useContext)(zU)
      }
  },
  9662: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => xU
    });
    var nU = eU(70);

    function FU() {}

    function OU(UU, jU, eU) {
      UU._context.bezierCurveTo((2 * UU._x0 + UU._x1) / 3, (2 * UU._y0 + UU._y1) / 3, (UU._x0 + 2 * UU._x1) / 3, (UU._y0 + 2 * UU._y1) / 3, (UU._x0 + 4 * UU._x1 + jU) / 6, (UU._y0 + 4 * UU._y1 + eU) / 6)
    }

    function pU(UU) {
      this._context = UU
    }

    function KU(UU) {
      this._context = UU
    }

    function TU(UU) {
      this._context = UU
    }
    pU.prototype = {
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
            OU(this, this._x1, this._y1);
          case 2:
            this._context.lineTo(this._x1, this._y1)
        }(this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line
      },
      point: function(UU, jU) {
        switch (UU = +UU, jU = +jU, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(UU, jU) : this._context.moveTo(UU, jU);
            break;
          case 1:
            this._point = 2;
            break;
          case 2:
            this._point = 3, this._context.lineTo((5 * this._x0 + this._x1) / 6, (5 * this._y0 + this._y1) / 6);
          default:
            OU(this, UU, jU)
        }
        this._x0 = this._x1, this._x1 = UU, this._y0 = this._y1, this._y1 = jU
      }
    }, KU.prototype = {
      areaStart: FU,
      areaEnd: FU,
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
      point: function(UU, jU) {
        switch (UU = +UU, jU = +jU, this._point) {
          case 0:
            this._point = 1, this._x2 = UU, this._y2 = jU;
            break;
          case 1:
            this._point = 2, this._x3 = UU, this._y3 = jU;
            break;
          case 2:
            this._point = 3, this._x4 = UU, this._y4 = jU, this._context.moveTo((this._x0 + 4 * this._x1 + UU) / 6, (this._y0 + 4 * this._y1 + jU) / 6);
            break;
          default:
            OU(this, UU, jU)
        }
        this._x0 = this._x1, this._x1 = UU, this._y0 = this._y1, this._y1 = jU
      }
    }, TU.prototype = {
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
      point: function(UU, jU) {
        switch (UU = +UU, jU = +jU, this._point) {
          case 0:
            this._point = 1;
            break;
          case 1:
            this._point = 2;
            break;
          case 2:
            this._point = 3;
            var eU = (this._x0 + 4 * this._x1 + UU) / 6,
              nU = (this._y0 + 4 * this._y1 + jU) / 6;
            this._line ? this._context.lineTo(eU, nU) : this._context.moveTo(eU, nU);
            break;
          case 3:
            this._point = 4;
          default:
            OU(this, UU, jU)
        }
        this._x0 = this._x1, this._x1 = UU, this._y0 = this._y1, this._y1 = jU
      }
    };
    class wU {
      constructor(UU, jU) {
        this._context = UU, this._x = jU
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
      point(UU, jU) {
        switch (UU = +UU, jU = +jU, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(UU, jU) : this._context.moveTo(UU, jU);
            break;
          case 1:
            this._point = 2;
          default:
            this._x ? this._context.bezierCurveTo(this._x0 = (this._x0 + UU) / 2, this._y0, this._x0, jU, UU, jU) : this._context.bezierCurveTo(this._x0, this._y0 = (this._y0 + jU) / 2, UU, this._y0, UU, jU)
        }
        this._x0 = UU, this._y0 = jU
      }
    }

    function qU(UU) {
      this._context = UU
    }

    function uU(UU) {
      this._context = UU
    }

    function AU(UU) {
      return new uU(UU)
    }

    function lU(UU) {
      return UU < 0 ? -1 : 1
    }

    function JU(UU, jU, eU) {
      var nU = UU._x1 - UU._x0,
        FU = jU - UU._x1,
        OU = (UU._y1 - UU._y0) / (nU || FU < 0 && -0),
        pU = (eU - UU._y1) / (FU || nU < 0 && -0),
        KU = (OU * FU + pU * nU) / (nU + FU);
      return (lU(OU) + lU(pU)) * Math.min(Math.abs(OU), Math.abs(pU), .5 * Math.abs(KU)) || 0
    }

    function WU(UU, jU) {
      var eU = UU._x1 - UU._x0;
      return eU ? (3 * (UU._y1 - UU._y0) / eU - jU) / 2 : jU
    }

    function aU(UU, jU, eU) {
      var nU = UU._x0,
        FU = UU._y0,
        OU = UU._x1,
        pU = UU._y1,
        KU = (OU - nU) / 3;
      UU._context.bezierCurveTo(nU + KU, FU + KU * jU, OU - KU, pU - KU * eU, OU, pU)
    }

    function zU(UU) {
      this._context = UU
    }

    function fU(UU) {
      this._context = new tU(UU)
    }

    function tU(UU) {
      this._context = UU
    }

    function HU(UU) {
      this._context = UU
    }

    function DU(UU) {
      var jU, eU, nU = UU.length - 1,
        FU = new Array(nU),
        OU = new Array(nU),
        pU = new Array(nU);
      for (FU[0] = 0, OU[0] = 2, pU[0] = UU[0] + 2 * UU[1], jU = 1; jU < nU - 1; ++jU) FU[jU] = 1, OU[jU] = 4, pU[jU] = 4 * UU[jU] + 2 * UU[jU + 1];
      for (FU[nU - 1] = 2, OU[nU - 1] = 7, pU[nU - 1] = 8 * UU[nU - 1] + UU[nU], jU = 1; jU < nU; ++jU) eU = FU[jU] / OU[jU - 1], OU[jU] -= eU, pU[jU] -= eU * pU[jU - 1];
      for (FU[nU - 1] = pU[nU - 1] / OU[nU - 1], jU = nU - 2; jU >= 0; --jU) FU[jU] = (pU[jU] - FU[jU + 1]) / OU[jU];
      for (OU[nU - 1] = (UU[nU] + FU[nU - 1]) / 2, jU = 0; jU < nU - 1; ++jU) OU[jU] = 2 * UU[jU + 1] - FU[jU + 1];
      return [FU, OU]
    }

    function RU(UU, jU) {
      this._context = UU, this._t = jU
    }
    qU.prototype = {
      areaStart: FU,
      areaEnd: FU,
      lineStart: function() {
        this._point = 0
      },
      lineEnd: function() {
        this._point && this._context.closePath()
      },
      point: function(UU, jU) {
        UU = +UU, jU = +jU, this._point ? this._context.lineTo(UU, jU) : (this._point = 1, this._context.moveTo(UU, jU))
      }
    }, uU.prototype = {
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
      point: function(UU, jU) {
        switch (UU = +UU, jU = +jU, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(UU, jU) : this._context.moveTo(UU, jU);
            break;
          case 1:
            this._point = 2;
          default:
            this._context.lineTo(UU, jU)
        }
      }
    }, zU.prototype = {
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
            aU(this, this._t0, WU(this, this._t0))
        }(this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line
      },
      point: function(UU, jU) {
        var eU = NaN;
        if (jU = +jU, (UU = +UU) !== this._x1 || jU !== this._y1) {
          switch (this._point) {
            case 0:
              this._point = 1, this._line ? this._context.lineTo(UU, jU) : this._context.moveTo(UU, jU);
              break;
            case 1:
              this._point = 2;
              break;
            case 2:
              this._point = 3, aU(this, WU(this, eU = JU(this, UU, jU)), eU);
              break;
            default:
              aU(this, this._t0, eU = JU(this, UU, jU))
          }
          this._x0 = this._x1, this._x1 = UU, this._y0 = this._y1, this._y1 = jU, this._t0 = eU
        }
      }
    }, (fU.prototype = Object.create(zU.prototype)).point = function(UU, jU) {
      zU.prototype.point.call(this, jU, UU)
    }, tU.prototype = {
      moveTo: function(UU, jU) {
        this._context.moveTo(jU, UU)
      },
      closePath: function() {
        this._context.closePath()
      },
      lineTo: function(UU, jU) {
        this._context.lineTo(jU, UU)
      },
      bezierCurveTo: function(UU, jU, eU, nU, FU, OU) {
        this._context.bezierCurveTo(jU, UU, nU, eU, OU, FU)
      }
    }, HU.prototype = {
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
        var UU = this._x,
          jU = this._y,
          eU = UU.length;
        if (eU)
          if (this._line ? this._context.lineTo(UU[0], jU[0]) : this._context.moveTo(UU[0], jU[0]), 2 === eU) this._context.lineTo(UU[1], jU[1]);
          else
            for (var nU = DU(UU), FU = DU(jU), OU = 0, pU = 1; pU < eU; ++OU, ++pU) this._context.bezierCurveTo(nU[0][OU], FU[0][OU], nU[1][OU], FU[1][OU], UU[pU], jU[pU]);
        (this._line || 0 !== this._line && 1 === eU) && this._context.closePath(), this._line = 1 - this._line, this._x = this._y = null
      },
      point: function(UU, jU) {
        this._x.push(+UU), this._y.push(+jU)
      }
    }, RU.prototype = {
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
      point: function(UU, jU) {
        switch (UU = +UU, jU = +jU, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(UU, jU) : this._context.moveTo(UU, jU);
            break;
          case 1:
            this._point = 2;
          default:
            if (this._t <= 0) this._context.lineTo(this._x, jU), this._context.lineTo(UU, jU);
            else {
              var eU = this._x * (1 - this._t) + UU * this._t;
              this._context.lineTo(eU, this._y), this._context.lineTo(eU, jU)
            }
        }
        this._x = UU, this._y = jU
      }
    };
    var LU = eU(9505),
      SU = eU(9372),
      cU = eU(9375);

    function NU(UU) {
      return UU[0]
    }

    function XU(UU) {
      return UU[1]
    }

    function oU(UU, jU) {
      var eU = (0, SU.b)(!0),
        nU = null,
        FU = AU,
        OU = null,
        pU = (0, cU.c)(KU);

      function KU(KU) {
        var TU, wU, qU, uU = (KU = (0, LU.c)(KU)).length,
          AU = !1;
        for (null == nU && (OU = FU(qU = pU())), TU = 0; TU <= uU; ++TU) !(TU < uU && eU(wU = KU[TU], TU, KU)) === AU && ((AU = !AU) ? OU.lineStart() : OU.lineEnd()), AU && OU.point(+UU(wU, TU, KU), +jU(wU, TU, KU));
        if (qU) return OU = null, qU + "" || null
      }
      return UU = "function" === typeof UU ? UU : void 0 === UU ? NU : (0, SU.b)(UU), jU = "function" === typeof jU ? jU : void 0 === jU ? XU : (0, SU.b)(jU), KU.x = function(jU) {
        return arguments.length ? (UU = "function" === typeof jU ? jU : (0, SU.b)(+jU), KU) : UU
      }, KU.y = function(UU) {
        return arguments.length ? (jU = "function" === typeof UU ? UU : (0, SU.b)(+UU), KU) : jU
      }, KU.defined = function(UU) {
        return arguments.length ? (eU = "function" === typeof UU ? UU : (0, SU.b)(!!UU), KU) : eU
      }, KU.curve = function(UU) {
        return arguments.length ? (FU = UU, null != nU && (OU = FU(nU)), KU) : FU
      }, KU.context = function(UU) {
        return arguments.length ? (null == UU ? nU = OU = null : OU = FU(nU = UU), KU) : nU
      }, KU
    }

    function EU(UU, jU, eU) {
      var nU = null,
        FU = (0, SU.b)(!0),
        OU = null,
        pU = AU,
        KU = null,
        TU = (0, cU.c)(wU);

      function wU(wU) {
        var qU, uU, AU, lU, JU, WU = (wU = (0, LU.c)(wU)).length,
          aU = !1,
          zU = new Array(WU),
          fU = new Array(WU);
        for (null == OU && (KU = pU(JU = TU())), qU = 0; qU <= WU; ++qU) {
          if (!(qU < WU && FU(lU = wU[qU], qU, wU)) === aU)
            if (aU = !aU) uU = qU, KU.areaStart(), KU.lineStart();
            else {
              for (KU.lineEnd(), KU.lineStart(), AU = qU - 1; AU >= uU; --AU) KU.point(zU[AU], fU[AU]);
              KU.lineEnd(), KU.areaEnd()
            } aU && (zU[qU] = +UU(lU, qU, wU), fU[qU] = +jU(lU, qU, wU), KU.point(nU ? +nU(lU, qU, wU) : zU[qU], eU ? +eU(lU, qU, wU) : fU[qU]))
        }
        if (JU) return KU = null, JU + "" || null
      }

      function qU() {
        return oU().defined(FU).curve(pU).context(OU)
      }
      return UU = "function" === typeof UU ? UU : void 0 === UU ? NU : (0, SU.b)(+UU), jU = "function" === typeof jU ? jU : void 0 === jU ? (0, SU.b)(0) : (0, SU.b)(+jU), eU = "function" === typeof eU ? eU : void 0 === eU ? XU : (0, SU.b)(+eU), wU.x = function(jU) {
        return arguments.length ? (UU = "function" === typeof jU ? jU : (0, SU.b)(+jU), nU = null, wU) : UU
      }, wU.x0 = function(jU) {
        return arguments.length ? (UU = "function" === typeof jU ? jU : (0, SU.b)(+jU), wU) : UU
      }, wU.x1 = function(UU) {
        return arguments.length ? (nU = null == UU ? null : "function" === typeof UU ? UU : (0, SU.b)(+UU), wU) : nU
      }, wU.y = function(UU) {
        return arguments.length ? (jU = "function" === typeof UU ? UU : (0, SU.b)(+UU), eU = null, wU) : jU
      }, wU.y0 = function(UU) {
        return arguments.length ? (jU = "function" === typeof UU ? UU : (0, SU.b)(+UU), wU) : jU
      }, wU.y1 = function(UU) {
        return arguments.length ? (eU = null == UU ? null : "function" === typeof UU ? UU : (0, SU.b)(+UU), wU) : eU
      }, wU.lineX0 = wU.lineY0 = function() {
        return qU().x(UU).y(jU)
      }, wU.lineY1 = function() {
        return qU().x(UU).y(eU)
      }, wU.lineX1 = function() {
        return qU().x(nU).y(jU)
      }, wU.defined = function(UU) {
        return arguments.length ? (FU = "function" === typeof UU ? UU : (0, SU.b)(!!UU), wU) : FU
      }, wU.curve = function(UU) {
        return arguments.length ? (pU = UU, null != OU && (KU = pU(OU)), wU) : pU
      }, wU.context = function(UU) {
        return arguments.length ? (null == UU ? OU = KU = null : KU = pU(OU = UU), wU) : OU
      }, wU
    }
    var BU = eU(9324),
      ZU = eU.n(BU),
      rU = eU(8476),
      YU = eU.n(rU),
      IU = eU(8283),
      GU = eU(8676),
      hU = eU(8654),
      VU = eU(8368);

    function yU(UU) {
      return yU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, yU(UU)
    }

    function iU() {
      return iU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var jU = 1; jU < arguments.length; jU++) {
          var eU = arguments[jU];
          for (var nU in eU) Object.prototype.hasOwnProperty.call(eU, nU) && (UU[nU] = eU[nU])
        }
        return UU
      }, iU.apply(this, arguments)
    }

    function gU(UU, jU) {
      var eU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var nU = Object.getOwnPropertySymbols(UU);
        jU && (nU = nU.filter((function(jU) {
          return Object.getOwnPropertyDescriptor(UU, jU).enumerable
        }))), eU.push.apply(eU, nU)
      }
      return eU
    }

    function QU(UU) {
      for (var jU = 1; jU < arguments.length; jU++) {
        var eU = null != arguments[jU] ? arguments[jU] : {};
        jU % 2 ? gU(Object(eU), !0).forEach((function(jU) {
          CU(UU, jU, eU[jU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(eU)) : gU(Object(eU)).forEach((function(jU) {
          Object.defineProperty(UU, jU, Object.getOwnPropertyDescriptor(eU, jU))
        }))
      }
      return UU
    }

    function CU(UU, jU, eU) {
      return (jU = function(UU) {
        var jU = function(UU, jU) {
          if ("object" != yU(UU) || !UU) return UU;
          var eU = UU[Symbol.toPrimitive];
          if (void 0 !== eU) {
            var nU = eU.call(UU, jU || "default");
            if ("object" != yU(nU)) return nU;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === jU ? String : Number)(UU)
        }(UU, "string");
        return "symbol" == yU(jU) ? jU : jU + ""
      }(jU)) in UU ? Object.defineProperty(UU, jU, {
        value: eU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[jU] = eU, UU
    }
    var mU = {
        curveBasisClosed: function(UU) {
          return new KU(UU)
        },
        curveBasisOpen: function(UU) {
          return new TU(UU)
        },
        curveBasis: function(UU) {
          return new pU(UU)
        },
        curveBumpX: function(UU) {
          return new wU(UU, !0)
        },
        curveBumpY: function(UU) {
          return new wU(UU, !1)
        },
        curveLinearClosed: function(UU) {
          return new qU(UU)
        },
        curveLinear: AU,
        curveMonotoneX: function(UU) {
          return new zU(UU)
        },
        curveMonotoneY: function(UU) {
          return new fU(UU)
        },
        curveNatural: function(UU) {
          return new HU(UU)
        },
        curveStep: function(UU) {
          return new RU(UU, .5)
        },
        curveStepAfter: function(UU) {
          return new RU(UU, 1)
        },
        curveStepBefore: function(UU) {
          return new RU(UU, 0)
        }
      },
      kU = function(UU) {
        return UU.x === +UU.x && UU.y === +UU.y
      },
      sU = function(UU) {
        return UU.x
      },
      bU = function(UU) {
        return UU.y
      },
      MU = function(UU) {
        var jU, eU = UU.type,
          nU = void 0 === eU ? "linear" : eU,
          FU = UU.points,
          OU = void 0 === FU ? [] : FU,
          pU = UU.baseLine,
          KU = UU.layout,
          TU = UU.connectNulls,
          wU = void 0 !== TU && TU,
          qU = function(UU, jU) {
            if (YU()(UU)) return UU;
            var eU = "curve".concat(ZU()(UU));
            return "curveMonotone" !== eU && "curveBump" !== eU || !jU ? mU[eU] || AU : mU["".concat(eU).concat("vertical" === jU ? "Y" : "X")]
          }(nU, KU),
          uU = wU ? OU.filter((function(UU) {
            return kU(UU)
          })) : OU;
        if (Array.isArray(pU)) {
          var lU = wU ? pU.filter((function(UU) {
              return kU(UU)
            })) : pU,
            JU = uU.map((function(UU, jU) {
              return QU(QU({}, UU), {}, {
                base: lU[jU]
              })
            }));
          return (jU = "vertical" === KU ? EU().y(bU).x1(sU).x0((function(UU) {
            return UU.base.x
          })) : EU().x(sU).y1(bU).y0((function(UU) {
            return UU.base.y
          }))).defined(kU).curve(qU), jU(JU)
        }
        return (jU = "vertical" === KU && (0, VU.B)(pU) ? EU().y(bU).x1(sU).x0(pU) : (0, VU.B)(pU) ? EU().x(sU).y1(bU).y0(pU) : oU().x(sU).y(bU)).defined(kU).curve(qU), jU(uU)
      },
      xU = function(UU) {
        var jU = UU.className,
          eU = UU.points,
          FU = UU.path,
          OU = UU.pathRef;
        if ((!eU || !eU.length) && !FU) return null;
        var pU = eU && eU.length ? MU(UU) : FU;
        return nU.createElement("path", iU({}, (0, hU.b)(UU, !1), (0, GU.j)(UU), {
          className: (0, IU.e)("recharts-curve", jU),
          d: pU,
          ref: OU
        }))
      }
  },
  9379: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => TU
    });
    var nU = eU(70),
      FU = eU(8283),
      OU = eU(8676),
      pU = eU(8654);

    function KU() {
      return KU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var jU = 1; jU < arguments.length; jU++) {
          var eU = arguments[jU];
          for (var nU in eU) Object.prototype.hasOwnProperty.call(eU, nU) && (UU[nU] = eU[nU])
        }
        return UU
      }, KU.apply(this, arguments)
    }
    var TU = function(UU) {
      var jU = UU.cx,
        eU = UU.cy,
        TU = UU.r,
        wU = UU.className,
        qU = (0, FU.e)("recharts-dot", wU);
      return jU === +jU && eU === +eU && TU === +TU ? nU.createElement("circle", KU({}, (0, pU.b)(UU, !1), (0, OU.j)(UU), {
        className: qU,
        cx: jU,
        cy: eU,
        r: TU
      })) : null
    }
  },
  9384: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => zU,
      c: () => WU
    });
    var nU = eU(70),
      FU = eU(8283),
      OU = eU(9390),
      pU = eU(8654);

    function KU(UU) {
      return KU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, KU(UU)
    }

    function TU() {
      return TU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var jU = 1; jU < arguments.length; jU++) {
          var eU = arguments[jU];
          for (var nU in eU) Object.prototype.hasOwnProperty.call(eU, nU) && (UU[nU] = eU[nU])
        }
        return UU
      }, TU.apply(this, arguments)
    }

    function wU(UU, jU) {
      return function(UU) {
        if (Array.isArray(UU)) return UU
      }(UU) || function(UU, jU) {
        var eU = null == UU ? null : "undefined" != typeof Symbol && UU[Symbol.iterator] || UU["@@iterator"];
        if (null != eU) {
          var nU, FU, OU, pU, KU = [],
            TU = !0,
            wU = !1;
          try {
            if (OU = (eU = eU.call(UU)).next, 0 === jU) {
              if (Object(eU) !== eU) return;
              TU = !1
            } else
              for (; !(TU = (nU = OU.call(eU)).done) && (KU.push(nU.value), KU.length !== jU); TU = !0);
          } catch (UU) {
            wU = !0, FU = UU
          } finally {
            try {
              if (!TU && null != eU.return && (pU = eU.return(), Object(pU) !== pU)) return
            } finally {
              if (wU) throw FU
            }
          }
          return KU
        }
      }(UU, jU) || function(UU, jU) {
        if (!UU) return;
        if ("string" === typeof UU) return qU(UU, jU);
        var eU = Object.prototype.toString.call(UU).slice(8, -1);
        "Object" === eU && UU.constructor && (eU = UU.constructor.name);
        if ("Map" === eU || "Set" === eU) return Array.from(UU);
        if ("Arguments" === eU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eU)) return qU(UU, jU)
      }(UU, jU) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function qU(UU, jU) {
      (null == jU || jU > UU.length) && (jU = UU.length);
      for (var eU = 0, nU = new Array(jU); eU < jU; eU++) nU[eU] = UU[eU];
      return nU
    }

    function uU(UU, jU) {
      var eU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var nU = Object.getOwnPropertySymbols(UU);
        jU && (nU = nU.filter((function(jU) {
          return Object.getOwnPropertyDescriptor(UU, jU).enumerable
        }))), eU.push.apply(eU, nU)
      }
      return eU
    }

    function AU(UU) {
      for (var jU = 1; jU < arguments.length; jU++) {
        var eU = null != arguments[jU] ? arguments[jU] : {};
        jU % 2 ? uU(Object(eU), !0).forEach((function(jU) {
          lU(UU, jU, eU[jU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(eU)) : uU(Object(eU)).forEach((function(jU) {
          Object.defineProperty(UU, jU, Object.getOwnPropertyDescriptor(eU, jU))
        }))
      }
      return UU
    }

    function lU(UU, jU, eU) {
      return (jU = function(UU) {
        var jU = function(UU, jU) {
          if ("object" != KU(UU) || !UU) return UU;
          var eU = UU[Symbol.toPrimitive];
          if (void 0 !== eU) {
            var nU = eU.call(UU, jU || "default");
            if ("object" != KU(nU)) return nU;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === jU ? String : Number)(UU)
        }(UU, "string");
        return "symbol" == KU(jU) ? jU : jU + ""
      }(jU)) in UU ? Object.defineProperty(UU, jU, {
        value: eU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[jU] = eU, UU
    }
    var JU = function(UU, jU, eU, nU, FU) {
        var OU, pU = Math.min(Math.abs(eU) / 2, Math.abs(nU) / 2),
          KU = nU >= 0 ? 1 : -1,
          TU = eU >= 0 ? 1 : -1,
          wU = nU >= 0 && eU >= 0 || nU < 0 && eU < 0 ? 1 : 0;
        if (pU > 0 && FU instanceof Array) {
          for (var qU = [0, 0, 0, 0], uU = 0; uU < 4; uU++) qU[uU] = FU[uU] > pU ? pU : FU[uU];
          OU = "M".concat(UU, ",").concat(jU + KU * qU[0]), qU[0] > 0 && (OU += "A ".concat(qU[0], ",").concat(qU[0], ",0,0,").concat(wU, ",").concat(UU + TU * qU[0], ",").concat(jU)), OU += "L ".concat(UU + eU - TU * qU[1], ",").concat(jU), qU[1] > 0 && (OU += "A ".concat(qU[1], ",").concat(qU[1], ",0,0,").concat(wU, ",\n        ").concat(UU + eU, ",").concat(jU + KU * qU[1])), OU += "L ".concat(UU + eU, ",").concat(jU + nU - KU * qU[2]), qU[2] > 0 && (OU += "A ".concat(qU[2], ",").concat(qU[2], ",0,0,").concat(wU, ",\n        ").concat(UU + eU - TU * qU[2], ",").concat(jU + nU)), OU += "L ".concat(UU + TU * qU[3], ",").concat(jU + nU), qU[3] > 0 && (OU += "A ".concat(qU[3], ",").concat(qU[3], ",0,0,").concat(wU, ",\n        ").concat(UU, ",").concat(jU + nU - KU * qU[3])), OU += "Z"
        } else if (pU > 0 && FU === +FU && FU > 0) {
          var AU = Math.min(pU, FU);
          OU = "M ".concat(UU, ",").concat(jU + KU * AU, "\n            A ").concat(AU, ",").concat(AU, ",0,0,").concat(wU, ",").concat(UU + TU * AU, ",").concat(jU, "\n            L ").concat(UU + eU - TU * AU, ",").concat(jU, "\n            A ").concat(AU, ",").concat(AU, ",0,0,").concat(wU, ",").concat(UU + eU, ",").concat(jU + KU * AU, "\n            L ").concat(UU + eU, ",").concat(jU + nU - KU * AU, "\n            A ").concat(AU, ",").concat(AU, ",0,0,").concat(wU, ",").concat(UU + eU - TU * AU, ",").concat(jU + nU, "\n            L ").concat(UU + TU * AU, ",").concat(jU + nU, "\n            A ").concat(AU, ",").concat(AU, ",0,0,").concat(wU, ",").concat(UU, ",").concat(jU + nU - KU * AU, " Z")
        } else OU = "M ".concat(UU, ",").concat(jU, " h ").concat(eU, " v ").concat(nU, " h ").concat(-eU, " Z");
        return OU
      },
      WU = function(UU, jU) {
        if (!UU || !jU) return !1;
        var eU = UU.x,
          nU = UU.y,
          FU = jU.x,
          OU = jU.y,
          pU = jU.width,
          KU = jU.height;
        if (Math.abs(pU) > 0 && Math.abs(KU) > 0) {
          var TU = Math.min(FU, FU + pU),
            wU = Math.max(FU, FU + pU),
            qU = Math.min(OU, OU + KU),
            uU = Math.max(OU, OU + KU);
          return eU >= TU && eU <= wU && nU >= qU && nU <= uU
        }
        return !1
      },
      aU = {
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
      zU = function(UU) {
        var jU = AU(AU({}, aU), UU),
          eU = (0, nU.useRef)(),
          KU = wU((0, nU.useState)(-1), 2),
          qU = KU[0],
          uU = KU[1];
        (0, nU.useEffect)((function() {
          if (eU.current && eU.current.getTotalLength) try {
            var UU = eU.current.getTotalLength();
            UU && uU(UU)
          } catch (jU) {}
        }), []);
        var lU = jU.x,
          WU = jU.y,
          zU = jU.width,
          fU = jU.height,
          tU = jU.radius,
          HU = jU.className,
          DU = jU.animationEasing,
          RU = jU.animationDuration,
          LU = jU.animationBegin,
          SU = jU.isAnimationActive,
          cU = jU.isUpdateAnimationActive;
        if (lU !== +lU || WU !== +WU || zU !== +zU || fU !== +fU || 0 === zU || 0 === fU) return null;
        var NU = (0, FU.e)("recharts-rectangle", HU);
        return cU ? nU.createElement(OU.d, {
          canBegin: qU > 0,
          from: {
            width: zU,
            height: fU,
            x: lU,
            y: WU
          },
          to: {
            width: zU,
            height: fU,
            x: lU,
            y: WU
          },
          duration: RU,
          animationEasing: DU,
          isActive: cU
        }, (function(UU) {
          var FU = UU.width,
            KU = UU.height,
            wU = UU.x,
            uU = UU.y;
          return nU.createElement(OU.d, {
            canBegin: qU > 0,
            from: "0px ".concat(-1 === qU ? 1 : qU, "px"),
            to: "".concat(qU, "px 0px"),
            attributeName: "strokeDasharray",
            Bu: LU,
            duration: RU,
            isActive: SU,
            easing: DU
          }, nU.createElement("path", TU({}, (0, pU.b)(jU, !0), {
            className: NU,
            d: JU(wU, uU, FU, KU, tU),
            ref: eU
          })))
        })) : nU.createElement("path", TU({}, (0, pU.b)(jU, !0), {
          className: NU,
          d: JU(lU, WU, zU, fU, tU)
        }))
      }
  },
  9600: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => aU
    });
    var nU = eU(70),
      FU = eU(8283),
      OU = eU(8654),
      pU = eU(9515),
      KU = eU(8368);

    function TU(UU) {
      return TU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, TU(UU)
    }

    function wU() {
      return wU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var jU = 1; jU < arguments.length; jU++) {
          var eU = arguments[jU];
          for (var nU in eU) Object.prototype.hasOwnProperty.call(eU, nU) && (UU[nU] = eU[nU])
        }
        return UU
      }, wU.apply(this, arguments)
    }

    function qU(UU, jU) {
      var eU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var nU = Object.getOwnPropertySymbols(UU);
        jU && (nU = nU.filter((function(jU) {
          return Object.getOwnPropertyDescriptor(UU, jU).enumerable
        }))), eU.push.apply(eU, nU)
      }
      return eU
    }

    function uU(UU) {
      for (var jU = 1; jU < arguments.length; jU++) {
        var eU = null != arguments[jU] ? arguments[jU] : {};
        jU % 2 ? qU(Object(eU), !0).forEach((function(jU) {
          AU(UU, jU, eU[jU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(eU)) : qU(Object(eU)).forEach((function(jU) {
          Object.defineProperty(UU, jU, Object.getOwnPropertyDescriptor(eU, jU))
        }))
      }
      return UU
    }

    function AU(UU, jU, eU) {
      return (jU = function(UU) {
        var jU = function(UU, jU) {
          if ("object" != TU(UU) || !UU) return UU;
          var eU = UU[Symbol.toPrimitive];
          if (void 0 !== eU) {
            var nU = eU.call(UU, jU || "default");
            if ("object" != TU(nU)) return nU;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === jU ? String : Number)(UU)
        }(UU, "string");
        return "symbol" == TU(jU) ? jU : jU + ""
      }(jU)) in UU ? Object.defineProperty(UU, jU, {
        value: eU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[jU] = eU, UU
    }
    var lU = function(UU) {
        var jU = UU.cx,
          eU = UU.cy,
          nU = UU.radius,
          FU = UU.angle,
          OU = UU.sign,
          KU = UU.isExternal,
          TU = UU.cornerRadius,
          wU = UU.cornerIsExternal,
          qU = TU * (KU ? 1 : -1) + nU,
          uU = Math.asin(TU / qU) / pU.b,
          AU = wU ? FU : FU + OU * uU,
          lU = wU ? FU - OU * uU : FU;
        return {
          center: (0, pU.g)(jU, eU, qU, AU),
          circleTangency: (0, pU.g)(jU, eU, nU, AU),
          lineTangency: (0, pU.g)(jU, eU, qU * Math.cos(uU * pU.b), lU),
          zu: uU
        }
      },
      JU = function(UU) {
        var jU = UU.cx,
          eU = UU.cy,
          nU = UU.innerRadius,
          FU = UU.outerRadius,
          OU = UU.startAngle,
          TU = function(UU, jU) {
            return (0, KU.E)(jU - UU) * Math.min(Math.abs(jU - UU), 359.999)
          }(OU, UU.endAngle),
          wU = OU + TU,
          qU = (0, pU.g)(jU, eU, FU, OU),
          uU = (0, pU.g)(jU, eU, FU, wU),
          AU = "M ".concat(qU.x, ",").concat(qU.y, "\n    A ").concat(FU, ",").concat(FU, ",0,\n    ").concat(+(Math.abs(TU) > 180), ",").concat(+(OU > wU), ",\n    ").concat(uU.x, ",").concat(uU.y, "\n  ");
        if (nU > 0) {
          var lU = (0, pU.g)(jU, eU, nU, OU),
            JU = (0, pU.g)(jU, eU, nU, wU);
          AU += "L ".concat(JU.x, ",").concat(JU.y, "\n            A ").concat(nU, ",").concat(nU, ",0,\n            ").concat(+(Math.abs(TU) > 180), ",").concat(+(OU <= wU), ",\n            ").concat(lU.x, ",").concat(lU.y, " Z")
        } else AU += "L ".concat(jU, ",").concat(eU, " Z");
        return AU
      },
      WU = {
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
      aU = function(UU) {
        var jU = uU(uU({}, WU), UU),
          eU = jU.cx,
          pU = jU.cy,
          TU = jU.innerRadius,
          qU = jU.outerRadius,
          AU = jU.cornerRadius,
          aU = jU.forceCornerRadius,
          zU = jU.cornerIsExternal,
          fU = jU.startAngle,
          tU = jU.endAngle,
          HU = jU.className;
        if (qU < TU || fU === tU) return null;
        var DU, RU = (0, FU.e)("recharts-sector", HU),
          LU = qU - TU,
          SU = (0, KU.p)(AU, LU, 0, !0);
        return DU = SU > 0 && Math.abs(fU - tU) < 360 ? function(UU) {
          var jU = UU.cx,
            eU = UU.cy,
            nU = UU.innerRadius,
            FU = UU.outerRadius,
            OU = UU.cornerRadius,
            pU = UU.forceCornerRadius,
            TU = UU.cornerIsExternal,
            wU = UU.startAngle,
            qU = UU.endAngle,
            uU = (0, KU.E)(qU - wU),
            AU = lU({
              cx: jU,
              cy: eU,
              radius: FU,
              angle: wU,
              sign: uU,
              cornerRadius: OU,
              cornerIsExternal: TU
            }),
            WU = AU.circleTangency,
            aU = AU.lineTangency,
            zU = AU.zu,
            fU = lU({
              cx: jU,
              cy: eU,
              radius: FU,
              angle: qU,
              sign: -uU,
              cornerRadius: OU,
              cornerIsExternal: TU
            }),
            tU = fU.circleTangency,
            HU = fU.lineTangency,
            DU = fU.zu,
            RU = TU ? Math.abs(wU - qU) : Math.abs(wU - qU) - zU - DU;
          if (RU < 0) return pU ? "M ".concat(aU.x, ",").concat(aU.y, "\n        a").concat(OU, ",").concat(OU, ",0,0,1,").concat(2 * OU, ",0\n        a").concat(OU, ",").concat(OU, ",0,0,1,").concat(2 * -OU, ",0\n      ") : JU({
            cx: jU,
            cy: eU,
            innerRadius: nU,
            outerRadius: FU,
            startAngle: wU,
            endAngle: qU
          });
          var LU = "M ".concat(aU.x, ",").concat(aU.y, "\n    A").concat(OU, ",").concat(OU, ",0,0,").concat(+(uU < 0), ",").concat(WU.x, ",").concat(WU.y, "\n    A").concat(FU, ",").concat(FU, ",0,").concat(+(RU > 180), ",").concat(+(uU < 0), ",").concat(tU.x, ",").concat(tU.y, "\n    A").concat(OU, ",").concat(OU, ",0,0,").concat(+(uU < 0), ",").concat(HU.x, ",").concat(HU.y, "\n  ");
          if (nU > 0) {
            var SU = lU({
                cx: jU,
                cy: eU,
                radius: nU,
                angle: wU,
                sign: uU,
                isExternal: !0,
                cornerRadius: OU,
                cornerIsExternal: TU
              }),
              cU = SU.circleTangency,
              NU = SU.lineTangency,
              XU = SU.zu,
              oU = lU({
                cx: jU,
                cy: eU,
                radius: nU,
                angle: qU,
                sign: -uU,
                isExternal: !0,
                cornerRadius: OU,
                cornerIsExternal: TU
              }),
              EU = oU.circleTangency,
              BU = oU.lineTangency,
              ZU = oU.zu,
              rU = TU ? Math.abs(wU - qU) : Math.abs(wU - qU) - XU - ZU;
            if (rU < 0 && 0 === OU) return "".concat(LU, "L").concat(jU, ",").concat(eU, "Z");
            LU += "L".concat(BU.x, ",").concat(BU.y, "\n      A").concat(OU, ",").concat(OU, ",0,0,").concat(+(uU < 0), ",").concat(EU.x, ",").concat(EU.y, "\n      A").concat(nU, ",").concat(nU, ",0,").concat(+(rU > 180), ",").concat(+(uU > 0), ",").concat(cU.x, ",").concat(cU.y, "\n      A").concat(OU, ",").concat(OU, ",0,0,").concat(+(uU < 0), ",").concat(NU.x, ",").concat(NU.y, "Z")
          } else LU += "L".concat(jU, ",").concat(eU, "Z");
          return LU
        }({
          cx: eU,
          cy: pU,
          innerRadius: TU,
          outerRadius: qU,
          cornerRadius: Math.min(SU, LU / 2),
          forceCornerRadius: aU,
          cornerIsExternal: zU,
          startAngle: fU,
          endAngle: tU
        }) : JU({
          cx: eU,
          cy: pU,
          innerRadius: TU,
          outerRadius: qU,
          startAngle: fU,
          endAngle: tU
        }), nU.createElement("path", wU({}, (0, OU.b)(jU, !0), {
          className: RU,
          d: DU,
          role: "img"
        }))
      }
  },
  9322: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => QU
    });
    var nU = eU(70),
      FU = eU(9324),
      OU = eU.n(FU);
    Math.abs, Math.atan2;
    const pU = Math.cos,
      KU = (Math.max, Math.min, Math.sin),
      TU = Math.sqrt,
      wU = Math.PI,
      qU = 2 * wU;
    const uU = {
        draw(UU, jU) {
          const eU = TU(jU / wU);
          UU.moveTo(eU, 0), UU.arc(0, 0, eU, 0, qU)
        }
      },
      AU = {
        draw(UU, jU) {
          const eU = TU(jU / 5) / 2;
          UU.moveTo(-3 * eU, -eU), UU.lineTo(-eU, -eU), UU.lineTo(-eU, -3 * eU), UU.lineTo(eU, -3 * eU), UU.lineTo(eU, -eU), UU.lineTo(3 * eU, -eU), UU.lineTo(3 * eU, eU), UU.lineTo(eU, eU), UU.lineTo(eU, 3 * eU), UU.lineTo(-eU, 3 * eU), UU.lineTo(-eU, eU), UU.lineTo(-3 * eU, eU), UU.closePath()
        }
      },
      lU = TU(1 / 3),
      JU = 2 * lU,
      WU = {
        draw(UU, jU) {
          const eU = TU(jU / JU),
            nU = eU * lU;
          UU.moveTo(0, -eU), UU.lineTo(nU, 0), UU.lineTo(0, eU), UU.lineTo(-nU, 0), UU.closePath()
        }
      },
      aU = {
        draw(UU, jU) {
          const eU = TU(jU),
            nU = -eU / 2;
          UU.rect(nU, nU, eU, eU)
        }
      },
      zU = KU(wU / 10) / KU(7 * wU / 10),
      fU = KU(qU / 10) * zU,
      tU = -pU(qU / 10) * zU,
      HU = {
        draw(UU, jU) {
          const eU = TU(.8908130915292852 * jU),
            nU = fU * eU,
            FU = tU * eU;
          UU.moveTo(0, -eU), UU.lineTo(nU, FU);
          for (let OU = 1; OU < 5; ++OU) {
            const jU = qU * OU / 5,
              TU = pU(jU),
              wU = KU(jU);
            UU.lineTo(wU * eU, -TU * eU), UU.lineTo(TU * nU - wU * FU, wU * nU + TU * FU)
          }
          UU.closePath()
        }
      },
      DU = TU(3),
      RU = {
        draw(UU, jU) {
          const eU = -TU(jU / (3 * DU));
          UU.moveTo(0, 2 * eU), UU.lineTo(-DU * eU, -eU), UU.lineTo(DU * eU, -eU), UU.closePath()
        }
      },
      LU = -.5,
      SU = TU(3) / 2,
      cU = 1 / TU(12),
      NU = 3 * (cU / 2 + 1),
      XU = {
        draw(UU, jU) {
          const eU = TU(jU / NU),
            nU = eU / 2,
            FU = eU * cU,
            OU = nU,
            pU = eU * cU + eU,
            KU = -OU,
            wU = pU;
          UU.moveTo(nU, FU), UU.lineTo(OU, pU), UU.lineTo(KU, wU), UU.lineTo(LU * nU - SU * FU, SU * nU + LU * FU), UU.lineTo(LU * OU - SU * pU, SU * OU + LU * pU), UU.lineTo(LU * KU - SU * wU, SU * KU + LU * wU), UU.lineTo(LU * nU + SU * FU, LU * FU - SU * nU), UU.lineTo(LU * OU + SU * pU, LU * pU - SU * OU), UU.lineTo(LU * KU + SU * wU, LU * wU - SU * KU), UU.closePath()
        }
      };
    var oU = eU(9372),
      EU = eU(9375);
    TU(3), TU(3);
    var BU = eU(8283),
      ZU = eU(8654);

    function rU(UU) {
      return rU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, rU(UU)
    }
    var YU = ["type", "size", "sizeType"];

    function IU() {
      return IU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var jU = 1; jU < arguments.length; jU++) {
          var eU = arguments[jU];
          for (var nU in eU) Object.prototype.hasOwnProperty.call(eU, nU) && (UU[nU] = eU[nU])
        }
        return UU
      }, IU.apply(this, arguments)
    }

    function GU(UU, jU) {
      var eU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var nU = Object.getOwnPropertySymbols(UU);
        jU && (nU = nU.filter((function(jU) {
          return Object.getOwnPropertyDescriptor(UU, jU).enumerable
        }))), eU.push.apply(eU, nU)
      }
      return eU
    }

    function hU(UU) {
      for (var jU = 1; jU < arguments.length; jU++) {
        var eU = null != arguments[jU] ? arguments[jU] : {};
        jU % 2 ? GU(Object(eU), !0).forEach((function(jU) {
          VU(UU, jU, eU[jU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(eU)) : GU(Object(eU)).forEach((function(jU) {
          Object.defineProperty(UU, jU, Object.getOwnPropertyDescriptor(eU, jU))
        }))
      }
      return UU
    }

    function VU(UU, jU, eU) {
      return (jU = function(UU) {
        var jU = function(UU, jU) {
          if ("object" != rU(UU) || !UU) return UU;
          var eU = UU[Symbol.toPrimitive];
          if (void 0 !== eU) {
            var nU = eU.call(UU, jU || "default");
            if ("object" != rU(nU)) return nU;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === jU ? String : Number)(UU)
        }(UU, "string");
        return "symbol" == rU(jU) ? jU : jU + ""
      }(jU)) in UU ? Object.defineProperty(UU, jU, {
        value: eU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[jU] = eU, UU
    }

    function yU(UU, jU) {
      if (null == UU) return {};
      var eU, nU, FU = function(UU, jU) {
        if (null == UU) return {};
        var eU = {};
        for (var nU in UU)
          if (Object.prototype.hasOwnProperty.call(UU, nU)) {
            if (jU.indexOf(nU) >= 0) continue;
            eU[nU] = UU[nU]
          } return eU
      }(UU, jU);
      if (Object.getOwnPropertySymbols) {
        var OU = Object.getOwnPropertySymbols(UU);
        for (nU = 0; nU < OU.length; nU++) eU = OU[nU], jU.indexOf(eU) >= 0 || Object.prototype.propertyIsEnumerable.call(UU, eU) && (FU[eU] = UU[eU])
      }
      return FU
    }
    var iU = {
        symbolCircle: uU,
        symbolCross: AU,
        symbolDiamond: WU,
        symbolSquare: aU,
        symbolStar: HU,
        symbolTriangle: RU,
        symbolWye: XU
      },
      gU = Math.PI / 180,
      QU = function(UU) {
        var jU = UU.type,
          eU = void 0 === jU ? "circle" : jU,
          FU = UU.size,
          pU = void 0 === FU ? 64 : FU,
          KU = UU.sizeType,
          TU = void 0 === KU ? "area" : KU,
          wU = hU(hU({}, yU(UU, YU)), {}, {
            type: eU,
            size: pU,
            sizeType: TU
          }),
          qU = wU.className,
          AU = wU.cx,
          lU = wU.cy,
          JU = (0, ZU.b)(wU, !0);
        return AU === +AU && lU === +lU && pU === +pU ? nU.createElement("path", IU({}, JU, {
          className: (0, BU.e)("recharts-symbols", qU),
          transform: "translate(".concat(AU, ", ").concat(lU, ")"),
          d: function() {
            var UU = function(UU) {
                var jU = "symbol".concat(OU()(UU));
                return iU[jU] || uU
              }(eU),
              jU = function(UU, jU) {
                let eU = null,
                  nU = (0, EU.c)(FU);

                function FU() {
                  let FU;
                  if (eU || (eU = FU = nU()), UU.apply(this, arguments).draw(eU, +jU.apply(this, arguments)), FU) return eU = null, FU + "" || null
                }
                return UU = "function" === typeof UU ? UU : (0, oU.b)(UU || uU), jU = "function" === typeof jU ? jU : (0, oU.b)(void 0 === jU ? 64 : +jU), FU.type = function(jU) {
                  return arguments.length ? (UU = "function" === typeof jU ? jU : (0, oU.b)(jU), FU) : UU
                }, FU.size = function(UU) {
                  return arguments.length ? (jU = "function" === typeof UU ? UU : (0, oU.b)(+UU), FU) : jU
                }, FU.context = function(UU) {
                  return arguments.length ? (eU = null == UU ? null : UU, FU) : eU
                }, FU
              }().type(UU).size(function(UU, jU, eU) {
                if ("area" === jU) return UU;
                switch (eU) {
                  case "cross":
                    return 5 * UU * UU / 9;
                  case "diamond":
                    return .5 * UU * UU / Math.sqrt(3);
                  case "square":
                    return UU * UU;
                  case "star":
                    var nU = 18 * gU;
                    return 1.25 * UU * UU * (Math.tan(nU) - Math.tan(2 * nU) * Math.pow(Math.tan(nU), 2));
                  case "triangle":
                    return Math.sqrt(3) * UU * UU / 4;
                  case "wye":
                    return (21 - 10 * Math.sqrt(3)) * UU * UU / 8;
                  default:
                    return Math.PI * UU * UU / 4
                }
              }(pU, TU, eU));
            return jU()
          }()
        })) : null
      };
    QU.registerSymbol = function(UU, jU) {
      iU["symbol".concat(OU()(UU))] = jU
    }
  },
  9574: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => VU,
      e: () => kU,
      g: () => yU,
      j: () => iU,
      m: () => gU
    });
    var nU = eU(70),
      FU = eU(8476),
      OU = eU.n(FU),
      pU = eU(9583),
      KU = eU.n(pU),
      TU = eU(9598),
      wU = eU.n(TU),
      qU = eU(9490),
      uU = eU.n(qU),
      AU = eU(9384),
      lU = eU(8283),
      JU = eU(9390),
      WU = eU(8654);

    function aU(UU) {
      return aU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, aU(UU)
    }

    function zU() {
      return zU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var jU = 1; jU < arguments.length; jU++) {
          var eU = arguments[jU];
          for (var nU in eU) Object.prototype.hasOwnProperty.call(eU, nU) && (UU[nU] = eU[nU])
        }
        return UU
      }, zU.apply(this, arguments)
    }

    function fU(UU, jU) {
      return function(UU) {
        if (Array.isArray(UU)) return UU
      }(UU) || function(UU, jU) {
        var eU = null == UU ? null : "undefined" != typeof Symbol && UU[Symbol.iterator] || UU["@@iterator"];
        if (null != eU) {
          var nU, FU, OU, pU, KU = [],
            TU = !0,
            wU = !1;
          try {
            if (OU = (eU = eU.call(UU)).next, 0 === jU) {
              if (Object(eU) !== eU) return;
              TU = !1
            } else
              for (; !(TU = (nU = OU.call(eU)).done) && (KU.push(nU.value), KU.length !== jU); TU = !0);
          } catch (UU) {
            wU = !0, FU = UU
          } finally {
            try {
              if (!TU && null != eU.return && (pU = eU.return(), Object(pU) !== pU)) return
            } finally {
              if (wU) throw FU
            }
          }
          return KU
        }
      }(UU, jU) || function(UU, jU) {
        if (!UU) return;
        if ("string" === typeof UU) return tU(UU, jU);
        var eU = Object.prototype.toString.call(UU).slice(8, -1);
        "Object" === eU && UU.constructor && (eU = UU.constructor.name);
        if ("Map" === eU || "Set" === eU) return Array.from(UU);
        if ("Arguments" === eU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eU)) return tU(UU, jU)
      }(UU, jU) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function tU(UU, jU) {
      (null == jU || jU > UU.length) && (jU = UU.length);
      for (var eU = 0, nU = new Array(jU); eU < jU; eU++) nU[eU] = UU[eU];
      return nU
    }

    function HU(UU, jU) {
      var eU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var nU = Object.getOwnPropertySymbols(UU);
        jU && (nU = nU.filter((function(jU) {
          return Object.getOwnPropertyDescriptor(UU, jU).enumerable
        }))), eU.push.apply(eU, nU)
      }
      return eU
    }

    function DU(UU) {
      for (var jU = 1; jU < arguments.length; jU++) {
        var eU = null != arguments[jU] ? arguments[jU] : {};
        jU % 2 ? HU(Object(eU), !0).forEach((function(jU) {
          RU(UU, jU, eU[jU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(eU)) : HU(Object(eU)).forEach((function(jU) {
          Object.defineProperty(UU, jU, Object.getOwnPropertyDescriptor(eU, jU))
        }))
      }
      return UU
    }

    function RU(UU, jU, eU) {
      return (jU = function(UU) {
        var jU = function(UU, jU) {
          if ("object" != aU(UU) || !UU) return UU;
          var eU = UU[Symbol.toPrimitive];
          if (void 0 !== eU) {
            var nU = eU.call(UU, jU || "default");
            if ("object" != aU(nU)) return nU;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === jU ? String : Number)(UU)
        }(UU, "string");
        return "symbol" == aU(jU) ? jU : jU + ""
      }(jU)) in UU ? Object.defineProperty(UU, jU, {
        value: eU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[jU] = eU, UU
    }
    var LU = function(UU, jU, eU, nU, FU) {
        var OU, pU = eU - nU;
        return OU = "M ".concat(UU, ",").concat(jU), OU += "L ".concat(UU + eU, ",").concat(jU), OU += "L ".concat(UU + eU - pU / 2, ",").concat(jU + FU), OU += "L ".concat(UU + eU - pU / 2 - nU, ",").concat(jU + FU), OU += "L ".concat(UU, ",").concat(jU, " Z")
      },
      SU = {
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
      cU = function(UU) {
        var jU = DU(DU({}, SU), UU),
          eU = (0, nU.useRef)(),
          FU = fU((0, nU.useState)(-1), 2),
          OU = FU[0],
          pU = FU[1];
        (0, nU.useEffect)((function() {
          if (eU.current && eU.current.getTotalLength) try {
            var UU = eU.current.getTotalLength();
            UU && pU(UU)
          } catch (jU) {}
        }), []);
        var KU = jU.x,
          TU = jU.y,
          wU = jU.upperWidth,
          qU = jU.lowerWidth,
          uU = jU.height,
          AU = jU.className,
          aU = jU.animationEasing,
          tU = jU.animationDuration,
          HU = jU.animationBegin,
          RU = jU.isUpdateAnimationActive;
        if (KU !== +KU || TU !== +TU || wU !== +wU || qU !== +qU || uU !== +uU || 0 === wU && 0 === qU || 0 === uU) return null;
        var cU = (0, lU.e)("recharts-trapezoid", AU);
        return RU ? nU.createElement(JU.d, {
          canBegin: OU > 0,
          from: {
            upperWidth: 0,
            lowerWidth: 0,
            height: uU,
            x: KU,
            y: TU
          },
          to: {
            upperWidth: wU,
            lowerWidth: qU,
            height: uU,
            x: KU,
            y: TU
          },
          duration: tU,
          animationEasing: aU,
          isActive: RU
        }, (function(UU) {
          var FU = UU.upperWidth,
            pU = UU.lowerWidth,
            KU = UU.height,
            TU = UU.x,
            wU = UU.y;
          return nU.createElement(JU.d, {
            canBegin: OU > 0,
            from: "0px ".concat(-1 === OU ? 1 : OU, "px"),
            to: "".concat(OU, "px 0px"),
            attributeName: "strokeDasharray",
            Bu: HU,
            duration: tU,
            easing: aU
          }, nU.createElement("path", zU({}, (0, WU.b)(jU, !0), {
            className: cU,
            d: LU(TU, wU, FU, pU, KU),
            ref: eU
          })))
        })) : nU.createElement("g", null, nU.createElement("path", zU({}, (0, WU.b)(jU, !0), {
          className: cU,
          d: LU(KU, TU, wU, qU, uU)
        })))
      },
      NU = eU(9600),
      XU = eU(9242),
      oU = eU(9322),
      EU = ["option", "shapeType", "propTransformer", "activeClassName", "isActive"];

    function BU(UU) {
      return BU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, BU(UU)
    }

    function ZU(UU, jU) {
      if (null == UU) return {};
      var eU, nU, FU = function(UU, jU) {
        if (null == UU) return {};
        var eU = {};
        for (var nU in UU)
          if (Object.prototype.hasOwnProperty.call(UU, nU)) {
            if (jU.indexOf(nU) >= 0) continue;
            eU[nU] = UU[nU]
          } return eU
      }(UU, jU);
      if (Object.getOwnPropertySymbols) {
        var OU = Object.getOwnPropertySymbols(UU);
        for (nU = 0; nU < OU.length; nU++) eU = OU[nU], jU.indexOf(eU) >= 0 || Object.prototype.propertyIsEnumerable.call(UU, eU) && (FU[eU] = UU[eU])
      }
      return FU
    }

    function rU(UU, jU) {
      var eU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var nU = Object.getOwnPropertySymbols(UU);
        jU && (nU = nU.filter((function(jU) {
          return Object.getOwnPropertyDescriptor(UU, jU).enumerable
        }))), eU.push.apply(eU, nU)
      }
      return eU
    }

    function YU(UU) {
      for (var jU = 1; jU < arguments.length; jU++) {
        var eU = null != arguments[jU] ? arguments[jU] : {};
        jU % 2 ? rU(Object(eU), !0).forEach((function(jU) {
          IU(UU, jU, eU[jU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(eU)) : rU(Object(eU)).forEach((function(jU) {
          Object.defineProperty(UU, jU, Object.getOwnPropertyDescriptor(eU, jU))
        }))
      }
      return UU
    }

    function IU(UU, jU, eU) {
      return (jU = function(UU) {
        var jU = function(UU, jU) {
          if ("object" != BU(UU) || !UU) return UU;
          var eU = UU[Symbol.toPrimitive];
          if (void 0 !== eU) {
            var nU = eU.call(UU, jU || "default");
            if ("object" != BU(nU)) return nU;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === jU ? String : Number)(UU)
        }(UU, "string");
        return "symbol" == BU(jU) ? jU : jU + ""
      }(jU)) in UU ? Object.defineProperty(UU, jU, {
        value: eU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[jU] = eU, UU
    }

    function GU(UU, jU) {
      return YU(YU({}, jU), UU)
    }

    function hU(UU) {
      var jU = UU.shapeType,
        eU = UU.elementProps;
      switch (jU) {
        case "rectangle":
          return nU.createElement(AU.b, eU);
        case "trapezoid":
          return nU.createElement(cU, eU);
        case "sector":
          return nU.createElement(NU.d, eU);
        case "symbols":
          if (function(UU) {
              return "symbols" === UU
            }(jU)) return nU.createElement(oU.b, eU);
          break;
        default:
          return null
      }
    }

    function VU(UU) {
      var jU, eU = UU.option,
        FU = UU.shapeType,
        pU = UU.propTransformer,
        TU = void 0 === pU ? GU : pU,
        qU = UU.activeClassName,
        uU = void 0 === qU ? "recharts-active-shape" : qU,
        AU = UU.isActive,
        lU = ZU(UU, EU);
      if ((0, nU.isValidElement)(eU)) jU = (0, nU.cloneElement)(eU, YU(YU({}, lU), function(UU) {
        return (0, nU.isValidElement)(UU) ? UU.props : UU
      }(eU)));
      else if (OU()(eU)) jU = eU(lU);
      else if (KU()(eU) && !wU()(eU)) {
        var JU = TU(eU, lU);
        jU = nU.createElement(hU, {
          shapeType: FU,
          elementProps: JU
        })
      } else {
        var WU = lU;
        jU = nU.createElement(hU, {
          shapeType: FU,
          elementProps: WU
        })
      }
      return AU ? nU.createElement(XU.c, {
        className: uU
      }, jU) : jU
    }

    function yU(UU, jU) {
      return null != jU && "trapezoids" in UU.props
    }

    function iU(UU, jU) {
      return null != jU && "sectors" in UU.props
    }

    function gU(UU, jU) {
      return null != jU && "points" in UU.props
    }

    function QU(UU, jU) {
      var eU, nU, FU = UU.x === (null === jU || void 0 === jU || null === (eU = jU.labelViewBox) || void 0 === eU ? void 0 : eU.x) || UU.x === jU.x,
        OU = UU.y === (null === jU || void 0 === jU || null === (nU = jU.labelViewBox) || void 0 === nU ? void 0 : nU.y) || UU.y === jU.y;
      return FU && OU
    }

    function CU(UU, jU) {
      var eU = UU.endAngle === jU.endAngle,
        nU = UU.startAngle === jU.startAngle;
      return eU && nU
    }

    function mU(UU, jU) {
      var eU = UU.x === jU.x,
        nU = UU.y === jU.y,
        FU = UU.z === jU.z;
      return eU && nU && FU
    }

    function kU(UU) {
      var jU = UU.activeTooltipItem,
        eU = UU.graphicalItem,
        nU = UU.itemData,
        FU = function(UU, jU) {
          var eU;
          return yU(UU, jU) ? eU = "trapezoids" : iU(UU, jU) ? eU = "sectors" : gU(UU, jU) && (eU = "points"), eU
        }(eU, jU),
        OU = function(UU, jU) {
          var eU, nU;
          return yU(UU, jU) ? null === (eU = jU.tooltipPayload) || void 0 === eU || null === (eU = eU[0]) || void 0 === eU || null === (eU = eU.payload) || void 0 === eU ? void 0 : eU.payload : iU(UU, jU) ? null === (nU = jU.tooltipPayload) || void 0 === nU || null === (nU = nU[0]) || void 0 === nU || null === (nU = nU.payload) || void 0 === nU ? void 0 : nU.payload : gU(UU, jU) ? jU.payload : {}
        }(eU, jU),
        pU = nU.filter((function(UU, nU) {
          var pU = uU()(OU, UU),
            KU = eU.props[FU].filter((function(UU) {
              var nU = function(UU, jU) {
                var eU;
                return yU(UU, jU) ? eU = QU : iU(UU, jU) ? eU = CU : gU(UU, jU) && (eU = mU), eU
              }(eU, jU);
              return nU(UU, jU)
            })),
            TU = eU.props[FU].indexOf(KU[KU.length - 1]);
          return pU && nU === TU
        }));
      return nU.indexOf(pU[pU.length - 1])
    }
  },
  9522: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => DU,
      g: () => zU,
      j: () => RU,
      k: () => tU,
      n: () => fU
    });
    var nU = eU(9525),
      FU = eU.n(nU),
      OU = eU(9535),
      pU = eU.n(OU),
      KU = eU(9417),
      TU = eU(8654),
      wU = eU(8368),
      qU = eU(9554);

    function uU(UU) {
      return uU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, uU(UU)
    }

    function AU(UU, jU) {
      for (var eU = 0; eU < jU.length; eU++) {
        var nU = jU[eU];
        nU.enumerable = nU.enumerable || !1, nU.configurable = !0, "value" in nU && (nU.writable = !0), Object.defineProperty(UU, aU(nU.key), nU)
      }
    }

    function lU(UU, jU) {
      var eU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var nU = Object.getOwnPropertySymbols(UU);
        jU && (nU = nU.filter((function(jU) {
          return Object.getOwnPropertyDescriptor(UU, jU).enumerable
        }))), eU.push.apply(eU, nU)
      }
      return eU
    }

    function JU(UU) {
      for (var jU = 1; jU < arguments.length; jU++) {
        var eU = null != arguments[jU] ? arguments[jU] : {};
        jU % 2 ? lU(Object(eU), !0).forEach((function(jU) {
          WU(UU, jU, eU[jU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(eU)) : lU(Object(eU)).forEach((function(jU) {
          Object.defineProperty(UU, jU, Object.getOwnPropertyDescriptor(eU, jU))
        }))
      }
      return UU
    }

    function WU(UU, jU, eU) {
      return (jU = aU(jU)) in UU ? Object.defineProperty(UU, jU, {
        value: eU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[jU] = eU, UU
    }

    function aU(UU) {
      var jU = function(UU, jU) {
        if ("object" != uU(UU) || !UU) return UU;
        var eU = UU[Symbol.toPrimitive];
        if (void 0 !== eU) {
          var nU = eU.call(UU, jU || "default");
          if ("object" != uU(nU)) return nU;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === jU ? String : Number)(UU)
      }(UU, "string");
      return "symbol" == uU(jU) ? jU : jU + ""
    }
    var zU = function(UU, jU, eU, nU, FU) {
        var OU = UU.width,
          pU = UU.height,
          uU = UU.layout,
          AU = UU.children,
          lU = Object.keys(jU),
          aU = {
            left: eU.left,
            leftMirror: eU.left,
            right: OU - eU.right,
            rightMirror: OU - eU.right,
            top: eU.top,
            topMirror: eU.top,
            bottom: pU - eU.bottom,
            bottomMirror: pU - eU.bottom
          },
          zU = !!(0, TU.i)(AU, qU.b);
        return lU.reduce((function(OU, pU) {
          var TU, qU, AU, lU, fU, tU = jU[pU],
            HU = tU.orientation,
            DU = tU.domain,
            RU = tU.padding,
            LU = void 0 === RU ? {} : RU,
            SU = tU.mirror,
            cU = tU.reversed,
            NU = "".concat(HU).concat(SU ? "Mirror" : "");
          if ("number" === tU.type && ("gap" === tU.padding || "no-gap" === tU.padding)) {
            var XU = DU[1] - DU[0],
              oU = 1 / 0,
              EU = tU.categoricalDomain.sort(wU.e);
            if (EU.forEach((function(UU, jU) {
                jU > 0 && (oU = Math.min((UU || 0) - (EU[jU - 1] || 0), oU))
              })), Number.isFinite(oU)) {
              var BU = oU / XU,
                ZU = "vertical" === tU.layout ? eU.height : eU.width;
              if ("gap" === tU.padding && (TU = BU * ZU / 2), "no-gap" === tU.padding) {
                var rU = (0, wU.p)(UU.barCategoryGap, BU * ZU),
                  YU = BU * ZU / 2;
                TU = YU - rU - (YU - rU) / ZU * rU
              }
            }
          }
          qU = "xAxis" === nU ? [eU.left + (LU.left || 0) + (TU || 0), eU.left + eU.width - (LU.right || 0) - (TU || 0)] : "yAxis" === nU ? "horizontal" === uU ? [eU.top + eU.height - (LU.bottom || 0), eU.top + (LU.top || 0)] : [eU.top + (LU.top || 0) + (TU || 0), eU.top + eU.height - (LU.bottom || 0) - (TU || 0)] : tU.range, cU && (qU = [qU[1], qU[0]]);
          var IU = (0, KU.jb)(tU, FU, zU),
            GU = IU.scale,
            hU = IU.realScaleType;
          GU.domain(DU).range(qU), (0, KU.e)(GU);
          var VU = (0, KU._)(GU, JU(JU({}, tU), {}, {
            realScaleType: hU
          }));
          "xAxis" === nU ? (fU = "top" === HU && !SU || "bottom" === HU && SU, AU = eU.left, lU = aU[NU] - fU * tU.height) : "yAxis" === nU && (fU = "left" === HU && !SU || "right" === HU && SU, AU = aU[NU] - fU * tU.width, lU = eU.top);
          var yU = JU(JU(JU({}, tU), VU), {}, {
            realScaleType: hU,
            x: AU,
            y: lU,
            scale: GU,
            width: "xAxis" === nU ? eU.width : tU.width,
            height: "yAxis" === nU ? eU.height : tU.height
          });
          return yU.bandSize = (0, KU.m)(yU, VU), tU.hide || "xAxis" !== nU ? tU.hide || (aU[NU] += (fU ? -1 : 1) * yU.width) : aU[NU] += (fU ? -1 : 1) * yU.height, JU(JU({}, OU), {}, WU({}, pU, yU))
        }), {})
      },
      fU = function(UU, jU) {
        var eU = UU.x,
          nU = UU.y,
          FU = jU.x,
          OU = jU.y;
        return {
          x: Math.min(eU, FU),
          y: Math.min(nU, OU),
          width: Math.abs(FU - eU),
          height: Math.abs(OU - nU)
        }
      },
      tU = function(UU) {
        var jU = UU.x1,
          eU = UU.y1,
          nU = UU.x2,
          FU = UU.y2;
        return fU({
          x: jU,
          y: eU
        }, {
          x: nU,
          y: FU
        })
      },
      HU = function() {
        function UU(jU) {
          ! function(UU, jU) {
            if (!(UU instanceof jU)) throw new TypeError("Cannot call a class as a function")
          }(this, UU), this.scale = jU
        }
        return jU = UU, eU = [{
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
          value: function(UU) {
            var jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              eU = jU.bandAware,
              nU = jU.position;
            if (void 0 !== UU) {
              if (nU) switch (nU) {
                case "start":
                default:
                  return this.scale(UU);
                case "middle":
                  var FU = this.bandwidth ? this.bandwidth() / 2 : 0;
                  return this.scale(UU) + FU;
                case "end":
                  var OU = this.bandwidth ? this.bandwidth() : 0;
                  return this.scale(UU) + OU
              }
              if (eU) {
                var pU = this.bandwidth ? this.bandwidth() / 2 : 0;
                return this.scale(UU) + pU
              }
              return this.scale(UU)
            }
          }
        }, {
          key: "isInRange",
          value: function(UU) {
            var jU = this.range(),
              eU = jU[0],
              nU = jU[jU.length - 1];
            return eU <= nU ? UU >= eU && UU <= nU : UU >= nU && UU <= eU
          }
        }], nU = [{
          key: "create",
          value: function(jU) {
            return new UU(jU)
          }
        }], eU && AU(jU.prototype, eU), nU && AU(jU, nU), Object.defineProperty(jU, "prototype", {
          writable: !1
        }), jU;
        var jU, eU, nU
      }();
    WU(HU, "EPS", 1e-4);
    var DU = function(UU) {
      var jU = Object.keys(UU).reduce((function(jU, eU) {
        return JU(JU({}, jU), {}, WU({}, eU, HU.create(UU[eU])))
      }), {});
      return JU(JU({}, jU), {}, {
        apply: function(UU) {
          var eU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            nU = eU.bandAware,
            OU = eU.position;
          return FU()(UU, (function(UU, eU) {
            return jU[eU].apply(UU, {
              bandAware: nU,
              position: OU
            })
          }))
        },
        isInRange: function(UU) {
          return pU()(UU, (function(UU, eU) {
            return jU[eU].isInRange(UU)
          }))
        }
      })
    };
    var RU = function(UU) {
      var jU = UU.width,
        eU = UU.height,
        nU = function(UU) {
          return (UU % 180 + 180) % 180
        }(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0),
        FU = nU * Math.PI / 180,
        OU = Math.atan(eU / jU),
        pU = FU > OU && FU < Math.PI - OU ? eU / Math.sin(FU) : jU / Math.cos(FU);
      return Math.abs(pU)
    }
  },
  9417: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => Gp,
      d: () => Zp,
      e: () => bp,
      f: () => mp,
      i: () => Mp,
      m: () => wK,
      p: () => Ip,
      s: () => Yp,
      u: () => nK,
      w: () => eK,
      y: () => jK,
      A: () => gp,
      D: () => Bp,
      H: () => yp,
      L: () => OK,
      O: () => rp,
      Q: () => dp,
      T: () => FK,
      X: () => Qp,
      _: () => UK,
      ab: () => uK,
      bb: () => Ep,
      eb: () => ip,
      fb: () => qK,
      gb: () => Vp,
      jb: () => kp,
      lb: () => TK,
      pb: () => xp
    });
    var nU = {};
    eU.r(nU), eU.d(nU, {
      scaleBand: () => FU.d,
      scaleDiverging: () => uO,
      scaleDivergingLog: () => AO,
      scaleDivergingPow: () => JO,
      scaleDivergingSqrt: () => WO,
      scaleDivergingSymlog: () => lO,
      scaleIdentity: () => Mj,
      scaleImplicit: () => we.d,
      scaleLinear: () => bj,
      scaleLog: () => Fe,
      scaleOrdinal: () => we.c,
      scalePoint: () => FU.g,
      scalePow: () => Je,
      scaleQuantile: () => Ne,
      scaleQuantize: () => Xe,
      scaleRadial: () => ze,
      scaleSequential: () => FO,
      scaleSequentialLog: () => OO,
      scaleSequentialPow: () => KO,
      scaleSequentialQuantile: () => wO,
      scaleSequentialSqrt: () => TO,
      scaleSequentialSymlog: () => pO,
      scaleSqrt: () => We,
      scaleSymlog: () => Te,
      scaleThreshold: () => oe,
      scaleTime: () => UO,
      scaleUtc: () => jO,
      tickFormat: () => kj
    });
    var FU = eU(9425);
    const OU = Math.sqrt(50),
      pU = Math.sqrt(10),
      KU = Math.sqrt(2);

    function TU(UU, jU, eU) {
      const nU = (jU - UU) / Math.max(0, eU),
        FU = Math.floor(Math.log10(nU)),
        wU = nU / Math.pow(10, FU),
        qU = wU >= OU ? 10 : wU >= pU ? 5 : wU >= KU ? 2 : 1;
      let uU, AU, lU;
      return FU < 0 ? (lU = Math.pow(10, -FU) / qU, uU = Math.round(UU * lU), AU = Math.round(jU * lU), uU / lU < UU && ++uU, AU / lU > jU && --AU, lU = -lU) : (lU = Math.pow(10, FU) * qU, uU = Math.round(UU / lU), AU = Math.round(jU / lU), uU * lU < UU && ++uU, AU * lU > jU && --AU), AU < uU && .5 <= eU && eU < 2 ? TU(UU, jU, 2 * eU) : [uU, AU, lU]
    }

    function wU(UU, jU, eU) {
      if (!((eU = +eU) > 0)) return [];
      if ((UU = +UU) === (jU = +jU)) return [UU];
      const nU = jU < UU,
        [FU, OU, pU] = nU ? TU(jU, UU, eU) : TU(UU, jU, eU);
      if (!(OU >= FU)) return [];
      const KU = OU - FU + 1,
        wU = new Array(KU);
      if (nU)
        if (pU < 0)
          for (let TU = 0; TU < KU; ++TU) wU[TU] = (OU - TU) / -pU;
        else
          for (let TU = 0; TU < KU; ++TU) wU[TU] = (OU - TU) * pU;
      else if (pU < 0)
        for (let TU = 0; TU < KU; ++TU) wU[TU] = (FU + TU) / -pU;
      else
        for (let TU = 0; TU < KU; ++TU) wU[TU] = (FU + TU) * pU;
      return wU
    }

    function qU(UU, jU, eU) {
      return TU(UU = +UU, jU = +jU, eU = +eU)[2]
    }

    function uU(UU, jU, eU) {
      eU = +eU;
      const nU = (jU = +jU) < (UU = +UU),
        FU = nU ? qU(jU, UU, eU) : qU(UU, jU, eU);
      return (nU ? -1 : 1) * (FU < 0 ? 1 / -FU : FU)
    }

    function AU(UU, jU) {
      return null == UU || null == jU ? NaN : UU < jU ? -1 : UU > jU ? 1 : UU >= jU ? 0 : NaN
    }

    function lU(UU, jU) {
      return null == UU || null == jU ? NaN : jU < UU ? -1 : jU > UU ? 1 : jU >= UU ? 0 : NaN
    }

    function JU(UU) {
      let jU, eU, nU;

      function FU(UU, nU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          OU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : UU.length;
        if (FU < OU) {
          if (0 !== jU(nU, nU)) return OU;
          do {
            const jU = FU + OU >>> 1;
            eU(UU[jU], nU) < 0 ? FU = jU + 1 : OU = jU
          } while (FU < OU)
        }
        return FU
      }
      return 2 !== UU.length ? (jU = AU, eU = (jU, eU) => AU(UU(jU), eU), nU = (jU, eU) => UU(jU) - eU) : (jU = UU === AU || UU === lU ? UU : WU, eU = UU, nU = UU), {
        left: FU,
        center: function(UU, jU) {
          let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
          const OU = FU(UU, jU, eU, (arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : UU.length) - 1);
          return OU > eU && nU(UU[OU - 1], jU) > -nU(UU[OU], jU) ? OU - 1 : OU
        },
        right: function(UU, nU) {
          let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            OU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : UU.length;
          if (FU < OU) {
            if (0 !== jU(nU, nU)) return OU;
            do {
              const jU = FU + OU >>> 1;
              eU(UU[jU], nU) <= 0 ? FU = jU + 1 : OU = jU
            } while (FU < OU)
          }
          return FU
        }
      }
    }

    function WU() {
      return 0
    }

    function aU(UU) {
      return null === UU ? NaN : +UU
    }
    const zU = JU(AU),
      fU = zU.right,
      tU = (zU.left, JU(aU).center, fU);

    function HU(UU, jU, eU) {
      UU.prototype = jU.prototype = eU, eU.constructor = UU
    }

    function DU(UU, jU) {
      var eU = Object.create(UU.prototype);
      for (var nU in jU) eU[nU] = jU[nU];
      return eU
    }

    function RU() {}
    var LU = .7,
      SU = 1 / LU,
      cU = "\\s*([+-]?\\d+)\\s*",
      NU = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",
      XU = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",
      oU = /^#([0-9a-f]{3,8})$/,
      EU = new RegExp(`^rgb\\(${cU},${cU},${cU}\\)$`),
      BU = new RegExp(`^rgb\\(${XU},${XU},${XU}\\)$`),
      ZU = new RegExp(`^rgba\\(${cU},${cU},${cU},${NU}\\)$`),
      rU = new RegExp(`^rgba\\(${XU},${XU},${XU},${NU}\\)$`),
      YU = new RegExp(`^hsl\\(${NU},${XU},${XU}\\)$`),
      IU = new RegExp(`^hsla\\(${NU},${XU},${XU},${NU}\\)$`),
      GU = {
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

    function hU() {
      return this.rgb().formatHex()
    }

    function VU() {
      return this.rgb().formatRgb()
    }

    function yU(UU) {
      var jU, eU;
      return UU = (UU + "").trim().toLowerCase(), (jU = oU.exec(UU)) ? (eU = jU[1].length, jU = parseInt(jU[1], 16), 6 === eU ? iU(jU) : 3 === eU ? new CU(jU >> 8 & 15 | jU >> 4 & 240, jU >> 4 & 15 | 240 & jU, (15 & jU) << 4 | 15 & jU, 1) : 8 === eU ? gU(jU >> 24 & 255, jU >> 16 & 255, jU >> 8 & 255, (255 & jU) / 255) : 4 === eU ? gU(jU >> 12 & 15 | jU >> 8 & 240, jU >> 8 & 15 | jU >> 4 & 240, jU >> 4 & 15 | 240 & jU, ((15 & jU) << 4 | 15 & jU) / 255) : null) : (jU = EU.exec(UU)) ? new CU(jU[1], jU[2], jU[3], 1) : (jU = BU.exec(UU)) ? new CU(255 * jU[1] / 100, 255 * jU[2] / 100, 255 * jU[3] / 100, 1) : (jU = ZU.exec(UU)) ? gU(jU[1], jU[2], jU[3], jU[4]) : (jU = rU.exec(UU)) ? gU(255 * jU[1] / 100, 255 * jU[2] / 100, 255 * jU[3] / 100, jU[4]) : (jU = YU.exec(UU)) ? xU(jU[1], jU[2] / 100, jU[3] / 100, 1) : (jU = IU.exec(UU)) ? xU(jU[1], jU[2] / 100, jU[3] / 100, jU[4]) : GU.hasOwnProperty(UU) ? iU(GU[UU]) : "transparent" === UU ? new CU(NaN, NaN, NaN, 0) : null
    }

    function iU(UU) {
      return new CU(UU >> 16 & 255, UU >> 8 & 255, 255 & UU, 1)
    }

    function gU(UU, jU, eU, nU) {
      return nU <= 0 && (UU = jU = eU = NaN), new CU(UU, jU, eU, nU)
    }

    function QU(UU, jU, eU, nU) {
      return 1 === arguments.length ? ((FU = UU) instanceof RU || (FU = yU(FU)), FU ? new CU((FU = FU.rgb()).r, FU.g, FU.b, FU.opacity) : new CU) : new CU(UU, jU, eU, null == nU ? 1 : nU);
      var FU
    }

    function CU(UU, jU, eU, nU) {
      this.r = +UU, this.g = +jU, this.b = +eU, this.opacity = +nU
    }

    function mU() {
      return `#${MU(this.r)}${MU(this.g)}${MU(this.b)}`
    }

    function kU() {
      const UU = sU(this.opacity);
      return `${1===UU?"rgb(":"rgba("}${bU(this.r)}, ${bU(this.g)}, ${bU(this.b)}${1===UU?")":`, ${UU})`}`
    }

    function sU(UU) {
      return isNaN(UU) ? 1 : Math.max(0, Math.min(1, UU))
    }

    function bU(UU) {
      return Math.max(0, Math.min(255, Math.round(UU) || 0))
    }

    function MU(UU) {
      return ((UU = bU(UU)) < 16 ? "0" : "") + UU.toString(16)
    }

    function xU(UU, jU, eU, nU) {
      return nU <= 0 ? UU = jU = eU = NaN : eU <= 0 || eU >= 1 ? UU = jU = NaN : jU <= 0 && (UU = NaN), new PU(UU, jU, eU, nU)
    }

    function vU(UU) {
      if (UU instanceof PU) return new PU(UU.h, UU.s, UU.l, UU.opacity);
      if (UU instanceof RU || (UU = yU(UU)), !UU) return new PU;
      if (UU instanceof PU) return UU;
      var jU = (UU = UU.rgb()).r / 255,
        eU = UU.g / 255,
        nU = UU.b / 255,
        FU = Math.min(jU, eU, nU),
        OU = Math.max(jU, eU, nU),
        pU = NaN,
        KU = OU - FU,
        TU = (OU + FU) / 2;
      return KU ? (pU = jU === OU ? (eU - nU) / KU + 6 * (eU < nU) : eU === OU ? (nU - jU) / KU + 2 : (jU - eU) / KU + 4, KU /= TU < .5 ? OU + FU : 2 - OU - FU, pU *= 60) : KU = TU > 0 && TU < 1 ? 0 : pU, new PU(pU, KU, TU, UU.opacity)
    }

    function PU(UU, jU, eU, nU) {
      this.h = +UU, this.s = +jU, this.l = +eU, this.opacity = +nU
    }

    function dU(UU) {
      return (UU = (UU || 0) % 360) < 0 ? UU + 360 : UU
    }

    function Uj(UU) {
      return Math.max(0, Math.min(1, UU || 0))
    }

    function jj(UU, jU, eU) {
      return 255 * (UU < 60 ? jU + (eU - jU) * UU / 60 : UU < 180 ? eU : UU < 240 ? jU + (eU - jU) * (240 - UU) / 60 : jU)
    }

    function ej(UU, jU, eU, nU, FU) {
      var OU = UU * UU,
        pU = OU * UU;
      return ((1 - 3 * UU + 3 * OU - pU) * jU + (4 - 6 * OU + 3 * pU) * eU + (1 + 3 * UU + 3 * OU - 3 * pU) * nU + pU * FU) / 6
    }
    HU(RU, yU, {
      copy(UU) {
        return Object.assign(new this.constructor, this, UU)
      },
      displayable() {
        return this.rgb().displayable()
      },
      hex: hU,
      formatHex: hU,
      formatHex8: function() {
        return this.rgb().formatHex8()
      },
      formatHsl: function() {
        return vU(this).formatHsl()
      },
      formatRgb: VU,
      toString: VU
    }), HU(CU, QU, DU(RU, {
      brighter(UU) {
        return UU = null == UU ? SU : Math.pow(SU, UU), new CU(this.r * UU, this.g * UU, this.b * UU, this.opacity)
      },
      darker(UU) {
        return UU = null == UU ? LU : Math.pow(LU, UU), new CU(this.r * UU, this.g * UU, this.b * UU, this.opacity)
      },
      rgb() {
        return this
      },
      clamp() {
        return new CU(bU(this.r), bU(this.g), bU(this.b), sU(this.opacity))
      },
      displayable() {
        return -.5 <= this.r && this.r < 255.5 && -.5 <= this.g && this.g < 255.5 && -.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1
      },
      hex: mU,
      formatHex: mU,
      formatHex8: function() {
        return `#${MU(this.r)}${MU(this.g)}${MU(this.b)}${MU(255*(isNaN(this.opacity)?1:this.opacity))}`
      },
      formatRgb: kU,
      toString: kU
    })), HU(PU, (function(UU, jU, eU, nU) {
      return 1 === arguments.length ? vU(UU) : new PU(UU, jU, eU, null == nU ? 1 : nU)
    }), DU(RU, {
      brighter(UU) {
        return UU = null == UU ? SU : Math.pow(SU, UU), new PU(this.h, this.s, this.l * UU, this.opacity)
      },
      darker(UU) {
        return UU = null == UU ? LU : Math.pow(LU, UU), new PU(this.h, this.s, this.l * UU, this.opacity)
      },
      rgb() {
        var UU = this.h % 360 + 360 * (this.h < 0),
          jU = isNaN(UU) || isNaN(this.s) ? 0 : this.s,
          eU = this.l,
          nU = eU + (eU < .5 ? eU : 1 - eU) * jU,
          FU = 2 * eU - nU;
        return new CU(jj(UU >= 240 ? UU - 240 : UU + 120, FU, nU), jj(UU, FU, nU), jj(UU < 120 ? UU + 240 : UU - 120, FU, nU), this.opacity)
      },
      clamp() {
        return new PU(dU(this.h), Uj(this.s), Uj(this.l), sU(this.opacity))
      },
      displayable() {
        return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1
      },
      formatHsl() {
        const UU = sU(this.opacity);
        return `${1===UU?"hsl(":"hsla("}${dU(this.h)}, ${100*Uj(this.s)}%, ${100*Uj(this.l)}%${1===UU?")":`, ${UU})`}`
      }
    }));
    const nj = UU => () => UU;

    function Fj(UU, jU) {
      return function(eU) {
        return UU + eU * jU
      }
    }

    function Oj(UU) {
      return 1 === (UU = +UU) ? pj : function(jU, eU) {
        return eU - jU ? function(UU, jU, eU) {
          return UU = Math.pow(UU, eU), jU = Math.pow(jU, eU) - UU, eU = 1 / eU,
            function(nU) {
              return Math.pow(UU + nU * jU, eU)
            }
        }(jU, eU, UU) : nj(isNaN(jU) ? eU : jU)
      }
    }

    function pj(UU, jU) {
      var eU = jU - UU;
      return eU ? Fj(UU, eU) : nj(isNaN(UU) ? jU : UU)
    }
    const Kj = function UU(jU) {
      var eU = Oj(jU);

      function nU(UU, jU) {
        var nU = eU((UU = QU(UU)).r, (jU = QU(jU)).r),
          FU = eU(UU.g, jU.g),
          OU = eU(UU.b, jU.b),
          pU = pj(UU.opacity, jU.opacity);
        return function(jU) {
          return UU.r = nU(jU), UU.g = FU(jU), UU.b = OU(jU), UU.opacity = pU(jU), UU + ""
        }
      }
      return nU.gamma = UU, nU
    }(1);

    function Tj(UU) {
      return function(jU) {
        var eU, nU, FU = jU.length,
          OU = new Array(FU),
          pU = new Array(FU),
          KU = new Array(FU);
        for (eU = 0; eU < FU; ++eU) nU = QU(jU[eU]), OU[eU] = nU.r || 0, pU[eU] = nU.g || 0, KU[eU] = nU.b || 0;
        return OU = UU(OU), pU = UU(pU), KU = UU(KU), nU.opacity = 1,
          function(UU) {
            return nU.r = OU(UU), nU.g = pU(UU), nU.b = KU(UU), nU + ""
          }
      }
    }
    Tj((function(UU) {
      var jU = UU.length - 1;
      return function(eU) {
        var nU = eU <= 0 ? eU = 0 : eU >= 1 ? (eU = 1, jU - 1) : Math.floor(eU * jU),
          FU = UU[nU],
          OU = UU[nU + 1],
          pU = nU > 0 ? UU[nU - 1] : 2 * FU - OU,
          KU = nU < jU - 1 ? UU[nU + 2] : 2 * OU - FU;
        return ej((eU - nU / jU) * jU, pU, FU, OU, KU)
      }
    })), Tj((function(UU) {
      var jU = UU.length;
      return function(eU) {
        var nU = Math.floor(((eU %= 1) < 0 ? ++eU : eU) * jU),
          FU = UU[(nU + jU - 1) % jU],
          OU = UU[nU % jU],
          pU = UU[(nU + 1) % jU],
          KU = UU[(nU + 2) % jU];
        return ej((eU - nU / jU) * jU, FU, OU, pU, KU)
      }
    }));

    function wj(UU, jU) {
      var eU, nU = jU ? jU.length : 0,
        FU = UU ? Math.min(nU, UU.length) : 0,
        OU = new Array(FU),
        pU = new Array(nU);
      for (eU = 0; eU < FU; ++eU) OU[eU] = zj(UU[eU], jU[eU]);
      for (; eU < nU; ++eU) pU[eU] = jU[eU];
      return function(UU) {
        for (eU = 0; eU < FU; ++eU) pU[eU] = OU[eU](UU);
        return pU
      }
    }

    function qj(UU, jU) {
      var eU = new Date;
      return UU = +UU, jU = +jU,
        function(nU) {
          return eU.setTime(UU * (1 - nU) + jU * nU), eU
        }
    }

    function uj(UU, jU) {
      return UU = +UU, jU = +jU,
        function(eU) {
          return UU * (1 - eU) + jU * eU
        }
    }

    function Aj(UU, jU) {
      var eU, nU = {},
        FU = {};
      for (eU in null !== UU && "object" === typeof UU || (UU = {}), null !== jU && "object" === typeof jU || (jU = {}), jU) eU in UU ? nU[eU] = zj(UU[eU], jU[eU]) : FU[eU] = jU[eU];
      return function(UU) {
        for (eU in nU) FU[eU] = nU[eU](UU);
        return FU
      }
    }
    var lj = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,
      Jj = new RegExp(lj.source, "g");

    function Wj(UU, jU) {
      var eU, nU, FU, OU = lj.lastIndex = Jj.lastIndex = 0,
        pU = -1,
        KU = [],
        TU = [];
      for (UU += "", jU += "";
        (eU = lj.exec(UU)) && (nU = Jj.exec(jU));)(FU = nU.index) > OU && (FU = jU.slice(OU, FU), KU[pU] ? KU[pU] += FU : KU[++pU] = FU), (eU = eU[0]) === (nU = nU[0]) ? KU[pU] ? KU[pU] += nU : KU[++pU] = nU : (KU[++pU] = null, TU.push({
        i: pU,
        x: uj(eU, nU)
      })), OU = Jj.lastIndex;
      return OU < jU.length && (FU = jU.slice(OU), KU[pU] ? KU[pU] += FU : KU[++pU] = FU), KU.length < 2 ? TU[0] ? function(UU) {
        return function(jU) {
          return UU(jU) + ""
        }
      }(TU[0].x) : function(UU) {
        return function() {
          return UU
        }
      }(jU) : (jU = TU.length, function(UU) {
        for (var eU, nU = 0; nU < jU; ++nU) KU[(eU = TU[nU]).i] = eU.x(UU);
        return KU.join("")
      })
    }

    function aj(UU, jU) {
      jU || (jU = []);
      var eU, nU = UU ? Math.min(jU.length, UU.length) : 0,
        FU = jU.slice();
      return function(OU) {
        for (eU = 0; eU < nU; ++eU) FU[eU] = UU[eU] * (1 - OU) + jU[eU] * OU;
        return FU
      }
    }

    function zj(UU, jU) {
      var eU, nU, FU = typeof jU;
      return null == jU || "boolean" === FU ? nj(jU) : ("number" === FU ? uj : "string" === FU ? (eU = yU(jU)) ? (jU = eU, Kj) : Wj : jU instanceof yU ? Kj : jU instanceof Date ? qj : (nU = jU, !ArrayBuffer.isView(nU) || nU instanceof DataView ? Array.isArray(jU) ? wj : "function" !== typeof jU.valueOf && "function" !== typeof jU.toString || isNaN(jU) ? Aj : uj : aj))(UU, jU)
    }

    function fj(UU, jU) {
      return UU = +UU, jU = +jU,
        function(eU) {
          return Math.round(UU * (1 - eU) + jU * eU)
        }
    }

    function tj(UU) {
      return +UU
    }
    var Hj = [0, 1];

    function Dj(UU) {
      return UU
    }

    function Rj(UU, jU) {
      return (jU -= UU = +UU) ? function(eU) {
        return (eU - UU) / jU
      } : (eU = isNaN(jU) ? NaN : .5, function() {
        return eU
      });
      var eU
    }

    function Lj(UU, jU, eU) {
      var nU = UU[0],
        FU = UU[1],
        OU = jU[0],
        pU = jU[1];
      return FU < nU ? (nU = Rj(FU, nU), OU = eU(pU, OU)) : (nU = Rj(nU, FU), OU = eU(OU, pU)),
        function(UU) {
          return OU(nU(UU))
        }
    }

    function Sj(UU, jU, eU) {
      var nU = Math.min(UU.length, jU.length) - 1,
        FU = new Array(nU),
        OU = new Array(nU),
        pU = -1;
      for (UU[nU] < UU[0] && (UU = UU.slice().reverse(), jU = jU.slice().reverse()); ++pU < nU;) FU[pU] = Rj(UU[pU], UU[pU + 1]), OU[pU] = eU(jU[pU], jU[pU + 1]);
      return function(jU) {
        var eU = tU(UU, jU, 1, nU) - 1;
        return OU[eU](FU[eU](jU))
      }
    }

    function cj(UU, jU) {
      return jU.domain(UU.domain()).range(UU.range()).interpolate(UU.interpolate()).clamp(UU.clamp()).unknown(UU.unknown())
    }

    function Nj() {
      var UU, jU, eU, nU, FU, OU, pU = Hj,
        KU = Hj,
        TU = zj,
        wU = Dj;

      function qU() {
        var UU = Math.min(pU.length, KU.length);
        return wU !== Dj && (wU = function(UU, jU) {
          var eU;
          return UU > jU && (eU = UU, UU = jU, jU = eU),
            function(eU) {
              return Math.max(UU, Math.min(jU, eU))
            }
        }(pU[0], pU[UU - 1])), nU = UU > 2 ? Sj : Lj, FU = OU = null, uU
      }

      function uU(jU) {
        return null == jU || isNaN(jU = +jU) ? eU : (FU || (FU = nU(pU.map(UU), KU, TU)))(UU(wU(jU)))
      }
      return uU.invert = function(eU) {
          return wU(jU((OU || (OU = nU(KU, pU.map(UU), uj)))(eU)))
        }, uU.domain = function(UU) {
          return arguments.length ? (pU = Array.from(UU, tj), qU()) : pU.slice()
        }, uU.range = function(UU) {
          return arguments.length ? (KU = Array.from(UU), qU()) : KU.slice()
        }, uU.rangeRound = function(UU) {
          return KU = Array.from(UU), TU = fj, qU()
        }, uU.clamp = function(UU) {
          return arguments.length ? (wU = !!UU || Dj, qU()) : wU !== Dj
        }, uU.interpolate = function(UU) {
          return arguments.length ? (TU = UU, qU()) : TU
        }, uU.unknown = function(UU) {
          return arguments.length ? (eU = UU, uU) : eU
        },
        function(eU, nU) {
          return UU = eU, jU = nU, qU()
        }
    }

    function Xj() {
      return Nj()(Dj, Dj)
    }
    var oj, Ej = eU(9430),
      Bj = /^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;

    function Zj(UU) {
      if (!(jU = Bj.exec(UU))) throw new Error("invalid format: " + UU);
      var jU;
      return new rj({
        fill: jU[1],
        align: jU[2],
        sign: jU[3],
        symbol: jU[4],
        zero: jU[5],
        width: jU[6],
        comma: jU[7],
        precision: jU[8] && jU[8].slice(1),
        trim: jU[9],
        type: jU[10]
      })
    }

    function rj(UU) {
      this.fill = void 0 === UU.fill ? " " : UU.fill + "", this.align = void 0 === UU.align ? ">" : UU.align + "", this.sign = void 0 === UU.sign ? "-" : UU.sign + "", this.symbol = void 0 === UU.symbol ? "" : UU.symbol + "", this.zero = !!UU.zero, this.width = void 0 === UU.width ? void 0 : +UU.width, this.comma = !!UU.comma, this.precision = void 0 === UU.precision ? void 0 : +UU.precision, this.trim = !!UU.trim, this.type = void 0 === UU.type ? "" : UU.type + ""
    }

    function Yj(UU, jU) {
      if (!isFinite(UU) || 0 === UU) return null;
      var eU = (UU = jU ? UU.toExponential(jU - 1) : UU.toExponential()).indexOf("e"),
        nU = UU.slice(0, eU);
      return [nU.length > 1 ? nU[0] + nU.slice(2) : nU, +UU.slice(eU + 1)]
    }

    function Ij(UU) {
      return (UU = Yj(Math.abs(UU))) ? UU[1] : NaN
    }

    function Gj(UU, jU) {
      var eU = Yj(UU, jU);
      if (!eU) return UU + "";
      var nU = eU[0],
        FU = eU[1];
      return FU < 0 ? "0." + new Array(-FU).join("0") + nU : nU.length > FU + 1 ? nU.slice(0, FU + 1) + "." + nU.slice(FU + 1) : nU + new Array(FU - nU.length + 2).join("0")
    }
    Zj.prototype = rj.prototype, rj.prototype.toString = function() {
      return this.fill + this.align + this.sign + this.symbol + (this.zero ? "0" : "") + (void 0 === this.width ? "" : Math.max(1, 0 | this.width)) + (this.comma ? "," : "") + (void 0 === this.precision ? "" : "." + Math.max(0, 0 | this.precision)) + (this.trim ? "~" : "") + this.type
    };
    const hj = {
      "%": (UU, jU) => (100 * UU).toFixed(jU),
      b: UU => Math.round(UU).toString(2),
      c: UU => UU + "",
      d: function(UU) {
        return Math.abs(UU = Math.round(UU)) >= 1e21 ? UU.toLocaleString("en").replace(/,/g, "") : UU.toString(10)
      },
      e: (UU, jU) => UU.toExponential(jU),
      f: (UU, jU) => UU.toFixed(jU),
      g: (UU, jU) => UU.toPrecision(jU),
      o: UU => Math.round(UU).toString(8),
      p: (UU, jU) => Gj(100 * UU, jU),
      r: Gj,
      s: function(UU, jU) {
        var eU = Yj(UU, jU);
        if (!eU) return oj = void 0, UU.toPrecision(jU);
        var nU = eU[0],
          FU = eU[1],
          OU = FU - (oj = 3 * Math.max(-8, Math.min(8, Math.floor(FU / 3)))) + 1,
          pU = nU.length;
        return OU === pU ? nU : OU > pU ? nU + new Array(OU - pU + 1).join("0") : OU > 0 ? nU.slice(0, OU) + "." + nU.slice(OU) : "0." + new Array(1 - OU).join("0") + Yj(UU, Math.max(0, jU + OU - 1))[0]
      },
      X: UU => Math.round(UU).toString(16).toUpperCase(),
      x: UU => Math.round(UU).toString(16)
    };

    function Vj(UU) {
      return UU
    }
    var yj, ij, gj, Qj = Array.prototype.map,
      Cj = ["y", "z", "a", "f", "p", "n", "\xb5", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"];

    function mj(UU) {
      var jU, eU, nU = void 0 === UU.grouping || void 0 === UU.thousands ? Vj : (jU = Qj.call(UU.grouping, Number), eU = UU.thousands + "", function(UU, nU) {
          for (var FU = UU.length, OU = [], pU = 0, KU = jU[0], TU = 0; FU > 0 && KU > 0 && (TU + KU + 1 > nU && (KU = Math.max(1, nU - TU)), OU.push(UU.substring(FU -= KU, FU + KU)), !((TU += KU + 1) > nU));) KU = jU[pU = (pU + 1) % jU.length];
          return OU.reverse().join(eU)
        }),
        FU = void 0 === UU.currency ? "" : UU.currency[0] + "",
        OU = void 0 === UU.currency ? "" : UU.currency[1] + "",
        pU = void 0 === UU.decimal ? "." : UU.decimal + "",
        KU = void 0 === UU.numerals ? Vj : function(UU) {
          return function(jU) {
            return jU.replace(/[0-9]/g, (function(jU) {
              return UU[+jU]
            }))
          }
        }(Qj.call(UU.numerals, String)),
        TU = void 0 === UU.percent ? "%" : UU.percent + "",
        wU = void 0 === UU.minus ? "\u2212" : UU.minus + "",
        qU = void 0 === UU.nan ? "NaN" : UU.nan + "";

      function uU(UU, jU) {
        var eU = (UU = Zj(UU)).fill,
          uU = UU.align,
          AU = UU.sign,
          lU = UU.symbol,
          JU = UU.zero,
          WU = UU.width,
          aU = UU.comma,
          zU = UU.precision,
          fU = UU.trim,
          tU = UU.type;
        "n" === tU ? (aU = !0, tU = "g") : hj[tU] || (void 0 === zU && (zU = 12), fU = !0, tU = "g"), (JU || "0" === eU && "=" === uU) && (JU = !0, eU = "0", uU = "=");
        var HU = (jU && void 0 !== jU.prefix ? jU.prefix : "") + ("$" === lU ? FU : "#" === lU && /[boxX]/.test(tU) ? "0" + tU.toLowerCase() : ""),
          DU = ("$" === lU ? OU : /[%p]/.test(tU) ? TU : "") + (jU && void 0 !== jU.suffix ? jU.suffix : ""),
          RU = hj[tU],
          LU = /[defgprs%]/.test(tU);

        function SU(UU) {
          var jU, FU, OU, TU = HU,
            lU = DU;
          if ("c" === tU) lU = RU(UU) + lU, UU = "";
          else {
            var SU = (UU = +UU) < 0 || 1 / UU < 0;
            if (UU = isNaN(UU) ? qU : RU(Math.abs(UU), zU), fU && (UU = function(UU) {
                UU: for (var jU, eU = UU.length, nU = 1, FU = -1; nU < eU; ++nU) switch (UU[nU]) {
                  case ".":
                    FU = jU = nU;
                    break;
                  case "0":
                    0 === FU && (FU = nU), jU = nU;
                    break;
                  default:
                    if (!+UU[nU]) break UU;
                    FU > 0 && (FU = 0)
                }
                return FU > 0 ? UU.slice(0, FU) + UU.slice(jU + 1) : UU
              }(UU)), SU && 0 === +UU && "+" !== AU && (SU = !1), TU = (SU ? "(" === AU ? AU : wU : "-" === AU || "(" === AU ? "" : AU) + TU, lU = ("s" !== tU || isNaN(UU) || void 0 === oj ? "" : Cj[8 + oj / 3]) + lU + (SU && "(" === AU ? ")" : ""), LU)
              for (jU = -1, FU = UU.length; ++jU < FU;)
                if (48 > (OU = UU.charCodeAt(jU)) || OU > 57) {
                  lU = (46 === OU ? pU + UU.slice(jU + 1) : UU.slice(jU)) + lU, UU = UU.slice(0, jU);
                  break
                }
          }
          aU && !JU && (UU = nU(UU, 1 / 0));
          var cU = TU.length + UU.length + lU.length,
            NU = cU < WU ? new Array(WU - cU + 1).join(eU) : "";
          switch (aU && JU && (UU = nU(NU + UU, NU.length ? WU - lU.length : 1 / 0), NU = ""), uU) {
            case "<":
              UU = TU + UU + lU + NU;
              break;
            case "=":
              UU = TU + NU + UU + lU;
              break;
            case "^":
              UU = NU.slice(0, cU = NU.length >> 1) + TU + UU + lU + NU.slice(cU);
              break;
            default:
              UU = NU + TU + UU + lU
          }
          return KU(UU)
        }
        return zU = void 0 === zU ? 6 : /[gprs]/.test(tU) ? Math.max(1, Math.min(21, zU)) : Math.max(0, Math.min(20, zU)), SU.toString = function() {
          return UU + ""
        }, SU
      }
      return {
        format: uU,
        formatPrefix: function(UU, jU) {
          var eU = 3 * Math.max(-8, Math.min(8, Math.floor(Ij(jU) / 3))),
            nU = Math.pow(10, -eU),
            FU = uU(((UU = Zj(UU)).type = "f", UU), {
              suffix: Cj[8 + eU / 3]
            });
          return function(UU) {
            return FU(nU * UU)
          }
        }
      }
    }

    function kj(UU, jU, eU, nU) {
      var FU, OU = uU(UU, jU, eU);
      switch ((nU = Zj(null == nU ? ",f" : nU)).type) {
        case "s":
          var pU = Math.max(Math.abs(UU), Math.abs(jU));
          return null != nU.precision || isNaN(FU = function(UU, jU) {
            return Math.max(0, 3 * Math.max(-8, Math.min(8, Math.floor(Ij(jU) / 3))) - Ij(Math.abs(UU)))
          }(OU, pU)) || (nU.precision = FU), gj(nU, pU);
        case "":
        case "e":
        case "g":
        case "p":
        case "r":
          null != nU.precision || isNaN(FU = function(UU, jU) {
            return UU = Math.abs(UU), jU = Math.abs(jU) - UU, Math.max(0, Ij(jU) - Ij(UU)) + 1
          }(OU, Math.max(Math.abs(UU), Math.abs(jU)))) || (nU.precision = FU - ("e" === nU.type));
          break;
        case "f":
        case "%":
          null != nU.precision || isNaN(FU = function(UU) {
            return Math.max(0, -Ij(Math.abs(UU)))
          }(OU)) || (nU.precision = FU - 2 * ("%" === nU.type))
      }
      return ij(nU)
    }

    function sj(UU) {
      var jU = UU.domain;
      return UU.ticks = function(UU) {
        var eU = jU();
        return wU(eU[0], eU[eU.length - 1], null == UU ? 10 : UU)
      }, UU.tickFormat = function(UU, eU) {
        var nU = jU();
        return kj(nU[0], nU[nU.length - 1], null == UU ? 10 : UU, eU)
      }, UU.nice = function(eU) {
        null == eU && (eU = 10);
        var nU, FU, OU = jU(),
          pU = 0,
          KU = OU.length - 1,
          TU = OU[pU],
          wU = OU[KU],
          uU = 10;
        for (wU < TU && (FU = TU, TU = wU, wU = FU, FU = pU, pU = KU, KU = FU); uU-- > 0;) {
          if ((FU = qU(TU, wU, eU)) === nU) return OU[pU] = TU, OU[KU] = wU, jU(OU);
          if (FU > 0) TU = Math.floor(TU / FU) * FU, wU = Math.ceil(wU / FU) * FU;
          else {
            if (!(FU < 0)) break;
            TU = Math.ceil(TU * FU) / FU, wU = Math.floor(wU * FU) / FU
          }
          nU = FU
        }
        return UU
      }, UU
    }

    function bj() {
      var UU = Xj();
      return UU.copy = function() {
        return cj(UU, bj())
      }, Ej.g.apply(UU, arguments), sj(UU)
    }

    function Mj(UU) {
      var jU;

      function eU(UU) {
        return null == UU || isNaN(UU = +UU) ? jU : UU
      }
      return eU.invert = eU, eU.domain = eU.range = function(jU) {
        return arguments.length ? (UU = Array.from(jU, tj), eU) : UU.slice()
      }, eU.unknown = function(UU) {
        return arguments.length ? (jU = UU, eU) : jU
      }, eU.copy = function() {
        return Mj(UU).unknown(jU)
      }, UU = arguments.length ? Array.from(UU, tj) : [0, 1], sj(eU)
    }

    function xj(UU, jU) {
      var eU, nU = 0,
        FU = (UU = UU.slice()).length - 1,
        OU = UU[nU],
        pU = UU[FU];
      return pU < OU && (eU = nU, nU = FU, FU = eU, eU = OU, OU = pU, pU = eU), UU[nU] = jU.floor(OU), UU[FU] = jU.ceil(pU), UU
    }

    function vj(UU) {
      return Math.log(UU)
    }

    function Pj(UU) {
      return Math.exp(UU)
    }

    function dj(UU) {
      return -Math.log(-UU)
    }

    function Ue(UU) {
      return -Math.exp(-UU)
    }

    function je(UU) {
      return isFinite(UU) ? +("1e" + UU) : UU < 0 ? 0 : UU
    }

    function ee(UU) {
      return (jU, eU) => -UU(-jU, eU)
    }

    function ne(UU) {
      const jU = UU(vj, Pj),
        eU = jU.domain;
      let nU, FU, OU = 10;

      function pU() {
        return nU = function(UU) {
          return UU === Math.E ? Math.log : 10 === UU && Math.log10 || 2 === UU && Math.log2 || (UU = Math.log(UU), jU => Math.log(jU) / UU)
        }(OU), FU = function(UU) {
          return 10 === UU ? je : UU === Math.E ? Math.exp : jU => Math.pow(UU, jU)
        }(OU), eU()[0] < 0 ? (nU = ee(nU), FU = ee(FU), UU(dj, Ue)) : UU(vj, Pj), jU
      }
      return jU.base = function(UU) {
        return arguments.length ? (OU = +UU, pU()) : OU
      }, jU.domain = function(UU) {
        return arguments.length ? (eU(UU), pU()) : eU()
      }, jU.ticks = UU => {
        const jU = eU();
        let pU = jU[0],
          KU = jU[jU.length - 1];
        const TU = KU < pU;
        TU && ([pU, KU] = [KU, pU]);
        let qU, uU, AU = nU(pU),
          lU = nU(KU);
        const JU = null == UU ? 10 : +UU;
        let WU = [];
        if (!(OU % 1) && lU - AU < JU) {
          if (AU = Math.floor(AU), lU = Math.ceil(lU), pU > 0) {
            for (; AU <= lU; ++AU)
              for (qU = 1; qU < OU; ++qU)
                if (uU = AU < 0 ? qU / FU(-AU) : qU * FU(AU), !(uU < pU)) {
                  if (uU > KU) break;
                  WU.push(uU)
                }
          } else
            for (; AU <= lU; ++AU)
              for (qU = OU - 1; qU >= 1; --qU)
                if (uU = AU > 0 ? qU / FU(-AU) : qU * FU(AU), !(uU < pU)) {
                  if (uU > KU) break;
                  WU.push(uU)
                } 2 * WU.length < JU && (WU = wU(pU, KU, JU))
        } else WU = wU(AU, lU, Math.min(lU - AU, JU)).map(FU);
        return TU ? WU.reverse() : WU
      }, jU.tickFormat = (UU, eU) => {
        if (null == UU && (UU = 10), null == eU && (eU = 10 === OU ? "s" : ","), "function" !== typeof eU && (OU % 1 || null != (eU = Zj(eU)).precision || (eU.trim = !0), eU = ij(eU)), UU === 1 / 0) return eU;
        const pU = Math.max(1, OU * UU / jU.ticks().length);
        return UU => {
          let jU = UU / FU(Math.round(nU(UU)));
          return jU * OU < OU - .5 && (jU *= OU), jU <= pU ? eU(UU) : ""
        }
      }, jU.nice = () => eU(xj(eU(), {
        floor: UU => FU(Math.floor(nU(UU))),
        ceil: UU => FU(Math.ceil(nU(UU)))
      })), jU
    }

    function Fe() {
      const UU = ne(Nj()).domain([1, 10]);
      return UU.copy = () => cj(UU, Fe()).base(UU.base()), Ej.g.apply(UU, arguments), UU
    }

    function Oe(UU) {
      return function(jU) {
        return Math.sign(jU) * Math.log1p(Math.abs(jU / UU))
      }
    }

    function pe(UU) {
      return function(jU) {
        return Math.sign(jU) * Math.expm1(Math.abs(jU)) * UU
      }
    }

    function Ke(UU) {
      var jU = 1,
        eU = UU(Oe(jU), pe(jU));
      return eU.constant = function(eU) {
        return arguments.length ? UU(Oe(jU = +eU), pe(jU)) : jU
      }, sj(eU)
    }

    function Te() {
      var UU = Ke(Nj());
      return UU.copy = function() {
        return cj(UU, Te()).constant(UU.constant())
      }, Ej.g.apply(UU, arguments)
    }
    yj = mj({
      thousands: ",",
      grouping: [3],
      currency: ["$", ""]
    }), ij = yj.format, gj = yj.formatPrefix;
    var we = eU(9438);

    function qe(UU) {
      return function(jU) {
        return jU < 0 ? -Math.pow(-jU, UU) : Math.pow(jU, UU)
      }
    }

    function ue(UU) {
      return UU < 0 ? -Math.sqrt(-UU) : Math.sqrt(UU)
    }

    function Ae(UU) {
      return UU < 0 ? -UU * UU : UU * UU
    }

    function le(UU) {
      var jU = UU(Dj, Dj),
        eU = 1;
      return jU.exponent = function(jU) {
        return arguments.length ? 1 === (eU = +jU) ? UU(Dj, Dj) : .5 === eU ? UU(ue, Ae) : UU(qe(eU), qe(1 / eU)) : eU
      }, sj(jU)
    }

    function Je() {
      var UU = le(Nj());
      return UU.copy = function() {
        return cj(UU, Je()).exponent(UU.exponent())
      }, Ej.g.apply(UU, arguments), UU
    }

    function We() {
      return Je.apply(null, arguments).exponent(.5)
    }

    function ae(UU) {
      return Math.sign(UU) * UU * UU
    }

    function ze() {
      var UU, jU = Xj(),
        eU = [0, 1],
        nU = !1;

      function FU(eU) {
        var FU = function(UU) {
          return Math.sign(UU) * Math.sqrt(Math.abs(UU))
        }(jU(eU));
        return isNaN(FU) ? UU : nU ? Math.round(FU) : FU
      }
      return FU.invert = function(UU) {
        return jU.invert(ae(UU))
      }, FU.domain = function(UU) {
        return arguments.length ? (jU.domain(UU), FU) : jU.domain()
      }, FU.range = function(UU) {
        return arguments.length ? (jU.range((eU = Array.from(UU, tj)).map(ae)), FU) : eU.slice()
      }, FU.rangeRound = function(UU) {
        return FU.range(UU).round(!0)
      }, FU.round = function(UU) {
        return arguments.length ? (nU = !!UU, FU) : nU
      }, FU.clamp = function(UU) {
        return arguments.length ? (jU.clamp(UU), FU) : jU.clamp()
      }, FU.unknown = function(jU) {
        return arguments.length ? (UU = jU, FU) : UU
      }, FU.copy = function() {
        return ze(jU.domain(), eU).round(nU).clamp(jU.clamp()).unknown(UU)
      }, Ej.g.apply(FU, arguments), sj(FU)
    }

    function fe(UU, jU) {
      let eU;
      if (void 0 === jU)
        for (const nU of UU) null != nU && (eU < nU || void 0 === eU && nU >= nU) && (eU = nU);
      else {
        let nU = -1;
        for (let FU of UU) null != (FU = jU(FU, ++nU, UU)) && (eU < FU || void 0 === eU && FU >= FU) && (eU = FU)
      }
      return eU
    }

    function te(UU, jU) {
      let eU;
      if (void 0 === jU)
        for (const nU of UU) null != nU && (eU > nU || void 0 === eU && nU >= nU) && (eU = nU);
      else {
        let nU = -1;
        for (let FU of UU) null != (FU = jU(FU, ++nU, UU)) && (eU > FU || void 0 === eU && FU >= FU) && (eU = FU)
      }
      return eU
    }

    function He() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : AU;
      if (UU === AU) return De;
      if ("function" !== typeof UU) throw new TypeError("compare is not a function");
      return (jU, eU) => {
        const nU = UU(jU, eU);
        return nU || 0 === nU ? nU : (0 === UU(eU, eU)) - (0 === UU(jU, jU))
      }
    }

    function De(UU, jU) {
      return (null == UU || !(UU >= UU)) - (null == jU || !(jU >= jU)) || (UU < jU ? -1 : UU > jU ? 1 : 0)
    }

    function Re(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1 / 0,
        FU = arguments.length > 4 ? arguments[4] : void 0;
      if (jU = Math.floor(jU), eU = Math.floor(Math.max(0, eU)), nU = Math.floor(Math.min(UU.length - 1, nU)), !(eU <= jU && jU <= nU)) return UU;
      for (FU = void 0 === FU ? De : He(FU); nU > eU;) {
        if (nU - eU > 600) {
          const OU = nU - eU + 1,
            pU = jU - eU + 1,
            KU = Math.log(OU),
            TU = .5 * Math.exp(2 * KU / 3),
            wU = .5 * Math.sqrt(KU * TU * (OU - TU) / OU) * (pU - OU / 2 < 0 ? -1 : 1);
          Re(UU, jU, Math.max(eU, Math.floor(jU - pU * TU / OU + wU)), Math.min(nU, Math.floor(jU + (OU - pU) * TU / OU + wU)), FU)
        }
        const OU = UU[jU];
        let pU = eU,
          KU = nU;
        for (Le(UU, eU, jU), FU(UU[nU], OU) > 0 && Le(UU, eU, nU); pU < KU;) {
          for (Le(UU, pU, KU), ++pU, --KU; FU(UU[pU], OU) < 0;) ++pU;
          for (; FU(UU[KU], OU) > 0;) --KU
        }
        0 === FU(UU[eU], OU) ? Le(UU, eU, KU) : (++KU, Le(UU, KU, nU)), KU <= jU && (eU = KU + 1), jU <= KU && (nU = KU - 1)
      }
      return UU
    }

    function Le(UU, jU, eU) {
      const nU = UU[jU];
      UU[jU] = UU[eU], UU[eU] = nU
    }

    function Se(UU, jU, eU) {
      if (UU = Float64Array.from(function*(UU, jU) {
          if (void 0 === jU)
            for (let eU of UU) null != eU && (eU = +eU) >= eU && (yield eU);
          else {
            let eU = -1;
            for (let nU of UU) null != (nU = jU(nU, ++eU, UU)) && (nU = +nU) >= nU && (yield nU)
          }
        }(UU, eU)), (nU = UU.length) && !isNaN(jU = +jU)) {
        if (jU <= 0 || nU < 2) return te(UU);
        if (jU >= 1) return fe(UU);
        var nU, FU = (nU - 1) * jU,
          OU = Math.floor(FU),
          pU = fe(Re(UU, OU).subarray(0, OU + 1));
        return pU + (te(UU.subarray(OU + 1)) - pU) * (FU - OU)
      }
    }

    function ce(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aU;
      if ((nU = UU.length) && !isNaN(jU = +jU)) {
        if (jU <= 0 || nU < 2) return +eU(UU[0], 0, UU);
        if (jU >= 1) return +eU(UU[nU - 1], nU - 1, UU);
        var nU, FU = (nU - 1) * jU,
          OU = Math.floor(FU),
          pU = +eU(UU[OU], OU, UU);
        return pU + (+eU(UU[OU + 1], OU + 1, UU) - pU) * (FU - OU)
      }
    }

    function Ne() {
      var UU, jU = [],
        eU = [],
        nU = [];

      function FU() {
        var UU = 0,
          FU = Math.max(1, eU.length);
        for (nU = new Array(FU - 1); ++UU < FU;) nU[UU - 1] = ce(jU, UU / FU);
        return OU
      }

      function OU(jU) {
        return null == jU || isNaN(jU = +jU) ? UU : eU[tU(nU, jU)]
      }
      return OU.invertExtent = function(UU) {
        var FU = eU.indexOf(UU);
        return FU < 0 ? [NaN, NaN] : [FU > 0 ? nU[FU - 1] : jU[0], FU < nU.length ? nU[FU] : jU[jU.length - 1]]
      }, OU.domain = function(UU) {
        if (!arguments.length) return jU.slice();
        jU = [];
        for (let eU of UU) null == eU || isNaN(eU = +eU) || jU.push(eU);
        return jU.sort(AU), FU()
      }, OU.range = function(UU) {
        return arguments.length ? (eU = Array.from(UU), FU()) : eU.slice()
      }, OU.unknown = function(jU) {
        return arguments.length ? (UU = jU, OU) : UU
      }, OU.quantiles = function() {
        return nU.slice()
      }, OU.copy = function() {
        return Ne().domain(jU).range(eU).unknown(UU)
      }, Ej.g.apply(OU, arguments)
    }

    function Xe() {
      var UU, jU = 0,
        eU = 1,
        nU = 1,
        FU = [.5],
        OU = [0, 1];

      function pU(jU) {
        return null != jU && jU <= jU ? OU[tU(FU, jU, 0, nU)] : UU
      }

      function KU() {
        var UU = -1;
        for (FU = new Array(nU); ++UU < nU;) FU[UU] = ((UU + 1) * eU - (UU - nU) * jU) / (nU + 1);
        return pU
      }
      return pU.domain = function(UU) {
        return arguments.length ? ([jU, eU] = UU, jU = +jU, eU = +eU, KU()) : [jU, eU]
      }, pU.range = function(UU) {
        return arguments.length ? (nU = (OU = Array.from(UU)).length - 1, KU()) : OU.slice()
      }, pU.invertExtent = function(UU) {
        var pU = OU.indexOf(UU);
        return pU < 0 ? [NaN, NaN] : pU < 1 ? [jU, FU[0]] : pU >= nU ? [FU[nU - 1], eU] : [FU[pU - 1], FU[pU]]
      }, pU.unknown = function(jU) {
        return arguments.length ? (UU = jU, pU) : pU
      }, pU.thresholds = function() {
        return FU.slice()
      }, pU.copy = function() {
        return Xe().domain([jU, eU]).range(OU).unknown(UU)
      }, Ej.g.apply(sj(pU), arguments)
    }

    function oe() {
      var UU, jU = [.5],
        eU = [0, 1],
        nU = 1;

      function FU(FU) {
        return null != FU && FU <= FU ? eU[tU(jU, FU, 0, nU)] : UU
      }
      return FU.domain = function(UU) {
        return arguments.length ? (jU = Array.from(UU), nU = Math.min(jU.length, eU.length - 1), FU) : jU.slice()
      }, FU.range = function(UU) {
        return arguments.length ? (eU = Array.from(UU), nU = Math.min(jU.length, eU.length - 1), FU) : eU.slice()
      }, FU.invertExtent = function(UU) {
        var nU = eU.indexOf(UU);
        return [jU[nU - 1], jU[nU]]
      }, FU.unknown = function(jU) {
        return arguments.length ? (UU = jU, FU) : UU
      }, FU.copy = function() {
        return oe().domain(jU).range(eU).unknown(UU)
      }, Ej.g.apply(FU, arguments)
    }
    const Ee = 1e3,
      Be = 6e4,
      Ze = 36e5,
      re = 864e5,
      Ye = 6048e5,
      Ie = 2592e6,
      Ge = 31536e6,
      he = new Date,
      Ve = new Date;

    function ye(UU, jU, eU, nU) {
      function FU(jU) {
        return UU(jU = 0 === arguments.length ? new Date : new Date(+jU)), jU
      }
      return FU.floor = jU => (UU(jU = new Date(+jU)), jU), FU.ceil = eU => (UU(eU = new Date(eU - 1)), jU(eU, 1), UU(eU), eU), FU.round = UU => {
        const jU = FU(UU),
          eU = FU.ceil(UU);
        return UU - jU < eU - UU ? jU : eU
      }, FU.offset = (UU, eU) => (jU(UU = new Date(+UU), null == eU ? 1 : Math.floor(eU)), UU), FU.range = (eU, nU, OU) => {
        const pU = [];
        if (eU = FU.ceil(eU), OU = null == OU ? 1 : Math.floor(OU), !(eU < nU) || !(OU > 0)) return pU;
        let KU;
        do {
          pU.push(KU = new Date(+eU)), jU(eU, OU), UU(eU)
        } while (KU < eU && eU < nU);
        return pU
      }, FU.filter = eU => ye((jU => {
        if (jU >= jU)
          for (; UU(jU), !eU(jU);) jU.setTime(jU - 1)
      }), ((UU, nU) => {
        if (UU >= UU)
          if (nU < 0)
            for (; ++nU <= 0;)
              for (; jU(UU, -1), !eU(UU););
          else
            for (; --nU >= 0;)
              for (; jU(UU, 1), !eU(UU););
      })), eU && (FU.count = (jU, nU) => (he.setTime(+jU), Ve.setTime(+nU), UU(he), UU(Ve), Math.floor(eU(he, Ve))), FU.every = UU => (UU = Math.floor(UU), isFinite(UU) && UU > 0 ? UU > 1 ? FU.filter(nU ? jU => nU(jU) % UU === 0 : jU => FU.count(0, jU) % UU === 0) : FU : null)), FU
    }
    const ie = ye((() => {}), ((UU, jU) => {
      UU.setTime(+UU + jU)
    }), ((UU, jU) => jU - UU));
    ie.every = UU => (UU = Math.floor(UU), isFinite(UU) && UU > 0 ? UU > 1 ? ye((jU => {
      jU.setTime(Math.floor(jU / UU) * UU)
    }), ((jU, eU) => {
      jU.setTime(+jU + eU * UU)
    }), ((jU, eU) => (eU - jU) / UU)) : ie : null);
    ie.range;
    const ge = ye((UU => {
        UU.setTime(UU - UU.getMilliseconds())
      }), ((UU, jU) => {
        UU.setTime(+UU + jU * Ee)
      }), ((UU, jU) => (jU - UU) / Ee), (UU => UU.getUTCSeconds())),
      Qe = (ge.range, ye((UU => {
        UU.setTime(UU - UU.getMilliseconds() - UU.getSeconds() * Ee)
      }), ((UU, jU) => {
        UU.setTime(+UU + jU * Be)
      }), ((UU, jU) => (jU - UU) / Be), (UU => UU.getMinutes()))),
      Ce = (Qe.range, ye((UU => {
        UU.setUTCSeconds(0, 0)
      }), ((UU, jU) => {
        UU.setTime(+UU + jU * Be)
      }), ((UU, jU) => (jU - UU) / Be), (UU => UU.getUTCMinutes()))),
      me = (Ce.range, ye((UU => {
        UU.setTime(UU - UU.getMilliseconds() - UU.getSeconds() * Ee - UU.getMinutes() * Be)
      }), ((UU, jU) => {
        UU.setTime(+UU + jU * Ze)
      }), ((UU, jU) => (jU - UU) / Ze), (UU => UU.getHours()))),
      ke = (me.range, ye((UU => {
        UU.setUTCMinutes(0, 0, 0)
      }), ((UU, jU) => {
        UU.setTime(+UU + jU * Ze)
      }), ((UU, jU) => (jU - UU) / Ze), (UU => UU.getUTCHours()))),
      se = (ke.range, ye((UU => UU.setHours(0, 0, 0, 0)), ((UU, jU) => UU.setDate(UU.getDate() + jU)), ((UU, jU) => (jU - UU - (jU.getTimezoneOffset() - UU.getTimezoneOffset()) * Be) / re), (UU => UU.getDate() - 1))),
      be = (se.range, ye((UU => {
        UU.setUTCHours(0, 0, 0, 0)
      }), ((UU, jU) => {
        UU.setUTCDate(UU.getUTCDate() + jU)
      }), ((UU, jU) => (jU - UU) / re), (UU => UU.getUTCDate() - 1))),
      Me = (be.range, ye((UU => {
        UU.setUTCHours(0, 0, 0, 0)
      }), ((UU, jU) => {
        UU.setUTCDate(UU.getUTCDate() + jU)
      }), ((UU, jU) => (jU - UU) / re), (UU => Math.floor(UU / re))));
    Me.range;

    function xe(UU) {
      return ye((jU => {
        jU.setDate(jU.getDate() - (jU.getDay() + 7 - UU) % 7), jU.setHours(0, 0, 0, 0)
      }), ((UU, jU) => {
        UU.setDate(UU.getDate() + 7 * jU)
      }), ((UU, jU) => (jU - UU - (jU.getTimezoneOffset() - UU.getTimezoneOffset()) * Be) / Ye))
    }
    const ve = xe(0),
      Pe = xe(1),
      de = xe(2),
      Un = xe(3),
      jn = xe(4),
      en = xe(5),
      nn = xe(6);
    ve.range, Pe.range, de.range, Un.range, jn.range, en.range, nn.range;

    function Fn(UU) {
      return ye((jU => {
        jU.setUTCDate(jU.getUTCDate() - (jU.getUTCDay() + 7 - UU) % 7), jU.setUTCHours(0, 0, 0, 0)
      }), ((UU, jU) => {
        UU.setUTCDate(UU.getUTCDate() + 7 * jU)
      }), ((UU, jU) => (jU - UU) / Ye))
    }
    const On = Fn(0),
      pn = Fn(1),
      Kn = Fn(2),
      Tn = Fn(3),
      wn = Fn(4),
      qn = Fn(5),
      un = Fn(6),
      An = (On.range, pn.range, Kn.range, Tn.range, wn.range, qn.range, un.range, ye((UU => {
        UU.setDate(1), UU.setHours(0, 0, 0, 0)
      }), ((UU, jU) => {
        UU.setMonth(UU.getMonth() + jU)
      }), ((UU, jU) => jU.getMonth() - UU.getMonth() + 12 * (jU.getFullYear() - UU.getFullYear())), (UU => UU.getMonth()))),
      Jn = (An.range, ye((UU => {
        UU.setUTCDate(1), UU.setUTCHours(0, 0, 0, 0)
      }), ((UU, jU) => {
        UU.setUTCMonth(UU.getUTCMonth() + jU)
      }), ((UU, jU) => jU.getUTCMonth() - UU.getUTCMonth() + 12 * (jU.getUTCFullYear() - UU.getUTCFullYear())), (UU => UU.getUTCMonth()))),
      Wn = (Jn.range, ye((UU => {
        UU.setMonth(0, 1), UU.setHours(0, 0, 0, 0)
      }), ((UU, jU) => {
        UU.setFullYear(UU.getFullYear() + jU)
      }), ((UU, jU) => jU.getFullYear() - UU.getFullYear()), (UU => UU.getFullYear())));
    Wn.every = UU => isFinite(UU = Math.floor(UU)) && UU > 0 ? ye((jU => {
      jU.setFullYear(Math.floor(jU.getFullYear() / UU) * UU), jU.setMonth(0, 1), jU.setHours(0, 0, 0, 0)
    }), ((jU, eU) => {
      jU.setFullYear(jU.getFullYear() + eU * UU)
    })) : null;
    Wn.range;
    const an = ye((UU => {
      UU.setUTCMonth(0, 1), UU.setUTCHours(0, 0, 0, 0)
    }), ((UU, jU) => {
      UU.setUTCFullYear(UU.getUTCFullYear() + jU)
    }), ((UU, jU) => jU.getUTCFullYear() - UU.getUTCFullYear()), (UU => UU.getUTCFullYear()));
    an.every = UU => isFinite(UU = Math.floor(UU)) && UU > 0 ? ye((jU => {
      jU.setUTCFullYear(Math.floor(jU.getUTCFullYear() / UU) * UU), jU.setUTCMonth(0, 1), jU.setUTCHours(0, 0, 0, 0)
    }), ((jU, eU) => {
      jU.setUTCFullYear(jU.getUTCFullYear() + eU * UU)
    })) : null;
    an.range;

    function zn(UU, jU, eU, nU, FU, OU) {
      const pU = [
        [ge, 1, Ee],
        [ge, 5, 5e3],
        [ge, 15, 15e3],
        [ge, 30, 3e4],
        [OU, 1, Be],
        [OU, 5, 3e5],
        [OU, 15, 9e5],
        [OU, 30, 18e5],
        [FU, 1, Ze],
        [FU, 3, 108e5],
        [FU, 6, 216e5],
        [FU, 12, 432e5],
        [nU, 1, re],
        [nU, 2, 1728e5],
        [eU, 1, Ye],
        [jU, 1, Ie],
        [jU, 3, 7776e6],
        [UU, 1, Ge]
      ];

      function KU(jU, eU, nU) {
        const FU = Math.abs(eU - jU) / nU,
          OU = JU((UU => {
            let [, , jU] = UU;
            return jU
          })).right(pU, FU);
        if (OU === pU.length) return UU.every(uU(jU / Ge, eU / Ge, nU));
        if (0 === OU) return ie.every(Math.max(uU(jU, eU, nU), 1));
        const [KU, TU] = pU[FU / pU[OU - 1][2] < pU[OU][2] / FU ? OU - 1 : OU];
        return KU.every(TU)
      }
      return [function(UU, jU, eU) {
        const nU = jU < UU;
        nU && ([UU, jU] = [jU, UU]);
        const FU = eU && "function" === typeof eU.range ? eU : KU(UU, jU, eU),
          OU = FU ? FU.range(UU, +jU + 1) : [];
        return nU ? OU.reverse() : OU
      }, KU]
    }
    const [fn, tn] = zn(an, Jn, On, Me, ke, Ce), [Hn, Dn] = zn(Wn, An, ve, se, me, Qe);

    function Rn(UU) {
      if (0 <= UU.y && UU.y < 100) {
        var jU = new Date(-1, UU.m, UU.d, UU.H, UU.M, UU.S, UU.L);
        return jU.setFullYear(UU.y), jU
      }
      return new Date(UU.y, UU.m, UU.d, UU.H, UU.M, UU.S, UU.L)
    }

    function Ln(UU) {
      if (0 <= UU.y && UU.y < 100) {
        var jU = new Date(Date.UTC(-1, UU.m, UU.d, UU.H, UU.M, UU.S, UU.L));
        return jU.setUTCFullYear(UU.y), jU
      }
      return new Date(Date.UTC(UU.y, UU.m, UU.d, UU.H, UU.M, UU.S, UU.L))
    }

    function Sn(UU, jU, eU) {
      return {
        y: UU,
        m: jU,
        d: eU,
        H: 0,
        M: 0,
        S: 0,
        L: 0
      }
    }
    var cn, Nn, Xn, En = {
        "-": "",
        _: " ",
        0: "0"
      },
      Bn = /^\s*\d+/,
      Zn = /^%/,
      rn = /[\\^$*+?|[\]().{}]/g;

    function Yn(UU, jU, eU) {
      var nU = UU < 0 ? "-" : "",
        FU = (nU ? -UU : UU) + "",
        OU = FU.length;
      return nU + (OU < eU ? new Array(eU - OU + 1).join(jU) + FU : FU)
    }

    function In(UU) {
      return UU.replace(rn, "\\$&")
    }

    function Gn(UU) {
      return new RegExp("^(?:" + UU.map(In).join("|") + ")", "i")
    }

    function hn(UU) {
      return new Map(UU.map(((UU, jU) => [UU.toLowerCase(), jU])))
    }

    function Vn(UU, jU, eU) {
      var nU = Bn.exec(jU.slice(eU, eU + 1));
      return nU ? (UU.w = +nU[0], eU + nU[0].length) : -1
    }

    function yn(UU, jU, eU) {
      var nU = Bn.exec(jU.slice(eU, eU + 1));
      return nU ? (UU.u = +nU[0], eU + nU[0].length) : -1
    }

    function gn(UU, jU, eU) {
      var nU = Bn.exec(jU.slice(eU, eU + 2));
      return nU ? (UU.U = +nU[0], eU + nU[0].length) : -1
    }

    function Qn(UU, jU, eU) {
      var nU = Bn.exec(jU.slice(eU, eU + 2));
      return nU ? (UU.V = +nU[0], eU + nU[0].length) : -1
    }

    function Cn(UU, jU, eU) {
      var nU = Bn.exec(jU.slice(eU, eU + 2));
      return nU ? (UU.W = +nU[0], eU + nU[0].length) : -1
    }

    function mn(UU, jU, eU) {
      var nU = Bn.exec(jU.slice(eU, eU + 4));
      return nU ? (UU.y = +nU[0], eU + nU[0].length) : -1
    }

    function kn(UU, jU, eU) {
      var nU = Bn.exec(jU.slice(eU, eU + 2));
      return nU ? (UU.y = +nU[0] + (+nU[0] > 68 ? 1900 : 2e3), eU + nU[0].length) : -1
    }

    function sn(UU, jU, eU) {
      var nU = /^(Z)|([+-]\d\d)(?::?(\d\d))?/.exec(jU.slice(eU, eU + 6));
      return nU ? (UU.Z = nU[1] ? 0 : -(nU[2] + (nU[3] || "00")), eU + nU[0].length) : -1
    }

    function bn(UU, jU, eU) {
      var nU = Bn.exec(jU.slice(eU, eU + 1));
      return nU ? (UU.q = 3 * nU[0] - 3, eU + nU[0].length) : -1
    }

    function Mn(UU, jU, eU) {
      var nU = Bn.exec(jU.slice(eU, eU + 2));
      return nU ? (UU.m = nU[0] - 1, eU + nU[0].length) : -1
    }

    function xn(UU, jU, eU) {
      var nU = Bn.exec(jU.slice(eU, eU + 2));
      return nU ? (UU.d = +nU[0], eU + nU[0].length) : -1
    }

    function vn(UU, jU, eU) {
      var nU = Bn.exec(jU.slice(eU, eU + 3));
      return nU ? (UU.m = 0, UU.d = +nU[0], eU + nU[0].length) : -1
    }

    function Pn(UU, jU, eU) {
      var nU = Bn.exec(jU.slice(eU, eU + 2));
      return nU ? (UU.H = +nU[0], eU + nU[0].length) : -1
    }

    function dn(UU, jU, eU) {
      var nU = Bn.exec(jU.slice(eU, eU + 2));
      return nU ? (UU.M = +nU[0], eU + nU[0].length) : -1
    }

    function UF(UU, jU, eU) {
      var nU = Bn.exec(jU.slice(eU, eU + 2));
      return nU ? (UU.S = +nU[0], eU + nU[0].length) : -1
    }

    function jF(UU, jU, eU) {
      var nU = Bn.exec(jU.slice(eU, eU + 3));
      return nU ? (UU.L = +nU[0], eU + nU[0].length) : -1
    }

    function eF(UU, jU, eU) {
      var nU = Bn.exec(jU.slice(eU, eU + 6));
      return nU ? (UU.L = Math.floor(nU[0] / 1e3), eU + nU[0].length) : -1
    }

    function nF(UU, jU, eU) {
      var nU = Zn.exec(jU.slice(eU, eU + 1));
      return nU ? eU + nU[0].length : -1
    }

    function FF(UU, jU, eU) {
      var nU = Bn.exec(jU.slice(eU));
      return nU ? (UU.Q = +nU[0], eU + nU[0].length) : -1
    }

    function OF(UU, jU, eU) {
      var nU = Bn.exec(jU.slice(eU));
      return nU ? (UU.s = +nU[0], eU + nU[0].length) : -1
    }

    function pF(UU, jU) {
      return Yn(UU.getDate(), jU, 2)
    }

    function KF(UU, jU) {
      return Yn(UU.getHours(), jU, 2)
    }

    function TF(UU, jU) {
      return Yn(UU.getHours() % 12 || 12, jU, 2)
    }

    function wF(UU, jU) {
      return Yn(1 + se.count(Wn(UU), UU), jU, 3)
    }

    function qF(UU, jU) {
      return Yn(UU.getMilliseconds(), jU, 3)
    }

    function uF(UU, jU) {
      return qF(UU, jU) + "000"
    }

    function AF(UU, jU) {
      return Yn(UU.getMonth() + 1, jU, 2)
    }

    function lF(UU, jU) {
      return Yn(UU.getMinutes(), jU, 2)
    }

    function JF(UU, jU) {
      return Yn(UU.getSeconds(), jU, 2)
    }

    function WF(UU) {
      var jU = UU.getDay();
      return 0 === jU ? 7 : jU
    }

    function aF(UU, jU) {
      return Yn(ve.count(Wn(UU) - 1, UU), jU, 2)
    }

    function zF(UU) {
      var jU = UU.getDay();
      return jU >= 4 || 0 === jU ? jn(UU) : jn.ceil(UU)
    }

    function fF(UU, jU) {
      return UU = zF(UU), Yn(jn.count(Wn(UU), UU) + (4 === Wn(UU).getDay()), jU, 2)
    }

    function tF(UU) {
      return UU.getDay()
    }

    function HF(UU, jU) {
      return Yn(Pe.count(Wn(UU) - 1, UU), jU, 2)
    }

    function DF(UU, jU) {
      return Yn(UU.getFullYear() % 100, jU, 2)
    }

    function RF(UU, jU) {
      return Yn((UU = zF(UU)).getFullYear() % 100, jU, 2)
    }

    function LF(UU, jU) {
      return Yn(UU.getFullYear() % 1e4, jU, 4)
    }

    function SF(UU, jU) {
      var eU = UU.getDay();
      return Yn((UU = eU >= 4 || 0 === eU ? jn(UU) : jn.ceil(UU)).getFullYear() % 1e4, jU, 4)
    }

    function cF(UU) {
      var jU = UU.getTimezoneOffset();
      return (jU > 0 ? "-" : (jU *= -1, "+")) + Yn(jU / 60 | 0, "0", 2) + Yn(jU % 60, "0", 2)
    }

    function NF(UU, jU) {
      return Yn(UU.getUTCDate(), jU, 2)
    }

    function XF(UU, jU) {
      return Yn(UU.getUTCHours(), jU, 2)
    }

    function oF(UU, jU) {
      return Yn(UU.getUTCHours() % 12 || 12, jU, 2)
    }

    function EF(UU, jU) {
      return Yn(1 + be.count(an(UU), UU), jU, 3)
    }

    function BF(UU, jU) {
      return Yn(UU.getUTCMilliseconds(), jU, 3)
    }

    function ZF(UU, jU) {
      return BF(UU, jU) + "000"
    }

    function rF(UU, jU) {
      return Yn(UU.getUTCMonth() + 1, jU, 2)
    }

    function YF(UU, jU) {
      return Yn(UU.getUTCMinutes(), jU, 2)
    }

    function IF(UU, jU) {
      return Yn(UU.getUTCSeconds(), jU, 2)
    }

    function GF(UU) {
      var jU = UU.getUTCDay();
      return 0 === jU ? 7 : jU
    }

    function hF(UU, jU) {
      return Yn(On.count(an(UU) - 1, UU), jU, 2)
    }

    function VF(UU) {
      var jU = UU.getUTCDay();
      return jU >= 4 || 0 === jU ? wn(UU) : wn.ceil(UU)
    }

    function yF(UU, jU) {
      return UU = VF(UU), Yn(wn.count(an(UU), UU) + (4 === an(UU).getUTCDay()), jU, 2)
    }

    function iF(UU) {
      return UU.getUTCDay()
    }

    function gF(UU, jU) {
      return Yn(pn.count(an(UU) - 1, UU), jU, 2)
    }

    function QF(UU, jU) {
      return Yn(UU.getUTCFullYear() % 100, jU, 2)
    }

    function CF(UU, jU) {
      return Yn((UU = VF(UU)).getUTCFullYear() % 100, jU, 2)
    }

    function mF(UU, jU) {
      return Yn(UU.getUTCFullYear() % 1e4, jU, 4)
    }

    function kF(UU, jU) {
      var eU = UU.getUTCDay();
      return Yn((UU = eU >= 4 || 0 === eU ? wn(UU) : wn.ceil(UU)).getUTCFullYear() % 1e4, jU, 4)
    }

    function sF() {
      return "+0000"
    }

    function bF() {
      return "%"
    }

    function MF(UU) {
      return +UU
    }

    function xF(UU) {
      return Math.floor(+UU / 1e3)
    }

    function vF(UU) {
      return new Date(UU)
    }

    function PF(UU) {
      return UU instanceof Date ? +UU : +new Date(+UU)
    }

    function dF(UU, jU, eU, nU, FU, OU, pU, KU, TU, wU) {
      var qU = Xj(),
        uU = qU.invert,
        AU = qU.domain,
        lU = wU(".%L"),
        JU = wU(":%S"),
        WU = wU("%I:%M"),
        aU = wU("%I %p"),
        zU = wU("%a %d"),
        fU = wU("%b %d"),
        tU = wU("%B"),
        HU = wU("%Y");

      function DU(UU) {
        return (TU(UU) < UU ? lU : KU(UU) < UU ? JU : pU(UU) < UU ? WU : OU(UU) < UU ? aU : nU(UU) < UU ? FU(UU) < UU ? zU : fU : eU(UU) < UU ? tU : HU)(UU)
      }
      return qU.invert = function(UU) {
        return new Date(uU(UU))
      }, qU.domain = function(UU) {
        return arguments.length ? AU(Array.from(UU, PF)) : AU().map(vF)
      }, qU.ticks = function(jU) {
        var eU = AU();
        return UU(eU[0], eU[eU.length - 1], null == jU ? 10 : jU)
      }, qU.tickFormat = function(UU, jU) {
        return null == jU ? DU : wU(jU)
      }, qU.nice = function(UU) {
        var eU = AU();
        return UU && "function" === typeof UU.range || (UU = jU(eU[0], eU[eU.length - 1], null == UU ? 10 : UU)), UU ? AU(xj(eU, UU)) : qU
      }, qU.copy = function() {
        return cj(qU, dF(UU, jU, eU, nU, FU, OU, pU, KU, TU, wU))
      }, qU
    }

    function UO() {
      return Ej.g.apply(dF(Hn, Dn, Wn, An, ve, se, me, Qe, ge, Nn).domain([new Date(2e3, 0, 1), new Date(2e3, 0, 2)]), arguments)
    }

    function jO() {
      return Ej.g.apply(dF(fn, tn, an, Jn, On, be, ke, Ce, ge, Xn).domain([Date.UTC(2e3, 0, 1), Date.UTC(2e3, 0, 2)]), arguments)
    }

    function eO() {
      var UU, jU, eU, nU, FU, OU = 0,
        pU = 1,
        KU = Dj,
        TU = !1;

      function wU(jU) {
        return null == jU || isNaN(jU = +jU) ? FU : KU(0 === eU ? .5 : (jU = (nU(jU) - UU) * eU, TU ? Math.max(0, Math.min(1, jU)) : jU))
      }

      function qU(UU) {
        return function(jU) {
          var eU, nU;
          return arguments.length ? ([eU, nU] = jU, KU = UU(eU, nU), wU) : [KU(0), KU(1)]
        }
      }
      return wU.domain = function(FU) {
          return arguments.length ? ([OU, pU] = FU, UU = nU(OU = +OU), jU = nU(pU = +pU), eU = UU === jU ? 0 : 1 / (jU - UU), wU) : [OU, pU]
        }, wU.clamp = function(UU) {
          return arguments.length ? (TU = !!UU, wU) : TU
        }, wU.interpolator = function(UU) {
          return arguments.length ? (KU = UU, wU) : KU
        }, wU.range = qU(zj), wU.rangeRound = qU(fj), wU.unknown = function(UU) {
          return arguments.length ? (FU = UU, wU) : FU
        },
        function(FU) {
          return nU = FU, UU = FU(OU), jU = FU(pU), eU = UU === jU ? 0 : 1 / (jU - UU), wU
        }
    }

    function nO(UU, jU) {
      return jU.domain(UU.domain()).interpolator(UU.interpolator()).clamp(UU.clamp()).unknown(UU.unknown())
    }

    function FO() {
      var UU = sj(eO()(Dj));
      return UU.copy = function() {
        return nO(UU, FO())
      }, Ej.d.apply(UU, arguments)
    }

    function OO() {
      var UU = ne(eO()).domain([1, 10]);
      return UU.copy = function() {
        return nO(UU, OO()).base(UU.base())
      }, Ej.d.apply(UU, arguments)
    }

    function pO() {
      var UU = Ke(eO());
      return UU.copy = function() {
        return nO(UU, pO()).constant(UU.constant())
      }, Ej.d.apply(UU, arguments)
    }

    function KO() {
      var UU = le(eO());
      return UU.copy = function() {
        return nO(UU, KO()).exponent(UU.exponent())
      }, Ej.d.apply(UU, arguments)
    }

    function TO() {
      return KO.apply(null, arguments).exponent(.5)
    }

    function wO() {
      var UU = [],
        jU = Dj;

      function eU(eU) {
        if (null != eU && !isNaN(eU = +eU)) return jU((tU(UU, eU, 1) - 1) / (UU.length - 1))
      }
      return eU.domain = function(jU) {
        if (!arguments.length) return UU.slice();
        UU = [];
        for (let eU of jU) null == eU || isNaN(eU = +eU) || UU.push(eU);
        return UU.sort(AU), eU
      }, eU.interpolator = function(UU) {
        return arguments.length ? (jU = UU, eU) : jU
      }, eU.range = function() {
        return UU.map(((eU, nU) => jU(nU / (UU.length - 1))))
      }, eU.quantiles = function(jU) {
        return Array.from({
          length: jU + 1
        }, ((eU, nU) => Se(UU, nU / jU)))
      }, eU.copy = function() {
        return wO(jU).domain(UU)
      }, Ej.d.apply(eU, arguments)
    }

    function qO() {
      var UU, jU, eU, nU, FU, OU, pU, KU = 0,
        TU = .5,
        wU = 1,
        qU = 1,
        uU = Dj,
        AU = !1;

      function lU(UU) {
        return isNaN(UU = +UU) ? pU : (UU = .5 + ((UU = +OU(UU)) - jU) * (qU * UU < qU * jU ? nU : FU), uU(AU ? Math.max(0, Math.min(1, UU)) : UU))
      }

      function JU(UU) {
        return function(jU) {
          var eU, nU, FU;
          return arguments.length ? ([eU, nU, FU] = jU, uU = function(UU, jU) {
            void 0 === jU && (jU = UU, UU = zj);
            for (var eU = 0, nU = jU.length - 1, FU = jU[0], OU = new Array(nU < 0 ? 0 : nU); eU < nU;) OU[eU] = UU(FU, FU = jU[++eU]);
            return function(UU) {
              var jU = Math.max(0, Math.min(nU - 1, Math.floor(UU *= nU)));
              return OU[jU](UU - jU)
            }
          }(UU, [eU, nU, FU]), lU) : [uU(0), uU(.5), uU(1)]
        }
      }
      return lU.domain = function(pU) {
          return arguments.length ? ([KU, TU, wU] = pU, UU = OU(KU = +KU), jU = OU(TU = +TU), eU = OU(wU = +wU), nU = UU === jU ? 0 : .5 / (jU - UU), FU = jU === eU ? 0 : .5 / (eU - jU), qU = jU < UU ? -1 : 1, lU) : [KU, TU, wU]
        }, lU.clamp = function(UU) {
          return arguments.length ? (AU = !!UU, lU) : AU
        }, lU.interpolator = function(UU) {
          return arguments.length ? (uU = UU, lU) : uU
        }, lU.range = JU(zj), lU.rangeRound = JU(fj), lU.unknown = function(UU) {
          return arguments.length ? (pU = UU, lU) : pU
        },
        function(pU) {
          return OU = pU, UU = pU(KU), jU = pU(TU), eU = pU(wU), nU = UU === jU ? 0 : .5 / (jU - UU), FU = jU === eU ? 0 : .5 / (eU - jU), qU = jU < UU ? -1 : 1, lU
        }
    }

    function uO() {
      var UU = sj(qO()(Dj));
      return UU.copy = function() {
        return nO(UU, uO())
      }, Ej.d.apply(UU, arguments)
    }

    function AO() {
      var UU = ne(qO()).domain([.1, 1, 10]);
      return UU.copy = function() {
        return nO(UU, AO()).base(UU.base())
      }, Ej.d.apply(UU, arguments)
    }

    function lO() {
      var UU = Ke(qO());
      return UU.copy = function() {
        return nO(UU, lO()).constant(UU.constant())
      }, Ej.d.apply(UU, arguments)
    }

    function JO() {
      var UU = le(qO());
      return UU.copy = function() {
        return nO(UU, JO()).exponent(UU.exponent())
      }, Ej.d.apply(UU, arguments)
    }

    function WO() {
      return JO.apply(null, arguments).exponent(.5)
    }

    function aO(UU, jU) {
      if ((FU = UU.length) > 1)
        for (var eU, nU, FU, OU = 1, pU = UU[jU[0]], KU = pU.length; OU < FU; ++OU)
          for (nU = pU, pU = UU[jU[OU]], eU = 0; eU < KU; ++eU) pU[eU][1] += pU[eU][0] = isNaN(nU[eU][1]) ? nU[eU][0] : nU[eU][1]
    }! function(UU) {
      cn = function(UU) {
        var jU = UU.dateTime,
          eU = UU.date,
          nU = UU.time,
          FU = UU.periods,
          OU = UU.days,
          pU = UU.shortDays,
          KU = UU.months,
          TU = UU.shortMonths,
          wU = Gn(FU),
          qU = hn(FU),
          uU = Gn(OU),
          AU = hn(OU),
          lU = Gn(pU),
          JU = hn(pU),
          WU = Gn(KU),
          aU = hn(KU),
          zU = Gn(TU),
          fU = hn(TU),
          tU = {
            a: function(UU) {
              return pU[UU.getDay()]
            },
            A: function(UU) {
              return OU[UU.getDay()]
            },
            b: function(UU) {
              return TU[UU.getMonth()]
            },
            B: function(UU) {
              return KU[UU.getMonth()]
            },
            c: null,
            d: pF,
            e: pF,
            f: uF,
            g: RF,
            G: SF,
            H: KF,
            I: TF,
            j: wF,
            L: qF,
            m: AF,
            M: lF,
            p: function(UU) {
              return FU[+(UU.getHours() >= 12)]
            },
            q: function(UU) {
              return 1 + ~~(UU.getMonth() / 3)
            },
            Q: MF,
            s: xF,
            S: JF,
            u: WF,
            U: aF,
            V: fF,
            w: tF,
            W: HF,
            x: null,
            X: null,
            y: DF,
            Y: LF,
            Z: cF,
            "%": bF
          },
          HU = {
            a: function(UU) {
              return pU[UU.getUTCDay()]
            },
            A: function(UU) {
              return OU[UU.getUTCDay()]
            },
            b: function(UU) {
              return TU[UU.getUTCMonth()]
            },
            B: function(UU) {
              return KU[UU.getUTCMonth()]
            },
            c: null,
            d: NF,
            e: NF,
            f: ZF,
            g: CF,
            G: kF,
            H: XF,
            I: oF,
            j: EF,
            L: BF,
            m: rF,
            M: YF,
            p: function(UU) {
              return FU[+(UU.getUTCHours() >= 12)]
            },
            q: function(UU) {
              return 1 + ~~(UU.getUTCMonth() / 3)
            },
            Q: MF,
            s: xF,
            S: IF,
            u: GF,
            U: hF,
            V: yF,
            w: iF,
            W: gF,
            x: null,
            X: null,
            y: QF,
            Y: mF,
            Z: sF,
            "%": bF
          },
          DU = {
            a: function(UU, jU, eU) {
              var nU = lU.exec(jU.slice(eU));
              return nU ? (UU.w = JU.get(nU[0].toLowerCase()), eU + nU[0].length) : -1
            },
            A: function(UU, jU, eU) {
              var nU = uU.exec(jU.slice(eU));
              return nU ? (UU.w = AU.get(nU[0].toLowerCase()), eU + nU[0].length) : -1
            },
            b: function(UU, jU, eU) {
              var nU = zU.exec(jU.slice(eU));
              return nU ? (UU.m = fU.get(nU[0].toLowerCase()), eU + nU[0].length) : -1
            },
            B: function(UU, jU, eU) {
              var nU = WU.exec(jU.slice(eU));
              return nU ? (UU.m = aU.get(nU[0].toLowerCase()), eU + nU[0].length) : -1
            },
            c: function(UU, eU, nU) {
              return SU(UU, jU, eU, nU)
            },
            d: xn,
            e: xn,
            f: eF,
            g: kn,
            G: mn,
            H: Pn,
            I: Pn,
            j: vn,
            L: jF,
            m: Mn,
            M: dn,
            p: function(UU, jU, eU) {
              var nU = wU.exec(jU.slice(eU));
              return nU ? (UU.p = qU.get(nU[0].toLowerCase()), eU + nU[0].length) : -1
            },
            q: bn,
            Q: FF,
            s: OF,
            S: UF,
            u: yn,
            U: gn,
            V: Qn,
            w: Vn,
            W: Cn,
            x: function(UU, jU, nU) {
              return SU(UU, eU, jU, nU)
            },
            X: function(UU, jU, eU) {
              return SU(UU, nU, jU, eU)
            },
            y: kn,
            Y: mn,
            Z: sn,
            "%": nF
          };

        function RU(UU, jU) {
          return function(eU) {
            var nU, FU, OU, pU = [],
              KU = -1,
              TU = 0,
              wU = UU.length;
            for (eU instanceof Date || (eU = new Date(+eU)); ++KU < wU;) 37 === UU.charCodeAt(KU) && (pU.push(UU.slice(TU, KU)), null != (FU = En[nU = UU.charAt(++KU)]) ? nU = UU.charAt(++KU) : FU = "e" === nU ? " " : "0", (OU = jU[nU]) && (nU = OU(eU, FU)), pU.push(nU), TU = KU + 1);
            return pU.push(UU.slice(TU, KU)), pU.join("")
          }
        }

        function LU(UU, jU) {
          return function(eU) {
            var nU, FU, OU = Sn(1900, void 0, 1);
            if (SU(OU, UU, eU += "", 0) != eU.length) return null;
            if ("Q" in OU) return new Date(OU.Q);
            if ("s" in OU) return new Date(1e3 * OU.s + ("L" in OU ? OU.L : 0));
            if (jU && !("Z" in OU) && (OU.Z = 0), "p" in OU && (OU.H = OU.H % 12 + 12 * OU.p), void 0 === OU.m && (OU.m = "q" in OU ? OU.q : 0), "V" in OU) {
              if (OU.V < 1 || OU.V > 53) return null;
              "w" in OU || (OU.w = 1), "Z" in OU ? (FU = (nU = Ln(Sn(OU.y, 0, 1))).getUTCDay(), nU = FU > 4 || 0 === FU ? pn.ceil(nU) : pn(nU), nU = be.offset(nU, 7 * (OU.V - 1)), OU.y = nU.getUTCFullYear(), OU.m = nU.getUTCMonth(), OU.d = nU.getUTCDate() + (OU.w + 6) % 7) : (FU = (nU = Rn(Sn(OU.y, 0, 1))).getDay(), nU = FU > 4 || 0 === FU ? Pe.ceil(nU) : Pe(nU), nU = se.offset(nU, 7 * (OU.V - 1)), OU.y = nU.getFullYear(), OU.m = nU.getMonth(), OU.d = nU.getDate() + (OU.w + 6) % 7)
            } else("W" in OU || "U" in OU) && ("w" in OU || (OU.w = "u" in OU ? OU.u % 7 : "W" in OU ? 1 : 0), FU = "Z" in OU ? Ln(Sn(OU.y, 0, 1)).getUTCDay() : Rn(Sn(OU.y, 0, 1)).getDay(), OU.m = 0, OU.d = "W" in OU ? (OU.w + 6) % 7 + 7 * OU.W - (FU + 5) % 7 : OU.w + 7 * OU.U - (FU + 6) % 7);
            return "Z" in OU ? (OU.H += OU.Z / 100 | 0, OU.M += OU.Z % 100, Ln(OU)) : Rn(OU)
          }
        }

        function SU(UU, jU, eU, nU) {
          for (var FU, OU, pU = 0, KU = jU.length, TU = eU.length; pU < KU;) {
            if (nU >= TU) return -1;
            if (37 === (FU = jU.charCodeAt(pU++))) {
              if (FU = jU.charAt(pU++), !(OU = DU[FU in En ? jU.charAt(pU++) : FU]) || (nU = OU(UU, eU, nU)) < 0) return -1
            } else if (FU != eU.charCodeAt(nU++)) return -1
          }
          return nU
        }
        return tU.x = RU(eU, tU), tU.X = RU(nU, tU), tU.c = RU(jU, tU), HU.x = RU(eU, HU), HU.X = RU(nU, HU), HU.c = RU(jU, HU), {
          format: function(UU) {
            var jU = RU(UU += "", tU);
            return jU.toString = function() {
              return UU
            }, jU
          },
          parse: function(UU) {
            var jU = LU(UU += "", !1);
            return jU.toString = function() {
              return UU
            }, jU
          },
          utcFormat: function(UU) {
            var jU = RU(UU += "", HU);
            return jU.toString = function() {
              return UU
            }, jU
          },
          utcParse: function(UU) {
            var jU = LU(UU += "", !0);
            return jU.toString = function() {
              return UU
            }, jU
          }
        }
      }(UU), Nn = cn.format, cn.parse, Xn = cn.utcFormat, cn.utcParse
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
    var zO = eU(9505),
      fO = eU(9372);

    function tO(UU) {
      for (var jU = UU.length, eU = new Array(jU); --jU >= 0;) eU[jU] = jU;
      return eU
    }

    function HO(UU, jU) {
      return UU[jU]
    }

    function DO(UU) {
      const jU = [];
      return jU.key = UU, jU
    }
    var RO = eU(9441),
      LO = eU.n(RO),
      SO = eU(9465),
      cO = eU.n(SO),
      NO = eU(8643),
      XO = eU.n(NO),
      oO = eU(8476),
      EO = eU.n(oO),
      BO = eU(8371),
      ZO = eU.n(BO),
      rO = eU(8392),
      YO = eU.n(rO),
      IO = eU(9480),
      GO = eU.n(IO),
      hO = eU(8378),
      VO = eU.n(hO),
      yO = eU(9324),
      iO = eU.n(yO),
      gO = eU(9490),
      QO = eU.n(gO),
      CO = eU(8739),
      mO = eU.n(CO),
      kO = eU(9493),
      sO = eU.n(kO);

    function bO(UU) {
      return function(UU) {
        if (Array.isArray(UU)) return MO(UU)
      }(UU) || function(UU) {
        if ("undefined" !== typeof Symbol && Symbol.iterator in Object(UU)) return Array.from(UU)
      }(UU) || function(UU, jU) {
        if (!UU) return;
        if ("string" === typeof UU) return MO(UU, jU);
        var eU = Object.prototype.toString.call(UU).slice(8, -1);
        "Object" === eU && UU.constructor && (eU = UU.constructor.name);
        if ("Map" === eU || "Set" === eU) return Array.from(UU);
        if ("Arguments" === eU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eU)) return MO(UU, jU)
      }(UU) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function MO(UU, jU) {
      (null == jU || jU > UU.length) && (jU = UU.length);
      for (var eU = 0, nU = new Array(jU); eU < jU; eU++) nU[eU] = UU[eU];
      return nU
    }
    var xO = function(UU) {
        return UU
      },
      vO = {
        "@@functional/placeholder": !0
      },
      PO = function(UU) {
        return UU === vO
      },
      dO = function(UU) {
        return function jU() {
          return 0 === arguments.length || 1 === arguments.length && PO(arguments.length <= 0 ? void 0 : arguments[0]) ? jU : UU.apply(void 0, arguments)
        }
      },
      Up = function UU(jU, eU) {
        return 1 === jU ? eU : dO((function() {
          for (var nU = arguments.length, FU = new Array(nU), OU = 0; OU < nU; OU++) FU[OU] = arguments[OU];
          var pU = FU.filter((function(UU) {
            return UU !== vO
          })).length;
          return pU >= jU ? eU.apply(void 0, FU) : UU(jU - pU, dO((function() {
            for (var UU = arguments.length, jU = new Array(UU), nU = 0; nU < UU; nU++) jU[nU] = arguments[nU];
            var OU = FU.map((function(UU) {
              return PO(UU) ? jU.shift() : UU
            }));
            return eU.apply(void 0, bO(OU).concat(jU))
          })))
        }))
      },
      jp = function(UU) {
        return Up(UU.length, UU)
      },
      ep = function(UU, jU) {
        for (var eU = [], nU = UU; nU < jU; ++nU) eU[nU - UU] = nU;
        return eU
      },
      np = jp((function(UU, jU) {
        return Array.isArray(jU) ? jU.map(UU) : Object.keys(jU).map((function(UU) {
          return jU[UU]
        })).map(UU)
      })),
      Fp = function() {
        for (var UU = arguments.length, jU = new Array(UU), eU = 0; eU < UU; eU++) jU[eU] = arguments[eU];
        if (!jU.length) return xO;
        var nU = jU.reverse(),
          FU = nU[0],
          OU = nU.slice(1);
        return function() {
          return OU.reduce((function(UU, jU) {
            return jU(UU)
          }), FU.apply(void 0, arguments))
        }
      },
      Op = function(UU) {
        return Array.isArray(UU) ? UU.reverse() : UU.split("").reverse.join("")
      },
      pp = function(UU) {
        var jU = null,
          eU = null;
        return function() {
          for (var nU = arguments.length, FU = new Array(nU), OU = 0; OU < nU; OU++) FU[OU] = arguments[OU];
          return jU && FU.every((function(UU, eU) {
            return UU === jU[eU]
          })) ? eU : (jU = FU, eU = UU.apply(void 0, FU))
        }
      };
    const Kp = {
      rangeStep: function(UU, jU, eU) {
        for (var nU = new(sO())(UU), FU = 0, OU = []; nU.lt(jU) && FU < 1e5;) OU.push(nU.toNumber()), nU = nU.add(eU), FU++;
        return OU
      },
      getDigitCount: function(UU) {
        return 0 === UU ? 1 : Math.floor(new(sO())(UU).abs().log(10).toNumber()) + 1
      },
      interpolateNumber: jp((function(UU, jU, eU) {
        var nU = +UU;
        return nU + eU * (+jU - nU)
      })),
      uninterpolateNumber: jp((function(UU, jU, eU) {
        var nU = jU - +UU;
        return (eU - UU) / (nU = nU || 1 / 0)
      })),
      uninterpolateTruncation: jp((function(UU, jU, eU) {
        var nU = jU - +UU;
        return nU = nU || 1 / 0, Math.max(0, Math.min(1, (eU - UU) / nU))
      }))
    };

    function Tp(UU) {
      return function(UU) {
        if (Array.isArray(UU)) return Ap(UU)
      }(UU) || function(UU) {
        if ("undefined" !== typeof Symbol && Symbol.iterator in Object(UU)) return Array.from(UU)
      }(UU) || qp(UU) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function wp(UU, jU) {
      return function(UU) {
        if (Array.isArray(UU)) return UU
      }(UU) || function(UU, jU) {
        if ("undefined" === typeof Symbol || !(Symbol.iterator in Object(UU))) return;
        var eU = [],
          nU = !0,
          FU = !1,
          OU = void 0;
        try {
          for (var pU, KU = UU[Symbol.iterator](); !(nU = (pU = KU.next()).done) && (eU.push(pU.value), !jU || eU.length !== jU); nU = !0);
        } catch (TU) {
          FU = !0, OU = TU
        } finally {
          try {
            nU || null == KU.return || KU.return()
          } finally {
            if (FU) throw OU
          }
        }
        return eU
      }(UU, jU) || qp(UU, jU) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function qp(UU, jU) {
      if (UU) {
        if ("string" === typeof UU) return Ap(UU, jU);
        var eU = Object.prototype.toString.call(UU).slice(8, -1);
        return "Object" === eU && UU.constructor && (eU = UU.constructor.name), "Map" === eU || "Set" === eU ? Array.from(UU) : "Arguments" === eU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eU) ? Ap(UU, jU) : void 0
      }
    }

    function Ap(UU, jU) {
      (null == jU || jU > UU.length) && (jU = UU.length);
      for (var eU = 0, nU = new Array(jU); eU < jU; eU++) nU[eU] = UU[eU];
      return nU
    }

    function lp(UU) {
      var jU = wp(UU, 2),
        eU = jU[0],
        nU = jU[1],
        FU = eU,
        OU = nU;
      return eU > nU && (FU = nU, OU = eU), [FU, OU]
    }

    function Jp(UU, jU, eU) {
      if (UU.lte(0)) return new(sO())(0);
      var nU = Kp.getDigitCount(UU.toNumber()),
        FU = new(sO())(10).pow(nU),
        OU = UU.div(FU),
        pU = 1 !== nU ? .05 : .1,
        KU = new(sO())(Math.ceil(OU.div(pU).toNumber())).add(eU).mul(pU).mul(FU);
      return jU ? KU : new(sO())(Math.ceil(KU))
    }

    function Wp(UU, jU, eU) {
      var nU = 1,
        FU = new(sO())(UU);
      if (!FU.isint() && eU) {
        var OU = Math.abs(UU);
        OU < 1 ? (nU = new(sO())(10).pow(Kp.getDigitCount(UU) - 1), FU = new(sO())(Math.floor(FU.div(nU).toNumber())).mul(nU)) : OU > 1 && (FU = new(sO())(Math.floor(UU)))
      } else 0 === UU ? FU = new(sO())(Math.floor((jU - 1) / 2)) : eU || (FU = new(sO())(Math.floor(UU)));
      var pU = Math.floor((jU - 1) / 2);
      return Fp(np((function(UU) {
        return FU.add(new(sO())(UU - pU).mul(nU)).toNumber()
      })), ep)(0, jU)
    }

    function ap(UU, jU, eU, nU) {
      var FU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      if (!Number.isFinite((jU - UU) / (eU - 1))) return {
        step: new(sO())(0),
        tickMin: new(sO())(0),
        tickMax: new(sO())(0)
      };
      var OU, pU = Jp(new(sO())(jU).sub(UU).div(eU - 1), nU, FU);
      OU = UU <= 0 && jU >= 0 ? new(sO())(0) : (OU = new(sO())(UU).add(jU).div(2)).sub(new(sO())(OU).mod(pU));
      var KU = Math.ceil(OU.sub(UU).div(pU).toNumber()),
        TU = Math.ceil(new(sO())(jU).sub(OU).div(pU).toNumber()),
        wU = KU + TU + 1;
      return wU > eU ? ap(UU, jU, eU, nU, FU + 1) : (wU < eU && (TU = jU > 0 ? TU + (eU - wU) : TU, KU = jU > 0 ? KU : KU + (eU - wU)), {
        step: pU,
        tickMin: OU.sub(new(sO())(KU).mul(pU)),
        tickMax: OU.add(new(sO())(TU).mul(pU))
      })
    }
    var zp = pp((function(UU) {
        var jU = wp(UU, 2),
          eU = jU[0],
          nU = jU[1],
          FU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6,
          OU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          pU = Math.max(FU, 2),
          KU = wp(lp([eU, nU]), 2),
          TU = KU[0],
          wU = KU[1];
        if (TU === -1 / 0 || wU === 1 / 0) {
          var qU = wU === 1 / 0 ? [TU].concat(Tp(ep(0, FU - 1).map((function() {
            return 1 / 0
          })))) : [].concat(Tp(ep(0, FU - 1).map((function() {
            return -1 / 0
          }))), [wU]);
          return eU > nU ? Op(qU) : qU
        }
        if (TU === wU) return Wp(TU, FU, OU);
        var uU = ap(TU, wU, pU, OU),
          AU = uU.step,
          lU = uU.tickMin,
          JU = uU.tickMax,
          WU = Kp.rangeStep(lU, JU.add(new(sO())(.1).mul(AU)), AU);
        return eU > nU ? Op(WU) : WU
      })),
      fp = (pp((function(UU) {
        var jU = wp(UU, 2),
          eU = jU[0],
          nU = jU[1],
          FU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6,
          OU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          pU = Math.max(FU, 2),
          KU = wp(lp([eU, nU]), 2),
          TU = KU[0],
          wU = KU[1];
        if (TU === -1 / 0 || wU === 1 / 0) return [eU, nU];
        if (TU === wU) return Wp(TU, FU, OU);
        var qU = Jp(new(sO())(wU).sub(TU).div(pU - 1), OU, 0),
          uU = Fp(np((function(UU) {
            return new(sO())(TU).add(new(sO())(UU).mul(qU)).toNumber()
          })), ep)(0, pU).filter((function(UU) {
            return UU >= TU && UU <= wU
          }));
        return eU > nU ? Op(uU) : uU
      })), pp((function(UU, jU) {
        var eU = wp(UU, 2),
          nU = eU[0],
          FU = eU[1],
          OU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          pU = wp(lp([nU, FU]), 2),
          KU = pU[0],
          TU = pU[1];
        if (KU === -1 / 0 || TU === 1 / 0) return [nU, FU];
        if (KU === TU) return [KU];
        var wU = Math.max(jU, 2),
          qU = Jp(new(sO())(TU).sub(KU).div(wU - 1), OU, 0),
          uU = [].concat(Tp(Kp.rangeStep(new(sO())(KU), new(sO())(TU).sub(new(sO())(.99).mul(qU)), qU)), [TU]);
        return nU > FU ? Op(uU) : uU
      }))),
      tp = eU(9498),
      Hp = eU(8368),
      Dp = eU(8654),
      Rp = eU(9501);

    function Lp(UU) {
      return Lp = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, Lp(UU)
    }

    function Sp(UU) {
      return function(UU) {
        if (Array.isArray(UU)) return cp(UU)
      }(UU) || function(UU) {
        if ("undefined" !== typeof Symbol && null != UU[Symbol.iterator] || null != UU["@@iterator"]) return Array.from(UU)
      }(UU) || function(UU, jU) {
        if (!UU) return;
        if ("string" === typeof UU) return cp(UU, jU);
        var eU = Object.prototype.toString.call(UU).slice(8, -1);
        "Object" === eU && UU.constructor && (eU = UU.constructor.name);
        if ("Map" === eU || "Set" === eU) return Array.from(UU);
        if ("Arguments" === eU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eU)) return cp(UU, jU)
      }(UU) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function cp(UU, jU) {
      (null == jU || jU > UU.length) && (jU = UU.length);
      for (var eU = 0, nU = new Array(jU); eU < jU; eU++) nU[eU] = UU[eU];
      return nU
    }

    function Np(UU, jU) {
      var eU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var nU = Object.getOwnPropertySymbols(UU);
        jU && (nU = nU.filter((function(jU) {
          return Object.getOwnPropertyDescriptor(UU, jU).enumerable
        }))), eU.push.apply(eU, nU)
      }
      return eU
    }

    function Xp(UU) {
      for (var jU = 1; jU < arguments.length; jU++) {
        var eU = null != arguments[jU] ? arguments[jU] : {};
        jU % 2 ? Np(Object(eU), !0).forEach((function(jU) {
          op(UU, jU, eU[jU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(eU)) : Np(Object(eU)).forEach((function(jU) {
          Object.defineProperty(UU, jU, Object.getOwnPropertyDescriptor(eU, jU))
        }))
      }
      return UU
    }

    function op(UU, jU, eU) {
      return (jU = function(UU) {
        var jU = function(UU, jU) {
          if ("object" != Lp(UU) || !UU) return UU;
          var eU = UU[Symbol.toPrimitive];
          if (void 0 !== eU) {
            var nU = eU.call(UU, jU || "default");
            if ("object" != Lp(nU)) return nU;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === jU ? String : Number)(UU)
        }(UU, "string");
        return "symbol" == Lp(jU) ? jU : jU + ""
      }(jU)) in UU ? Object.defineProperty(UU, jU, {
        value: eU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[jU] = eU, UU
    }

    function Ep(UU, jU, eU) {
      return XO()(UU) || XO()(jU) ? eU : (0, Hp.y)(jU) ? YO()(UU, jU, eU) : EO()(jU) ? jU(UU) : eU
    }

    function Bp(UU, jU, eU, nU) {
      var FU = GO()(UU, (function(UU) {
        return Ep(UU, jU)
      }));
      if ("number" === eU) {
        var OU = FU.filter((function(UU) {
          return (0, Hp.B)(UU) || parseFloat(UU)
        }));
        return OU.length ? [cO()(OU), LO()(OU)] : [1 / 0, -1 / 0]
      }
      return (nU ? FU.filter((function(UU) {
        return !XO()(UU)
      })) : FU).map((function(UU) {
        return (0, Hp.y)(UU) || UU instanceof Date ? UU : ""
      }))
    }
    var Zp = function(UU) {
        var jU, eU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          nU = arguments.length > 2 ? arguments[2] : void 0,
          FU = arguments.length > 3 ? arguments[3] : void 0,
          OU = -1,
          pU = null !== (jU = null === eU || void 0 === eU ? void 0 : eU.length) && void 0 !== jU ? jU : 0;
        if (pU <= 1) return 0;
        if (FU && "angleAxis" === FU.axisType && Math.abs(Math.abs(FU.range[1] - FU.range[0]) - 360) <= 1e-6)
          for (var KU = FU.range, TU = 0; TU < pU; TU++) {
            var wU = TU > 0 ? nU[TU - 1].coordinate : nU[pU - 1].coordinate,
              qU = nU[TU].coordinate,
              uU = TU >= pU - 1 ? nU[0].coordinate : nU[TU + 1].coordinate,
              AU = void 0;
            if ((0, Hp.E)(qU - wU) !== (0, Hp.E)(uU - qU)) {
              var lU = [];
              if ((0, Hp.E)(uU - qU) === (0, Hp.E)(KU[1] - KU[0])) {
                AU = uU;
                var JU = qU + KU[1] - KU[0];
                lU[0] = Math.min(JU, (JU + wU) / 2), lU[1] = Math.max(JU, (JU + wU) / 2)
              } else {
                AU = wU;
                var WU = uU + KU[1] - KU[0];
                lU[0] = Math.min(qU, (WU + qU) / 2), lU[1] = Math.max(qU, (WU + qU) / 2)
              }
              var aU = [Math.min(qU, (AU + qU) / 2), Math.max(qU, (AU + qU) / 2)];
              if (UU > aU[0] && UU <= aU[1] || UU >= lU[0] && UU <= lU[1]) {
                OU = nU[TU].index;
                break
              }
            } else {
              var zU = Math.min(wU, uU),
                fU = Math.max(wU, uU);
              if (UU > (zU + qU) / 2 && UU <= (fU + qU) / 2) {
                OU = nU[TU].index;
                break
              }
            }
          } else
            for (var tU = 0; tU < pU; tU++)
              if (0 === tU && UU <= (eU[tU].coordinate + eU[tU + 1].coordinate) / 2 || tU > 0 && tU < pU - 1 && UU > (eU[tU].coordinate + eU[tU - 1].coordinate) / 2 && UU <= (eU[tU].coordinate + eU[tU + 1].coordinate) / 2 || tU === pU - 1 && UU > (eU[tU].coordinate + eU[tU - 1].coordinate) / 2) {
                OU = eU[tU].index;
                break
              } return OU
      },
      rp = function(UU) {
        var jU, eU, nU = UU.type.displayName,
          FU = null !== (jU = UU.type) && void 0 !== jU && jU.defaultProps ? Xp(Xp({}, UU.type.defaultProps), UU.props) : UU.props,
          OU = FU.stroke,
          pU = FU.fill;
        switch (nU) {
          case "Line":
            eU = OU;
            break;
          case "Area":
          case "Radar":
            eU = OU && "none" !== OU ? OU : pU;
            break;
          default:
            eU = pU
        }
        return eU
      },
      Yp = function(UU) {
        var jU = UU.barSize,
          eU = UU.totalSize,
          nU = UU.stackGroups,
          FU = void 0 === nU ? {} : nU;
        if (!FU) return {};
        for (var OU = {}, pU = Object.keys(FU), KU = 0, TU = pU.length; KU < TU; KU++)
          for (var wU = FU[pU[KU]].stackGroups, qU = Object.keys(wU), uU = 0, AU = qU.length; uU < AU; uU++) {
            var lU = wU[qU[uU]],
              JU = lU.items,
              WU = lU.cateAxisId,
              aU = JU.filter((function(UU) {
                return (0, Dp.l)(UU.type).indexOf("Bar") >= 0
              }));
            if (aU && aU.length) {
              var zU = aU[0].type.defaultProps,
                fU = void 0 !== zU ? Xp(Xp({}, zU), aU[0].props) : aU[0].props,
                tU = fU.barSize,
                HU = fU[WU];
              OU[HU] || (OU[HU] = []);
              var DU = XO()(tU) ? jU : tU;
              OU[HU].push({
                item: aU[0],
                stackList: aU.slice(1),
                barSize: XO()(DU) ? void 0 : (0, Hp.p)(DU, eU, 0)
              })
            }
          }
        return OU
      },
      Ip = function(UU) {
        var jU = UU.barGap,
          eU = UU.barCategoryGap,
          nU = UU.bandSize,
          FU = UU.sizeList,
          OU = void 0 === FU ? [] : FU,
          pU = UU.maxBarSize,
          KU = OU.length;
        if (KU < 1) return null;
        var TU, wU = (0, Hp.p)(jU, nU, 0, !0),
          qU = [];
        if (OU[0].barSize === +OU[0].barSize) {
          var uU = !1,
            AU = nU / KU,
            lU = OU.reduce((function(UU, jU) {
              return UU + jU.barSize || 0
            }), 0);
          (lU += (KU - 1) * wU) >= nU && (lU -= (KU - 1) * wU, wU = 0), lU >= nU && AU > 0 && (uU = !0, lU = KU * (AU *= .9));
          var JU = {
            offset: ((nU - lU) / 2 | 0) - wU,
            size: 0
          };
          TU = OU.reduce((function(UU, jU) {
            var eU = {
                item: jU.item,
                position: {
                  offset: JU.offset + JU.size + wU,
                  size: uU ? AU : jU.barSize
                }
              },
              nU = [].concat(Sp(UU), [eU]);
            return JU = nU[nU.length - 1].position, jU.stackList && jU.stackList.length && jU.stackList.forEach((function(UU) {
              nU.push({
                item: UU,
                position: JU
              })
            })), nU
          }), qU)
        } else {
          var WU = (0, Hp.p)(eU, nU, 0, !0);
          nU - 2 * WU - (KU - 1) * wU <= 0 && (wU = 0);
          var aU = (nU - 2 * WU - (KU - 1) * wU) / KU;
          aU > 1 && (aU >>= 0);
          var zU = pU === +pU ? Math.min(aU, pU) : aU;
          TU = OU.reduce((function(UU, jU, eU) {
            var nU = [].concat(Sp(UU), [{
              item: jU.item,
              position: {
                offset: WU + (aU + wU) * eU + (aU - zU) / 2,
                size: zU
              }
            }]);
            return jU.stackList && jU.stackList.length && jU.stackList.forEach((function(UU) {
              nU.push({
                item: UU,
                position: nU[nU.length - 1].position
              })
            })), nU
          }), qU)
        }
        return TU
      },
      Gp = function(UU, jU, eU, nU) {
        var FU = eU.children,
          OU = eU.width,
          pU = eU.margin,
          KU = OU - (pU.left || 0) - (pU.right || 0),
          TU = (0, Rp.d)({
            children: FU,
            legendWidth: KU
          });
        if (TU) {
          var wU = nU || {},
            qU = wU.width,
            uU = wU.height,
            AU = TU.align,
            lU = TU.verticalAlign,
            JU = TU.layout;
          if (("vertical" === JU || "horizontal" === JU && "middle" === lU) && "center" !== AU && (0, Hp.B)(UU[AU])) return Xp(Xp({}, UU), {}, op({}, AU, UU[AU] + (qU || 0)));
          if (("horizontal" === JU || "vertical" === JU && "center" === AU) && "middle" !== lU && (0, Hp.B)(UU[lU])) return Xp(Xp({}, UU), {}, op({}, lU, UU[lU] + (uU || 0)))
        }
        return UU
      },
      hp = function(UU, jU, eU, nU, FU) {
        var OU = jU.props.children,
          pU = (0, Dp.f)(OU, tp.b).filter((function(UU) {
            return function(UU, jU, eU) {
              return !!XO()(jU) || ("horizontal" === UU ? "yAxis" === jU : "vertical" === UU || "x" === eU ? "xAxis" === jU : "y" !== eU || "yAxis" === jU)
            }(nU, FU, UU.props.direction)
          }));
        if (pU && pU.length) {
          var KU = pU.map((function(UU) {
            return UU.props.dataKey
          }));
          return UU.reduce((function(UU, jU) {
            var nU = Ep(jU, eU);
            if (XO()(nU)) return UU;
            var FU = Array.isArray(nU) ? [cO()(nU), LO()(nU)] : [nU, nU],
              OU = KU.reduce((function(UU, eU) {
                var nU = Ep(jU, eU, 0),
                  OU = FU[0] - Math.abs(Array.isArray(nU) ? nU[0] : nU),
                  pU = FU[1] + Math.abs(Array.isArray(nU) ? nU[1] : nU);
                return [Math.min(OU, UU[0]), Math.max(pU, UU[1])]
              }), [1 / 0, -1 / 0]);
            return [Math.min(OU[0], UU[0]), Math.max(OU[1], UU[1])]
          }), [1 / 0, -1 / 0])
        }
        return null
      },
      Vp = function(UU, jU, eU, nU, FU) {
        var OU = jU.map((function(jU) {
          return hp(UU, jU, eU, FU, nU)
        })).filter((function(UU) {
          return !XO()(UU)
        }));
        return OU && OU.length ? OU.reduce((function(UU, jU) {
          return [Math.min(UU[0], jU[0]), Math.max(UU[1], jU[1])]
        }), [1 / 0, -1 / 0]) : null
      },
      yp = function(UU, jU, eU, nU, FU) {
        var OU = jU.map((function(jU) {
          var OU = jU.props.dataKey;
          return "number" === eU && OU && hp(UU, jU, OU, nU) || Bp(UU, OU, eU, FU)
        }));
        if ("number" === eU) return OU.reduce((function(UU, jU) {
          return [Math.min(UU[0], jU[0]), Math.max(UU[1], jU[1])]
        }), [1 / 0, -1 / 0]);
        var pU = {};
        return OU.reduce((function(UU, jU) {
          for (var eU = 0, nU = jU.length; eU < nU; eU++) pU[jU[eU]] || (pU[jU[eU]] = !0, UU.push(jU[eU]));
          return UU
        }), [])
      },
      ip = function(UU, jU) {
        return "horizontal" === UU && "xAxis" === jU || "vertical" === UU && "yAxis" === jU || "centric" === UU && "angleAxis" === jU || "radial" === UU && "radiusAxis" === jU
      },
      gp = function(UU, jU, eU, nU) {
        if (nU) return UU.map((function(UU) {
          return UU.coordinate
        }));
        var FU, OU, pU = UU.map((function(UU) {
          return UU.coordinate === jU && (FU = !0), UU.coordinate === eU && (OU = !0), UU.coordinate
        }));
        return FU || pU.push(jU), OU || pU.push(eU), pU
      },
      Qp = function(UU, jU, eU) {
        if (!UU) return null;
        var nU = UU.scale,
          FU = UU.duplicateDomain,
          OU = UU.type,
          pU = UU.range,
          KU = "scaleBand" === UU.realScaleType ? nU.bandwidth() / 2 : 2,
          TU = (jU || eU) && "category" === OU && nU.bandwidth ? nU.bandwidth() / KU : 0;
        return TU = "angleAxis" === UU.axisType && (null === pU || void 0 === pU ? void 0 : pU.length) >= 2 ? 2 * (0, Hp.E)(pU[0] - pU[1]) * TU : TU, jU && (UU.ticks || UU.niceTicks) ? (UU.ticks || UU.niceTicks).map((function(UU) {
          var jU = FU ? FU.indexOf(UU) : UU;
          return {
            coordinate: nU(jU) + TU,
            value: UU,
            offset: TU
          }
        })).filter((function(UU) {
          return !VO()(UU.coordinate)
        })) : UU.isCategorical && UU.categoricalDomain ? UU.categoricalDomain.map((function(UU, jU) {
          return {
            coordinate: nU(UU) + TU,
            value: UU,
            index: jU,
            offset: TU
          }
        })) : nU.ticks && !eU ? nU.ticks(UU.tickCount).map((function(UU) {
          return {
            coordinate: nU(UU) + TU,
            value: UU,
            offset: TU
          }
        })) : nU.domain().map((function(UU, jU) {
          return {
            coordinate: nU(UU) + TU,
            value: FU ? FU[UU] : UU,
            index: jU,
            offset: TU
          }
        }))
      },
      Cp = new WeakMap,
      mp = function(UU, jU) {
        if ("function" !== typeof jU) return UU;
        Cp.has(UU) || Cp.set(UU, new WeakMap);
        var eU = Cp.get(UU);
        if (eU.has(jU)) return eU.get(jU);
        var nU = function() {
          UU.apply(void 0, arguments), jU.apply(void 0, arguments)
        };
        return eU.set(jU, nU), nU
      },
      kp = function(UU, jU, eU) {
        var OU = UU.scale,
          pU = UU.type,
          KU = UU.layout,
          TU = UU.axisType;
        if ("auto" === OU) return "radial" === KU && "radiusAxis" === TU ? {
          scale: FU.d(),
          realScaleType: "band"
        } : "radial" === KU && "angleAxis" === TU ? {
          scale: bj(),
          realScaleType: "linear"
        } : "category" === pU && jU && (jU.indexOf("LineChart") >= 0 || jU.indexOf("AreaChart") >= 0 || jU.indexOf("ComposedChart") >= 0 && !eU) ? {
          scale: FU.g(),
          realScaleType: "point"
        } : "category" === pU ? {
          scale: FU.d(),
          realScaleType: "band"
        } : {
          scale: bj(),
          realScaleType: "linear"
        };
        if (ZO()(OU)) {
          var wU = "scale".concat(iO()(OU));
          return {
            scale: (nU[wU] || FU.g)(),
            realScaleType: nU[wU] ? wU : "point"
          }
        }
        return EO()(OU) ? {
          scale: OU
        } : {
          scale: FU.g(),
          realScaleType: "point"
        }
      },
      sp = 1e-4,
      bp = function(UU) {
        var jU = UU.domain();
        if (jU && !(jU.length <= 2)) {
          var eU = jU.length,
            nU = UU.range(),
            FU = Math.min(nU[0], nU[1]) - sp,
            OU = Math.max(nU[0], nU[1]) + sp,
            pU = UU(jU[0]),
            KU = UU(jU[eU - 1]);
          (pU < FU || pU > OU || KU < FU || KU > OU) && UU.domain([jU[0], jU[eU - 1]])
        }
      },
      Mp = function(UU, jU) {
        if (!UU) return null;
        for (var eU = 0, nU = UU.length; eU < nU; eU++)
          if (UU[eU].item === jU) return UU[eU].position;
        return null
      },
      xp = function(UU, jU) {
        if (!jU || 2 !== jU.length || !(0, Hp.B)(jU[0]) || !(0, Hp.B)(jU[1])) return UU;
        var eU = Math.min(jU[0], jU[1]),
          nU = Math.max(jU[0], jU[1]),
          FU = [UU[0], UU[1]];
        return (!(0, Hp.B)(UU[0]) || UU[0] < eU) && (FU[0] = eU), (!(0, Hp.B)(UU[1]) || UU[1] > nU) && (FU[1] = nU), FU[0] > nU && (FU[0] = nU), FU[1] < eU && (FU[1] = eU), FU
      },
      vp = {
        sign: function(UU) {
          var jU = UU.length;
          if (!(jU <= 0))
            for (var eU = 0, nU = UU[0].length; eU < nU; ++eU)
              for (var FU = 0, OU = 0, pU = 0; pU < jU; ++pU) {
                var KU = VO()(UU[pU][eU][1]) ? UU[pU][eU][0] : UU[pU][eU][1];
                KU >= 0 ? (UU[pU][eU][0] = FU, UU[pU][eU][1] = FU + KU, FU = UU[pU][eU][1]) : (UU[pU][eU][0] = OU, UU[pU][eU][1] = OU + KU, OU = UU[pU][eU][1])
              }
        },
        expand: function(UU, jU) {
          if ((nU = UU.length) > 0) {
            for (var eU, nU, FU, OU = 0, pU = UU[0].length; OU < pU; ++OU) {
              for (FU = eU = 0; eU < nU; ++eU) FU += UU[eU][OU][1] || 0;
              if (FU)
                for (eU = 0; eU < nU; ++eU) UU[eU][OU][1] /= FU
            }
            aO(UU, jU)
          }
        },
        none: aO,
        silhouette: function(UU, jU) {
          if ((eU = UU.length) > 0) {
            for (var eU, nU = 0, FU = UU[jU[0]], OU = FU.length; nU < OU; ++nU) {
              for (var pU = 0, KU = 0; pU < eU; ++pU) KU += UU[pU][nU][1] || 0;
              FU[nU][1] += FU[nU][0] = -KU / 2
            }
            aO(UU, jU)
          }
        },
        wiggle: function(UU, jU) {
          if ((FU = UU.length) > 0 && (nU = (eU = UU[jU[0]]).length) > 0) {
            for (var eU, nU, FU, OU = 0, pU = 1; pU < nU; ++pU) {
              for (var KU = 0, TU = 0, wU = 0; KU < FU; ++KU) {
                for (var qU = UU[jU[KU]], uU = qU[pU][1] || 0, AU = (uU - (qU[pU - 1][1] || 0)) / 2, lU = 0; lU < KU; ++lU) {
                  var JU = UU[jU[lU]];
                  AU += (JU[pU][1] || 0) - (JU[pU - 1][1] || 0)
                }
                TU += uU, wU += AU * uU
              }
              eU[pU - 1][1] += eU[pU - 1][0] = OU, TU && (OU -= wU / TU)
            }
            eU[pU - 1][1] += eU[pU - 1][0] = OU, aO(UU, jU)
          }
        },
        positive: function(UU) {
          var jU = UU.length;
          if (!(jU <= 0))
            for (var eU = 0, nU = UU[0].length; eU < nU; ++eU)
              for (var FU = 0, OU = 0; OU < jU; ++OU) {
                var pU = VO()(UU[OU][eU][1]) ? UU[OU][eU][0] : UU[OU][eU][1];
                pU >= 0 ? (UU[OU][eU][0] = FU, UU[OU][eU][1] = FU + pU, FU = UU[OU][eU][1]) : (UU[OU][eU][0] = 0, UU[OU][eU][1] = 0)
              }
        }
      },
      Pp = function(UU, jU, eU) {
        var nU = jU.map((function(UU) {
            return UU.props.dataKey
          })),
          FU = vp[eU],
          OU = function() {
            var UU = (0, fO.b)([]),
              jU = tO,
              eU = aO,
              nU = HO;

            function FU(FU) {
              var OU, pU, KU = Array.from(UU.apply(this, arguments), DO),
                TU = KU.length,
                wU = -1;
              for (const UU of FU)
                for (OU = 0, ++wU; OU < TU; ++OU)(KU[OU][wU] = [0, +nU(UU, KU[OU].key, wU, FU)]).data = UU;
              for (OU = 0, pU = (0, zO.c)(jU(KU)); OU < TU; ++OU) KU[pU[OU]].index = OU;
              return eU(KU, pU), KU
            }
            return FU.keys = function(jU) {
              return arguments.length ? (UU = "function" === typeof jU ? jU : (0, fO.b)(Array.from(jU)), FU) : UU
            }, FU.value = function(UU) {
              return arguments.length ? (nU = "function" === typeof UU ? UU : (0, fO.b)(+UU), FU) : nU
            }, FU.order = function(UU) {
              return arguments.length ? (jU = null == UU ? tO : "function" === typeof UU ? UU : (0, fO.b)(Array.from(UU)), FU) : jU
            }, FU.offset = function(UU) {
              return arguments.length ? (eU = null == UU ? aO : UU, FU) : eU
            }, FU
          }().keys(nU).value((function(UU, jU) {
            return +Ep(UU, jU, 0)
          })).order(tO).offset(FU);
        return OU(UU)
      },
      dp = function(UU, jU, eU, nU, FU, OU) {
        if (!UU) return null;
        var pU = (OU ? jU.reverse() : jU).reduce((function(UU, jU) {
          var FU, OU = null !== (FU = jU.type) && void 0 !== FU && FU.defaultProps ? Xp(Xp({}, jU.type.defaultProps), jU.props) : jU.props,
            pU = OU.stackId;
          if (OU.hide) return UU;
          var KU = OU[eU],
            TU = UU[KU] || {
              hasStack: !1,
              stackGroups: {}
            };
          if ((0, Hp.y)(pU)) {
            var wU = TU.stackGroups[pU] || {
              numericAxisId: eU,
              cateAxisId: nU,
              items: []
            };
            wU.items.push(jU), TU.hasStack = !0, TU.stackGroups[pU] = wU
          } else TU.stackGroups[(0, Hp.H)("_stackId_")] = {
            numericAxisId: eU,
            cateAxisId: nU,
            items: [jU]
          };
          return Xp(Xp({}, UU), {}, op({}, KU, TU))
        }), {});
        return Object.keys(pU).reduce((function(jU, OU) {
          var KU = pU[OU];
          if (KU.hasStack) {
            KU.stackGroups = Object.keys(KU.stackGroups).reduce((function(jU, OU) {
              var pU = KU.stackGroups[OU];
              return Xp(Xp({}, jU), {}, op({}, OU, {
                numericAxisId: eU,
                cateAxisId: nU,
                items: pU.items,
                stackedData: Pp(UU, pU.items, FU)
              }))
            }), {})
          }
          return Xp(Xp({}, jU), {}, op({}, OU, KU))
        }), {})
      },
      UK = function(UU, jU) {
        var eU = jU.realScaleType,
          nU = jU.type,
          FU = jU.tickCount,
          OU = jU.originalDomain,
          pU = jU.allowDecimals,
          KU = eU || jU.scale;
        if ("auto" !== KU && "linear" !== KU) return null;
        if (FU && "number" === nU && OU && ("auto" === OU[0] || "auto" === OU[1])) {
          var TU = UU.domain();
          if (!TU.length) return null;
          var wU = zp(TU, FU, pU);
          return UU.domain([cO()(wU), LO()(wU)]), {
            niceTicks: wU
          }
        }
        if (FU && "number" === nU) {
          var qU = UU.domain();
          return {
            niceTicks: fp(qU, FU, pU)
          }
        }
        return null
      };

    function jK(UU) {
      var jU = UU.axis,
        eU = UU.ticks,
        nU = UU.bandSize,
        FU = UU.entry,
        OU = UU.index,
        pU = UU.dataKey;
      if ("category" === jU.type) {
        if (!jU.allowDuplicatedCategory && jU.dataKey && !XO()(FU[jU.dataKey])) {
          var KU = (0, Hp.g)(eU, "value", FU[jU.dataKey]);
          if (KU) return KU.coordinate + nU / 2
        }
        return eU[OU] ? eU[OU].coordinate + nU / 2 : null
      }
      var TU = Ep(FU, XO()(pU) ? jU.dataKey : pU);
      return XO()(TU) ? null : jU.scale(TU)
    }
    var eK = function(UU) {
        var jU = UU.axis,
          eU = UU.ticks,
          nU = UU.offset,
          FU = UU.bandSize,
          OU = UU.entry,
          pU = UU.index;
        if ("category" === jU.type) return eU[pU] ? eU[pU].coordinate + nU : null;
        var KU = Ep(OU, jU.dataKey, jU.domain[pU]);
        return XO()(KU) ? null : jU.scale(KU) - FU / 2 + nU
      },
      nK = function(UU) {
        var jU = UU.numericAxis,
          eU = jU.scale.domain();
        if ("number" === jU.type) {
          var nU = Math.min(eU[0], eU[1]),
            FU = Math.max(eU[0], eU[1]);
          return nU <= 0 && FU >= 0 ? 0 : FU < 0 ? FU : nU
        }
        return eU[0]
      },
      FK = function(UU, jU) {
        var eU, nU = (null !== (eU = UU.type) && void 0 !== eU && eU.defaultProps ? Xp(Xp({}, UU.type.defaultProps), UU.props) : UU.props).stackId;
        if ((0, Hp.y)(nU)) {
          var FU = jU[nU];
          if (FU) {
            var OU = FU.items.indexOf(UU);
            return OU >= 0 ? FU.stackedData[OU] : null
          }
        }
        return null
      },
      OK = function(UU, jU, eU) {
        return Object.keys(UU).reduce((function(nU, FU) {
          var OU = UU[FU].stackedData.reduce((function(UU, nU) {
            var FU = nU.slice(jU, eU + 1).reduce((function(UU, jU) {
              return [cO()(jU.concat([UU[0]]).filter(Hp.B)), LO()(jU.concat([UU[1]]).filter(Hp.B))]
            }), [1 / 0, -1 / 0]);
            return [Math.min(UU[0], FU[0]), Math.max(UU[1], FU[1])]
          }), [1 / 0, -1 / 0]);
          return [Math.min(OU[0], nU[0]), Math.max(OU[1], nU[1])]
        }), [1 / 0, -1 / 0]).map((function(UU) {
          return UU === 1 / 0 || UU === -1 / 0 ? 0 : UU
        }))
      },
      pK = /^dataMin[\s]*-[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,
      KK = /^dataMax[\s]*\+[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,
      TK = function(UU, jU, eU) {
        if (EO()(UU)) return UU(jU, eU);
        if (!Array.isArray(UU)) return jU;
        var nU = [];
        if ((0, Hp.B)(UU[0])) nU[0] = eU ? UU[0] : Math.min(UU[0], jU[0]);
        else if (pK.test(UU[0])) {
          var FU = +pK.exec(UU[0])[1];
          nU[0] = jU[0] - FU
        } else EO()(UU[0]) ? nU[0] = UU[0](jU[0]) : nU[0] = jU[0];
        if ((0, Hp.B)(UU[1])) nU[1] = eU ? UU[1] : Math.max(UU[1], jU[1]);
        else if (KK.test(UU[1])) {
          var OU = +KK.exec(UU[1])[1];
          nU[1] = jU[1] + OU
        } else EO()(UU[1]) ? nU[1] = UU[1](jU[1]) : nU[1] = jU[1];
        return nU
      },
      wK = function(UU, jU, eU) {
        if (UU && UU.scale && UU.scale.bandwidth) {
          var nU = UU.scale.bandwidth();
          if (!eU || nU > 0) return nU
        }
        if (UU && jU && jU.length >= 2) {
          for (var FU = mO()(jU, (function(UU) {
              return UU.coordinate
            })), OU = 1 / 0, pU = 1, KU = FU.length; pU < KU; pU++) {
            var TU = FU[pU],
              wU = FU[pU - 1];
            OU = Math.min((TU.coordinate || 0) - (wU.coordinate || 0), OU)
          }
          return OU === 1 / 0 ? 0 : OU
        }
        return eU ? void 0 : 0
      },
      qK = function(UU, jU, eU) {
        return UU && UU.length ? QO()(UU, YO()(eU, "type.defaultProps.domain")) ? jU : UU : jU
      },
      uK = function(UU, jU) {
        var eU = UU.type.defaultProps ? Xp(Xp({}, UU.type.defaultProps), UU.props) : UU.props,
          nU = eU.dataKey,
          FU = eU.name,
          OU = eU.unit,
          pU = eU.formatter,
          KU = eU.tooltipType,
          TU = eU.chartType,
          wU = eU.hide;
        return Xp(Xp({}, (0, Dp.b)(UU, !1)), {}, {
          dataKey: nU,
          unit: OU,
          formatter: pU,
          name: FU || nU,
          color: rp(UU),
          value: Ep(jU, nU),
          type: KU,
          payload: jU,
          chartType: TU,
          hide: wU
        })
      }
  },
  9408: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => AU,
      f: () => uU
    });
    var nU = eU(9255);

    function FU(UU) {
      return FU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, FU(UU)
    }

    function OU(UU, jU) {
      var eU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var nU = Object.getOwnPropertySymbols(UU);
        jU && (nU = nU.filter((function(jU) {
          return Object.getOwnPropertyDescriptor(UU, jU).enumerable
        }))), eU.push.apply(eU, nU)
      }
      return eU
    }

    function pU(UU) {
      for (var jU = 1; jU < arguments.length; jU++) {
        var eU = null != arguments[jU] ? arguments[jU] : {};
        jU % 2 ? OU(Object(eU), !0).forEach((function(jU) {
          KU(UU, jU, eU[jU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(eU)) : OU(Object(eU)).forEach((function(jU) {
          Object.defineProperty(UU, jU, Object.getOwnPropertyDescriptor(eU, jU))
        }))
      }
      return UU
    }

    function KU(UU, jU, eU) {
      return (jU = function(UU) {
        var jU = function(UU, jU) {
          if ("object" != FU(UU) || !UU) return UU;
          var eU = UU[Symbol.toPrimitive];
          if (void 0 !== eU) {
            var nU = eU.call(UU, jU || "default");
            if ("object" != FU(nU)) return nU;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === jU ? String : Number)(UU)
        }(UU, "string");
        return "symbol" == FU(jU) ? jU : jU + ""
      }(jU)) in UU ? Object.defineProperty(UU, jU, {
        value: eU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[jU] = eU, UU
    }
    var TU = {
        widthCache: {},
        cacheCount: 0
      },
      wU = {
        position: "absolute",
        top: "-20000px",
        left: 0,
        padding: 0,
        margin: 0,
        border: "none",
        whiteSpace: "pre"
      },
      qU = "recharts_measurement_span";
    var uU = function(UU) {
        var jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (void 0 === UU || null === UU || nU.b.isSsr) return {
          width: 0,
          height: 0
        };
        var eU = function(UU) {
            var jU = pU({}, UU);
            return Object.keys(jU).forEach((function(UU) {
              jU[UU] || delete jU[UU]
            })), jU
          }(jU),
          FU = JSON.stringify({
            text: UU,
            copyStyle: eU
          });
        if (TU.widthCache[FU]) return TU.widthCache[FU];
        try {
          var OU = document.getElementById(qU);
          OU || ((OU = document.createElement("span")).setAttribute("id", qU), OU.setAttribute("aria-hidden", "true"), document.body.appendChild(OU));
          var KU = pU(pU({}, wU), eU);
          Object.assign(OU.style, KU), OU.textContent = "".concat(UU);
          var uU = OU.getBoundingClientRect(),
            AU = {
              width: uU.width,
              height: uU.height
            };
          return TU.widthCache[FU] = AU, ++TU.cacheCount > 2e3 && (TU.cacheCount = 0, TU.widthCache = {}), AU
        } catch (lU) {
          return {
            width: 0,
            height: 0
          }
        }
      },
      AU = function(UU) {
        return {
          top: UU.top + window.scrollY - document.documentElement.clientTop,
          left: UU.left + window.scrollX - document.documentElement.clientLeft
        }
      }
  },
  8368: (UU, jU, eU) => {
    eU.d(jU, {
      B: () => WU,
      D: () => JU,
      E: () => lU,
      H: () => tU,
      e: () => NU,
      g: () => SU,
      k: () => DU,
      n: () => cU,
      p: () => HU,
      q: () => RU,
      r: () => LU,
      v: () => aU,
      y: () => zU
    });
    var nU = eU(8371),
      FU = eU.n(nU),
      OU = eU(8378),
      pU = eU.n(OU),
      KU = eU(8392),
      TU = eU.n(KU),
      wU = eU(8385),
      qU = eU.n(wU),
      uU = eU(8643),
      AU = eU.n(uU),
      lU = function(UU) {
        return 0 === UU ? 0 : UU > 0 ? 1 : -1
      },
      JU = function(UU) {
        return FU()(UU) && UU.indexOf("%") === UU.length - 1
      },
      WU = function(UU) {
        return qU()(UU) && !pU()(UU)
      },
      aU = function(UU) {
        return AU()(UU)
      },
      zU = function(UU) {
        return WU(UU) || FU()(UU)
      },
      fU = 0,
      tU = function(UU) {
        var jU = ++fU;
        return "".concat(UU || "").concat(jU)
      },
      HU = function(UU, jU) {
        var eU, nU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          OU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (!WU(UU) && !FU()(UU)) return nU;
        if (JU(UU)) {
          var KU = UU.indexOf("%");
          eU = jU * parseFloat(UU.slice(0, KU)) / 100
        } else eU = +UU;
        return pU()(eU) && (eU = nU), OU && eU > jU && (eU = jU), eU
      },
      DU = function(UU) {
        if (!UU) return null;
        var jU = Object.keys(UU);
        return jU && jU.length ? UU[jU[0]] : null
      },
      RU = function(UU) {
        if (!Array.isArray(UU)) return !1;
        for (var jU = UU.length, eU = {}, nU = 0; nU < jU; nU++) {
          if (eU[UU[nU]]) return !0;
          eU[UU[nU]] = !0
        }
        return !1
      },
      LU = function(UU, jU) {
        return WU(UU) && WU(jU) ? function(eU) {
          return UU + eU * (jU - UU)
        } : function() {
          return jU
        }
      };

    function SU(UU, jU, eU) {
      return UU && UU.length ? UU.find((function(UU) {
        return UU && ("function" === typeof jU ? jU(UU) : TU()(UU, jU)) === eU
      })) : null
    }
    var cU = function(UU) {
        if (!UU || !UU.length) return null;
        for (var jU = UU.length, eU = 0, nU = 0, FU = 0, OU = 0, pU = 1 / 0, KU = -1 / 0, TU = 0, wU = 0, qU = 0; qU < jU; qU++) eU += TU = UU[qU].cx || 0, nU += wU = UU[qU].cy || 0, FU += TU * wU, OU += TU * TU, pU = Math.min(pU, TU), KU = Math.max(KU, TU);
        var uU = jU * OU !== eU * eU ? (jU * FU - eU * nU) / (jU * OU - eU * eU) : 0;
        return {
          xmin: pU,
          xmax: KU,
          a: uU,
          b: (nU - uU * eU) / jU
        }
      },
      NU = function(UU, jU) {
        return WU(UU) && WU(jU) ? UU - jU : FU()(UU) && FU()(jU) ? UU.localeCompare(jU) : UU instanceof Date && jU instanceof Date ? UU.getTime() - jU.getTime() : String(UU).localeCompare(String(jU))
      }
  },
  9255: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => nU
    });
    var nU = {
      isSsr: !("undefined" !== typeof window && window.document && window.document.createElement && window.setTimeout),
      get: function(UU) {
        return nU[UU]
      },
      set: function(UU, jU) {
        if ("string" === typeof UU) nU[UU] = jU;
        else {
          var eU = Object.keys(UU);
          eU && eU.length && eU.forEach((function(jU) {
            nU[jU] = UU[jU]
          }))
        }
      }
    }
  },
  9517: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => nU
    });
    var nU = function(UU, jU) {
      var eU = UU.alwaysShow,
        nU = UU.ifOverflow;
      return eU && (nU = "extendDomain"), nU === jU
    }
  },
  8651: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => nU
    });
    var nU = function(UU, jU) {
      for (var eU = arguments.length, nU = new Array(eU > 2 ? eU - 2 : 0), FU = 2; FU < eU; FU++) nU[FU - 2] = arguments[FU]
    }
  },
  9515: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => KU,
      f: () => AU,
      g: () => wU
    });
    eU(8643), eU(70), eU(8476);

    function nU(UU) {
      return nU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, nU(UU)
    }

    function FU(UU, jU) {
      var eU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var nU = Object.getOwnPropertySymbols(UU);
        jU && (nU = nU.filter((function(jU) {
          return Object.getOwnPropertyDescriptor(UU, jU).enumerable
        }))), eU.push.apply(eU, nU)
      }
      return eU
    }

    function OU(UU) {
      for (var jU = 1; jU < arguments.length; jU++) {
        var eU = null != arguments[jU] ? arguments[jU] : {};
        jU % 2 ? FU(Object(eU), !0).forEach((function(jU) {
          pU(UU, jU, eU[jU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(eU)) : FU(Object(eU)).forEach((function(jU) {
          Object.defineProperty(UU, jU, Object.getOwnPropertyDescriptor(eU, jU))
        }))
      }
      return UU
    }

    function pU(UU, jU, eU) {
      return (jU = function(UU) {
        var jU = function(UU, jU) {
          if ("object" != nU(UU) || !UU) return UU;
          var eU = UU[Symbol.toPrimitive];
          if (void 0 !== eU) {
            var FU = eU.call(UU, jU || "default");
            if ("object" != nU(FU)) return FU;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === jU ? String : Number)(UU)
        }(UU, "string");
        return "symbol" == nU(jU) ? jU : jU + ""
      }(jU)) in UU ? Object.defineProperty(UU, jU, {
        value: eU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[jU] = eU, UU
    }
    var KU = Math.PI / 180,
      TU = function(UU) {
        return 180 * UU / Math.PI
      },
      wU = function(UU, jU, eU, nU) {
        return {
          x: UU + Math.cos(-KU * nU) * eU,
          y: jU + Math.sin(-KU * nU) * eU
        }
      },
      qU = function(UU, jU) {
        var eU = UU.x,
          nU = UU.y,
          FU = jU.cx,
          OU = jU.cy,
          pU = function(UU, jU) {
            var eU = UU.x,
              nU = UU.y,
              FU = jU.x,
              OU = jU.y;
            return Math.sqrt(Math.pow(eU - FU, 2) + Math.pow(nU - OU, 2))
          }({
            x: eU,
            y: nU
          }, {
            x: FU,
            y: OU
          });
        if (pU <= 0) return {
          radius: pU
        };
        var KU = (eU - FU) / pU,
          wU = Math.acos(KU);
        return nU > OU && (wU = 2 * Math.PI - wU), {
          radius: pU,
          angle: TU(wU),
          angleInRadian: wU
        }
      },
      uU = function(UU, jU) {
        var eU = jU.startAngle,
          nU = jU.endAngle,
          FU = Math.floor(eU / 360),
          OU = Math.floor(nU / 360);
        return UU + 360 * Math.min(FU, OU)
      },
      AU = function(UU, jU) {
        var eU = UU.x,
          nU = UU.y,
          FU = qU({
            x: eU,
            y: nU
          }, jU),
          pU = FU.radius,
          KU = FU.angle,
          TU = jU.innerRadius,
          wU = jU.outerRadius;
        if (pU < TU || pU > wU) return !1;
        if (0 === pU) return !0;
        var AU, lU = function(UU) {
            var jU = UU.startAngle,
              eU = UU.endAngle,
              nU = Math.floor(jU / 360),
              FU = Math.floor(eU / 360),
              OU = Math.min(nU, FU);
            return {
              startAngle: jU - 360 * OU,
              endAngle: eU - 360 * OU
            }
          }(jU),
          JU = lU.startAngle,
          WU = lU.endAngle,
          aU = KU;
        if (JU <= WU) {
          for (; aU > WU;) aU -= 360;
          for (; aU < JU;) aU += 360;
          AU = aU >= JU && aU <= WU
        } else {
          for (; aU > JU;) aU -= 360;
          for (; aU < WU;) aU += 360;
          AU = aU >= WU && aU <= JU
        }
        return AU ? OU(OU({}, jU), {}, {
          radius: pU,
          angle: uU(aU, jU)
        }) : null
      }
  },
  8654: (UU, jU, eU) => {
    eU.d(jU, {
      C: () => EU,
      b: () => YU,
      f: () => XU,
      i: () => oU,
      l: () => LU,
      n: () => VU,
      r: () => rU,
      t: () => IU,
      w: () => yU,
      z: () => hU
    });
    var nU = eU(8392),
      FU = eU.n(nU),
      OU = eU(8643),
      pU = eU.n(OU),
      KU = eU(8371),
      TU = eU.n(KU),
      wU = eU(8476),
      qU = eU.n(wU),
      uU = eU(8303),
      AU = eU.n(uU),
      lU = eU(70),
      JU = eU(8663),
      WU = eU(8368),
      aU = eU(8674),
      zU = eU(8676),
      fU = ["children"],
      tU = ["children"];

    function HU(UU, jU) {
      if (null == UU) return {};
      var eU, nU, FU = function(UU, jU) {
        if (null == UU) return {};
        var eU = {};
        for (var nU in UU)
          if (Object.prototype.hasOwnProperty.call(UU, nU)) {
            if (jU.indexOf(nU) >= 0) continue;
            eU[nU] = UU[nU]
          } return eU
      }(UU, jU);
      if (Object.getOwnPropertySymbols) {
        var OU = Object.getOwnPropertySymbols(UU);
        for (nU = 0; nU < OU.length; nU++) eU = OU[nU], jU.indexOf(eU) >= 0 || Object.prototype.propertyIsEnumerable.call(UU, eU) && (FU[eU] = UU[eU])
      }
      return FU
    }

    function DU(UU) {
      return DU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, DU(UU)
    }
    var RU = {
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
      LU = function(UU) {
        return "string" === typeof UU ? UU : UU ? UU.displayName || UU.name || "Component" : ""
      },
      SU = null,
      cU = null,
      NU = function UU(jU) {
        if (jU === SU && Array.isArray(cU)) return cU;
        var eU = [];
        return lU.Children.forEach(jU, (function(jU) {
          pU()(jU) || ((0, JU.isFragment)(jU) ? eU = eU.concat(UU(jU.props.children)) : eU.push(jU))
        })), cU = eU, SU = jU, eU
      };

    function XU(UU, jU) {
      var eU = [],
        nU = [];
      return nU = Array.isArray(jU) ? jU.map((function(UU) {
        return LU(UU)
      })) : [LU(jU)], NU(UU).forEach((function(UU) {
        var jU = FU()(UU, "type.displayName") || FU()(UU, "type.name"); - 1 !== nU.indexOf(jU) && eU.push(UU)
      })), eU
    }

    function oU(UU, jU) {
      var eU = XU(UU, jU);
      return eU && eU[0]
    }
    var EU = function(UU) {
        if (!UU || !UU.props) return !1;
        var jU = UU.props,
          eU = jU.width,
          nU = jU.height;
        return !(!(0, WU.B)(eU) || eU <= 0 || !(0, WU.B)(nU) || nU <= 0)
      },
      BU = ["a", "altGlyph", "altGlyphDef", "altGlyphItem", "animate", "animateColor", "animateMotion", "animateTransform", "circle", "clipPath", "color-profile", "cursor", "defs", "desc", "ellipse", "feBlend", "feColormatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence", "filter", "font", "font-face", "font-face-format", "font-face-name", "font-face-url", "foreignObject", "g", "glyph", "glyphRef", "hkern", "image", "line", "lineGradient", "marker", "mask", "metadata", "missing-glyph", "mpath", "path", "pattern", "polygon", "polyline", "radialGradient", "rect", "script", "set", "stop", "style", "svg", "switch", "symbol", "text", "textPath", "title", "tref", "tspan", "use", "view", "vkern"],
      ZU = function(UU) {
        return UU && UU.type && TU()(UU.type) && BU.indexOf(UU.type) >= 0
      },
      rU = function(UU) {
        return UU && "object" === DU(UU) && "clipDot" in UU
      },
      YU = function(UU, jU, eU) {
        if (!UU || "function" === typeof UU || "boolean" === typeof UU) return null;
        var nU = UU;
        if ((0, lU.isValidElement)(UU) && (nU = UU.props), !AU()(nU)) return null;
        var FU = {};
        return Object.keys(nU).forEach((function(UU) {
          var OU;
          (function(UU, jU, eU, nU) {
            var FU, OU = null !== (FU = null === zU.f || void 0 === zU.f ? void 0 : zU.f[nU]) && void 0 !== FU ? FU : [];
            return jU.startsWith("data-") || !qU()(UU) && (nU && OU.includes(jU) || zU.i.includes(jU)) || eU && zU.b.includes(jU)
          })(null === (OU = nU) || void 0 === OU ? void 0 : OU[UU], UU, jU, eU) && (FU[UU] = nU[UU])
        })), FU
      },
      IU = function UU(jU, eU) {
        if (jU === eU) return !0;
        var nU = lU.Children.count(jU);
        if (nU !== lU.Children.count(eU)) return !1;
        if (0 === nU) return !0;
        if (1 === nU) return GU(Array.isArray(jU) ? jU[0] : jU, Array.isArray(eU) ? eU[0] : eU);
        for (var FU = 0; FU < nU; FU++) {
          var OU = jU[FU],
            pU = eU[FU];
          if (Array.isArray(OU) || Array.isArray(pU)) {
            if (!UU(OU, pU)) return !1
          } else if (!GU(OU, pU)) return !1
        }
        return !0
      },
      GU = function(UU, jU) {
        if (pU()(UU) && pU()(jU)) return !0;
        if (!pU()(UU) && !pU()(jU)) {
          var eU = UU.props || {},
            nU = eU.children,
            FU = HU(eU, fU),
            OU = jU.props || {},
            KU = OU.children,
            TU = HU(OU, tU);
          return nU && KU ? (0, aU.c)(FU, TU) && IU(nU, KU) : !nU && !KU && (0, aU.c)(FU, TU)
        }
        return !1
      },
      hU = function(UU, jU) {
        var eU = [],
          nU = {};
        return NU(UU).forEach((function(UU, FU) {
          if (ZU(UU)) eU.push(UU);
          else if (UU) {
            var OU = LU(UU.type),
              pU = jU[OU] || {},
              KU = pU.handler,
              TU = pU.once;
            if (KU && (!TU || !nU[OU])) {
              var wU = KU(UU, OU, FU);
              eU.push(wU), nU[OU] = !0
            }
          }
        })), eU
      },
      VU = function(UU) {
        var jU = UU && UU.type;
        return jU && RU[jU] ? RU[jU] : null
      },
      yU = function(UU, jU) {
        return NU(jU).indexOf(UU)
      }
  },
  8674: (UU, jU, eU) => {
    function nU(UU, jU) {
      for (var eU in UU)
        if ({}.hasOwnProperty.call(UU, eU) && (!{}.hasOwnProperty.call(jU, eU) || UU[eU] !== jU[eU])) return !1;
      for (var nU in jU)
        if ({}.hasOwnProperty.call(jU, nU) && !{}.hasOwnProperty.call(UU, nU)) return !1;
      return !0
    }
    eU.d(jU, {
      c: () => nU
    })
  },
  9501: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => qU
    });
    var nU = eU(9317),
      FU = eU(9417),
      OU = eU(8654);

    function pU(UU) {
      return pU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, pU(UU)
    }

    function KU(UU, jU) {
      var eU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var nU = Object.getOwnPropertySymbols(UU);
        jU && (nU = nU.filter((function(jU) {
          return Object.getOwnPropertyDescriptor(UU, jU).enumerable
        }))), eU.push.apply(eU, nU)
      }
      return eU
    }

    function TU(UU) {
      for (var jU = 1; jU < arguments.length; jU++) {
        var eU = null != arguments[jU] ? arguments[jU] : {};
        jU % 2 ? KU(Object(eU), !0).forEach((function(jU) {
          wU(UU, jU, eU[jU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(eU)) : KU(Object(eU)).forEach((function(jU) {
          Object.defineProperty(UU, jU, Object.getOwnPropertyDescriptor(eU, jU))
        }))
      }
      return UU
    }

    function wU(UU, jU, eU) {
      return (jU = function(UU) {
        var jU = function(UU, jU) {
          if ("object" != pU(UU) || !UU) return UU;
          var eU = UU[Symbol.toPrimitive];
          if (void 0 !== eU) {
            var nU = eU.call(UU, jU || "default");
            if ("object" != pU(nU)) return nU;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === jU ? String : Number)(UU)
        }(UU, "string");
        return "symbol" == pU(jU) ? jU : jU + ""
      }(jU)) in UU ? Object.defineProperty(UU, jU, {
        value: eU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[jU] = eU, UU
    }
    var qU = function(UU) {
      var jU = UU.children,
        eU = UU.formattedGraphicalItems,
        pU = UU.legendWidth,
        KU = UU.legendContent,
        wU = (0, OU.i)(jU, nU.e);
      if (!wU) return null;
      var qU, uU = nU.e.defaultProps,
        AU = void 0 !== uU ? TU(TU({}, uU), wU.props) : {};
      return qU = wU.props && wU.props.payload ? wU.props && wU.props.payload : "children" === KU ? (eU || []).reduce((function(UU, jU) {
        var eU = jU.item,
          nU = jU.props,
          FU = nU.sectors || nU.data || [];
        return UU.concat(FU.map((function(UU) {
          return {
            type: wU.props.iconType || eU.props.legendType,
            value: UU.name,
            color: UU.fill,
            payload: UU
          }
        })))
      }), []) : (eU || []).map((function(UU) {
        var jU = UU.item,
          eU = jU.type.defaultProps,
          nU = void 0 !== eU ? TU(TU({}, eU), jU.props) : {},
          OU = nU.dataKey,
          pU = nU.name,
          KU = nU.legendType;
        return {
          inactive: nU.hide,
          dataKey: OU,
          type: AU.iconType || KU || "square",
          color: (0, FU.O)(jU),
          value: pU || OU,
          payload: nU
        }
      })), TU(TU(TU({}, AU), nU.e.getWithHeight(wU, pU)), {}, {
        payload: qU,
        item: wU
      })
    }
  },
  9259: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => KU
    });
    var nU = eU(9266),
      FU = eU.n(nU),
      OU = eU(8476),
      pU = eU.n(OU);

    function KU(UU, jU, eU) {
      return !0 === jU ? FU()(UU, eU) : pU()(jU) ? FU()(UU, jU) : UU
    }
  },
  8676: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => qU,
      f: () => wU,
      i: () => KU,
      j: () => uU,
      n: () => AU
    });
    var nU = eU(70),
      FU = eU(8303),
      OU = eU.n(FU);

    function pU(UU) {
      return pU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, pU(UU)
    }
    var KU = ["aria-activedescendant", "aria-atomic", "aria-autocomplete", "aria-busy", "aria-checked", "aria-colcount", "aria-colindex", "aria-colspan", "aria-controls", "aria-current", "aria-describedby", "aria-details", "aria-disabled", "aria-errormessage", "aria-expanded", "aria-flowto", "aria-haspopup", "aria-hidden", "aria-invalid", "aria-keyshortcuts", "aria-label", "aria-labelledby", "aria-level", "aria-live", "aria-modal", "aria-multiline", "aria-multiselectable", "aria-orientation", "aria-owns", "aria-placeholder", "aria-posinset", "aria-pressed", "aria-readonly", "aria-relevant", "aria-required", "aria-roledescription", "aria-rowcount", "aria-rowindex", "aria-rowspan", "aria-selected", "aria-setsize", "aria-sort", "aria-valuemax", "aria-valuemin", "aria-valuenow", "aria-valuetext", "className", "color", "height", "id", "lang", "max", "media", "method", "min", "name", "style", "target", "width", "role", "tabIndex", "accentHeight", "accumulate", "additive", "alignmentBaseline", "allowReorder", "alphabetic", "amplitude", "arabicForm", "ascent", "attributeName", "attributeType", "autoReverse", "azimuth", "baseFrequency", "baselineShift", "baseProfile", "bbox", "Bu", "bias", "by", "calcMode", "capHeight", "clip", "clipPath", "clipPathUnits", "clipRule", "colorInterpolation", "colorInterpolationFilters", "colorProfile", "colorRendering", "contentScriptType", "contentStyleType", "cursor", "cx", "cy", "d", "decelerate", "descent", "diffuseConstant", "direction", "display", "divisor", "dominantBaseline", "dur", "dx", "dy", "edgeMode", "elevation", "enableBackground", "end", "exponent", "externalResourcesRequired", "fill", "fillOpacity", "fillRule", "filter", "filterRes", "filterUnits", "floodColor", "floodOpacity", "focusable", "fontFamily", "fontSize", "fontSizeAdjust", "fontStretch", "fontStyle", "fontVariant", "fontWeight", "format", "from", "fx", "fy", "g1", "g2", "glyphName", "glyphOrientationHorizontal", "glyphOrientationVertical", "glyphRef", "gradientTransform", "gradientUnits", "hanging", "horizAdvX", "horizOriginX", "href", "ideographic", "imageRendering", "in2", "in", "intercept", "k1", "k2", "k3", "k4", "k", "kernelMatrix", "kernelUnitLength", "kerning", "keyPoints", "keySplines", "keyTimes", "lengthAdjust", "letterSpacing", "lightingColor", "limitingConeAngle", "local", "markerEnd", "markerHeight", "markerMid", "markerStart", "markerUnits", "markerWidth", "mask", "maskContentUnits", "maskUnits", "mathematical", "mode", "numOctaves", "offset", "opacity", "operator", "order", "orient", "orientation", "origin", "overflow", "overlinePosition", "overlineThickness", "paintOrder", "panose1", "pathLength", "patternContentUnits", "patternTransform", "patternUnits", "pointerEvents", "pointsAtX", "pointsAtY", "pointsAtZ", "preserveAlpha", "preserveAspectRatio", "primitiveUnits", "r", "radius", "refX", "refY", "renderingIntent", "repeatCount", "repeatDur", "requiredExtensions", "requiredFeatures", "restart", "result", "rotate", "rx", "ry", "seed", "shapeRendering", "slope", "spacing", "specularConstant", "specularExponent", "speed", "spreadMethod", "startOffset", "stdDeviation", "stemh", "stemv", "stitchTiles", "stopColor", "stopOpacity", "strikethroughPosition", "strikethroughThickness", "string", "stroke", "strokeDasharray", "strokeDashoffset", "strokeLinecap", "strokeLinejoin", "strokeMiterlimit", "strokeOpacity", "strokeWidth", "surfaceScale", "systemLanguage", "tableValues", "targetX", "targetY", "textAnchor", "textDecoration", "textLength", "textRendering", "to", "transform", "u1", "u2", "underlinePosition", "underlineThickness", "unicode", "unicodeBidi", "unicodeRange", "unitsPerEm", "vAlphabetic", "values", "vectorEffect", "version", "vertAdvY", "vertOriginX", "vertOriginY", "vHanging", "vIdeographic", "viewTarget", "visibility", "vMathematical", "widths", "wordSpacing", "writingMode", "x1", "x2", "x", "xChannelSelector", "xHeight", "xlinkActuate", "xlinkArcrole", "xlinkHref", "xlinkRole", "xlinkShow", "xlinkTitle", "xlinkType", "xmlBase", "xmlLang", "xmlns", "xmlnsXlink", "xmlSpace", "y1", "y2", "y", "yChannelSelector", "z", "zoomAndPan", "ref", "key", "angle"],
      TU = ["points", "pathLength"],
      wU = {
        svg: ["viewBox", "children"],
        polygon: TU,
        polyline: TU
      },
      qU = ["dangerouslySetInnerHTML", "onCopy", "onCopyCapture", "onCut", "onCutCapture", "onPaste", "onPasteCapture", "onCompositionEnd", "onCompositionEndCapture", "onCompositionStart", "onCompositionStartCapture", "onCompositionUpdate", "onCompositionUpdateCapture", "onFocus", "onFocusCapture", "onBlur", "onBlurCapture", "onChange", "onChangeCapture", "onBeforeInput", "onBeforeInputCapture", "onInput", "onInputCapture", "onReset", "onResetCapture", "onSubmit", "onSubmitCapture", "onInvalid", "onInvalidCapture", "onLoad", "onLoadCapture", "onError", "onErrorCapture", "onKeyDown", "onKeyDownCapture", "onKeyPress", "onKeyPressCapture", "onKeyUp", "onKeyUpCapture", "onAbort", "onAbortCapture", "onCanPlay", "onCanPlayCapture", "onCanPlayThrough", "onCanPlayThroughCapture", "onDurationChange", "onDurationChangeCapture", "onEmptied", "onEmptiedCapture", "onEncrypted", "onEncryptedCapture", "onEnded", "onEndedCapture", "onLoadedData", "onLoadedDataCapture", "onLoadedMetadata", "onLoadedMetadataCapture", "onLoadStart", "onLoadStartCapture", "onPause", "onPauseCapture", "onPlay", "onPlayCapture", "onPlaying", "onPlayingCapture", "onProgress", "onProgressCapture", "onRateChange", "onRateChangeCapture", "onSeeked", "onSeekedCapture", "onSeeking", "onSeekingCapture", "onStalled", "onStalledCapture", "onSuspend", "onSuspendCapture", "onTimeUpdate", "onTimeUpdateCapture", "onVolumeChange", "onVolumeChangeCapture", "onWaiting", "onWaitingCapture", "onAuxClick", "onAuxClickCapture", "onClick", "onClickCapture", "onContextMenu", "onContextMenuCapture", "onDoubleClick", "onDoubleClickCapture", "onDrag", "onDragCapture", "onDragEnd", "onDragEndCapture", "onDragEnter", "onDragEnterCapture", "onDragExit", "onDragExitCapture", "onDragLeave", "onDragLeaveCapture", "onDragOver", "onDragOverCapture", "onDragStart", "onDragStartCapture", "onDrop", "onDropCapture", "onMouseDown", "onMouseDownCapture", "onMouseEnter", "onMouseLeave", "onMouseMove", "onMouseMoveCapture", "onMouseOut", "onMouseOutCapture", "onMouseOver", "onMouseOverCapture", "onMouseUp", "onMouseUpCapture", "onSelect", "onSelectCapture", "onTouchCancel", "onTouchCancelCapture", "onTouchEnd", "onTouchEndCapture", "onTouchMove", "onTouchMoveCapture", "onTouchStart", "onTouchStartCapture", "onPointerDown", "onPointerDownCapture", "onPointerMove", "onPointerMoveCapture", "onPointerUp", "onPointerUpCapture", "onPointerCancel", "onPointerCancelCapture", "onPointerEnter", "onPointerEnterCapture", "onPointerLeave", "onPointerLeaveCapture", "onPointerOver", "onPointerOverCapture", "onPointerOut", "onPointerOutCapture", "onGotPointerCapture", "onGotPointerCaptureCapture", "onLostPointerCapture", "onLostPointerCaptureCapture", "onScroll", "onScrollCapture", "onWheel", "onWheelCapture", "onAnimationStart", "onAnimationStartCapture", "onAnimationEnd", "onAnimationEndCapture", "onAnimationIteration", "onAnimationIterationCapture", "onTransitionEnd", "onTransitionEndCapture"],
      uU = function(UU, jU) {
        if (!UU || "function" === typeof UU || "boolean" === typeof UU) return null;
        var eU = UU;
        if ((0, nU.isValidElement)(UU) && (eU = UU.props), !OU()(eU)) return null;
        var FU = {};
        return Object.keys(eU).forEach((function(UU) {
          qU.includes(UU) && (FU[UU] = jU || function(jU) {
            return eU[UU](eU, jU)
          })
        })), FU
      },
      AU = function(UU, jU, eU) {
        if (!OU()(UU) || "object" !== pU(UU)) return null;
        var nU = null;
        return Object.keys(UU).forEach((function(FU) {
          var OU = UU[FU];
          qU.includes(FU) && "function" === typeof OU && (nU || (nU = {}), nU[FU] = function(UU, jU, eU) {
            return function(nU) {
              return UU(jU, eU, nU), null
            }
          }(OU, jU, eU))
        })), nU
      }
  },
  8670: (UU, jU) => {
    var eU, nU = Symbol.for("react.element"),
      FU = Symbol.for("react.portal"),
      OU = Symbol.for("react.fragment"),
      pU = Symbol.for("react.strict_mode"),
      KU = Symbol.for("react.profiler"),
      TU = Symbol.for("react.provider"),
      wU = Symbol.for("react.context"),
      qU = Symbol.for("react.server_context"),
      uU = Symbol.for("react.forward_ref"),
      AU = Symbol.for("react.suspense"),
      lU = Symbol.for("react.suspense_list"),
      JU = Symbol.for("react.memo"),
      WU = Symbol.for("react.lazy"),
      aU = Symbol.for("react.offscreen");

    function zU(UU) {
      if ("object" === typeof UU && null !== UU) {
        var jU = UU.$$typeof;
        switch (jU) {
          case nU:
            switch (UU = UU.type) {
              case OU:
              case KU:
              case pU:
              case AU:
              case lU:
                return UU;
              default:
                switch (UU = UU && UU.$$typeof) {
                  case qU:
                  case wU:
                  case uU:
                  case WU:
                  case JU:
                  case TU:
                    return UU;
                  default:
                    return jU
                }
            }
          case FU:
            return jU
        }
      }
    }
    eU = Symbol.for("react.module.reference"), jU.isFragment = function(UU) {
      return zU(UU) === OU
    }
  },
  8663: (UU, jU, eU) => {
    UU.exports = eU(8670)
  },
  8283: (UU, jU, eU) => {
    function nU(UU) {
      var jU, eU, FU = "";
      if ("string" == typeof UU || "number" == typeof UU) FU += UU;
      else if ("object" == typeof UU)
        if (Array.isArray(UU)) {
          var OU = UU.length;
          for (jU = 0; jU < OU; jU++) UU[jU] && (eU = nU(UU[jU])) && (FU && (FU += " "), FU += eU)
        } else
          for (eU in UU) UU[eU] && (FU && (FU += " "), FU += eU);
      return FU
    }
    eU.d(jU, {
      e: () => FU
    });
    const FU = function() {
      for (var UU, jU, eU = 0, FU = "", OU = arguments.length; eU < OU; eU++)(UU = arguments[eU]) && (jU = nU(UU)) && (FU && (FU += " "), FU += jU);
      return FU
    }
  },
  9425: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => OU,
      g: () => KU
    });
    var nU = eU(9430),
      FU = eU(9438);

    function OU() {
      var UU, jU, eU = (0, FU.c)().unknown(void 0),
        pU = eU.domain,
        KU = eU.range,
        TU = 0,
        wU = 1,
        qU = !1,
        uU = 0,
        AU = 0,
        lU = .5;

      function JU() {
        var eU = pU().length,
          nU = wU < TU,
          FU = nU ? wU : TU,
          OU = nU ? TU : wU;
        UU = (OU - FU) / Math.max(1, eU - uU + 2 * AU), qU && (UU = Math.floor(UU)), FU += (OU - FU - UU * (eU - uU)) * lU, jU = UU * (1 - uU), qU && (FU = Math.round(FU), jU = Math.round(jU));
        var JU = function(UU, jU, eU) {
          UU = +UU, jU = +jU, eU = (FU = arguments.length) < 2 ? (jU = UU, UU = 0, 1) : FU < 3 ? 1 : +eU;
          for (var nU = -1, FU = 0 | Math.max(0, Math.ceil((jU - UU) / eU)), OU = new Array(FU); ++nU < FU;) OU[nU] = UU + nU * eU;
          return OU
        }(eU).map((function(jU) {
          return FU + UU * jU
        }));
        return KU(nU ? JU.reverse() : JU)
      }
      return delete eU.unknown, eU.domain = function(UU) {
        return arguments.length ? (pU(UU), JU()) : pU()
      }, eU.range = function(UU) {
        return arguments.length ? ([TU, wU] = UU, TU = +TU, wU = +wU, JU()) : [TU, wU]
      }, eU.rangeRound = function(UU) {
        return [TU, wU] = UU, TU = +TU, wU = +wU, qU = !0, JU()
      }, eU.bandwidth = function() {
        return jU
      }, eU.step = function() {
        return UU
      }, eU.round = function(UU) {
        return arguments.length ? (qU = !!UU, JU()) : qU
      }, eU.padding = function(UU) {
        return arguments.length ? (uU = Math.min(1, AU = +UU), JU()) : uU
      }, eU.paddingInner = function(UU) {
        return arguments.length ? (uU = Math.min(1, UU), JU()) : uU
      }, eU.paddingOuter = function(UU) {
        return arguments.length ? (AU = +UU, JU()) : AU
      }, eU.align = function(UU) {
        return arguments.length ? (lU = Math.max(0, Math.min(1, UU)), JU()) : lU
      }, eU.copy = function() {
        return OU(pU(), [TU, wU]).round(qU).paddingInner(uU).paddingOuter(AU).align(lU)
      }, nU.g.apply(JU(), arguments)
    }

    function pU(UU) {
      var jU = UU.copy;
      return UU.padding = UU.paddingOuter, delete UU.paddingInner, delete UU.paddingOuter, UU.copy = function() {
        return pU(jU())
      }, UU
    }

    function KU() {
      return pU(OU.apply(null, arguments).paddingInner(1))
    }
  },
  9430: (UU, jU, eU) => {
    function nU(UU, jU) {
      switch (arguments.length) {
        case 0:
          break;
        case 1:
          this.range(UU);
          break;
        default:
          this.range(jU).domain(UU)
      }
      return this
    }

    function FU(UU, jU) {
      switch (arguments.length) {
        case 0:
          break;
        case 1:
          "function" === typeof UU ? this.interpolator(UU) : this.range(UU);
          break;
        default:
          this.domain(UU), "function" === typeof jU ? this.interpolator(jU) : this.range(jU)
      }
      return this
    }
    eU.d(jU, {
      d: () => FU,
      g: () => nU
    })
  },
  9438: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => qU,
      d: () => wU
    });
    class nU extends Map {
      constructor(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KU;
        if (super(), Object.defineProperties(this, {
            _intern: {
              value: new Map
            },
            _key: {
              value: jU
            }
          }), null != UU)
          for (const [eU, nU] of UU) this.set(eU, nU)
      }
      get(UU) {
        return super.get(FU(this, UU))
      }
      has(UU) {
        return super.has(FU(this, UU))
      }
      set(UU, jU) {
        return super.set(OU(this, UU), jU)
      }
      delete(UU) {
        return super.delete(pU(this, UU))
      }
    }
    Set;

    function FU(UU, jU) {
      let {
        _intern: eU,
        _key: nU
      } = UU;
      const FU = nU(jU);
      return eU.has(FU) ? eU.get(FU) : jU
    }

    function OU(UU, jU) {
      let {
        _intern: eU,
        _key: nU
      } = UU;
      const FU = nU(jU);
      return eU.has(FU) ? eU.get(FU) : (eU.set(FU, jU), jU)
    }

    function pU(UU, jU) {
      let {
        _intern: eU,
        _key: nU
      } = UU;
      const FU = nU(jU);
      return eU.has(FU) && (jU = eU.get(FU), eU.delete(FU)), jU
    }

    function KU(UU) {
      return null !== UU && "object" === typeof UU ? UU.valueOf() : UU
    }
    var TU = eU(9430);
    const wU = Symbol("implicit");

    function qU() {
      var UU = new nU,
        jU = [],
        eU = [],
        FU = wU;

      function OU(nU) {
        let OU = UU.get(nU);
        if (void 0 === OU) {
          if (FU !== wU) return FU;
          UU.set(nU, OU = jU.push(nU) - 1)
        }
        return eU[OU % eU.length]
      }
      return OU.domain = function(eU) {
        if (!arguments.length) return jU.slice();
        jU = [], UU = new nU;
        for (const nU of eU) UU.has(nU) || UU.set(nU, jU.push(nU) - 1);
        return OU
      }, OU.range = function(UU) {
        return arguments.length ? (eU = Array.from(UU), OU) : eU.slice()
      }, OU.unknown = function(UU) {
        return arguments.length ? (FU = UU, OU) : FU
      }, OU.copy = function() {
        return qU(jU, eU).unknown(FU)
      }, TU.g.apply(OU, arguments), OU
    }
  },
  9505: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => nU
    });
    Array.prototype.slice;

    function nU(UU) {
      return "object" === typeof UU && "length" in UU ? UU : Array.from(UU)
    }
  },
  9372: (UU, jU, eU) => {
    function nU(UU) {
      return function() {
        return UU
      }
    }
    eU.d(jU, {
      b: () => nU
    })
  },
  9375: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => wU
    });
    const nU = Math.PI,
      FU = 2 * nU,
      OU = 1e-6,
      pU = FU - OU;

    function KU(UU) {
      this._ += UU[0];
      for (let jU = 1, eU = UU.length; jU < eU; ++jU) this._ += arguments[jU] + UU[jU]
    }
    class TU {
      constructor(UU) {
        this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == UU ? KU : function(UU) {
          let jU = Math.floor(UU);
          if (!(jU >= 0)) throw new Error(`invalid digits: ${UU}`);
          if (jU > 15) return KU;
          const eU = 10 ** jU;
          return function(UU) {
            this._ += UU[0];
            for (let jU = 1, nU = UU.length; jU < nU; ++jU) this._ += Math.round(arguments[jU] * eU) / eU + UU[jU]
          }
        }(UU)
      }
      moveTo(UU, jU) {
        this._append`M${this._x0=this._x1=+UU},${this._y0=this._y1=+jU}`
      }
      closePath() {
        null !== this._x1 && (this._x1 = this._x0, this._y1 = this._y0, this._append`Z`)
      }
      lineTo(UU, jU) {
        this._append`L${this._x1=+UU},${this._y1=+jU}`
      }
      quadraticCurveTo(UU, jU, eU, nU) {
        this._append`Q${+UU},${+jU},${this._x1=+eU},${this._y1=+nU}`
      }
      bezierCurveTo(UU, jU, eU, nU, FU, OU) {
        this._append`C${+UU},${+jU},${+eU},${+nU},${this._x1=+FU},${this._y1=+OU}`
      }
      arcTo(UU, jU, eU, FU, pU) {
        if (UU = +UU, jU = +jU, eU = +eU, FU = +FU, (pU = +pU) < 0) throw new Error(`negative radius: ${pU}`);
        let KU = this._x1,
          TU = this._y1,
          wU = eU - UU,
          qU = FU - jU,
          uU = KU - UU,
          AU = TU - jU,
          lU = uU * uU + AU * AU;
        if (null === this._x1) this._append`M${this._x1=UU},${this._y1=jU}`;
        else if (lU > OU)
          if (Math.abs(AU * wU - qU * uU) > OU && pU) {
            let JU = eU - KU,
              WU = FU - TU,
              aU = wU * wU + qU * qU,
              zU = JU * JU + WU * WU,
              fU = Math.sqrt(aU),
              tU = Math.sqrt(lU),
              HU = pU * Math.tan((nU - Math.acos((aU + lU - zU) / (2 * fU * tU))) / 2),
              DU = HU / tU,
              RU = HU / fU;
            Math.abs(DU - 1) > OU && this._append`L${UU+DU*uU},${jU+DU*AU}`, this._append`A${pU},${pU},0,0,${+(AU*JU>uU*WU)},${this._x1=UU+RU*wU},${this._y1=jU+RU*qU}`
          } else this._append`L${this._x1=UU},${this._y1=jU}`;
        else;
      }
      arc(UU, jU, eU, KU, TU, wU) {
        if (UU = +UU, jU = +jU, wU = !!wU, (eU = +eU) < 0) throw new Error(`negative radius: ${eU}`);
        let qU = eU * Math.cos(KU),
          uU = eU * Math.sin(KU),
          AU = UU + qU,
          lU = jU + uU,
          JU = 1 ^ wU,
          WU = wU ? KU - TU : TU - KU;
        null === this._x1 ? this._append`M${AU},${lU}` : (Math.abs(this._x1 - AU) > OU || Math.abs(this._y1 - lU) > OU) && this._append`L${AU},${lU}`, eU && (WU < 0 && (WU = WU % FU + FU), WU > pU ? this._append`A${eU},${eU},0,1,${JU},${UU-qU},${jU-uU}A${eU},${eU},0,1,${JU},${this._x1=AU},${this._y1=lU}` : WU > OU && this._append`A${eU},${eU},0,${+(WU>=nU)},${JU},${this._x1=UU+eU*Math.cos(TU)},${this._y1=jU+eU*Math.sin(TU)}`)
      }
      rect(UU, jU, eU, nU) {
        this._append`M${this._x0=this._x1=+UU},${this._y0=this._y1=+jU}h${eU=+eU}v${+nU}h${-eU}Z`
      }
      toString() {
        return this._
      }
    }

    function wU(UU) {
      let jU = 3;
      return UU.digits = function(eU) {
        if (!arguments.length) return jU;
        if (null == eU) jU = null;
        else {
          const UU = Math.floor(eU);
          if (!(UU >= 0)) throw new RangeError(`invalid digits: ${eU}`);
          jU = UU
        }
        return UU
      }, () => new TU(jU)
    }
    TU.prototype
  },
  9234: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => OU
    });
    var nU = !0,
      FU = "Invariant failed";

    function OU(UU, jU) {
      if (!UU) {
        if (nU) throw new Error(FU);
        var eU = "function" === typeof jU ? jU() : jU,
          OU = eU ? "".concat(FU, ": ").concat(eU) : FU;
        throw new Error(OU)
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);