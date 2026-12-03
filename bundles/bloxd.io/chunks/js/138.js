/*! For license information please see gn1nl.138.3564f78e.chunk.js.LICENSE.txt */
export const id = 138;
export const ids = [138];
export const modules = {
  7883: function(UU, uU, FU) {
    var tU;
    ! function() {
      var aU, gU = 1e9,
        pU = {
          precision: 20,
          rounding: 4,
          toExpNeg: -7,
          toExpPos: 21,
          LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
        },
        nU = !0,
        NU = "[DecimalError] ",
        dU = NU + "Invalid argument: ",
        AU = NU + "Exponent out of range: ",
        oU = Math.floor,
        WU = Math.pow,
        KU = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
        xU = 1e7,
        LU = 9007199254740991,
        eU = oU(1286742750677284.5),
        bU = {};

      function qU(UU, uU) {
        var FU, tU, aU, gU, pU, NU, dU, AU, oU = UU.constructor,
          WU = oU.precision;
        if (!UU.s || !uU.s) return uU.s || (uU = new oU(UU)), nU ? cU(uU, WU) : uU;
        if (dU = UU.d, AU = uU.d, pU = UU.e, aU = uU.e, dU = dU.slice(), gU = pU - aU) {
          for (gU < 0 ? (tU = dU, gU = -gU, NU = AU.length) : (tU = AU, aU = pU, NU = dU.length), gU > (NU = (pU = Math.ceil(WU / 7)) > NU ? pU + 1 : NU + 1) && (gU = NU, tU.length = 1), tU.reverse(); gU--;) tU.push(0);
          tU.reverse()
        }
        for ((NU = dU.length) - (gU = AU.length) < 0 && (gU = NU, tU = AU, AU = dU, dU = tU), FU = 0; gU;) FU = (dU[--gU] = dU[gU] + AU[gU] + FU) / xU | 0, dU[gU] %= xU;
        for (FU && (dU.unshift(FU), ++aU), NU = dU.length; 0 == dU[--NU];) dU.pop();
        return uU.d = dU, uU.e = aU, nU ? cU(uU, WU) : uU
      }

      function CU(UU, uU, FU) {
        if (UU !== ~~UU || UU < uU || UU > FU) throw Error(dU + UU)
      }

      function vU(UU) {
        var uU, FU, tU, aU = UU.length - 1,
          gU = "",
          pU = UU[0];
        if (aU > 0) {
          for (gU += pU, uU = 1; uU < aU; uU++)(FU = 7 - (tU = UU[uU] + "").length) && (gU += hU(FU)), gU += tU;
          (FU = 7 - (tU = (pU = UU[uU]) + "").length) && (gU += hU(FU))
        } else if (0 === pU) return "0";
        for (; pU % 10 === 0;) pU /= 10;
        return gU + pU
      }
      bU.absoluteValue = bU.abs = function() {
        var UU = new this.constructor(this);
        return UU.s && (UU.s = 1), UU
      }, bU.comparedTo = bU.cmp = function(UU) {
        var uU, FU, tU, aU, gU = this;
        if (UU = new gU.constructor(UU), gU.s !== UU.s) return gU.s || -UU.s;
        if (gU.e !== UU.e) return gU.e > UU.e ^ gU.s < 0 ? 1 : -1;
        for (uU = 0, FU = (tU = gU.d.length) < (aU = UU.d.length) ? tU : aU; uU < FU; ++uU)
          if (gU.d[uU] !== UU.d[uU]) return gU.d[uU] > UU.d[uU] ^ gU.s < 0 ? 1 : -1;
        return tU === aU ? 0 : tU > aU ^ gU.s < 0 ? 1 : -1
      }, bU.decimalPlaces = bU.dp = function() {
        var UU = this,
          uU = UU.d.length - 1,
          FU = 7 * (uU - UU.e);
        if (uU = UU.d[uU])
          for (; uU % 10 == 0; uU /= 10) FU--;
        return FU < 0 ? 0 : FU
      }, bU.dividedBy = bU.div = function(UU) {
        return iU(this, new this.constructor(UU))
      }, bU.dividedToIntegerBy = bU.idiv = function(UU) {
        var uU = this.constructor;
        return cU(iU(this, new uU(UU), 0, 1), uU.precision)
      }, bU.equals = bU.eq = function(UU) {
        return !this.cmp(UU)
      }, bU.exponent = function() {
        return GU(this)
      }, bU.greaterThan = bU.gt = function(UU) {
        return this.cmp(UU) > 0
      }, bU.greaterThanOrEqualTo = bU.gte = function(UU) {
        return this.cmp(UU) >= 0
      }, bU.isInteger = bU.isint = function() {
        return this.e > this.d.length - 2
      }, bU.isNegative = bU.isneg = function() {
        return this.s < 0
      }, bU.isPositive = bU.ispos = function() {
        return this.s > 0
      }, bU.isZero = function() {
        return 0 === this.s
      }, bU.lessThan = bU.lt = function(UU) {
        return this.cmp(UU) < 0
      }, bU.lessThanOrEqualTo = bU.lte = function(UU) {
        return this.cmp(UU) < 1
      }, bU.logarithm = bU.log = function(UU) {
        var uU, FU = this,
          tU = FU.constructor,
          gU = tU.precision,
          pU = gU + 5;
        if (void 0 === UU) UU = new tU(10);
        else if ((UU = new tU(UU)).s < 1 || UU.eq(aU)) throw Error(NU + "NaN");
        if (FU.s < 1) throw Error(NU + (FU.s ? "NaN" : "-Infinity"));
        return FU.eq(aU) ? new tU(0) : (nU = !1, uU = iU(EU(FU, pU), EU(UU, pU), pU), nU = !0, cU(uU, gU))
      }, bU.minus = bU.sub = function(UU) {
        var uU = this;
        return UU = new uU.constructor(UU), uU.s == UU.s ? zU(uU, UU) : qU(uU, (UU.s = -UU.s, UU))
      }, bU.modulo = bU.mod = function(UU) {
        var uU, FU = this,
          tU = FU.constructor,
          aU = tU.precision;
        if (!(UU = new tU(UU)).s) throw Error(NU + "NaN");
        return FU.s ? (nU = !1, uU = iU(FU, UU, 0, 1).times(UU), nU = !0, FU.minus(uU)) : cU(new tU(FU), aU)
      }, bU.naturalExponential = bU.exp = function() {
        return sU(this)
      }, bU.naturalLogarithm = bU.ln = function() {
        return EU(this)
      }, bU.negated = bU.neg = function() {
        var UU = new this.constructor(this);
        return UU.s = -UU.s || 0, UU
      }, bU.plus = bU.add = function(UU) {
        var uU = this;
        return UU = new uU.constructor(UU), uU.s == UU.s ? qU(uU, UU) : zU(uU, (UU.s = -UU.s, UU))
      }, bU.precision = bU.sd = function(UU) {
        var uU, FU, tU, aU = this;
        if (void 0 !== UU && UU !== !!UU && 1 !== UU && 0 !== UU) throw Error(dU + UU);
        if (uU = GU(aU) + 1, FU = 7 * (tU = aU.d.length - 1) + 1, tU = aU.d[tU]) {
          for (; tU % 10 == 0; tU /= 10) FU--;
          for (tU = aU.d[0]; tU >= 10; tU /= 10) FU++
        }
        return UU && uU > FU ? uU : FU
      }, bU.squareRoot = bU.sqrt = function() {
        var UU, uU, FU, tU, aU, gU, pU, dU = this,
          AU = dU.constructor;
        if (dU.s < 1) {
          if (!dU.s) return new AU(0);
          throw Error(NU + "NaN")
        }
        for (UU = GU(dU), nU = !1, 0 == (aU = Math.sqrt(+dU)) || aU == 1 / 0 ? (((uU = vU(dU.d)).length + UU) % 2 == 0 && (uU += "0"), aU = Math.sqrt(uU), UU = oU((UU + 1) / 2) - (UU < 0 || UU % 2), tU = new AU(uU = aU == 1 / 0 ? "1e" + UU : (uU = aU.toExponential()).slice(0, uU.indexOf("e") + 1) + UU)) : tU = new AU(aU.toString()), aU = pU = (FU = AU.precision) + 3;;)
          if (tU = (gU = tU).plus(iU(dU, gU, pU + 2)).times(.5), vU(gU.d).slice(0, pU) === (uU = vU(tU.d)).slice(0, pU)) {
            if (uU = uU.slice(pU - 3, pU + 1), aU == pU && "4999" == uU) {
              if (cU(gU, FU + 1, 0), gU.times(gU).eq(dU)) {
                tU = gU;
                break
              }
            } else if ("9999" != uU) break;
            pU += 4
          } return nU = !0, cU(tU, FU)
      }, bU.times = bU.mul = function(UU) {
        var uU, FU, tU, aU, gU, pU, NU, dU, AU, oU = this,
          WU = oU.constructor,
          KU = oU.d,
          LU = (UU = new WU(UU)).d;
        if (!oU.s || !UU.s) return new WU(0);
        for (UU.s *= oU.s, FU = oU.e + UU.e, (dU = KU.length) < (AU = LU.length) && (gU = KU, KU = LU, LU = gU, pU = dU, dU = AU, AU = pU), gU = [], tU = pU = dU + AU; tU--;) gU.push(0);
        for (tU = AU; --tU >= 0;) {
          for (uU = 0, aU = dU + tU; aU > tU;) NU = gU[aU] + LU[tU] * KU[aU - tU - 1] + uU, gU[aU--] = NU % xU | 0, uU = NU / xU | 0;
          gU[aU] = (gU[aU] + uU) % xU | 0
        }
        for (; !gU[--pU];) gU.pop();
        return uU ? ++FU : gU.shift(), UU.d = gU, UU.e = FU, nU ? cU(UU, WU.precision) : UU
      }, bU.toDecimalPlaces = bU.todp = function(UU, uU) {
        var FU = this,
          tU = FU.constructor;
        return FU = new tU(FU), void 0 === UU ? FU : (CU(UU, 0, gU), void 0 === uU ? uU = tU.rounding : CU(uU, 0, 8), cU(FU, UU + GU(FU) + 1, uU))
      }, bU.toExponential = function(UU, uU) {
        var FU, tU = this,
          aU = tU.constructor;
        return void 0 === UU ? FU = JU(tU, !0) : (CU(UU, 0, gU), void 0 === uU ? uU = aU.rounding : CU(uU, 0, 8), FU = JU(tU = cU(new aU(tU), UU + 1, uU), !0, UU + 1)), FU
      }, bU.toFixed = function(UU, uU) {
        var FU, tU, aU = this,
          pU = aU.constructor;
        return void 0 === UU ? JU(aU) : (CU(UU, 0, gU), void 0 === uU ? uU = pU.rounding : CU(uU, 0, 8), FU = JU((tU = cU(new pU(aU), UU + GU(aU) + 1, uU)).abs(), !1, UU + GU(tU) + 1), aU.isneg() && !aU.isZero() ? "-" + FU : FU)
      }, bU.toInteger = bU.toint = function() {
        var UU = this,
          uU = UU.constructor;
        return cU(new uU(UU), GU(UU) + 1, uU.rounding)
      }, bU.toNumber = function() {
        return +this
      }, bU.toPower = bU.pow = function(UU) {
        var uU, FU, tU, gU, pU, dU, AU = this,
          WU = AU.constructor,
          KU = +(UU = new WU(UU));
        if (!UU.s) return new WU(aU);
        if (!(AU = new WU(AU)).s) {
          if (UU.s < 1) throw Error(NU + "Infinity");
          return AU
        }
        if (AU.eq(aU)) return AU;
        if (tU = WU.precision, UU.eq(aU)) return cU(AU, tU);
        if (dU = (uU = UU.e) >= (FU = UU.d.length - 1), pU = AU.s, dU) {
          if ((FU = KU < 0 ? -KU : KU) <= LU) {
            for (gU = new WU(aU), uU = Math.ceil(tU / 7 + 4), nU = !1; FU % 2 && SU((gU = gU.times(AU)).d, uU), 0 !== (FU = oU(FU / 2));) SU((AU = AU.times(AU)).d, uU);
            return nU = !0, UU.s < 0 ? new WU(aU).div(gU) : cU(gU, tU)
          }
        } else if (pU < 0) throw Error(NU + "NaN");
        return pU = pU < 0 && 1 & UU.d[Math.max(uU, FU)] ? -1 : 1, AU.s = 1, nU = !1, gU = UU.times(EU(AU, tU + 12)), nU = !0, (gU = sU(gU)).s = pU, gU
      }, bU.toPrecision = function(UU, uU) {
        var FU, tU, aU = this,
          pU = aU.constructor;
        return void 0 === UU ? tU = JU(aU, (FU = GU(aU)) <= pU.toExpNeg || FU >= pU.toExpPos) : (CU(UU, 1, gU), void 0 === uU ? uU = pU.rounding : CU(uU, 0, 8), tU = JU(aU = cU(new pU(aU), UU, uU), UU <= (FU = GU(aU)) || FU <= pU.toExpNeg, UU)), tU
      }, bU.toSignificantDigits = bU.tosd = function(UU, uU) {
        var FU = this.constructor;
        return void 0 === UU ? (UU = FU.precision, uU = FU.rounding) : (CU(UU, 1, gU), void 0 === uU ? uU = FU.rounding : CU(uU, 0, 8)), cU(new FU(this), UU, uU)
      }, bU.toString = bU.valueOf = bU.val = bU.toJSON = function() {
        var UU = this,
          uU = GU(UU),
          FU = UU.constructor;
        return JU(UU, uU <= FU.toExpNeg || uU >= FU.toExpPos)
      };
      var iU = function() {
        function UU(UU, uU) {
          var FU, tU = 0,
            aU = UU.length;
          for (UU = UU.slice(); aU--;) FU = UU[aU] * uU + tU, UU[aU] = FU % xU | 0, tU = FU / xU | 0;
          return tU && UU.unshift(tU), UU
        }

        function uU(UU, uU, FU, tU) {
          var aU, gU;
          if (FU != tU) gU = FU > tU ? 1 : -1;
          else
            for (aU = gU = 0; aU < FU; aU++)
              if (UU[aU] != uU[aU]) {
                gU = UU[aU] > uU[aU] ? 1 : -1;
                break
              } return gU
        }

        function FU(UU, uU, FU) {
          for (var tU = 0; FU--;) UU[FU] -= tU, tU = UU[FU] < uU[FU] ? 1 : 0, UU[FU] = tU * xU + UU[FU] - uU[FU];
          for (; !UU[0] && UU.length > 1;) UU.shift()
        }
        return function(tU, aU, gU, pU) {
          var nU, dU, AU, oU, WU, KU, LU, eU, bU, qU, CU, vU, iU, sU, PU, hU, EU, yU, zU = tU.constructor,
            JU = tU.s == aU.s ? 1 : -1,
            SU = tU.d,
            ZU = aU.d;
          if (!tU.s) return new zU(tU);
          if (!aU.s) throw Error(NU + "Division by zero");
          for (dU = tU.e - aU.e, EU = ZU.length, PU = SU.length, eU = (LU = new zU(JU)).d = [], AU = 0; ZU[AU] == (SU[AU] || 0);) ++AU;
          if (ZU[AU] > (SU[AU] || 0) && --dU, (vU = null == gU ? gU = zU.precision : pU ? gU + (GU(tU) - GU(aU)) + 1 : gU) < 0) return new zU(0);
          if (vU = vU / 7 + 2 | 0, AU = 0, 1 == EU)
            for (oU = 0, ZU = ZU[0], vU++;
              (AU < PU || oU) && vU--; AU++) iU = oU * xU + (SU[AU] || 0), eU[AU] = iU / ZU | 0, oU = iU % ZU | 0;
          else {
            for ((oU = xU / (ZU[0] + 1) | 0) > 1 && (ZU = UU(ZU, oU), SU = UU(SU, oU), EU = ZU.length, PU = SU.length), sU = EU, qU = (bU = SU.slice(0, EU)).length; qU < EU;) bU[qU++] = 0;
            (yU = ZU.slice()).unshift(0), hU = ZU[0], ZU[1] >= xU / 2 && ++hU;
            do {
              oU = 0, (nU = uU(ZU, bU, EU, qU)) < 0 ? (CU = bU[0], EU != qU && (CU = CU * xU + (bU[1] || 0)), (oU = CU / hU | 0) > 1 ? (oU >= xU && (oU = xU - 1), 1 == (nU = uU(WU = UU(ZU, oU), bU, KU = WU.length, qU = bU.length)) && (oU--, FU(WU, EU < KU ? yU : ZU, KU))) : (0 == oU && (nU = oU = 1), WU = ZU.slice()), (KU = WU.length) < qU && WU.unshift(0), FU(bU, WU, qU), -1 == nU && (nU = uU(ZU, bU, EU, qU = bU.length)) < 1 && (oU++, FU(bU, EU < qU ? yU : ZU, qU)), qU = bU.length) : 0 === nU && (oU++, bU = [0]), eU[AU++] = oU, nU && bU[0] ? bU[qU++] = SU[sU] || 0 : (bU = [SU[sU]], qU = 1)
            } while ((sU++ < PU || void 0 !== bU[0]) && vU--)
          }
          return eU[0] || eU.shift(), LU.e = dU, cU(LU, pU ? gU + GU(LU) + 1 : gU)
        }
      }();

      function sU(UU, uU) {
        var FU, tU, gU, pU, NU, dU = 0,
          oU = 0,
          KU = UU.constructor,
          xU = KU.precision;
        if (GU(UU) > 16) throw Error(AU + GU(UU));
        if (!UU.s) return new KU(aU);
        for (null == uU ? (nU = !1, NU = xU) : NU = uU, pU = new KU(.03125); UU.abs().gte(.1);) UU = UU.times(pU), oU += 5;
        for (NU += Math.log(WU(2, oU)) / Math.LN10 * 2 + 5 | 0, FU = tU = gU = new KU(aU), KU.precision = NU;;) {
          if (tU = cU(tU.times(UU), NU), FU = FU.times(++dU), vU((pU = gU.plus(iU(tU, FU, NU))).d).slice(0, NU) === vU(gU.d).slice(0, NU)) {
            for (; oU--;) gU = cU(gU.times(gU), NU);
            return KU.precision = xU, null == uU ? (nU = !0, cU(gU, xU)) : gU
          }
          gU = pU
        }
      }

      function GU(UU) {
        for (var uU = 7 * UU.e, FU = UU.d[0]; FU >= 10; FU /= 10) uU++;
        return uU
      }

      function PU(UU, uU, FU) {
        if (uU > UU.LN10.sd()) throw nU = !0, FU && (UU.precision = FU), Error(NU + "LN10 precision limit exceeded");
        return cU(new UU(UU.LN10), uU)
      }

      function hU(UU) {
        for (var uU = ""; UU--;) uU += "0";
        return uU
      }

      function EU(UU, uU) {
        var FU, tU, gU, pU, dU, AU, oU, WU, KU, xU = 1,
          LU = UU,
          eU = LU.d,
          bU = LU.constructor,
          qU = bU.precision;
        if (LU.s < 1) throw Error(NU + (LU.s ? "NaN" : "-Infinity"));
        if (LU.eq(aU)) return new bU(0);
        if (null == uU ? (nU = !1, WU = qU) : WU = uU, LU.eq(10)) return null == uU && (nU = !0), PU(bU, WU);
        if (WU += 10, bU.precision = WU, tU = (FU = vU(eU)).charAt(0), pU = GU(LU), !(Math.abs(pU) < 15e14)) return oU = PU(bU, WU + 2, qU).times(pU + ""), LU = EU(new bU(tU + "." + FU.slice(1)), WU - 10).plus(oU), bU.precision = qU, null == uU ? (nU = !0, cU(LU, qU)) : LU;
        for (; tU < 7 && 1 != tU || 1 == tU && FU.charAt(1) > 3;) tU = (FU = vU((LU = LU.times(UU)).d)).charAt(0), xU++;
        for (pU = GU(LU), tU > 1 ? (LU = new bU("0." + FU), pU++) : LU = new bU(tU + "." + FU.slice(1)), AU = dU = LU = iU(LU.minus(aU), LU.plus(aU), WU), KU = cU(LU.times(LU), WU), gU = 3;;) {
          if (dU = cU(dU.times(KU), WU), vU((oU = AU.plus(iU(dU, new bU(gU), WU))).d).slice(0, WU) === vU(AU.d).slice(0, WU)) return AU = AU.times(2), 0 !== pU && (AU = AU.plus(PU(bU, WU + 2, qU).times(pU + ""))), AU = iU(AU, new bU(xU), WU), bU.precision = qU, null == uU ? (nU = !0, cU(AU, qU)) : AU;
          AU = oU, gU += 2
        }
      }

      function yU(UU, uU) {
        var FU, tU, aU;
        for ((FU = uU.indexOf(".")) > -1 && (uU = uU.replace(".", "")), (tU = uU.search(/e/i)) > 0 ? (FU < 0 && (FU = tU), FU += +uU.slice(tU + 1), uU = uU.substring(0, tU)) : FU < 0 && (FU = uU.length), tU = 0; 48 === uU.charCodeAt(tU);) ++tU;
        for (aU = uU.length; 48 === uU.charCodeAt(aU - 1);) --aU;
        if (uU = uU.slice(tU, aU)) {
          if (aU -= tU, FU = FU - tU - 1, UU.e = oU(FU / 7), UU.d = [], tU = (FU + 1) % 7, FU < 0 && (tU += 7), tU < aU) {
            for (tU && UU.d.push(+uU.slice(0, tU)), aU -= 7; tU < aU;) UU.d.push(+uU.slice(tU, tU += 7));
            tU = 7 - (uU = uU.slice(tU)).length
          } else tU -= aU;
          for (; tU--;) uU += "0";
          if (UU.d.push(+uU), nU && (UU.e > eU || UU.e < -eU)) throw Error(AU + FU)
        } else UU.s = 0, UU.e = 0, UU.d = [0];
        return UU
      }

      function cU(UU, uU, FU) {
        var tU, aU, gU, pU, NU, dU, KU, LU, bU = UU.d;
        for (pU = 1, gU = bU[0]; gU >= 10; gU /= 10) pU++;
        if ((tU = uU - pU) < 0) tU += 7, aU = uU, KU = bU[LU = 0];
        else {
          if ((LU = Math.ceil((tU + 1) / 7)) >= (gU = bU.length)) return UU;
          for (KU = gU = bU[LU], pU = 1; gU >= 10; gU /= 10) pU++;
          aU = (tU %= 7) - 7 + pU
        }
        if (void 0 !== FU && (NU = KU / (gU = WU(10, pU - aU - 1)) % 10 | 0, dU = uU < 0 || void 0 !== bU[LU + 1] || KU % gU, dU = FU < 4 ? (NU || dU) && (0 == FU || FU == (UU.s < 0 ? 3 : 2)) : NU > 5 || 5 == NU && (4 == FU || dU || 6 == FU && (tU > 0 ? aU > 0 ? KU / WU(10, pU - aU) : 0 : bU[LU - 1]) % 10 & 1 || FU == (UU.s < 0 ? 8 : 7))), uU < 1 || !bU[0]) return dU ? (gU = GU(UU), bU.length = 1, uU = uU - gU - 1, bU[0] = WU(10, (7 - uU % 7) % 7), UU.e = oU(-uU / 7) || 0) : (bU.length = 1, bU[0] = UU.e = UU.s = 0), UU;
        if (0 == tU ? (bU.length = LU, gU = 1, LU--) : (bU.length = LU + 1, gU = WU(10, 7 - tU), bU[LU] = aU > 0 ? (KU / WU(10, pU - aU) % WU(10, aU) | 0) * gU : 0), dU)
          for (;;) {
            if (0 == LU) {
              (bU[0] += gU) == xU && (bU[0] = 1, ++UU.e);
              break
            }
            if (bU[LU] += gU, bU[LU] != xU) break;
            bU[LU--] = 0, gU = 1
          }
        for (tU = bU.length; 0 === bU[--tU];) bU.pop();
        if (nU && (UU.e > eU || UU.e < -eU)) throw Error(AU + GU(UU));
        return UU
      }

      function zU(UU, uU) {
        var FU, tU, aU, gU, pU, NU, dU, AU, oU, WU, KU = UU.constructor,
          LU = KU.precision;
        if (!UU.s || !uU.s) return uU.s ? uU.s = -uU.s : uU = new KU(UU), nU ? cU(uU, LU) : uU;
        if (dU = UU.d, WU = uU.d, tU = uU.e, AU = UU.e, dU = dU.slice(), pU = AU - tU) {
          for ((oU = pU < 0) ? (FU = dU, pU = -pU, NU = WU.length) : (FU = WU, tU = AU, NU = dU.length), pU > (aU = Math.max(Math.ceil(LU / 7), NU) + 2) && (pU = aU, FU.length = 1), FU.reverse(), aU = pU; aU--;) FU.push(0);
          FU.reverse()
        } else {
          for ((oU = (aU = dU.length) < (NU = WU.length)) && (NU = aU), aU = 0; aU < NU; aU++)
            if (dU[aU] != WU[aU]) {
              oU = dU[aU] < WU[aU];
              break
            } pU = 0
        }
        for (oU && (FU = dU, dU = WU, WU = FU, uU.s = -uU.s), NU = dU.length, aU = WU.length - NU; aU > 0; --aU) dU[NU++] = 0;
        for (aU = WU.length; aU > pU;) {
          if (dU[--aU] < WU[aU]) {
            for (gU = aU; gU && 0 === dU[--gU];) dU[gU] = xU - 1;
            --dU[gU], dU[aU] += xU
          }
          dU[aU] -= WU[aU]
        }
        for (; 0 === dU[--NU];) dU.pop();
        for (; 0 === dU[0]; dU.shift()) --tU;
        return dU[0] ? (uU.d = dU, uU.e = tU, nU ? cU(uU, LU) : uU) : new KU(0)
      }

      function JU(UU, uU, FU) {
        var tU, aU = GU(UU),
          gU = vU(UU.d),
          pU = gU.length;
        return uU ? (FU && (tU = FU - pU) > 0 ? gU = gU.charAt(0) + "." + gU.slice(1) + hU(tU) : pU > 1 && (gU = gU.charAt(0) + "." + gU.slice(1)), gU = gU + (aU < 0 ? "e" : "e+") + aU) : aU < 0 ? (gU = "0." + hU(-aU - 1) + gU, FU && (tU = FU - pU) > 0 && (gU += hU(tU))) : aU >= pU ? (gU += hU(aU + 1 - pU), FU && (tU = FU - aU - 1) > 0 && (gU = gU + "." + hU(tU))) : ((tU = aU + 1) < pU && (gU = gU.slice(0, tU) + "." + gU.slice(tU)), FU && (tU = FU - pU) > 0 && (aU + 1 === pU && (gU += "."), gU += hU(tU))), UU.s < 0 ? "-" + gU : gU
      }

      function SU(UU, uU) {
        if (UU.length > uU) return UU.length = uU, !0
      }

      function ZU(UU) {
        if (!UU || "object" !== typeof UU) throw Error(NU + "Object expected");
        var uU, FU, tU, aU = ["precision", 1, gU, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
        for (uU = 0; uU < aU.length; uU += 3)
          if (void 0 !== (tU = UU[FU = aU[uU]])) {
            if (!(oU(tU) === tU && tU >= aU[uU + 1] && tU <= aU[uU + 2])) throw Error(dU + FU + ": " + tU);
            this[FU] = tU
          } if (void 0 !== (tU = UU[FU = "LN10"])) {
          if (tU != Math.LN10) throw Error(dU + FU + ": " + tU);
          this[FU] = new this(tU)
        }
        return this
      }
      pU = function UU(uU) {
        var FU, tU, aU;

        function gU(UU) {
          var uU = this;
          if (!(uU instanceof gU)) return new gU(UU);
          if (uU.constructor = gU, UU instanceof gU) return uU.s = UU.s, uU.e = UU.e, void(uU.d = (UU = UU.d) ? UU.slice() : UU);
          if ("number" === typeof UU) {
            if (0 * UU !== 0) throw Error(dU + UU);
            if (UU > 0) uU.s = 1;
            else {
              if (!(UU < 0)) return uU.s = 0, uU.e = 0, void(uU.d = [0]);
              UU = -UU, uU.s = -1
            }
            return UU === ~~UU && UU < 1e7 ? (uU.e = 0, void(uU.d = [UU])) : yU(uU, UU.toString())
          }
          if ("string" !== typeof UU) throw Error(dU + UU);
          if (45 === UU.charCodeAt(0) ? (UU = UU.slice(1), uU.s = -1) : uU.s = 1, !KU.test(UU)) throw Error(dU + UU);
          yU(uU, UU)
        }
        if (gU.prototype = bU, gU.ROUND_UP = 0, gU.ROUND_DOWN = 1, gU.ROUND_CEIL = 2, gU.ROUND_FLOOR = 3, gU.ROUND_HALF_UP = 4, gU.ROUND_HALF_DOWN = 5, gU.ROUND_HALF_EVEN = 6, gU.ROUND_HALF_CEIL = 7, gU.ROUND_HALF_FLOOR = 8, gU.clone = UU, gU.config = gU.set = ZU, void 0 === uU && (uU = {}), uU)
          for (aU = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], FU = 0; FU < aU.length;) uU.hasOwnProperty(tU = aU[FU++]) || (uU[tU] = this[tU]);
        return gU.config(uU), gU
      }(pU), pU.default = pU.Decimal = pU, aU = new pU(1), void 0 === (tU = function() {
        return pU
      }.call(uU, FU, uU, UU)) || (UU.exports = tU)
    }()
  },
  7425: (UU, uU, FU) => {
    var tU = FU(6891)(FU(6738), "DataView");
    UU.exports = tU
  },
  6873: (UU, uU, FU) => {
    var tU = FU(6881),
      aU = FU(6925),
      gU = FU(6928),
      pU = FU(6936),
      nU = FU(6942);

    function NU(UU) {
      var uU = -1,
        FU = null == UU ? 0 : UU.length;
      for (this.clear(); ++uU < FU;) {
        var tU = UU[uU];
        this.set(tU[0], tU[1])
      }
    }
    NU.prototype.clear = tU, NU.prototype.delete = aU, NU.prototype.get = gU, NU.prototype.has = pU, NU.prototype.set = nU, UU.exports = NU
  },
  6950: (UU, uU, FU) => {
    var tU = FU(6957),
      aU = FU(6959),
      gU = FU(6970),
      pU = FU(6973),
      nU = FU(6975);

    function NU(UU) {
      var uU = -1,
        FU = null == UU ? 0 : UU.length;
      for (this.clear(); ++uU < FU;) {
        var tU = UU[uU];
        this.set(tU[0], tU[1])
      }
    }
    NU.prototype.clear = tU, NU.prototype.delete = aU, NU.prototype.get = gU, NU.prototype.has = pU, NU.prototype.set = nU, UU.exports = NU
  },
  6982: (UU, uU, FU) => {
    var tU = FU(6891)(FU(6738), "Map");
    UU.exports = tU
  },
  6869: (UU, uU, FU) => {
    var tU = FU(6871),
      aU = FU(6990),
      gU = FU(7009),
      pU = FU(7018),
      nU = FU(7026);

    function NU(UU) {
      var uU = -1,
        FU = null == UU ? 0 : UU.length;
      for (this.clear(); ++uU < FU;) {
        var tU = UU[uU];
        this.set(tU[0], tU[1])
      }
    }
    NU.prototype.clear = tU, NU.prototype.delete = aU, NU.prototype.get = gU, NU.prototype.has = pU, NU.prototype.set = nU, UU.exports = NU
  },
  7434: (UU, uU, FU) => {
    var tU = FU(6891)(FU(6738), "Promise");
    UU.exports = tU
  },
  7442: (UU, uU, FU) => {
    var tU = FU(6891)(FU(6738), "Set");
    UU.exports = tU
  },
  7267: (UU, uU, FU) => {
    var tU = FU(6869),
      aU = FU(7271),
      gU = FU(7273);

    function pU(UU) {
      var uU = -1,
        FU = null == UU ? 0 : UU.length;
      for (this.__data__ = new tU; ++uU < FU;) this.add(UU[uU])
    }
    pU.prototype.add = pU.prototype.push = aU, pU.prototype.has = gU, UU.exports = pU
  },
  7218: (UU, uU, FU) => {
    var tU = FU(6950),
      aU = FU(7223),
      gU = FU(7226),
      pU = FU(7228),
      nU = FU(7234),
      NU = FU(7241);

    function dU(UU) {
      var uU = this.__data__ = new tU(UU);
      this.size = uU.size
    }
    dU.prototype.clear = aU, dU.prototype.delete = gU, dU.prototype.get = pU, dU.prototype.has = nU, dU.prototype.set = NU, UU.exports = dU
  },
  6783: (UU, uU, FU) => {
    var tU = FU(6738).Symbol;
    UU.exports = tU
  },
  7284: (UU, uU, FU) => {
    var tU = FU(6738).Uint8Array;
    UU.exports = tU
  },
  7447: (UU, uU, FU) => {
    var tU = FU(6891)(FU(6738), "WeakMap");
    UU.exports = tU
  },
  7565: UU => {
    UU.exports = function(UU, uU, FU) {
      switch (FU.length) {
        case 0:
          return UU.call(uU);
        case 1:
          return UU.call(uU, FU[0]);
        case 2:
          return UU.call(uU, FU[0], FU[1]);
        case 3:
          return UU.call(uU, FU[0], FU[1], FU[2])
      }
      return UU.apply(uU, FU)
    }
  },
  7935: UU => {
    UU.exports = function(UU, uU) {
      for (var FU = -1, tU = null == UU ? 0 : UU.length; ++FU < tU;)
        if (!uU(UU[FU], FU, UU)) return !1;
      return !0
    }
  },
  7324: UU => {
    UU.exports = function(UU, uU) {
      for (var FU = -1, tU = null == UU ? 0 : UU.length, aU = 0, gU = []; ++FU < tU;) {
        var pU = UU[FU];
        uU(pU, FU, UU) && (gU[aU++] = pU)
      }
      return gU
    }
  },
  7656: (UU, uU, FU) => {
    var tU = FU(7664);
    UU.exports = function(UU, uU) {
      return !!(null == UU ? 0 : UU.length) && tU(UU, uU, 0) > -1
    }
  },
  7683: UU => {
    UU.exports = function(UU, uU, FU) {
      for (var tU = -1, aU = null == UU ? 0 : UU.length; ++tU < aU;)
        if (FU(uU, UU[tU])) return !0;
      return !1
    }
  },
  7345: (UU, uU, FU) => {
    var tU = FU(7352),
      aU = FU(7184),
      gU = FU(6814),
      pU = FU(7359),
      nU = FU(7155),
      NU = FU(7376),
      dU = Object.prototype.hasOwnProperty;
    UU.exports = function(UU, uU) {
      var FU = gU(UU),
        AU = !FU && aU(UU),
        oU = !FU && !AU && pU(UU),
        WU = !FU && !AU && !oU && NU(UU),
        KU = FU || AU || oU || WU,
        xU = KU ? tU(UU.length, String) : [],
        LU = xU.length;
      for (var eU in UU) !uU && !dU.call(UU, eU) || KU && ("length" == eU || oU && ("offset" == eU || "parent" == eU) || WU && ("buffer" == eU || "byteLength" == eU || "byteOffset" == eU) || nU(eU, LU)) || xU.push(eU);
      return xU
    }
  },
  7049: UU => {
    UU.exports = function(UU, uU) {
      for (var FU = -1, tU = null == UU ? 0 : UU.length, aU = Array(tU); ++FU < tU;) aU[FU] = uU(UU[FU], FU, UU);
      return aU
    }
  },
  7176: UU => {
    UU.exports = function(UU, uU) {
      for (var FU = -1, tU = uU.length, aU = UU.length; ++FU < tU;) UU[aU + FU] = uU[FU];
      return UU
    }
  },
  7276: UU => {
    UU.exports = function(UU, uU) {
      for (var FU = -1, tU = null == UU ? 0 : UU.length; ++FU < tU;)
        if (uU(UU[FU], FU, UU)) return !0;
      return !1
    }
  },
  7752: UU => {
    UU.exports = function(UU) {
      return UU.split("")
    }
  },
  6961: (UU, uU, FU) => {
    var tU = FU(6966);
    UU.exports = function(UU, uU) {
      for (var FU = UU.length; FU--;)
        if (tU(UU[FU][0], uU)) return FU;
      return -1
    }
  },
  7925: (UU, uU, FU) => {
    var tU = FU(7595);
    UU.exports = function(UU, uU, FU) {
      "__proto__" == uU && tU ? tU(UU, uU, {
        configurable: !0,
        enumerable: !0,
        value: FU,
        writable: !0
      }) : UU[uU] = FU
    }
  },
  7509: (UU, uU, FU) => {
    var tU = FU(7518),
      aU = FU(7531)(tU);
    UU.exports = aU
  },
  7939: (UU, uU, FU) => {
    var tU = FU(7509);
    UU.exports = function(UU, uU) {
      var FU = !0;
      return tU(UU, (function(UU, tU, aU) {
        return FU = !!uU(UU, tU, aU)
      })), FU
    }
  },
  7843: (UU, uU, FU) => {
    var tU = FU(6771);
    UU.exports = function(UU, uU, FU) {
      for (var aU = -1, gU = UU.length; ++aU < gU;) {
        var pU = UU[aU],
          nU = uU(pU);
        if (null != nU && (void 0 === NU ? nU === nU && !tU(nU) : FU(nU, NU))) var NU = nU,
          dU = pU
      }
      return dU
    }
  },
  7669: UU => {
    UU.exports = function(UU, uU, FU, tU) {
      for (var aU = UU.length, gU = FU + (tU ? 1 : -1); tU ? gU-- : ++gU < aU;)
        if (uU(UU[gU], gU, UU)) return gU;
      return -1
    }
  },
  7172: (UU, uU, FU) => {
    var tU = FU(7176),
      aU = FU(7181);
    UU.exports = function UU(uU, FU, gU, pU, nU) {
      var NU = -1,
        dU = uU.length;
      for (gU || (gU = aU), nU || (nU = []); ++NU < dU;) {
        var AU = uU[NU];
        FU > 0 && gU(AU) ? FU > 1 ? UU(AU, FU - 1, gU, pU, nU) : tU(nU, AU) : pU || (nU[nU.length] = AU)
      }
      return nU
    }
  },
  7521: (UU, uU, FU) => {
    var tU = FU(7527)();
    UU.exports = tU
  },
  7518: (UU, uU, FU) => {
    var tU = FU(7521),
      aU = FU(7337);
    UU.exports = function(UU, uU) {
      return UU && tU(UU, uU, aU)
    }
  },
  6834: (UU, uU, FU) => {
    var tU = FU(6839),
      aU = FU(7058);
    UU.exports = function(UU, uU) {
      for (var FU = 0, gU = (uU = tU(uU, UU)).length; null != UU && FU < gU;) UU = UU[aU(uU[FU++])];
      return FU && FU == gU ? UU : void 0
    }
  },
  7312: (UU, uU, FU) => {
    var tU = FU(7176),
      aU = FU(6814);
    UU.exports = function(UU, uU, FU) {
      var gU = uU(UU);
      return aU(UU) ? gU : tU(gU, FU(UU))
    }
  },
  6780: (UU, uU, FU) => {
    var tU = FU(6783),
      aU = FU(6788),
      gU = FU(6795),
      pU = tU ? tU.toStringTag : void 0;
    UU.exports = function(UU) {
      return null == UU ? void 0 === UU ? "[object Undefined]" : "[object Null]" : pU && pU in Object(UU) ? aU(UU) : gU(UU)
    }
  },
  7848: UU => {
    UU.exports = function(UU, uU) {
      return UU > uU
    }
  },
  7477: UU => {
    UU.exports = function(UU, uU) {
      return null != UU && uU in Object(UU)
    }
  },
  7664: (UU, uU, FU) => {
    var tU = FU(7669),
      aU = FU(7672),
      gU = FU(7676);
    UU.exports = function(UU, uU, FU) {
      return uU === uU ? gU(UU, uU, FU) : tU(UU, aU, FU)
    }
  },
  7191: (UU, uU, FU) => {
    var tU = FU(6780),
      aU = FU(6800);
    UU.exports = function(UU) {
      return aU(UU) && "[object Arguments]" == tU(UU)
    }
  },
  7243: (UU, uU, FU) => {
    var tU = FU(7252),
      aU = FU(6800);
    UU.exports = function UU(uU, FU, gU, pU, nU) {
      return uU === FU || (null == uU || null == FU || !aU(uU) && !aU(FU) ? uU !== uU && FU !== FU : tU(uU, FU, gU, pU, UU, nU))
    }
  },
  7252: (UU, uU, FU) => {
    var tU = FU(7218),
      aU = FU(7261),
      gU = FU(7281),
      pU = FU(7303),
      nU = FU(7421),
      NU = FU(6814),
      dU = FU(7359),
      AU = FU(7376),
      oU = "[object Arguments]",
      WU = "[object Array]",
      KU = "[object Object]",
      xU = Object.prototype.hasOwnProperty;
    UU.exports = function(UU, uU, FU, LU, eU, bU) {
      var qU = NU(UU),
        CU = NU(uU),
        vU = qU ? WU : nU(UU),
        iU = CU ? WU : nU(uU),
        sU = (vU = vU == oU ? KU : vU) == KU,
        GU = (iU = iU == oU ? KU : iU) == KU,
        PU = vU == iU;
      if (PU && dU(UU)) {
        if (!dU(uU)) return !1;
        qU = !0, sU = !1
      }
      if (PU && !sU) return bU || (bU = new tU), qU || AU(UU) ? aU(UU, uU, FU, LU, eU, bU) : gU(UU, uU, vU, FU, LU, eU, bU);
      if (!(1 & FU)) {
        var hU = sU && xU.call(UU, "__wrapped__"),
          EU = GU && xU.call(uU, "__wrapped__");
        if (hU || EU) {
          var yU = hU ? UU.value() : UU,
            cU = EU ? uU.value() : uU;
          return bU || (bU = new tU), eU(yU, cU, FU, LU, bU)
        }
      }
      return !!PU && (bU || (bU = new tU), pU(UU, uU, FU, LU, eU, bU))
    }
  },
  7211: (UU, uU, FU) => {
    var tU = FU(7218),
      aU = FU(7243);
    UU.exports = function(UU, uU, FU, gU) {
      var pU = FU.length,
        nU = pU,
        NU = !gU;
      if (null == UU) return !nU;
      for (UU = Object(UU); pU--;) {
        var dU = FU[pU];
        if (NU && dU[2] ? dU[1] !== UU[dU[0]] : !(dU[0] in UU)) return !1
      }
      for (; ++pU < nU;) {
        var AU = (dU = FU[pU])[0],
          oU = UU[AU],
          WU = dU[1];
        if (NU && dU[2]) {
          if (void 0 === oU && !(AU in UU)) return !1
        } else {
          var KU = new tU;
          if (gU) var xU = gU(oU, WU, AU, UU, uU, KU);
          if (!(void 0 === xU ? aU(WU, oU, 3, gU, KU) : xU)) return !1
        }
      }
      return !0
    }
  },
  7672: UU => {
    UU.exports = function(UU) {
      return UU !== UU
    }
  },
  6896: (UU, uU, FU) => {
    var tU = FU(6898),
      aU = FU(6907),
      gU = FU(6725),
      pU = FU(6916),
      nU = /^\[object .+?Constructor\]$/,
      NU = Function.prototype,
      dU = Object.prototype,
      AU = NU.toString,
      oU = dU.hasOwnProperty,
      WU = RegExp("^" + AU.call(oU).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
    UU.exports = function(UU) {
      return !(!gU(UU) || aU(UU)) && (tU(UU) ? WU : nU).test(pU(UU))
    }
  },
  7381: (UU, uU, FU) => {
    var tU = FU(6780),
      aU = FU(7152),
      gU = FU(6800),
      pU = {};
    pU["[object Float32Array]"] = pU["[object Float64Array]"] = pU["[object Int8Array]"] = pU["[object Int16Array]"] = pU["[object Int32Array]"] = pU["[object Uint8Array]"] = pU["[object Uint8ClampedArray]"] = pU["[object Uint16Array]"] = pU["[object Uint32Array]"] = !0, pU["[object Arguments]"] = pU["[object Array]"] = pU["[object ArrayBuffer]"] = pU["[object Boolean]"] = pU["[object DataView]"] = pU["[object Date]"] = pU["[object Error]"] = pU["[object Function]"] = pU["[object Map]"] = pU["[object Number]"] = pU["[object Object]"] = pU["[object RegExp]"] = pU["[object Set]"] = pU["[object String]"] = pU["[object WeakMap]"] = !1, UU.exports = function(UU) {
      return gU(UU) && aU(UU.length) && !!pU[tU(UU)]
    }
  },
  7203: (UU, uU, FU) => {
    var tU = FU(7205),
      aU = FU(7467),
      gU = FU(7486),
      pU = FU(6814),
      nU = FU(7494);
    UU.exports = function(UU) {
      return "function" == typeof UU ? UU : null == UU ? gU : "object" == typeof UU ? pU(UU) ? aU(UU[0], UU[1]) : tU(UU) : nU(UU)
    }
  },
  7400: (UU, uU, FU) => {
    var tU = FU(7405),
      aU = FU(7414),
      gU = Object.prototype.hasOwnProperty;
    UU.exports = function(UU) {
      if (!tU(UU)) return aU(UU);
      var uU = [];
      for (var FU in Object(UU)) gU.call(UU, FU) && "constructor" != FU && uU.push(FU);
      return uU
    }
  },
  7861: UU => {
    UU.exports = function(UU, uU) {
      return UU < uU
    }
  },
  7507: (UU, uU, FU) => {
    var tU = FU(7509),
      aU = FU(7144);
    UU.exports = function(UU, uU) {
      var FU = -1,
        gU = aU(UU) ? Array(UU.length) : [];
      return tU(UU, (function(UU, tU, aU) {
        gU[++FU] = uU(UU, tU, aU)
      })), gU
    }
  },
  7205: (UU, uU, FU) => {
    var tU = FU(7211),
      aU = FU(7449),
      gU = FU(7465);
    UU.exports = function(UU) {
      var uU = aU(UU);
      return 1 == uU.length && uU[0][2] ? gU(uU[0][0], uU[0][1]) : function(FU) {
        return FU === UU || tU(FU, UU, uU)
      }
    }
  },
  7467: (UU, uU, FU) => {
    var tU = FU(7243),
      aU = FU(6826),
      gU = FU(7472),
      pU = FU(6841),
      nU = FU(7457),
      NU = FU(7465),
      dU = FU(7058);
    UU.exports = function(UU, uU) {
      return pU(UU) && nU(uU) ? NU(dU(UU), uU) : function(FU) {
        var pU = aU(FU, UU);
        return void 0 === pU && pU === uU ? gU(FU, UU) : tU(uU, pU, 3)
      }
    }
  },
  7199: (UU, uU, FU) => {
    var tU = FU(7049),
      aU = FU(6834),
      gU = FU(7203),
      pU = FU(7507),
      nU = FU(7539),
      NU = FU(7390),
      dU = FU(7541),
      AU = FU(7486),
      oU = FU(6814);
    UU.exports = function(UU, uU, FU) {
      uU = uU.length ? tU(uU, (function(UU) {
        return oU(UU) ? function(uU) {
          return aU(uU, 1 === UU.length ? UU[0] : UU)
        } : UU
      })) : [AU];
      var WU = -1;
      uU = tU(uU, NU(gU));
      var KU = pU(UU, (function(UU, FU, aU) {
        return {
          criteria: tU(uU, (function(uU) {
            return uU(UU)
          })),
          index: ++WU,
          value: UU
        }
      }));
      return nU(KU, (function(UU, uU) {
        return dU(UU, uU, FU)
      }))
    }
  },
  7500: UU => {
    UU.exports = function(UU) {
      return function(uU) {
        return null == uU ? void 0 : uU[UU]
      }
    }
  },
  7504: (UU, uU, FU) => {
    var tU = FU(6834);
    UU.exports = function(UU) {
      return function(uU) {
        return tU(uU, UU)
      }
    }
  },
  7134: UU => {
    var uU = Math.ceil,
      FU = Math.max;
    UU.exports = function(UU, tU, aU, gU) {
      for (var pU = -1, nU = FU(uU((tU - UU) / (aU || 1)), 0), NU = Array(nU); nU--;) NU[gU ? nU : ++pU] = UU, UU += aU;
      return NU
    }
  },
  7549: (UU, uU, FU) => {
    var tU = FU(7486),
      aU = FU(7558),
      gU = FU(7574);
    UU.exports = function(UU, uU) {
      return gU(aU(UU, uU, tU), UU + "")
    }
  },
  7578: (UU, uU, FU) => {
    var tU = FU(7587),
      aU = FU(7595),
      gU = FU(7486),
      pU = aU ? function(UU, uU) {
        return aU(UU, "toString", {
          configurable: !0,
          enumerable: !1,
          value: tU(uU),
          writable: !0
        })
      } : gU;
    UU.exports = pU
  },
  7730: UU => {
    UU.exports = function(UU, uU, FU) {
      var tU = -1,
        aU = UU.length;
      uU < 0 && (uU = -uU > aU ? 0 : aU + uU), (FU = FU > aU ? aU : FU) < 0 && (FU += aU), aU = uU > FU ? 0 : FU - uU >>> 0, uU >>>= 0;
      for (var gU = Array(aU); ++tU < aU;) gU[tU] = UU[tU + uU];
      return gU
    }
  },
  8006: (UU, uU, FU) => {
    var tU = FU(7509);
    UU.exports = function(UU, uU) {
      var FU;
      return tU(UU, (function(UU, tU, aU) {
        return !(FU = uU(UU, tU, aU))
      })), !!FU
    }
  },
  7539: UU => {
    UU.exports = function(UU, uU) {
      var FU = UU.length;
      for (UU.sort(uU); FU--;) UU[FU] = UU[FU].value;
      return UU
    }
  },
  7352: UU => {
    UU.exports = function(UU, uU) {
      for (var FU = -1, tU = Array(UU); ++FU < UU;) tU[FU] = uU(FU);
      return tU
    }
  },
  7043: (UU, uU, FU) => {
    var tU = FU(6783),
      aU = FU(7049),
      gU = FU(6814),
      pU = FU(6771),
      nU = tU ? tU.prototype : void 0,
      NU = nU ? nU.toString : void 0;
    UU.exports = function UU(uU) {
      if ("string" == typeof uU) return uU;
      if (gU(uU)) return aU(uU, UU) + "";
      if (pU(uU)) return NU ? NU.call(uU) : "";
      var FU = uU + "";
      return "0" == FU && 1 / uU == -1 / 0 ? "-0" : FU
    }
  },
  6757: (UU, uU, FU) => {
    var tU = FU(6762),
      aU = /^\s+/;
    UU.exports = function(UU) {
      return UU ? UU.slice(0, tU(UU) + 1).replace(aU, "") : UU
    }
  },
  7390: UU => {
    UU.exports = function(UU) {
      return function(uU) {
        return UU(uU)
      }
    }
  },
  7649: (UU, uU, FU) => {
    var tU = FU(7267),
      aU = FU(7656),
      gU = FU(7683),
      pU = FU(7279),
      nU = FU(7691),
      NU = FU(7298);
    UU.exports = function(UU, uU, FU) {
      var dU = -1,
        AU = aU,
        oU = UU.length,
        WU = !0,
        KU = [],
        xU = KU;
      if (FU) WU = !1, AU = gU;
      else if (oU >= 200) {
        var LU = uU ? null : nU(UU);
        if (LU) return NU(LU);
        WU = !1, AU = pU, xU = new tU
      } else xU = uU ? [] : KU;
      UU: for (; ++dU < oU;) {
        var eU = UU[dU],
          bU = uU ? uU(eU) : eU;
        if (eU = FU || 0 !== eU ? eU : 0, WU && bU === bU) {
          for (var qU = xU.length; qU--;)
            if (xU[qU] === bU) continue UU;
          uU && xU.push(bU), KU.push(eU)
        } else AU(xU, bU, FU) || (xU !== KU && xU.push(bU), KU.push(eU))
      }
      return KU
    }
  },
  7279: UU => {
    UU.exports = function(UU, uU) {
      return UU.has(uU)
    }
  },
  6839: (UU, uU, FU) => {
    var tU = FU(6814),
      aU = FU(6841),
      gU = FU(6849),
      pU = FU(7035);
    UU.exports = function(UU, uU) {
      return tU(UU) ? UU : aU(UU, uU) ? [UU] : gU(pU(UU))
    }
  },
  7722: (UU, uU, FU) => {
    var tU = FU(7730);
    UU.exports = function(UU, uU, FU) {
      var aU = UU.length;
      return FU = void 0 === FU ? aU : FU, !uU && FU >= aU ? UU : tU(UU, uU, FU)
    }
  },
  7547: (UU, uU, FU) => {
    var tU = FU(6771);
    UU.exports = function(UU, uU) {
      if (UU !== uU) {
        var FU = void 0 !== UU,
          aU = null === UU,
          gU = UU === UU,
          pU = tU(UU),
          nU = void 0 !== uU,
          NU = null === uU,
          dU = uU === uU,
          AU = tU(uU);
        if (!NU && !AU && !pU && UU > uU || pU && nU && dU && !NU && !AU || aU && nU && dU || !FU && dU || !gU) return 1;
        if (!aU && !pU && !AU && UU < uU || AU && FU && gU && !aU && !pU || NU && FU && gU || !nU && gU || !dU) return -1
      }
      return 0
    }
  },
  7541: (UU, uU, FU) => {
    var tU = FU(7547);
    UU.exports = function(UU, uU, FU) {
      for (var aU = -1, gU = UU.criteria, pU = uU.criteria, nU = gU.length, NU = FU.length; ++aU < nU;) {
        var dU = tU(gU[aU], pU[aU]);
        if (dU) return aU >= NU ? dU : dU * ("desc" == FU[aU] ? -1 : 1)
      }
      return UU.index - uU.index
    }
  },
  6911: (UU, uU, FU) => {
    var tU = FU(6738)["__core-js_shared__"];
    UU.exports = tU
  },
  7531: (UU, uU, FU) => {
    var tU = FU(7144);
    UU.exports = function(UU, uU) {
      return function(FU, aU) {
        if (null == FU) return FU;
        if (!tU(FU)) return UU(FU, aU);
        for (var gU = FU.length, pU = uU ? gU : -1, nU = Object(FU);
          (uU ? pU-- : ++pU < gU) && !1 !== aU(nU[pU], pU, nU););
        return FU
      }
    }
  },
  7527: UU => {
    UU.exports = function(UU) {
      return function(uU, FU, tU) {
        for (var aU = -1, gU = Object(uU), pU = tU(uU), nU = pU.length; nU--;) {
          var NU = pU[UU ? nU : ++aU];
          if (!1 === FU(gU[NU], NU, gU)) break
        }
        return uU
      }
    }
  },
  7720: (UU, uU, FU) => {
    var tU = FU(7722),
      aU = FU(7739),
      gU = FU(7747),
      pU = FU(7035);
    UU.exports = function(UU) {
      return function(uU) {
        uU = pU(uU);
        var FU = aU(uU) ? gU(uU) : void 0,
          nU = FU ? FU[0] : uU.charAt(0),
          NU = FU ? tU(FU, 1).join("") : uU.slice(1);
        return nU[UU]() + NU
      }
    }
  },
  8023: (UU, uU, FU) => {
    var tU = FU(7203),
      aU = FU(7144),
      gU = FU(7337);
    UU.exports = function(UU) {
      return function(uU, FU, pU) {
        var nU = Object(uU);
        if (!aU(uU)) {
          var NU = tU(FU, 3);
          uU = gU(uU), FU = function(UU) {
            return NU(nU[UU], UU, nU)
          }
        }
        var dU = UU(uU, FU, pU);
        return dU > -1 ? nU[NU ? uU[dU] : dU] : void 0
      }
    }
  },
  7128: (UU, uU, FU) => {
    var tU = FU(7134),
      aU = FU(7136),
      gU = FU(7157);
    UU.exports = function(UU) {
      return function(uU, FU, pU) {
        return pU && "number" != typeof pU && aU(uU, FU, pU) && (FU = pU = void 0), uU = gU(uU), void 0 === FU ? (FU = uU, uU = 0) : FU = gU(FU), pU = void 0 === pU ? uU < FU ? 1 : -1 : gU(pU), tU(uU, FU, pU, UU)
      }
    }
  },
  7691: (UU, uU, FU) => {
    var tU = FU(7442),
      aU = FU(7699),
      gU = FU(7298),
      pU = tU && 1 / gU(new tU([, -0]))[1] == 1 / 0 ? function(UU) {
        return new tU(UU)
      } : aU;
    UU.exports = pU
  },
  7595: (UU, uU, FU) => {
    var tU = FU(6891),
      aU = function() {
        try {
          var UU = tU(Object, "defineProperty");
          return UU({}, "", {}), UU
        } catch (uU) {}
      }();
    UU.exports = aU
  },
  7261: (UU, uU, FU) => {
    var tU = FU(7267),
      aU = FU(7276),
      gU = FU(7279);
    UU.exports = function(UU, uU, FU, pU, nU, NU) {
      var dU = 1 & FU,
        AU = UU.length,
        oU = uU.length;
      if (AU != oU && !(dU && oU > AU)) return !1;
      var WU = NU.get(UU),
        KU = NU.get(uU);
      if (WU && KU) return WU == uU && KU == UU;
      var xU = -1,
        LU = !0,
        eU = 2 & FU ? new tU : void 0;
      for (NU.set(UU, uU), NU.set(uU, UU); ++xU < AU;) {
        var bU = UU[xU],
          qU = uU[xU];
        if (pU) var CU = dU ? pU(qU, bU, xU, uU, UU, NU) : pU(bU, qU, xU, UU, uU, NU);
        if (void 0 !== CU) {
          if (CU) continue;
          LU = !1;
          break
        }
        if (eU) {
          if (!aU(uU, (function(UU, uU) {
              if (!gU(eU, uU) && (bU === UU || nU(bU, UU, FU, pU, NU))) return eU.push(uU)
            }))) {
            LU = !1;
            break
          }
        } else if (bU !== qU && !nU(bU, qU, FU, pU, NU)) {
          LU = !1;
          break
        }
      }
      return NU.delete(UU), NU.delete(uU), LU
    }
  },
  7281: (UU, uU, FU) => {
    var tU = FU(6783),
      aU = FU(7284),
      gU = FU(6966),
      pU = FU(7261),
      nU = FU(7291),
      NU = FU(7298),
      dU = tU ? tU.prototype : void 0,
      AU = dU ? dU.valueOf : void 0;
    UU.exports = function(UU, uU, FU, tU, dU, oU, WU) {
      switch (FU) {
        case "[object DataView]":
          if (UU.byteLength != uU.byteLength || UU.byteOffset != uU.byteOffset) return !1;
          UU = UU.buffer, uU = uU.buffer;
        case "[object ArrayBuffer]":
          return !(UU.byteLength != uU.byteLength || !oU(new aU(UU), new aU(uU)));
        case "[object Boolean]":
        case "[object Date]":
        case "[object Number]":
          return gU(+UU, +uU);
        case "[object Error]":
          return UU.name == uU.name && UU.message == uU.message;
        case "[object RegExp]":
        case "[object String]":
          return UU == uU + "";
        case "[object Map]":
          var KU = nU;
        case "[object Set]":
          var xU = 1 & tU;
          if (KU || (KU = NU), UU.size != uU.size && !xU) return !1;
          var LU = WU.get(UU);
          if (LU) return LU == uU;
          tU |= 2, WU.set(UU, uU);
          var eU = pU(KU(UU), KU(uU), tU, dU, oU, WU);
          return WU.delete(UU), eU;
        case "[object Symbol]":
          if (AU) return AU.call(UU) == AU.call(uU)
      }
      return !1
    }
  },
  7303: (UU, uU, FU) => {
    var tU = FU(7306),
      aU = Object.prototype.hasOwnProperty;
    UU.exports = function(UU, uU, FU, gU, pU, nU) {
      var NU = 1 & FU,
        dU = tU(UU),
        AU = dU.length;
      if (AU != tU(uU).length && !NU) return !1;
      for (var oU = AU; oU--;) {
        var WU = dU[oU];
        if (!(NU ? WU in uU : aU.call(uU, WU))) return !1
      }
      var KU = nU.get(UU),
        xU = nU.get(uU);
      if (KU && xU) return KU == uU && xU == UU;
      var LU = !0;
      nU.set(UU, uU), nU.set(uU, UU);
      for (var eU = NU; ++oU < AU;) {
        var bU = UU[WU = dU[oU]],
          qU = uU[WU];
        if (gU) var CU = NU ? gU(qU, bU, WU, uU, UU, nU) : gU(bU, qU, WU, UU, uU, nU);
        if (!(void 0 === CU ? bU === qU || pU(bU, qU, FU, gU, nU) : CU)) {
          LU = !1;
          break
        }
        eU || (eU = "constructor" == WU)
      }
      if (LU && !eU) {
        var vU = UU.constructor,
          iU = uU.constructor;
        vU == iU || !("constructor" in UU) || !("constructor" in uU) || "function" == typeof vU && vU instanceof vU && "function" == typeof iU && iU instanceof iU || (LU = !1)
      }
      return nU.delete(UU), nU.delete(uU), LU
    }
  },
  6745: (UU, uU, FU) => {
    var tU = "object" == typeof FU.g && FU.g && FU.g.Object === Object && FU.g;
    UU.exports = tU
  },
  7306: (UU, uU, FU) => {
    var tU = FU(7312),
      aU = FU(7315),
      gU = FU(7337);
    UU.exports = function(UU) {
      return tU(UU, gU, aU)
    }
  },
  6999: (UU, uU, FU) => {
    var tU = FU(7001);
    UU.exports = function(UU, uU) {
      var FU = UU.__data__;
      return tU(uU) ? FU["string" == typeof uU ? "string" : "hash"] : FU.map
    }
  },
  7449: (UU, uU, FU) => {
    var tU = FU(7457),
      aU = FU(7337);
    UU.exports = function(UU) {
      for (var uU = aU(UU), FU = uU.length; FU--;) {
        var gU = uU[FU],
          pU = UU[gU];
        uU[FU] = [gU, pU, tU(pU)]
      }
      return uU
    }
  },
  6891: (UU, uU, FU) => {
    var tU = FU(6896),
      aU = FU(6920);
    UU.exports = function(UU, uU) {
      var FU = aU(UU, uU);
      return tU(FU) ? FU : void 0
    }
  },
  7978: (UU, uU, FU) => {
    var tU = FU(7417)(Object.getPrototypeOf, Object);
    UU.exports = tU
  },
  6788: (UU, uU, FU) => {
    var tU = FU(6783),
      aU = Object.prototype,
      gU = aU.hasOwnProperty,
      pU = aU.toString,
      nU = tU ? tU.toStringTag : void 0;
    UU.exports = function(UU) {
      var uU = gU.call(UU, nU),
        FU = UU[nU];
      try {
        UU[nU] = void 0;
        var tU = !0
      } catch (NU) {}
      var aU = pU.call(UU);
      return tU && (uU ? UU[nU] = FU : delete UU[nU]), aU
    }
  },
  7315: (UU, uU, FU) => {
    var tU = FU(7324),
      aU = FU(7331),
      gU = Object.prototype.propertyIsEnumerable,
      pU = Object.getOwnPropertySymbols,
      nU = pU ? function(UU) {
        return null == UU ? [] : (UU = Object(UU), tU(pU(UU), (function(uU) {
          return gU.call(UU, uU)
        })))
      } : aU;
    UU.exports = nU
  },
  7421: (UU, uU, FU) => {
    var tU = FU(7425),
      aU = FU(6982),
      gU = FU(7434),
      pU = FU(7442),
      nU = FU(7447),
      NU = FU(6780),
      dU = FU(6916),
      AU = "[object Map]",
      oU = "[object Promise]",
      WU = "[object Set]",
      KU = "[object WeakMap]",
      xU = "[object DataView]",
      LU = dU(tU),
      eU = dU(aU),
      bU = dU(gU),
      qU = dU(pU),
      CU = dU(nU),
      vU = NU;
    (tU && vU(new tU(new ArrayBuffer(1))) != xU || aU && vU(new aU) != AU || gU && vU(gU.resolve()) != oU || pU && vU(new pU) != WU || nU && vU(new nU) != KU) && (vU = function(UU) {
      var uU = NU(UU),
        FU = "[object Object]" == uU ? UU.constructor : void 0,
        tU = FU ? dU(FU) : "";
      if (tU) switch (tU) {
        case LU:
          return xU;
        case eU:
          return AU;
        case bU:
          return oU;
        case qU:
          return WU;
        case CU:
          return KU
      }
      return uU
    }), UU.exports = vU
  },
  6920: UU => {
    UU.exports = function(UU, uU) {
      return null == UU ? void 0 : UU[uU]
    }
  },
  7483: (UU, uU, FU) => {
    var tU = FU(6839),
      aU = FU(7184),
      gU = FU(6814),
      pU = FU(7155),
      nU = FU(7152),
      NU = FU(7058);
    UU.exports = function(UU, uU, FU) {
      for (var dU = -1, AU = (uU = tU(uU, UU)).length, oU = !1; ++dU < AU;) {
        var WU = NU(uU[dU]);
        if (!(oU = null != UU && FU(UU, WU))) break;
        UU = UU[WU]
      }
      return oU || ++dU != AU ? oU : !!(AU = null == UU ? 0 : UU.length) && nU(AU) && pU(WU, AU) && (gU(UU) || aU(UU))
    }
  },
  7739: UU => {
    var uU = RegExp("[\\u200d\\ud800-\\udfff\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff\\ufe0e\\ufe0f]");
    UU.exports = function(UU) {
      return uU.test(UU)
    }
  },
  6881: (UU, uU, FU) => {
    var tU = FU(6886);
    UU.exports = function() {
      this.__data__ = tU ? tU(null) : {}, this.size = 0
    }
  },
  6925: UU => {
    UU.exports = function(UU) {
      var uU = this.has(UU) && delete this.__data__[UU];
      return this.size -= uU ? 1 : 0, uU
    }
  },
  6928: (UU, uU, FU) => {
    var tU = FU(6886),
      aU = Object.prototype.hasOwnProperty;
    UU.exports = function(UU) {
      var uU = this.__data__;
      if (tU) {
        var FU = uU[UU];
        return "__lodash_hash_undefined__" === FU ? void 0 : FU
      }
      return aU.call(uU, UU) ? uU[UU] : void 0
    }
  },
  6936: (UU, uU, FU) => {
    var tU = FU(6886),
      aU = Object.prototype.hasOwnProperty;
    UU.exports = function(UU) {
      var uU = this.__data__;
      return tU ? void 0 !== uU[UU] : aU.call(uU, UU)
    }
  },
  6942: (UU, uU, FU) => {
    var tU = FU(6886);
    UU.exports = function(UU, uU) {
      var FU = this.__data__;
      return this.size += this.has(UU) ? 0 : 1, FU[UU] = tU && void 0 === uU ? "__lodash_hash_undefined__" : uU, this
    }
  },
  7181: (UU, uU, FU) => {
    var tU = FU(6783),
      aU = FU(7184),
      gU = FU(6814),
      pU = tU ? tU.isConcatSpreadable : void 0;
    UU.exports = function(UU) {
      return gU(UU) || aU(UU) || !!(pU && UU && UU[pU])
    }
  },
  7155: UU => {
    var uU = /^(?:0|[1-9]\d*)$/;
    UU.exports = function(UU, FU) {
      var tU = typeof UU;
      return !!(FU = null == FU ? 9007199254740991 : FU) && ("number" == tU || "symbol" != tU && uU.test(UU)) && UU > -1 && UU % 1 == 0 && UU < FU
    }
  },
  7136: (UU, uU, FU) => {
    var tU = FU(6966),
      aU = FU(7144),
      gU = FU(7155),
      pU = FU(6725);
    UU.exports = function(UU, uU, FU) {
      if (!pU(FU)) return !1;
      var nU = typeof uU;
      return !!("number" == nU ? aU(FU) && gU(uU, FU.length) : "string" == nU && uU in FU) && tU(FU[uU], UU)
    }
  },
  6841: (UU, uU, FU) => {
    var tU = FU(6814),
      aU = FU(6771),
      gU = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
      pU = /^\w*$/;
    UU.exports = function(UU, uU) {
      if (tU(UU)) return !1;
      var FU = typeof UU;
      return !("number" != FU && "symbol" != FU && "boolean" != FU && null != UU && !aU(UU)) || (pU.test(UU) || !gU.test(UU) || null != uU && UU in Object(uU))
    }
  },
  7001: UU => {
    UU.exports = function(UU) {
      var uU = typeof UU;
      return "string" == uU || "number" == uU || "symbol" == uU || "boolean" == uU ? "__proto__" !== UU : null === UU
    }
  },
  6907: (UU, uU, FU) => {
    var tU = FU(6911),
      aU = function() {
        var UU = /[^.]+$/.exec(tU && tU.keys && tU.keys.IE_PROTO || "");
        return UU ? "Symbol(src)_1." + UU : ""
      }();
    UU.exports = function(UU) {
      return !!aU && aU in UU
    }
  },
  7405: UU => {
    var uU = Object.prototype;
    UU.exports = function(UU) {
      var FU = UU && UU.constructor;
      return UU === ("function" == typeof FU && FU.prototype || uU)
    }
  },
  7457: (UU, uU, FU) => {
    var tU = FU(6725);
    UU.exports = function(UU) {
      return UU === UU && !tU(UU)
    }
  },
  6957: UU => {
    UU.exports = function() {
      this.__data__ = [], this.size = 0
    }
  },
  6959: (UU, uU, FU) => {
    var tU = FU(6961),
      aU = Array.prototype.splice;
    UU.exports = function(UU) {
      var uU = this.__data__,
        FU = tU(uU, UU);
      return !(FU < 0) && (FU == uU.length - 1 ? uU.pop() : aU.call(uU, FU, 1), --this.size, !0)
    }
  },
  6970: (UU, uU, FU) => {
    var tU = FU(6961);
    UU.exports = function(UU) {
      var uU = this.__data__,
        FU = tU(uU, UU);
      return FU < 0 ? void 0 : uU[FU][1]
    }
  },
  6973: (UU, uU, FU) => {
    var tU = FU(6961);
    UU.exports = function(UU) {
      return tU(this.__data__, UU) > -1
    }
  },
  6975: (UU, uU, FU) => {
    var tU = FU(6961);
    UU.exports = function(UU, uU) {
      var FU = this.__data__,
        aU = tU(FU, UU);
      return aU < 0 ? (++this.size, FU.push([UU, uU])) : FU[aU][1] = uU, this
    }
  },
  6871: (UU, uU, FU) => {
    var tU = FU(6873),
      aU = FU(6950),
      gU = FU(6982);
    UU.exports = function() {
      this.size = 0, this.__data__ = {
        hash: new tU,
        map: new(gU || aU),
        string: new tU
      }
    }
  },
  6990: (UU, uU, FU) => {
    var tU = FU(6999);
    UU.exports = function(UU) {
      var uU = tU(this, UU).delete(UU);
      return this.size -= uU ? 1 : 0, uU
    }
  },
  7009: (UU, uU, FU) => {
    var tU = FU(6999);
    UU.exports = function(UU) {
      return tU(this, UU).get(UU)
    }
  },
  7018: (UU, uU, FU) => {
    var tU = FU(6999);
    UU.exports = function(UU) {
      return tU(this, UU).has(UU)
    }
  },
  7026: (UU, uU, FU) => {
    var tU = FU(6999);
    UU.exports = function(UU, uU) {
      var FU = tU(this, UU),
        aU = FU.size;
      return FU.set(UU, uU), this.size += FU.size == aU ? 0 : 1, this
    }
  },
  7291: UU => {
    UU.exports = function(UU) {
      var uU = -1,
        FU = Array(UU.size);
      return UU.forEach((function(UU, tU) {
        FU[++uU] = [tU, UU]
      })), FU
    }
  },
  7465: UU => {
    UU.exports = function(UU, uU) {
      return function(FU) {
        return null != FU && (FU[UU] === uU && (void 0 !== uU || UU in Object(FU)))
      }
    }
  },
  6851: (UU, uU, FU) => {
    var tU = FU(6860);
    UU.exports = function(UU) {
      var uU = tU(UU, (function(UU) {
          return 500 === FU.size && FU.clear(), UU
        })),
        FU = uU.cache;
      return uU
    }
  },
  6886: (UU, uU, FU) => {
    var tU = FU(6891)(Object, "create");
    UU.exports = tU
  },
  7414: (UU, uU, FU) => {
    var tU = FU(7417)(Object.keys, Object);
    UU.exports = tU
  },
  7393: (UU, uU, FU) => {
    UU = FU.nmd(UU);
    var tU = FU(6745),
      aU = uU && !uU.nodeType && uU,
      gU = aU && UU && !UU.nodeType && UU,
      pU = gU && gU.exports === aU && tU.process,
      nU = function() {
        try {
          var UU = gU && gU.require && gU.require("util").types;
          return UU || pU && pU.binding && pU.binding("util")
        } catch (uU) {}
      }();
    UU.exports = nU
  },
  6795: UU => {
    var uU = Object.prototype.toString;
    UU.exports = function(UU) {
      return uU.call(UU)
    }
  },
  7417: UU => {
    UU.exports = function(UU, uU) {
      return function(FU) {
        return UU(uU(FU))
      }
    }
  },
  7558: (UU, uU, FU) => {
    var tU = FU(7565),
      aU = Math.max;
    UU.exports = function(UU, uU, FU) {
      return uU = aU(void 0 === uU ? UU.length - 1 : uU, 0),
        function() {
          for (var gU = arguments, pU = -1, nU = aU(gU.length - uU, 0), NU = Array(nU); ++pU < nU;) NU[pU] = gU[uU + pU];
          pU = -1;
          for (var dU = Array(uU + 1); ++pU < uU;) dU[pU] = gU[pU];
          return dU[uU] = FU(NU), tU(UU, this, dU)
        }
    }
  },
  6738: (UU, uU, FU) => {
    var tU = FU(6745),
      aU = "object" == typeof self && self && self.Object === Object && self,
      gU = tU || aU || Function("return this")();
    UU.exports = gU
  },
  7271: UU => {
    UU.exports = function(UU) {
      return this.__data__.set(UU, "__lodash_hash_undefined__"), this
    }
  },
  7273: UU => {
    UU.exports = function(UU) {
      return this.__data__.has(UU)
    }
  },
  7298: UU => {
    UU.exports = function(UU) {
      var uU = -1,
        FU = Array(UU.size);
      return UU.forEach((function(UU) {
        FU[++uU] = UU
      })), FU
    }
  },
  7574: (UU, uU, FU) => {
    var tU = FU(7578),
      aU = FU(7598)(tU);
    UU.exports = aU
  },
  7598: UU => {
    var uU = Date.now;
    UU.exports = function(UU) {
      var FU = 0,
        tU = 0;
      return function() {
        var aU = uU(),
          gU = 16 - (aU - tU);
        if (tU = aU, gU > 0) {
          if (++FU >= 800) return arguments[0]
        } else FU = 0;
        return UU.apply(void 0, arguments)
      }
    }
  },
  7223: (UU, uU, FU) => {
    var tU = FU(6950);
    UU.exports = function() {
      this.__data__ = new tU, this.size = 0
    }
  },
  7226: UU => {
    UU.exports = function(UU) {
      var uU = this.__data__,
        FU = uU.delete(UU);
      return this.size = uU.size, FU
    }
  },
  7228: UU => {
    UU.exports = function(UU) {
      return this.__data__.get(UU)
    }
  },
  7234: UU => {
    UU.exports = function(UU) {
      return this.__data__.has(UU)
    }
  },
  7241: (UU, uU, FU) => {
    var tU = FU(6950),
      aU = FU(6982),
      gU = FU(6869);
    UU.exports = function(UU, uU) {
      var FU = this.__data__;
      if (FU instanceof tU) {
        var pU = FU.__data__;
        if (!aU || pU.length < 199) return pU.push([UU, uU]), this.size = ++FU.size, this;
        FU = this.__data__ = new gU(pU)
      }
      return FU.set(UU, uU), this.size = FU.size, this
    }
  },
  7676: UU => {
    UU.exports = function(UU, uU, FU) {
      for (var tU = FU - 1, aU = UU.length; ++tU < aU;)
        if (UU[tU] === uU) return tU;
      return -1
    }
  },
  7747: (UU, uU, FU) => {
    var tU = FU(7752),
      aU = FU(7739),
      gU = FU(7759);
    UU.exports = function(UU) {
      return aU(UU) ? gU(UU) : tU(UU)
    }
  },
  6849: (UU, uU, FU) => {
    var tU = FU(6851),
      aU = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
      gU = /\\(\\)?/g,
      pU = tU((function(UU) {
        var uU = [];
        return 46 === UU.charCodeAt(0) && uU.push(""), UU.replace(aU, (function(UU, FU, tU, aU) {
          uU.push(tU ? aU.replace(gU, "$1") : FU || UU)
        })), uU
      }));
    UU.exports = pU
  },
  7058: (UU, uU, FU) => {
    var tU = FU(6771);
    UU.exports = function(UU) {
      if ("string" == typeof UU || tU(UU)) return UU;
      var uU = UU + "";
      return "0" == uU && 1 / UU == -1 / 0 ? "-0" : uU
    }
  },
  6916: UU => {
    var uU = Function.prototype.toString;
    UU.exports = function(UU) {
      if (null != UU) {
        try {
          return uU.call(UU)
        } catch (FU) {}
        try {
          return UU + ""
        } catch (FU) {}
      }
      return ""
    }
  },
  6762: UU => {
    var uU = /\s/;
    UU.exports = function(UU) {
      for (var FU = UU.length; FU-- && uU.test(UU.charAt(FU)););
      return FU
    }
  },
  7759: UU => {
    var uU = "\\ud800-\\udfff",
      FU = "[" + uU + "]",
      tU = "[\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff]",
      aU = "\\ud83c[\\udffb-\\udfff]",
      gU = "[^" + uU + "]",
      pU = "(?:\\ud83c[\\udde6-\\uddff]){2}",
      nU = "[\\ud800-\\udbff][\\udc00-\\udfff]",
      NU = "(?:" + tU + "|" + aU + ")" + "?",
      dU = "[\\ufe0e\\ufe0f]?",
      AU = dU + NU + ("(?:\\u200d(?:" + [gU, pU, nU].join("|") + ")" + dU + NU + ")*"),
      oU = "(?:" + [gU + tU + "?", tU, pU, nU, FU].join("|") + ")",
      WU = RegExp(aU + "(?=" + aU + ")|" + oU + AU, "g");
    UU.exports = function(UU) {
      return UU.match(WU) || []
    }
  },
  7587: UU => {
    UU.exports = function(UU) {
      return function() {
        return UU
      }
    }
  },
  6717: (UU, uU, FU) => {
    var tU = FU(6725),
      aU = FU(6732),
      gU = FU(6750),
      pU = Math.max,
      nU = Math.min;
    UU.exports = function(UU, uU, FU) {
      var NU, dU, AU, oU, WU, KU, xU = 0,
        LU = !1,
        eU = !1,
        bU = !0;
      if ("function" != typeof UU) throw new TypeError("Expected a function");

      function qU(uU) {
        var FU = NU,
          tU = dU;
        return NU = dU = void 0, xU = uU, oU = UU.apply(tU, FU)
      }

      function CU(UU) {
        var FU = UU - KU;
        return void 0 === KU || FU >= uU || FU < 0 || eU && UU - xU >= AU
      }

      function vU() {
        var UU = aU();
        if (CU(UU)) return iU(UU);
        WU = setTimeout(vU, function(UU) {
          var FU = uU - (UU - KU);
          return eU ? nU(FU, AU - (UU - xU)) : FU
        }(UU))
      }

      function iU(UU) {
        return WU = void 0, bU && NU ? qU(UU) : (NU = dU = void 0, oU)
      }

      function sU() {
        var UU = aU(),
          FU = CU(UU);
        if (NU = arguments, dU = this, KU = UU, FU) {
          if (void 0 === WU) return function(UU) {
            return xU = UU, WU = setTimeout(vU, uU), LU ? qU(UU) : oU
          }(KU);
          if (eU) return clearTimeout(WU), WU = setTimeout(vU, uU), qU(KU)
        }
        return void 0 === WU && (WU = setTimeout(vU, uU)), oU
      }
      return uU = gU(uU) || 0, tU(FU) && (LU = !!FU.leading, AU = (eU = "maxWait" in FU) ? pU(gU(FU.maxWait) || 0, uU) : AU, bU = "trailing" in FU ? !!FU.trailing : bU), sU.cancel = function() {
        void 0 !== WU && clearTimeout(WU), xU = 0, NU = KU = dU = WU = void 0
      }, sU.flush = function() {
        return void 0 === WU ? oU : iU(aU())
      }, sU
    }
  },
  6966: UU => {
    UU.exports = function(UU, uU) {
      return UU === uU || UU !== UU && uU !== uU
    }
  },
  7932: (UU, uU, FU) => {
    var tU = FU(7935),
      aU = FU(7939),
      gU = FU(7203),
      pU = FU(6814),
      nU = FU(7136);
    UU.exports = function(UU, uU, FU) {
      var NU = pU(UU) ? tU : aU;
      return FU && nU(UU, uU, FU) && (uU = void 0), NU(UU, gU(uU, 3))
    }
  },
  8019: (UU, uU, FU) => {
    var tU = FU(8023)(FU(8027));
    UU.exports = tU
  },
  8027: (UU, uU, FU) => {
    var tU = FU(7669),
      aU = FU(7203),
      gU = FU(8030),
      pU = Math.max;
    UU.exports = function(UU, uU, FU) {
      var nU = null == UU ? 0 : UU.length;
      if (!nU) return -1;
      var NU = null == FU ? 0 : gU(FU);
      return NU < 0 && (NU = pU(nU + NU, 0)), tU(UU, aU(uU, 3), NU)
    }
  },
  7866: (UU, uU, FU) => {
    var tU = FU(7172),
      aU = FU(7872);
    UU.exports = function(UU, uU) {
      return tU(aU(UU, uU), 1)
    }
  },
  6826: (UU, uU, FU) => {
    var tU = FU(6834);
    UU.exports = function(UU, uU, FU) {
      var aU = null == UU ? void 0 : tU(UU, uU);
      return void 0 === aU ? FU : aU
    }
  },
  7472: (UU, uU, FU) => {
    var tU = FU(7477),
      aU = FU(7483);
    UU.exports = function(UU, uU) {
      return null != UU && aU(UU, uU, tU)
    }
  },
  7486: UU => {
    UU.exports = function(UU) {
      return UU
    }
  },
  7184: (UU, uU, FU) => {
    var tU = FU(7191),
      aU = FU(6800),
      gU = Object.prototype,
      pU = gU.hasOwnProperty,
      nU = gU.propertyIsEnumerable,
      NU = tU(function() {
        return arguments
      }()) ? tU : function(UU) {
        return aU(UU) && pU.call(UU, "callee") && !nU.call(UU, "callee")
      };
    UU.exports = NU
  },
  6814: UU => {
    var uU = Array.isArray;
    UU.exports = uU
  },
  7144: (UU, uU, FU) => {
    var tU = FU(6898),
      aU = FU(7152);
    UU.exports = function(UU) {
      return null != UU && aU(UU.length) && !tU(UU)
    }
  },
  7983: (UU, uU, FU) => {
    var tU = FU(6780),
      aU = FU(6800);
    UU.exports = function(UU) {
      return !0 === UU || !1 === UU || aU(UU) && "[object Boolean]" == tU(UU)
    }
  },
  7359: (UU, uU, FU) => {
    UU = FU.nmd(UU);
    var tU = FU(6738),
      aU = FU(7367),
      gU = uU && !uU.nodeType && uU,
      pU = gU && UU && !UU.nodeType && UU,
      nU = pU && pU.exports === gU ? tU.po : void 0,
      NU = (nU ? nU.isBuffer : void 0) || aU;
    UU.exports = NU
  },
  7876: (UU, uU, FU) => {
    var tU = FU(7243);
    UU.exports = function(UU, uU) {
      return tU(UU, uU)
    }
  },
  6898: (UU, uU, FU) => {
    var tU = FU(6780),
      aU = FU(6725);
    UU.exports = function(UU) {
      if (!aU(UU)) return !1;
      var uU = tU(UU);
      return "[object Function]" == uU || "[object GeneratorFunction]" == uU || "[object AsyncFunction]" == uU || "[object Proxy]" == uU
    }
  },
  7152: UU => {
    UU.exports = function(UU) {
      return "number" == typeof UU && UU > -1 && UU % 1 == 0 && UU <= 9007199254740991
    }
  },
  6820: (UU, uU, FU) => {
    var tU = FU(6822);
    UU.exports = function(UU) {
      return tU(UU) && UU != +UU
    }
  },
  7067: UU => {
    UU.exports = function(UU) {
      return null == UU
    }
  },
  6822: (UU, uU, FU) => {
    var tU = FU(6780),
      aU = FU(6800);
    UU.exports = function(UU) {
      return "number" == typeof UU || aU(UU) && "[object Number]" == tU(UU)
    }
  },
  6725: UU => {
    UU.exports = function(UU) {
      var uU = typeof UU;
      return null != UU && ("object" == uU || "function" == uU)
    }
  },
  6800: UU => {
    UU.exports = function(UU) {
      return null != UU && "object" == typeof UU
    }
  },
  7969: (UU, uU, FU) => {
    var tU = FU(6780),
      aU = FU(7978),
      gU = FU(6800),
      pU = Function.prototype,
      nU = Object.prototype,
      NU = pU.toString,
      dU = nU.hasOwnProperty,
      AU = NU.call(Object);
    UU.exports = function(UU) {
      if (!gU(UU) || "[object Object]" != tU(UU)) return !1;
      var uU = aU(UU);
      if (null === uU) return !0;
      var FU = dU.call(uU, "constructor") && uU.constructor;
      return "function" == typeof FU && FU instanceof FU && NU.call(FU) == AU
    }
  },
  6809: (UU, uU, FU) => {
    var tU = FU(6780),
      aU = FU(6814),
      gU = FU(6800);
    UU.exports = function(UU) {
      return "string" == typeof UU || !aU(UU) && gU(UU) && "[object String]" == tU(UU)
    }
  },
  6771: (UU, uU, FU) => {
    var tU = FU(6780),
      aU = FU(6800);
    UU.exports = function(UU) {
      return "symbol" == typeof UU || aU(UU) && "[object Symbol]" == tU(UU)
    }
  },
  7376: (UU, uU, FU) => {
    var tU = FU(7381),
      aU = FU(7390),
      gU = FU(7393),
      pU = gU && gU.isTypedArray,
      nU = pU ? aU(pU) : tU;
    UU.exports = nU
  },
  7337: (UU, uU, FU) => {
    var tU = FU(7345),
      aU = FU(7400),
      gU = FU(7144);
    UU.exports = function(UU) {
      return gU(UU) ? tU(UU) : aU(UU)
    }
  },
  7957: UU => {
    UU.exports = function(UU) {
      var uU = null == UU ? 0 : UU.length;
      return uU ? UU[uU - 1] : void 0
    }
  },
  7872: (UU, uU, FU) => {
    var tU = FU(7049),
      aU = FU(7203),
      gU = FU(7507),
      pU = FU(6814);
    UU.exports = function(UU, uU) {
      return (pU(UU) ? tU : gU)(UU, aU(uU, 3))
    }
  },
  7921: (UU, uU, FU) => {
    var tU = FU(7925),
      aU = FU(7518),
      gU = FU(7203);
    UU.exports = function(UU, uU) {
      var FU = {};
      return uU = gU(uU, 3), aU(UU, (function(UU, aU, gU) {
        tU(FU, aU, uU(UU, aU, gU))
      })), FU
    }
  },
  7834: (UU, uU, FU) => {
    var tU = FU(7843),
      aU = FU(7848),
      gU = FU(7486);
    UU.exports = function(UU) {
      return UU && UU.length ? tU(UU, gU, aU) : void 0
    }
  },
  6860: (UU, uU, FU) => {
    var tU = FU(6869);

    function aU(UU, uU) {
      if ("function" != typeof UU || null != uU && "function" != typeof uU) throw new TypeError("Expected a function");
      var FU = function() {
        var tU = arguments,
          aU = uU ? uU.apply(this, tU) : tU[0],
          gU = FU.cache;
        if (gU.has(aU)) return gU.get(aU);
        var pU = UU.apply(this, tU);
        return FU.cache = gU.set(aU, pU) || gU, pU
      };
      return FU.cache = new(aU.Cache || tU), FU
    }
    aU.Cache = tU, UU.exports = aU
  },
  7856: (UU, uU, FU) => {
    var tU = FU(7843),
      aU = FU(7861),
      gU = FU(7486);
    UU.exports = function(UU) {
      return UU && UU.length ? tU(UU, gU, aU) : void 0
    }
  },
  7699: UU => {
    UU.exports = function() {}
  },
  6732: (UU, uU, FU) => {
    var tU = FU(6738);
    UU.exports = function() {
      return tU.Date.now()
    }
  },
  7494: (UU, uU, FU) => {
    var tU = FU(7500),
      aU = FU(7504),
      gU = FU(6841),
      pU = FU(7058);
    UU.exports = function(UU) {
      return gU(UU) ? tU(pU(UU)) : aU(UU)
    }
  },
  7119: (UU, uU, FU) => {
    var tU = FU(7128)();
    UU.exports = tU
  },
  8001: (UU, uU, FU) => {
    var tU = FU(7276),
      aU = FU(7203),
      gU = FU(8006),
      pU = FU(6814),
      nU = FU(7136);
    UU.exports = function(UU, uU, FU) {
      var NU = pU(UU) ? tU : gU;
      return FU && nU(UU, uU, FU) && (uU = void 0), NU(UU, aU(uU, 3))
    }
  },
  7165: (UU, uU, FU) => {
    var tU = FU(7172),
      aU = FU(7199),
      gU = FU(7549),
      pU = FU(7136),
      nU = gU((function(UU, uU) {
        if (null == UU) return [];
        var FU = uU.length;
        return FU > 1 && pU(UU, uU[0], uU[1]) ? uU = [] : FU > 2 && pU(uU[0], uU[1], uU[2]) && (uU = [uU[0]]), aU(UU, tU(uU, 1), [])
      }));
    UU.exports = nU
  },
  7331: UU => {
    UU.exports = function() {
      return []
    }
  },
  7367: UU => {
    UU.exports = function() {
      return !1
    }
  },
  6708: (UU, uU, FU) => {
    var tU = FU(6717),
      aU = FU(6725);
    UU.exports = function(UU, uU, FU) {
      var gU = !0,
        pU = !0;
      if ("function" != typeof UU) throw new TypeError("Expected a function");
      return aU(FU) && (gU = "leading" in FU ? !!FU.leading : gU, pU = "trailing" in FU ? !!FU.trailing : pU), tU(UU, uU, {
        leading: gU,
        maxWait: uU,
        trailing: pU
      })
    }
  },
  7157: (UU, uU, FU) => {
    var tU = FU(6750),
      aU = 1 / 0;
    UU.exports = function(UU) {
      return UU ? (UU = tU(UU)) === aU || UU === -1 / 0 ? 17976931348623157e292 * (UU < 0 ? -1 : 1) : UU === UU ? UU : 0 : 0 === UU ? UU : 0
    }
  },
  8030: (UU, uU, FU) => {
    var tU = FU(7157);
    UU.exports = function(UU) {
      var uU = tU(UU),
        FU = uU % 1;
      return uU === uU ? FU ? uU - FU : uU : 0
    }
  },
  6750: (UU, uU, FU) => {
    var tU = FU(6757),
      aU = FU(6725),
      gU = FU(6771),
      pU = /^[-+]0x[0-9a-f]+$/i,
      nU = /^0b[01]+$/i,
      NU = /^0o[0-7]+$/i,
      dU = parseInt;
    UU.exports = function(UU) {
      if ("number" == typeof UU) return UU;
      if (gU(UU)) return NaN;
      if (aU(UU)) {
        var uU = "function" == typeof UU.valueOf ? UU.valueOf() : UU;
        UU = aU(uU) ? uU + "" : uU
      }
      if ("string" != typeof UU) return 0 === UU ? UU : +UU;
      UU = tU(UU);
      var FU = nU.test(UU);
      return FU || NU.test(UU) ? dU(UU.slice(2), FU ? 2 : 8) : pU.test(UU) ? NaN : +UU
    }
  },
  7035: (UU, uU, FU) => {
    var tU = FU(7043);
    UU.exports = function(UU) {
      return null == UU ? "" : tU(UU)
    }
  },
  7644: (UU, uU, FU) => {
    var tU = FU(7203),
      aU = FU(7649);
    UU.exports = function(UU, uU) {
      return UU && UU.length ? aU(UU, tU(uU, 2)) : []
    }
  },
  7715: (UU, uU, FU) => {
    var tU = FU(7720)("toUpperCase");
    UU.exports = tU
  },
  7799: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => ru
    });
    var tU = FU(55),
      aU = FU(6586),
      gU = FU.n(aU);
    const {
      getOwnPropertyNames: pU,
      getOwnPropertySymbols: nU
    } = Object, {
      hasOwnProperty: NU
    } = Object.prototype;

    function dU(UU, uU) {
      return function(FU, tU, aU) {
        return UU(FU, tU, aU) && uU(FU, tU, aU)
      }
    }

    function AU(UU) {
      return function(uU, FU, tU) {
        if (!uU || !FU || "object" !== typeof uU || "object" !== typeof FU) return UU(uU, FU, tU);
        const {
          cache: aU
        } = tU, gU = aU.get(uU), pU = aU.get(FU);
        if (gU && pU) return gU === FU && pU === uU;
        aU.set(uU, FU), aU.set(FU, uU);
        const nU = UU(uU, FU, tU);
        return aU.delete(uU), aU.delete(FU), nU
      }
    }

    function oU(UU) {
      return pU(UU).concat(nU(UU))
    }
    const WU = Object.hasOwn || ((UU, uU) => NU.call(UU, uU));

    function KU(UU, uU) {
      return UU === uU || !UU && !uU && UU !== UU && uU !== uU
    }
    const {
      getOwnPropertyDescriptor: xU,
      keys: LU
    } = Object;

    function eU(UU, uU) {
      return UU.byteLength === uU.byteLength && zU(new Uint8Array(UU), new Uint8Array(uU))
    }

    function bU(UU, uU, FU) {
      let tU = UU.length;
      if (uU.length !== tU) return !1;
      for (; tU-- > 0;)
        if (!FU.equals(UU[tU], uU[tU], tU, tU, UU, uU, FU)) return !1;
      return !0
    }

    function qU(UU, uU) {
      return UU.byteLength === uU.byteLength && zU(new Uint8Array(UU.buffer, UU.byteOffset, UU.byteLength), new Uint8Array(uU.buffer, uU.byteOffset, uU.byteLength))
    }

    function CU(UU, uU) {
      return KU(UU.getTime(), uU.getTime())
    }

    function vU(UU, uU) {
      return UU.name === uU.name && UU.message === uU.message && UU.cause === uU.cause && UU.stack === uU.stack
    }

    function iU(UU, uU) {
      return UU === uU
    }

    function sU(UU, uU, FU) {
      const tU = UU.size;
      if (tU !== uU.size) return !1;
      if (!tU) return !0;
      const aU = new Array(tU),
        gU = UU.entries();
      let pU, nU, NU = 0;
      for (;
        (pU = gU.next()) && !pU.done;) {
        const tU = uU.entries();
        let gU = !1,
          dU = 0;
        for (;
          (nU = tU.next()) && !nU.done;) {
          if (aU[dU]) {
            dU++;
            continue
          }
          const tU = pU.value,
            AU = nU.value;
          if (FU.equals(tU[0], AU[0], NU, dU, UU, uU, FU) && FU.equals(tU[1], AU[1], tU[0], AU[0], UU, uU, FU)) {
            gU = aU[dU] = !0;
            break
          }
          dU++
        }
        if (!gU) return !1;
        NU++
      }
      return !0
    }
    const GU = KU;

    function PU(UU, uU, FU) {
      const tU = LU(UU);
      let aU = tU.length;
      if (LU(uU).length !== aU) return !1;
      for (; aU-- > 0;)
        if (!SU(UU, uU, FU, tU[aU])) return !1;
      return !0
    }

    function hU(UU, uU, FU) {
      const tU = oU(UU);
      let aU, gU, pU, nU = tU.length;
      if (oU(uU).length !== nU) return !1;
      for (; nU-- > 0;) {
        if (aU = tU[nU], !SU(UU, uU, FU, aU)) return !1;
        if (gU = xU(UU, aU), pU = xU(uU, aU), (gU || pU) && (!gU || !pU || gU.configurable !== pU.configurable || gU.enumerable !== pU.enumerable || gU.writable !== pU.writable)) return !1
      }
      return !0
    }

    function EU(UU, uU) {
      return KU(UU.valueOf(), uU.valueOf())
    }

    function yU(UU, uU) {
      return UU.source === uU.source && UU.flags === uU.flags
    }

    function cU(UU, uU, FU) {
      const tU = UU.size;
      if (tU !== uU.size) return !1;
      if (!tU) return !0;
      const aU = new Array(tU),
        gU = UU.values();
      let pU, nU;
      for (;
        (pU = gU.next()) && !pU.done;) {
        const tU = uU.values();
        let gU = !1,
          NU = 0;
        for (;
          (nU = tU.next()) && !nU.done;) {
          if (!aU[NU] && FU.equals(pU.value, nU.value, pU.value, nU.value, UU, uU, FU)) {
            gU = aU[NU] = !0;
            break
          }
          NU++
        }
        if (!gU) return !1
      }
      return !0
    }

    function zU(UU, uU) {
      let FU = UU.byteLength;
      if (uU.byteLength !== FU || UU.byteOffset !== uU.byteOffset) return !1;
      for (; FU-- > 0;)
        if (UU[FU] !== uU[FU]) return !1;
      return !0
    }

    function JU(UU, uU) {
      return UU.hostname === uU.hostname && UU.pathname === uU.pathname && UU.protocol === uU.protocol && UU.port === uU.port && UU.hash === uU.hash && UU.username === uU.username && UU.password === uU.password
    }

    function SU(UU, uU, FU, tU) {
      return !("_owner" !== tU && "__o" !== tU && "__v" !== tU || !UU.$$typeof && !uU.$$typeof) || WU(uU, tU) && FU.equals(UU[tU], uU[tU], tU, tU, UU, uU, FU)
    }
    const ZU = {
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
      jU = Object.prototype.toString;

    function QU(UU) {
      let {
        areArrayBuffersEqual: uU,
        areArraysEqual: FU,
        areDataViewsEqual: tU,
        areDatesEqual: aU,
        areErrorsEqual: gU,
        areFunctionsEqual: pU,
        areMapsEqual: nU,
        areNumbersEqual: NU,
        areObjectsEqual: dU,
        arePrimitiveWrappersEqual: AU,
        areRegExpsEqual: oU,
        areSetsEqual: WU,
        areTypedArraysEqual: KU,
        areUrlsEqual: xU,
        unknownTagComparators: LU
      } = UU;
      return function(UU, eU, bU) {
        if (UU === eU) return !0;
        if (null == UU || null == eU) return !1;
        const qU = typeof UU;
        if (qU !== typeof eU) return !1;
        if ("object" !== qU) return "number" === qU ? NU(UU, eU, bU) : "function" === qU && pU(UU, eU, bU);
        const CU = UU.constructor;
        if (CU !== eU.constructor) return !1;
        if (CU === Object) return dU(UU, eU, bU);
        if (Array.isArray(UU)) return FU(UU, eU, bU);
        if (CU === Date) return aU(UU, eU, bU);
        if (CU === RegExp) return oU(UU, eU, bU);
        if (CU === Map) return nU(UU, eU, bU);
        if (CU === Set) return WU(UU, eU, bU);
        const vU = jU.call(UU);
        if ("[object Date]" === vU) return aU(UU, eU, bU);
        if ("[object RegExp]" === vU) return oU(UU, eU, bU);
        if ("[object Map]" === vU) return nU(UU, eU, bU);
        if ("[object Set]" === vU) return WU(UU, eU, bU);
        if ("[object Object]" === vU) return "function" !== typeof UU.then && "function" !== typeof eU.then && dU(UU, eU, bU);
        if ("[object URL]" === vU) return xU(UU, eU, bU);
        if ("[object Error]" === vU) return gU(UU, eU, bU);
        if ("[object Arguments]" === vU) return dU(UU, eU, bU);
        if (ZU[vU]) return KU(UU, eU, bU);
        if ("[object ArrayBuffer]" === vU) return uU(UU, eU, bU);
        if ("[object DataView]" === vU) return tU(UU, eU, bU);
        if ("[object Boolean]" === vU || "[object Number]" === vU || "[object String]" === vU) return AU(UU, eU, bU);
        if (LU) {
          let uU = LU[vU];
          if (!uU) {
            const FU = null != (iU = UU) ? iU[Symbol.toStringTag] : void 0;
            FU && (uU = LU[FU])
          }
          if (uU) return uU(UU, eU, bU)
        }
        var iU;
        return !1
      }
    }
    const rU = IU();
    IU({
      strict: !0
    }), IU({
      circular: !0
    }), IU({
      circular: !0,
      strict: !0
    }), IU({
      createInternalComparator: () => KU
    }), IU({
      strict: !0,
      createInternalComparator: () => KU
    }), IU({
      circular: !0,
      createInternalComparator: () => KU
    }), IU({
      circular: !0,
      createInternalComparator: () => KU,
      strict: !0
    });

    function IU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        circular: uU = !1,
        createInternalComparator: FU,
        createState: tU,
        strict: aU = !1
      } = UU, gU = function(UU) {
        let {
          circular: uU,
          createCustomConfig: FU,
          strict: tU
        } = UU, aU = {
          areArrayBuffersEqual: eU,
          areArraysEqual: tU ? hU : bU,
          areDataViewsEqual: qU,
          areDatesEqual: CU,
          areErrorsEqual: vU,
          areFunctionsEqual: iU,
          areMapsEqual: tU ? dU(sU, hU) : sU,
          areNumbersEqual: GU,
          areObjectsEqual: tU ? hU : PU,
          arePrimitiveWrappersEqual: EU,
          areRegExpsEqual: yU,
          areSetsEqual: tU ? dU(cU, hU) : cU,
          areTypedArraysEqual: tU ? dU(zU, hU) : zU,
          areUrlsEqual: JU,
          unknownTagComparators: void 0
        };
        if (FU && (aU = Object.assign({}, aU, FU(aU))), uU) {
          const UU = AU(aU.areArraysEqual),
            uU = AU(aU.areMapsEqual),
            FU = AU(aU.areObjectsEqual),
            tU = AU(aU.areSetsEqual);
          aU = Object.assign({}, aU, {
            areArraysEqual: UU,
            areMapsEqual: uU,
            areObjectsEqual: FU,
            areSetsEqual: tU
          })
        }
        return aU
      }(UU), pU = QU(gU);
      var nU;
      return function(UU) {
        let {
          circular: uU,
          comparator: FU,
          createState: tU,
          equals: aU,
          strict: gU
        } = UU;
        if (tU) return function(UU, pU) {
          const {
            cache: nU = (uU ? new WeakMap : void 0),
            meta: NU
          } = tU();
          return FU(UU, pU, {
            cache: nU,
            equals: aU,
            meta: NU,
            strict: gU
          })
        };
        if (uU) return function(UU, uU) {
          return FU(UU, uU, {
            cache: new WeakMap,
            equals: aU,
            meta: void 0,
            strict: gU
          })
        };
        const pU = {
          cache: void 0,
          equals: aU,
          meta: void 0,
          strict: gU
        };
        return function(UU, uU) {
          return FU(UU, uU, pU)
        }
      }({
        circular: uU,
        comparator: pU,
        createState: tU,
        equals: FU ? FU(pU) : (nU = pU, function(UU, uU, FU, tU, aU, gU, pU) {
          return nU(UU, uU, pU)
        }),
        strict: aU
      })
    }

    function kU(UU) {
      var uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        FU = -1;
      requestAnimationFrame((function tU(aU) {
        FU < 0 && (FU = aU), aU - FU > uU ? (UU(aU), FU = -1) : function(UU) {
          "undefined" !== typeof requestAnimationFrame && requestAnimationFrame(UU)
        }(tU)
      }))
    }

    function BU(UU) {
      return BU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, BU(UU)
    }

    function MU(UU) {
      return function(UU) {
        if (Array.isArray(UU)) return UU
      }(UU) || function(UU) {
        if ("undefined" !== typeof Symbol && null != UU[Symbol.iterator] || null != UU["@@iterator"]) return Array.from(UU)
      }(UU) || function(UU, uU) {
        if (!UU) return;
        if ("string" === typeof UU) return XU(UU, uU);
        var FU = Object.prototype.toString.call(UU).slice(8, -1);
        "Object" === FU && UU.constructor && (FU = UU.constructor.name);
        if ("Map" === FU || "Set" === FU) return Array.from(UU);
        if ("Arguments" === FU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FU)) return XU(UU, uU)
      }(UU) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function XU(UU, uU) {
      (null == uU || uU > UU.length) && (uU = UU.length);
      for (var FU = 0, tU = new Array(uU); FU < uU; FU++) tU[FU] = UU[FU];
      return tU
    }

    function RU() {
      var UU = function() {
          return null
        },
        uU = !1,
        FU = function FU(tU) {
          if (!uU) {
            if (Array.isArray(tU)) {
              if (!tU.length) return;
              var aU = MU(tU),
                gU = aU[0],
                pU = aU.slice(1);
              return "number" === typeof gU ? void kU(FU.bind(null, pU), gU) : (FU(gU), void kU(FU.bind(null, pU)))
            }
            "object" === BU(tU) && UU(tU), "function" === typeof tU && tU()
          }
        };
      return {
        stop: function() {
          uU = !0
        },
        start: function(UU) {
          uU = !1, FU(UU)
        },
        subscribe: function(uU) {
          return UU = uU,
            function() {
              UU = function() {
                return null
              }
            }
        }
      }
    }

    function fU(UU) {
      return fU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, fU(UU)
    }

    function lU(UU, uU) {
      var FU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var tU = Object.getOwnPropertySymbols(UU);
        uU && (tU = tU.filter((function(uU) {
          return Object.getOwnPropertyDescriptor(UU, uU).enumerable
        }))), FU.push.apply(FU, tU)
      }
      return FU
    }

    function OU(UU) {
      for (var uU = 1; uU < arguments.length; uU++) {
        var FU = null != arguments[uU] ? arguments[uU] : {};
        uU % 2 ? lU(Object(FU), !0).forEach((function(uU) {
          TU(UU, uU, FU[uU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(FU)) : lU(Object(FU)).forEach((function(uU) {
          Object.defineProperty(UU, uU, Object.getOwnPropertyDescriptor(FU, uU))
        }))
      }
      return UU
    }

    function TU(UU, uU, FU) {
      return (uU = function(UU) {
        var uU = function(UU, uU) {
          if ("object" !== fU(UU) || null === UU) return UU;
          var FU = UU[Symbol.toPrimitive];
          if (void 0 !== FU) {
            var tU = FU.call(UU, uU || "default");
            if ("object" !== fU(tU)) return tU;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === uU ? String : Number)(UU)
        }(UU, "string");
        return "symbol" === fU(uU) ? uU : String(uU)
      }(uU)) in UU ? Object.defineProperty(UU, uU, {
        value: FU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[uU] = FU, UU
    }
    var HU = function(UU) {
        return UU
      },
      mU = function(UU, uU) {
        return Object.keys(uU).reduce((function(FU, tU) {
          return OU(OU({}, FU), {}, TU({}, tU, UU(tU, uU[tU])))
        }), {})
      },
      wU = function(UU, uU, FU) {
        return UU.map((function(UU) {
          return "".concat((tU = UU, tU.replace(/([A-Z])/g, (function(UU) {
            return "-".concat(UU.toLowerCase())
          }))), " ").concat(uU, "ms ").concat(FU);
          var tU
        })).join(",")
      };

    function YU(UU, uU) {
      return function(UU) {
        if (Array.isArray(UU)) return UU
      }(UU) || function(UU, uU) {
        var FU = null == UU ? null : "undefined" != typeof Symbol && UU[Symbol.iterator] || UU["@@iterator"];
        if (null != FU) {
          var tU, aU, gU, pU, nU = [],
            NU = !0,
            dU = !1;
          try {
            if (gU = (FU = FU.call(UU)).next, 0 === uU) {
              if (Object(FU) !== FU) return;
              NU = !1
            } else
              for (; !(NU = (tU = gU.call(FU)).done) && (nU.push(tU.value), nU.length !== uU); NU = !0);
          } catch (UU) {
            dU = !0, aU = UU
          } finally {
            try {
              if (!NU && null != FU.return && (pU = FU.return(), Object(pU) !== pU)) return
            } finally {
              if (dU) throw aU
            }
          }
          return nU
        }
      }(UU, uU) || DU(UU, uU) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function VU(UU) {
      return function(UU) {
        if (Array.isArray(UU)) return Uu(UU)
      }(UU) || function(UU) {
        if ("undefined" !== typeof Symbol && null != UU[Symbol.iterator] || null != UU["@@iterator"]) return Array.from(UU)
      }(UU) || DU(UU) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function DU(UU, uU) {
      if (UU) {
        if ("string" === typeof UU) return Uu(UU, uU);
        var FU = Object.prototype.toString.call(UU).slice(8, -1);
        return "Object" === FU && UU.constructor && (FU = UU.constructor.name), "Map" === FU || "Set" === FU ? Array.from(UU) : "Arguments" === FU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FU) ? Uu(UU, uU) : void 0
      }
    }

    function Uu(UU, uU) {
      (null == uU || uU > UU.length) && (uU = UU.length);
      for (var FU = 0, tU = new Array(uU); FU < uU; FU++) tU[FU] = UU[FU];
      return tU
    }
    var uu = 1e-4,
      Fu = function(UU, uU) {
        return [0, 3 * UU, 3 * uU - 6 * UU, 3 * UU - 3 * uU + 1]
      },
      tu = function(UU, uU) {
        return UU.map((function(UU, FU) {
          return UU * Math.pow(uU, FU)
        })).reduce((function(UU, uU) {
          return UU + uU
        }))
      },
      au = function(UU, uU) {
        return function(FU) {
          var tU = Fu(UU, uU);
          return tu(tU, FU)
        }
      },
      gu = function() {
        for (var UU = arguments.length, uU = new Array(UU), FU = 0; FU < UU; FU++) uU[FU] = arguments[FU];
        var tU = uU[0],
          aU = uU[1],
          gU = uU[2],
          pU = uU[3];
        if (1 === uU.length) switch (uU[0]) {
          case "linear":
            tU = 0, aU = 0, gU = 1, pU = 1;
            break;
          case "ease":
            tU = .25, aU = .1, gU = .25, pU = 1;
            break;
          case "ease-in":
            tU = .42, aU = 0, gU = 1, pU = 1;
            break;
          case "ease-out":
            tU = .42, aU = 0, gU = .58, pU = 1;
            break;
          case "ease-in-out":
            tU = 0, aU = 0, gU = .58, pU = 1;
            break;
          default:
            var nU = uU[0].split("(");
            if ("cubic-bezier" === nU[0] && 4 === nU[1].split(")")[0].split(",").length) {
              var NU = YU(nU[1].split(")")[0].split(",").map((function(UU) {
                return parseFloat(UU)
              })), 4);
              tU = NU[0], aU = NU[1], gU = NU[2], pU = NU[3]
            }
        } [tU, gU, aU, pU].every((function(UU) {
          return "number" === typeof UU && UU >= 0 && UU <= 1
        }));
        var dU, AU, oU = au(tU, gU),
          WU = au(aU, pU),
          KU = (dU = tU, AU = gU, function(UU) {
            var uU = Fu(dU, AU),
              FU = [].concat(VU(uU.map((function(UU, uU) {
                return UU * uU
              })).slice(1)), [0]);
            return tu(FU, UU)
          }),
          xU = function(UU) {
            for (var uU, FU = UU > 1 ? 1 : UU, tU = FU, aU = 0; aU < 8; ++aU) {
              var gU = oU(tU) - FU,
                pU = KU(tU);
              if (Math.abs(gU - FU) < uu || pU < uu) return WU(tU);
              tU = (uU = tU - gU / pU) > 1 ? 1 : uU < 0 ? 0 : uU
            }
            return WU(tU)
          };
        return xU.isStepper = !1, xU
      },
      pu = function() {
        for (var UU = arguments.length, uU = new Array(UU), FU = 0; FU < UU; FU++) uU[FU] = arguments[FU];
        var tU = uU[0];
        if ("string" === typeof tU) switch (tU) {
          case "ease":
          case "ease-in-out":
          case "ease-out":
          case "ease-in":
          case "linear":
            return gu(tU);
          case "spring":
            return function() {
              var UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                uU = UU.stiff,
                FU = void 0 === uU ? 100 : uU,
                tU = UU.damping,
                aU = void 0 === tU ? 8 : tU,
                gU = UU.dt,
                pU = void 0 === gU ? 17 : gU,
                nU = function(UU, uU, tU) {
                  var gU = tU + (-(UU - uU) * FU - tU * aU) * pU / 1e3,
                    nU = tU * pU / 1e3 + UU;
                  return Math.abs(nU - uU) < uu && Math.abs(gU) < uu ? [uU, 0] : [nU, gU]
                };
              return nU.isStepper = !0, nU.dt = pU, nU
            }();
          default:
            if ("cubic-bezier" === tU.split("(")[0]) return gu(tU)
        }
        return "function" === typeof tU ? tU : null
      };

    function nu(UU) {
      return nu = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, nu(UU)
    }

    function Nu(UU) {
      return function(UU) {
        if (Array.isArray(UU)) return xu(UU)
      }(UU) || function(UU) {
        if ("undefined" !== typeof Symbol && null != UU[Symbol.iterator] || null != UU["@@iterator"]) return Array.from(UU)
      }(UU) || Ku(UU) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function du(UU, uU) {
      var FU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var tU = Object.getOwnPropertySymbols(UU);
        uU && (tU = tU.filter((function(uU) {
          return Object.getOwnPropertyDescriptor(UU, uU).enumerable
        }))), FU.push.apply(FU, tU)
      }
      return FU
    }

    function Au(UU) {
      for (var uU = 1; uU < arguments.length; uU++) {
        var FU = null != arguments[uU] ? arguments[uU] : {};
        uU % 2 ? du(Object(FU), !0).forEach((function(uU) {
          ou(UU, uU, FU[uU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(FU)) : du(Object(FU)).forEach((function(uU) {
          Object.defineProperty(UU, uU, Object.getOwnPropertyDescriptor(FU, uU))
        }))
      }
      return UU
    }

    function ou(UU, uU, FU) {
      return (uU = function(UU) {
        var uU = function(UU, uU) {
          if ("object" !== nu(UU) || null === UU) return UU;
          var FU = UU[Symbol.toPrimitive];
          if (void 0 !== FU) {
            var tU = FU.call(UU, uU || "default");
            if ("object" !== nu(tU)) return tU;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === uU ? String : Number)(UU)
        }(UU, "string");
        return "symbol" === nu(uU) ? uU : String(uU)
      }(uU)) in UU ? Object.defineProperty(UU, uU, {
        value: FU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[uU] = FU, UU
    }

    function Wu(UU, uU) {
      return function(UU) {
        if (Array.isArray(UU)) return UU
      }(UU) || function(UU, uU) {
        var FU = null == UU ? null : "undefined" != typeof Symbol && UU[Symbol.iterator] || UU["@@iterator"];
        if (null != FU) {
          var tU, aU, gU, pU, nU = [],
            NU = !0,
            dU = !1;
          try {
            if (gU = (FU = FU.call(UU)).next, 0 === uU) {
              if (Object(FU) !== FU) return;
              NU = !1
            } else
              for (; !(NU = (tU = gU.call(FU)).done) && (nU.push(tU.value), nU.length !== uU); NU = !0);
          } catch (UU) {
            dU = !0, aU = UU
          } finally {
            try {
              if (!NU && null != FU.return && (pU = FU.return(), Object(pU) !== pU)) return
            } finally {
              if (dU) throw aU
            }
          }
          return nU
        }
      }(UU, uU) || Ku(UU, uU) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Ku(UU, uU) {
      if (UU) {
        if ("string" === typeof UU) return xu(UU, uU);
        var FU = Object.prototype.toString.call(UU).slice(8, -1);
        return "Object" === FU && UU.constructor && (FU = UU.constructor.name), "Map" === FU || "Set" === FU ? Array.from(UU) : "Arguments" === FU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FU) ? xu(UU, uU) : void 0
      }
    }

    function xu(UU, uU) {
      (null == uU || uU > UU.length) && (uU = UU.length);
      for (var FU = 0, tU = new Array(uU); FU < uU; FU++) tU[FU] = UU[FU];
      return tU
    }
    var Lu = function(UU, uU, FU) {
        return UU + (uU - UU) * FU
      },
      eu = function(UU) {
        return UU.from !== UU.to
      },
      bu = function UU(uU, FU, tU) {
        var aU = mU((function(UU, FU) {
          if (eu(FU)) {
            var tU = Wu(uU(FU.from, FU.to, FU.Re), 2),
              aU = tU[0],
              gU = tU[1];
            return Au(Au({}, FU), {}, {
              from: aU,
              Re: gU
            })
          }
          return FU
        }), FU);
        return tU < 1 ? mU((function(UU, uU) {
          return eu(uU) ? Au(Au({}, uU), {}, {
            Re: Lu(uU.Re, aU[UU].Re, tU),
            from: Lu(uU.from, aU[UU].from, tU)
          }) : uU
        }), FU) : UU(uU, aU, tU - 1)
      };
    const qu = function(UU, uU, FU, tU, aU) {
      var gU, pU, nU, NU, dU = (gU = UU, pU = uU, [Object.keys(gU), Object.keys(pU)].reduce((function(UU, uU) {
          return UU.filter((function(UU) {
            return uU.includes(UU)
          }))
        }))),
        AU = dU.reduce((function(FU, tU) {
          return Au(Au({}, FU), {}, ou({}, tU, [UU[tU], uU[tU]]))
        }), {}),
        oU = dU.reduce((function(FU, tU) {
          return Au(Au({}, FU), {}, ou({}, tU, {
            from: UU[tU],
            Re: 0,
            to: uU[tU]
          }))
        }), {}),
        WU = -1,
        KU = function() {
          return null
        };
      return KU = FU.isStepper ? function(tU) {
          nU || (nU = tU);
          var gU = (tU - nU) / FU.dt;
          oU = bu(FU, oU, gU), aU(Au(Au(Au({}, UU), uU), mU((function(UU, uU) {
            return uU.from
          }), oU))), nU = tU, Object.values(oU).filter(eu).length && (WU = requestAnimationFrame(KU))
        } : function(gU) {
          NU || (NU = gU);
          var pU = (gU - NU) / tU,
            nU = mU((function(UU, uU) {
              return Lu.apply(void 0, Nu(uU).concat([FU(pU)]))
            }), AU);
          if (aU(Au(Au(Au({}, UU), uU), nU)), pU < 1) WU = requestAnimationFrame(KU);
          else {
            var dU = mU((function(UU, uU) {
              return Lu.apply(void 0, Nu(uU).concat([FU(1)]))
            }), AU);
            aU(Au(Au(Au({}, UU), uU), dU))
          }
        },
        function() {
          return requestAnimationFrame(KU),
            function() {
              cancelAnimationFrame(WU)
            }
        }
    };

    function Cu(UU) {
      return Cu = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, Cu(UU)
    }
    var vu = ["children", "co", "duration", "attributeName", "easing", "isActive", "steps", "from", "to", "canBegin", "onAnimationEnd", "shouldReAnimate", "onAnimationReStart"];

    function iu(UU, uU) {
      if (null == UU) return {};
      var FU, tU, aU = function(UU, uU) {
        if (null == UU) return {};
        var FU, tU, aU = {},
          gU = Object.keys(UU);
        for (tU = 0; tU < gU.length; tU++) FU = gU[tU], uU.indexOf(FU) >= 0 || (aU[FU] = UU[FU]);
        return aU
      }(UU, uU);
      if (Object.getOwnPropertySymbols) {
        var gU = Object.getOwnPropertySymbols(UU);
        for (tU = 0; tU < gU.length; tU++) FU = gU[tU], uU.indexOf(FU) >= 0 || Object.prototype.propertyIsEnumerable.call(UU, FU) && (aU[FU] = UU[FU])
      }
      return aU
    }

    function su(UU) {
      return function(UU) {
        if (Array.isArray(UU)) return Gu(UU)
      }(UU) || function(UU) {
        if ("undefined" !== typeof Symbol && null != UU[Symbol.iterator] || null != UU["@@iterator"]) return Array.from(UU)
      }(UU) || function(UU, uU) {
        if (!UU) return;
        if ("string" === typeof UU) return Gu(UU, uU);
        var FU = Object.prototype.toString.call(UU).slice(8, -1);
        "Object" === FU && UU.constructor && (FU = UU.constructor.name);
        if ("Map" === FU || "Set" === FU) return Array.from(UU);
        if ("Arguments" === FU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FU)) return Gu(UU, uU)
      }(UU) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Gu(UU, uU) {
      (null == uU || uU > UU.length) && (uU = UU.length);
      for (var FU = 0, tU = new Array(uU); FU < uU; FU++) tU[FU] = UU[FU];
      return tU
    }

    function Pu(UU, uU) {
      var FU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var tU = Object.getOwnPropertySymbols(UU);
        uU && (tU = tU.filter((function(uU) {
          return Object.getOwnPropertyDescriptor(UU, uU).enumerable
        }))), FU.push.apply(FU, tU)
      }
      return FU
    }

    function hu(UU) {
      for (var uU = 1; uU < arguments.length; uU++) {
        var FU = null != arguments[uU] ? arguments[uU] : {};
        uU % 2 ? Pu(Object(FU), !0).forEach((function(uU) {
          Eu(UU, uU, FU[uU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(FU)) : Pu(Object(FU)).forEach((function(uU) {
          Object.defineProperty(UU, uU, Object.getOwnPropertyDescriptor(FU, uU))
        }))
      }
      return UU
    }

    function Eu(UU, uU, FU) {
      return (uU = cu(uU)) in UU ? Object.defineProperty(UU, uU, {
        value: FU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[uU] = FU, UU
    }

    function yu(UU, uU) {
      for (var FU = 0; FU < uU.length; FU++) {
        var tU = uU[FU];
        tU.enumerable = tU.enumerable || !1, tU.configurable = !0, "value" in tU && (tU.writable = !0), Object.defineProperty(UU, cu(tU.key), tU)
      }
    }

    function cu(UU) {
      var uU = function(UU, uU) {
        if ("object" !== Cu(UU) || null === UU) return UU;
        var FU = UU[Symbol.toPrimitive];
        if (void 0 !== FU) {
          var tU = FU.call(UU, uU || "default");
          if ("object" !== Cu(tU)) return tU;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === uU ? String : Number)(UU)
      }(UU, "string");
      return "symbol" === Cu(uU) ? uU : String(uU)
    }

    function zu(UU, uU) {
      return zu = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(UU, uU) {
        return UU.__proto__ = uU, UU
      }, zu(UU, uU)
    }

    function Ju(UU) {
      var uU = function() {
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
        var FU, tU = ju(UU);
        if (uU) {
          var aU = ju(this).constructor;
          FU = Reflect.construct(tU, arguments, aU)
        } else FU = tU.apply(this, arguments);
        return Su(this, FU)
      }
    }

    function Su(UU, uU) {
      if (uU && ("object" === Cu(uU) || "function" === typeof uU)) return uU;
      if (void 0 !== uU) throw new TypeError("Derived constructors may only return object or undefined");
      return Zu(UU)
    }

    function Zu(UU) {
      if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return UU
    }

    function ju(UU) {
      return ju = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(UU) {
        return UU.__proto__ || Object.getPrototypeOf(UU)
      }, ju(UU)
    }
    var Qu = function(UU) {
      ! function(UU, uU) {
        if ("function" !== typeof uU && null !== uU) throw new TypeError("Super expression must either be null or a function");
        UU.prototype = Object.create(uU && uU.prototype, {
          constructor: {
            value: UU,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(UU, "prototype", {
          writable: !1
        }), uU && zu(UU, uU)
      }(pU, UU);
      var uU, FU, aU, gU = Ju(pU);

      function pU(UU, uU) {
        var FU;
        ! function(UU, uU) {
          if (!(UU instanceof uU)) throw new TypeError("Cannot call a class as a function")
        }(this, pU);
        var tU = (FU = gU.call(this, UU, uU)).props,
          aU = tU.isActive,
          nU = tU.attributeName,
          NU = tU.from,
          dU = tU.to,
          AU = tU.steps,
          oU = tU.children,
          WU = tU.duration;
        if (FU.handleStyleChange = FU.handleStyleChange.bind(Zu(FU)), FU.changeStyle = FU.changeStyle.bind(Zu(FU)), !aU || WU <= 0) return FU.state = {
          style: {}
        }, "function" === typeof oU && (FU.state = {
          style: dU
        }), Su(FU);
        if (AU && AU.length) FU.state = {
          style: AU[0].style
        };
        else if (NU) {
          if ("function" === typeof oU) return FU.state = {
            style: NU
          }, Su(FU);
          FU.state = {
            style: nU ? Eu({}, nU, NU) : NU
          }
        } else FU.state = {
          style: {}
        };
        return FU
      }
      return uU = pU, (FU = [{
        key: "componentDidMount",
        value: function() {
          var UU = this.props,
            uU = UU.isActive,
            FU = UU.canBegin;
          this.mounted = !0, uU && FU && this.runAnimation(this.props)
        }
      }, {
        key: "componentDidUpdate",
        value: function(UU) {
          var uU = this.props,
            FU = uU.isActive,
            tU = uU.canBegin,
            aU = uU.attributeName,
            gU = uU.shouldReAnimate,
            pU = uU.to,
            nU = uU.from,
            NU = this.state.style;
          if (tU)
            if (FU) {
              if (!(rU(UU.to, pU) && UU.canBegin && UU.isActive)) {
                var dU = !UU.canBegin || !UU.isActive;
                this.manager && this.manager.stop(), this.stopJSAnimation && this.stopJSAnimation();
                var AU = dU || gU ? nU : UU.to;
                if (this.state && NU) {
                  var oU = {
                    style: aU ? Eu({}, aU, AU) : AU
                  };
                  (aU && NU[aU] !== AU || !aU && NU !== AU) && this.setState(oU)
                }
                this.runAnimation(hu(hu({}, this.props), {}, {
                  from: AU,
                  co: 0
                }))
              }
            } else {
              var WU = {
                style: aU ? Eu({}, aU, pU) : pU
              };
              this.state && NU && (aU && NU[aU] !== pU || !aU && NU !== pU) && this.setState(WU)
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
          var uU = this,
            FU = UU.from,
            tU = UU.to,
            aU = UU.duration,
            gU = UU.easing,
            pU = UU.co,
            nU = UU.onAnimationEnd,
            NU = UU.onAnimationStart,
            dU = qu(FU, tU, pu(gU), aU, this.changeStyle);
          this.manager.start([NU, pU, function() {
            uU.stopJSAnimation = dU()
          }, aU, nU])
        }
      }, {
        key: "runStepAnimation",
        value: function(UU) {
          var uU = this,
            FU = UU.steps,
            tU = UU.co,
            aU = UU.onAnimationStart,
            gU = FU[0],
            pU = gU.style,
            nU = gU.duration,
            NU = void 0 === nU ? 0 : nU;
          return this.manager.start([aU].concat(su(FU.reduce((function(UU, tU, aU) {
            if (0 === aU) return UU;
            var gU = tU.duration,
              pU = tU.easing,
              nU = void 0 === pU ? "ease" : pU,
              NU = tU.style,
              dU = tU.properties,
              AU = tU.onAnimationEnd,
              oU = aU > 0 ? FU[aU - 1] : tU,
              WU = dU || Object.keys(NU);
            if ("function" === typeof nU || "spring" === nU) return [].concat(su(UU), [uU.runJSAnimation.bind(uU, {
              from: oU.style,
              to: NU,
              duration: gU,
              easing: nU
            }), gU]);
            var KU = wU(WU, gU, nU),
              xU = hu(hu(hu({}, oU.style), NU), {}, {
                transition: KU
              });
            return [].concat(su(UU), [xU, gU, AU]).filter(HU)
          }), [pU, Math.max(NU, tU)])), [UU.onAnimationEnd]))
        }
      }, {
        key: "runAnimation",
        value: function(UU) {
          this.manager || (this.manager = RU());
          var uU = UU.co,
            FU = UU.duration,
            tU = UU.attributeName,
            aU = UU.to,
            gU = UU.easing,
            pU = UU.onAnimationStart,
            nU = UU.onAnimationEnd,
            NU = UU.steps,
            dU = UU.children,
            AU = this.manager;
          if (this.unSubscribe = AU.subscribe(this.handleStyleChange), "function" !== typeof gU && "function" !== typeof dU && "spring" !== gU)
            if (NU.length > 1) this.runStepAnimation(UU);
            else {
              var oU = tU ? Eu({}, tU, aU) : aU,
                WU = wU(Object.keys(oU), FU, gU);
              AU.start([pU, uU, hu(hu({}, oU), {}, {
                transition: WU
              }), FU, nU])
            }
          else this.runJSAnimation(UU)
        }
      }, {
        key: "render",
        value: function() {
          var UU = this.props,
            uU = UU.children,
            FU = (UU.co, UU.duration),
            aU = (UU.attributeName, UU.easing, UU.isActive),
            gU = (UU.steps, UU.from, UU.to, UU.canBegin, UU.onAnimationEnd, UU.shouldReAnimate, UU.onAnimationReStart, iu(UU, vu)),
            pU = tU.Children.count(uU),
            nU = this.state.style;
          if ("function" === typeof uU) return uU(nU);
          if (!aU || 0 === pU || FU <= 0) return uU;
          var NU = function(UU) {
            var uU = UU.props,
              FU = uU.style,
              aU = void 0 === FU ? {} : FU,
              pU = uU.className;
            return (0, tU.cloneElement)(UU, hu(hu({}, gU), {}, {
              style: hu(hu({}, aU), nU),
              className: pU
            }))
          };
          return 1 === pU ? NU(tU.Children.only(uU)) : tU.createElement("div", null, tU.Children.map(uU, (function(UU) {
            return NU(UU)
          })))
        }
      }]) && yu(uU.prototype, FU), aU && yu(uU, aU), Object.defineProperty(uU, "prototype", {
        writable: !1
      }), pU
    }(tU.PureComponent);
    Qu.displayName = "Animate", Qu.defaultProps = {
      co: 0,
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
    }, Qu.propTypes = {
      from: gU().oneOfType([gU().object, gU().string]),
      to: gU().oneOfType([gU().object, gU().string]),
      attributeName: gU().string,
      duration: gU().number,
      co: gU().number,
      easing: gU().oneOfType([gU().string, gU().func]),
      steps: gU().arrayOf(gU().shape({
        duration: gU().number.isRequired,
        style: gU().object.isRequired,
        easing: gU().oneOfType([gU().oneOf(["ease", "ease-in", "ease-out", "ease-in-out", "linear"]), gU().func]),
        properties: gU().arrayOf("string"),
        onAnimationEnd: gU().func
      })),
      children: gU().oneOfType([gU().node, gU().func]),
      isActive: gU().bool,
      canBegin: gU().bool,
      onAnimationEnd: gU().func,
      shouldReAnimate: gU().bool,
      onAnimationStart: gU().func,
      onAnimationReStart: gU().func
    };
    const ru = Qu
  },
  8040: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => MU
    });
    var tU, aU = FU(55),
      gU = FU(6704),
      pU = FU(7799),
      nU = FU(6898),
      NU = FU.n(nU),
      dU = FU(7834),
      AU = FU.n(dU),
      oU = FU(7067),
      WU = FU.n(oU),
      KU = FU(6820),
      xU = FU.n(KU),
      LU = FU(7876),
      eU = FU.n(LU),
      bU = FU(8032),
      qU = FU(7783),
      CU = FU(7623),
      vU = FU(7954),
      iU = FU(7634),
      sU = FU(6805),
      GU = FU(7814),
      PU = FU(7076),
      hU = ["layout", "type", "stroke", "connectNulls", "isRange", "ref"],
      EU = ["key"];

    function yU(UU) {
      return yU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, yU(UU)
    }

    function cU(UU, uU) {
      if (null == UU) return {};
      var FU, tU, aU = function(UU, uU) {
        if (null == UU) return {};
        var FU = {};
        for (var tU in UU)
          if (Object.prototype.hasOwnProperty.call(UU, tU)) {
            if (uU.indexOf(tU) >= 0) continue;
            FU[tU] = UU[tU]
          } return FU
      }(UU, uU);
      if (Object.getOwnPropertySymbols) {
        var gU = Object.getOwnPropertySymbols(UU);
        for (tU = 0; tU < gU.length; tU++) FU = gU[tU], uU.indexOf(FU) >= 0 || Object.prototype.propertyIsEnumerable.call(UU, FU) && (aU[FU] = UU[FU])
      }
      return aU
    }

    function zU() {
      return zU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var uU = 1; uU < arguments.length; uU++) {
          var FU = arguments[uU];
          for (var tU in FU) Object.prototype.hasOwnProperty.call(FU, tU) && (UU[tU] = FU[tU])
        }
        return UU
      }, zU.apply(this, arguments)
    }

    function JU(UU, uU) {
      var FU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var tU = Object.getOwnPropertySymbols(UU);
        uU && (tU = tU.filter((function(uU) {
          return Object.getOwnPropertyDescriptor(UU, uU).enumerable
        }))), FU.push.apply(FU, tU)
      }
      return FU
    }

    function SU(UU) {
      for (var uU = 1; uU < arguments.length; uU++) {
        var FU = null != arguments[uU] ? arguments[uU] : {};
        uU % 2 ? JU(Object(FU), !0).forEach((function(uU) {
          kU(UU, uU, FU[uU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(FU)) : JU(Object(FU)).forEach((function(uU) {
          Object.defineProperty(UU, uU, Object.getOwnPropertyDescriptor(FU, uU))
        }))
      }
      return UU
    }

    function ZU(UU, uU) {
      for (var FU = 0; FU < uU.length; FU++) {
        var tU = uU[FU];
        tU.enumerable = tU.enumerable || !1, tU.configurable = !0, "value" in tU && (tU.writable = !0), Object.defineProperty(UU, BU(tU.key), tU)
      }
    }

    function jU(UU, uU, FU) {
      return uU = rU(uU),
        function(UU, uU) {
          if (uU && ("object" === yU(uU) || "function" === typeof uU)) return uU;
          if (void 0 !== uU) throw new TypeError("Derived constructors may only return object or undefined");
          return function(UU) {
            if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return UU
          }(UU)
        }(UU, QU() ? Reflect.construct(uU, FU || [], rU(UU).constructor) : uU.apply(UU, FU))
    }

    function QU() {
      try {
        var UU = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (UU) {}
      return (QU = function() {
        return !!UU
      })()
    }

    function rU(UU) {
      return rU = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(UU) {
        return UU.__proto__ || Object.getPrototypeOf(UU)
      }, rU(UU)
    }

    function IU(UU, uU) {
      return IU = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(UU, uU) {
        return UU.__proto__ = uU, UU
      }, IU(UU, uU)
    }

    function kU(UU, uU, FU) {
      return (uU = BU(uU)) in UU ? Object.defineProperty(UU, uU, {
        value: FU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[uU] = FU, UU
    }

    function BU(UU) {
      var uU = function(UU, uU) {
        if ("object" != yU(UU) || !UU) return UU;
        var FU = UU[Symbol.toPrimitive];
        if (void 0 !== FU) {
          var tU = FU.call(UU, uU || "default");
          if ("object" != yU(tU)) return tU;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === uU ? String : Number)(UU)
      }(UU, "string");
      return "symbol" == yU(uU) ? uU : uU + ""
    }
    var MU = function(UU) {
      function uU() {
        var UU;
        ! function(UU, uU) {
          if (!(UU instanceof uU)) throw new TypeError("Cannot call a class as a function")
        }(this, uU);
        for (var FU = arguments.length, tU = new Array(FU), aU = 0; aU < FU; aU++) tU[aU] = arguments[aU];
        return kU(UU = jU(this, uU, [].concat(tU)), "state", {
          isAnimationFinished: !0
        }), kU(UU, "id", (0, sU.I)("recharts-area-")), kU(UU, "handleAnimationEnd", (function() {
          var uU = UU.props.onAnimationEnd;
          UU.setState({
            isAnimationFinished: !0
          }), NU()(uU) && uU()
        })), kU(UU, "handleAnimationStart", (function() {
          var uU = UU.props.onAnimationStart;
          UU.setState({
            isAnimationFinished: !1
          }), NU()(uU) && uU()
        })), UU
      }
      return function(UU, uU) {
        if ("function" !== typeof uU && null !== uU) throw new TypeError("Super expression must either be null or a function");
        UU.prototype = Object.create(uU && uU.prototype, {
          constructor: {
            value: UU,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(UU, "prototype", {
          writable: !1
        }), uU && IU(UU, uU)
      }(uU, UU), FU = uU, tU = [{
        key: "renderDots",
        value: function(UU, FU, tU) {
          var gU = this.props.isAnimationActive,
            pU = this.state.isAnimationFinished;
          if (gU && !pU) return null;
          var nU = this.props,
            NU = nU.dot,
            dU = nU.points,
            AU = nU.dataKey,
            oU = (0, PU.e)(this.props, !1),
            WU = (0, PU.e)(NU, !0),
            KU = dU.map((function(UU, FU) {
              var tU = SU(SU(SU({
                key: "dot-".concat(FU),
                r: 3
              }, oU), WU), {}, {
                index: FU,
                cx: UU.x,
                cy: UU.y,
                dataKey: AU,
                value: UU.value,
                payload: UU.payload,
                points: dU
              });
              return uU.renderDotItem(NU, tU)
            })),
            xU = {
              clipPath: UU ? "url(#clipPath-".concat(FU ? "" : "dots-").concat(tU, ")") : null
            };
          return aU.createElement(CU.d, zU({
            className: "recharts-area-dots"
          }, xU), KU)
        }
      }, {
        key: "renderHorizontalRect",
        value: function(UU) {
          var uU = this.props,
            FU = uU.baseLine,
            tU = uU.points,
            gU = uU.strokeWidth,
            pU = tU[0].x,
            nU = tU[tU.length - 1].x,
            NU = UU * Math.abs(pU - nU),
            dU = AU()(tU.map((function(UU) {
              return UU.y || 0
            })));
          return (0, sU.y)(FU) && "number" === typeof FU ? dU = Math.max(FU, dU) : FU && Array.isArray(FU) && FU.length && (dU = Math.max(AU()(FU.map((function(UU) {
            return UU.y || 0
          }))), dU)), (0, sU.y)(dU) ? aU.createElement("rect", {
            x: pU < nU ? pU : pU - NU,
            y: 0,
            width: NU,
            height: Math.floor(dU + (gU ? parseInt("".concat(gU), 10) : 1))
          }) : null
        }
      }, {
        key: "renderVerticalRect",
        value: function(UU) {
          var uU = this.props,
            FU = uU.baseLine,
            tU = uU.points,
            gU = uU.strokeWidth,
            pU = tU[0].y,
            nU = tU[tU.length - 1].y,
            NU = UU * Math.abs(pU - nU),
            dU = AU()(tU.map((function(UU) {
              return UU.x || 0
            })));
          return (0, sU.y)(FU) && "number" === typeof FU ? dU = Math.max(FU, dU) : FU && Array.isArray(FU) && FU.length && (dU = Math.max(AU()(FU.map((function(UU) {
            return UU.x || 0
          }))), dU)), (0, sU.y)(dU) ? aU.createElement("rect", {
            x: 0,
            y: pU < nU ? pU : pU - NU,
            width: dU + (gU ? parseInt("".concat(gU), 10) : 1),
            height: Math.floor(NU)
          }) : null
        }
      }, {
        key: "renderClipRect",
        value: function(UU) {
          return "vertical" === this.props.layout ? this.renderVerticalRect(UU) : this.renderHorizontalRect(UU)
        }
      }, {
        key: "renderAreaStatically",
        value: function(UU, uU, FU, tU) {
          var gU = this.props,
            pU = gU.layout,
            nU = gU.type,
            NU = gU.stroke,
            dU = gU.connectNulls,
            AU = gU.isRange,
            oU = (gU.ref, cU(gU, hU));
          return aU.createElement(CU.d, {
            clipPath: FU ? "url(#clipPath-".concat(tU, ")") : null
          }, aU.createElement(bU.e, zU({}, (0, PU.e)(oU, !0), {
            points: UU,
            connectNulls: dU,
            type: nU,
            baseLine: uU,
            layout: pU,
            stroke: "none",
            className: "recharts-area-area"
          })), "none" !== NU && aU.createElement(bU.e, zU({}, (0, PU.e)(this.props, !1), {
            className: "recharts-area-curve",
            layout: pU,
            type: nU,
            connectNulls: dU,
            fill: "none",
            points: UU
          })), "none" !== NU && AU && aU.createElement(bU.e, zU({}, (0, PU.e)(this.props, !1), {
            className: "recharts-area-curve",
            layout: pU,
            type: nU,
            connectNulls: dU,
            fill: "none",
            points: uU
          })))
        }
      }, {
        key: "renderAreaWithAnimation",
        value: function(UU, uU) {
          var FU = this,
            tU = this.props,
            gU = tU.points,
            nU = tU.baseLine,
            NU = tU.isAnimationActive,
            dU = tU.animationBegin,
            AU = tU.animationDuration,
            oU = tU.animationEasing,
            KU = tU.animationId,
            LU = this.state,
            eU = LU.prevPoints,
            bU = LU.prevBaseLine;
          return aU.createElement(pU.e, {
            co: dU,
            duration: AU,
            isActive: NU,
            easing: oU,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "area-".concat(KU),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(tU) {
            var pU = tU.t;
            if (eU) {
              var NU, dU = eU.length / gU.length,
                AU = gU.map((function(UU, uU) {
                  var FU = Math.floor(uU * dU);
                  if (eU[FU]) {
                    var tU = eU[FU],
                      aU = (0, sU.q)(tU.x, UU.x),
                      gU = (0, sU.q)(tU.y, UU.y);
                    return SU(SU({}, UU), {}, {
                      x: aU(pU),
                      y: gU(pU)
                    })
                  }
                  return UU
                }));
              return NU = (0, sU.y)(nU) && "number" === typeof nU ? (0, sU.q)(bU, nU)(pU) : WU()(nU) || xU()(nU) ? (0, sU.q)(bU, 0)(pU) : nU.map((function(UU, uU) {
                var FU = Math.floor(uU * dU);
                if (bU[FU]) {
                  var tU = bU[FU],
                    aU = (0, sU.q)(tU.x, UU.x),
                    gU = (0, sU.q)(tU.y, UU.y);
                  return SU(SU({}, UU), {}, {
                    x: aU(pU),
                    y: gU(pU)
                  })
                }
                return UU
              })), FU.renderAreaStatically(AU, NU, UU, uU)
            }
            return aU.createElement(CU.d, null, aU.createElement("defs", null, aU.createElement("clipPath", {
              id: "animationClipPath-".concat(uU)
            }, FU.renderClipRect(pU))), aU.createElement(CU.d, {
              clipPath: "url(#animationClipPath-".concat(uU, ")")
            }, FU.renderAreaStatically(gU, nU, UU, uU)))
          }))
        }
      }, {
        key: "renderArea",
        value: function(UU, uU) {
          var FU = this.props,
            tU = FU.points,
            aU = FU.baseLine,
            gU = FU.isAnimationActive,
            pU = this.state,
            nU = pU.prevPoints,
            NU = pU.prevBaseLine,
            dU = pU.totalLength;
          return gU && tU && tU.length && (!nU && dU > 0 || !eU()(nU, tU) || !eU()(NU, aU)) ? this.renderAreaWithAnimation(UU, uU) : this.renderAreaStatically(tU, aU, UU, uU)
        }
      }, {
        key: "render",
        value: function() {
          var UU, uU = this.props,
            FU = uU.hide,
            tU = uU.dot,
            pU = uU.points,
            nU = uU.className,
            NU = uU.top,
            dU = uU.left,
            AU = uU.xAxis,
            oU = uU.yAxis,
            KU = uU.width,
            xU = uU.height,
            LU = uU.isAnimationActive,
            eU = uU.id;
          if (FU || !pU || !pU.length) return null;
          var bU = this.state.isAnimationFinished,
            qU = 1 === pU.length,
            iU = (0, gU.c)("recharts-area", nU),
            sU = AU && AU.allowDataOverflow,
            GU = oU && oU.allowDataOverflow,
            hU = sU || GU,
            EU = WU()(eU) ? this.id : eU,
            yU = null !== (UU = (0, PU.e)(tU, !1)) && void 0 !== UU ? UU : {
              r: 3,
              strokeWidth: 2
            },
            cU = yU.r,
            zU = void 0 === cU ? 3 : cU,
            JU = yU.strokeWidth,
            SU = void 0 === JU ? 2 : JU,
            ZU = ((0, PU.p)(tU) ? tU : {}).clipDot,
            jU = void 0 === ZU || ZU,
            QU = 2 * zU + SU;
          return aU.createElement(CU.d, {
            className: iU
          }, sU || GU ? aU.createElement("defs", null, aU.createElement("clipPath", {
            id: "clipPath-".concat(EU)
          }, aU.createElement("rect", {
            x: sU ? dU : dU - KU / 2,
            y: GU ? NU : NU - xU / 2,
            width: sU ? KU : 2 * KU,
            height: GU ? xU : 2 * xU
          })), !jU && aU.createElement("clipPath", {
            id: "clipPath-dots-".concat(EU)
          }, aU.createElement("rect", {
            x: dU - QU / 2,
            y: NU - QU / 2,
            width: KU + QU,
            height: xU + QU
          }))) : null, qU ? null : this.renderArea(hU, EU), (tU || qU) && this.renderDots(hU, jU, EU), (!LU || bU) && vU.d.renderCallByParent(this.props, pU))
        }
      }], nU = [{
        key: "getDerivedStateFromProps",
        value: function(UU, uU) {
          return UU.animationId !== uU.prevAnimationId ? {
            prevAnimationId: UU.animationId,
            curPoints: UU.points,
            curBaseLine: UU.baseLine,
            prevPoints: uU.curPoints,
            prevBaseLine: uU.curBaseLine
          } : UU.points !== uU.curPoints || UU.baseLine !== uU.curBaseLine ? {
            curPoints: UU.points,
            curBaseLine: UU.baseLine
          } : null
        }
      }], tU && ZU(FU.prototype, tU), nU && ZU(FU, nU), Object.defineProperty(FU, "prototype", {
        writable: !1
      }), FU;
      var FU, tU, nU
    }(aU.PureComponent);
    tU = MU, kU(MU, "displayName", "Area"), kU(MU, "defaultProps", {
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
      isAnimationActive: !iU.b.isSsr,
      animationBegin: 0,
      animationDuration: 1500,
      animationEasing: "ease"
    }), kU(MU, "getBaseValue", (function(UU, uU, FU, tU) {
      var aU = UU.layout,
        gU = UU.baseValue,
        pU = uU.props.baseValue,
        nU = null !== pU && void 0 !== pU ? pU : gU;
      if ((0, sU.y)(nU) && "number" === typeof nU) return nU;
      var NU = "horizontal" === aU ? tU : FU,
        dU = NU.scale.domain();
      if ("number" === NU.type) {
        var AU = Math.max(dU[0], dU[1]),
          oU = Math.min(dU[0], dU[1]);
        return "dataMin" === nU ? oU : "dataMax" === nU || AU < 0 ? AU : Math.max(Math.min(dU[0], dU[1]), 0)
      }
      return "dataMin" === nU ? dU[0] : "dataMax" === nU ? dU[1] : dU[0]
    })), kU(MU, "getComposedData", (function(UU) {
      var uU, FU = UU.props,
        aU = UU.item,
        gU = UU.xAxis,
        pU = UU.yAxis,
        nU = UU.xAxisTicks,
        NU = UU.yAxisTicks,
        dU = UU.bandSize,
        AU = UU.dataKey,
        oU = UU.stackedData,
        WU = UU.dataStartIndex,
        KU = UU.displayedData,
        xU = UU.offset,
        LU = FU.layout,
        eU = oU && oU.length,
        bU = tU.getBaseValue(FU, aU, gU, pU),
        qU = "horizontal" === LU,
        CU = !1,
        vU = KU.map((function(UU, uU) {
          var FU;
          eU ? FU = oU[WU + uU] : (FU = (0, GU.ab)(UU, AU), Array.isArray(FU) ? CU = !0 : FU = [bU, FU]);
          var tU = null == FU[1] || eU && null == (0, GU.ab)(UU, AU);
          return qU ? {
            x: (0, GU.C)({
              axis: gU,
              ticks: nU,
              bandSize: dU,
              entry: UU,
              index: uU
            }),
            y: tU ? null : pU.scale(FU[1]),
            value: FU,
            payload: UU
          } : {
            x: tU ? null : gU.scale(FU[1]),
            y: (0, GU.C)({
              axis: pU,
              ticks: NU,
              bandSize: dU,
              entry: UU,
              index: uU
            }),
            value: FU,
            payload: UU
          }
        }));
      return uU = eU || CU ? vU.map((function(UU) {
        var uU = Array.isArray(UU.value) ? UU.value[0] : null;
        return qU ? {
          x: UU.x,
          y: null != uU && null != UU.y ? pU.scale(uU) : null
        } : {
          x: null != uU ? gU.scale(uU) : null,
          y: UU.y
        }
      })) : qU ? pU.scale(bU) : gU.scale(bU), SU({
        points: vU,
        baseLine: uU,
        layout: LU,
        isRange: CU
      }, xU)
    })), kU(MU, "renderDotItem", (function(UU, uU) {
      var FU;
      if (aU.isValidElement(UU)) FU = aU.cloneElement(UU, uU);
      else if (NU()(UU)) FU = UU(uU);
      else {
        var tU = (0, gU.c)("recharts-area-dot", "boolean" !== typeof UU ? UU.className : ""),
          pU = uU.key,
          nU = cU(uU, EU);
        FU = aU.createElement(qU.c, zU({}, nU, {
          key: pU,
          className: tU
        }))
      }
      return FU
    }))
  },
  7945: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => OU
    });
    var tU = FU(55),
      aU = FU(6704),
      gU = FU(7799),
      pU = FU(7876),
      nU = FU.n(pU),
      NU = FU(7067),
      dU = FU.n(NU),
      AU = FU(7623),
      oU = FU(7885),
      WU = FU(7949),
      KU = FU(7954),
      xU = FU(6805),
      LU = FU(7076),
      eU = FU(7634),
      bU = FU(7814),
      qU = FU(7101),
      CU = FU(7606),
      vU = FU(7961),
      iU = ["x", "y"];

    function sU(UU) {
      return sU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, sU(UU)
    }

    function GU() {
      return GU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var uU = 1; uU < arguments.length; uU++) {
          var FU = arguments[uU];
          for (var tU in FU) Object.prototype.hasOwnProperty.call(FU, tU) && (UU[tU] = FU[tU])
        }
        return UU
      }, GU.apply(this, arguments)
    }

    function PU(UU, uU) {
      var FU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var tU = Object.getOwnPropertySymbols(UU);
        uU && (tU = tU.filter((function(uU) {
          return Object.getOwnPropertyDescriptor(UU, uU).enumerable
        }))), FU.push.apply(FU, tU)
      }
      return FU
    }

    function hU(UU) {
      for (var uU = 1; uU < arguments.length; uU++) {
        var FU = null != arguments[uU] ? arguments[uU] : {};
        uU % 2 ? PU(Object(FU), !0).forEach((function(uU) {
          EU(UU, uU, FU[uU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(FU)) : PU(Object(FU)).forEach((function(uU) {
          Object.defineProperty(UU, uU, Object.getOwnPropertyDescriptor(FU, uU))
        }))
      }
      return UU
    }

    function EU(UU, uU, FU) {
      return (uU = function(UU) {
        var uU = function(UU, uU) {
          if ("object" != sU(UU) || !UU) return UU;
          var FU = UU[Symbol.toPrimitive];
          if (void 0 !== FU) {
            var tU = FU.call(UU, uU || "default");
            if ("object" != sU(tU)) return tU;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === uU ? String : Number)(UU)
        }(UU, "string");
        return "symbol" == sU(uU) ? uU : uU + ""
      }(uU)) in UU ? Object.defineProperty(UU, uU, {
        value: FU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[uU] = FU, UU
    }

    function yU(UU, uU) {
      if (null == UU) return {};
      var FU, tU, aU = function(UU, uU) {
        if (null == UU) return {};
        var FU = {};
        for (var tU in UU)
          if (Object.prototype.hasOwnProperty.call(UU, tU)) {
            if (uU.indexOf(tU) >= 0) continue;
            FU[tU] = UU[tU]
          } return FU
      }(UU, uU);
      if (Object.getOwnPropertySymbols) {
        var gU = Object.getOwnPropertySymbols(UU);
        for (tU = 0; tU < gU.length; tU++) FU = gU[tU], uU.indexOf(FU) >= 0 || Object.prototype.propertyIsEnumerable.call(UU, FU) && (aU[FU] = UU[FU])
      }
      return aU
    }

    function cU(UU, uU) {
      var FU = UU.x,
        tU = UU.y,
        aU = yU(UU, iU),
        gU = "".concat(FU),
        pU = parseInt(gU, 10),
        nU = "".concat(tU),
        NU = parseInt(nU, 10),
        dU = "".concat(uU.height || aU.height),
        AU = parseInt(dU, 10),
        oU = "".concat(uU.width || aU.width),
        WU = parseInt(oU, 10);
      return hU(hU(hU(hU(hU({}, uU), aU), pU ? {
        x: pU
      } : {}), NU ? {
        y: NU
      } : {}), {}, {
        height: AU,
        width: WU,
        name: uU.name,
        radius: uU.radius
      })
    }

    function zU(UU) {
      return tU.createElement(vU.c, GU({
        shapeType: "rectangle",
        propTransformer: cU,
        activeClassName: "recharts-active-bar"
      }, UU))
    }
    var JU, SU = ["value", "background"];

    function ZU(UU) {
      return ZU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, ZU(UU)
    }

    function jU(UU, uU) {
      if (null == UU) return {};
      var FU, tU, aU = function(UU, uU) {
        if (null == UU) return {};
        var FU = {};
        for (var tU in UU)
          if (Object.prototype.hasOwnProperty.call(UU, tU)) {
            if (uU.indexOf(tU) >= 0) continue;
            FU[tU] = UU[tU]
          } return FU
      }(UU, uU);
      if (Object.getOwnPropertySymbols) {
        var gU = Object.getOwnPropertySymbols(UU);
        for (tU = 0; tU < gU.length; tU++) FU = gU[tU], uU.indexOf(FU) >= 0 || Object.prototype.propertyIsEnumerable.call(UU, FU) && (aU[FU] = UU[FU])
      }
      return aU
    }

    function QU() {
      return QU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var uU = 1; uU < arguments.length; uU++) {
          var FU = arguments[uU];
          for (var tU in FU) Object.prototype.hasOwnProperty.call(FU, tU) && (UU[tU] = FU[tU])
        }
        return UU
      }, QU.apply(this, arguments)
    }

    function rU(UU, uU) {
      var FU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var tU = Object.getOwnPropertySymbols(UU);
        uU && (tU = tU.filter((function(uU) {
          return Object.getOwnPropertyDescriptor(UU, uU).enumerable
        }))), FU.push.apply(FU, tU)
      }
      return FU
    }

    function IU(UU) {
      for (var uU = 1; uU < arguments.length; uU++) {
        var FU = null != arguments[uU] ? arguments[uU] : {};
        uU % 2 ? rU(Object(FU), !0).forEach((function(uU) {
          fU(UU, uU, FU[uU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(FU)) : rU(Object(FU)).forEach((function(uU) {
          Object.defineProperty(UU, uU, Object.getOwnPropertyDescriptor(FU, uU))
        }))
      }
      return UU
    }

    function kU(UU, uU) {
      for (var FU = 0; FU < uU.length; FU++) {
        var tU = uU[FU];
        tU.enumerable = tU.enumerable || !1, tU.configurable = !0, "value" in tU && (tU.writable = !0), Object.defineProperty(UU, lU(tU.key), tU)
      }
    }

    function BU(UU, uU, FU) {
      return uU = XU(uU),
        function(UU, uU) {
          if (uU && ("object" === ZU(uU) || "function" === typeof uU)) return uU;
          if (void 0 !== uU) throw new TypeError("Derived constructors may only return object or undefined");
          return function(UU) {
            if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return UU
          }(UU)
        }(UU, MU() ? Reflect.construct(uU, FU || [], XU(UU).constructor) : uU.apply(UU, FU))
    }

    function MU() {
      try {
        var UU = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (UU) {}
      return (MU = function() {
        return !!UU
      })()
    }

    function XU(UU) {
      return XU = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(UU) {
        return UU.__proto__ || Object.getPrototypeOf(UU)
      }, XU(UU)
    }

    function RU(UU, uU) {
      return RU = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(UU, uU) {
        return UU.__proto__ = uU, UU
      }, RU(UU, uU)
    }

    function fU(UU, uU, FU) {
      return (uU = lU(uU)) in UU ? Object.defineProperty(UU, uU, {
        value: FU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[uU] = FU, UU
    }

    function lU(UU) {
      var uU = function(UU, uU) {
        if ("object" != ZU(UU) || !UU) return UU;
        var FU = UU[Symbol.toPrimitive];
        if (void 0 !== FU) {
          var tU = FU.call(UU, uU || "default");
          if ("object" != ZU(tU)) return tU;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === uU ? String : Number)(UU)
      }(UU, "string");
      return "symbol" == ZU(uU) ? uU : uU + ""
    }
    var OU = function(UU) {
      function uU() {
        var UU;
        ! function(UU, uU) {
          if (!(UU instanceof uU)) throw new TypeError("Cannot call a class as a function")
        }(this, uU);
        for (var FU = arguments.length, tU = new Array(FU), aU = 0; aU < FU; aU++) tU[aU] = arguments[aU];
        return fU(UU = BU(this, uU, [].concat(tU)), "state", {
          isAnimationFinished: !1
        }), fU(UU, "id", (0, xU.I)("recharts-bar-")), fU(UU, "handleAnimationEnd", (function() {
          var uU = UU.props.onAnimationEnd;
          UU.setState({
            isAnimationFinished: !0
          }), uU && uU()
        })), fU(UU, "handleAnimationStart", (function() {
          var uU = UU.props.onAnimationStart;
          UU.setState({
            isAnimationFinished: !1
          }), uU && uU()
        })), UU
      }
      return function(UU, uU) {
        if ("function" !== typeof uU && null !== uU) throw new TypeError("Super expression must either be null or a function");
        UU.prototype = Object.create(uU && uU.prototype, {
          constructor: {
            value: UU,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(UU, "prototype", {
          writable: !1
        }), uU && RU(UU, uU)
      }(uU, UU), FU = uU, pU = [{
        key: "renderRectanglesStatically",
        value: function(UU) {
          var uU = this,
            FU = this.props,
            aU = FU.shape,
            gU = FU.dataKey,
            pU = FU.activeIndex,
            nU = FU.activeBar,
            NU = (0, LU.e)(this.props, !1);
          return UU && UU.map((function(UU, FU) {
            var dU = FU === pU,
              oU = dU ? nU : aU,
              WU = IU(IU(IU({}, NU), UU), {}, {
                isActive: dU,
                option: oU,
                index: FU,
                dataKey: gU,
                onAnimationStart: uU.handleAnimationStart,
                onAnimationEnd: uU.handleAnimationEnd
              });
            return tU.createElement(AU.d, QU({
              className: "recharts-bar-rectangle"
            }, (0, qU.k)(uU.props, UU, FU), {
              key: "rectangle-".concat(null === UU || void 0 === UU ? void 0 : UU.x, "-").concat(null === UU || void 0 === UU ? void 0 : UU.y, "-").concat(null === UU || void 0 === UU ? void 0 : UU.value, "-").concat(FU)
            }), tU.createElement(zU, WU))
          }))
        }
      }, {
        key: "renderRectanglesWithAnimation",
        value: function() {
          var UU = this,
            uU = this.props,
            FU = uU.data,
            aU = uU.layout,
            pU = uU.isAnimationActive,
            nU = uU.animationBegin,
            NU = uU.animationDuration,
            dU = uU.animationEasing,
            oU = uU.animationId,
            WU = this.state.prevData;
          return tU.createElement(gU.e, {
            co: nU,
            duration: NU,
            isActive: pU,
            easing: dU,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "bar-".concat(oU),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(uU) {
            var gU = uU.t,
              pU = FU.map((function(UU, uU) {
                var FU = WU && WU[uU];
                if (FU) {
                  var tU = (0, xU.q)(FU.x, UU.x),
                    pU = (0, xU.q)(FU.y, UU.y),
                    nU = (0, xU.q)(FU.width, UU.width),
                    NU = (0, xU.q)(FU.height, UU.height);
                  return IU(IU({}, UU), {}, {
                    x: tU(gU),
                    y: pU(gU),
                    width: nU(gU),
                    height: NU(gU)
                  })
                }
                if ("horizontal" === aU) {
                  var dU = (0, xU.q)(0, UU.height)(gU);
                  return IU(IU({}, UU), {}, {
                    y: UU.y + UU.height - dU,
                    height: dU
                  })
                }
                var AU = (0, xU.q)(0, UU.width)(gU);
                return IU(IU({}, UU), {}, {
                  width: AU
                })
              }));
            return tU.createElement(AU.d, null, UU.renderRectanglesStatically(pU))
          }))
        }
      }, {
        key: "renderRectangles",
        value: function() {
          var UU = this.props,
            uU = UU.data,
            FU = UU.isAnimationActive,
            tU = this.state.prevData;
          return !(FU && uU && uU.length) || tU && nU()(tU, uU) ? this.renderRectanglesStatically(uU) : this.renderRectanglesWithAnimation()
        }
      }, {
        key: "renderBackground",
        value: function() {
          var UU = this,
            uU = this.props,
            FU = uU.data,
            aU = uU.dataKey,
            gU = uU.activeIndex,
            pU = (0, LU.e)(this.props.background, !1);
          return FU.map((function(uU, FU) {
            uU.value;
            var nU = uU.background,
              NU = jU(uU, SU);
            if (!nU) return null;
            var dU = IU(IU(IU(IU(IU({}, NU), {}, {
              fill: "#eee"
            }, nU), pU), (0, qU.k)(UU.props, uU, FU)), {}, {
              onAnimationStart: UU.handleAnimationStart,
              onAnimationEnd: UU.handleAnimationEnd,
              dataKey: aU,
              index: FU,
              className: "recharts-bar-background-rectangle"
            });
            return tU.createElement(zU, QU({
              key: "background-bar-".concat(FU),
              option: UU.props.background,
              isActive: FU === gU
            }, dU))
          }))
        }
      }, {
        key: "renderErrorBar",
        value: function(UU, uU) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var FU = this.props,
            aU = FU.data,
            gU = FU.xAxis,
            pU = FU.yAxis,
            nU = FU.layout,
            NU = FU.children,
            dU = (0, LU.f)(NU, oU.e);
          if (!dU) return null;
          var WU = "vertical" === nU ? aU[0].height / 2 : aU[0].width / 2,
            KU = function(UU, uU) {
              var FU = Array.isArray(UU.value) ? UU.value[1] : UU.value;
              return {
                x: UU.x,
                y: UU.y,
                value: FU,
                errorVal: (0, bU.ab)(UU, uU)
              }
            },
            xU = {
              clipPath: UU ? "url(#clipPath-".concat(uU, ")") : null
            };
          return tU.createElement(AU.d, xU, dU.map((function(UU) {
            return tU.cloneElement(UU, {
              key: "error-bar-".concat(uU, "-").concat(UU.props.dataKey),
              data: aU,
              xAxis: gU,
              yAxis: pU,
              layout: nU,
              offset: WU,
              dataPointFormatter: KU
            })
          })))
        }
      }, {
        key: "render",
        value: function() {
          var UU = this.props,
            uU = UU.hide,
            FU = UU.data,
            gU = UU.className,
            pU = UU.xAxis,
            nU = UU.yAxis,
            NU = UU.left,
            oU = UU.top,
            WU = UU.width,
            xU = UU.height,
            LU = UU.isAnimationActive,
            eU = UU.background,
            bU = UU.id;
          if (uU || !FU || !FU.length) return null;
          var qU = this.state.isAnimationFinished,
            CU = (0, aU.c)("recharts-bar", gU),
            vU = pU && pU.allowDataOverflow,
            iU = nU && nU.allowDataOverflow,
            sU = vU || iU,
            GU = dU()(bU) ? this.id : bU;
          return tU.createElement(AU.d, {
            className: CU
          }, vU || iU ? tU.createElement("defs", null, tU.createElement("clipPath", {
            id: "clipPath-".concat(GU)
          }, tU.createElement("rect", {
            x: vU ? NU : NU - WU / 2,
            y: iU ? oU : oU - xU / 2,
            width: vU ? WU : 2 * WU,
            height: iU ? xU : 2 * xU
          }))) : null, tU.createElement(AU.d, {
            className: "recharts-bar-rectangles",
            clipPath: sU ? "url(#clipPath-".concat(GU, ")") : null
          }, eU ? this.renderBackground() : null, this.renderRectangles()), this.renderErrorBar(sU, GU), (!LU || qU) && KU.d.renderCallByParent(this.props, FU))
        }
      }], NU = [{
        key: "getDerivedStateFromProps",
        value: function(UU, uU) {
          return UU.animationId !== uU.prevAnimationId ? {
            prevAnimationId: UU.animationId,
            curData: UU.data,
            prevData: uU.curData
          } : UU.data !== uU.curData ? {
            curData: UU.data
          } : null
        }
      }], pU && kU(FU.prototype, pU), NU && kU(FU, NU), Object.defineProperty(FU, "prototype", {
        writable: !1
      }), FU;
      var FU, pU, NU
    }(tU.PureComponent);
    JU = OU, fU(OU, "displayName", "Bar"), fU(OU, "defaultProps", {
      xAxisId: 0,
      yAxisId: 0,
      legendType: "rect",
      minPointSize: 0,
      hide: !1,
      data: [],
      layout: "vertical",
      activeBar: !1,
      isAnimationActive: !eU.b.isSsr,
      animationBegin: 0,
      animationDuration: 400,
      animationEasing: "ease"
    }), fU(OU, "getComposedData", (function(UU) {
      var uU = UU.props,
        FU = UU.item,
        tU = UU.barPosition,
        aU = UU.bandSize,
        gU = UU.xAxis,
        pU = UU.yAxis,
        nU = UU.xAxisTicks,
        NU = UU.yAxisTicks,
        dU = UU.stackedData,
        AU = UU.dataStartIndex,
        oU = UU.displayedData,
        KU = UU.offset,
        eU = (0, bU.q)(tU, FU);
      if (!eU) return null;
      var qU = uU.layout,
        vU = FU.type.defaultProps,
        iU = void 0 !== vU ? IU(IU({}, vU), FU.props) : FU.props,
        sU = iU.dataKey,
        GU = iU.children,
        PU = iU.minPointSize,
        hU = "horizontal" === qU ? pU : gU,
        EU = dU ? hU.scale.domain() : null,
        yU = (0, bU.z)({
          numericAxis: hU
        }),
        cU = (0, LU.f)(GU, WU.b),
        zU = oU.map((function(UU, uU) {
          var tU, oU, WU, KU, LU, vU;
          dU ? tU = (0, bU.pb)(dU[AU + uU], EU) : (tU = (0, bU.ab)(UU, sU), Array.isArray(tU) || (tU = [yU, tU]));
          var iU = function(UU) {
            var uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return function(FU, tU) {
              if ("number" === typeof UU) return UU;
              var aU = (0, xU.y)(FU) || (0, xU.t)(FU);
              return aU ? UU(FU, tU) : (aU || (0, CU.b)(!1), uU)
            }
          }(PU, JU.defaultProps.minPointSize)(tU[1], uU);
          if ("horizontal" === qU) {
            var GU, hU = [pU.scale(tU[0]), pU.scale(tU[1])],
              zU = hU[0],
              SU = hU[1];
            oU = (0, bU.B)({
              axis: gU,
              ticks: nU,
              bandSize: aU,
              offset: eU.offset,
              entry: UU,
              index: uU
            }), WU = null !== (GU = null !== SU && void 0 !== SU ? SU : zU) && void 0 !== GU ? GU : void 0, KU = eU.size;
            var ZU = zU - SU;
            if (LU = Number.isNaN(ZU) ? 0 : ZU, vU = {
                x: oU,
                y: pU.y,
                width: KU,
                height: pU.height
              }, Math.abs(iU) > 0 && Math.abs(LU) < Math.abs(iU)) {
              var jU = (0, xU.E)(LU || iU) * (Math.abs(iU) - Math.abs(LU));
              WU -= jU, LU += jU
            }
          } else {
            var QU = [gU.scale(tU[0]), gU.scale(tU[1])],
              rU = QU[0],
              kU = QU[1];
            if (oU = rU, WU = (0, bU.B)({
                axis: pU,
                ticks: NU,
                bandSize: aU,
                offset: eU.offset,
                entry: UU,
                index: uU
              }), KU = kU - rU, LU = eU.size, vU = {
                x: gU.x,
                y: WU,
                width: gU.width,
                height: LU
              }, Math.abs(iU) > 0 && Math.abs(KU) < Math.abs(iU)) KU += (0, xU.E)(KU || iU) * (Math.abs(iU) - Math.abs(KU))
          }
          return IU(IU(IU({}, UU), {}, {
            x: oU,
            y: WU,
            width: KU,
            height: LU,
            value: dU ? tU : tU[1],
            payload: UU,
            background: vU
          }, cU && cU[uU] && cU[uU].props), {}, {
            tooltipPayload: [(0, bU.Y)(FU, UU)],
            tooltipPosition: {
              x: oU + KU / 2,
              y: WU + LU / 2
            }
          })
        }));
      return IU({
        data: zU,
        layout: qU
      }, KU)
    }))
  },
  8059: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => ZU
    });
    var tU = FU(55),
      aU = FU(6898),
      gU = FU.n(aU),
      pU = FU(6826),
      nU = FU.n(pU),
      NU = FU(6704),
      dU = FU(7096),
      AU = FU(7623),
      oU = FU(7804),
      WU = FU(7902),
      KU = FU(6805),
      xU = FU(7101),
      LU = FU(7076),
      eU = FU(8066),
      bU = ["viewBox"],
      qU = ["viewBox"],
      CU = ["ticks"];

    function vU(UU) {
      return vU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, vU(UU)
    }

    function iU() {
      return iU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var uU = 1; uU < arguments.length; uU++) {
          var FU = arguments[uU];
          for (var tU in FU) Object.prototype.hasOwnProperty.call(FU, tU) && (UU[tU] = FU[tU])
        }
        return UU
      }, iU.apply(this, arguments)
    }

    function sU(UU, uU) {
      var FU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var tU = Object.getOwnPropertySymbols(UU);
        uU && (tU = tU.filter((function(uU) {
          return Object.getOwnPropertyDescriptor(UU, uU).enumerable
        }))), FU.push.apply(FU, tU)
      }
      return FU
    }

    function GU(UU) {
      for (var uU = 1; uU < arguments.length; uU++) {
        var FU = null != arguments[uU] ? arguments[uU] : {};
        uU % 2 ? sU(Object(FU), !0).forEach((function(uU) {
          JU(UU, uU, FU[uU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(FU)) : sU(Object(FU)).forEach((function(uU) {
          Object.defineProperty(UU, uU, Object.getOwnPropertyDescriptor(FU, uU))
        }))
      }
      return UU
    }

    function PU(UU, uU) {
      if (null == UU) return {};
      var FU, tU, aU = function(UU, uU) {
        if (null == UU) return {};
        var FU = {};
        for (var tU in UU)
          if (Object.prototype.hasOwnProperty.call(UU, tU)) {
            if (uU.indexOf(tU) >= 0) continue;
            FU[tU] = UU[tU]
          } return FU
      }(UU, uU);
      if (Object.getOwnPropertySymbols) {
        var gU = Object.getOwnPropertySymbols(UU);
        for (tU = 0; tU < gU.length; tU++) FU = gU[tU], uU.indexOf(FU) >= 0 || Object.prototype.propertyIsEnumerable.call(UU, FU) && (aU[FU] = UU[FU])
      }
      return aU
    }

    function hU(UU, uU) {
      for (var FU = 0; FU < uU.length; FU++) {
        var tU = uU[FU];
        tU.enumerable = tU.enumerable || !1, tU.configurable = !0, "value" in tU && (tU.writable = !0), Object.defineProperty(UU, SU(tU.key), tU)
      }
    }

    function EU(UU, uU, FU) {
      return uU = cU(uU),
        function(UU, uU) {
          if (uU && ("object" === vU(uU) || "function" === typeof uU)) return uU;
          if (void 0 !== uU) throw new TypeError("Derived constructors may only return object or undefined");
          return function(UU) {
            if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return UU
          }(UU)
        }(UU, yU() ? Reflect.construct(uU, FU || [], cU(UU).constructor) : uU.apply(UU, FU))
    }

    function yU() {
      try {
        var UU = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (UU) {}
      return (yU = function() {
        return !!UU
      })()
    }

    function cU(UU) {
      return cU = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(UU) {
        return UU.__proto__ || Object.getPrototypeOf(UU)
      }, cU(UU)
    }

    function zU(UU, uU) {
      return zU = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(UU, uU) {
        return UU.__proto__ = uU, UU
      }, zU(UU, uU)
    }

    function JU(UU, uU, FU) {
      return (uU = SU(uU)) in UU ? Object.defineProperty(UU, uU, {
        value: FU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[uU] = FU, UU
    }

    function SU(UU) {
      var uU = function(UU, uU) {
        if ("object" != vU(UU) || !UU) return UU;
        var FU = UU[Symbol.toPrimitive];
        if (void 0 !== FU) {
          var tU = FU.call(UU, uU || "default");
          if ("object" != vU(tU)) return tU;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === uU ? String : Number)(UU)
      }(UU, "string");
      return "symbol" == vU(uU) ? uU : uU + ""
    }
    var ZU = function(UU) {
      function uU(UU) {
        var FU;
        return function(UU, uU) {
          if (!(UU instanceof uU)) throw new TypeError("Cannot call a class as a function")
        }(this, uU), (FU = EU(this, uU, [UU])).state = {
          fontSize: "",
          letterSpacing: ""
        }, FU
      }
      return function(UU, uU) {
        if ("function" !== typeof uU && null !== uU) throw new TypeError("Super expression must either be null or a function");
        UU.prototype = Object.create(uU && uU.prototype, {
          constructor: {
            value: UU,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(UU, "prototype", {
          writable: !1
        }), uU && zU(UU, uU)
      }(uU, UU), FU = uU, pU = [{
        key: "renderTickItem",
        value: function(UU, uU, FU) {
          var aU = (0, NU.c)(uU.className, "recharts-cartesian-axis-tick-value");
          return tU.isValidElement(UU) ? tU.cloneElement(UU, GU(GU({}, uU), {}, {
            className: aU
          })) : gU()(UU) ? UU(GU(GU({}, uU), {}, {
            className: aU
          })) : tU.createElement(oU.c, iU({}, uU, {
            className: "recharts-cartesian-axis-tick-value"
          }), FU)
        }
      }], (aU = [{
        key: "shouldComponentUpdate",
        value: function(UU, uU) {
          var FU = UU.viewBox,
            tU = PU(UU, bU),
            aU = this.props,
            gU = aU.viewBox,
            pU = PU(aU, qU);
          return !(0, dU.c)(FU, gU) || !(0, dU.c)(tU, pU) || !(0, dU.c)(uU, this.state)
        }
      }, {
        key: "componentDidMount",
        value: function() {
          var UU = this.layerReference;
          if (UU) {
            var uU = UU.getElementsByClassName("recharts-cartesian-axis-tick-value")[0];
            uU && this.setState({
              fontSize: window.getComputedStyle(uU).fontSize,
              letterSpacing: window.getComputedStyle(uU).letterSpacing
            })
          }
        }
      }, {
        key: "getTickLineCoord",
        value: function(UU) {
          var uU, FU, tU, aU, gU, pU, nU = this.props,
            NU = nU.x,
            dU = nU.y,
            AU = nU.width,
            oU = nU.height,
            WU = nU.orientation,
            xU = nU.tickSize,
            LU = nU.mirror,
            eU = nU.tickMargin,
            bU = LU ? -1 : 1,
            qU = UU.tickSize || xU,
            CU = (0, KU.y)(UU.tickCoord) ? UU.tickCoord : UU.coordinate;
          switch (WU) {
            case "top":
              uU = FU = UU.coordinate, pU = (tU = (aU = dU + +!LU * oU) - bU * qU) - bU * eU, gU = CU;
              break;
            case "left":
              tU = aU = UU.coordinate, gU = (uU = (FU = NU + +!LU * AU) - bU * qU) - bU * eU, pU = CU;
              break;
            case "right":
              tU = aU = UU.coordinate, gU = (uU = (FU = NU + +LU * AU) + bU * qU) + bU * eU, pU = CU;
              break;
            default:
              uU = FU = UU.coordinate, pU = (tU = (aU = dU + +LU * oU) + bU * qU) + bU * eU, gU = CU
          }
          return {
            line: {
              x1: uU,
              y1: tU,
              x2: FU,
              y2: aU
            },
            Bo: {
              x: gU,
              y: pU
            }
          }
        }
      }, {
        key: "getTickTextAnchor",
        value: function() {
          var UU, uU = this.props,
            FU = uU.orientation,
            tU = uU.mirror;
          switch (FU) {
            case "left":
              UU = tU ? "start" : "end";
              break;
            case "right":
              UU = tU ? "end" : "start";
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
            uU = UU.orientation,
            FU = UU.mirror,
            tU = "end";
          switch (uU) {
            case "left":
            case "right":
              tU = "middle";
              break;
            case "top":
              tU = FU ? "start" : "end";
              break;
            default:
              tU = FU ? "end" : "start"
          }
          return tU
        }
      }, {
        key: "renderAxisLine",
        value: function() {
          var UU = this.props,
            uU = UU.x,
            FU = UU.y,
            aU = UU.width,
            gU = UU.height,
            pU = UU.orientation,
            dU = UU.mirror,
            AU = UU.axisLine,
            oU = GU(GU(GU({}, (0, LU.e)(this.props, !1)), (0, LU.e)(AU, !1)), {}, {
              fill: "none"
            });
          if ("top" === pU || "bottom" === pU) {
            var WU = +("top" === pU && !dU || "bottom" === pU && dU);
            oU = GU(GU({}, oU), {}, {
              x1: uU,
              y1: FU + WU * gU,
              x2: uU + aU,
              y2: FU + WU * gU
            })
          } else {
            var KU = +("left" === pU && !dU || "right" === pU && dU);
            oU = GU(GU({}, oU), {}, {
              x1: uU + KU * aU,
              y1: FU,
              x2: uU + KU * aU,
              y2: FU + gU
            })
          }
          return tU.createElement("line", iU({}, oU, {
            className: (0, NU.c)("recharts-cartesian-axis-line", nU()(AU, "className"))
          }))
        }
      }, {
        key: "renderTicks",
        value: function(UU, FU, aU) {
          var pU = this,
            dU = this.props,
            oU = dU.tickLine,
            WU = dU.stroke,
            KU = dU.Bo,
            bU = dU.tickFormatter,
            qU = dU.unit,
            CU = (0, eU.e)(GU(GU({}, this.props), {}, {
              ticks: UU
            }), FU, aU),
            vU = this.getTickTextAnchor(),
            sU = this.getTickVerticalAnchor(),
            PU = (0, LU.e)(this.props, !1),
            hU = (0, LU.e)(KU, !1),
            EU = GU(GU({}, PU), {}, {
              fill: "none"
            }, (0, LU.e)(oU, !1)),
            yU = CU.map((function(UU, FU) {
              var aU = pU.getTickLineCoord(UU),
                dU = aU.line,
                LU = aU.Bo,
                eU = GU(GU(GU(GU({
                  textAnchor: vU,
                  verticalAnchor: sU
                }, PU), {}, {
                  stroke: "none",
                  fill: WU
                }, hU), LU), {}, {
                  index: FU,
                  payload: UU,
                  visibleTicksCount: CU.length,
                  tickFormatter: bU
                });
              return tU.createElement(AU.d, iU({
                className: "recharts-cartesian-axis-tick",
                key: "tick-".concat(UU.value, "-").concat(UU.coordinate, "-").concat(UU.tickCoord)
              }, (0, xU.k)(pU.props, UU, FU)), oU && tU.createElement("line", iU({}, EU, dU, {
                className: (0, NU.c)("recharts-cartesian-axis-tick-line", nU()(oU, "className"))
              })), KU && uU.renderTickItem(KU, eU, "".concat(gU()(bU) ? bU(UU.value, FU) : UU.value).concat(qU || "")))
            }));
          return tU.createElement("g", {
            className: "recharts-cartesian-axis-ticks"
          }, yU)
        }
      }, {
        key: "render",
        value: function() {
          var UU = this,
            uU = this.props,
            FU = uU.axisLine,
            aU = uU.width,
            pU = uU.height,
            nU = uU.ticksGenerator,
            dU = uU.className;
          if (uU.hide) return null;
          var oU = this.props,
            KU = oU.ticks,
            xU = PU(oU, CU),
            LU = KU;
          return gU()(nU) && (LU = KU && KU.length > 0 ? nU(this.props) : nU(xU)), aU <= 0 || pU <= 0 || !LU || !LU.length ? null : tU.createElement(AU.d, {
            className: (0, NU.c)("recharts-cartesian-axis", dU),
            ref: function(uU) {
              UU.layerReference = uU
            }
          }, FU && this.renderAxisLine(), this.renderTicks(LU, this.state.fontSize, this.state.letterSpacing), WU.e.renderCallByParent(this.props))
        }
      }]) && hU(FU.prototype, aU), pU && hU(FU, pU), Object.defineProperty(FU, "prototype", {
        writable: !1
      }), FU;
      var FU, aU, pU
    }(tU.Component);
    JU(ZU, "displayName", "CartesianAxis"), JU(ZU, "defaultProps", {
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
      Bo: !0,
      mirror: !1,
      minTickGap: 5,
      tickSize: 6,
      tickMargin: 2,
      interval: "preserveEnd"
    })
  },
  8075: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => JU
    });
    var tU = FU(55),
      aU = FU(6898),
      gU = FU.n(aU),
      pU = FU(7070),
      nU = FU(6805),
      NU = FU(7076),
      dU = FU(7814),
      AU = FU(8066),
      oU = FU(8059),
      WU = FU(8011),
      KU = ["x1", "y1", "x2", "y2", "key"],
      xU = ["offset"];

    function LU(UU) {
      return LU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, LU(UU)
    }

    function eU(UU, uU) {
      var FU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var tU = Object.getOwnPropertySymbols(UU);
        uU && (tU = tU.filter((function(uU) {
          return Object.getOwnPropertyDescriptor(UU, uU).enumerable
        }))), FU.push.apply(FU, tU)
      }
      return FU
    }

    function bU(UU) {
      for (var uU = 1; uU < arguments.length; uU++) {
        var FU = null != arguments[uU] ? arguments[uU] : {};
        uU % 2 ? eU(Object(FU), !0).forEach((function(uU) {
          qU(UU, uU, FU[uU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(FU)) : eU(Object(FU)).forEach((function(uU) {
          Object.defineProperty(UU, uU, Object.getOwnPropertyDescriptor(FU, uU))
        }))
      }
      return UU
    }

    function qU(UU, uU, FU) {
      return (uU = function(UU) {
        var uU = function(UU, uU) {
          if ("object" != LU(UU) || !UU) return UU;
          var FU = UU[Symbol.toPrimitive];
          if (void 0 !== FU) {
            var tU = FU.call(UU, uU || "default");
            if ("object" != LU(tU)) return tU;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === uU ? String : Number)(UU)
        }(UU, "string");
        return "symbol" == LU(uU) ? uU : uU + ""
      }(uU)) in UU ? Object.defineProperty(UU, uU, {
        value: FU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[uU] = FU, UU
    }

    function CU() {
      return CU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var uU = 1; uU < arguments.length; uU++) {
          var FU = arguments[uU];
          for (var tU in FU) Object.prototype.hasOwnProperty.call(FU, tU) && (UU[tU] = FU[tU])
        }
        return UU
      }, CU.apply(this, arguments)
    }

    function vU(UU, uU) {
      if (null == UU) return {};
      var FU, tU, aU = function(UU, uU) {
        if (null == UU) return {};
        var FU = {};
        for (var tU in UU)
          if (Object.prototype.hasOwnProperty.call(UU, tU)) {
            if (uU.indexOf(tU) >= 0) continue;
            FU[tU] = UU[tU]
          } return FU
      }(UU, uU);
      if (Object.getOwnPropertySymbols) {
        var gU = Object.getOwnPropertySymbols(UU);
        for (tU = 0; tU < gU.length; tU++) FU = gU[tU], uU.indexOf(FU) >= 0 || Object.prototype.propertyIsEnumerable.call(UU, FU) && (aU[FU] = UU[FU])
      }
      return aU
    }
    var iU = function(UU) {
      var uU = UU.fill;
      if (!uU || "none" === uU) return null;
      var FU = UU.fillOpacity,
        aU = UU.x,
        gU = UU.y,
        pU = UU.width,
        nU = UU.height,
        NU = UU.ry;
      return tU.createElement("rect", {
        x: aU,
        y: gU,
        ry: NU,
        width: pU,
        height: nU,
        stroke: "none",
        fill: uU,
        fillOpacity: FU,
        className: "recharts-cartesian-grid-bg"
      })
    };

    function sU(UU, uU) {
      var FU;
      if (tU.isValidElement(UU)) FU = tU.cloneElement(UU, uU);
      else if (gU()(UU)) FU = UU(uU);
      else {
        var aU = uU.x1,
          pU = uU.y1,
          nU = uU.x2,
          dU = uU.y2,
          AU = uU.key,
          oU = vU(uU, KU),
          WU = (0, NU.e)(oU, !1),
          LU = (WU.offset, vU(WU, xU));
        FU = tU.createElement("line", CU({}, LU, {
          x1: aU,
          y1: pU,
          x2: nU,
          y2: dU,
          fill: "none",
          key: AU
        }))
      }
      return FU
    }

    function GU(UU) {
      var uU = UU.x,
        FU = UU.width,
        aU = UU.horizontal,
        gU = void 0 === aU || aU,
        pU = UU.horizontalPoints;
      if (!gU || !pU || !pU.length) return null;
      var nU = pU.map((function(tU, aU) {
        var pU = bU(bU({}, UU), {}, {
          x1: uU,
          y1: tU,
          x2: uU + FU,
          y2: tU,
          key: "line-".concat(aU),
          index: aU
        });
        return sU(gU, pU)
      }));
      return tU.createElement("g", {
        className: "recharts-cartesian-grid-horizontal"
      }, nU)
    }

    function PU(UU) {
      var uU = UU.y,
        FU = UU.height,
        aU = UU.vertical,
        gU = void 0 === aU || aU,
        pU = UU.verticalPoints;
      if (!gU || !pU || !pU.length) return null;
      var nU = pU.map((function(tU, aU) {
        var pU = bU(bU({}, UU), {}, {
          x1: tU,
          y1: uU,
          x2: tU,
          y2: uU + FU,
          key: "line-".concat(aU),
          index: aU
        });
        return sU(gU, pU)
      }));
      return tU.createElement("g", {
        className: "recharts-cartesian-grid-vertical"
      }, nU)
    }

    function hU(UU) {
      var uU = UU.horizontalFill,
        FU = UU.fillOpacity,
        aU = UU.x,
        gU = UU.y,
        pU = UU.width,
        nU = UU.height,
        NU = UU.horizontalPoints,
        dU = UU.horizontal;
      if (!(void 0 === dU || dU) || !uU || !uU.length) return null;
      var AU = NU.map((function(UU) {
        return Math.round(UU + gU - gU)
      })).sort((function(UU, uU) {
        return UU - uU
      }));
      gU !== AU[0] && AU.unshift(0);
      var oU = AU.map((function(UU, NU) {
        var dU = !AU[NU + 1] ? gU + nU - UU : AU[NU + 1] - UU;
        if (dU <= 0) return null;
        var oU = NU % uU.length;
        return tU.createElement("rect", {
          key: "react-".concat(NU),
          y: UU,
          x: aU,
          height: dU,
          width: pU,
          stroke: "none",
          fill: uU[oU],
          fillOpacity: FU,
          className: "recharts-cartesian-grid-bg"
        })
      }));
      return tU.createElement("g", {
        className: "recharts-cartesian-gridstripes-horizontal"
      }, oU)
    }

    function EU(UU) {
      var uU = UU.vertical,
        FU = void 0 === uU || uU,
        aU = UU.verticalFill,
        gU = UU.fillOpacity,
        pU = UU.x,
        nU = UU.y,
        NU = UU.width,
        dU = UU.height,
        AU = UU.verticalPoints;
      if (!FU || !aU || !aU.length) return null;
      var oU = AU.map((function(UU) {
        return Math.round(UU + pU - pU)
      })).sort((function(UU, uU) {
        return UU - uU
      }));
      pU !== oU[0] && oU.unshift(0);
      var WU = oU.map((function(UU, uU) {
        var FU = !oU[uU + 1] ? pU + NU - UU : oU[uU + 1] - UU;
        if (FU <= 0) return null;
        var AU = uU % aU.length;
        return tU.createElement("rect", {
          key: "react-".concat(uU),
          x: UU,
          y: nU,
          width: FU,
          height: dU,
          stroke: "none",
          fill: aU[AU],
          fillOpacity: gU,
          className: "recharts-cartesian-grid-bg"
        })
      }));
      return tU.createElement("g", {
        className: "recharts-cartesian-gridstripes-vertical"
      }, WU)
    }
    var yU = function(UU, uU) {
        var FU = UU.xAxis,
          tU = UU.width,
          aU = UU.height,
          gU = UU.offset;
        return (0, dU.G)((0, AU.e)(bU(bU(bU({}, oU.b.defaultProps), FU), {}, {
          ticks: (0, dU.U)(FU, !0),
          viewBox: {
            x: 0,
            y: 0,
            width: tU,
            height: aU
          }
        })), gU.left, gU.left + gU.width, uU)
      },
      cU = function(UU, uU) {
        var FU = UU.yAxis,
          tU = UU.width,
          aU = UU.height,
          gU = UU.offset;
        return (0, dU.G)((0, AU.e)(bU(bU(bU({}, oU.b.defaultProps), FU), {}, {
          ticks: (0, dU.U)(FU, !0),
          viewBox: {
            x: 0,
            y: 0,
            width: tU,
            height: aU
          }
        })), gU.top, gU.top + gU.height, uU)
      },
      zU = {
        horizontal: !0,
        vertical: !0,
        horizontalPoints: [],
        verticalPoints: [],
        stroke: "#ccc",
        fill: "none",
        verticalFill: [],
        horizontalFill: []
      };

    function JU(UU) {
      var uU, FU, aU, NU, dU, AU, oU = (0, WU.j)(),
        KU = (0, WU.g)(),
        xU = (0, WU.o)(),
        eU = bU(bU({}, UU), {}, {
          stroke: null !== (uU = UU.stroke) && void 0 !== uU ? uU : zU.stroke,
          fill: null !== (FU = UU.fill) && void 0 !== FU ? FU : zU.fill,
          horizontal: null !== (aU = UU.horizontal) && void 0 !== aU ? aU : zU.horizontal,
          horizontalFill: null !== (NU = UU.horizontalFill) && void 0 !== NU ? NU : zU.horizontalFill,
          vertical: null !== (dU = UU.vertical) && void 0 !== dU ? dU : zU.vertical,
          verticalFill: null !== (AU = UU.verticalFill) && void 0 !== AU ? AU : zU.verticalFill,
          x: (0, nU.y)(UU.x) ? UU.x : xU.left,
          y: (0, nU.y)(UU.y) ? UU.y : xU.top,
          width: (0, nU.y)(UU.width) ? UU.width : xU.width,
          height: (0, nU.y)(UU.height) ? UU.height : xU.height
        }),
        qU = eU.x,
        vU = eU.y,
        sU = eU.width,
        JU = eU.height,
        SU = eU.syncWithTicks,
        ZU = eU.horizontalValues,
        jU = eU.verticalValues,
        QU = (0, WU.f)(),
        rU = (0, WU.v)();
      if (!(0, nU.y)(sU) || sU <= 0 || !(0, nU.y)(JU) || JU <= 0 || !(0, nU.y)(qU) || qU !== +qU || !(0, nU.y)(vU) || vU !== +vU) return null;
      var IU = eU.verticalCoordinatesGenerator || yU,
        kU = eU.horizontalCoordinatesGenerator || cU,
        BU = eU.horizontalPoints,
        MU = eU.verticalPoints;
      if ((!BU || !BU.length) && gU()(kU)) {
        var XU = ZU && ZU.length,
          RU = kU({
            yAxis: rU ? bU(bU({}, rU), {}, {
              ticks: XU ? ZU : rU.ticks
            }) : void 0,
            width: oU,
            height: KU,
            offset: xU
          }, !!XU || SU);
        (0, pU.b)(Array.isArray(RU), "horizontalCoordinatesGenerator should return Array but instead it returned [".concat(LU(RU), "]")), Array.isArray(RU) && (BU = RU)
      }
      if ((!MU || !MU.length) && gU()(IU)) {
        var fU = jU && jU.length,
          lU = IU({
            xAxis: QU ? bU(bU({}, QU), {}, {
              ticks: fU ? jU : QU.ticks
            }) : void 0,
            width: oU,
            height: KU,
            offset: xU
          }, !!fU || SU);
        (0, pU.b)(Array.isArray(lU), "verticalCoordinatesGenerator should return Array but instead it returned [".concat(LU(lU), "]")), Array.isArray(lU) && (MU = lU)
      }
      return tU.createElement("g", {
        className: "recharts-cartesian-grid"
      }, tU.createElement(iU, {
        fill: eU.fill,
        fillOpacity: eU.fillOpacity,
        x: eU.x,
        y: eU.y,
        width: eU.width,
        height: eU.height,
        ry: eU.ry
      }), tU.createElement(GU, CU({}, eU, {
        offset: xU,
        horizontalPoints: BU,
        xAxis: QU,
        yAxis: rU
      })), tU.createElement(PU, CU({}, eU, {
        offset: xU,
        verticalPoints: MU,
        xAxis: QU,
        yAxis: rU
      })), tU.createElement(hU, CU({}, eU, {
        horizontalPoints: BU
      })), tU.createElement(EU, CU({}, eU, {
        verticalPoints: MU
      })))
    }
    JU.displayName = "CartesianGrid"
  },
  7885: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => vU
    });
    var tU = FU(55),
      aU = FU(7606),
      gU = FU(7623),
      pU = FU(7076),
      nU = ["offset", "layout", "width", "dataKey", "data", "dataPointFormatter", "xAxis", "yAxis"];

    function NU(UU) {
      return NU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, NU(UU)
    }

    function dU() {
      return dU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var uU = 1; uU < arguments.length; uU++) {
          var FU = arguments[uU];
          for (var tU in FU) Object.prototype.hasOwnProperty.call(FU, tU) && (UU[tU] = FU[tU])
        }
        return UU
      }, dU.apply(this, arguments)
    }

    function AU(UU, uU) {
      return function(UU) {
        if (Array.isArray(UU)) return UU
      }(UU) || function(UU, uU) {
        var FU = null == UU ? null : "undefined" != typeof Symbol && UU[Symbol.iterator] || UU["@@iterator"];
        if (null != FU) {
          var tU, aU, gU, pU, nU = [],
            NU = !0,
            dU = !1;
          try {
            if (gU = (FU = FU.call(UU)).next, 0 === uU) {
              if (Object(FU) !== FU) return;
              NU = !1
            } else
              for (; !(NU = (tU = gU.call(FU)).done) && (nU.push(tU.value), nU.length !== uU); NU = !0);
          } catch (UU) {
            dU = !0, aU = UU
          } finally {
            try {
              if (!NU && null != FU.return && (pU = FU.return(), Object(pU) !== pU)) return
            } finally {
              if (dU) throw aU
            }
          }
          return nU
        }
      }(UU, uU) || function(UU, uU) {
        if (!UU) return;
        if ("string" === typeof UU) return oU(UU, uU);
        var FU = Object.prototype.toString.call(UU).slice(8, -1);
        "Object" === FU && UU.constructor && (FU = UU.constructor.name);
        if ("Map" === FU || "Set" === FU) return Array.from(UU);
        if ("Arguments" === FU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FU)) return oU(UU, uU)
      }(UU, uU) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function oU(UU, uU) {
      (null == uU || uU > UU.length) && (uU = UU.length);
      for (var FU = 0, tU = new Array(uU); FU < uU; FU++) tU[FU] = UU[FU];
      return tU
    }

    function WU(UU, uU) {
      if (null == UU) return {};
      var FU, tU, aU = function(UU, uU) {
        if (null == UU) return {};
        var FU = {};
        for (var tU in UU)
          if (Object.prototype.hasOwnProperty.call(UU, tU)) {
            if (uU.indexOf(tU) >= 0) continue;
            FU[tU] = UU[tU]
          } return FU
      }(UU, uU);
      if (Object.getOwnPropertySymbols) {
        var gU = Object.getOwnPropertySymbols(UU);
        for (tU = 0; tU < gU.length; tU++) FU = gU[tU], uU.indexOf(FU) >= 0 || Object.prototype.propertyIsEnumerable.call(UU, FU) && (aU[FU] = UU[FU])
      }
      return aU
    }

    function KU(UU, uU) {
      for (var FU = 0; FU < uU.length; FU++) {
        var tU = uU[FU];
        tU.enumerable = tU.enumerable || !1, tU.configurable = !0, "value" in tU && (tU.writable = !0), Object.defineProperty(UU, CU(tU.key), tU)
      }
    }

    function xU(UU, uU, FU) {
      return uU = eU(uU),
        function(UU, uU) {
          if (uU && ("object" === NU(uU) || "function" === typeof uU)) return uU;
          if (void 0 !== uU) throw new TypeError("Derived constructors may only return object or undefined");
          return function(UU) {
            if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return UU
          }(UU)
        }(UU, LU() ? Reflect.construct(uU, FU || [], eU(UU).constructor) : uU.apply(UU, FU))
    }

    function LU() {
      try {
        var UU = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (UU) {}
      return (LU = function() {
        return !!UU
      })()
    }

    function eU(UU) {
      return eU = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(UU) {
        return UU.__proto__ || Object.getPrototypeOf(UU)
      }, eU(UU)
    }

    function bU(UU, uU) {
      return bU = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(UU, uU) {
        return UU.__proto__ = uU, UU
      }, bU(UU, uU)
    }

    function qU(UU, uU, FU) {
      return (uU = CU(uU)) in UU ? Object.defineProperty(UU, uU, {
        value: FU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[uU] = FU, UU
    }

    function CU(UU) {
      var uU = function(UU, uU) {
        if ("object" != NU(UU) || !UU) return UU;
        var FU = UU[Symbol.toPrimitive];
        if (void 0 !== FU) {
          var tU = FU.call(UU, uU || "default");
          if ("object" != NU(tU)) return tU;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === uU ? String : Number)(UU)
      }(UU, "string");
      return "symbol" == NU(uU) ? uU : uU + ""
    }
    var vU = function(UU) {
      function uU() {
        return function(UU, uU) {
          if (!(UU instanceof uU)) throw new TypeError("Cannot call a class as a function")
        }(this, uU), xU(this, uU, arguments)
      }
      return function(UU, uU) {
        if ("function" !== typeof uU && null !== uU) throw new TypeError("Super expression must either be null or a function");
        UU.prototype = Object.create(uU && uU.prototype, {
          constructor: {
            value: UU,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(UU, "prototype", {
          writable: !1
        }), uU && bU(UU, uU)
      }(uU, UU), FU = uU, (NU = [{
        key: "render",
        value: function() {
          var UU = this.props,
            uU = UU.offset,
            FU = UU.layout,
            NU = UU.width,
            oU = UU.dataKey,
            KU = UU.data,
            xU = UU.dataPointFormatter,
            LU = UU.xAxis,
            eU = UU.yAxis,
            bU = WU(UU, nU),
            qU = (0, pU.e)(bU, !1);
          "x" === this.props.direction && "number" !== LU.type && (0, aU.b)(!1);
          var CU = KU.map((function(UU) {
            var aU = xU(UU, oU),
              pU = aU.x,
              nU = aU.y,
              WU = aU.value,
              KU = aU.errorVal;
            if (!KU) return null;
            var bU, CU, vU = [];
            if (Array.isArray(KU)) {
              var iU = AU(KU, 2);
              bU = iU[0], CU = iU[1]
            } else bU = CU = KU;
            if ("vertical" === FU) {
              var sU = LU.scale,
                GU = nU + uU,
                PU = GU + NU,
                hU = GU - NU,
                EU = sU(WU - bU),
                yU = sU(WU + CU);
              vU.push({
                x1: yU,
                y1: PU,
                x2: yU,
                y2: hU
              }), vU.push({
                x1: EU,
                y1: GU,
                x2: yU,
                y2: GU
              }), vU.push({
                x1: EU,
                y1: PU,
                x2: EU,
                y2: hU
              })
            } else if ("horizontal" === FU) {
              var cU = eU.scale,
                zU = pU + uU,
                JU = zU - NU,
                SU = zU + NU,
                ZU = cU(WU - bU),
                jU = cU(WU + CU);
              vU.push({
                x1: JU,
                y1: jU,
                x2: SU,
                y2: jU
              }), vU.push({
                x1: zU,
                y1: ZU,
                x2: zU,
                y2: jU
              }), vU.push({
                x1: JU,
                y1: ZU,
                x2: SU,
                y2: ZU
              })
            }
            return tU.createElement(gU.d, dU({
              className: "recharts-errorBar",
              key: "bar-".concat(vU.map((function(UU) {
                return "".concat(UU.x1, "-").concat(UU.x2, "-").concat(UU.y1, "-").concat(UU.y2)
              })))
            }, qU), vU.map((function(UU) {
              return tU.createElement("line", dU({}, UU, {
                key: "line-".concat(UU.x1, "-").concat(UU.x2, "-").concat(UU.y1, "-").concat(UU.y2)
              }))
            })))
          }));
          return tU.createElement(gU.d, {
            className: "recharts-errorBars"
          }, CU)
        }
      }]) && KU(FU.prototype, NU), oU && KU(FU, oU), Object.defineProperty(FU, "prototype", {
        writable: !1
      }), FU;
      var FU, NU, oU
    }(tU.Component);
    qU(vU, "defaultProps", {
      stroke: "black",
      strokeWidth: 1.5,
      width: 5,
      offset: 0,
      layout: "horizontal"
    }), qU(vU, "displayName", "ErrorBar")
  },
  8045: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => kU
    });
    var tU = FU(55),
      aU = FU(7799),
      gU = FU(6898),
      pU = FU.n(gU),
      nU = FU(7067),
      NU = FU.n(nU),
      dU = FU(7876),
      AU = FU.n(dU),
      oU = FU(6704),
      WU = FU(8032),
      KU = FU(7783),
      xU = FU(7623),
      LU = FU(7954),
      eU = FU(7885),
      bU = FU(6805),
      qU = FU(7076),
      CU = FU(7634),
      vU = FU(7814),
      iU = ["type", "layout", "connectNulls", "ref"],
      sU = ["key"];

    function GU(UU) {
      return GU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, GU(UU)
    }

    function PU(UU, uU) {
      if (null == UU) return {};
      var FU, tU, aU = function(UU, uU) {
        if (null == UU) return {};
        var FU = {};
        for (var tU in UU)
          if (Object.prototype.hasOwnProperty.call(UU, tU)) {
            if (uU.indexOf(tU) >= 0) continue;
            FU[tU] = UU[tU]
          } return FU
      }(UU, uU);
      if (Object.getOwnPropertySymbols) {
        var gU = Object.getOwnPropertySymbols(UU);
        for (tU = 0; tU < gU.length; tU++) FU = gU[tU], uU.indexOf(FU) >= 0 || Object.prototype.propertyIsEnumerable.call(UU, FU) && (aU[FU] = UU[FU])
      }
      return aU
    }

    function hU() {
      return hU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var uU = 1; uU < arguments.length; uU++) {
          var FU = arguments[uU];
          for (var tU in FU) Object.prototype.hasOwnProperty.call(FU, tU) && (UU[tU] = FU[tU])
        }
        return UU
      }, hU.apply(this, arguments)
    }

    function EU(UU, uU) {
      var FU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var tU = Object.getOwnPropertySymbols(UU);
        uU && (tU = tU.filter((function(uU) {
          return Object.getOwnPropertyDescriptor(UU, uU).enumerable
        }))), FU.push.apply(FU, tU)
      }
      return FU
    }

    function yU(UU) {
      for (var uU = 1; uU < arguments.length; uU++) {
        var FU = null != arguments[uU] ? arguments[uU] : {};
        uU % 2 ? EU(Object(FU), !0).forEach((function(uU) {
          rU(UU, uU, FU[uU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(FU)) : EU(Object(FU)).forEach((function(uU) {
          Object.defineProperty(UU, uU, Object.getOwnPropertyDescriptor(FU, uU))
        }))
      }
      return UU
    }

    function cU(UU) {
      return function(UU) {
        if (Array.isArray(UU)) return zU(UU)
      }(UU) || function(UU) {
        if ("undefined" !== typeof Symbol && null != UU[Symbol.iterator] || null != UU["@@iterator"]) return Array.from(UU)
      }(UU) || function(UU, uU) {
        if (!UU) return;
        if ("string" === typeof UU) return zU(UU, uU);
        var FU = Object.prototype.toString.call(UU).slice(8, -1);
        "Object" === FU && UU.constructor && (FU = UU.constructor.name);
        if ("Map" === FU || "Set" === FU) return Array.from(UU);
        if ("Arguments" === FU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FU)) return zU(UU, uU)
      }(UU) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function zU(UU, uU) {
      (null == uU || uU > UU.length) && (uU = UU.length);
      for (var FU = 0, tU = new Array(uU); FU < uU; FU++) tU[FU] = UU[FU];
      return tU
    }

    function JU(UU, uU) {
      for (var FU = 0; FU < uU.length; FU++) {
        var tU = uU[FU];
        tU.enumerable = tU.enumerable || !1, tU.configurable = !0, "value" in tU && (tU.writable = !0), Object.defineProperty(UU, IU(tU.key), tU)
      }
    }

    function SU(UU, uU, FU) {
      return uU = jU(uU),
        function(UU, uU) {
          if (uU && ("object" === GU(uU) || "function" === typeof uU)) return uU;
          if (void 0 !== uU) throw new TypeError("Derived constructors may only return object or undefined");
          return function(UU) {
            if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return UU
          }(UU)
        }(UU, ZU() ? Reflect.construct(uU, FU || [], jU(UU).constructor) : uU.apply(UU, FU))
    }

    function ZU() {
      try {
        var UU = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (UU) {}
      return (ZU = function() {
        return !!UU
      })()
    }

    function jU(UU) {
      return jU = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(UU) {
        return UU.__proto__ || Object.getPrototypeOf(UU)
      }, jU(UU)
    }

    function QU(UU, uU) {
      return QU = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(UU, uU) {
        return UU.__proto__ = uU, UU
      }, QU(UU, uU)
    }

    function rU(UU, uU, FU) {
      return (uU = IU(uU)) in UU ? Object.defineProperty(UU, uU, {
        value: FU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[uU] = FU, UU
    }

    function IU(UU) {
      var uU = function(UU, uU) {
        if ("object" != GU(UU) || !UU) return UU;
        var FU = UU[Symbol.toPrimitive];
        if (void 0 !== FU) {
          var tU = FU.call(UU, uU || "default");
          if ("object" != GU(tU)) return tU;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === uU ? String : Number)(UU)
      }(UU, "string");
      return "symbol" == GU(uU) ? uU : uU + ""
    }
    var kU = function(UU) {
      function uU() {
        var UU;
        ! function(UU, uU) {
          if (!(UU instanceof uU)) throw new TypeError("Cannot call a class as a function")
        }(this, uU);
        for (var FU = arguments.length, tU = new Array(FU), aU = 0; aU < FU; aU++) tU[aU] = arguments[aU];
        return rU(UU = SU(this, uU, [].concat(tU)), "state", {
          isAnimationFinished: !0,
          totalLength: 0
        }), rU(UU, "generateSimpleStrokeDasharray", (function(UU, uU) {
          return "".concat(uU, "px ").concat(UU - uU, "px")
        })), rU(UU, "getStrokeDasharray", (function(FU, tU, aU) {
          var gU = aU.reduce((function(UU, uU) {
            return UU + uU
          }));
          if (!gU) return UU.generateSimpleStrokeDasharray(tU, FU);
          for (var pU = Math.floor(FU / gU), nU = FU % gU, NU = tU - FU, dU = [], AU = 0, oU = 0; AU < aU.length; oU += aU[AU], ++AU)
            if (oU + aU[AU] > nU) {
              dU = [].concat(cU(aU.slice(0, AU)), [nU - oU]);
              break
            } var WU = dU.length % 2 === 0 ? [0, NU] : [NU];
          return [].concat(cU(uU.repeat(aU, pU)), cU(dU), WU).map((function(UU) {
            return "".concat(UU, "px")
          })).join(", ")
        })), rU(UU, "id", (0, bU.I)("recharts-line-")), rU(UU, "pathRef", (function(uU) {
          UU.mainCurve = uU
        })), rU(UU, "handleAnimationEnd", (function() {
          UU.setState({
            isAnimationFinished: !0
          }), UU.props.onAnimationEnd && UU.props.onAnimationEnd()
        })), rU(UU, "handleAnimationStart", (function() {
          UU.setState({
            isAnimationFinished: !1
          }), UU.props.onAnimationStart && UU.props.onAnimationStart()
        })), UU
      }
      return function(UU, uU) {
        if ("function" !== typeof uU && null !== uU) throw new TypeError("Super expression must either be null or a function");
        UU.prototype = Object.create(uU && uU.prototype, {
          constructor: {
            value: UU,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(UU, "prototype", {
          writable: !1
        }), uU && QU(UU, uU)
      }(uU, UU), FU = uU, gU = [{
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
          } catch (uU) {
            return 0
          }
        }
      }, {
        key: "renderErrorBar",
        value: function(UU, uU) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var FU = this.props,
            aU = FU.points,
            gU = FU.xAxis,
            pU = FU.yAxis,
            nU = FU.layout,
            NU = FU.children,
            dU = (0, qU.f)(NU, eU.e);
          if (!dU) return null;
          var AU = function(UU, uU) {
              return {
                x: UU.x,
                y: UU.y,
                value: UU.value,
                errorVal: (0, vU.ab)(UU.payload, uU)
              }
            },
            oU = {
              clipPath: UU ? "url(#clipPath-".concat(uU, ")") : null
            };
          return tU.createElement(xU.d, oU, dU.map((function(UU) {
            return tU.cloneElement(UU, {
              key: "bar-".concat(UU.props.dataKey),
              data: aU,
              xAxis: gU,
              yAxis: pU,
              layout: nU,
              dataPointFormatter: AU
            })
          })))
        }
      }, {
        key: "renderDots",
        value: function(UU, FU, aU) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var gU = this.props,
            pU = gU.dot,
            nU = gU.points,
            NU = gU.dataKey,
            dU = (0, qU.e)(this.props, !1),
            AU = (0, qU.e)(pU, !0),
            oU = nU.map((function(UU, FU) {
              var tU = yU(yU(yU({
                key: "dot-".concat(FU),
                r: 3
              }, dU), AU), {}, {
                index: FU,
                cx: UU.x,
                cy: UU.y,
                value: UU.value,
                dataKey: NU,
                payload: UU.payload,
                points: nU
              });
              return uU.renderDotItem(pU, tU)
            })),
            WU = {
              clipPath: UU ? "url(#clipPath-".concat(FU ? "" : "dots-").concat(aU, ")") : null
            };
          return tU.createElement(xU.d, hU({
            className: "recharts-line-dots",
            key: "dots"
          }, WU), oU)
        }
      }, {
        key: "renderCurveStatically",
        value: function(UU, uU, FU, aU) {
          var gU = this.props,
            pU = gU.type,
            nU = gU.layout,
            NU = gU.connectNulls,
            dU = (gU.ref, PU(gU, iU)),
            AU = yU(yU(yU({}, (0, qU.e)(dU, !0)), {}, {
              fill: "none",
              className: "recharts-line-curve",
              clipPath: uU ? "url(#clipPath-".concat(FU, ")") : null,
              points: UU
            }, aU), {}, {
              type: pU,
              layout: nU,
              connectNulls: NU
            });
          return tU.createElement(WU.e, hU({}, AU, {
            pathRef: this.pathRef
          }))
        }
      }, {
        key: "renderCurveWithAnimation",
        value: function(UU, uU) {
          var FU = this,
            gU = this.props,
            pU = gU.points,
            nU = gU.strokeDasharray,
            NU = gU.isAnimationActive,
            dU = gU.animationBegin,
            AU = gU.animationDuration,
            oU = gU.animationEasing,
            WU = gU.animationId,
            KU = gU.animateNewValues,
            xU = gU.width,
            LU = gU.height,
            eU = this.state,
            qU = eU.prevPoints,
            CU = eU.totalLength;
          return tU.createElement(aU.e, {
            co: dU,
            duration: AU,
            isActive: NU,
            easing: oU,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "line-".concat(WU),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(tU) {
            var aU = tU.t;
            if (qU) {
              var gU = qU.length / pU.length,
                NU = pU.map((function(UU, uU) {
                  var FU = Math.floor(uU * gU);
                  if (qU[FU]) {
                    var tU = qU[FU],
                      pU = (0, bU.q)(tU.x, UU.x),
                      nU = (0, bU.q)(tU.y, UU.y);
                    return yU(yU({}, UU), {}, {
                      x: pU(aU),
                      y: nU(aU)
                    })
                  }
                  if (KU) {
                    var NU = (0, bU.q)(2 * xU, UU.x),
                      dU = (0, bU.q)(LU / 2, UU.y);
                    return yU(yU({}, UU), {}, {
                      x: NU(aU),
                      y: dU(aU)
                    })
                  }
                  return yU(yU({}, UU), {}, {
                    x: UU.x,
                    y: UU.y
                  })
                }));
              return FU.renderCurveStatically(NU, UU, uU)
            }
            var dU, AU = (0, bU.q)(0, CU)(aU);
            if (nU) {
              var oU = "".concat(nU).split(/[,\s]+/gim).map((function(UU) {
                return parseFloat(UU)
              }));
              dU = FU.getStrokeDasharray(AU, CU, oU)
            } else dU = FU.generateSimpleStrokeDasharray(CU, AU);
            return FU.renderCurveStatically(pU, UU, uU, {
              strokeDasharray: dU
            })
          }))
        }
      }, {
        key: "renderCurve",
        value: function(UU, uU) {
          var FU = this.props,
            tU = FU.points,
            aU = FU.isAnimationActive,
            gU = this.state,
            pU = gU.prevPoints,
            nU = gU.totalLength;
          return aU && tU && tU.length && (!pU && nU > 0 || !AU()(pU, tU)) ? this.renderCurveWithAnimation(UU, uU) : this.renderCurveStatically(tU, UU, uU)
        }
      }, {
        key: "render",
        value: function() {
          var UU, uU = this.props,
            FU = uU.hide,
            aU = uU.dot,
            gU = uU.points,
            pU = uU.className,
            nU = uU.xAxis,
            dU = uU.yAxis,
            AU = uU.top,
            WU = uU.left,
            KU = uU.width,
            eU = uU.height,
            bU = uU.isAnimationActive,
            CU = uU.id;
          if (FU || !gU || !gU.length) return null;
          var vU = this.state.isAnimationFinished,
            iU = 1 === gU.length,
            sU = (0, oU.c)("recharts-line", pU),
            GU = nU && nU.allowDataOverflow,
            PU = dU && dU.allowDataOverflow,
            hU = GU || PU,
            EU = NU()(CU) ? this.id : CU,
            yU = null !== (UU = (0, qU.e)(aU, !1)) && void 0 !== UU ? UU : {
              r: 3,
              strokeWidth: 2
            },
            cU = yU.r,
            zU = void 0 === cU ? 3 : cU,
            JU = yU.strokeWidth,
            SU = void 0 === JU ? 2 : JU,
            ZU = ((0, qU.p)(aU) ? aU : {}).clipDot,
            jU = void 0 === ZU || ZU,
            QU = 2 * zU + SU;
          return tU.createElement(xU.d, {
            className: sU
          }, GU || PU ? tU.createElement("defs", null, tU.createElement("clipPath", {
            id: "clipPath-".concat(EU)
          }, tU.createElement("rect", {
            x: GU ? WU : WU - KU / 2,
            y: PU ? AU : AU - eU / 2,
            width: GU ? KU : 2 * KU,
            height: PU ? eU : 2 * eU
          })), !jU && tU.createElement("clipPath", {
            id: "clipPath-dots-".concat(EU)
          }, tU.createElement("rect", {
            x: WU - QU / 2,
            y: AU - QU / 2,
            width: KU + QU,
            height: eU + QU
          }))) : null, !iU && this.renderCurve(hU, EU), this.renderErrorBar(hU, EU), (iU || aU) && this.renderDots(hU, jU, EU), (!bU || vU) && LU.d.renderCallByParent(this.props, gU))
        }
      }], nU = [{
        key: "getDerivedStateFromProps",
        value: function(UU, uU) {
          return UU.animationId !== uU.prevAnimationId ? {
            prevAnimationId: UU.animationId,
            curPoints: UU.points,
            prevPoints: uU.curPoints
          } : UU.points !== uU.curPoints ? {
            curPoints: UU.points
          } : null
        }
      }, {
        key: "repeat",
        value: function(UU, uU) {
          for (var FU = UU.length % 2 !== 0 ? [].concat(cU(UU), [0]) : UU, tU = [], aU = 0; aU < uU; ++aU) tU = [].concat(cU(tU), cU(FU));
          return tU
        }
      }, {
        key: "renderDotItem",
        value: function(UU, uU) {
          var FU;
          if (tU.isValidElement(UU)) FU = tU.cloneElement(UU, uU);
          else if (pU()(UU)) FU = UU(uU);
          else {
            var aU = uU.key,
              gU = PU(uU, sU),
              nU = (0, oU.c)("recharts-line-dot", "boolean" !== typeof UU ? UU.className : "");
            FU = tU.createElement(KU.c, hU({
              key: aU
            }, gU, {
              className: nU
            }))
          }
          return FU
        }
      }], gU && JU(FU.prototype, gU), nU && JU(FU, nU), Object.defineProperty(FU, "prototype", {
        writable: !1
      }), FU;
      var FU, gU, nU
    }(tU.PureComponent);
    rU(kU, "displayName", "Line"), rU(kU, "defaultProps", {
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
      isAnimationActive: !CU.b.isSsr,
      animateNewValues: !0,
      animationBegin: 0,
      animationDuration: 1500,
      animationEasing: "ease",
      hide: !1,
      label: !1
    }), rU(kU, "getComposedData", (function(UU) {
      var uU = UU.props,
        FU = UU.xAxis,
        tU = UU.yAxis,
        aU = UU.xAxisTicks,
        gU = UU.yAxisTicks,
        pU = UU.dataKey,
        nU = UU.bandSize,
        dU = UU.displayedData,
        AU = UU.offset,
        oU = uU.layout;
      return yU({
        points: dU.map((function(UU, uU) {
          var dU = (0, vU.ab)(UU, pU);
          return "horizontal" === oU ? {
            x: (0, vU.C)({
              axis: FU,
              ticks: aU,
              bandSize: nU,
              entry: UU,
              index: uU
            }),
            y: NU()(dU) ? null : tU.scale(dU),
            value: dU,
            payload: UU
          } : {
            x: NU()(dU) ? null : FU.scale(dU),
            y: (0, vU.C)({
              axis: tU,
              ticks: gU,
              bandSize: nU,
              entry: UU,
              index: uU
            }),
            value: dU,
            payload: UU
          }
        })),
        layout: oU
      }, AU)
    }))
  },
  7999: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => SU
    });
    var tU = FU(55),
      aU = FU(6898),
      gU = FU.n(aU),
      pU = FU(8001),
      nU = FU.n(pU),
      NU = FU(6704),
      dU = FU(7623),
      AU = FU(7902),
      oU = FU(7910),
      WU = FU(6805),
      KU = FU(7913),
      xU = FU(7070),
      LU = FU(7076),
      eU = FU(8011);

    function bU(UU) {
      return bU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, bU(UU)
    }

    function qU(UU, uU) {
      for (var FU = 0; FU < uU.length; FU++) {
        var tU = uU[FU];
        tU.enumerable = tU.enumerable || !1, tU.configurable = !0, "value" in tU && (tU.writable = !0), Object.defineProperty(UU, EU(tU.key), tU)
      }
    }

    function CU(UU, uU, FU) {
      return uU = iU(uU),
        function(UU, uU) {
          if (uU && ("object" === bU(uU) || "function" === typeof uU)) return uU;
          if (void 0 !== uU) throw new TypeError("Derived constructors may only return object or undefined");
          return function(UU) {
            if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return UU
          }(UU)
        }(UU, vU() ? Reflect.construct(uU, FU || [], iU(UU).constructor) : uU.apply(UU, FU))
    }

    function vU() {
      try {
        var UU = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (UU) {}
      return (vU = function() {
        return !!UU
      })()
    }

    function iU(UU) {
      return iU = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(UU) {
        return UU.__proto__ || Object.getPrototypeOf(UU)
      }, iU(UU)
    }

    function sU(UU, uU) {
      return sU = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(UU, uU) {
        return UU.__proto__ = uU, UU
      }, sU(UU, uU)
    }

    function GU(UU, uU) {
      var FU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var tU = Object.getOwnPropertySymbols(UU);
        uU && (tU = tU.filter((function(uU) {
          return Object.getOwnPropertyDescriptor(UU, uU).enumerable
        }))), FU.push.apply(FU, tU)
      }
      return FU
    }

    function PU(UU) {
      for (var uU = 1; uU < arguments.length; uU++) {
        var FU = null != arguments[uU] ? arguments[uU] : {};
        uU % 2 ? GU(Object(FU), !0).forEach((function(uU) {
          hU(UU, uU, FU[uU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(FU)) : GU(Object(FU)).forEach((function(uU) {
          Object.defineProperty(UU, uU, Object.getOwnPropertyDescriptor(FU, uU))
        }))
      }
      return UU
    }

    function hU(UU, uU, FU) {
      return (uU = EU(uU)) in UU ? Object.defineProperty(UU, uU, {
        value: FU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[uU] = FU, UU
    }

    function EU(UU) {
      var uU = function(UU, uU) {
        if ("object" != bU(UU) || !UU) return UU;
        var FU = UU[Symbol.toPrimitive];
        if (void 0 !== FU) {
          var tU = FU.call(UU, uU || "default");
          if ("object" != bU(tU)) return tU;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === uU ? String : Number)(UU)
      }(UU, "string");
      return "symbol" == bU(uU) ? uU : uU + ""
    }

    function yU(UU, uU) {
      return function(UU) {
        if (Array.isArray(UU)) return UU
      }(UU) || function(UU, uU) {
        var FU = null == UU ? null : "undefined" != typeof Symbol && UU[Symbol.iterator] || UU["@@iterator"];
        if (null != FU) {
          var tU, aU, gU, pU, nU = [],
            NU = !0,
            dU = !1;
          try {
            if (gU = (FU = FU.call(UU)).next, 0 === uU) {
              if (Object(FU) !== FU) return;
              NU = !1
            } else
              for (; !(NU = (tU = gU.call(FU)).done) && (nU.push(tU.value), nU.length !== uU); NU = !0);
          } catch (UU) {
            dU = !0, aU = UU
          } finally {
            try {
              if (!NU && null != FU.return && (pU = FU.return(), Object(pU) !== pU)) return
            } finally {
              if (dU) throw aU
            }
          }
          return nU
        }
      }(UU, uU) || function(UU, uU) {
        if (!UU) return;
        if ("string" === typeof UU) return cU(UU, uU);
        var FU = Object.prototype.toString.call(UU).slice(8, -1);
        "Object" === FU && UU.constructor && (FU = UU.constructor.name);
        if ("Map" === FU || "Set" === FU) return Array.from(UU);
        if ("Arguments" === FU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FU)) return cU(UU, uU)
      }(UU, uU) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function cU(UU, uU) {
      (null == uU || uU > UU.length) && (uU = UU.length);
      for (var FU = 0, tU = new Array(uU); FU < uU; FU++) tU[FU] = UU[FU];
      return tU
    }

    function zU() {
      return zU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var uU = 1; uU < arguments.length; uU++) {
          var FU = arguments[uU];
          for (var tU in FU) Object.prototype.hasOwnProperty.call(FU, tU) && (UU[tU] = FU[tU])
        }
        return UU
      }, zU.apply(this, arguments)
    }

    function JU(UU) {
      var uU = UU.x,
        FU = UU.y,
        aU = UU.segment,
        pU = UU.xAxisId,
        bU = UU.yAxisId,
        qU = UU.shape,
        CU = UU.className,
        vU = UU.alwaysShow,
        iU = (0, eU.k)(),
        sU = (0, eU.s)(pU),
        GU = (0, eU.t)(bU),
        hU = (0, eU.r)();
      if (!iU || !hU) return null;
      (0, xU.b)(void 0 === vU, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.');
      var EU = function(UU, uU, FU, tU, aU, gU, pU, NU, dU) {
        var AU = aU.x,
          WU = aU.y,
          KU = aU.width,
          xU = aU.height;
        if (FU) {
          var LU = dU.y,
            eU = UU.y.apply(LU, {
              position: gU
            });
          if ((0, oU.d)(dU, "discard") && !UU.y.isInRange(eU)) return null;
          var bU = [{
            x: AU + KU,
            y: eU
          }, {
            x: AU,
            y: eU
          }];
          return "left" === NU ? bU.reverse() : bU
        }
        if (uU) {
          var qU = dU.x,
            CU = UU.x.apply(qU, {
              position: gU
            });
          if ((0, oU.d)(dU, "discard") && !UU.x.isInRange(CU)) return null;
          var vU = [{
            x: CU,
            y: WU + xU
          }, {
            x: CU,
            y: WU
          }];
          return "top" === pU ? vU.reverse() : vU
        }
        if (tU) {
          var iU = dU.segment.map((function(uU) {
            return UU.apply(uU, {
              position: gU
            })
          }));
          return (0, oU.d)(dU, "discard") && nU()(iU, (function(uU) {
            return !UU.isInRange(uU)
          })) ? null : iU
        }
        return null
      }((0, KU.d)({
        x: sU.scale,
        y: GU.scale
      }), (0, WU.w)(uU), (0, WU.w)(FU), aU && 2 === aU.length, hU, UU.position, sU.orientation, GU.orientation, UU);
      if (!EU) return null;
      var cU = yU(EU, 2),
        JU = cU[0],
        SU = JU.x,
        ZU = JU.y,
        jU = cU[1],
        QU = jU.x,
        rU = jU.y,
        IU = PU(PU({
          clipPath: (0, oU.d)(UU, "hidden") ? "url(#".concat(iU, ")") : void 0
        }, (0, LU.e)(UU, !0)), {}, {
          x1: SU,
          y1: ZU,
          x2: QU,
          y2: rU
        });
      return tU.createElement(dU.d, {
        className: (0, NU.c)("recharts-reference-line", CU)
      }, function(UU, uU) {
        return tU.isValidElement(UU) ? tU.cloneElement(UU, uU) : gU()(UU) ? UU(uU) : tU.createElement("line", zU({}, uU, {
          className: "recharts-reference-line-line"
        }))
      }(qU, IU), AU.e.renderCallByParent(UU, (0, KU.i)({
        x1: SU,
        y1: ZU,
        x2: QU,
        y2: rU
      })))
    }
    var SU = function(UU) {
      function uU() {
        return function(UU, uU) {
          if (!(UU instanceof uU)) throw new TypeError("Cannot call a class as a function")
        }(this, uU), CU(this, uU, arguments)
      }
      return function(UU, uU) {
        if ("function" !== typeof uU && null !== uU) throw new TypeError("Super expression must either be null or a function");
        UU.prototype = Object.create(uU && uU.prototype, {
          constructor: {
            value: UU,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(UU, "prototype", {
          writable: !1
        }), uU && sU(UU, uU)
      }(uU, UU), FU = uU, (aU = [{
        key: "render",
        value: function() {
          return tU.createElement(JU, this.props)
        }
      }]) && qU(FU.prototype, aU), gU && qU(FU, gU), Object.defineProperty(FU, "prototype", {
        writable: !1
      }), FU;
      var FU, aU, gU
    }(tU.Component);
    hU(SU, "displayName", "ReferenceLine"), hU(SU, "defaultProps", {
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
  8052: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => qU
    });
    var tU = FU(55),
      aU = FU(6704),
      gU = FU(8011),
      pU = FU(8059),
      nU = FU(7814);

    function NU(UU) {
      return NU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, NU(UU)
    }

    function dU(UU, uU) {
      for (var FU = 0; FU < uU.length; FU++) {
        var tU = uU[FU];
        tU.enumerable = tU.enumerable || !1, tU.configurable = !0, "value" in tU && (tU.writable = !0), Object.defineProperty(UU, LU(tU.key), tU)
      }
    }

    function AU(UU, uU, FU) {
      return uU = WU(uU),
        function(UU, uU) {
          if (uU && ("object" === NU(uU) || "function" === typeof uU)) return uU;
          if (void 0 !== uU) throw new TypeError("Derived constructors may only return object or undefined");
          return function(UU) {
            if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return UU
          }(UU)
        }(UU, oU() ? Reflect.construct(uU, FU || [], WU(UU).constructor) : uU.apply(UU, FU))
    }

    function oU() {
      try {
        var UU = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (UU) {}
      return (oU = function() {
        return !!UU
      })()
    }

    function WU(UU) {
      return WU = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(UU) {
        return UU.__proto__ || Object.getPrototypeOf(UU)
      }, WU(UU)
    }

    function KU(UU, uU) {
      return KU = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(UU, uU) {
        return UU.__proto__ = uU, UU
      }, KU(UU, uU)
    }

    function xU(UU, uU, FU) {
      return (uU = LU(uU)) in UU ? Object.defineProperty(UU, uU, {
        value: FU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[uU] = FU, UU
    }

    function LU(UU) {
      var uU = function(UU, uU) {
        if ("object" != NU(UU) || !UU) return UU;
        var FU = UU[Symbol.toPrimitive];
        if (void 0 !== FU) {
          var tU = FU.call(UU, uU || "default");
          if ("object" != NU(tU)) return tU;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === uU ? String : Number)(UU)
      }(UU, "string");
      return "symbol" == NU(uU) ? uU : uU + ""
    }

    function eU() {
      return eU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var uU = 1; uU < arguments.length; uU++) {
          var FU = arguments[uU];
          for (var tU in FU) Object.prototype.hasOwnProperty.call(FU, tU) && (UU[tU] = FU[tU])
        }
        return UU
      }, eU.apply(this, arguments)
    }

    function bU(UU) {
      var uU = UU.xAxisId,
        FU = (0, gU.j)(),
        NU = (0, gU.g)(),
        dU = (0, gU.s)(uU);
      return null == dU ? null : tU.createElement(pU.b, eU({}, dU, {
        className: (0, aU.c)("recharts-".concat(dU.axisType, " ").concat(dU.axisType), dU.className),
        viewBox: {
          x: 0,
          y: 0,
          width: FU,
          height: NU
        },
        ticksGenerator: function(UU) {
          return (0, nU.U)(UU, !0)
        }
      }))
    }
    var qU = function(UU) {
      function uU() {
        return function(UU, uU) {
          if (!(UU instanceof uU)) throw new TypeError("Cannot call a class as a function")
        }(this, uU), AU(this, uU, arguments)
      }
      return function(UU, uU) {
        if ("function" !== typeof uU && null !== uU) throw new TypeError("Super expression must either be null or a function");
        UU.prototype = Object.create(uU && uU.prototype, {
          constructor: {
            value: UU,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(UU, "prototype", {
          writable: !1
        }), uU && KU(UU, uU)
      }(uU, UU), FU = uU, (aU = [{
        key: "render",
        value: function() {
          return tU.createElement(bU, this.props)
        }
      }]) && dU(FU.prototype, aU), gU && dU(FU, gU), Object.defineProperty(FU, "prototype", {
        writable: !1
      }), FU;
      var FU, aU, gU
    }(tU.Component);
    xU(qU, "displayName", "XAxis"), xU(qU, "defaultProps", {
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
  8070: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => qU
    });
    var tU = FU(55),
      aU = FU(6704),
      gU = FU(8011),
      pU = FU(8059),
      nU = FU(7814);

    function NU(UU) {
      return NU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, NU(UU)
    }

    function dU(UU, uU) {
      for (var FU = 0; FU < uU.length; FU++) {
        var tU = uU[FU];
        tU.enumerable = tU.enumerable || !1, tU.configurable = !0, "value" in tU && (tU.writable = !0), Object.defineProperty(UU, LU(tU.key), tU)
      }
    }

    function AU(UU, uU, FU) {
      return uU = WU(uU),
        function(UU, uU) {
          if (uU && ("object" === NU(uU) || "function" === typeof uU)) return uU;
          if (void 0 !== uU) throw new TypeError("Derived constructors may only return object or undefined");
          return function(UU) {
            if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return UU
          }(UU)
        }(UU, oU() ? Reflect.construct(uU, FU || [], WU(UU).constructor) : uU.apply(UU, FU))
    }

    function oU() {
      try {
        var UU = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (UU) {}
      return (oU = function() {
        return !!UU
      })()
    }

    function WU(UU) {
      return WU = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(UU) {
        return UU.__proto__ || Object.getPrototypeOf(UU)
      }, WU(UU)
    }

    function KU(UU, uU) {
      return KU = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(UU, uU) {
        return UU.__proto__ = uU, UU
      }, KU(UU, uU)
    }

    function xU(UU, uU, FU) {
      return (uU = LU(uU)) in UU ? Object.defineProperty(UU, uU, {
        value: FU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[uU] = FU, UU
    }

    function LU(UU) {
      var uU = function(UU, uU) {
        if ("object" != NU(UU) || !UU) return UU;
        var FU = UU[Symbol.toPrimitive];
        if (void 0 !== FU) {
          var tU = FU.call(UU, uU || "default");
          if ("object" != NU(tU)) return tU;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === uU ? String : Number)(UU)
      }(UU, "string");
      return "symbol" == NU(uU) ? uU : uU + ""
    }

    function eU() {
      return eU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var uU = 1; uU < arguments.length; uU++) {
          var FU = arguments[uU];
          for (var tU in FU) Object.prototype.hasOwnProperty.call(FU, tU) && (UU[tU] = FU[tU])
        }
        return UU
      }, eU.apply(this, arguments)
    }
    var bU = function(UU) {
        var uU = UU.yAxisId,
          FU = (0, gU.j)(),
          NU = (0, gU.g)(),
          dU = (0, gU.t)(uU);
        return null == dU ? null : tU.createElement(pU.b, eU({}, dU, {
          className: (0, aU.c)("recharts-".concat(dU.axisType, " ").concat(dU.axisType), dU.className),
          viewBox: {
            x: 0,
            y: 0,
            width: FU,
            height: NU
          },
          ticksGenerator: function(UU) {
            return (0, nU.U)(UU, !0)
          }
        }))
      },
      qU = function(UU) {
        function uU() {
          return function(UU, uU) {
            if (!(UU instanceof uU)) throw new TypeError("Cannot call a class as a function")
          }(this, uU), AU(this, uU, arguments)
        }
        return function(UU, uU) {
          if ("function" !== typeof uU && null !== uU) throw new TypeError("Super expression must either be null or a function");
          UU.prototype = Object.create(uU && uU.prototype, {
            constructor: {
              value: UU,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(UU, "prototype", {
            writable: !1
          }), uU && KU(UU, uU)
        }(uU, UU), FU = uU, (aU = [{
          key: "render",
          value: function() {
            return tU.createElement(bU, this.props)
          }
        }]) && dU(FU.prototype, aU), gU && dU(FU, gU), Object.defineProperty(FU, "prototype", {
          writable: !1
        }), FU;
        var FU, aU, gU
      }(tU.Component);
    xU(qU, "displayName", "YAxis"), xU(qU, "defaultProps", {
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
  8066: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => LU
    });
    var tU = FU(6898),
      aU = FU.n(tU),
      gU = FU(6805),
      pU = FU(7806),
      nU = FU(7634),
      NU = FU(7913);

    function dU(UU, uU, FU) {
      if (uU < 1) return [];
      if (1 === uU && void 0 === FU) return UU;
      for (var tU = [], aU = 0; aU < UU.length; aU += uU) {
        if (void 0 !== FU && !0 !== FU(UU[aU])) return;
        tU.push(UU[aU])
      }
      return tU
    }

    function AU(UU, uU, FU, tU, aU) {
      if (UU * uU < UU * tU || UU * uU > UU * aU) return !1;
      var gU = FU();
      return UU * (uU - UU * gU / 2 - tU) >= 0 && UU * (uU + UU * gU / 2 - aU) <= 0
    }

    function oU(UU) {
      return oU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, oU(UU)
    }

    function WU(UU, uU) {
      var FU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var tU = Object.getOwnPropertySymbols(UU);
        uU && (tU = tU.filter((function(uU) {
          return Object.getOwnPropertyDescriptor(UU, uU).enumerable
        }))), FU.push.apply(FU, tU)
      }
      return FU
    }

    function KU(UU) {
      for (var uU = 1; uU < arguments.length; uU++) {
        var FU = null != arguments[uU] ? arguments[uU] : {};
        uU % 2 ? WU(Object(FU), !0).forEach((function(uU) {
          xU(UU, uU, FU[uU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(FU)) : WU(Object(FU)).forEach((function(uU) {
          Object.defineProperty(UU, uU, Object.getOwnPropertyDescriptor(FU, uU))
        }))
      }
      return UU
    }

    function xU(UU, uU, FU) {
      return (uU = function(UU) {
        var uU = function(UU, uU) {
          if ("object" != oU(UU) || !UU) return UU;
          var FU = UU[Symbol.toPrimitive];
          if (void 0 !== FU) {
            var tU = FU.call(UU, uU || "default");
            if ("object" != oU(tU)) return tU;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === uU ? String : Number)(UU)
        }(UU, "string");
        return "symbol" == oU(uU) ? uU : uU + ""
      }(uU)) in UU ? Object.defineProperty(UU, uU, {
        value: FU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[uU] = FU, UU
    }

    function LU(UU, uU, FU) {
      var tU = UU.Bo,
        oU = UU.ticks,
        WU = UU.viewBox,
        xU = UU.minTickGap,
        LU = UU.orientation,
        eU = UU.interval,
        bU = UU.tickFormatter,
        qU = UU.unit,
        CU = UU.angle;
      if (!oU || !oU.length || !tU) return [];
      if ((0, gU.y)(eU) || nU.b.isSsr) return function(UU, uU) {
        return dU(UU, uU + 1)
      }(oU, "number" === typeof eU && (0, gU.y)(eU) ? eU : 0);
      var vU = [],
        iU = "top" === LU || "bottom" === LU ? "width" : "height",
        sU = qU && "width" === iU ? (0, pU.g)(qU, {
          fontSize: uU,
          letterSpacing: FU
        }) : {
          width: 0,
          height: 0
        },
        GU = function(UU, tU) {
          var gU = aU()(bU) ? bU(UU.value, tU) : UU.value;
          return "width" === iU ? function(UU, uU, FU) {
            var tU = {
              width: UU.width + uU.width,
              height: UU.height + uU.height
            };
            return (0, NU.h)(tU, FU)
          }((0, pU.g)(gU, {
            fontSize: uU,
            letterSpacing: FU
          }), sU, CU) : (0, pU.g)(gU, {
            fontSize: uU,
            letterSpacing: FU
          })[iU]
        },
        PU = oU.length >= 2 ? (0, gU.E)(oU[1].coordinate - oU[0].coordinate) : 1,
        hU = function(UU, uU, FU) {
          var tU = "width" === FU,
            aU = UU.x,
            gU = UU.y,
            pU = UU.width,
            nU = UU.height;
          return 1 === uU ? {
            start: tU ? aU : gU,
            end: tU ? aU + pU : gU + nU
          } : {
            start: tU ? aU + pU : gU + nU,
            end: tU ? aU : gU
          }
        }(WU, PU, iU);
      return "equidistantPreserveStart" === eU ? function(UU, uU, FU, tU, aU) {
        for (var gU, pU = (tU || []).slice(), nU = uU.start, NU = uU.end, oU = 0, WU = 1, KU = nU, xU = function() {
            var uU = null === tU || void 0 === tU ? void 0 : tU[oU];
            if (void 0 === uU) return {
              v: dU(tU, WU)
            };
            var gU, pU = oU,
              xU = function() {
                return void 0 === gU && (gU = FU(uU, pU)), gU
              },
              LU = uU.coordinate,
              eU = 0 === oU || AU(UU, LU, xU, KU, NU);
            eU || (oU = 0, KU = nU, WU += 1), eU && (KU = LU + UU * (xU() / 2 + aU), oU += WU)
          }; WU <= pU.length;)
          if (gU = xU()) return gU.v;
        return []
      }(PU, hU, GU, oU, xU) : (vU = "preserveStart" === eU || "preserveStartEnd" === eU ? function(UU, uU, FU, tU, aU, gU) {
        var pU = (tU || []).slice(),
          nU = pU.length,
          NU = uU.start,
          dU = uU.end;
        if (gU) {
          var oU = tU[nU - 1],
            WU = FU(oU, nU - 1),
            xU = UU * (oU.coordinate + UU * WU / 2 - dU);
          pU[nU - 1] = oU = KU(KU({}, oU), {}, {
            tickCoord: xU > 0 ? oU.coordinate - xU * UU : oU.coordinate
          }), AU(UU, oU.tickCoord, (function() {
            return WU
          }), NU, dU) && (dU = oU.tickCoord - UU * (WU / 2 + aU), pU[nU - 1] = KU(KU({}, oU), {}, {
            isShow: !0
          }))
        }
        for (var LU = gU ? nU - 1 : nU, eU = function(uU) {
            var tU, gU = pU[uU],
              nU = function() {
                return void 0 === tU && (tU = FU(gU, uU)), tU
              };
            if (0 === uU) {
              var oU = UU * (gU.coordinate - UU * nU() / 2 - NU);
              pU[uU] = gU = KU(KU({}, gU), {}, {
                tickCoord: oU < 0 ? gU.coordinate - oU * UU : gU.coordinate
              })
            } else pU[uU] = gU = KU(KU({}, gU), {}, {
              tickCoord: gU.coordinate
            });
            AU(UU, gU.tickCoord, nU, NU, dU) && (NU = gU.tickCoord + UU * (nU() / 2 + aU), pU[uU] = KU(KU({}, gU), {}, {
              isShow: !0
            }))
          }, bU = 0; bU < LU; bU++) eU(bU);
        return pU
      }(PU, hU, GU, oU, xU, "preserveStartEnd" === eU) : function(UU, uU, FU, tU, aU) {
        for (var gU = (tU || []).slice(), pU = gU.length, nU = uU.start, NU = uU.end, dU = function(uU) {
            var tU, dU = gU[uU],
              oU = function() {
                return void 0 === tU && (tU = FU(dU, uU)), tU
              };
            if (uU === pU - 1) {
              var WU = UU * (dU.coordinate + UU * oU() / 2 - NU);
              gU[uU] = dU = KU(KU({}, dU), {}, {
                tickCoord: WU > 0 ? dU.coordinate - WU * UU : dU.coordinate
              })
            } else gU[uU] = dU = KU(KU({}, dU), {}, {
              tickCoord: dU.coordinate
            });
            AU(UU, dU.tickCoord, oU, nU, NU) && (NU = dU.tickCoord - UU * (oU() / 2 + aU), gU[uU] = KU(KU({}, dU), {}, {
              isShow: !0
            }))
          }, oU = pU - 1; oU >= 0; oU--) dU(oU);
        return gU
      }(PU, hU, GU, oU, xU), vU.filter((function(UU) {
        return UU.isShow
      })))
    }
  },
  8082: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => NU
    });
    var tU = FU(7113),
      aU = FU(7945),
      gU = FU(8052),
      pU = FU(8070),
      nU = FU(7913),
      NU = (0, tU.d)({
        chartName: "BarChart",
        GraphicalChild: aU.c,
        defaultTooltipEventType: "axis",
        validateTooltipEventTypes: ["axis", "item"],
        axisComponents: [{
          axisType: "xAxis",
          AxisComp: gU.d
        }, {
          axisType: "yAxis",
          AxisComp: pU.d
        }],
        formatAxisMap: nU.f
      })
  },
  7104: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => au
    });
    var tU = FU(7113),
      aU = FU(8040),
      gU = FU(7945),
      pU = FU(8045),
      nU = FU(55),
      NU = FU(7799),
      dU = FU(7067),
      AU = FU.n(dU),
      oU = FU(7876),
      WU = FU.n(oU),
      KU = FU(6898),
      xU = FU.n(KU),
      LU = FU(6704),
      eU = FU(7623),
      bU = FU(7954),
      qU = FU(7076),
      CU = FU(7634);

    function vU(UU) {
      return vU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, vU(UU)
    }

    function iU(UU, uU) {
      for (var FU = 0; FU < uU.length; FU++) {
        var tU = uU[FU];
        tU.enumerable = tU.enumerable || !1, tU.configurable = !0, "value" in tU && (tU.writable = !0), Object.defineProperty(UU, yU(tU.key), tU)
      }
    }

    function sU(UU, uU, FU) {
      return uU = PU(uU),
        function(UU, uU) {
          if (uU && ("object" === vU(uU) || "function" === typeof uU)) return uU;
          if (void 0 !== uU) throw new TypeError("Derived constructors may only return object or undefined");
          return function(UU) {
            if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return UU
          }(UU)
        }(UU, GU() ? Reflect.construct(uU, FU || [], PU(UU).constructor) : uU.apply(UU, FU))
    }

    function GU() {
      try {
        var UU = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (UU) {}
      return (GU = function() {
        return !!UU
      })()
    }

    function PU(UU) {
      return PU = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(UU) {
        return UU.__proto__ || Object.getPrototypeOf(UU)
      }, PU(UU)
    }

    function hU(UU, uU) {
      return hU = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(UU, uU) {
        return UU.__proto__ = uU, UU
      }, hU(UU, uU)
    }

    function EU(UU, uU, FU) {
      return (uU = yU(uU)) in UU ? Object.defineProperty(UU, uU, {
        value: FU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[uU] = FU, UU
    }

    function yU(UU) {
      var uU = function(UU, uU) {
        if ("object" != vU(UU) || !UU) return UU;
        var FU = UU[Symbol.toPrimitive];
        if (void 0 !== FU) {
          var tU = FU.call(UU, uU || "default");
          if ("object" != vU(tU)) return tU;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === uU ? String : Number)(UU)
      }(UU, "string");
      return "symbol" == vU(uU) ? uU : uU + ""
    }
    var cU = function(UU) {
      function uU() {
        return function(UU, uU) {
          if (!(UU instanceof uU)) throw new TypeError("Cannot call a class as a function")
        }(this, uU), sU(this, uU, arguments)
      }
      return function(UU, uU) {
        if ("function" !== typeof uU && null !== uU) throw new TypeError("Super expression must either be null or a function");
        UU.prototype = Object.create(uU && uU.prototype, {
          constructor: {
            value: UU,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(UU, "prototype", {
          writable: !1
        }), uU && hU(UU, uU)
      }(uU, UU), FU = uU, (tU = [{
        key: "render",
        value: function() {
          return null
        }
      }]) && iU(FU.prototype, tU), aU && iU(FU, aU), Object.defineProperty(FU, "prototype", {
        writable: !1
      }), FU;
      var FU, tU, aU
    }(nU.Component);
    EU(cU, "displayName", "ZAxis"), EU(cU, "defaultProps", {
      zAxisId: 0,
      range: [64, 64],
      scale: "auto",
      type: "number"
    });
    var zU = FU(8032),
      JU = FU(7885),
      SU = FU(7949),
      ZU = FU(6805),
      jU = FU(7814),
      QU = FU(7101),
      rU = FU(7711),
      IU = FU(7961),
      kU = ["option", "isActive"];

    function BU() {
      return BU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var uU = 1; uU < arguments.length; uU++) {
          var FU = arguments[uU];
          for (var tU in FU) Object.prototype.hasOwnProperty.call(FU, tU) && (UU[tU] = FU[tU])
        }
        return UU
      }, BU.apply(this, arguments)
    }

    function MU(UU, uU) {
      if (null == UU) return {};
      var FU, tU, aU = function(UU, uU) {
        if (null == UU) return {};
        var FU = {};
        for (var tU in UU)
          if (Object.prototype.hasOwnProperty.call(UU, tU)) {
            if (uU.indexOf(tU) >= 0) continue;
            FU[tU] = UU[tU]
          } return FU
      }(UU, uU);
      if (Object.getOwnPropertySymbols) {
        var gU = Object.getOwnPropertySymbols(UU);
        for (tU = 0; tU < gU.length; tU++) FU = gU[tU], uU.indexOf(FU) >= 0 || Object.prototype.propertyIsEnumerable.call(UU, FU) && (aU[FU] = UU[FU])
      }
      return aU
    }

    function XU(UU) {
      var uU = UU.option,
        FU = UU.isActive,
        tU = MU(UU, kU);
      return "string" === typeof uU ? nU.createElement(IU.c, BU({
        option: nU.createElement(rU.b, BU({
          type: uU
        }, tU)),
        isActive: FU,
        shapeType: "symbols"
      }, tU)) : nU.createElement(IU.c, BU({
        option: uU,
        isActive: FU,
        shapeType: "symbols"
      }, tU))
    }

    function RU(UU) {
      return RU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, RU(UU)
    }

    function fU() {
      return fU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var uU = 1; uU < arguments.length; uU++) {
          var FU = arguments[uU];
          for (var tU in FU) Object.prototype.hasOwnProperty.call(FU, tU) && (UU[tU] = FU[tU])
        }
        return UU
      }, fU.apply(this, arguments)
    }

    function lU(UU, uU) {
      var FU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var tU = Object.getOwnPropertySymbols(UU);
        uU && (tU = tU.filter((function(uU) {
          return Object.getOwnPropertyDescriptor(UU, uU).enumerable
        }))), FU.push.apply(FU, tU)
      }
      return FU
    }

    function OU(UU) {
      for (var uU = 1; uU < arguments.length; uU++) {
        var FU = null != arguments[uU] ? arguments[uU] : {};
        uU % 2 ? lU(Object(FU), !0).forEach((function(uU) {
          VU(UU, uU, FU[uU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(FU)) : lU(Object(FU)).forEach((function(uU) {
          Object.defineProperty(UU, uU, Object.getOwnPropertyDescriptor(FU, uU))
        }))
      }
      return UU
    }

    function TU(UU, uU) {
      for (var FU = 0; FU < uU.length; FU++) {
        var tU = uU[FU];
        tU.enumerable = tU.enumerable || !1, tU.configurable = !0, "value" in tU && (tU.writable = !0), Object.defineProperty(UU, DU(tU.key), tU)
      }
    }

    function HU(UU, uU, FU) {
      return uU = wU(uU),
        function(UU, uU) {
          if (uU && ("object" === RU(uU) || "function" === typeof uU)) return uU;
          if (void 0 !== uU) throw new TypeError("Derived constructors may only return object or undefined");
          return function(UU) {
            if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return UU
          }(UU)
        }(UU, mU() ? Reflect.construct(uU, FU || [], wU(UU).constructor) : uU.apply(UU, FU))
    }

    function mU() {
      try {
        var UU = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (UU) {}
      return (mU = function() {
        return !!UU
      })()
    }

    function wU(UU) {
      return wU = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(UU) {
        return UU.__proto__ || Object.getPrototypeOf(UU)
      }, wU(UU)
    }

    function YU(UU, uU) {
      return YU = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(UU, uU) {
        return UU.__proto__ = uU, UU
      }, YU(UU, uU)
    }

    function VU(UU, uU, FU) {
      return (uU = DU(uU)) in UU ? Object.defineProperty(UU, uU, {
        value: FU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[uU] = FU, UU
    }

    function DU(UU) {
      var uU = function(UU, uU) {
        if ("object" != RU(UU) || !UU) return UU;
        var FU = UU[Symbol.toPrimitive];
        if (void 0 !== FU) {
          var tU = FU.call(UU, uU || "default");
          if ("object" != RU(tU)) return tU;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === uU ? String : Number)(UU)
      }(UU, "string");
      return "symbol" == RU(uU) ? uU : uU + ""
    }
    var Uu = function(UU) {
      function uU() {
        var UU;
        ! function(UU, uU) {
          if (!(UU instanceof uU)) throw new TypeError("Cannot call a class as a function")
        }(this, uU);
        for (var FU = arguments.length, tU = new Array(FU), aU = 0; aU < FU; aU++) tU[aU] = arguments[aU];
        return VU(UU = HU(this, uU, [].concat(tU)), "state", {
          isAnimationFinished: !1
        }), VU(UU, "handleAnimationEnd", (function() {
          UU.setState({
            isAnimationFinished: !0
          })
        })), VU(UU, "handleAnimationStart", (function() {
          UU.setState({
            isAnimationFinished: !1
          })
        })), VU(UU, "id", (0, ZU.I)("recharts-scatter-")), UU
      }
      return function(UU, uU) {
        if ("function" !== typeof uU && null !== uU) throw new TypeError("Super expression must either be null or a function");
        UU.prototype = Object.create(uU && uU.prototype, {
          constructor: {
            value: UU,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(UU, "prototype", {
          writable: !1
        }), uU && YU(UU, uU)
      }(uU, UU), FU = uU, tU = [{
        key: "renderSymbolsStatically",
        value: function(UU) {
          var uU = this,
            FU = this.props,
            tU = FU.shape,
            aU = FU.activeShape,
            gU = FU.activeIndex,
            pU = (0, qU.e)(this.props, !1);
          return UU.map((function(UU, FU) {
            var NU = gU === FU,
              dU = NU ? aU : tU,
              AU = OU(OU({}, pU), UU);
            return nU.createElement(eU.d, fU({
              className: "recharts-scatter-symbol",
              key: "symbol-".concat(null === UU || void 0 === UU ? void 0 : UU.cx, "-").concat(null === UU || void 0 === UU ? void 0 : UU.cy, "-").concat(null === UU || void 0 === UU ? void 0 : UU.size, "-").concat(FU)
            }, (0, QU.k)(uU.props, UU, FU), {
              role: "img"
            }), nU.createElement(XU, fU({
              option: dU,
              isActive: NU,
              key: "symbol-".concat(FU)
            }, AU)))
          }))
        }
      }, {
        key: "renderSymbolsWithAnimation",
        value: function() {
          var UU = this,
            uU = this.props,
            FU = uU.points,
            tU = uU.isAnimationActive,
            aU = uU.animationBegin,
            gU = uU.animationDuration,
            pU = uU.animationEasing,
            dU = uU.animationId,
            AU = this.state.prevPoints;
          return nU.createElement(NU.e, {
            co: aU,
            duration: gU,
            isActive: tU,
            easing: pU,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "pie-".concat(dU),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(uU) {
            var tU = uU.t,
              aU = FU.map((function(UU, uU) {
                var FU = AU && AU[uU];
                if (FU) {
                  var aU = (0, ZU.q)(FU.cx, UU.cx),
                    gU = (0, ZU.q)(FU.cy, UU.cy),
                    pU = (0, ZU.q)(FU.size, UU.size);
                  return OU(OU({}, UU), {}, {
                    cx: aU(tU),
                    cy: gU(tU),
                    size: pU(tU)
                  })
                }
                var nU = (0, ZU.q)(0, UU.size);
                return OU(OU({}, UU), {}, {
                  size: nU(tU)
                })
              }));
            return nU.createElement(eU.d, null, UU.renderSymbolsStatically(aU))
          }))
        }
      }, {
        key: "renderSymbols",
        value: function() {
          var UU = this.props,
            uU = UU.points,
            FU = UU.isAnimationActive,
            tU = this.state.prevPoints;
          return !(FU && uU && uU.length) || tU && WU()(tU, uU) ? this.renderSymbolsStatically(uU) : this.renderSymbolsWithAnimation()
        }
      }, {
        key: "renderErrorBar",
        value: function() {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var UU = this.props,
            uU = UU.points,
            FU = UU.xAxis,
            tU = UU.yAxis,
            aU = UU.children,
            gU = (0, qU.f)(aU, JU.e);
          return gU ? gU.map((function(UU, aU) {
            var gU = UU.props,
              pU = gU.direction,
              NU = gU.dataKey;
            return nU.cloneElement(UU, {
              key: "".concat(pU, "-").concat(NU, "-").concat(uU[aU]),
              data: uU,
              xAxis: FU,
              yAxis: tU,
              layout: "x" === pU ? "vertical" : "horizontal",
              dataPointFormatter: function(UU, uU) {
                return {
                  x: UU.cx,
                  y: UU.cy,
                  value: "x" === pU ? +UU.node.x : +UU.node.y,
                  errorVal: (0, jU.ab)(UU, uU)
                }
              }
            })
          })) : null
        }
      }, {
        key: "renderLine",
        value: function() {
          var UU, uU, FU = this.props,
            tU = FU.points,
            aU = FU.line,
            gU = FU.lineType,
            pU = FU.lineJointType,
            NU = (0, qU.e)(this.props, !1),
            dU = (0, qU.e)(aU, !1);
          if ("joint" === gU) UU = tU.map((function(UU) {
            return {
              x: UU.cx,
              y: UU.cy
            }
          }));
          else if ("fitting" === gU) {
            var AU = (0, ZU.l)(tU),
              oU = AU.xmin,
              WU = AU.xmax,
              KU = AU.a,
              LU = AU.b,
              bU = function(UU) {
                return KU * UU + LU
              };
            UU = [{
              x: oU,
              y: bU(oU)
            }, {
              x: WU,
              y: bU(WU)
            }]
          }
          var CU = OU(OU(OU({}, NU), {}, {
            fill: "none",
            stroke: NU && NU.fill
          }, dU), {}, {
            points: UU
          });
          return uU = nU.isValidElement(aU) ? nU.cloneElement(aU, CU) : xU()(aU) ? aU(CU) : nU.createElement(zU.e, fU({}, CU, {
            type: pU
          })), nU.createElement(eU.d, {
            className: "recharts-scatter-line",
            key: "recharts-scatter-line"
          }, uU)
        }
      }, {
        key: "render",
        value: function() {
          var UU = this.props,
            uU = UU.hide,
            FU = UU.points,
            tU = UU.line,
            aU = UU.className,
            gU = UU.xAxis,
            pU = UU.yAxis,
            NU = UU.left,
            dU = UU.top,
            oU = UU.width,
            WU = UU.height,
            KU = UU.id,
            xU = UU.isAnimationActive;
          if (uU || !FU || !FU.length) return null;
          var qU = this.state.isAnimationFinished,
            CU = (0, LU.c)("recharts-scatter", aU),
            vU = gU && gU.allowDataOverflow,
            iU = pU && pU.allowDataOverflow,
            sU = vU || iU,
            GU = AU()(KU) ? this.id : KU;
          return nU.createElement(eU.d, {
            className: CU,
            clipPath: sU ? "url(#clipPath-".concat(GU, ")") : null
          }, vU || iU ? nU.createElement("defs", null, nU.createElement("clipPath", {
            id: "clipPath-".concat(GU)
          }, nU.createElement("rect", {
            x: vU ? NU : NU - oU / 2,
            y: iU ? dU : dU - WU / 2,
            width: vU ? oU : 2 * oU,
            height: iU ? WU : 2 * WU
          }))) : null, tU && this.renderLine(), this.renderErrorBar(), nU.createElement(eU.d, {
            key: "recharts-scatter-symbols"
          }, this.renderSymbols()), (!xU || qU) && bU.d.renderCallByParent(this.props, FU))
        }
      }], aU = [{
        key: "getDerivedStateFromProps",
        value: function(UU, uU) {
          return UU.animationId !== uU.prevAnimationId ? {
            prevAnimationId: UU.animationId,
            curPoints: UU.points,
            prevPoints: uU.curPoints
          } : UU.points !== uU.curPoints ? {
            curPoints: UU.points
          } : null
        }
      }], tU && TU(FU.prototype, tU), aU && TU(FU, aU), Object.defineProperty(FU, "prototype", {
        writable: !1
      }), FU;
      var FU, tU, aU
    }(nU.PureComponent);
    VU(Uu, "displayName", "Scatter"), VU(Uu, "defaultProps", {
      xAxisId: 0,
      yAxisId: 0,
      zAxisId: 0,
      legendType: "circle",
      lineType: "joint",
      lineJointType: "linear",
      data: [],
      shape: "circle",
      hide: !1,
      isAnimationActive: !CU.b.isSsr,
      animationBegin: 0,
      animationDuration: 400,
      animationEasing: "linear"
    }), VU(Uu, "getComposedData", (function(UU) {
      var uU = UU.xAxis,
        FU = UU.yAxis,
        tU = UU.zAxis,
        aU = UU.item,
        gU = UU.displayedData,
        pU = UU.xAxisTicks,
        nU = UU.yAxisTicks,
        NU = UU.offset,
        dU = aU.props.tooltipType,
        oU = (0, qU.f)(aU.props.children, SU.b),
        WU = AU()(uU.dataKey) ? aU.props.dataKey : uU.dataKey,
        KU = AU()(FU.dataKey) ? aU.props.dataKey : FU.dataKey,
        xU = tU && tU.dataKey,
        LU = tU ? tU.range : cU.defaultProps.range,
        eU = LU && LU[0],
        bU = uU.scale.bandwidth ? uU.scale.bandwidth() : 0,
        CU = FU.scale.bandwidth ? FU.scale.bandwidth() : 0,
        vU = gU.map((function(UU, gU) {
          var NU = (0, jU.ab)(UU, WU),
            LU = (0, jU.ab)(UU, KU),
            qU = !AU()(xU) && (0, jU.ab)(UU, xU) || "-",
            vU = [{
              name: AU()(uU.dataKey) ? aU.props.name : uU.name || uU.dataKey,
              unit: uU.unit || "",
              value: NU,
              payload: UU,
              dataKey: WU,
              type: dU
            }, {
              name: AU()(FU.dataKey) ? aU.props.name : FU.name || FU.dataKey,
              unit: FU.unit || "",
              value: LU,
              payload: UU,
              dataKey: KU,
              type: dU
            }];
          "-" !== qU && vU.push({
            name: tU.name || tU.dataKey,
            unit: tU.unit || "",
            value: qU,
            payload: UU,
            dataKey: xU,
            type: dU
          });
          var iU = (0, jU.C)({
              axis: uU,
              ticks: pU,
              bandSize: bU,
              entry: UU,
              index: gU,
              dataKey: WU
            }),
            sU = (0, jU.C)({
              axis: FU,
              ticks: nU,
              bandSize: CU,
              entry: UU,
              index: gU,
              dataKey: KU
            }),
            GU = "-" !== qU ? tU.scale(qU) : eU,
            PU = Math.sqrt(Math.max(GU, 0) / Math.PI);
          return OU(OU({}, UU), {}, {
            cx: iU,
            cy: sU,
            x: iU - PU,
            y: sU - PU,
            xAxis: uU,
            yAxis: FU,
            zAxis: tU,
            width: 2 * PU,
            height: 2 * PU,
            size: GU,
            node: {
              x: NU,
              y: LU,
              z: qU
            },
            tooltipPayload: vU,
            tooltipPosition: {
              x: iU,
              y: sU
            },
            payload: UU
          }, oU && oU[gU] && oU[gU].props)
        }));
      return OU({
        points: vU
      }, NU)
    }));
    var uu = FU(8052),
      Fu = FU(8070),
      tu = FU(7913),
      au = (0, tU.d)({
        chartName: "ComposedChart",
        GraphicalChild: [pU.d, aU.d, gU.c, Uu],
        axisComponents: [{
          axisType: "xAxis",
          AxisComp: uu.d
        }, {
          axisType: "yAxis",
          AxisComp: Fu.d
        }, {
          axisType: "zAxis",
          AxisComp: cU
        }],
        formatAxisMap: tu.f
      })
  },
  7113: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => BF
    });
    var tU = FU(55),
      aU = FU(7067),
      gU = FU.n(aU),
      pU = FU(6898),
      nU = FU.n(pU),
      NU = FU(7119),
      dU = FU.n(NU),
      AU = FU(6826),
      oU = FU.n(AU),
      WU = FU(7165),
      KU = FU.n(WU),
      xU = FU(6708),
      LU = FU.n(xU),
      eU = FU(6704),
      bU = FU(7606),
      qU = FU(7614),
      CU = FU(7623),
      vU = FU(7627),
      iU = FU(7703),
      sU = FU(7783),
      GU = FU(7791),
      PU = FU(7076),
      hU = FU(7820),
      EU = FU(7804),
      yU = FU(7814),
      cU = FU(6805);

    function zU(UU) {
      return zU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, zU(UU)
    }

    function JU(UU, uU) {
      var FU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var tU = Object.getOwnPropertySymbols(UU);
        uU && (tU = tU.filter((function(uU) {
          return Object.getOwnPropertyDescriptor(UU, uU).enumerable
        }))), FU.push.apply(FU, tU)
      }
      return FU
    }

    function SU(UU) {
      for (var uU = 1; uU < arguments.length; uU++) {
        var FU = null != arguments[uU] ? arguments[uU] : {};
        uU % 2 ? JU(Object(FU), !0).forEach((function(uU) {
          ZU(UU, uU, FU[uU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(FU)) : JU(Object(FU)).forEach((function(uU) {
          Object.defineProperty(UU, uU, Object.getOwnPropertyDescriptor(FU, uU))
        }))
      }
      return UU
    }

    function ZU(UU, uU, FU) {
      return (uU = function(UU) {
        var uU = function(UU, uU) {
          if ("object" != zU(UU) || !UU) return UU;
          var FU = UU[Symbol.toPrimitive];
          if (void 0 !== FU) {
            var tU = FU.call(UU, uU || "default");
            if ("object" != zU(tU)) return tU;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === uU ? String : Number)(UU)
        }(UU, "string");
        return "symbol" == zU(uU) ? uU : uU + ""
      }(uU)) in UU ? Object.defineProperty(UU, uU, {
        value: FU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[uU] = FU, UU
    }
    var jU = ["Webkit", "Moz", "O", "ms"];

    function QU(UU) {
      return QU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, QU(UU)
    }

    function rU() {
      return rU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var uU = 1; uU < arguments.length; uU++) {
          var FU = arguments[uU];
          for (var tU in FU) Object.prototype.hasOwnProperty.call(FU, tU) && (UU[tU] = FU[tU])
        }
        return UU
      }, rU.apply(this, arguments)
    }

    function IU(UU, uU) {
      var FU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var tU = Object.getOwnPropertySymbols(UU);
        uU && (tU = tU.filter((function(uU) {
          return Object.getOwnPropertyDescriptor(UU, uU).enumerable
        }))), FU.push.apply(FU, tU)
      }
      return FU
    }

    function kU(UU) {
      for (var uU = 1; uU < arguments.length; uU++) {
        var FU = null != arguments[uU] ? arguments[uU] : {};
        uU % 2 ? IU(Object(FU), !0).forEach((function(uU) {
          lU(UU, uU, FU[uU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(FU)) : IU(Object(FU)).forEach((function(uU) {
          Object.defineProperty(UU, uU, Object.getOwnPropertyDescriptor(FU, uU))
        }))
      }
      return UU
    }

    function BU(UU, uU) {
      for (var FU = 0; FU < uU.length; FU++) {
        var tU = uU[FU];
        tU.enumerable = tU.enumerable || !1, tU.configurable = !0, "value" in tU && (tU.writable = !0), Object.defineProperty(UU, OU(tU.key), tU)
      }
    }

    function MU(UU, uU, FU) {
      return uU = RU(uU),
        function(UU, uU) {
          if (uU && ("object" === QU(uU) || "function" === typeof uU)) return uU;
          if (void 0 !== uU) throw new TypeError("Derived constructors may only return object or undefined");
          return function(UU) {
            if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return UU
          }(UU)
        }(UU, XU() ? Reflect.construct(uU, FU || [], RU(UU).constructor) : uU.apply(UU, FU))
    }

    function XU() {
      try {
        var UU = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (UU) {}
      return (XU = function() {
        return !!UU
      })()
    }

    function RU(UU) {
      return RU = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(UU) {
        return UU.__proto__ || Object.getPrototypeOf(UU)
      }, RU(UU)
    }

    function fU(UU, uU) {
      return fU = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(UU, uU) {
        return UU.__proto__ = uU, UU
      }, fU(UU, uU)
    }

    function lU(UU, uU, FU) {
      return (uU = OU(uU)) in UU ? Object.defineProperty(UU, uU, {
        value: FU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[uU] = FU, UU
    }

    function OU(UU) {
      var uU = function(UU, uU) {
        if ("object" != QU(UU) || !UU) return UU;
        var FU = UU[Symbol.toPrimitive];
        if (void 0 !== FU) {
          var tU = FU.call(UU, uU || "default");
          if ("object" != QU(tU)) return tU;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === uU ? String : Number)(UU)
      }(UU, "string");
      return "symbol" == QU(uU) ? uU : uU + ""
    }
    var TU = function(UU) {
        return UU.changedTouches && !!UU.changedTouches.length
      },
      HU = function(UU) {
        function uU(UU) {
          var FU;
          return function(UU, uU) {
            if (!(UU instanceof uU)) throw new TypeError("Cannot call a class as a function")
          }(this, uU), lU(FU = MU(this, uU, [UU]), "handleDrag", (function(UU) {
            FU.leaveTimer && (clearTimeout(FU.leaveTimer), FU.leaveTimer = null), FU.state.isTravellerMoving ? FU.handleTravellerMove(UU) : FU.state.isSlideMoving && FU.handleSlideDrag(UU)
          })), lU(FU, "handleTouchMove", (function(UU) {
            null != UU.changedTouches && UU.changedTouches.length > 0 && FU.handleDrag(UU.changedTouches[0])
          })), lU(FU, "handleDragEnd", (function() {
            FU.setState({
              isTravellerMoving: !1,
              isSlideMoving: !1
            }, (function() {
              var UU = FU.props,
                uU = UU.endIndex,
                tU = UU.onDragEnd,
                aU = UU.startIndex;
              null === tU || void 0 === tU || tU({
                endIndex: uU,
                startIndex: aU
              })
            })), FU.detachDragEndListener()
          })), lU(FU, "handleLeaveWrapper", (function() {
            (FU.state.isTravellerMoving || FU.state.isSlideMoving) && (FU.leaveTimer = window.setTimeout(FU.handleDragEnd, FU.props.leaveTimeOut))
          })), lU(FU, "handleEnterSlideOrTraveller", (function() {
            FU.setState({
              isTextActive: !0
            })
          })), lU(FU, "handleLeaveSlideOrTraveller", (function() {
            FU.setState({
              isTextActive: !1
            })
          })), lU(FU, "handleSlideDragStart", (function(UU) {
            var uU = TU(UU) ? UU.changedTouches[0] : UU;
            FU.setState({
              isTravellerMoving: !1,
              isSlideMoving: !0,
              slideMoveStartX: uU.pageX
            }), FU.attachDragEndListener()
          })), FU.travellerDragStartHandlers = {
            startX: FU.handleTravellerDragStart.bind(FU, "startX"),
            endX: FU.handleTravellerDragStart.bind(FU, "endX")
          }, FU.state = {}, FU
        }
        return function(UU, uU) {
          if ("function" !== typeof uU && null !== uU) throw new TypeError("Super expression must either be null or a function");
          UU.prototype = Object.create(uU && uU.prototype, {
            constructor: {
              value: UU,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(UU, "prototype", {
            writable: !1
          }), uU && fU(UU, uU)
        }(uU, UU), FU = uU, aU = [{
          key: "componentWillUnmount",
          value: function() {
            this.leaveTimer && (clearTimeout(this.leaveTimer), this.leaveTimer = null), this.detachDragEndListener()
          }
        }, {
          key: "getIndex",
          value: function(UU) {
            var FU = UU.startX,
              tU = UU.endX,
              aU = this.state.scaleValues,
              gU = this.props,
              pU = gU.gap,
              nU = gU.data.length - 1,
              NU = Math.min(FU, tU),
              dU = Math.max(FU, tU),
              AU = uU.getIndexInRange(aU, NU),
              oU = uU.getIndexInRange(aU, dU);
            return {
              startIndex: AU - AU % pU,
              endIndex: oU === nU ? nU : oU - oU % pU
            }
          }
        }, {
          key: "getTextOfTick",
          value: function(UU) {
            var uU = this.props,
              FU = uU.data,
              tU = uU.tickFormatter,
              aU = uU.dataKey,
              gU = (0, yU.ab)(FU[UU], aU, UU);
            return nU()(tU) ? tU(gU, UU) : gU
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
            var uU = this.state,
              FU = uU.slideMoveStartX,
              tU = uU.startX,
              aU = uU.endX,
              gU = this.props,
              pU = gU.x,
              nU = gU.width,
              NU = gU.travellerWidth,
              dU = gU.startIndex,
              AU = gU.endIndex,
              oU = gU.onChange,
              WU = UU.pageX - FU;
            WU > 0 ? WU = Math.min(WU, pU + nU - NU - aU, pU + nU - NU - tU) : WU < 0 && (WU = Math.max(WU, pU - tU, pU - aU));
            var KU = this.getIndex({
              startX: tU + WU,
              endX: aU + WU
            });
            KU.startIndex === dU && KU.endIndex === AU || !oU || oU(KU), this.setState({
              startX: tU + WU,
              endX: aU + WU,
              slideMoveStartX: UU.pageX
            })
          }
        }, {
          key: "handleTravellerDragStart",
          value: function(UU, uU) {
            var FU = TU(uU) ? uU.changedTouches[0] : uU;
            this.setState({
              isSlideMoving: !1,
              isTravellerMoving: !0,
              movingTravellerId: UU,
              brushMoveStartX: FU.pageX
            }), this.attachDragEndListener()
          }
        }, {
          key: "handleTravellerMove",
          value: function(UU) {
            var uU = this.state,
              FU = uU.brushMoveStartX,
              tU = uU.movingTravellerId,
              aU = uU.endX,
              gU = uU.startX,
              pU = this.state[tU],
              nU = this.props,
              NU = nU.x,
              dU = nU.width,
              AU = nU.travellerWidth,
              oU = nU.onChange,
              WU = nU.gap,
              KU = nU.data,
              xU = {
                startX: this.state.startX,
                endX: this.state.endX
              },
              LU = UU.pageX - FU;
            LU > 0 ? LU = Math.min(LU, NU + dU - AU - pU) : LU < 0 && (LU = Math.max(LU, NU - pU)), xU[tU] = pU + LU;
            var eU = this.getIndex(xU),
              bU = eU.startIndex,
              qU = eU.endIndex;
            this.setState(lU(lU({}, tU, pU + LU), "brushMoveStartX", UU.pageX), (function() {
              oU && function() {
                var UU = KU.length - 1;
                return "startX" === tU && (aU > gU ? bU % WU === 0 : qU % WU === 0) || aU < gU && qU === UU || "endX" === tU && (aU > gU ? qU % WU === 0 : bU % WU === 0) || aU > gU && qU === UU
              }() && oU(eU)
            }))
          }
        }, {
          key: "handleTravellerMoveKeyboard",
          value: function(UU, uU) {
            var FU = this,
              tU = this.state,
              aU = tU.scaleValues,
              gU = tU.startX,
              pU = tU.endX,
              nU = this.state[uU],
              NU = aU.indexOf(nU);
            if (-1 !== NU) {
              var dU = NU + UU;
              if (!(-1 === dU || dU >= aU.length)) {
                var AU = aU[dU];
                "startX" === uU && AU >= pU || "endX" === uU && AU <= gU || this.setState(lU({}, uU, AU), (function() {
                  FU.props.onChange(FU.getIndex({
                    startX: FU.state.startX,
                    endX: FU.state.endX
                  }))
                }))
              }
            }
          }
        }, {
          key: "renderBackground",
          value: function() {
            var UU = this.props,
              uU = UU.x,
              FU = UU.y,
              aU = UU.width,
              gU = UU.height,
              pU = UU.fill,
              nU = UU.stroke;
            return tU.createElement("rect", {
              stroke: nU,
              fill: pU,
              x: uU,
              y: FU,
              width: aU,
              height: gU
            })
          }
        }, {
          key: "renderPanorama",
          value: function() {
            var UU = this.props,
              uU = UU.x,
              FU = UU.y,
              aU = UU.width,
              gU = UU.height,
              pU = UU.data,
              nU = UU.children,
              NU = UU.padding,
              dU = tU.Children.only(nU);
            return dU ? tU.cloneElement(dU, {
              x: uU,
              y: FU,
              width: aU,
              height: gU,
              margin: NU,
              compact: !0,
              data: pU
            }) : null
          }
        }, {
          key: "renderTravellerLayer",
          value: function(UU, FU) {
            var aU, gU, pU = this,
              nU = this.props,
              NU = nU.y,
              dU = nU.travellerWidth,
              AU = nU.height,
              oU = nU.traveller,
              WU = nU.ariaLabel,
              KU = nU.data,
              xU = nU.startIndex,
              LU = nU.endIndex,
              eU = Math.max(UU, this.props.x),
              bU = kU(kU({}, (0, PU.e)(this.props, !1)), {}, {
                x: eU,
                y: NU,
                width: dU,
                height: AU
              }),
              qU = WU || "Min value: ".concat(null === (aU = KU[xU]) || void 0 === aU ? void 0 : aU.name, ", Max value: ").concat(null === (gU = KU[LU]) || void 0 === gU ? void 0 : gU.name);
            return tU.createElement(CU.d, {
              tabIndex: 0,
              role: "slider",
              "aria-label": qU,
              "aria-valuenow": UU,
              className: "recharts-brush-traveller",
              onMouseEnter: this.handleEnterSlideOrTraveller,
              onMouseLeave: this.handleLeaveSlideOrTraveller,
              onMouseDown: this.travellerDragStartHandlers[FU],
              onTouchStart: this.travellerDragStartHandlers[FU],
              onKeyDown: function(UU) {
                ["ArrowLeft", "ArrowRight"].includes(UU.key) && (UU.preventDefault(), UU.stopPropagation(), pU.handleTravellerMoveKeyboard("ArrowRight" === UU.key ? 1 : -1, FU))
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
            }, uU.renderTraveller(oU, bU))
          }
        }, {
          key: "renderSlide",
          value: function(UU, uU) {
            var FU = this.props,
              aU = FU.y,
              gU = FU.height,
              pU = FU.stroke,
              nU = FU.travellerWidth,
              NU = Math.min(UU, uU) + nU,
              dU = Math.max(Math.abs(uU - UU) - nU, 0);
            return tU.createElement("rect", {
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
              x: NU,
              y: aU,
              width: dU,
              height: gU
            })
          }
        }, {
          key: "renderText",
          value: function() {
            var UU = this.props,
              uU = UU.startIndex,
              FU = UU.endIndex,
              aU = UU.y,
              gU = UU.height,
              pU = UU.travellerWidth,
              nU = UU.stroke,
              NU = this.state,
              dU = NU.startX,
              AU = NU.endX,
              oU = {
                pointerEvents: "none",
                fill: nU
              };
            return tU.createElement(CU.d, {
              className: "recharts-brush-texts"
            }, tU.createElement(EU.c, rU({
              textAnchor: "end",
              verticalAnchor: "middle",
              x: Math.min(dU, AU) - 5,
              y: aU + gU / 2
            }, oU), this.getTextOfTick(uU)), tU.createElement(EU.c, rU({
              textAnchor: "start",
              verticalAnchor: "middle",
              x: Math.max(dU, AU) + pU + 5,
              y: aU + gU / 2
            }, oU), this.getTextOfTick(FU)))
          }
        }, {
          key: "render",
          value: function() {
            var UU = this.props,
              uU = UU.data,
              FU = UU.className,
              aU = UU.children,
              gU = UU.x,
              pU = UU.y,
              nU = UU.width,
              NU = UU.height,
              dU = UU.alwaysShowText,
              AU = this.state,
              oU = AU.startX,
              WU = AU.endX,
              KU = AU.isTextActive,
              xU = AU.isSlideMoving,
              LU = AU.isTravellerMoving,
              bU = AU.isTravellerFocused;
            if (!uU || !uU.length || !(0, cU.y)(gU) || !(0, cU.y)(pU) || !(0, cU.y)(nU) || !(0, cU.y)(NU) || nU <= 0 || NU <= 0) return null;
            var qU = (0, eU.c)("recharts-brush", FU),
              vU = 1 === tU.Children.count(aU),
              iU = function(UU, uU) {
                if (!UU) return null;
                var FU = UU.replace(/(\w)/, (function(UU) {
                    return UU.toUpperCase()
                  })),
                  tU = jU.reduce((function(UU, tU) {
                    return SU(SU({}, UU), {}, ZU({}, tU + FU, uU))
                  }), {});
                return tU[UU] = uU, tU
              }("userSelect", "none");
            return tU.createElement(CU.d, {
              className: qU,
              onMouseLeave: this.handleLeaveWrapper,
              onTouchMove: this.handleTouchMove,
              style: iU
            }, this.renderBackground(), vU && this.renderPanorama(), this.renderSlide(oU, WU), this.renderTravellerLayer(oU, "startX"), this.renderTravellerLayer(WU, "endX"), (KU || xU || LU || bU || dU) && this.renderText())
          }
        }], gU = [{
          key: "renderDefaultTraveller",
          value: function(UU) {
            var uU = UU.x,
              FU = UU.y,
              aU = UU.width,
              gU = UU.height,
              pU = UU.stroke,
              nU = Math.floor(FU + gU / 2) - 1;
            return tU.createElement(tU.Fragment, null, tU.createElement("rect", {
              x: uU,
              y: FU,
              width: aU,
              height: gU,
              fill: pU,
              stroke: "none"
            }), tU.createElement("line", {
              x1: uU + 1,
              y1: nU,
              x2: uU + aU - 1,
              y2: nU,
              fill: "none",
              stroke: "#fff"
            }), tU.createElement("line", {
              x1: uU + 1,
              y1: nU + 2,
              x2: uU + aU - 1,
              y2: nU + 2,
              fill: "none",
              stroke: "#fff"
            }))
          }
        }, {
          key: "renderTraveller",
          value: function(UU, FU) {
            return tU.isValidElement(UU) ? tU.cloneElement(UU, FU) : nU()(UU) ? UU(FU) : uU.renderDefaultTraveller(FU)
          }
        }, {
          key: "getDerivedStateFromProps",
          value: function(UU, uU) {
            var FU = UU.data,
              tU = UU.width,
              aU = UU.x,
              gU = UU.travellerWidth,
              pU = UU.updateId,
              nU = UU.startIndex,
              NU = UU.endIndex;
            if (FU !== uU.prevData || pU !== uU.prevUpdateId) return kU({
              prevData: FU,
              prevTravellerWidth: gU,
              prevUpdateId: pU,
              prevX: aU,
              prevWidth: tU
            }, FU && FU.length ? function(UU) {
              var uU = UU.data,
                FU = UU.startIndex,
                tU = UU.endIndex,
                aU = UU.x,
                gU = UU.width,
                pU = UU.travellerWidth;
              if (!uU || !uU.length) return {};
              var nU = uU.length,
                NU = (0, hU.f)().domain(dU()(0, nU)).range([aU, aU + gU - pU]),
                AU = NU.domain().map((function(UU) {
                  return NU(UU)
                }));
              return {
                isTextActive: !1,
                isSlideMoving: !1,
                isTravellerMoving: !1,
                isTravellerFocused: !1,
                startX: NU(FU),
                endX: NU(tU),
                scale: NU,
                scaleValues: AU
              }
            }({
              data: FU,
              width: tU,
              x: aU,
              travellerWidth: gU,
              startIndex: nU,
              endIndex: NU
            }) : {
              scale: null,
              scaleValues: null
            });
            if (uU.scale && (tU !== uU.prevWidth || aU !== uU.prevX || gU !== uU.prevTravellerWidth)) {
              uU.scale.range([aU, aU + tU - gU]);
              var AU = uU.scale.domain().map((function(UU) {
                return uU.scale(UU)
              }));
              return {
                prevData: FU,
                prevTravellerWidth: gU,
                prevUpdateId: pU,
                prevX: aU,
                prevWidth: tU,
                startX: uU.scale(UU.startIndex),
                endX: uU.scale(UU.endIndex),
                scaleValues: AU
              }
            }
            return null
          }
        }, {
          key: "getIndexInRange",
          value: function(UU, uU) {
            for (var FU = 0, tU = UU.length - 1; tU - FU > 1;) {
              var aU = Math.floor((FU + tU) / 2);
              UU[aU] > uU ? tU = aU : FU = aU
            }
            return uU >= UU[tU] ? tU : FU
          }
        }], aU && BU(FU.prototype, aU), gU && BU(FU, gU), Object.defineProperty(FU, "prototype", {
          writable: !1
        }), FU;
        var FU, aU, gU
      }(tU.PureComponent);
    lU(HU, "displayName", "Brush"), lU(HU, "defaultProps", {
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
    var mU = FU(7806),
      wU = FU(7891),
      YU = FU(7902),
      VU = FU(7910),
      DU = FU(7913),
      Uu = FU(7070);

    function uu() {
      return uu = Object.assign ? Object.assign.bind() : function(UU) {
        for (var uU = 1; uU < arguments.length; uU++) {
          var FU = arguments[uU];
          for (var tU in FU) Object.prototype.hasOwnProperty.call(FU, tU) && (UU[tU] = FU[tU])
        }
        return UU
      }, uu.apply(this, arguments)
    }

    function Fu(UU) {
      return Fu = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, Fu(UU)
    }

    function tu(UU, uU) {
      var FU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var tU = Object.getOwnPropertySymbols(UU);
        uU && (tU = tU.filter((function(uU) {
          return Object.getOwnPropertyDescriptor(UU, uU).enumerable
        }))), FU.push.apply(FU, tU)
      }
      return FU
    }

    function au(UU) {
      for (var uU = 1; uU < arguments.length; uU++) {
        var FU = null != arguments[uU] ? arguments[uU] : {};
        uU % 2 ? tu(Object(FU), !0).forEach((function(uU) {
          Au(UU, uU, FU[uU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(FU)) : tu(Object(FU)).forEach((function(uU) {
          Object.defineProperty(UU, uU, Object.getOwnPropertyDescriptor(FU, uU))
        }))
      }
      return UU
    }

    function gu(UU, uU) {
      for (var FU = 0; FU < uU.length; FU++) {
        var tU = uU[FU];
        tU.enumerable = tU.enumerable || !1, tU.configurable = !0, "value" in tU && (tU.writable = !0), Object.defineProperty(UU, ou(tU.key), tU)
      }
    }

    function pu(UU, uU, FU) {
      return uU = Nu(uU),
        function(UU, uU) {
          if (uU && ("object" === Fu(uU) || "function" === typeof uU)) return uU;
          if (void 0 !== uU) throw new TypeError("Derived constructors may only return object or undefined");
          return function(UU) {
            if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return UU
          }(UU)
        }(UU, nu() ? Reflect.construct(uU, FU || [], Nu(UU).constructor) : uU.apply(UU, FU))
    }

    function nu() {
      try {
        var UU = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (UU) {}
      return (nu = function() {
        return !!UU
      })()
    }

    function Nu(UU) {
      return Nu = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(UU) {
        return UU.__proto__ || Object.getPrototypeOf(UU)
      }, Nu(UU)
    }

    function du(UU, uU) {
      return du = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(UU, uU) {
        return UU.__proto__ = uU, UU
      }, du(UU, uU)
    }

    function Au(UU, uU, FU) {
      return (uU = ou(uU)) in UU ? Object.defineProperty(UU, uU, {
        value: FU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[uU] = FU, UU
    }

    function ou(UU) {
      var uU = function(UU, uU) {
        if ("object" != Fu(UU) || !UU) return UU;
        var FU = UU[Symbol.toPrimitive];
        if (void 0 !== FU) {
          var tU = FU.call(UU, uU || "default");
          if ("object" != Fu(tU)) return tU;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === uU ? String : Number)(UU)
      }(UU, "string");
      return "symbol" == Fu(uU) ? uU : uU + ""
    }
    var Wu = function(UU) {
      function uU() {
        return function(UU, uU) {
          if (!(UU instanceof uU)) throw new TypeError("Cannot call a class as a function")
        }(this, uU), pu(this, uU, arguments)
      }
      return function(UU, uU) {
        if ("function" !== typeof uU && null !== uU) throw new TypeError("Super expression must either be null or a function");
        UU.prototype = Object.create(uU && uU.prototype, {
          constructor: {
            value: UU,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(UU, "prototype", {
          writable: !1
        }), uU && du(UU, uU)
      }(uU, UU), FU = uU, (aU = [{
        key: "render",
        value: function() {
          var UU = this.props,
            FU = UU.x,
            aU = UU.y,
            gU = UU.r,
            pU = UU.alwaysShow,
            nU = UU.clipPathId,
            NU = (0, cU.w)(FU),
            dU = (0, cU.w)(aU);
          if ((0, Uu.b)(void 0 === pU, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.'), !NU || !dU) return null;
          var AU = function(UU) {
            var uU = UU.x,
              FU = UU.y,
              tU = UU.xAxis,
              aU = UU.yAxis,
              gU = (0, DU.d)({
                x: tU.scale,
                y: aU.scale
              }),
              pU = gU.apply({
                x: uU,
                y: FU
              }, {
                bandAware: !0
              });
            return (0, VU.d)(UU, "discard") && !gU.isInRange(pU) ? null : pU
          }(this.props);
          if (!AU) return null;
          var oU = AU.x,
            WU = AU.y,
            KU = this.props,
            xU = KU.shape,
            LU = KU.className,
            bU = au(au({
              clipPath: (0, VU.d)(this.props, "hidden") ? "url(#".concat(nU, ")") : void 0
            }, (0, PU.e)(this.props, !0)), {}, {
              cx: oU,
              cy: WU
            });
          return tU.createElement(CU.d, {
            className: (0, eU.c)("recharts-reference-dot", LU)
          }, uU.renderDot(xU, bU), YU.e.renderCallByParent(this.props, {
            x: oU - gU,
            y: WU - gU,
            width: 2 * gU,
            height: 2 * gU
          }))
        }
      }]) && gu(FU.prototype, aU), gU && gu(FU, gU), Object.defineProperty(FU, "prototype", {
        writable: !1
      }), FU;
      var FU, aU, gU
    }(tU.Component);
    Au(Wu, "displayName", "ReferenceDot"), Au(Wu, "defaultProps", {
      isFront: !1,
      ifOverflow: "discard",
      xAxisId: 0,
      yAxisId: 0,
      r: 10,
      fill: "#fff",
      stroke: "#ccc",
      fillOpacity: 1,
      strokeWidth: 1
    }), Au(Wu, "renderDot", (function(UU, uU) {
      return tU.isValidElement(UU) ? tU.cloneElement(UU, uU) : nU()(UU) ? UU(uU) : tU.createElement(sU.c, uu({}, uU, {
        cx: uU.cx,
        cy: uU.cy,
        className: "recharts-reference-dot-dot"
      }))
    }));
    var Ku = FU(7999);

    function xu() {
      return xu = Object.assign ? Object.assign.bind() : function(UU) {
        for (var uU = 1; uU < arguments.length; uU++) {
          var FU = arguments[uU];
          for (var tU in FU) Object.prototype.hasOwnProperty.call(FU, tU) && (UU[tU] = FU[tU])
        }
        return UU
      }, xu.apply(this, arguments)
    }

    function Lu(UU) {
      return Lu = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, Lu(UU)
    }

    function eu(UU, uU) {
      var FU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var tU = Object.getOwnPropertySymbols(UU);
        uU && (tU = tU.filter((function(uU) {
          return Object.getOwnPropertyDescriptor(UU, uU).enumerable
        }))), FU.push.apply(FU, tU)
      }
      return FU
    }

    function bu(UU) {
      for (var uU = 1; uU < arguments.length; uU++) {
        var FU = null != arguments[uU] ? arguments[uU] : {};
        uU % 2 ? eu(Object(FU), !0).forEach((function(uU) {
          Gu(UU, uU, FU[uU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(FU)) : eu(Object(FU)).forEach((function(uU) {
          Object.defineProperty(UU, uU, Object.getOwnPropertyDescriptor(FU, uU))
        }))
      }
      return UU
    }

    function qu(UU, uU) {
      for (var FU = 0; FU < uU.length; FU++) {
        var tU = uU[FU];
        tU.enumerable = tU.enumerable || !1, tU.configurable = !0, "value" in tU && (tU.writable = !0), Object.defineProperty(UU, Pu(tU.key), tU)
      }
    }

    function Cu(UU, uU, FU) {
      return uU = iu(uU),
        function(UU, uU) {
          if (uU && ("object" === Lu(uU) || "function" === typeof uU)) return uU;
          if (void 0 !== uU) throw new TypeError("Derived constructors may only return object or undefined");
          return function(UU) {
            if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return UU
          }(UU)
        }(UU, vu() ? Reflect.construct(uU, FU || [], iu(UU).constructor) : uU.apply(UU, FU))
    }

    function vu() {
      try {
        var UU = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (UU) {}
      return (vu = function() {
        return !!UU
      })()
    }

    function iu(UU) {
      return iu = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(UU) {
        return UU.__proto__ || Object.getPrototypeOf(UU)
      }, iu(UU)
    }

    function su(UU, uU) {
      return su = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(UU, uU) {
        return UU.__proto__ = uU, UU
      }, su(UU, uU)
    }

    function Gu(UU, uU, FU) {
      return (uU = Pu(uU)) in UU ? Object.defineProperty(UU, uU, {
        value: FU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[uU] = FU, UU
    }

    function Pu(UU) {
      var uU = function(UU, uU) {
        if ("object" != Lu(UU) || !UU) return UU;
        var FU = UU[Symbol.toPrimitive];
        if (void 0 !== FU) {
          var tU = FU.call(UU, uU || "default");
          if ("object" != Lu(tU)) return tU;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === uU ? String : Number)(UU)
      }(UU, "string");
      return "symbol" == Lu(uU) ? uU : uU + ""
    }
    var hu = function(UU) {
      function uU() {
        return function(UU, uU) {
          if (!(UU instanceof uU)) throw new TypeError("Cannot call a class as a function")
        }(this, uU), Cu(this, uU, arguments)
      }
      return function(UU, uU) {
        if ("function" !== typeof uU && null !== uU) throw new TypeError("Super expression must either be null or a function");
        UU.prototype = Object.create(uU && uU.prototype, {
          constructor: {
            value: UU,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(UU, "prototype", {
          writable: !1
        }), uU && su(UU, uU)
      }(uU, UU), FU = uU, (aU = [{
        key: "render",
        value: function() {
          var UU = this.props,
            FU = UU.x1,
            aU = UU.x2,
            gU = UU.y1,
            pU = UU.y2,
            nU = UU.className,
            NU = UU.alwaysShow,
            dU = UU.clipPathId;
          (0, Uu.b)(void 0 === NU, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.');
          var AU = (0, cU.w)(FU),
            oU = (0, cU.w)(aU),
            WU = (0, cU.w)(gU),
            KU = (0, cU.w)(pU),
            xU = this.props.shape;
          if (!AU && !oU && !WU && !KU && !xU) return null;
          var LU = function(UU, uU, FU, tU, aU) {
            var gU = aU.x1,
              pU = aU.x2,
              nU = aU.y1,
              NU = aU.y2,
              dU = aU.xAxis,
              AU = aU.yAxis;
            if (!dU || !AU) return null;
            var oU = (0, DU.d)({
                x: dU.scale,
                y: AU.scale
              }),
              WU = {
                x: UU ? oU.x.apply(gU, {
                  position: "start"
                }) : oU.x.rangeMin,
                y: FU ? oU.y.apply(nU, {
                  position: "start"
                }) : oU.y.rangeMin
              },
              KU = {
                x: uU ? oU.x.apply(pU, {
                  position: "end"
                }) : oU.x.rangeMax,
                y: tU ? oU.y.apply(NU, {
                  position: "end"
                }) : oU.y.rangeMax
              };
            return !(0, VU.d)(aU, "discard") || oU.isInRange(WU) && oU.isInRange(KU) ? (0, DU.j)(WU, KU) : null
          }(AU, oU, WU, KU, this.props);
          if (!LU && !xU) return null;
          var bU = (0, VU.d)(this.props, "hidden") ? "url(#".concat(dU, ")") : void 0;
          return tU.createElement(CU.d, {
            className: (0, eU.c)("recharts-reference-area", nU)
          }, uU.renderRect(xU, bu(bu({
            clipPath: bU
          }, (0, PU.e)(this.props, !0)), LU)), YU.e.renderCallByParent(this.props, LU))
        }
      }]) && qu(FU.prototype, aU), gU && qu(FU, gU), Object.defineProperty(FU, "prototype", {
        writable: !1
      }), FU;
      var FU, aU, gU
    }(tU.Component);

    function Eu(UU) {
      return function(UU) {
        if (Array.isArray(UU)) return yu(UU)
      }(UU) || function(UU) {
        if ("undefined" !== typeof Symbol && null != UU[Symbol.iterator] || null != UU["@@iterator"]) return Array.from(UU)
      }(UU) || function(UU, uU) {
        if (!UU) return;
        if ("string" === typeof UU) return yu(UU, uU);
        var FU = Object.prototype.toString.call(UU).slice(8, -1);
        "Object" === FU && UU.constructor && (FU = UU.constructor.name);
        if ("Map" === FU || "Set" === FU) return Array.from(UU);
        if ("Arguments" === FU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FU)) return yu(UU, uU)
      }(UU) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function yu(UU, uU) {
      (null == uU || uU > UU.length) && (uU = UU.length);
      for (var FU = 0, tU = new Array(uU); FU < uU; FU++) tU[FU] = UU[FU];
      return tU
    }
    Gu(hu, "displayName", "ReferenceArea"), Gu(hu, "defaultProps", {
      isFront: !1,
      ifOverflow: "discard",
      xAxisId: 0,
      yAxisId: 0,
      r: 10,
      fill: "#ccc",
      fillOpacity: .5,
      stroke: "none",
      strokeWidth: 1
    }), Gu(hu, "renderRect", (function(UU, uU) {
      return tU.isValidElement(UU) ? tU.cloneElement(UU, uU) : nU()(UU) ? UU(uU) : tU.createElement(GU.c, xu({}, uU, {
        className: "recharts-reference-area-rect"
      }))
    }));
    var cu = function(UU, uU, FU, tU, aU) {
        var gU = (0, PU.f)(UU, Ku.d),
          pU = (0, PU.f)(UU, Wu),
          nU = [].concat(Eu(gU), Eu(pU)),
          NU = (0, PU.f)(UU, hu),
          dU = "".concat(tU, "Id"),
          AU = tU[0],
          oU = uU;
        if (nU.length && (oU = nU.reduce((function(UU, uU) {
            if (uU.props[dU] === FU && (0, VU.d)(uU.props, "extendDomain") && (0, cU.y)(uU.props[AU])) {
              var tU = uU.props[AU];
              return [Math.min(UU[0], tU), Math.max(UU[1], tU)]
            }
            return UU
          }), oU)), NU.length) {
          var WU = "".concat(AU, "1"),
            KU = "".concat(AU, "2");
          oU = NU.reduce((function(UU, uU) {
            if (uU.props[dU] === FU && (0, VU.d)(uU.props, "extendDomain") && (0, cU.y)(uU.props[WU]) && (0, cU.y)(uU.props[KU])) {
              var tU = uU.props[WU],
                aU = uU.props[KU];
              return [Math.min(UU[0], tU, aU), Math.max(UU[1], tU, aU)]
            }
            return UU
          }), oU)
        }
        return aU && aU.length && (oU = aU.reduce((function(UU, uU) {
          return (0, cU.y)(uU) ? [Math.min(UU[0], uU), Math.max(UU[1], uU)] : UU
        }), oU)), oU
      },
      zu = FU(7907),
      Ju = FU(7096),
      Su = FU(30),
      Zu = new(FU.n(Su)()),
      ju = "recharts.syncMouseEvents",
      Qu = FU(7101);

    function ru(UU) {
      return ru = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, ru(UU)
    }

    function Iu(UU, uU) {
      for (var FU = 0; FU < uU.length; FU++) {
        var tU = uU[FU];
        tU.enumerable = tU.enumerable || !1, tU.configurable = !0, "value" in tU && (tU.writable = !0), Object.defineProperty(UU, Bu(tU.key), tU)
      }
    }

    function ku(UU, uU, FU) {
      return (uU = Bu(uU)) in UU ? Object.defineProperty(UU, uU, {
        value: FU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[uU] = FU, UU
    }

    function Bu(UU) {
      var uU = function(UU, uU) {
        if ("object" != ru(UU) || !UU) return UU;
        var FU = UU[Symbol.toPrimitive];
        if (void 0 !== FU) {
          var tU = FU.call(UU, uU || "default");
          if ("object" != ru(tU)) return tU;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === uU ? String : Number)(UU)
      }(UU, "string");
      return "symbol" == ru(uU) ? uU : uU + ""
    }
    var Mu = function() {
      return UU = function UU() {
        ! function(UU, uU) {
          if (!(UU instanceof uU)) throw new TypeError("Cannot call a class as a function")
        }(this, UU), ku(this, "activeIndex", 0), ku(this, "coordinateList", []), ku(this, "layout", "horizontal")
      }, (uU = [{
        key: "setDetails",
        value: function(UU) {
          var uU, FU = UU.coordinateList,
            tU = void 0 === FU ? null : FU,
            aU = UU.container,
            gU = void 0 === aU ? null : aU,
            pU = UU.layout,
            nU = void 0 === pU ? null : pU,
            NU = UU.offset,
            dU = void 0 === NU ? null : NU,
            AU = UU.mouseHandlerCallback,
            oU = void 0 === AU ? null : AU;
          this.coordinateList = null !== (uU = null !== tU && void 0 !== tU ? tU : this.coordinateList) && void 0 !== uU ? uU : [], this.container = null !== gU && void 0 !== gU ? gU : this.container, this.layout = null !== nU && void 0 !== nU ? nU : this.layout, this.offset = null !== dU && void 0 !== dU ? dU : this.offset, this.mouseHandlerCallback = null !== oU && void 0 !== oU ? oU : this.mouseHandlerCallback, this.activeIndex = Math.min(Math.max(this.activeIndex, 0), this.coordinateList.length - 1)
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
          var UU, uU;
          if ("horizontal" === this.layout && 0 !== this.coordinateList.length) {
            var FU = this.container.getBoundingClientRect(),
              tU = FU.x,
              aU = FU.y,
              gU = FU.height,
              pU = this.coordinateList[this.activeIndex].coordinate,
              nU = (null === (UU = window) || void 0 === UU ? void 0 : UU.scrollX) || 0,
              NU = (null === (uU = window) || void 0 === uU ? void 0 : uU.scrollY) || 0,
              dU = tU + pU + nU,
              AU = aU + this.offset.top + gU / 2 + NU;
            this.mouseHandlerCallback({
              pageX: dU,
              pageY: AU
            })
          }
        }
      }]) && Iu(UU.prototype, uU), FU && Iu(UU, FU), Object.defineProperty(UU, "prototype", {
        writable: !1
      }), UU;
      var UU, uU, FU
    }();
    var Xu = FU(7961),
      Ru = FU(8032);

    function fu(UU) {
      return fu = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, fu(UU)
    }
    var lu = ["x", "y", "top", "left", "width", "height", "className"];

    function Ou() {
      return Ou = Object.assign ? Object.assign.bind() : function(UU) {
        for (var uU = 1; uU < arguments.length; uU++) {
          var FU = arguments[uU];
          for (var tU in FU) Object.prototype.hasOwnProperty.call(FU, tU) && (UU[tU] = FU[tU])
        }
        return UU
      }, Ou.apply(this, arguments)
    }

    function Tu(UU, uU) {
      var FU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var tU = Object.getOwnPropertySymbols(UU);
        uU && (tU = tU.filter((function(uU) {
          return Object.getOwnPropertyDescriptor(UU, uU).enumerable
        }))), FU.push.apply(FU, tU)
      }
      return FU
    }

    function Hu(UU, uU, FU) {
      return (uU = function(UU) {
        var uU = function(UU, uU) {
          if ("object" != fu(UU) || !UU) return UU;
          var FU = UU[Symbol.toPrimitive];
          if (void 0 !== FU) {
            var tU = FU.call(UU, uU || "default");
            if ("object" != fu(tU)) return tU;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === uU ? String : Number)(UU)
        }(UU, "string");
        return "symbol" == fu(uU) ? uU : uU + ""
      }(uU)) in UU ? Object.defineProperty(UU, uU, {
        value: FU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[uU] = FU, UU
    }

    function mu(UU, uU) {
      if (null == UU) return {};
      var FU, tU, aU = function(UU, uU) {
        if (null == UU) return {};
        var FU = {};
        for (var tU in UU)
          if (Object.prototype.hasOwnProperty.call(UU, tU)) {
            if (uU.indexOf(tU) >= 0) continue;
            FU[tU] = UU[tU]
          } return FU
      }(UU, uU);
      if (Object.getOwnPropertySymbols) {
        var gU = Object.getOwnPropertySymbols(UU);
        for (tU = 0; tU < gU.length; tU++) FU = gU[tU], uU.indexOf(FU) >= 0 || Object.prototype.propertyIsEnumerable.call(UU, FU) && (aU[FU] = UU[FU])
      }
      return aU
    }
    var wu = function(UU, uU, FU, tU, aU, gU) {
        return "M".concat(UU, ",").concat(aU, "v").concat(tU, "M").concat(gU, ",").concat(uU, "h").concat(FU)
      },
      Yu = function(UU) {
        var uU = UU.x,
          FU = void 0 === uU ? 0 : uU,
          aU = UU.y,
          gU = void 0 === aU ? 0 : aU,
          pU = UU.top,
          nU = void 0 === pU ? 0 : pU,
          NU = UU.left,
          dU = void 0 === NU ? 0 : NU,
          AU = UU.width,
          oU = void 0 === AU ? 0 : AU,
          WU = UU.height,
          KU = void 0 === WU ? 0 : WU,
          xU = UU.className,
          LU = function(UU) {
            for (var uU = 1; uU < arguments.length; uU++) {
              var FU = null != arguments[uU] ? arguments[uU] : {};
              uU % 2 ? Tu(Object(FU), !0).forEach((function(uU) {
                Hu(UU, uU, FU[uU])
              })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(FU)) : Tu(Object(FU)).forEach((function(uU) {
                Object.defineProperty(UU, uU, Object.getOwnPropertyDescriptor(FU, uU))
              }))
            }
            return UU
          }({
            x: FU,
            y: gU,
            top: nU,
            left: dU,
            width: oU,
            height: KU
          }, mu(UU, lu));
        return (0, cU.y)(FU) && (0, cU.y)(gU) && (0, cU.y)(oU) && (0, cU.y)(KU) && (0, cU.y)(nU) && (0, cU.y)(dU) ? tU.createElement("path", Ou({}, (0, PU.e)(LU, !0), {
          className: (0, eU.c)("recharts-cross", xU),
          d: wu(FU, gU, oU, KU, nU, dU)
        })) : null
      };

    function Vu(UU) {
      var uU = UU.cx,
        FU = UU.cy,
        tU = UU.radius,
        aU = UU.startAngle,
        gU = UU.endAngle;
      return {
        points: [(0, zu.i)(uU, FU, tU, aU), (0, zu.i)(uU, FU, tU, gU)],
        cx: uU,
        cy: FU,
        radius: tU,
        startAngle: aU,
        endAngle: gU
      }
    }
    var Du = FU(7991);

    function UF(UU, uU, FU) {
      var tU, aU, gU, pU;
      if ("horizontal" === UU) gU = tU = uU.x, aU = FU.top, pU = FU.top + FU.height;
      else if ("vertical" === UU) pU = aU = uU.y, tU = FU.left, gU = FU.left + FU.width;
      else if (null != uU.cx && null != uU.cy) {
        if ("centric" !== UU) return Vu(uU);
        var nU = uU.cx,
          NU = uU.cy,
          dU = uU.innerRadius,
          AU = uU.outerRadius,
          oU = uU.angle,
          WU = (0, zu.i)(nU, NU, dU, oU),
          KU = (0, zu.i)(nU, NU, AU, oU);
        tU = WU.x, aU = WU.y, gU = KU.x, pU = KU.y
      }
      return [{
        x: tU,
        y: aU
      }, {
        x: gU,
        y: pU
      }]
    }

    function uF(UU) {
      return uF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, uF(UU)
    }

    function FF(UU, uU) {
      var FU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var tU = Object.getOwnPropertySymbols(UU);
        uU && (tU = tU.filter((function(uU) {
          return Object.getOwnPropertyDescriptor(UU, uU).enumerable
        }))), FU.push.apply(FU, tU)
      }
      return FU
    }

    function tF(UU) {
      for (var uU = 1; uU < arguments.length; uU++) {
        var FU = null != arguments[uU] ? arguments[uU] : {};
        uU % 2 ? FF(Object(FU), !0).forEach((function(uU) {
          aF(UU, uU, FU[uU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(FU)) : FF(Object(FU)).forEach((function(uU) {
          Object.defineProperty(UU, uU, Object.getOwnPropertyDescriptor(FU, uU))
        }))
      }
      return UU
    }

    function aF(UU, uU, FU) {
      return (uU = function(UU) {
        var uU = function(UU, uU) {
          if ("object" != uF(UU) || !UU) return UU;
          var FU = UU[Symbol.toPrimitive];
          if (void 0 !== FU) {
            var tU = FU.call(UU, uU || "default");
            if ("object" != uF(tU)) return tU;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === uU ? String : Number)(UU)
        }(UU, "string");
        return "symbol" == uF(uU) ? uU : uU + ""
      }(uU)) in UU ? Object.defineProperty(UU, uU, {
        value: FU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[uU] = FU, UU
    }

    function gF(UU) {
      var uU, FU, aU, gU = UU.element,
        pU = UU.tooltipEventType,
        nU = UU.isActive,
        NU = UU.activeCoordinate,
        dU = UU.activePayload,
        AU = UU.offset,
        oU = UU.activeTooltipIndex,
        WU = UU.tooltipAxisBandSize,
        KU = UU.layout,
        xU = UU.chartName,
        LU = null !== (uU = gU.props.cursor) && void 0 !== uU ? uU : null === (FU = gU.type.defaultProps) || void 0 === FU ? void 0 : FU.cursor;
      if (!gU || !LU || !nU || !NU || "ScatterChart" !== xU && "axis" !== pU) return null;
      var bU = Ru.e;
      if ("ScatterChart" === xU) aU = NU, bU = Yu;
      else if ("BarChart" === xU) aU = function(UU, uU, FU, tU) {
        var aU = tU / 2;
        return {
          stroke: "none",
          fill: "#ccc",
          x: "horizontal" === UU ? uU.x - aU : FU.left + .5,
          y: "horizontal" === UU ? FU.top + .5 : uU.y - aU,
          width: "horizontal" === UU ? tU : FU.width - 1,
          height: "horizontal" === UU ? FU.height - 1 : tU
        }
      }(KU, NU, AU, WU), bU = GU.c;
      else if ("radial" === KU) {
        var qU = Vu(NU),
          CU = qU.cx,
          vU = qU.cy,
          iU = qU.radius;
        aU = {
          cx: CU,
          cy: vU,
          startAngle: qU.startAngle,
          endAngle: qU.endAngle,
          innerRadius: iU,
          outerRadius: iU
        }, bU = Du.e
      } else aU = {
        points: UF(KU, NU, AU)
      }, bU = Ru.e;
      var sU = tF(tF(tF(tF({
        stroke: "#ccc",
        pointerEvents: "none"
      }, AU), aU), (0, PU.e)(LU, !1)), {}, {
        payload: dU,
        payloadIndex: oU,
        className: (0, eU.c)("recharts-tooltip-cursor", LU.className)
      });
      return (0, tU.isValidElement)(LU) ? (0, tU.cloneElement)(LU, sU) : (0, tU.createElement)(bU, sU)
    }
    var pF = FU(8011),
      nF = ["item"],
      NF = ["children", "className", "width", "height", "style", "compact", "title", "desc"];

    function dF(UU) {
      return dF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, dF(UU)
    }

    function AF() {
      return AF = Object.assign ? Object.assign.bind() : function(UU) {
        for (var uU = 1; uU < arguments.length; uU++) {
          var FU = arguments[uU];
          for (var tU in FU) Object.prototype.hasOwnProperty.call(FU, tU) && (UU[tU] = FU[tU])
        }
        return UU
      }, AF.apply(this, arguments)
    }

    function oF(UU, uU) {
      return function(UU) {
        if (Array.isArray(UU)) return UU
      }(UU) || function(UU, uU) {
        var FU = null == UU ? null : "undefined" != typeof Symbol && UU[Symbol.iterator] || UU["@@iterator"];
        if (null != FU) {
          var tU, aU, gU, pU, nU = [],
            NU = !0,
            dU = !1;
          try {
            if (gU = (FU = FU.call(UU)).next, 0 === uU) {
              if (Object(FU) !== FU) return;
              NU = !1
            } else
              for (; !(NU = (tU = gU.call(FU)).done) && (nU.push(tU.value), nU.length !== uU); NU = !0);
          } catch (UU) {
            dU = !0, aU = UU
          } finally {
            try {
              if (!NU && null != FU.return && (pU = FU.return(), Object(pU) !== pU)) return
            } finally {
              if (dU) throw aU
            }
          }
          return nU
        }
      }(UU, uU) || CF(UU, uU) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function WF(UU, uU) {
      if (null == UU) return {};
      var FU, tU, aU = function(UU, uU) {
        if (null == UU) return {};
        var FU = {};
        for (var tU in UU)
          if (Object.prototype.hasOwnProperty.call(UU, tU)) {
            if (uU.indexOf(tU) >= 0) continue;
            FU[tU] = UU[tU]
          } return FU
      }(UU, uU);
      if (Object.getOwnPropertySymbols) {
        var gU = Object.getOwnPropertySymbols(UU);
        for (tU = 0; tU < gU.length; tU++) FU = gU[tU], uU.indexOf(FU) >= 0 || Object.prototype.propertyIsEnumerable.call(UU, FU) && (aU[FU] = UU[FU])
      }
      return aU
    }

    function KF(UU, uU) {
      for (var FU = 0; FU < uU.length; FU++) {
        var tU = uU[FU];
        tU.enumerable = tU.enumerable || !1, tU.configurable = !0, "value" in tU && (tU.writable = !0), Object.defineProperty(UU, PF(tU.key), tU)
      }
    }

    function xF(UU, uU, FU) {
      return uU = eF(uU),
        function(UU, uU) {
          if (uU && ("object" === dF(uU) || "function" === typeof uU)) return uU;
          if (void 0 !== uU) throw new TypeError("Derived constructors may only return object or undefined");
          return function(UU) {
            if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return UU
          }(UU)
        }(UU, LF() ? Reflect.construct(uU, FU || [], eF(UU).constructor) : uU.apply(UU, FU))
    }

    function LF() {
      try {
        var UU = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (UU) {}
      return (LF = function() {
        return !!UU
      })()
    }

    function eF(UU) {
      return eF = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(UU) {
        return UU.__proto__ || Object.getPrototypeOf(UU)
      }, eF(UU)
    }

    function bF(UU, uU) {
      return bF = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(UU, uU) {
        return UU.__proto__ = uU, UU
      }, bF(UU, uU)
    }

    function qF(UU) {
      return function(UU) {
        if (Array.isArray(UU)) return vF(UU)
      }(UU) || function(UU) {
        if ("undefined" !== typeof Symbol && null != UU[Symbol.iterator] || null != UU["@@iterator"]) return Array.from(UU)
      }(UU) || CF(UU) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function CF(UU, uU) {
      if (UU) {
        if ("string" === typeof UU) return vF(UU, uU);
        var FU = Object.prototype.toString.call(UU).slice(8, -1);
        return "Object" === FU && UU.constructor && (FU = UU.constructor.name), "Map" === FU || "Set" === FU ? Array.from(UU) : "Arguments" === FU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FU) ? vF(UU, uU) : void 0
      }
    }

    function vF(UU, uU) {
      (null == uU || uU > UU.length) && (uU = UU.length);
      for (var FU = 0, tU = new Array(uU); FU < uU; FU++) tU[FU] = UU[FU];
      return tU
    }

    function iF(UU, uU) {
      var FU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var tU = Object.getOwnPropertySymbols(UU);
        uU && (tU = tU.filter((function(uU) {
          return Object.getOwnPropertyDescriptor(UU, uU).enumerable
        }))), FU.push.apply(FU, tU)
      }
      return FU
    }

    function sF(UU) {
      for (var uU = 1; uU < arguments.length; uU++) {
        var FU = null != arguments[uU] ? arguments[uU] : {};
        uU % 2 ? iF(Object(FU), !0).forEach((function(uU) {
          GF(UU, uU, FU[uU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(FU)) : iF(Object(FU)).forEach((function(uU) {
          Object.defineProperty(UU, uU, Object.getOwnPropertyDescriptor(FU, uU))
        }))
      }
      return UU
    }

    function GF(UU, uU, FU) {
      return (uU = PF(uU)) in UU ? Object.defineProperty(UU, uU, {
        value: FU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[uU] = FU, UU
    }

    function PF(UU) {
      var uU = function(UU, uU) {
        if ("object" != dF(UU) || !UU) return UU;
        var FU = UU[Symbol.toPrimitive];
        if (void 0 !== FU) {
          var tU = FU.call(UU, uU || "default");
          if ("object" != dF(tU)) return tU;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === uU ? String : Number)(UU)
      }(UU, "string");
      return "symbol" == dF(uU) ? uU : uU + ""
    }
    var hF = {
        xAxis: ["bottom", "top"],
        yAxis: ["left", "right"]
      },
      EF = {
        width: "100%",
        height: "100%"
      },
      yF = {
        x: 0,
        y: 0
      };

    function cF(UU) {
      return UU
    }
    var zF = function(UU, uU) {
      var FU = uU.graphicalItems,
        tU = uU.dataStartIndex,
        aU = uU.dataEndIndex,
        gU = (null !== FU && void 0 !== FU ? FU : []).reduce((function(UU, uU) {
          var FU = uU.props.data;
          return FU && FU.length ? [].concat(qF(UU), qF(FU)) : UU
        }), []);
      return gU.length > 0 ? gU : UU && UU.length && (0, cU.y)(tU) && (0, cU.y)(aU) ? UU.slice(tU, aU + 1) : []
    };

    function JF(UU) {
      return "number" === UU ? [0, "auto"] : void 0
    }
    var SF = function(UU, uU, FU, tU) {
        var aU = UU.graphicalItems,
          gU = UU.tooltipAxis,
          pU = zF(uU, UU);
        return FU < 0 || !aU || !aU.length || FU >= pU.length ? null : aU.reduce((function(aU, nU) {
          var NU, dU, AU = null !== (NU = nU.props.data) && void 0 !== NU ? NU : uU;
          if (AU && UU.dataStartIndex + UU.dataEndIndex !== 0 && UU.dataEndIndex - UU.dataStartIndex >= FU && (AU = AU.slice(UU.dataStartIndex, UU.dataEndIndex + 1)), gU.dataKey && !gU.allowDuplicatedCategory) {
            var oU = void 0 === AU ? pU : AU;
            dU = (0, cU.i)(oU, gU.dataKey, tU)
          } else dU = AU && AU[FU] || pU[FU];
          return dU ? [].concat(qF(aU), [(0, yU.Y)(nU, dU)]) : aU
        }), [])
      },
      ZF = function(UU, uU, FU, tU) {
        var aU = tU || {
            x: UU.chartX,
            y: UU.chartY
          },
          gU = function(UU, uU) {
            return "horizontal" === uU ? UU.x : "vertical" === uU ? UU.y : "centric" === uU ? UU.angle : UU.radius
          }(aU, FU),
          pU = UU.orderedTooltipTicks,
          nU = UU.tooltipAxis,
          NU = UU.tooltipTicks,
          dU = (0, yU.h)(gU, pU, NU, nU);
        if (dU >= 0 && NU) {
          var AU = NU[dU] && NU[dU].value,
            oU = SF(UU, uU, dU, AU),
            WU = function(UU, uU, FU, tU) {
              var aU = uU.find((function(UU) {
                return UU && UU.index === FU
              }));
              if (aU) {
                if ("horizontal" === UU) return {
                  x: aU.coordinate,
                  y: tU.y
                };
                if ("vertical" === UU) return {
                  x: tU.x,
                  y: aU.coordinate
                };
                if ("centric" === UU) {
                  var gU = aU.coordinate,
                    pU = tU.radius;
                  return sF(sF(sF({}, tU), (0, zu.i)(tU.cx, tU.cy, pU, gU)), {}, {
                    angle: gU,
                    radius: pU
                  })
                }
                var nU = aU.coordinate,
                  NU = tU.angle;
                return sF(sF(sF({}, tU), (0, zu.i)(tU.cx, tU.cy, nU, NU)), {}, {
                  angle: NU,
                  radius: nU
                })
              }
              return yF
            }(FU, pU, dU, aU);
          return {
            activeTooltipIndex: dU,
            activeLabel: AU,
            activePayload: oU,
            activeCoordinate: WU
          }
        }
        return null
      },
      jF = function(UU, uU) {
        var FU = uU.axes,
          tU = uU.graphicalItems,
          aU = uU.axisType,
          pU = uU.axisIdKey,
          nU = uU.stackGroups,
          NU = uU.dataStartIndex,
          AU = uU.dataEndIndex,
          oU = UU.layout,
          WU = UU.children,
          KU = UU.stackOffset,
          xU = (0, yU.cb)(oU, aU);
        return FU.reduce((function(uU, FU) {
          var LU, eU = void 0 !== FU.type.defaultProps ? sF(sF({}, FU.type.defaultProps), FU.props) : FU.props,
            bU = eU.type,
            qU = eU.dataKey,
            CU = eU.allowDataOverflow,
            vU = eU.allowDuplicatedCategory,
            iU = eU.scale,
            sU = eU.ticks,
            GU = eU.includeHidden,
            PU = eU[pU];
          if (uU[PU]) return uU;
          var hU, EU, zU, JU = zF(UU.data, {
              graphicalItems: tU.filter((function(UU) {
                var uU;
                return (pU in UU.props ? UU.props[pU] : null === (uU = UU.type.defaultProps) || void 0 === uU ? void 0 : uU[pU]) === PU
              })),
              dataStartIndex: NU,
              dataEndIndex: AU
            }),
            SU = JU.length;
          (function(UU, uU, FU) {
            if ("number" === FU && !0 === uU && Array.isArray(UU)) {
              var tU = null === UU || void 0 === UU ? void 0 : UU[0],
                aU = null === UU || void 0 === UU ? void 0 : UU[1];
              if (tU && aU && (0, cU.y)(tU) && (0, cU.y)(aU)) return !0
            }
            return !1
          })(eU.domain, CU, bU) && (hU = (0, yU.ob)(eU.domain, null, CU), !xU || "number" !== bU && "auto" === iU || (zU = (0, yU.I)(JU, qU, "category")));
          var ZU = JF(bU);
          if (!hU || 0 === hU.length) {
            var jU, QU = null !== (jU = eU.domain) && void 0 !== jU ? jU : ZU;
            if (qU) {
              if (hU = (0, yU.I)(JU, qU, bU), "category" === bU && xU) {
                var rU = (0, cU.n)(hU);
                vU && rU ? (EU = hU, hU = dU()(0, SU)) : vU || (hU = (0, yU.gb)(QU, hU, FU).reduce((function(UU, uU) {
                  return UU.indexOf(uU) >= 0 ? UU : [].concat(qF(UU), [uU])
                }), []))
              } else if ("category" === bU) hU = vU ? hU.filter((function(UU) {
                return "" !== UU && !gU()(UU)
              })) : (0, yU.gb)(QU, hU, FU).reduce((function(UU, uU) {
                return UU.indexOf(uU) >= 0 || "" === uU || gU()(uU) ? UU : [].concat(qF(UU), [uU])
              }), []);
              else if ("number" === bU) {
                var IU = (0, yU.ib)(JU, tU.filter((function(UU) {
                  var uU, FU, tU = pU in UU.props ? UU.props[pU] : null === (uU = UU.type.defaultProps) || void 0 === uU ? void 0 : uU[pU],
                    aU = "hide" in UU.props ? UU.props.hide : null === (FU = UU.type.defaultProps) || void 0 === FU ? void 0 : FU.hide;
                  return tU === PU && (GU || !aU)
                })), qU, aU, oU);
                IU && (hU = IU)
              }!xU || "number" !== bU && "auto" === iU || (zU = (0, yU.I)(JU, qU, "category"))
            } else hU = xU ? dU()(0, SU) : nU && nU[PU] && nU[PU].hasStack && "number" === bU ? "expand" === KU ? [0, 1] : (0, yU.M)(nU[PU].stackGroups, NU, AU) : (0, yU.J)(JU, tU.filter((function(UU) {
              var uU = pU in UU.props ? UU.props[pU] : UU.type.defaultProps[pU],
                FU = "hide" in UU.props ? UU.props.hide : UU.type.defaultProps.hide;
              return uU === PU && (GU || !FU)
            })), bU, oU, !0);
            if ("number" === bU) hU = cu(WU, hU, PU, aU, sU), QU && (hU = (0, yU.ob)(QU, hU, CU));
            else if ("category" === bU && QU) {
              var kU = QU;
              hU.every((function(UU) {
                return kU.indexOf(UU) >= 0
              })) && (hU = kU)
            }
          }
          return sF(sF({}, uU), {}, GF({}, PU, sF(sF({}, eU), {}, {
            axisType: aU,
            domain: hU,
            categoricalDomain: zU,
            duplicateDomain: EU,
            originalDomain: null !== (LU = eU.domain) && void 0 !== LU ? LU : ZU,
            isCategorical: xU,
            layout: oU
          })))
        }), {})
      },
      QF = function(UU, uU) {
        var FU = uU.axisType,
          tU = void 0 === FU ? "xAxis" : FU,
          aU = uU.AxisComp,
          gU = uU.graphicalItems,
          pU = uU.stackGroups,
          nU = uU.dataStartIndex,
          NU = uU.dataEndIndex,
          AU = UU.children,
          WU = "".concat(tU, "Id"),
          KU = (0, PU.f)(AU, aU),
          xU = {};
        return KU && KU.length ? xU = jF(UU, {
          axes: KU,
          graphicalItems: gU,
          axisType: tU,
          axisIdKey: WU,
          stackGroups: pU,
          dataStartIndex: nU,
          dataEndIndex: NU
        }) : gU && gU.length && (xU = function(UU, uU) {
          var FU = uU.graphicalItems,
            tU = uU.Axis,
            aU = uU.axisType,
            gU = uU.axisIdKey,
            pU = uU.stackGroups,
            nU = uU.dataStartIndex,
            NU = uU.dataEndIndex,
            AU = UU.layout,
            WU = UU.children,
            KU = zF(UU.data, {
              graphicalItems: FU,
              dataStartIndex: nU,
              dataEndIndex: NU
            }),
            xU = KU.length,
            LU = (0, yU.cb)(AU, aU),
            eU = -1;
          return FU.reduce((function(UU, uU) {
            var bU, qU = (void 0 !== uU.type.defaultProps ? sF(sF({}, uU.type.defaultProps), uU.props) : uU.props)[gU],
              CU = JF("number");
            return UU[qU] ? UU : (eU++, LU ? bU = dU()(0, xU) : pU && pU[qU] && pU[qU].hasStack ? (bU = (0, yU.M)(pU[qU].stackGroups, nU, NU), bU = cu(WU, bU, qU, aU)) : (bU = (0, yU.ob)(CU, (0, yU.J)(KU, FU.filter((function(UU) {
              var uU, FU, tU = gU in UU.props ? UU.props[gU] : null === (uU = UU.type.defaultProps) || void 0 === uU ? void 0 : uU[gU],
                aU = "hide" in UU.props ? UU.props.hide : null === (FU = UU.type.defaultProps) || void 0 === FU ? void 0 : FU.hide;
              return tU === qU && !aU
            })), "number", AU), tU.defaultProps.allowDataOverflow), bU = cu(WU, bU, qU, aU)), sF(sF({}, UU), {}, GF({}, qU, sF(sF({
              axisType: aU
            }, tU.defaultProps), {}, {
              hide: !0,
              orientation: oU()(hF, "".concat(aU, ".").concat(eU % 2), null),
              domain: bU,
              originalDomain: CU,
              isCategorical: LU,
              layout: AU
            }))))
          }), {})
        }(UU, {
          Axis: aU,
          graphicalItems: gU,
          axisType: tU,
          axisIdKey: WU,
          stackGroups: pU,
          dataStartIndex: nU,
          dataEndIndex: NU
        })), xU
      },
      rF = function(UU) {
        var uU = UU.children,
          FU = UU.defaultShowTooltip,
          tU = (0, PU.g)(uU, HU),
          aU = 0,
          gU = 0;
        return UU.data && 0 !== UU.data.length && (gU = UU.data.length - 1), tU && tU.props && (tU.props.startIndex >= 0 && (aU = tU.props.startIndex), tU.props.endIndex >= 0 && (gU = tU.props.endIndex)), {
          chartX: 0,
          chartY: 0,
          dataStartIndex: aU,
          dataEndIndex: gU,
          activeTooltipIndex: -1,
          isTooltipActive: Boolean(FU)
        }
      },
      IF = function(UU) {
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
      kF = function(UU, uU) {
        return "xAxis" === uU ? UU[uU].width : "yAxis" === uU ? UU[uU].height : void 0
      },
      BF = function(UU) {
        var uU = UU.chartName,
          FU = UU.GraphicalChild,
          aU = UU.defaultTooltipEventType,
          pU = void 0 === aU ? "axis" : aU,
          NU = UU.validateTooltipEventTypes,
          dU = void 0 === NU ? ["axis"] : NU,
          AU = UU.axisComponents,
          WU = UU.legendContent,
          xU = UU.formatAxisMap,
          hU = UU.defaultProps,
          EU = function(UU, uU) {
            var FU = uU.graphicalItems,
              tU = uU.stackGroups,
              aU = uU.offset,
              pU = uU.updateId,
              nU = uU.dataStartIndex,
              NU = uU.dataEndIndex,
              dU = UU.barSize,
              oU = UU.layout,
              WU = UU.barGap,
              KU = UU.barCategoryGap,
              xU = UU.maxBarSize,
              LU = IF(oU),
              eU = LU.numericAxisName,
              qU = LU.cateAxisName,
              CU = function(UU) {
                return !(!UU || !UU.length) && UU.some((function(UU) {
                  var uU = (0, PU.j)(UU && UU.type);
                  return uU && uU.indexOf("Bar") >= 0
                }))
              }(FU),
              vU = [];
            return FU.forEach((function(FU, LU) {
              var iU = zF(UU.data, {
                  graphicalItems: [FU],
                  dataStartIndex: nU,
                  dataEndIndex: NU
                }),
                sU = void 0 !== FU.type.defaultProps ? sF(sF({}, FU.type.defaultProps), FU.props) : FU.props,
                GU = sU.dataKey,
                hU = sU.maxBarSize,
                EU = sU["".concat(eU, "Id")],
                cU = sU["".concat(qU, "Id")],
                zU = AU.reduce((function(UU, FU) {
                  var tU = uU["".concat(FU.axisType, "Map")],
                    aU = sU["".concat(FU.axisType, "Id")];
                  tU && tU[aU] || "zAxis" === FU.axisType || (0, bU.b)(!1);
                  var gU = tU[aU];
                  return sF(sF({}, UU), {}, GF(GF({}, FU.axisType, gU), "".concat(FU.axisType, "Ticks"), (0, yU.U)(gU)))
                }), {}),
                JU = zU[qU],
                SU = zU["".concat(qU, "Ticks")],
                ZU = tU && tU[EU] && tU[EU].hasStack && (0, yU.T)(FU, tU[EU].stackGroups),
                jU = (0, PU.j)(FU.type).indexOf("Bar") >= 0,
                QU = (0, yU.r)(JU, SU),
                rU = [],
                IU = CU && (0, yU.x)({
                  barSize: dU,
                  stackGroups: tU,
                  totalSize: kF(zU, qU)
                });
              if (jU) {
                var kU, BU, MU = gU()(hU) ? xU : hU,
                  XU = null !== (kU = null !== (BU = (0, yU.r)(JU, SU, !0)) && void 0 !== BU ? BU : MU) && void 0 !== kU ? kU : 0;
                rU = (0, yU.t)({
                  barGap: WU,
                  barCategoryGap: KU,
                  bandSize: XU !== QU ? XU : QU,
                  sizeList: IU[cU],
                  maxBarSize: MU
                }), XU !== QU && (rU = rU.map((function(UU) {
                  return sF(sF({}, UU), {}, {
                    position: sF(sF({}, UU.position), {}, {
                      offset: UU.position.offset - XU / 2
                    })
                  })
                })))
              }
              var RU = FU && FU.type && FU.type.getComposedData;
              RU && vU.push({
                props: sF(sF({}, RU(sF(sF({}, zU), {}, {
                  displayedData: iU,
                  props: UU,
                  dataKey: GU,
                  item: FU,
                  bandSize: QU,
                  barPosition: rU,
                  offset: aU,
                  stackedData: ZU,
                  layout: oU,
                  dataStartIndex: nU,
                  dataEndIndex: NU
                }))), {}, GF(GF(GF({
                  key: FU.key || "item-".concat(LU)
                }, eU, zU[eU]), qU, zU[qU]), "animationId", pU)),
                childIndex: (0, PU.t)(FU, UU.children),
                item: FU
              })
            })), vU
          },
          zU = function(UU, tU) {
            var aU = UU.props,
              gU = UU.dataStartIndex,
              pU = UU.dataEndIndex,
              nU = UU.updateId;
            if (!(0, PU.x)({
                props: aU
              })) return null;
            var NU = aU.children,
              dU = aU.layout,
              WU = aU.stackOffset,
              LU = aU.data,
              eU = aU.reverseStackOrder,
              bU = IF(dU),
              qU = bU.numericAxisName,
              CU = bU.cateAxisName,
              vU = (0, PU.f)(NU, FU),
              sU = (0, yU.R)(LU, vU, "".concat(qU, "Id"), "".concat(CU, "Id"), WU, eU),
              GU = AU.reduce((function(UU, uU) {
                var FU = "".concat(uU.axisType, "Map");
                return sF(sF({}, UU), {}, GF({}, FU, QF(aU, sF(sF({}, uU), {}, {
                  graphicalItems: vU,
                  stackGroups: uU.axisType === qU && sU,
                  dataStartIndex: gU,
                  dataEndIndex: pU
                }))))
              }), {}),
              hU = function(UU, uU) {
                var FU = UU.props,
                  tU = UU.graphicalItems,
                  aU = UU.xAxisMap,
                  gU = void 0 === aU ? {} : aU,
                  pU = UU.yAxisMap,
                  nU = void 0 === pU ? {} : pU,
                  NU = FU.width,
                  dU = FU.height,
                  AU = FU.children,
                  WU = FU.margin || {},
                  KU = (0, PU.g)(AU, HU),
                  xU = (0, PU.g)(AU, iU.d),
                  LU = Object.keys(nU).reduce((function(UU, uU) {
                    var FU = nU[uU],
                      tU = FU.orientation;
                    return FU.mirror || FU.hide ? UU : sF(sF({}, UU), {}, GF({}, tU, UU[tU] + FU.width))
                  }), {
                    left: WU.left || 0,
                    right: WU.right || 0
                  }),
                  eU = Object.keys(gU).reduce((function(UU, uU) {
                    var FU = gU[uU],
                      tU = FU.orientation;
                    return FU.mirror || FU.hide ? UU : sF(sF({}, UU), {}, GF({}, tU, oU()(UU, "".concat(tU)) + FU.height))
                  }), {
                    top: WU.top || 0,
                    bottom: WU.bottom || 0
                  }),
                  bU = sF(sF({}, eU), LU),
                  qU = bU.bottom;
                KU && (bU.bottom += KU.props.height || HU.defaultProps.height), xU && uU && (bU = (0, yU.e)(bU, tU, FU, uU));
                var CU = NU - bU.left - bU.right,
                  vU = dU - bU.top - bU.bottom;
                return sF(sF({
                  brushBottom: qU
                }, bU), {}, {
                  width: Math.max(CU, 0),
                  height: Math.max(vU, 0)
                })
              }(sF(sF({}, GU), {}, {
                props: aU,
                graphicalItems: vU
              }), null === tU || void 0 === tU ? void 0 : tU.legendBBox);
            Object.keys(GU).forEach((function(UU) {
              GU[UU] = xU(aU, GU[UU], hU, UU.replace("Map", ""), uU)
            }));
            var zU = function(UU) {
                var uU = (0, cU.k)(UU),
                  FU = (0, yU.U)(uU, !1, !0);
                return {
                  tooltipTicks: FU,
                  orderedTooltipTicks: KU()(FU, (function(UU) {
                    return UU.coordinate
                  })),
                  tooltipAxis: uU,
                  tooltipAxisBandSize: (0, yU.r)(uU, FU)
                }
              }(GU["".concat(CU, "Map")]),
              JU = EU(aU, sF(sF({}, GU), {}, {
                dataStartIndex: gU,
                dataEndIndex: pU,
                updateId: nU,
                graphicalItems: vU,
                stackGroups: sU,
                offset: hU
              }));
            return sF(sF({
              formattedGraphicalItems: JU,
              graphicalItems: vU,
              offset: hU,
              stackGroups: sU
            }, zU), GU)
          },
          JU = function(UU) {
            function FU(UU) {
              var aU, pU, NU;
              return function(UU, uU) {
                if (!(UU instanceof uU)) throw new TypeError("Cannot call a class as a function")
              }(this, FU), GF(NU = xF(this, FU, [UU]), "eventEmitterSymbol", Symbol("rechartsEventEmitter")), GF(NU, "accessibilityManager", new Mu), GF(NU, "handleLegendBBoxUpdate", (function(UU) {
                if (UU) {
                  var uU = NU.state,
                    FU = uU.dataStartIndex,
                    tU = uU.dataEndIndex,
                    aU = uU.updateId;
                  NU.setState(sF({
                    legendBBox: UU
                  }, zU({
                    props: NU.props,
                    dataStartIndex: FU,
                    dataEndIndex: tU,
                    updateId: aU
                  }, sF(sF({}, NU.state), {}, {
                    legendBBox: UU
                  }))))
                }
              })), GF(NU, "handleReceiveSyncEvent", (function(UU, uU, FU) {
                if (NU.props.syncId === UU) {
                  if (FU === NU.eventEmitterSymbol && "function" !== typeof NU.props.syncMethod) return;
                  NU.applySyncEvent(uU)
                }
              })), GF(NU, "handleBrushChange", (function(UU) {
                var uU = UU.startIndex,
                  FU = UU.endIndex;
                if (uU !== NU.state.dataStartIndex || FU !== NU.state.dataEndIndex) {
                  var tU = NU.state.updateId;
                  NU.setState((function() {
                    return sF({
                      dataStartIndex: uU,
                      dataEndIndex: FU
                    }, zU({
                      props: NU.props,
                      dataStartIndex: uU,
                      dataEndIndex: FU,
                      updateId: tU
                    }, NU.state))
                  })), NU.triggerSyncEvent({
                    dataStartIndex: uU,
                    dataEndIndex: FU
                  })
                }
              })), GF(NU, "handleMouseEnter", (function(UU) {
                var uU = NU.getMouseInfo(UU);
                if (uU) {
                  var FU = sF(sF({}, uU), {}, {
                    isTooltipActive: !0
                  });
                  NU.setState(FU), NU.triggerSyncEvent(FU);
                  var tU = NU.props.onMouseEnter;
                  nU()(tU) && tU(FU, UU)
                }
              })), GF(NU, "triggeredAfterMouseMove", (function(UU) {
                var uU = NU.getMouseInfo(UU),
                  FU = uU ? sF(sF({}, uU), {}, {
                    isTooltipActive: !0
                  }) : {
                    isTooltipActive: !1
                  };
                NU.setState(FU), NU.triggerSyncEvent(FU);
                var tU = NU.props.onMouseMove;
                nU()(tU) && tU(FU, UU)
              })), GF(NU, "handleItemMouseEnter", (function(UU) {
                NU.setState((function() {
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
              })), GF(NU, "handleItemMouseLeave", (function() {
                NU.setState((function() {
                  return {
                    isTooltipActive: !1
                  }
                }))
              })), GF(NU, "handleMouseMove", (function(UU) {
                UU.persist(), NU.throttleTriggeredAfterMouseMove(UU)
              })), GF(NU, "handleMouseLeave", (function(UU) {
                NU.throttleTriggeredAfterMouseMove.cancel();
                var uU = {
                  isTooltipActive: !1
                };
                NU.setState(uU), NU.triggerSyncEvent(uU);
                var FU = NU.props.onMouseLeave;
                nU()(FU) && FU(uU, UU)
              })), GF(NU, "handleOuterEvent", (function(UU) {
                var uU, FU = (0, PU.m)(UU),
                  tU = oU()(NU.props, "".concat(FU));
                FU && nU()(tU) && tU(null !== (uU = /.*touch.*/i.test(FU) ? NU.getMouseInfo(UU.changedTouches[0]) : NU.getMouseInfo(UU)) && void 0 !== uU ? uU : {}, UU)
              })), GF(NU, "handleClick", (function(UU) {
                var uU = NU.getMouseInfo(UU);
                if (uU) {
                  var FU = sF(sF({}, uU), {}, {
                    isTooltipActive: !0
                  });
                  NU.setState(FU), NU.triggerSyncEvent(FU);
                  var tU = NU.props.onClick;
                  nU()(tU) && tU(FU, UU)
                }
              })), GF(NU, "handleMouseDown", (function(UU) {
                var uU = NU.props.onMouseDown;
                nU()(uU) && uU(NU.getMouseInfo(UU), UU)
              })), GF(NU, "handleMouseUp", (function(UU) {
                var uU = NU.props.onMouseUp;
                nU()(uU) && uU(NU.getMouseInfo(UU), UU)
              })), GF(NU, "handleTouchMove", (function(UU) {
                null != UU.changedTouches && UU.changedTouches.length > 0 && NU.throttleTriggeredAfterMouseMove(UU.changedTouches[0])
              })), GF(NU, "handleTouchStart", (function(UU) {
                null != UU.changedTouches && UU.changedTouches.length > 0 && NU.handleMouseDown(UU.changedTouches[0])
              })), GF(NU, "handleTouchEnd", (function(UU) {
                null != UU.changedTouches && UU.changedTouches.length > 0 && NU.handleMouseUp(UU.changedTouches[0])
              })), GF(NU, "handleDoubleClick", (function(UU) {
                var uU = NU.props.onDoubleClick;
                nU()(uU) && uU(NU.getMouseInfo(UU), UU)
              })), GF(NU, "handleContextMenu", (function(UU) {
                var uU = NU.props.onContextMenu;
                nU()(uU) && uU(NU.getMouseInfo(UU), UU)
              })), GF(NU, "triggerSyncEvent", (function(UU) {
                void 0 !== NU.props.syncId && Zu.emit(ju, NU.props.syncId, UU, NU.eventEmitterSymbol)
              })), GF(NU, "applySyncEvent", (function(UU) {
                var uU = NU.props,
                  FU = uU.layout,
                  tU = uU.syncMethod,
                  aU = NU.state.updateId,
                  gU = UU.dataStartIndex,
                  pU = UU.dataEndIndex;
                if (void 0 !== UU.dataStartIndex || void 0 !== UU.dataEndIndex) NU.setState(sF({
                  dataStartIndex: gU,
                  dataEndIndex: pU
                }, zU({
                  props: NU.props,
                  dataStartIndex: gU,
                  dataEndIndex: pU,
                  updateId: aU
                }, NU.state)));
                else if (void 0 !== UU.activeTooltipIndex) {
                  var nU = UU.chartX,
                    dU = UU.chartY,
                    AU = UU.activeTooltipIndex,
                    oU = NU.state,
                    WU = oU.offset,
                    KU = oU.tooltipTicks;
                  if (!WU) return;
                  if ("function" === typeof tU) AU = tU(KU, UU);
                  else if ("value" === tU) {
                    AU = -1;
                    for (var xU = 0; xU < KU.length; xU++)
                      if (KU[xU].value === UU.activeLabel) {
                        AU = xU;
                        break
                      }
                  }
                  var LU = sF(sF({}, WU), {}, {
                      x: WU.left,
                      y: WU.top
                    }),
                    eU = Math.min(nU, LU.x + LU.width),
                    bU = Math.min(dU, LU.y + LU.height),
                    qU = KU[AU] && KU[AU].value,
                    CU = SF(NU.state, NU.props.data, AU),
                    vU = KU[AU] ? {
                      x: "horizontal" === FU ? KU[AU].coordinate : eU,
                      y: "horizontal" === FU ? bU : KU[AU].coordinate
                    } : yF;
                  NU.setState(sF(sF({}, UU), {}, {
                    activeLabel: qU,
                    activeCoordinate: vU,
                    activePayload: CU,
                    activeTooltipIndex: AU
                  }))
                } else NU.setState(UU)
              })), GF(NU, "renderCursor", (function(UU) {
                var FU, aU = NU.state,
                  gU = aU.isTooltipActive,
                  pU = aU.activeCoordinate,
                  nU = aU.activePayload,
                  dU = aU.offset,
                  AU = aU.activeTooltipIndex,
                  oU = aU.tooltipAxisBandSize,
                  WU = NU.getTooltipEventType(),
                  KU = null !== (FU = UU.props.active) && void 0 !== FU ? FU : gU,
                  xU = NU.props.layout,
                  LU = UU.key || "_recharts-cursor";
                return tU.createElement(gF, {
                  key: LU,
                  activeCoordinate: pU,
                  activePayload: nU,
                  activeTooltipIndex: AU,
                  chartName: uU,
                  element: UU,
                  isActive: KU,
                  layout: xU,
                  offset: dU,
                  tooltipAxisBandSize: oU,
                  tooltipEventType: WU
                })
              })), GF(NU, "renderPolarAxis", (function(UU, uU, FU) {
                var aU = oU()(UU, "type.axisType"),
                  gU = oU()(NU.state, "".concat(aU, "Map")),
                  pU = UU.type.defaultProps,
                  nU = void 0 !== pU ? sF(sF({}, pU), UU.props) : UU.props,
                  dU = gU && gU[nU["".concat(aU, "Id")]];
                return (0, tU.cloneElement)(UU, sF(sF({}, dU), {}, {
                  className: (0, eU.c)(aU, dU.className),
                  key: UU.key || "".concat(uU, "-").concat(FU),
                  ticks: (0, yU.U)(dU, !0)
                }))
              })), GF(NU, "renderPolarGrid", (function(UU) {
                var uU = UU.props,
                  FU = uU.radialLines,
                  aU = uU.polarAngles,
                  gU = uU.polarRadius,
                  pU = NU.state,
                  nU = pU.radiusAxisMap,
                  dU = pU.angleAxisMap,
                  AU = (0, cU.k)(nU),
                  oU = (0, cU.k)(dU),
                  WU = oU.cx,
                  KU = oU.cy,
                  xU = oU.innerRadius,
                  LU = oU.outerRadius;
                return (0, tU.cloneElement)(UU, {
                  polarAngles: Array.isArray(aU) ? aU : (0, yU.U)(oU, !0).map((function(UU) {
                    return UU.coordinate
                  })),
                  polarRadius: Array.isArray(gU) ? gU : (0, yU.U)(AU, !0).map((function(UU) {
                    return UU.coordinate
                  })),
                  cx: WU,
                  cy: KU,
                  innerRadius: xU,
                  outerRadius: LU,
                  key: UU.key || "polar-grid",
                  radialLines: FU
                })
              })), GF(NU, "renderLegend", (function() {
                var UU = NU.state.formattedGraphicalItems,
                  uU = NU.props,
                  FU = uU.children,
                  aU = uU.width,
                  gU = uU.height,
                  pU = NU.props.margin || {},
                  nU = aU - (pU.left || 0) - (pU.right || 0),
                  dU = (0, wU.e)({
                    children: FU,
                    formattedGraphicalItems: UU,
                    legendWidth: nU,
                    legendContent: WU
                  });
                if (!dU) return null;
                var AU = dU.item,
                  oU = WF(dU, nF);
                return (0, tU.cloneElement)(AU, sF(sF({}, oU), {}, {
                  chartWidth: aU,
                  chartHeight: gU,
                  margin: pU,
                  onBBoxUpdate: NU.handleLegendBBoxUpdate
                }))
              })), GF(NU, "renderTooltip", (function() {
                var UU, uU = NU.props,
                  FU = uU.children,
                  aU = uU.accessibilityLayer,
                  gU = (0, PU.g)(FU, vU.c);
                if (!gU) return null;
                var pU = NU.state,
                  nU = pU.isTooltipActive,
                  dU = pU.activeCoordinate,
                  AU = pU.activePayload,
                  oU = pU.activeLabel,
                  WU = pU.offset,
                  KU = null !== (UU = gU.props.active) && void 0 !== UU ? UU : nU;
                return (0, tU.cloneElement)(gU, {
                  viewBox: sF(sF({}, WU), {}, {
                    x: WU.left,
                    y: WU.top
                  }),
                  active: KU,
                  label: oU,
                  payload: KU ? AU : [],
                  coordinate: dU,
                  accessibilityLayer: aU
                })
              })), GF(NU, "renderBrush", (function(UU) {
                var uU = NU.props,
                  FU = uU.margin,
                  aU = uU.data,
                  gU = NU.state,
                  pU = gU.offset,
                  nU = gU.dataStartIndex,
                  dU = gU.dataEndIndex,
                  AU = gU.updateId;
                return (0, tU.cloneElement)(UU, {
                  key: UU.key || "_recharts-brush",
                  onChange: (0, yU.o)(NU.handleBrushChange, UU.props.onChange),
                  data: aU,
                  x: (0, cU.y)(UU.props.x) ? UU.props.x : pU.left,
                  y: (0, cU.y)(UU.props.y) ? UU.props.y : pU.top + pU.height + pU.brushBottom - (FU.bottom || 0),
                  width: (0, cU.y)(UU.props.width) ? UU.props.width : pU.width,
                  startIndex: nU,
                  endIndex: dU,
                  updateId: "brush-".concat(AU)
                })
              })), GF(NU, "renderReferenceElement", (function(UU, uU, FU) {
                if (!UU) return null;
                var aU = NU.clipPathId,
                  gU = NU.state,
                  pU = gU.xAxisMap,
                  nU = gU.yAxisMap,
                  dU = gU.offset,
                  AU = UU.type.defaultProps || {},
                  oU = UU.props,
                  WU = oU.xAxisId,
                  KU = void 0 === WU ? AU.xAxisId : WU,
                  xU = oU.yAxisId,
                  LU = void 0 === xU ? AU.yAxisId : xU;
                return (0, tU.cloneElement)(UU, {
                  key: UU.key || "".concat(uU, "-").concat(FU),
                  xAxis: pU[KU],
                  yAxis: nU[LU],
                  viewBox: {
                    x: dU.left,
                    y: dU.top,
                    width: dU.width,
                    height: dU.height
                  },
                  clipPathId: aU
                })
              })), GF(NU, "renderActivePoints", (function(UU) {
                var uU = UU.item,
                  tU = UU.activePoint,
                  aU = UU.basePoint,
                  gU = UU.childIndex,
                  pU = UU.isRange,
                  nU = [],
                  NU = uU.props.key,
                  dU = void 0 !== uU.item.type.defaultProps ? sF(sF({}, uU.item.type.defaultProps), uU.item.props) : uU.item.props,
                  AU = dU.activeDot,
                  oU = sF(sF({
                    index: gU,
                    dataKey: dU.dataKey,
                    cx: tU.x,
                    cy: tU.y,
                    r: 4,
                    fill: (0, yU.P)(uU.item),
                    strokeWidth: 2,
                    stroke: "#fff",
                    payload: tU.payload,
                    value: tU.value
                  }, (0, PU.e)(AU, !1)), (0, Qu.i)(AU));
                return nU.push(FU.renderActiveDot(AU, oU, "".concat(NU, "-activePoint-").concat(gU))), aU ? nU.push(FU.renderActiveDot(AU, sF(sF({}, oU), {}, {
                  cx: aU.x,
                  cy: aU.y
                }), "".concat(NU, "-basePoint-").concat(gU))) : pU && nU.push(null), nU
              })), GF(NU, "renderGraphicChild", (function(UU, uU, FU) {
                var aU = NU.filterFormatItem(UU, uU, FU);
                if (!aU) return null;
                var pU = NU.getTooltipEventType(),
                  nU = NU.state,
                  dU = nU.isTooltipActive,
                  AU = nU.tooltipAxis,
                  oU = nU.activeTooltipIndex,
                  WU = nU.activeLabel,
                  KU = NU.props.children,
                  xU = (0, PU.g)(KU, vU.c),
                  LU = aU.props,
                  eU = LU.points,
                  bU = LU.isRange,
                  qU = LU.baseLine,
                  CU = void 0 !== aU.item.type.defaultProps ? sF(sF({}, aU.item.type.defaultProps), aU.item.props) : aU.item.props,
                  iU = CU.activeDot,
                  sU = CU.hide,
                  GU = CU.activeBar,
                  hU = CU.activeShape,
                  EU = Boolean(!sU && dU && xU && (iU || GU || hU)),
                  zU = {};
                "axis" !== pU && xU && "click" === xU.props.trigger ? zU = {
                  onClick: (0, yU.o)(NU.handleItemMouseEnter, UU.props.onClick)
                } : "axis" !== pU && (zU = {
                  onMouseLeave: (0, yU.o)(NU.handleItemMouseLeave, UU.props.onMouseLeave),
                  onMouseEnter: (0, yU.o)(NU.handleItemMouseEnter, UU.props.onMouseEnter)
                });
                var JU = (0, tU.cloneElement)(UU, sF(sF({}, aU.props), zU));
                if (EU) {
                  if (!(oU >= 0)) {
                    var SU, ZU = (null !== (SU = NU.getItemByXY(NU.state.activeCoordinate)) && void 0 !== SU ? SU : {
                        graphicalItem: JU
                      }).graphicalItem,
                      jU = ZU.item,
                      QU = void 0 === jU ? UU : jU,
                      rU = ZU.childIndex,
                      IU = sF(sF(sF({}, aU.props), zU), {}, {
                        activeIndex: rU
                      });
                    return [(0, tU.cloneElement)(QU, IU), null, null]
                  }
                  var kU, BU;
                  if (AU.dataKey && !AU.allowDuplicatedCategory) {
                    var MU = "function" === typeof AU.dataKey ? function(UU) {
                      return "function" === typeof AU.dataKey ? AU.dataKey(UU.payload) : null
                    } : "payload.".concat(AU.dataKey.toString());
                    kU = (0, cU.i)(eU, MU, WU), BU = bU && qU && (0, cU.i)(qU, MU, WU)
                  } else kU = null === eU || void 0 === eU ? void 0 : eU[oU], BU = bU && qU && qU[oU];
                  if (hU || GU) {
                    var XU = void 0 !== UU.props.activeIndex ? UU.props.activeIndex : oU;
                    return [(0, tU.cloneElement)(UU, sF(sF(sF({}, aU.props), zU), {}, {
                      activeIndex: XU
                    })), null, null]
                  }
                  if (!gU()(kU)) return [JU].concat(qF(NU.renderActivePoints({
                    item: aU,
                    activePoint: kU,
                    basePoint: BU,
                    childIndex: oU,
                    isRange: bU
                  })))
                }
                return bU ? [JU, null, null] : [JU, null]
              })), GF(NU, "renderCustomized", (function(UU, uU, FU) {
                return (0, tU.cloneElement)(UU, sF(sF({
                  key: "recharts-customized-".concat(FU)
                }, NU.props), NU.state))
              })), GF(NU, "renderMap", {
                CartesianGrid: {
                  handler: cF,
                  once: !0
                },
                ReferenceArea: {
                  handler: NU.renderReferenceElement
                },
                ReferenceLine: {
                  handler: cF
                },
                ReferenceDot: {
                  handler: NU.renderReferenceElement
                },
                XAxis: {
                  handler: cF
                },
                YAxis: {
                  handler: cF
                },
                Brush: {
                  handler: NU.renderBrush,
                  once: !0
                },
                Bar: {
                  handler: NU.renderGraphicChild
                },
                Line: {
                  handler: NU.renderGraphicChild
                },
                Area: {
                  handler: NU.renderGraphicChild
                },
                Radar: {
                  handler: NU.renderGraphicChild
                },
                RadialBar: {
                  handler: NU.renderGraphicChild
                },
                Scatter: {
                  handler: NU.renderGraphicChild
                },
                Pie: {
                  handler: NU.renderGraphicChild
                },
                Funnel: {
                  handler: NU.renderGraphicChild
                },
                Tooltip: {
                  handler: NU.renderCursor,
                  once: !0
                },
                PolarGrid: {
                  handler: NU.renderPolarGrid,
                  once: !0
                },
                PolarAngleAxis: {
                  handler: NU.renderPolarAxis
                },
                PolarRadiusAxis: {
                  handler: NU.renderPolarAxis
                },
                Customized: {
                  handler: NU.renderCustomized
                }
              }), NU.clipPathId = "".concat(null !== (aU = UU.id) && void 0 !== aU ? aU : (0, cU.I)("recharts"), "-clip"), NU.throttleTriggeredAfterMouseMove = LU()(NU.triggeredAfterMouseMove, null !== (pU = UU.throttleDelay) && void 0 !== pU ? pU : 1e3 / 60), NU.state = {}, NU
            }
            return function(UU, uU) {
              if ("function" !== typeof uU && null !== uU) throw new TypeError("Super expression must either be null or a function");
              UU.prototype = Object.create(uU && uU.prototype, {
                constructor: {
                  value: UU,
                  writable: !0,
                  configurable: !0
                }
              }), Object.defineProperty(UU, "prototype", {
                writable: !1
              }), uU && bF(UU, uU)
            }(FU, UU), aU = FU, NU = [{
              key: "componentDidMount",
              value: function() {
                var UU, uU;
                this.addListener(), this.accessibilityManager.setDetails({
                  container: this.container,
                  offset: {
                    left: null !== (UU = this.props.margin.left) && void 0 !== UU ? UU : 0,
                    top: null !== (uU = this.props.margin.top) && void 0 !== uU ? uU : 0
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
                  uU = UU.children,
                  FU = UU.data,
                  tU = UU.height,
                  aU = UU.layout,
                  gU = (0, PU.g)(uU, vU.c);
                if (gU) {
                  var pU = gU.props.defaultIndex;
                  if (!("number" !== typeof pU || pU < 0 || pU > this.state.tooltipTicks.length - 1)) {
                    var nU = this.state.tooltipTicks[pU] && this.state.tooltipTicks[pU].value,
                      NU = SF(this.state, FU, pU, nU),
                      dU = this.state.tooltipTicks[pU].coordinate,
                      AU = (this.state.offset.top + tU) / 2,
                      oU = "horizontal" === aU ? {
                        x: dU,
                        y: AU
                      } : {
                        y: dU,
                        x: AU
                      },
                      WU = this.state.formattedGraphicalItems.find((function(UU) {
                        return "Scatter" === UU.item.type.name
                      }));
                    WU && (oU = sF(sF({}, oU), WU.props.points[pU].tooltipPosition), NU = WU.props.points[pU].tooltipPayload);
                    var KU = {
                      activeTooltipIndex: pU,
                      isTooltipActive: !0,
                      activeLabel: nU,
                      activePayload: NU,
                      activeCoordinate: oU
                    };
                    this.setState(KU), this.renderCursor(gU), this.accessibilityManager.setIndex(pU)
                  }
                }
              }
            }, {
              key: "getSnapshotBeforeUpdate",
              value: function(UU, uU) {
                return this.props.accessibilityLayer ? (this.state.tooltipTicks !== uU.tooltipTicks && this.accessibilityManager.setDetails({
                  coordinateList: this.state.tooltipTicks
                }), this.props.layout !== UU.layout && this.accessibilityManager.setDetails({
                  layout: this.props.layout
                }), this.props.margin !== UU.margin && this.accessibilityManager.setDetails({
                  offset: {
                    left: null !== (FU = this.props.margin.left) && void 0 !== FU ? FU : 0,
                    top: null !== (tU = this.props.margin.top) && void 0 !== tU ? tU : 0
                  }
                }), null) : null;
                var FU, tU
              }
            }, {
              key: "componentDidUpdate",
              value: function(UU) {
                (0, PU.q)([(0, PU.g)(UU.children, vU.c)], [(0, PU.g)(this.props.children, vU.c)]) || this.displayDefaultTooltip()
              }
            }, {
              key: "componentWillUnmount",
              value: function() {
                this.removeListener(), this.throttleTriggeredAfterMouseMove.cancel()
              }
            }, {
              key: "getTooltipEventType",
              value: function() {
                var UU = (0, PU.g)(this.props.children, vU.c);
                if (UU && "boolean" === typeof UU.props.shared) {
                  var uU = UU.props.shared ? "axis" : "item";
                  return dU.indexOf(uU) >= 0 ? uU : pU
                }
                return pU
              }
            }, {
              key: "getMouseInfo",
              value: function(UU) {
                if (!this.container) return null;
                var uU = this.container,
                  FU = uU.getBoundingClientRect(),
                  tU = (0, mU.e)(FU),
                  aU = {
                    chartX: Math.round(UU.pageX - tU.left),
                    chartY: Math.round(UU.pageY - tU.top)
                  },
                  gU = FU.width / uU.offsetWidth || 1,
                  pU = this.inRange(aU.chartX, aU.chartY, gU);
                if (!pU) return null;
                var nU = this.state,
                  NU = nU.xAxisMap,
                  dU = nU.yAxisMap,
                  AU = this.getTooltipEventType(),
                  oU = ZF(this.state, this.props.data, this.props.layout, pU);
                if ("axis" !== AU && NU && dU) {
                  var WU = (0, cU.k)(NU).scale,
                    KU = (0, cU.k)(dU).scale,
                    xU = WU && WU.invert ? WU.invert(aU.chartX) : null,
                    LU = KU && KU.invert ? KU.invert(aU.chartY) : null;
                  return sF(sF({}, aU), {}, {
                    xValue: xU,
                    yValue: LU
                  }, oU)
                }
                return oU ? sF(sF({}, aU), oU) : null
              }
            }, {
              key: "inRange",
              value: function(UU, uU) {
                var FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
                  tU = this.props.layout,
                  aU = UU / FU,
                  gU = uU / FU;
                if ("horizontal" === tU || "vertical" === tU) {
                  var pU = this.state.offset;
                  return aU >= pU.left && aU <= pU.left + pU.width && gU >= pU.top && gU <= pU.top + pU.height ? {
                    x: aU,
                    y: gU
                  } : null
                }
                var nU = this.state,
                  NU = nU.angleAxisMap,
                  dU = nU.radiusAxisMap;
                if (NU && dU) {
                  var AU = (0, cU.k)(NU);
                  return (0, zu.e)({
                    x: aU,
                    y: gU
                  }, AU)
                }
                return null
              }
            }, {
              key: "parseEventsOfWrapper",
              value: function() {
                var UU = this.props.children,
                  uU = this.getTooltipEventType(),
                  FU = (0, PU.g)(UU, vU.c),
                  tU = {};
                return FU && "axis" === uU && (tU = "click" === FU.props.trigger ? {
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
                }), sF(sF({}, (0, Qu.i)(this.props, this.handleOuterEvent)), tU)
              }
            }, {
              key: "addListener",
              value: function() {
                Zu.on(ju, this.handleReceiveSyncEvent)
              }
            }, {
              key: "removeListener",
              value: function() {
                Zu.removeListener(ju, this.handleReceiveSyncEvent)
              }
            }, {
              key: "filterFormatItem",
              value: function(UU, uU, FU) {
                for (var tU = this.state.formattedGraphicalItems, aU = 0, gU = tU.length; aU < gU; aU++) {
                  var pU = tU[aU];
                  if (pU.item === UU || pU.props.key === UU.key || uU === (0, PU.j)(pU.item.type) && FU === pU.childIndex) return pU
                }
                return null
              }
            }, {
              key: "renderClipPath",
              value: function() {
                var UU = this.clipPathId,
                  uU = this.state.offset,
                  FU = uU.left,
                  aU = uU.top,
                  gU = uU.height,
                  pU = uU.width;
                return tU.createElement("defs", null, tU.createElement("clipPath", {
                  id: UU
                }, tU.createElement("rect", {
                  x: FU,
                  y: aU,
                  height: gU,
                  width: pU
                })))
              }
            }, {
              key: "getXScales",
              value: function() {
                var UU = this.state.xAxisMap;
                return UU ? Object.entries(UU).reduce((function(UU, uU) {
                  var FU = oF(uU, 2),
                    tU = FU[0],
                    aU = FU[1];
                  return sF(sF({}, UU), {}, GF({}, tU, aU.scale))
                }), {}) : null
              }
            }, {
              key: "getYScales",
              value: function() {
                var UU = this.state.yAxisMap;
                return UU ? Object.entries(UU).reduce((function(UU, uU) {
                  var FU = oF(uU, 2),
                    tU = FU[0],
                    aU = FU[1];
                  return sF(sF({}, UU), {}, GF({}, tU, aU.scale))
                }), {}) : null
              }
            }, {
              key: "getXScaleByAxisId",
              value: function(UU) {
                var uU;
                return null === (uU = this.state.xAxisMap) || void 0 === uU || null === (uU = uU[UU]) || void 0 === uU ? void 0 : uU.scale
              }
            }, {
              key: "getYScaleByAxisId",
              value: function(UU) {
                var uU;
                return null === (uU = this.state.yAxisMap) || void 0 === uU || null === (uU = uU[UU]) || void 0 === uU ? void 0 : uU.scale
              }
            }, {
              key: "getItemByXY",
              value: function(UU) {
                var uU = this.state,
                  FU = uU.formattedGraphicalItems,
                  tU = uU.activeItem;
                if (FU && FU.length)
                  for (var aU = 0, gU = FU.length; aU < gU; aU++) {
                    var pU = FU[aU],
                      nU = pU.props,
                      NU = pU.item,
                      dU = void 0 !== NU.type.defaultProps ? sF(sF({}, NU.type.defaultProps), NU.props) : NU.props,
                      AU = (0, PU.j)(NU.type);
                    if ("Bar" === AU) {
                      var oU = (nU.data || []).find((function(uU) {
                        return (0, GU.g)(UU, uU)
                      }));
                      if (oU) return {
                        graphicalItem: pU,
                        payload: oU
                      }
                    } else if ("RadialBar" === AU) {
                      var WU = (nU.data || []).find((function(uU) {
                        return (0, zu.e)(UU, uU)
                      }));
                      if (WU) return {
                        graphicalItem: pU,
                        payload: WU
                      }
                    } else if ((0, Xu.i)(pU, tU) || (0, Xu.k)(pU, tU) || (0, Xu.l)(pU, tU)) {
                      var KU = (0, Xu.f)({
                          graphicalItem: pU,
                          activeTooltipItem: tU,
                          itemData: dU.data
                        }),
                        xU = void 0 === dU.activeIndex ? KU : dU.activeIndex;
                      return {
                        graphicalItem: sF(sF({}, pU), {}, {
                          childIndex: xU
                        }),
                        payload: (0, Xu.l)(pU, tU) ? dU.data[KU] : pU.props.data[KU]
                      }
                    }
                  }
                return null
              }
            }, {
              key: "render",
              value: function() {
                var UU = this;
                if (!(0, PU.x)(this)) return null;
                var uU, FU, aU = this.props,
                  gU = aU.children,
                  pU = aU.className,
                  nU = aU.width,
                  NU = aU.height,
                  dU = aU.style,
                  AU = aU.compact,
                  oU = aU.title,
                  WU = aU.desc,
                  KU = WF(aU, NF),
                  xU = (0, PU.e)(KU, !1);
                if (AU) return tU.createElement(pF.c, {
                  state: this.state,
                  width: this.props.width,
                  height: this.props.height,
                  clipPathId: this.clipPathId
                }, tU.createElement(qU.d, AF({}, xU, {
                  width: nU,
                  height: NU,
                  title: oU,
                  desc: WU
                }), this.renderClipPath(), (0, PU.u)(gU, this.renderMap)));
                this.props.accessibilityLayer && (xU.tabIndex = null !== (uU = this.props.tabIndex) && void 0 !== uU ? uU : 0, xU.role = null !== (FU = this.props.role) && void 0 !== FU ? FU : "application", xU.onKeyDown = function(uU) {
                  UU.accessibilityManager.keyboardEvent(uU)
                }, xU.onFocus = function() {
                  UU.accessibilityManager.focus()
                });
                var LU = this.parseEventsOfWrapper();
                return tU.createElement(pF.c, {
                  state: this.state,
                  width: this.props.width,
                  height: this.props.height,
                  clipPathId: this.clipPathId
                }, tU.createElement("div", AF({
                  className: (0, eU.c)("recharts-wrapper", pU),
                  style: sF({
                    position: "relative",
                    cursor: "default",
                    width: nU,
                    height: NU
                  }, dU)
                }, LU, {
                  ref: function(uU) {
                    UU.container = uU
                  }
                }), tU.createElement(qU.d, AF({}, xU, {
                  width: nU,
                  height: NU,
                  title: oU,
                  desc: WU,
                  style: EF
                }), this.renderClipPath(), (0, PU.u)(gU, this.renderMap)), this.renderLegend(), this.renderTooltip()))
              }
            }], NU && KF(aU.prototype, NU), AU && KF(aU, AU), Object.defineProperty(aU, "prototype", {
              writable: !1
            }), aU;
            var aU, NU, AU
          }(tU.Component);
        GF(JU, "displayName", uU), GF(JU, "defaultProps", sF({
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
        }, hU)), GF(JU, "getDerivedStateFromProps", (function(UU, uU) {
          var FU = UU.dataKey,
            tU = UU.data,
            aU = UU.children,
            pU = UU.width,
            nU = UU.height,
            NU = UU.layout,
            dU = UU.stackOffset,
            AU = UU.margin,
            oU = uU.dataStartIndex,
            WU = uU.dataEndIndex;
          if (void 0 === uU.updateId) {
            var KU = rF(UU);
            return sF(sF(sF({}, KU), {}, {
              updateId: 0
            }, zU(sF(sF({
              props: UU
            }, KU), {}, {
              updateId: 0
            }), uU)), {}, {
              prevDataKey: FU,
              prevData: tU,
              prevWidth: pU,
              prevHeight: nU,
              prevLayout: NU,
              prevStackOffset: dU,
              prevMargin: AU,
              prevChildren: aU
            })
          }
          if (FU !== uU.prevDataKey || tU !== uU.prevData || pU !== uU.prevWidth || nU !== uU.prevHeight || NU !== uU.prevLayout || dU !== uU.prevStackOffset || !(0, Ju.c)(AU, uU.prevMargin)) {
            var xU = rF(UU),
              LU = {
                chartX: uU.chartX,
                chartY: uU.chartY,
                isTooltipActive: uU.isTooltipActive
              },
              eU = sF(sF({}, ZF(uU, tU, NU)), {}, {
                updateId: uU.updateId + 1
              }),
              bU = sF(sF(sF({}, xU), LU), eU);
            return sF(sF(sF({}, bU), zU(sF({
              props: UU
            }, bU), uU)), {}, {
              prevDataKey: FU,
              prevData: tU,
              prevWidth: pU,
              prevHeight: nU,
              prevLayout: NU,
              prevStackOffset: dU,
              prevMargin: AU,
              prevChildren: aU
            })
          }
          if (!(0, PU.q)(aU, uU.prevChildren)) {
            var qU, CU, vU, iU, sU = (0, PU.g)(aU, HU),
              GU = sU && null !== (qU = null === (CU = sU.props) || void 0 === CU ? void 0 : CU.startIndex) && void 0 !== qU ? qU : oU,
              hU = sU && null !== (vU = null === (iU = sU.props) || void 0 === iU ? void 0 : iU.endIndex) && void 0 !== vU ? vU : WU,
              EU = GU !== oU || hU !== WU,
              yU = !gU()(tU) && !EU ? uU.updateId : uU.updateId + 1;
            return sF(sF({
              updateId: yU
            }, zU(sF(sF({
              props: UU
            }, uU), {}, {
              updateId: yU,
              dataStartIndex: GU,
              dataEndIndex: hU
            }), uU)), {}, {
              prevChildren: aU,
              dataStartIndex: GU,
              dataEndIndex: hU
            })
          }
          return null
        })), GF(JU, "renderActiveDot", (function(UU, uU, FU) {
          var aU;
          return aU = (0, tU.isValidElement)(UU) ? (0, tU.cloneElement)(UU, uU) : nU()(UU) ? UU(uU) : tU.createElement(sU.c, uU), tU.createElement(CU.d, {
            className: "recharts-active-dot",
            key: FU
          }, aU)
        }));
        var SU = (0, tU.forwardRef)((function(UU, uU) {
          return tU.createElement(JU, AF({}, UU, {
            ref: uU
          }))
        }));
        return SU.displayName = JU.displayName, SU
      }
  },
  7949: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => tU
    });
    var tU = function(UU) {
      return null
    };
    tU.displayName = "Cell"
  },
  7902: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => zU
    });
    var tU = FU(55),
      aU = FU(7067),
      gU = FU.n(aU),
      pU = FU(6898),
      nU = FU.n(pU),
      NU = FU(6725),
      dU = FU.n(NU),
      AU = FU(6704),
      oU = FU(7804),
      WU = FU(7076),
      KU = FU(6805),
      xU = FU(7907);

    function LU(UU) {
      return LU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, LU(UU)
    }
    var eU = ["offset"];

    function bU(UU) {
      return function(UU) {
        if (Array.isArray(UU)) return qU(UU)
      }(UU) || function(UU) {
        if ("undefined" !== typeof Symbol && null != UU[Symbol.iterator] || null != UU["@@iterator"]) return Array.from(UU)
      }(UU) || function(UU, uU) {
        if (!UU) return;
        if ("string" === typeof UU) return qU(UU, uU);
        var FU = Object.prototype.toString.call(UU).slice(8, -1);
        "Object" === FU && UU.constructor && (FU = UU.constructor.name);
        if ("Map" === FU || "Set" === FU) return Array.from(UU);
        if ("Arguments" === FU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FU)) return qU(UU, uU)
      }(UU) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function qU(UU, uU) {
      (null == uU || uU > UU.length) && (uU = UU.length);
      for (var FU = 0, tU = new Array(uU); FU < uU; FU++) tU[FU] = UU[FU];
      return tU
    }

    function CU(UU, uU) {
      if (null == UU) return {};
      var FU, tU, aU = function(UU, uU) {
        if (null == UU) return {};
        var FU = {};
        for (var tU in UU)
          if (Object.prototype.hasOwnProperty.call(UU, tU)) {
            if (uU.indexOf(tU) >= 0) continue;
            FU[tU] = UU[tU]
          } return FU
      }(UU, uU);
      if (Object.getOwnPropertySymbols) {
        var gU = Object.getOwnPropertySymbols(UU);
        for (tU = 0; tU < gU.length; tU++) FU = gU[tU], uU.indexOf(FU) >= 0 || Object.prototype.propertyIsEnumerable.call(UU, FU) && (aU[FU] = UU[FU])
      }
      return aU
    }

    function vU(UU, uU) {
      var FU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var tU = Object.getOwnPropertySymbols(UU);
        uU && (tU = tU.filter((function(uU) {
          return Object.getOwnPropertyDescriptor(UU, uU).enumerable
        }))), FU.push.apply(FU, tU)
      }
      return FU
    }

    function iU(UU) {
      for (var uU = 1; uU < arguments.length; uU++) {
        var FU = null != arguments[uU] ? arguments[uU] : {};
        uU % 2 ? vU(Object(FU), !0).forEach((function(uU) {
          sU(UU, uU, FU[uU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(FU)) : vU(Object(FU)).forEach((function(uU) {
          Object.defineProperty(UU, uU, Object.getOwnPropertyDescriptor(FU, uU))
        }))
      }
      return UU
    }

    function sU(UU, uU, FU) {
      return (uU = function(UU) {
        var uU = function(UU, uU) {
          if ("object" != LU(UU) || !UU) return UU;
          var FU = UU[Symbol.toPrimitive];
          if (void 0 !== FU) {
            var tU = FU.call(UU, uU || "default");
            if ("object" != LU(tU)) return tU;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === uU ? String : Number)(UU)
        }(UU, "string");
        return "symbol" == LU(uU) ? uU : uU + ""
      }(uU)) in UU ? Object.defineProperty(UU, uU, {
        value: FU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[uU] = FU, UU
    }

    function GU() {
      return GU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var uU = 1; uU < arguments.length; uU++) {
          var FU = arguments[uU];
          for (var tU in FU) Object.prototype.hasOwnProperty.call(FU, tU) && (UU[tU] = FU[tU])
        }
        return UU
      }, GU.apply(this, arguments)
    }
    var PU = function(UU) {
        var uU = UU.value,
          FU = UU.formatter,
          tU = gU()(UU.children) ? uU : UU.children;
        return nU()(FU) ? FU(tU) : tU
      },
      hU = function(UU, uU, FU) {
        var aU, pU, nU = UU.position,
          NU = UU.viewBox,
          dU = UU.offset,
          oU = UU.className,
          WU = NU,
          LU = WU.cx,
          eU = WU.cy,
          bU = WU.innerRadius,
          qU = WU.outerRadius,
          CU = WU.startAngle,
          vU = WU.endAngle,
          iU = WU.clockWise,
          sU = (bU + qU) / 2,
          PU = function(UU, uU) {
            return (0, KU.E)(uU - UU) * Math.min(Math.abs(uU - UU), 360)
          }(CU, vU),
          hU = PU >= 0 ? 1 : -1;
        "insideStart" === nU ? (aU = CU + hU * dU, pU = iU) : "insideEnd" === nU ? (aU = vU - hU * dU, pU = !iU) : "end" === nU && (aU = vU + hU * dU, pU = iU), pU = PU <= 0 ? pU : !pU;
        var EU = (0, xU.i)(LU, eU, sU, aU),
          yU = (0, xU.i)(LU, eU, sU, aU + 359 * (pU ? 1 : -1)),
          cU = "M".concat(EU.x, ",").concat(EU.y, "\n    A").concat(sU, ",").concat(sU, ",0,1,").concat(pU ? 0 : 1, ",\n    ").concat(yU.x, ",").concat(yU.y),
          zU = gU()(UU.id) ? (0, KU.I)("recharts-radial-line-") : UU.id;
        return tU.createElement("text", GU({}, FU, {
          dominantBaseline: "central",
          className: (0, AU.c)("recharts-radial-bar-label", oU)
        }), tU.createElement("defs", null, tU.createElement("path", {
          id: zU,
          d: cU
        })), tU.createElement("textPath", {
          xlinkHref: "#".concat(zU)
        }, uU))
      },
      EU = function(UU) {
        var uU = UU.viewBox,
          FU = UU.offset,
          tU = UU.position,
          aU = uU,
          gU = aU.cx,
          pU = aU.cy,
          nU = aU.innerRadius,
          NU = aU.outerRadius,
          dU = (aU.startAngle + aU.endAngle) / 2;
        if ("outside" === tU) {
          var AU = (0, xU.i)(gU, pU, NU + FU, dU),
            oU = AU.x;
          return {
            x: oU,
            y: AU.y,
            textAnchor: oU >= gU ? "start" : "end",
            verticalAnchor: "middle"
          }
        }
        if ("center" === tU) return {
          x: gU,
          y: pU,
          textAnchor: "middle",
          verticalAnchor: "middle"
        };
        if ("centerTop" === tU) return {
          x: gU,
          y: pU,
          textAnchor: "middle",
          verticalAnchor: "start"
        };
        if ("centerBottom" === tU) return {
          x: gU,
          y: pU,
          textAnchor: "middle",
          verticalAnchor: "end"
        };
        var WU = (nU + NU) / 2,
          KU = (0, xU.i)(gU, pU, WU, dU);
        return {
          x: KU.x,
          y: KU.y,
          textAnchor: "middle",
          verticalAnchor: "middle"
        }
      },
      yU = function(UU) {
        var uU = UU.viewBox,
          FU = UU.parentViewBox,
          tU = UU.offset,
          aU = UU.position,
          gU = uU,
          pU = gU.x,
          nU = gU.y,
          NU = gU.width,
          AU = gU.height,
          oU = AU >= 0 ? 1 : -1,
          WU = oU * tU,
          xU = oU > 0 ? "end" : "start",
          LU = oU > 0 ? "start" : "end",
          eU = NU >= 0 ? 1 : -1,
          bU = eU * tU,
          qU = eU > 0 ? "end" : "start",
          CU = eU > 0 ? "start" : "end";
        if ("top" === aU) return iU(iU({}, {
          x: pU + NU / 2,
          y: nU - oU * tU,
          textAnchor: "middle",
          verticalAnchor: xU
        }), FU ? {
          height: Math.max(nU - FU.y, 0),
          width: NU
        } : {});
        if ("bottom" === aU) return iU(iU({}, {
          x: pU + NU / 2,
          y: nU + AU + WU,
          textAnchor: "middle",
          verticalAnchor: LU
        }), FU ? {
          height: Math.max(FU.y + FU.height - (nU + AU), 0),
          width: NU
        } : {});
        if ("left" === aU) {
          var vU = {
            x: pU - bU,
            y: nU + AU / 2,
            textAnchor: qU,
            verticalAnchor: "middle"
          };
          return iU(iU({}, vU), FU ? {
            width: Math.max(vU.x - FU.x, 0),
            height: AU
          } : {})
        }
        if ("right" === aU) {
          var sU = {
            x: pU + NU + bU,
            y: nU + AU / 2,
            textAnchor: CU,
            verticalAnchor: "middle"
          };
          return iU(iU({}, sU), FU ? {
            width: Math.max(FU.x + FU.width - sU.x, 0),
            height: AU
          } : {})
        }
        var GU = FU ? {
          width: NU,
          height: AU
        } : {};
        return "insideLeft" === aU ? iU({
          x: pU + bU,
          y: nU + AU / 2,
          textAnchor: CU,
          verticalAnchor: "middle"
        }, GU) : "insideRight" === aU ? iU({
          x: pU + NU - bU,
          y: nU + AU / 2,
          textAnchor: qU,
          verticalAnchor: "middle"
        }, GU) : "insideTop" === aU ? iU({
          x: pU + NU / 2,
          y: nU + WU,
          textAnchor: "middle",
          verticalAnchor: LU
        }, GU) : "insideBottom" === aU ? iU({
          x: pU + NU / 2,
          y: nU + AU - WU,
          textAnchor: "middle",
          verticalAnchor: xU
        }, GU) : "insideTopLeft" === aU ? iU({
          x: pU + bU,
          y: nU + WU,
          textAnchor: CU,
          verticalAnchor: LU
        }, GU) : "insideTopRight" === aU ? iU({
          x: pU + NU - bU,
          y: nU + WU,
          textAnchor: qU,
          verticalAnchor: LU
        }, GU) : "insideBottomLeft" === aU ? iU({
          x: pU + bU,
          y: nU + AU - WU,
          textAnchor: CU,
          verticalAnchor: xU
        }, GU) : "insideBottomRight" === aU ? iU({
          x: pU + NU - bU,
          y: nU + AU - WU,
          textAnchor: qU,
          verticalAnchor: xU
        }, GU) : dU()(aU) && ((0, KU.y)(aU.x) || (0, KU.A)(aU.x)) && ((0, KU.y)(aU.y) || (0, KU.A)(aU.y)) ? iU({
          x: pU + (0, KU.m)(aU.x, NU),
          y: nU + (0, KU.m)(aU.y, AU),
          textAnchor: "end",
          verticalAnchor: "end"
        }, GU) : iU({
          x: pU + NU / 2,
          y: nU + AU / 2,
          textAnchor: "middle",
          verticalAnchor: "middle"
        }, GU)
      },
      cU = function(UU) {
        return "cx" in UU && (0, KU.y)(UU.cx)
      };

    function zU(UU) {
      var uU, FU = UU.offset,
        aU = iU({
          offset: void 0 === FU ? 5 : FU
        }, CU(UU, eU)),
        pU = aU.viewBox,
        NU = aU.position,
        dU = aU.value,
        KU = aU.children,
        xU = aU.content,
        LU = aU.className,
        bU = void 0 === LU ? "" : LU,
        qU = aU.textBreakAll;
      if (!pU || gU()(dU) && gU()(KU) && !(0, tU.isValidElement)(xU) && !nU()(xU)) return null;
      if ((0, tU.isValidElement)(xU)) return (0, tU.cloneElement)(xU, aU);
      if (nU()(xU)) {
        if (uU = (0, tU.createElement)(xU, aU), (0, tU.isValidElement)(uU)) return uU
      } else uU = PU(aU);
      var vU = cU(pU),
        sU = (0, WU.e)(aU, !0);
      if (vU && ("insideStart" === NU || "insideEnd" === NU || "end" === NU)) return hU(aU, uU, sU);
      var zU = vU ? EU(aU) : yU(aU);
      return tU.createElement(oU.c, GU({
        className: (0, AU.c)("recharts-label", bU)
      }, sU, zU, {
        breakAll: qU
      }), uU)
    }
    zU.displayName = "Label";
    var JU = function(UU) {
      var uU = UU.cx,
        FU = UU.cy,
        tU = UU.angle,
        aU = UU.startAngle,
        gU = UU.endAngle,
        pU = UU.r,
        nU = UU.radius,
        NU = UU.innerRadius,
        dU = UU.outerRadius,
        AU = UU.x,
        oU = UU.y,
        WU = UU.top,
        xU = UU.left,
        LU = UU.width,
        eU = UU.height,
        bU = UU.clockWise,
        qU = UU.labelViewBox;
      if (qU) return qU;
      if ((0, KU.y)(LU) && (0, KU.y)(eU)) {
        if ((0, KU.y)(AU) && (0, KU.y)(oU)) return {
          x: AU,
          y: oU,
          width: LU,
          height: eU
        };
        if ((0, KU.y)(WU) && (0, KU.y)(xU)) return {
          x: WU,
          y: xU,
          width: LU,
          height: eU
        }
      }
      return (0, KU.y)(AU) && (0, KU.y)(oU) ? {
        x: AU,
        y: oU,
        width: 0,
        height: 0
      } : (0, KU.y)(uU) && (0, KU.y)(FU) ? {
        cx: uU,
        cy: FU,
        startAngle: aU || tU || 0,
        endAngle: gU || tU || 0,
        innerRadius: NU || 0,
        outerRadius: dU || nU || pU || 0,
        clockWise: bU
      } : UU.viewBox ? UU.viewBox : {}
    };
    zU.parseViewBox = JU, zU.renderCallByParent = function(UU, uU) {
      var FU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!UU || !UU.children && FU && !UU.label) return null;
      var aU = UU.children,
        gU = JU(UU),
        pU = (0, WU.f)(aU, zU).map((function(UU, FU) {
          return (0, tU.cloneElement)(UU, {
            viewBox: uU || gU,
            key: "label-".concat(FU)
          })
        }));
      if (!FU) return pU;
      var NU = function(UU, uU) {
        return UU ? !0 === UU ? tU.createElement(zU, {
          key: "label-implicit",
          viewBox: uU
        }) : (0, KU.w)(UU) ? tU.createElement(zU, {
          key: "label-implicit",
          viewBox: uU,
          value: UU
        }) : (0, tU.isValidElement)(UU) ? UU.type === zU ? (0, tU.cloneElement)(UU, {
          key: "label-implicit",
          viewBox: uU
        }) : tU.createElement(zU, {
          key: "label-implicit",
          content: UU,
          viewBox: uU
        }) : nU()(UU) ? tU.createElement(zU, {
          key: "label-implicit",
          content: UU,
          viewBox: uU
        }) : dU()(UU) ? tU.createElement(zU, GU({
          viewBox: uU
        }, UU, {
          key: "label-implicit"
        })) : null : null
      }(UU.label, uU || gU);
      return [NU].concat(bU(pU))
    }
  },
  7954: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => yU
    });
    var tU = FU(55),
      aU = FU(7067),
      gU = FU.n(aU),
      pU = FU(6725),
      nU = FU.n(pU),
      NU = FU(6898),
      dU = FU.n(NU),
      AU = FU(7957),
      oU = FU.n(AU),
      WU = FU(7902),
      KU = FU(7623),
      xU = FU(7076),
      LU = FU(7814);

    function eU(UU) {
      return eU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, eU(UU)
    }
    var bU = ["valueAccessor"],
      qU = ["data", "dataKey", "clockWise", "id", "textBreakAll"];

    function CU(UU) {
      return function(UU) {
        if (Array.isArray(UU)) return vU(UU)
      }(UU) || function(UU) {
        if ("undefined" !== typeof Symbol && null != UU[Symbol.iterator] || null != UU["@@iterator"]) return Array.from(UU)
      }(UU) || function(UU, uU) {
        if (!UU) return;
        if ("string" === typeof UU) return vU(UU, uU);
        var FU = Object.prototype.toString.call(UU).slice(8, -1);
        "Object" === FU && UU.constructor && (FU = UU.constructor.name);
        if ("Map" === FU || "Set" === FU) return Array.from(UU);
        if ("Arguments" === FU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FU)) return vU(UU, uU)
      }(UU) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function vU(UU, uU) {
      (null == uU || uU > UU.length) && (uU = UU.length);
      for (var FU = 0, tU = new Array(uU); FU < uU; FU++) tU[FU] = UU[FU];
      return tU
    }

    function iU() {
      return iU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var uU = 1; uU < arguments.length; uU++) {
          var FU = arguments[uU];
          for (var tU in FU) Object.prototype.hasOwnProperty.call(FU, tU) && (UU[tU] = FU[tU])
        }
        return UU
      }, iU.apply(this, arguments)
    }

    function sU(UU, uU) {
      var FU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var tU = Object.getOwnPropertySymbols(UU);
        uU && (tU = tU.filter((function(uU) {
          return Object.getOwnPropertyDescriptor(UU, uU).enumerable
        }))), FU.push.apply(FU, tU)
      }
      return FU
    }

    function GU(UU) {
      for (var uU = 1; uU < arguments.length; uU++) {
        var FU = null != arguments[uU] ? arguments[uU] : {};
        uU % 2 ? sU(Object(FU), !0).forEach((function(uU) {
          PU(UU, uU, FU[uU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(FU)) : sU(Object(FU)).forEach((function(uU) {
          Object.defineProperty(UU, uU, Object.getOwnPropertyDescriptor(FU, uU))
        }))
      }
      return UU
    }

    function PU(UU, uU, FU) {
      return (uU = function(UU) {
        var uU = function(UU, uU) {
          if ("object" != eU(UU) || !UU) return UU;
          var FU = UU[Symbol.toPrimitive];
          if (void 0 !== FU) {
            var tU = FU.call(UU, uU || "default");
            if ("object" != eU(tU)) return tU;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === uU ? String : Number)(UU)
        }(UU, "string");
        return "symbol" == eU(uU) ? uU : uU + ""
      }(uU)) in UU ? Object.defineProperty(UU, uU, {
        value: FU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[uU] = FU, UU
    }

    function hU(UU, uU) {
      if (null == UU) return {};
      var FU, tU, aU = function(UU, uU) {
        if (null == UU) return {};
        var FU = {};
        for (var tU in UU)
          if (Object.prototype.hasOwnProperty.call(UU, tU)) {
            if (uU.indexOf(tU) >= 0) continue;
            FU[tU] = UU[tU]
          } return FU
      }(UU, uU);
      if (Object.getOwnPropertySymbols) {
        var gU = Object.getOwnPropertySymbols(UU);
        for (tU = 0; tU < gU.length; tU++) FU = gU[tU], uU.indexOf(FU) >= 0 || Object.prototype.propertyIsEnumerable.call(UU, FU) && (aU[FU] = UU[FU])
      }
      return aU
    }
    var EU = function(UU) {
      return Array.isArray(UU.value) ? oU()(UU.value) : UU.value
    };

    function yU(UU) {
      var uU = UU.valueAccessor,
        FU = void 0 === uU ? EU : uU,
        aU = hU(UU, bU),
        pU = aU.data,
        nU = aU.dataKey,
        NU = aU.clockWise,
        dU = aU.id,
        AU = aU.textBreakAll,
        oU = hU(aU, qU);
      return pU && pU.length ? tU.createElement(KU.d, {
        className: "recharts-label-list"
      }, pU.map((function(UU, uU) {
        var aU = gU()(nU) ? FU(UU, uU) : (0, LU.ab)(UU && UU.payload, nU),
          pU = gU()(dU) ? {} : {
            id: "".concat(dU, "-").concat(uU)
          };
        return tU.createElement(WU.e, iU({}, (0, xU.e)(UU, !0), oU, pU, {
          parentViewBox: UU.parentViewBox,
          value: aU,
          textBreakAll: AU,
          viewBox: WU.e.parseViewBox(gU()(NU) ? UU : GU(GU({}, UU), {}, {
            clockWise: NU
          })),
          key: "label-".concat(uU),
          index: uU
        }))
      }))) : null
    }
    yU.displayName = "LabelList", yU.renderCallByParent = function(UU, uU) {
      var FU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!UU || !UU.children && FU && !UU.label) return null;
      var aU = UU.children,
        gU = (0, xU.f)(aU, yU).map((function(UU, FU) {
          return (0, tU.cloneElement)(UU, {
            data: uU,
            key: "labelList-".concat(FU)
          })
        }));
      return FU ? [function(UU, uU) {
        return UU ? !0 === UU ? tU.createElement(yU, {
          key: "labelList-implicit",
          data: uU
        }) : tU.isValidElement(UU) || dU()(UU) ? tU.createElement(yU, {
          key: "labelList-implicit",
          data: uU,
          content: UU
        }) : nU()(UU) ? tU.createElement(yU, iU({
          data: uU
        }, UU, {
          key: "labelList-implicit"
        })) : null : null
      }(UU.label, uU)].concat(CU(gU)) : gU
    }
  },
  7703: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => BU
    });
    var tU = FU(55),
      aU = FU(6898),
      gU = FU.n(aU),
      pU = FU(6704),
      nU = FU(7070),
      NU = FU(7614),
      dU = FU(7711),
      AU = FU(7101);

    function oU(UU) {
      return oU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, oU(UU)
    }

    function WU() {
      return WU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var uU = 1; uU < arguments.length; uU++) {
          var FU = arguments[uU];
          for (var tU in FU) Object.prototype.hasOwnProperty.call(FU, tU) && (UU[tU] = FU[tU])
        }
        return UU
      }, WU.apply(this, arguments)
    }

    function KU(UU, uU) {
      var FU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var tU = Object.getOwnPropertySymbols(UU);
        uU && (tU = tU.filter((function(uU) {
          return Object.getOwnPropertyDescriptor(UU, uU).enumerable
        }))), FU.push.apply(FU, tU)
      }
      return FU
    }

    function xU(UU, uU) {
      for (var FU = 0; FU < uU.length; FU++) {
        var tU = uU[FU];
        tU.enumerable = tU.enumerable || !1, tU.configurable = !0, "value" in tU && (tU.writable = !0), Object.defineProperty(UU, vU(tU.key), tU)
      }
    }

    function LU(UU, uU, FU) {
      return uU = bU(uU),
        function(UU, uU) {
          if (uU && ("object" === oU(uU) || "function" === typeof uU)) return uU;
          if (void 0 !== uU) throw new TypeError("Derived constructors may only return object or undefined");
          return function(UU) {
            if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return UU
          }(UU)
        }(UU, eU() ? Reflect.construct(uU, FU || [], bU(UU).constructor) : uU.apply(UU, FU))
    }

    function eU() {
      try {
        var UU = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (UU) {}
      return (eU = function() {
        return !!UU
      })()
    }

    function bU(UU) {
      return bU = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(UU) {
        return UU.__proto__ || Object.getPrototypeOf(UU)
      }, bU(UU)
    }

    function qU(UU, uU) {
      return qU = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(UU, uU) {
        return UU.__proto__ = uU, UU
      }, qU(UU, uU)
    }

    function CU(UU, uU, FU) {
      return (uU = vU(uU)) in UU ? Object.defineProperty(UU, uU, {
        value: FU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[uU] = FU, UU
    }

    function vU(UU) {
      var uU = function(UU, uU) {
        if ("object" != oU(UU) || !UU) return UU;
        var FU = UU[Symbol.toPrimitive];
        if (void 0 !== FU) {
          var tU = FU.call(UU, uU || "default");
          if ("object" != oU(tU)) return tU;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === uU ? String : Number)(UU)
      }(UU, "string");
      return "symbol" == oU(uU) ? uU : uU + ""
    }
    var iU = 32,
      sU = function(UU) {
        function uU() {
          return function(UU, uU) {
            if (!(UU instanceof uU)) throw new TypeError("Cannot call a class as a function")
          }(this, uU), LU(this, uU, arguments)
        }
        return function(UU, uU) {
          if ("function" !== typeof uU && null !== uU) throw new TypeError("Super expression must either be null or a function");
          UU.prototype = Object.create(uU && uU.prototype, {
            constructor: {
              value: UU,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(UU, "prototype", {
            writable: !1
          }), uU && qU(UU, uU)
        }(uU, UU), FU = uU, aU = [{
          key: "renderIcon",
          value: function(UU) {
            var uU = this.props.inactiveColor,
              FU = 16,
              aU = iU / 6,
              gU = iU / 3,
              pU = UU.inactive ? uU : UU.color;
            if ("plainline" === UU.type) return tU.createElement("line", {
              strokeWidth: 4,
              fill: "none",
              stroke: pU,
              strokeDasharray: UU.payload.strokeDasharray,
              x1: 0,
              y1: FU,
              x2: iU,
              y2: FU,
              className: "recharts-legend-icon"
            });
            if ("line" === UU.type) return tU.createElement("path", {
              strokeWidth: 4,
              fill: "none",
              stroke: pU,
              d: "M0,".concat(FU, "h").concat(gU, "\n            A").concat(aU, ",").concat(aU, ",0,1,1,").concat(2 * gU, ",").concat(FU, "\n            H").concat(iU, "M").concat(2 * gU, ",").concat(FU, "\n            A").concat(aU, ",").concat(aU, ",0,1,1,").concat(gU, ",").concat(FU),
              className: "recharts-legend-icon"
            });
            if ("rect" === UU.type) return tU.createElement("path", {
              stroke: "none",
              fill: pU,
              d: "M0,".concat(4, "h").concat(iU, "v").concat(24, "h").concat(-32, "z"),
              className: "recharts-legend-icon"
            });
            if (tU.isValidElement(UU.legendIcon)) {
              var nU = function(UU) {
                for (var uU = 1; uU < arguments.length; uU++) {
                  var FU = null != arguments[uU] ? arguments[uU] : {};
                  uU % 2 ? KU(Object(FU), !0).forEach((function(uU) {
                    CU(UU, uU, FU[uU])
                  })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(FU)) : KU(Object(FU)).forEach((function(uU) {
                    Object.defineProperty(UU, uU, Object.getOwnPropertyDescriptor(FU, uU))
                  }))
                }
                return UU
              }({}, UU);
              return delete nU.legendIcon, tU.cloneElement(UU.legendIcon, nU)
            }
            return tU.createElement(dU.b, {
              fill: pU,
              cx: FU,
              cy: FU,
              size: iU,
              sizeType: "diameter",
              type: UU.type
            })
          }
        }, {
          key: "renderItems",
          value: function() {
            var UU = this,
              uU = this.props,
              FU = uU.payload,
              aU = uU.iconSize,
              dU = uU.layout,
              oU = uU.formatter,
              KU = uU.inactiveColor,
              xU = {
                x: 0,
                y: 0,
                width: iU,
                height: iU
              },
              LU = {
                display: "horizontal" === dU ? "inline-block" : "block",
                marginRight: 10
              },
              eU = {
                display: "inline-block",
                verticalAlign: "middle",
                marginRight: 4
              };
            return FU.map((function(uU, FU) {
              var dU = uU.formatter || oU,
                bU = (0, pU.c)(CU(CU({
                  "recharts-legend-item": !0
                }, "legend-item-".concat(FU), !0), "inactive", uU.inactive));
              if ("none" === uU.type) return null;
              var qU = gU()(uU.value) ? null : uU.value;
              (0, nU.b)(!gU()(uU.value), 'The name property is also required when using a function for the dataKey of a chart\'s cartesian components. Ex: <Bar name="Name of my Data"/>');
              var vU = uU.inactive ? KU : uU.color;
              return tU.createElement("li", WU({
                className: bU,
                style: LU,
                key: "legend-item-".concat(FU)
              }, (0, AU.k)(UU.props, uU, FU)), tU.createElement(NU.d, {
                width: aU,
                height: aU,
                viewBox: xU,
                style: eU
              }, UU.renderIcon(uU)), tU.createElement("span", {
                className: "recharts-legend-item-text",
                style: {
                  color: vU
                }
              }, dU ? dU(qU, uU, FU) : qU))
            }))
          }
        }, {
          key: "render",
          value: function() {
            var UU = this.props,
              uU = UU.payload,
              FU = UU.layout,
              aU = UU.align;
            if (!uU || !uU.length) return null;
            var gU = {
              padding: 0,
              margin: 0,
              textAlign: "horizontal" === FU ? aU : "left"
            };
            return tU.createElement("ul", {
              className: "recharts-default-legend",
              style: gU
            }, this.renderItems())
          }
        }], aU && xU(FU.prototype, aU), oU && xU(FU, oU), Object.defineProperty(FU, "prototype", {
          writable: !1
        }), FU;
        var FU, aU, oU
      }(tU.PureComponent);
    CU(sU, "displayName", "Legend"), CU(sU, "defaultProps", {
      iconSize: 14,
      layout: "horizontal",
      align: "center",
      verticalAlign: "middle",
      inactiveColor: "#ccc"
    });
    var GU = FU(6805),
      PU = FU(7641);

    function hU(UU) {
      return hU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, hU(UU)
    }
    var EU = ["ref"];

    function yU(UU, uU) {
      var FU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var tU = Object.getOwnPropertySymbols(UU);
        uU && (tU = tU.filter((function(uU) {
          return Object.getOwnPropertyDescriptor(UU, uU).enumerable
        }))), FU.push.apply(FU, tU)
      }
      return FU
    }

    function cU(UU) {
      for (var uU = 1; uU < arguments.length; uU++) {
        var FU = null != arguments[uU] ? arguments[uU] : {};
        uU % 2 ? yU(Object(FU), !0).forEach((function(uU) {
          QU(UU, uU, FU[uU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(FU)) : yU(Object(FU)).forEach((function(uU) {
          Object.defineProperty(UU, uU, Object.getOwnPropertyDescriptor(FU, uU))
        }))
      }
      return UU
    }

    function zU(UU, uU) {
      for (var FU = 0; FU < uU.length; FU++) {
        var tU = uU[FU];
        tU.enumerable = tU.enumerable || !1, tU.configurable = !0, "value" in tU && (tU.writable = !0), Object.defineProperty(UU, rU(tU.key), tU)
      }
    }

    function JU(UU, uU, FU) {
      return uU = ZU(uU),
        function(UU, uU) {
          if (uU && ("object" === hU(uU) || "function" === typeof uU)) return uU;
          if (void 0 !== uU) throw new TypeError("Derived constructors may only return object or undefined");
          return function(UU) {
            if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return UU
          }(UU)
        }(UU, SU() ? Reflect.construct(uU, FU || [], ZU(UU).constructor) : uU.apply(UU, FU))
    }

    function SU() {
      try {
        var UU = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (UU) {}
      return (SU = function() {
        return !!UU
      })()
    }

    function ZU(UU) {
      return ZU = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(UU) {
        return UU.__proto__ || Object.getPrototypeOf(UU)
      }, ZU(UU)
    }

    function jU(UU, uU) {
      return jU = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(UU, uU) {
        return UU.__proto__ = uU, UU
      }, jU(UU, uU)
    }

    function QU(UU, uU, FU) {
      return (uU = rU(uU)) in UU ? Object.defineProperty(UU, uU, {
        value: FU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[uU] = FU, UU
    }

    function rU(UU) {
      var uU = function(UU, uU) {
        if ("object" != hU(UU) || !UU) return UU;
        var FU = UU[Symbol.toPrimitive];
        if (void 0 !== FU) {
          var tU = FU.call(UU, uU || "default");
          if ("object" != hU(tU)) return tU;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === uU ? String : Number)(UU)
      }(UU, "string");
      return "symbol" == hU(uU) ? uU : uU + ""
    }

    function IU(UU, uU) {
      if (null == UU) return {};
      var FU, tU, aU = function(UU, uU) {
        if (null == UU) return {};
        var FU = {};
        for (var tU in UU)
          if (Object.prototype.hasOwnProperty.call(UU, tU)) {
            if (uU.indexOf(tU) >= 0) continue;
            FU[tU] = UU[tU]
          } return FU
      }(UU, uU);
      if (Object.getOwnPropertySymbols) {
        var gU = Object.getOwnPropertySymbols(UU);
        for (tU = 0; tU < gU.length; tU++) FU = gU[tU], uU.indexOf(FU) >= 0 || Object.prototype.propertyIsEnumerable.call(UU, FU) && (aU[FU] = UU[FU])
      }
      return aU
    }

    function kU(UU) {
      return UU.value
    }
    var BU = function(UU) {
      function uU() {
        var UU;
        ! function(UU, uU) {
          if (!(UU instanceof uU)) throw new TypeError("Cannot call a class as a function")
        }(this, uU);
        for (var FU = arguments.length, tU = new Array(FU), aU = 0; aU < FU; aU++) tU[aU] = arguments[aU];
        return QU(UU = JU(this, uU, [].concat(tU)), "lastBoundingBox", {
          width: -1,
          height: -1
        }), UU
      }
      return function(UU, uU) {
        if ("function" !== typeof uU && null !== uU) throw new TypeError("Super expression must either be null or a function");
        UU.prototype = Object.create(uU && uU.prototype, {
          constructor: {
            value: UU,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(UU, "prototype", {
          writable: !1
        }), uU && jU(UU, uU)
      }(uU, UU), FU = uU, gU = [{
        key: "getWithHeight",
        value: function(UU, uU) {
          var FU = cU(cU({}, this.defaultProps), UU.props).layout;
          return "vertical" === FU && (0, GU.y)(UU.props.height) ? {
            height: UU.props.height
          } : "horizontal" === FU ? {
            width: UU.props.width || uU
          } : null
        }
      }], (aU = [{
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
            uU = this.getBBox();
          uU ? (Math.abs(uU.width - this.lastBoundingBox.width) > 1 || Math.abs(uU.height - this.lastBoundingBox.height) > 1) && (this.lastBoundingBox.width = uU.width, this.lastBoundingBox.height = uU.height, UU && UU(uU)) : -1 === this.lastBoundingBox.width && -1 === this.lastBoundingBox.height || (this.lastBoundingBox.width = -1, this.lastBoundingBox.height = -1, UU && UU(null))
        }
      }, {
        key: "getBBoxSnapshot",
        value: function() {
          return this.lastBoundingBox.width >= 0 && this.lastBoundingBox.height >= 0 ? cU({}, this.lastBoundingBox) : {
            width: 0,
            height: 0
          }
        }
      }, {
        key: "getDefaultPosition",
        value: function(UU) {
          var uU, FU, tU = this.props,
            aU = tU.layout,
            gU = tU.align,
            pU = tU.verticalAlign,
            nU = tU.margin,
            NU = tU.chartWidth,
            dU = tU.chartHeight;
          return UU && (void 0 !== UU.left && null !== UU.left || void 0 !== UU.right && null !== UU.right) || (uU = "center" === gU && "vertical" === aU ? {
            left: ((NU || 0) - this.getBBoxSnapshot().width) / 2
          } : "right" === gU ? {
            right: nU && nU.right || 0
          } : {
            left: nU && nU.left || 0
          }), UU && (void 0 !== UU.top && null !== UU.top || void 0 !== UU.bottom && null !== UU.bottom) || (FU = "middle" === pU ? {
            top: ((dU || 0) - this.getBBoxSnapshot().height) / 2
          } : "bottom" === pU ? {
            bottom: nU && nU.bottom || 0
          } : {
            top: nU && nU.top || 0
          }), cU(cU({}, uU), FU)
        }
      }, {
        key: "render",
        value: function() {
          var UU = this,
            uU = this.props,
            FU = uU.content,
            aU = uU.width,
            gU = uU.height,
            pU = uU.wrapperStyle,
            nU = uU.payloadUniqBy,
            NU = uU.payload,
            dU = cU(cU({
              position: "absolute",
              width: aU || "auto",
              height: gU || "auto"
            }, this.getDefaultPosition(pU)), pU);
          return tU.createElement("div", {
            className: "recharts-legend-wrapper",
            style: dU,
            ref: function(uU) {
              UU.wrapperNode = uU
            }
          }, function(UU, uU) {
            if (tU.isValidElement(UU)) return tU.cloneElement(UU, uU);
            if ("function" === typeof UU) return tU.createElement(UU, uU);
            uU.ref;
            var FU = IU(uU, EU);
            return tU.createElement(sU, FU)
          }(FU, cU(cU({}, this.props), {}, {
            payload: (0, PU.e)(NU, nU, kU)
          })))
        }
      }]) && zU(FU.prototype, aU), gU && zU(FU, gU), Object.defineProperty(FU, "prototype", {
        writable: !1
      }), FU;
      var FU, aU, gU
    }(tU.PureComponent);
    QU(BU, "displayName", "Legend"), QU(BU, "defaultProps", {
      iconSize: 14,
      layout: "horizontal",
      align: "center",
      verticalAlign: "bottom"
    })
  },
  6698: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => eU
    });
    var tU = FU(6704),
      aU = FU(55),
      gU = FU(6708),
      pU = FU.n(gU),
      nU = FU(6805),
      NU = FU(7070),
      dU = FU(7076);

    function AU(UU) {
      return AU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, AU(UU)
    }

    function oU(UU, uU) {
      var FU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var tU = Object.getOwnPropertySymbols(UU);
        uU && (tU = tU.filter((function(uU) {
          return Object.getOwnPropertyDescriptor(UU, uU).enumerable
        }))), FU.push.apply(FU, tU)
      }
      return FU
    }

    function WU(UU) {
      for (var uU = 1; uU < arguments.length; uU++) {
        var FU = null != arguments[uU] ? arguments[uU] : {};
        uU % 2 ? oU(Object(FU), !0).forEach((function(uU) {
          KU(UU, uU, FU[uU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(FU)) : oU(Object(FU)).forEach((function(uU) {
          Object.defineProperty(UU, uU, Object.getOwnPropertyDescriptor(FU, uU))
        }))
      }
      return UU
    }

    function KU(UU, uU, FU) {
      return (uU = function(UU) {
        var uU = function(UU, uU) {
          if ("object" != AU(UU) || !UU) return UU;
          var FU = UU[Symbol.toPrimitive];
          if (void 0 !== FU) {
            var tU = FU.call(UU, uU || "default");
            if ("object" != AU(tU)) return tU;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === uU ? String : Number)(UU)
        }(UU, "string");
        return "symbol" == AU(uU) ? uU : uU + ""
      }(uU)) in UU ? Object.defineProperty(UU, uU, {
        value: FU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[uU] = FU, UU
    }

    function xU(UU, uU) {
      return function(UU) {
        if (Array.isArray(UU)) return UU
      }(UU) || function(UU, uU) {
        var FU = null == UU ? null : "undefined" != typeof Symbol && UU[Symbol.iterator] || UU["@@iterator"];
        if (null != FU) {
          var tU, aU, gU, pU, nU = [],
            NU = !0,
            dU = !1;
          try {
            if (gU = (FU = FU.call(UU)).next, 0 === uU) {
              if (Object(FU) !== FU) return;
              NU = !1
            } else
              for (; !(NU = (tU = gU.call(FU)).done) && (nU.push(tU.value), nU.length !== uU); NU = !0);
          } catch (UU) {
            dU = !0, aU = UU
          } finally {
            try {
              if (!NU && null != FU.return && (pU = FU.return(), Object(pU) !== pU)) return
            } finally {
              if (dU) throw aU
            }
          }
          return nU
        }
      }(UU, uU) || function(UU, uU) {
        if (!UU) return;
        if ("string" === typeof UU) return LU(UU, uU);
        var FU = Object.prototype.toString.call(UU).slice(8, -1);
        "Object" === FU && UU.constructor && (FU = UU.constructor.name);
        if ("Map" === FU || "Set" === FU) return Array.from(UU);
        if ("Arguments" === FU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FU)) return LU(UU, uU)
      }(UU, uU) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function LU(UU, uU) {
      (null == uU || uU > UU.length) && (uU = UU.length);
      for (var FU = 0, tU = new Array(uU); FU < uU; FU++) tU[FU] = UU[FU];
      return tU
    }
    var eU = (0, aU.forwardRef)((function(UU, uU) {
      var FU = UU.aspect,
        gU = UU.initialDimension,
        AU = void 0 === gU ? {
          width: -1,
          height: -1
        } : gU,
        oU = UU.width,
        KU = void 0 === oU ? "100%" : oU,
        LU = UU.height,
        eU = void 0 === LU ? "100%" : LU,
        bU = UU.minWidth,
        qU = void 0 === bU ? 0 : bU,
        CU = UU.minHeight,
        vU = UU.maxHeight,
        iU = UU.children,
        sU = UU.debounce,
        GU = void 0 === sU ? 0 : sU,
        PU = UU.id,
        hU = UU.className,
        EU = UU.eC,
        yU = UU.style,
        cU = void 0 === yU ? {} : yU,
        zU = (0, aU.useRef)(null),
        JU = (0, aU.useRef)();
      JU.current = EU, (0, aU.useImperativeHandle)(uU, (function() {
        return Object.defineProperty(zU.current, "current", {
          get: function() {
            return console.warn("The usage of ref.current.current is deprecated and will no longer be supported."), zU.current
          },
          configurable: !0
        })
      }));
      var SU = xU((0, aU.useState)({
          containerWidth: AU.width,
          containerHeight: AU.height
        }), 2),
        ZU = SU[0],
        jU = SU[1],
        QU = (0, aU.useCallback)((function(UU, uU) {
          jU((function(FU) {
            var tU = Math.round(UU),
              aU = Math.round(uU);
            return FU.containerWidth === tU && FU.containerHeight === aU ? FU : {
              containerWidth: tU,
              containerHeight: aU
            }
          }))
        }), []);
      (0, aU.useEffect)((function() {
        var UU = function(UU) {
          var uU, FU = UU[0].contentRect,
            tU = FU.width,
            aU = FU.height;
          QU(tU, aU), null === (uU = JU.current) || void 0 === uU || uU.call(JU, tU, aU)
        };
        GU > 0 && (UU = pU()(UU, GU, {
          trailing: !0,
          leading: !1
        }));
        var uU = new ResizeObserver(UU),
          FU = zU.current.getBoundingClientRect(),
          tU = FU.width,
          aU = FU.height;
        return QU(tU, aU), uU.observe(zU.current),
          function() {
            uU.disconnect()
          }
      }), [QU, GU]);
      var rU = (0, aU.useMemo)((function() {
        var UU = ZU.containerWidth,
          uU = ZU.containerHeight;
        if (UU < 0 || uU < 0) return null;
        (0, NU.b)((0, nU.A)(KU) || (0, nU.A)(eU), "The width(%s) and height(%s) are both fixed numbers,\n       maybe you don't need to use a ResponsiveContainer.", KU, eU), (0, NU.b)(!FU || FU > 0, "The aspect(%s) must be greater than zero.", FU);
        var tU = (0, nU.A)(KU) ? UU : KU,
          gU = (0, nU.A)(eU) ? uU : eU;
        FU && FU > 0 && (tU ? gU = tU / FU : gU && (tU = gU * FU), vU && gU > vU && (gU = vU)), (0, NU.b)(tU > 0 || gU > 0, "The width(%s) and height(%s) of chart should be greater than 0,\n       please check the style of container, or the props width(%s) and height(%s),\n       or add a minWidth(%s) or minHeight(%s) or use aspect(%s) to control the\n       height and width.", tU, gU, KU, eU, qU, CU, FU);
        var pU = !Array.isArray(iU) && (0, dU.j)(iU.type).endsWith("Chart");
        return aU.Children.map(iU, (function(UU) {
          return aU.isValidElement(UU) ? (0, aU.cloneElement)(UU, WU({
            width: tU,
            height: gU
          }, pU ? {
            style: WU({
              height: "100%",
              width: "100%",
              maxHeight: gU,
              maxWidth: tU
            }, UU.props.style)
          } : {})) : UU
        }))
      }), [FU, iU, eU, vU, CU, qU, ZU, KU]);
      return aU.createElement("div", {
        id: PU ? "".concat(PU) : void 0,
        className: (0, tU.c)("recharts-responsive-container", hU),
        style: WU(WU({}, cU), {}, {
          width: KU,
          height: eU,
          minWidth: qU,
          minHeight: CU,
          maxHeight: vU
        }),
        ref: zU
      }, rU)
    }))
  },
  7804: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => MU
    });
    var tU = FU(55),
      aU = FU(7067),
      gU = FU.n(aU),
      pU = FU(6704),
      nU = FU(6805),
      NU = FU(7634),
      dU = FU(7076),
      AU = FU(7806);

    function oU(UU) {
      return oU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, oU(UU)
    }

    function WU(UU, uU) {
      return function(UU) {
        if (Array.isArray(UU)) return UU
      }(UU) || function(UU, uU) {
        var FU = null == UU ? null : "undefined" != typeof Symbol && UU[Symbol.iterator] || UU["@@iterator"];
        if (null != FU) {
          var tU, aU, gU, pU, nU = [],
            NU = !0,
            dU = !1;
          try {
            if (gU = (FU = FU.call(UU)).next, 0 === uU) {
              if (Object(FU) !== FU) return;
              NU = !1
            } else
              for (; !(NU = (tU = gU.call(FU)).done) && (nU.push(tU.value), nU.length !== uU); NU = !0);
          } catch (UU) {
            dU = !0, aU = UU
          } finally {
            try {
              if (!NU && null != FU.return && (pU = FU.return(), Object(pU) !== pU)) return
            } finally {
              if (dU) throw aU
            }
          }
          return nU
        }
      }(UU, uU) || function(UU, uU) {
        if (!UU) return;
        if ("string" === typeof UU) return KU(UU, uU);
        var FU = Object.prototype.toString.call(UU).slice(8, -1);
        "Object" === FU && UU.constructor && (FU = UU.constructor.name);
        if ("Map" === FU || "Set" === FU) return Array.from(UU);
        if ("Arguments" === FU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FU)) return KU(UU, uU)
      }(UU, uU) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function KU(UU, uU) {
      (null == uU || uU > UU.length) && (uU = UU.length);
      for (var FU = 0, tU = new Array(uU); FU < uU; FU++) tU[FU] = UU[FU];
      return tU
    }

    function xU(UU, uU) {
      for (var FU = 0; FU < uU.length; FU++) {
        var tU = uU[FU];
        tU.enumerable = tU.enumerable || !1, tU.configurable = !0, "value" in tU && (tU.writable = !0), Object.defineProperty(UU, LU(tU.key), tU)
      }
    }

    function LU(UU) {
      var uU = function(UU, uU) {
        if ("object" != oU(UU) || !UU) return UU;
        var FU = UU[Symbol.toPrimitive];
        if (void 0 !== FU) {
          var tU = FU.call(UU, uU || "default");
          if ("object" != oU(tU)) return tU;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === uU ? String : Number)(UU)
      }(UU, "string");
      return "symbol" == oU(uU) ? uU : uU + ""
    }
    var eU = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([*/])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,
      bU = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([+-])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,
      qU = /^px|cm|vh|vw|em|rem|%|mm|in|pt|pc|ex|ch|vmin|vmax|Q$/,
      CU = /(-?\d+(?:\.\d+)?)([a-zA-Z%]+)?/,
      vU = {
        cm: 96 / 2.54,
        mm: 96 / 25.4,
        pt: 96 / 72,
        pc: 16,
        in: 96,
        Q: 96 / 101.6,
        px: 1
      },
      iU = Object.keys(vU),
      sU = "NaN";
    var GU = function() {
      function UU(uU, FU) {
        ! function(UU, uU) {
          if (!(UU instanceof uU)) throw new TypeError("Cannot call a class as a function")
        }(this, UU), this.num = uU, this.unit = FU, this.num = uU, this.unit = FU, Number.isNaN(uU) && (this.unit = ""), "" === FU || qU.test(FU) || (this.num = NaN, this.unit = ""), iU.includes(FU) && (this.num = function(UU, uU) {
          return UU * vU[uU]
        }(uU, FU), this.unit = "px")
      }
      return uU = UU, tU = [{
        key: "parse",
        value: function(uU) {
          var FU, tU = WU(null !== (FU = CU.exec(uU)) && void 0 !== FU ? FU : [], 3),
            aU = tU[1],
            gU = tU[2];
          return new UU(parseFloat(aU), null !== gU && void 0 !== gU ? gU : "")
        }
      }], (FU = [{
        key: "add",
        value: function(uU) {
          return this.unit !== uU.unit ? new UU(NaN, "") : new UU(this.num + uU.num, this.unit)
        }
      }, {
        key: "subtract",
        value: function(uU) {
          return this.unit !== uU.unit ? new UU(NaN, "") : new UU(this.num - uU.num, this.unit)
        }
      }, {
        key: "multiply",
        value: function(uU) {
          return "" !== this.unit && "" !== uU.unit && this.unit !== uU.unit ? new UU(NaN, "") : new UU(this.num * uU.num, this.unit || uU.unit)
        }
      }, {
        key: "divide",
        value: function(uU) {
          return "" !== this.unit && "" !== uU.unit && this.unit !== uU.unit ? new UU(NaN, "") : new UU(this.num / uU.num, this.unit || uU.unit)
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
      }]) && xU(uU.prototype, FU), tU && xU(uU, tU), Object.defineProperty(uU, "prototype", {
        writable: !1
      }), uU;
      var uU, FU, tU
    }();

    function PU(UU) {
      if (UU.includes(sU)) return sU;
      for (var uU = UU; uU.includes("*") || uU.includes("/");) {
        var FU, tU = WU(null !== (FU = eU.exec(uU)) && void 0 !== FU ? FU : [], 4),
          aU = tU[1],
          gU = tU[2],
          pU = tU[3],
          nU = GU.parse(null !== aU && void 0 !== aU ? aU : ""),
          NU = GU.parse(null !== pU && void 0 !== pU ? pU : ""),
          dU = "*" === gU ? nU.multiply(NU) : nU.divide(NU);
        if (dU.isNaN()) return sU;
        uU = uU.replace(eU, dU.toString())
      }
      for (; uU.includes("+") || /.-\d+(?:\.\d+)?/.test(uU);) {
        var AU, oU = WU(null !== (AU = bU.exec(uU)) && void 0 !== AU ? AU : [], 4),
          KU = oU[1],
          xU = oU[2],
          LU = oU[3],
          qU = GU.parse(null !== KU && void 0 !== KU ? KU : ""),
          CU = GU.parse(null !== LU && void 0 !== LU ? LU : ""),
          vU = "+" === xU ? qU.add(CU) : qU.subtract(CU);
        if (vU.isNaN()) return sU;
        uU = uU.replace(bU, vU.toString())
      }
      return uU
    }
    var hU = /\(([^()]*)\)/;

    function EU(UU) {
      var uU = UU.replace(/\s+/g, "");
      return uU = function(UU) {
        for (var uU = UU; uU.includes("(");) {
          var FU = WU(hU.exec(uU), 2)[1];
          uU = uU.replace(hU, PU(FU))
        }
        return uU
      }(uU), uU = PU(uU)
    }

    function yU(UU) {
      var uU = function(UU) {
        try {
          return EU(UU)
        } catch (uU) {
          return sU
        }
      }(UU.slice(5, -1));
      return uU === sU ? "" : uU
    }
    var cU = ["x", "y", "lineHeight", "capHeight", "scaleToFit", "textAnchor", "verticalAnchor", "fill"],
      zU = ["dx", "dy", "angle", "className", "breakAll"];

    function JU() {
      return JU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var uU = 1; uU < arguments.length; uU++) {
          var FU = arguments[uU];
          for (var tU in FU) Object.prototype.hasOwnProperty.call(FU, tU) && (UU[tU] = FU[tU])
        }
        return UU
      }, JU.apply(this, arguments)
    }

    function SU(UU, uU) {
      if (null == UU) return {};
      var FU, tU, aU = function(UU, uU) {
        if (null == UU) return {};
        var FU = {};
        for (var tU in UU)
          if (Object.prototype.hasOwnProperty.call(UU, tU)) {
            if (uU.indexOf(tU) >= 0) continue;
            FU[tU] = UU[tU]
          } return FU
      }(UU, uU);
      if (Object.getOwnPropertySymbols) {
        var gU = Object.getOwnPropertySymbols(UU);
        for (tU = 0; tU < gU.length; tU++) FU = gU[tU], uU.indexOf(FU) >= 0 || Object.prototype.propertyIsEnumerable.call(UU, FU) && (aU[FU] = UU[FU])
      }
      return aU
    }

    function ZU(UU, uU) {
      return function(UU) {
        if (Array.isArray(UU)) return UU
      }(UU) || function(UU, uU) {
        var FU = null == UU ? null : "undefined" != typeof Symbol && UU[Symbol.iterator] || UU["@@iterator"];
        if (null != FU) {
          var tU, aU, gU, pU, nU = [],
            NU = !0,
            dU = !1;
          try {
            if (gU = (FU = FU.call(UU)).next, 0 === uU) {
              if (Object(FU) !== FU) return;
              NU = !1
            } else
              for (; !(NU = (tU = gU.call(FU)).done) && (nU.push(tU.value), nU.length !== uU); NU = !0);
          } catch (UU) {
            dU = !0, aU = UU
          } finally {
            try {
              if (!NU && null != FU.return && (pU = FU.return(), Object(pU) !== pU)) return
            } finally {
              if (dU) throw aU
            }
          }
          return nU
        }
      }(UU, uU) || function(UU, uU) {
        if (!UU) return;
        if ("string" === typeof UU) return jU(UU, uU);
        var FU = Object.prototype.toString.call(UU).slice(8, -1);
        "Object" === FU && UU.constructor && (FU = UU.constructor.name);
        if ("Map" === FU || "Set" === FU) return Array.from(UU);
        if ("Arguments" === FU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FU)) return jU(UU, uU)
      }(UU, uU) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function jU(UU, uU) {
      (null == uU || uU > UU.length) && (uU = UU.length);
      for (var FU = 0, tU = new Array(uU); FU < uU; FU++) tU[FU] = UU[FU];
      return tU
    }
    var QU = /[ \f\n\r\t\v\u2028\u2029]+/,
      rU = function(UU) {
        var uU = UU.children,
          FU = UU.breakAll,
          tU = UU.style;
        try {
          var aU = [];
          return gU()(uU) || (aU = FU ? uU.toString().split("") : uU.toString().split(QU)), {
            wordsWithComputedWidth: aU.map((function(UU) {
              return {
                word: UU,
                width: (0, AU.g)(UU, tU).width
              }
            })),
            spaceWidth: FU ? 0 : (0, AU.g)("\xa0", tU).width
          }
        } catch (pU) {
          return null
        }
      },
      IU = function(UU) {
        return [{
          words: gU()(UU) ? [] : UU.toString().split(QU)
        }]
      },
      kU = function(UU) {
        var uU = UU.width,
          FU = UU.scaleToFit,
          tU = UU.children,
          aU = UU.style,
          gU = UU.breakAll,
          pU = UU.maxLines;
        if ((uU || FU) && !NU.b.isSsr) {
          var dU = rU({
            breakAll: gU,
            children: tU,
            style: aU
          });
          return dU ? function(UU, uU, FU, tU, aU) {
            var gU = UU.maxLines,
              pU = UU.children,
              NU = UU.style,
              dU = UU.breakAll,
              AU = (0, nU.y)(gU),
              oU = pU,
              WU = function() {
                return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : []).reduce((function(UU, uU) {
                  var gU = uU.word,
                    pU = uU.width,
                    nU = UU[UU.length - 1];
                  if (nU && (null == tU || aU || nU.width + pU + FU < Number(tU))) nU.words.push(gU), nU.width += pU + FU;
                  else {
                    var NU = {
                      words: [gU],
                      width: pU
                    };
                    UU.push(NU)
                  }
                  return UU
                }), [])
              },
              KU = WU(uU);
            if (!AU) return KU;
            for (var xU, LU = function(UU) {
                var uU = oU.slice(0, UU),
                  FU = rU({
                    breakAll: dU,
                    style: NU,
                    children: uU + "\u2026"
                  }).wordsWithComputedWidth,
                  aU = WU(FU),
                  pU = aU.length > gU || function(UU) {
                    return UU.reduce((function(UU, uU) {
                      return UU.width > uU.width ? UU : uU
                    }))
                  }(aU).width > Number(tU);
                return [pU, aU]
              }, eU = 0, bU = oU.length - 1, qU = 0; eU <= bU && qU <= oU.length - 1;) {
              var CU = Math.floor((eU + bU) / 2),
                vU = ZU(LU(CU - 1), 2),
                iU = vU[0],
                sU = vU[1],
                GU = ZU(LU(CU), 1)[0];
              if (iU || GU || (eU = CU + 1), iU && GU && (bU = CU - 1), !iU && GU) {
                xU = sU;
                break
              }
              qU++
            }
            return xU || KU
          }({
            breakAll: gU,
            children: tU,
            maxLines: pU,
            style: aU
          }, dU.wordsWithComputedWidth, dU.spaceWidth, uU, FU) : IU(tU)
        }
        return IU(tU)
      },
      BU = "#808080",
      MU = function(UU) {
        var uU = UU.x,
          FU = void 0 === uU ? 0 : uU,
          aU = UU.y,
          gU = void 0 === aU ? 0 : aU,
          NU = UU.lineHeight,
          AU = void 0 === NU ? "1em" : NU,
          oU = UU.capHeight,
          WU = void 0 === oU ? "0.71em" : oU,
          KU = UU.scaleToFit,
          xU = void 0 !== KU && KU,
          LU = UU.textAnchor,
          eU = void 0 === LU ? "start" : LU,
          bU = UU.verticalAnchor,
          qU = void 0 === bU ? "end" : bU,
          CU = UU.fill,
          vU = void 0 === CU ? BU : CU,
          iU = SU(UU, cU),
          sU = (0, tU.useMemo)((function() {
            return kU({
              breakAll: iU.breakAll,
              children: iU.children,
              maxLines: iU.maxLines,
              scaleToFit: xU,
              style: iU.style,
              width: iU.width
            })
          }), [iU.breakAll, iU.children, iU.maxLines, xU, iU.style, iU.width]),
          GU = iU.dx,
          PU = iU.dy,
          hU = iU.angle,
          EU = iU.className,
          ZU = iU.breakAll,
          jU = SU(iU, zU);
        if (!(0, nU.w)(FU) || !(0, nU.w)(gU)) return null;
        var QU, rU = FU + ((0, nU.y)(GU) ? GU : 0),
          IU = gU + ((0, nU.y)(PU) ? PU : 0);
        switch (qU) {
          case "start":
            QU = yU("calc(".concat(WU, ")"));
            break;
          case "middle":
            QU = yU("calc(".concat((sU.length - 1) / 2, " * -").concat(AU, " + (").concat(WU, " / 2))"));
            break;
          default:
            QU = yU("calc(".concat(sU.length - 1, " * -").concat(AU, ")"))
        }
        var MU = [];
        if (xU) {
          var XU = sU[0].width,
            RU = iU.width;
          MU.push("scale(".concat(((0, nU.y)(RU) ? RU / XU : 1) / XU, ")"))
        }
        return hU && MU.push("rotate(".concat(hU, ", ").concat(rU, ", ").concat(IU, ")")), MU.length && (jU.transform = MU.join(" ")), tU.createElement("text", JU({}, (0, dU.e)(jU, !0), {
          x: rU,
          y: IU,
          className: (0, pU.c)("recharts-text", EU),
          textAnchor: eU,
          fill: vU.includes("url") ? BU : vU
        }), sU.map((function(UU, uU) {
          var FU = UU.words.join(ZU ? "" : " ");
          return tU.createElement("tspan", {
            x: rU,
            dy: 0 === uU ? QU : AU,
            key: "".concat(FU, "-").concat(uU)
          }, FU)
        })))
      }
  },
  7627: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => YU
    });
    var tU = FU(55),
      aU = FU(7165),
      gU = FU.n(aU),
      pU = FU(7067),
      nU = FU.n(pU),
      NU = FU(6704),
      dU = FU(6805);

    function AU(UU) {
      return AU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, AU(UU)
    }

    function oU() {
      return oU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var uU = 1; uU < arguments.length; uU++) {
          var FU = arguments[uU];
          for (var tU in FU) Object.prototype.hasOwnProperty.call(FU, tU) && (UU[tU] = FU[tU])
        }
        return UU
      }, oU.apply(this, arguments)
    }

    function WU(UU, uU) {
      return function(UU) {
        if (Array.isArray(UU)) return UU
      }(UU) || function(UU, uU) {
        var FU = null == UU ? null : "undefined" != typeof Symbol && UU[Symbol.iterator] || UU["@@iterator"];
        if (null != FU) {
          var tU, aU, gU, pU, nU = [],
            NU = !0,
            dU = !1;
          try {
            if (gU = (FU = FU.call(UU)).next, 0 === uU) {
              if (Object(FU) !== FU) return;
              NU = !1
            } else
              for (; !(NU = (tU = gU.call(FU)).done) && (nU.push(tU.value), nU.length !== uU); NU = !0);
          } catch (UU) {
            dU = !0, aU = UU
          } finally {
            try {
              if (!NU && null != FU.return && (pU = FU.return(), Object(pU) !== pU)) return
            } finally {
              if (dU) throw aU
            }
          }
          return nU
        }
      }(UU, uU) || function(UU, uU) {
        if (!UU) return;
        if ("string" === typeof UU) return KU(UU, uU);
        var FU = Object.prototype.toString.call(UU).slice(8, -1);
        "Object" === FU && UU.constructor && (FU = UU.constructor.name);
        if ("Map" === FU || "Set" === FU) return Array.from(UU);
        if ("Arguments" === FU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FU)) return KU(UU, uU)
      }(UU, uU) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function KU(UU, uU) {
      (null == uU || uU > UU.length) && (uU = UU.length);
      for (var FU = 0, tU = new Array(uU); FU < uU; FU++) tU[FU] = UU[FU];
      return tU
    }

    function xU(UU, uU) {
      var FU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var tU = Object.getOwnPropertySymbols(UU);
        uU && (tU = tU.filter((function(uU) {
          return Object.getOwnPropertyDescriptor(UU, uU).enumerable
        }))), FU.push.apply(FU, tU)
      }
      return FU
    }

    function LU(UU) {
      for (var uU = 1; uU < arguments.length; uU++) {
        var FU = null != arguments[uU] ? arguments[uU] : {};
        uU % 2 ? xU(Object(FU), !0).forEach((function(uU) {
          eU(UU, uU, FU[uU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(FU)) : xU(Object(FU)).forEach((function(uU) {
          Object.defineProperty(UU, uU, Object.getOwnPropertyDescriptor(FU, uU))
        }))
      }
      return UU
    }

    function eU(UU, uU, FU) {
      return (uU = function(UU) {
        var uU = function(UU, uU) {
          if ("object" != AU(UU) || !UU) return UU;
          var FU = UU[Symbol.toPrimitive];
          if (void 0 !== FU) {
            var tU = FU.call(UU, uU || "default");
            if ("object" != AU(tU)) return tU;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === uU ? String : Number)(UU)
        }(UU, "string");
        return "symbol" == AU(uU) ? uU : uU + ""
      }(uU)) in UU ? Object.defineProperty(UU, uU, {
        value: FU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[uU] = FU, UU
    }

    function bU(UU) {
      return Array.isArray(UU) && (0, dU.w)(UU[0]) && (0, dU.w)(UU[1]) ? UU.join(" ~ ") : UU
    }
    var qU = function(UU) {
      var uU = UU.separator,
        FU = void 0 === uU ? " : " : uU,
        aU = UU.contentStyle,
        pU = void 0 === aU ? {} : aU,
        AU = UU.itemStyle,
        KU = void 0 === AU ? {} : AU,
        xU = UU.labelStyle,
        eU = void 0 === xU ? {} : xU,
        qU = UU.payload,
        CU = UU.formatter,
        vU = UU.itemSorter,
        iU = UU.wrapperClassName,
        sU = UU.labelClassName,
        GU = UU.label,
        PU = UU.labelFormatter,
        hU = UU.accessibilityLayer,
        EU = void 0 !== hU && hU,
        yU = LU({
          margin: 0,
          padding: 10,
          backgroundColor: "#fff",
          border: "1px solid #ccc",
          whiteSpace: "nowrap"
        }, pU),
        cU = LU({
          margin: 0
        }, eU),
        zU = !nU()(GU),
        JU = zU ? GU : "",
        SU = (0, NU.c)("recharts-default-tooltip", iU),
        ZU = (0, NU.c)("recharts-tooltip-label", sU);
      zU && PU && void 0 !== qU && null !== qU && (JU = PU(GU, qU));
      var jU = EU ? {
        role: "status",
        "aria-live": "assertive"
      } : {};
      return tU.createElement("div", oU({
        className: SU,
        style: yU
      }, jU), tU.createElement("p", {
        className: ZU,
        style: cU
      }, tU.isValidElement(JU) ? JU : "".concat(JU)), function() {
        if (qU && qU.length) {
          var UU = (vU ? gU()(qU, vU) : qU).map((function(UU, uU) {
            if ("none" === UU.type) return null;
            var aU = LU({
                display: "block",
                paddingTop: 4,
                paddingBottom: 4,
                color: UU.color || "#000"
              }, KU),
              gU = UU.formatter || CU || bU,
              pU = UU.value,
              nU = UU.name,
              NU = pU,
              AU = nU;
            if (gU && null != NU && null != AU) {
              var oU = gU(pU, nU, UU, uU, qU);
              if (Array.isArray(oU)) {
                var xU = WU(oU, 2);
                NU = xU[0], AU = xU[1]
              } else NU = oU
            }
            return tU.createElement("li", {
              className: "recharts-tooltip-item",
              key: "tooltip-item-".concat(uU),
              style: aU
            }, (0, dU.w)(AU) ? tU.createElement("span", {
              className: "recharts-tooltip-item-name"
            }, AU) : null, (0, dU.w)(AU) ? tU.createElement("span", {
              className: "recharts-tooltip-item-separator"
            }, FU) : null, tU.createElement("span", {
              className: "recharts-tooltip-item-value"
            }, NU), tU.createElement("span", {
              className: "recharts-tooltip-item-unit"
            }, UU.unit || ""))
          }));
          return tU.createElement("ul", {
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

    function CU(UU) {
      return CU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, CU(UU)
    }

    function vU(UU, uU, FU) {
      return (uU = function(UU) {
        var uU = function(UU, uU) {
          if ("object" != CU(UU) || !UU) return UU;
          var FU = UU[Symbol.toPrimitive];
          if (void 0 !== FU) {
            var tU = FU.call(UU, uU || "default");
            if ("object" != CU(tU)) return tU;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === uU ? String : Number)(UU)
        }(UU, "string");
        return "symbol" == CU(uU) ? uU : uU + ""
      }(uU)) in UU ? Object.defineProperty(UU, uU, {
        value: FU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[uU] = FU, UU
    }
    var iU = "recharts-tooltip-wrapper",
      sU = {
        visibility: "hidden"
      };

    function GU(UU) {
      var uU = UU.coordinate,
        FU = UU.translateX,
        tU = UU.translateY;
      return (0, NU.c)(iU, vU(vU(vU(vU({}, "".concat(iU, "-right"), (0, dU.y)(FU) && uU && (0, dU.y)(uU.x) && FU >= uU.x), "".concat(iU, "-left"), (0, dU.y)(FU) && uU && (0, dU.y)(uU.x) && FU < uU.x), "".concat(iU, "-bottom"), (0, dU.y)(tU) && uU && (0, dU.y)(uU.y) && tU >= uU.y), "".concat(iU, "-top"), (0, dU.y)(tU) && uU && (0, dU.y)(uU.y) && tU < uU.y))
    }

    function PU(UU) {
      var uU = UU.allowEscapeViewBox,
        FU = UU.coordinate,
        tU = UU.key,
        aU = UU.offsetTopLeft,
        gU = UU.position,
        pU = UU.reverseDirection,
        nU = UU.tooltipDimension,
        NU = UU.viewBox,
        AU = UU.viewBoxDimension;
      if (gU && (0, dU.y)(gU[tU])) return gU[tU];
      var oU = FU[tU] - nU - aU,
        WU = FU[tU] + aU;
      return uU[tU] ? pU[tU] ? oU : WU : pU[tU] ? oU < NU[tU] ? Math.max(WU, NU[tU]) : Math.max(oU, NU[tU]) : WU + nU > NU[tU] + AU ? Math.max(oU, NU[tU]) : Math.max(WU, NU[tU])
    }

    function hU(UU) {
      return hU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, hU(UU)
    }

    function EU(UU, uU) {
      var FU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var tU = Object.getOwnPropertySymbols(UU);
        uU && (tU = tU.filter((function(uU) {
          return Object.getOwnPropertyDescriptor(UU, uU).enumerable
        }))), FU.push.apply(FU, tU)
      }
      return FU
    }

    function yU(UU) {
      for (var uU = 1; uU < arguments.length; uU++) {
        var FU = null != arguments[uU] ? arguments[uU] : {};
        uU % 2 ? EU(Object(FU), !0).forEach((function(uU) {
          jU(UU, uU, FU[uU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(FU)) : EU(Object(FU)).forEach((function(uU) {
          Object.defineProperty(UU, uU, Object.getOwnPropertyDescriptor(FU, uU))
        }))
      }
      return UU
    }

    function cU(UU, uU) {
      for (var FU = 0; FU < uU.length; FU++) {
        var tU = uU[FU];
        tU.enumerable = tU.enumerable || !1, tU.configurable = !0, "value" in tU && (tU.writable = !0), Object.defineProperty(UU, QU(tU.key), tU)
      }
    }

    function zU(UU, uU, FU) {
      return uU = SU(uU),
        function(UU, uU) {
          if (uU && ("object" === hU(uU) || "function" === typeof uU)) return uU;
          if (void 0 !== uU) throw new TypeError("Derived constructors may only return object or undefined");
          return function(UU) {
            if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return UU
          }(UU)
        }(UU, JU() ? Reflect.construct(uU, FU || [], SU(UU).constructor) : uU.apply(UU, FU))
    }

    function JU() {
      try {
        var UU = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (UU) {}
      return (JU = function() {
        return !!UU
      })()
    }

    function SU(UU) {
      return SU = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(UU) {
        return UU.__proto__ || Object.getPrototypeOf(UU)
      }, SU(UU)
    }

    function ZU(UU, uU) {
      return ZU = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(UU, uU) {
        return UU.__proto__ = uU, UU
      }, ZU(UU, uU)
    }

    function jU(UU, uU, FU) {
      return (uU = QU(uU)) in UU ? Object.defineProperty(UU, uU, {
        value: FU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[uU] = FU, UU
    }

    function QU(UU) {
      var uU = function(UU, uU) {
        if ("object" != hU(UU) || !UU) return UU;
        var FU = UU[Symbol.toPrimitive];
        if (void 0 !== FU) {
          var tU = FU.call(UU, uU || "default");
          if ("object" != hU(tU)) return tU;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === uU ? String : Number)(UU)
      }(UU, "string");
      return "symbol" == hU(uU) ? uU : uU + ""
    }
    var rU = function(UU) {
        function uU() {
          var UU;
          ! function(UU, uU) {
            if (!(UU instanceof uU)) throw new TypeError("Cannot call a class as a function")
          }(this, uU);
          for (var FU = arguments.length, tU = new Array(FU), aU = 0; aU < FU; aU++) tU[aU] = arguments[aU];
          return jU(UU = zU(this, uU, [].concat(tU)), "state", {
            dismissed: !1,
            dismissedAtCoordinate: {
              x: 0,
              y: 0
            },
            lastBoundingBox: {
              width: -1,
              height: -1
            }
          }), jU(UU, "handleKeyDown", (function(uU) {
            var FU, tU, aU, gU;
            "Escape" === uU.key && UU.setState({
              dismissed: !0,
              dismissedAtCoordinate: {
                x: null !== (FU = null === (tU = UU.props.coordinate) || void 0 === tU ? void 0 : tU.x) && void 0 !== FU ? FU : 0,
                y: null !== (aU = null === (gU = UU.props.coordinate) || void 0 === gU ? void 0 : gU.y) && void 0 !== aU ? aU : 0
              }
            })
          })), UU
        }
        return function(UU, uU) {
          if ("function" !== typeof uU && null !== uU) throw new TypeError("Super expression must either be null or a function");
          UU.prototype = Object.create(uU && uU.prototype, {
            constructor: {
              value: UU,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(UU, "prototype", {
            writable: !1
          }), uU && ZU(UU, uU)
        }(uU, UU), FU = uU, (aU = [{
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
            var UU, uU;
            this.props.active && this.updateBBox(), this.state.dismissed && ((null === (UU = this.props.coordinate) || void 0 === UU ? void 0 : UU.x) === this.state.dismissedAtCoordinate.x && (null === (uU = this.props.coordinate) || void 0 === uU ? void 0 : uU.y) === this.state.dismissedAtCoordinate.y || (this.state.dismissed = !1))
          }
        }, {
          key: "render",
          value: function() {
            var UU = this,
              uU = this.props,
              FU = uU.active,
              aU = uU.allowEscapeViewBox,
              gU = uU.animationDuration,
              pU = uU.animationEasing,
              nU = uU.children,
              NU = uU.coordinate,
              dU = uU.hasPayload,
              AU = uU.isAnimationActive,
              oU = uU.offset,
              WU = uU.position,
              KU = uU.reverseDirection,
              xU = uU.useTranslate3d,
              LU = uU.viewBox,
              eU = uU.wrapperStyle,
              bU = function(UU) {
                var uU, FU, tU = UU.allowEscapeViewBox,
                  aU = UU.coordinate,
                  gU = UU.offsetTopLeft,
                  pU = UU.position,
                  nU = UU.reverseDirection,
                  NU = UU.tooltipBox,
                  dU = UU.useTranslate3d,
                  AU = UU.viewBox;
                return {
                  cssProperties: NU.height > 0 && NU.width > 0 && aU ? function(UU) {
                    var uU = UU.translateX,
                      FU = UU.translateY;
                    return {
                      transform: UU.useTranslate3d ? "translate3d(".concat(uU, "px, ").concat(FU, "px, 0)") : "translate(".concat(uU, "px, ").concat(FU, "px)")
                    }
                  }({
                    translateX: uU = PU({
                      allowEscapeViewBox: tU,
                      coordinate: aU,
                      key: "x",
                      offsetTopLeft: gU,
                      position: pU,
                      reverseDirection: nU,
                      tooltipDimension: NU.width,
                      viewBox: AU,
                      viewBoxDimension: AU.width
                    }),
                    translateY: FU = PU({
                      allowEscapeViewBox: tU,
                      coordinate: aU,
                      key: "y",
                      offsetTopLeft: gU,
                      position: pU,
                      reverseDirection: nU,
                      tooltipDimension: NU.height,
                      viewBox: AU,
                      viewBoxDimension: AU.height
                    }),
                    useTranslate3d: dU
                  }) : sU,
                  cssClasses: GU({
                    translateX: uU,
                    translateY: FU,
                    coordinate: aU
                  })
                }
              }({
                allowEscapeViewBox: aU,
                coordinate: NU,
                offsetTopLeft: oU,
                position: WU,
                reverseDirection: KU,
                tooltipBox: this.state.lastBoundingBox,
                useTranslate3d: xU,
                viewBox: LU
              }),
              qU = bU.cssClasses,
              CU = bU.cssProperties,
              vU = yU(yU({
                transition: AU && FU ? "transform ".concat(gU, "ms ").concat(pU) : void 0
              }, CU), {}, {
                pointerEvents: "none",
                visibility: !this.state.dismissed && FU && dU ? "visible" : "hidden",
                position: "absolute",
                top: 0,
                left: 0
              }, eU);
            return tU.createElement("div", {
              tabIndex: -1,
              className: qU,
              style: vU,
              ref: function(uU) {
                UU.wrapperNode = uU
              }
            }, nU)
          }
        }]) && cU(FU.prototype, aU), gU && cU(FU, gU), Object.defineProperty(FU, "prototype", {
          writable: !1
        }), FU;
        var FU, aU, gU
      }(tU.PureComponent),
      IU = FU(7634),
      kU = FU(7641);

    function BU(UU) {
      return BU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, BU(UU)
    }

    function MU(UU, uU) {
      var FU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var tU = Object.getOwnPropertySymbols(UU);
        uU && (tU = tU.filter((function(uU) {
          return Object.getOwnPropertyDescriptor(UU, uU).enumerable
        }))), FU.push.apply(FU, tU)
      }
      return FU
    }

    function XU(UU) {
      for (var uU = 1; uU < arguments.length; uU++) {
        var FU = null != arguments[uU] ? arguments[uU] : {};
        uU % 2 ? MU(Object(FU), !0).forEach((function(uU) {
          HU(UU, uU, FU[uU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(FU)) : MU(Object(FU)).forEach((function(uU) {
          Object.defineProperty(UU, uU, Object.getOwnPropertyDescriptor(FU, uU))
        }))
      }
      return UU
    }

    function RU(UU, uU) {
      for (var FU = 0; FU < uU.length; FU++) {
        var tU = uU[FU];
        tU.enumerable = tU.enumerable || !1, tU.configurable = !0, "value" in tU && (tU.writable = !0), Object.defineProperty(UU, mU(tU.key), tU)
      }
    }

    function fU(UU, uU, FU) {
      return uU = OU(uU),
        function(UU, uU) {
          if (uU && ("object" === BU(uU) || "function" === typeof uU)) return uU;
          if (void 0 !== uU) throw new TypeError("Derived constructors may only return object or undefined");
          return function(UU) {
            if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return UU
          }(UU)
        }(UU, lU() ? Reflect.construct(uU, FU || [], OU(UU).constructor) : uU.apply(UU, FU))
    }

    function lU() {
      try {
        var UU = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (UU) {}
      return (lU = function() {
        return !!UU
      })()
    }

    function OU(UU) {
      return OU = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(UU) {
        return UU.__proto__ || Object.getPrototypeOf(UU)
      }, OU(UU)
    }

    function TU(UU, uU) {
      return TU = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(UU, uU) {
        return UU.__proto__ = uU, UU
      }, TU(UU, uU)
    }

    function HU(UU, uU, FU) {
      return (uU = mU(uU)) in UU ? Object.defineProperty(UU, uU, {
        value: FU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[uU] = FU, UU
    }

    function mU(UU) {
      var uU = function(UU, uU) {
        if ("object" != BU(UU) || !UU) return UU;
        var FU = UU[Symbol.toPrimitive];
        if (void 0 !== FU) {
          var tU = FU.call(UU, uU || "default");
          if ("object" != BU(tU)) return tU;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === uU ? String : Number)(UU)
      }(UU, "string");
      return "symbol" == BU(uU) ? uU : uU + ""
    }

    function wU(UU) {
      return UU.dataKey
    }
    var YU = function(UU) {
      function uU() {
        return function(UU, uU) {
          if (!(UU instanceof uU)) throw new TypeError("Cannot call a class as a function")
        }(this, uU), fU(this, uU, arguments)
      }
      return function(UU, uU) {
        if ("function" !== typeof uU && null !== uU) throw new TypeError("Super expression must either be null or a function");
        UU.prototype = Object.create(uU && uU.prototype, {
          constructor: {
            value: UU,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(UU, "prototype", {
          writable: !1
        }), uU && TU(UU, uU)
      }(uU, UU), FU = uU, (aU = [{
        key: "render",
        value: function() {
          var UU = this,
            uU = this.props,
            FU = uU.active,
            aU = uU.allowEscapeViewBox,
            gU = uU.animationDuration,
            pU = uU.animationEasing,
            nU = uU.content,
            NU = uU.coordinate,
            dU = uU.filterNull,
            AU = uU.isAnimationActive,
            oU = uU.offset,
            WU = uU.payload,
            KU = uU.payloadUniqBy,
            xU = uU.position,
            LU = uU.reverseDirection,
            eU = uU.useTranslate3d,
            bU = uU.viewBox,
            CU = uU.wrapperStyle,
            vU = null !== WU && void 0 !== WU ? WU : [];
          dU && vU.length && (vU = (0, kU.e)(WU.filter((function(uU) {
            return null != uU.value && (!0 !== uU.hide || UU.props.includeHidden)
          })), KU, wU));
          var iU = vU.length > 0;
          return tU.createElement(rU, {
            allowEscapeViewBox: aU,
            animationDuration: gU,
            animationEasing: pU,
            isAnimationActive: AU,
            active: FU,
            coordinate: NU,
            hasPayload: iU,
            offset: oU,
            position: xU,
            reverseDirection: LU,
            useTranslate3d: eU,
            viewBox: bU,
            wrapperStyle: CU
          }, function(UU, uU) {
            return tU.isValidElement(UU) ? tU.cloneElement(UU, uU) : "function" === typeof UU ? tU.createElement(UU, uU) : tU.createElement(qU, uU)
          }(nU, XU(XU({}, this.props), {}, {
            payload: vU
          })))
        }
      }]) && RU(FU.prototype, aU), gU && RU(FU, gU), Object.defineProperty(FU, "prototype", {
        writable: !1
      }), FU;
      var FU, aU, gU
    }(tU.PureComponent);
    HU(YU, "displayName", "Tooltip"), HU(YU, "defaultProps", {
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
      isAnimationActive: !IU.b.isSsr,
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
  7623: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => dU
    });
    var tU = FU(55),
      aU = FU(6704),
      gU = FU(7076),
      pU = ["children", "className"];

    function nU() {
      return nU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var uU = 1; uU < arguments.length; uU++) {
          var FU = arguments[uU];
          for (var tU in FU) Object.prototype.hasOwnProperty.call(FU, tU) && (UU[tU] = FU[tU])
        }
        return UU
      }, nU.apply(this, arguments)
    }

    function NU(UU, uU) {
      if (null == UU) return {};
      var FU, tU, aU = function(UU, uU) {
        if (null == UU) return {};
        var FU = {};
        for (var tU in UU)
          if (Object.prototype.hasOwnProperty.call(UU, tU)) {
            if (uU.indexOf(tU) >= 0) continue;
            FU[tU] = UU[tU]
          } return FU
      }(UU, uU);
      if (Object.getOwnPropertySymbols) {
        var gU = Object.getOwnPropertySymbols(UU);
        for (tU = 0; tU < gU.length; tU++) FU = gU[tU], uU.indexOf(FU) >= 0 || Object.prototype.propertyIsEnumerable.call(UU, FU) && (aU[FU] = UU[FU])
      }
      return aU
    }
    var dU = tU.forwardRef((function(UU, uU) {
      var FU = UU.children,
        dU = UU.className,
        AU = NU(UU, pU),
        oU = (0, aU.c)("recharts-layer", dU);
      return tU.createElement("g", nU({
        className: oU
      }, (0, gU.e)(AU, !0), {
        ref: uU
      }), FU)
    }))
  },
  7614: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => dU
    });
    var tU = FU(55),
      aU = FU(6704),
      gU = FU(7076),
      pU = ["children", "width", "height", "viewBox", "className", "style", "title", "desc"];

    function nU() {
      return nU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var uU = 1; uU < arguments.length; uU++) {
          var FU = arguments[uU];
          for (var tU in FU) Object.prototype.hasOwnProperty.call(FU, tU) && (UU[tU] = FU[tU])
        }
        return UU
      }, nU.apply(this, arguments)
    }

    function NU(UU, uU) {
      if (null == UU) return {};
      var FU, tU, aU = function(UU, uU) {
        if (null == UU) return {};
        var FU = {};
        for (var tU in UU)
          if (Object.prototype.hasOwnProperty.call(UU, tU)) {
            if (uU.indexOf(tU) >= 0) continue;
            FU[tU] = UU[tU]
          } return FU
      }(UU, uU);
      if (Object.getOwnPropertySymbols) {
        var gU = Object.getOwnPropertySymbols(UU);
        for (tU = 0; tU < gU.length; tU++) FU = gU[tU], uU.indexOf(FU) >= 0 || Object.prototype.propertyIsEnumerable.call(UU, FU) && (aU[FU] = UU[FU])
      }
      return aU
    }

    function dU(UU) {
      var uU = UU.children,
        FU = UU.width,
        dU = UU.height,
        AU = UU.viewBox,
        oU = UU.className,
        WU = UU.style,
        KU = UU.title,
        xU = UU.desc,
        LU = NU(UU, pU),
        eU = AU || {
          width: FU,
          height: dU,
          x: 0,
          y: 0
        },
        bU = (0, aU.c)("recharts-surface", oU);
      return tU.createElement("svg", nU({}, (0, gU.e)(LU, !0, "svg"), {
        className: bU,
        width: FU,
        height: dU,
        style: WU,
        viewBox: "".concat(eU.x, " ").concat(eU.y, " ").concat(eU.width, " ").concat(eU.height)
      }), tU.createElement("title", null, KU), tU.createElement("desc", null, xU), uU)
    }
  },
  8011: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => CU,
      f: () => sU,
      g: () => cU,
      j: () => yU,
      k: () => vU,
      o: () => EU,
      r: () => hU,
      s: () => iU,
      t: () => PU,
      v: () => GU
    });
    var tU = FU(55),
      aU = FU(7606),
      gU = FU(8019),
      pU = FU.n(gU),
      nU = FU(7932),
      NU = FU.n(nU),
      dU = FU(6860),
      AU = FU.n(dU)()((function(UU) {
        return {
          x: UU.left,
          y: UU.top,
          width: UU.width,
          height: UU.height
        }
      }), (function(UU) {
        return ["l", UU.left, "t", UU.top, "w", UU.width, "h", UU.height].join("")
      })),
      oU = FU(6805);
    var WU = (0, tU.createContext)(void 0),
      KU = (0, tU.createContext)(void 0),
      xU = (0, tU.createContext)(void 0),
      LU = (0, tU.createContext)({}),
      eU = (0, tU.createContext)(void 0),
      bU = (0, tU.createContext)(0),
      qU = (0, tU.createContext)(0),
      CU = function(UU) {
        var uU = UU.state,
          FU = uU.xAxisMap,
          aU = uU.yAxisMap,
          gU = uU.offset,
          pU = UU.clipPathId,
          nU = UU.children,
          NU = UU.width,
          dU = UU.height,
          oU = AU(gU);
        return tU.createElement(WU.Provider, {
          value: FU
        }, tU.createElement(KU.Provider, {
          value: aU
        }, tU.createElement(LU.Provider, {
          value: gU
        }, tU.createElement(xU.Provider, {
          value: oU
        }, tU.createElement(eU.Provider, {
          value: pU
        }, tU.createElement(bU.Provider, {
          value: dU
        }, tU.createElement(qU.Provider, {
          value: NU
        }, nU)))))))
      },
      vU = function() {
        return (0, tU.useContext)(eU)
      };
    var iU = function(UU) {
        var uU = (0, tU.useContext)(WU);
        null == uU && (0, aU.b)(!1);
        var FU = uU[UU];
        return null == FU && (0, aU.b)(!1), FU
      },
      sU = function() {
        var UU = (0, tU.useContext)(WU);
        return (0, oU.k)(UU)
      },
      GU = function() {
        var UU = (0, tU.useContext)(KU);
        return pU()(UU, (function(UU) {
          return NU()(UU.domain, Number.isFinite)
        })) || (0, oU.k)(UU)
      },
      PU = function(UU) {
        var uU = (0, tU.useContext)(KU);
        null == uU && (0, aU.b)(!1);
        var FU = uU[UU];
        return null == FU && (0, aU.b)(!1), FU
      },
      hU = function() {
        return (0, tU.useContext)(xU)
      },
      EU = function() {
        return (0, tU.useContext)(LU)
      },
      yU = function() {
        return (0, tU.useContext)(qU)
      },
      cU = function() {
        return (0, tU.useContext)(bU)
      }
  },
  8032: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => wU
    });
    var tU = FU(55);

    function aU() {}

    function gU(UU, uU, FU) {
      UU._context.bezierCurveTo((2 * UU._x0 + UU._x1) / 3, (2 * UU._y0 + UU._y1) / 3, (UU._x0 + 2 * UU._x1) / 3, (UU._y0 + 2 * UU._y1) / 3, (UU._x0 + 4 * UU._x1 + uU) / 6, (UU._y0 + 4 * UU._y1 + FU) / 6)
    }

    function pU(UU) {
      this._context = UU
    }

    function nU(UU) {
      this._context = UU
    }

    function NU(UU) {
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
            gU(this, this._x1, this._y1);
          case 2:
            this._context.lineTo(this._x1, this._y1)
        }(this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line
      },
      point: function(UU, uU) {
        switch (UU = +UU, uU = +uU, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(UU, uU) : this._context.moveTo(UU, uU);
            break;
          case 1:
            this._point = 2;
            break;
          case 2:
            this._point = 3, this._context.lineTo((5 * this._x0 + this._x1) / 6, (5 * this._y0 + this._y1) / 6);
          default:
            gU(this, UU, uU)
        }
        this._x0 = this._x1, this._x1 = UU, this._y0 = this._y1, this._y1 = uU
      }
    }, nU.prototype = {
      areaStart: aU,
      areaEnd: aU,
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
      point: function(UU, uU) {
        switch (UU = +UU, uU = +uU, this._point) {
          case 0:
            this._point = 1, this._x2 = UU, this._y2 = uU;
            break;
          case 1:
            this._point = 2, this._x3 = UU, this._y3 = uU;
            break;
          case 2:
            this._point = 3, this._x4 = UU, this._y4 = uU, this._context.moveTo((this._x0 + 4 * this._x1 + UU) / 6, (this._y0 + 4 * this._y1 + uU) / 6);
            break;
          default:
            gU(this, UU, uU)
        }
        this._x0 = this._x1, this._x1 = UU, this._y0 = this._y1, this._y1 = uU
      }
    }, NU.prototype = {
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
      point: function(UU, uU) {
        switch (UU = +UU, uU = +uU, this._point) {
          case 0:
            this._point = 1;
            break;
          case 1:
            this._point = 2;
            break;
          case 2:
            this._point = 3;
            var FU = (this._x0 + 4 * this._x1 + UU) / 6,
              tU = (this._y0 + 4 * this._y1 + uU) / 6;
            this._line ? this._context.lineTo(FU, tU) : this._context.moveTo(FU, tU);
            break;
          case 3:
            this._point = 4;
          default:
            gU(this, UU, uU)
        }
        this._x0 = this._x1, this._x1 = UU, this._y0 = this._y1, this._y1 = uU
      }
    };
    class dU {
      constructor(UU, uU) {
        this._context = UU, this._x = uU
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
      point(UU, uU) {
        switch (UU = +UU, uU = +uU, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(UU, uU) : this._context.moveTo(UU, uU);
            break;
          case 1:
            this._point = 2;
          default:
            this._x ? this._context.bezierCurveTo(this._x0 = (this._x0 + UU) / 2, this._y0, this._x0, uU, UU, uU) : this._context.bezierCurveTo(this._x0, this._y0 = (this._y0 + uU) / 2, UU, this._y0, UU, uU)
        }
        this._x0 = UU, this._y0 = uU
      }
    }

    function AU(UU) {
      this._context = UU
    }

    function oU(UU) {
      this._context = UU
    }

    function WU(UU) {
      return new oU(UU)
    }

    function KU(UU) {
      return UU < 0 ? -1 : 1
    }

    function xU(UU, uU, FU) {
      var tU = UU._x1 - UU._x0,
        aU = uU - UU._x1,
        gU = (UU._y1 - UU._y0) / (tU || aU < 0 && -0),
        pU = (FU - UU._y1) / (aU || tU < 0 && -0),
        nU = (gU * aU + pU * tU) / (tU + aU);
      return (KU(gU) + KU(pU)) * Math.min(Math.abs(gU), Math.abs(pU), .5 * Math.abs(nU)) || 0
    }

    function LU(UU, uU) {
      var FU = UU._x1 - UU._x0;
      return FU ? (3 * (UU._y1 - UU._y0) / FU - uU) / 2 : uU
    }

    function eU(UU, uU, FU) {
      var tU = UU._x0,
        aU = UU._y0,
        gU = UU._x1,
        pU = UU._y1,
        nU = (gU - tU) / 3;
      UU._context.bezierCurveTo(tU + nU, aU + nU * uU, gU - nU, pU - nU * FU, gU, pU)
    }

    function bU(UU) {
      this._context = UU
    }

    function qU(UU) {
      this._context = new CU(UU)
    }

    function CU(UU) {
      this._context = UU
    }

    function vU(UU) {
      this._context = UU
    }

    function iU(UU) {
      var uU, FU, tU = UU.length - 1,
        aU = new Array(tU),
        gU = new Array(tU),
        pU = new Array(tU);
      for (aU[0] = 0, gU[0] = 2, pU[0] = UU[0] + 2 * UU[1], uU = 1; uU < tU - 1; ++uU) aU[uU] = 1, gU[uU] = 4, pU[uU] = 4 * UU[uU] + 2 * UU[uU + 1];
      for (aU[tU - 1] = 2, gU[tU - 1] = 7, pU[tU - 1] = 8 * UU[tU - 1] + UU[tU], uU = 1; uU < tU; ++uU) FU = aU[uU] / gU[uU - 1], gU[uU] -= FU, pU[uU] -= FU * pU[uU - 1];
      for (aU[tU - 1] = pU[tU - 1] / gU[tU - 1], uU = tU - 2; uU >= 0; --uU) aU[uU] = (pU[uU] - aU[uU + 1]) / gU[uU];
      for (gU[tU - 1] = (UU[tU] + aU[tU - 1]) / 2, uU = 0; uU < tU - 1; ++uU) gU[uU] = 2 * UU[uU + 1] - aU[uU + 1];
      return [aU, gU]
    }

    function sU(UU, uU) {
      this._context = UU, this._t = uU
    }
    AU.prototype = {
      areaStart: aU,
      areaEnd: aU,
      lineStart: function() {
        this._point = 0
      },
      lineEnd: function() {
        this._point && this._context.closePath()
      },
      point: function(UU, uU) {
        UU = +UU, uU = +uU, this._point ? this._context.lineTo(UU, uU) : (this._point = 1, this._context.moveTo(UU, uU))
      }
    }, oU.prototype = {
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
      point: function(UU, uU) {
        switch (UU = +UU, uU = +uU, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(UU, uU) : this._context.moveTo(UU, uU);
            break;
          case 1:
            this._point = 2;
          default:
            this._context.lineTo(UU, uU)
        }
      }
    }, bU.prototype = {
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
            eU(this, this._t0, LU(this, this._t0))
        }(this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line
      },
      point: function(UU, uU) {
        var FU = NaN;
        if (uU = +uU, (UU = +UU) !== this._x1 || uU !== this._y1) {
          switch (this._point) {
            case 0:
              this._point = 1, this._line ? this._context.lineTo(UU, uU) : this._context.moveTo(UU, uU);
              break;
            case 1:
              this._point = 2;
              break;
            case 2:
              this._point = 3, eU(this, LU(this, FU = xU(this, UU, uU)), FU);
              break;
            default:
              eU(this, this._t0, FU = xU(this, UU, uU))
          }
          this._x0 = this._x1, this._x1 = UU, this._y0 = this._y1, this._y1 = uU, this._t0 = FU
        }
      }
    }, (qU.prototype = Object.create(bU.prototype)).point = function(UU, uU) {
      bU.prototype.point.call(this, uU, UU)
    }, CU.prototype = {
      moveTo: function(UU, uU) {
        this._context.moveTo(uU, UU)
      },
      closePath: function() {
        this._context.closePath()
      },
      lineTo: function(UU, uU) {
        this._context.lineTo(uU, UU)
      },
      bezierCurveTo: function(UU, uU, FU, tU, aU, gU) {
        this._context.bezierCurveTo(uU, UU, tU, FU, gU, aU)
      }
    }, vU.prototype = {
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
          uU = this._y,
          FU = UU.length;
        if (FU)
          if (this._line ? this._context.lineTo(UU[0], uU[0]) : this._context.moveTo(UU[0], uU[0]), 2 === FU) this._context.lineTo(UU[1], uU[1]);
          else
            for (var tU = iU(UU), aU = iU(uU), gU = 0, pU = 1; pU < FU; ++gU, ++pU) this._context.bezierCurveTo(tU[0][gU], aU[0][gU], tU[1][gU], aU[1][gU], UU[pU], uU[pU]);
        (this._line || 0 !== this._line && 1 === FU) && this._context.closePath(), this._line = 1 - this._line, this._x = this._y = null
      },
      point: function(UU, uU) {
        this._x.push(+UU), this._y.push(+uU)
      }
    }, sU.prototype = {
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
      point: function(UU, uU) {
        switch (UU = +UU, uU = +uU, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(UU, uU) : this._context.moveTo(UU, uU);
            break;
          case 1:
            this._point = 2;
          default:
            if (this._t <= 0) this._context.lineTo(this._x, uU), this._context.lineTo(UU, uU);
            else {
              var FU = this._x * (1 - this._t) + UU * this._t;
              this._context.lineTo(FU, this._y), this._context.lineTo(FU, uU)
            }
        }
        this._x = UU, this._y = uU
      }
    };
    var GU = FU(7898),
      PU = FU(7766),
      hU = FU(7775);

    function EU(UU) {
      return UU[0]
    }

    function yU(UU) {
      return UU[1]
    }

    function cU(UU, uU) {
      var FU = (0, PU.e)(!0),
        tU = null,
        aU = WU,
        gU = null,
        pU = (0, hU.e)(nU);

      function nU(nU) {
        var NU, dU, AU, oU = (nU = (0, GU.d)(nU)).length,
          WU = !1;
        for (null == tU && (gU = aU(AU = pU())), NU = 0; NU <= oU; ++NU) !(NU < oU && FU(dU = nU[NU], NU, nU)) === WU && ((WU = !WU) ? gU.lineStart() : gU.lineEnd()), WU && gU.point(+UU(dU, NU, nU), +uU(dU, NU, nU));
        if (AU) return gU = null, AU + "" || null
      }
      return UU = "function" === typeof UU ? UU : void 0 === UU ? EU : (0, PU.e)(UU), uU = "function" === typeof uU ? uU : void 0 === uU ? yU : (0, PU.e)(uU), nU.x = function(uU) {
        return arguments.length ? (UU = "function" === typeof uU ? uU : (0, PU.e)(+uU), nU) : UU
      }, nU.y = function(UU) {
        return arguments.length ? (uU = "function" === typeof UU ? UU : (0, PU.e)(+UU), nU) : uU
      }, nU.defined = function(UU) {
        return arguments.length ? (FU = "function" === typeof UU ? UU : (0, PU.e)(!!UU), nU) : FU
      }, nU.curve = function(UU) {
        return arguments.length ? (aU = UU, null != tU && (gU = aU(tU)), nU) : aU
      }, nU.context = function(UU) {
        return arguments.length ? (null == UU ? tU = gU = null : gU = aU(tU = UU), nU) : tU
      }, nU
    }

    function zU(UU, uU, FU) {
      var tU = null,
        aU = (0, PU.e)(!0),
        gU = null,
        pU = WU,
        nU = null,
        NU = (0, hU.e)(dU);

      function dU(dU) {
        var AU, oU, WU, KU, xU, LU = (dU = (0, GU.d)(dU)).length,
          eU = !1,
          bU = new Array(LU),
          qU = new Array(LU);
        for (null == gU && (nU = pU(xU = NU())), AU = 0; AU <= LU; ++AU) {
          if (!(AU < LU && aU(KU = dU[AU], AU, dU)) === eU)
            if (eU = !eU) oU = AU, nU.areaStart(), nU.lineStart();
            else {
              for (nU.lineEnd(), nU.lineStart(), WU = AU - 1; WU >= oU; --WU) nU.point(bU[WU], qU[WU]);
              nU.lineEnd(), nU.areaEnd()
            } eU && (bU[AU] = +UU(KU, AU, dU), qU[AU] = +uU(KU, AU, dU), nU.point(tU ? +tU(KU, AU, dU) : bU[AU], FU ? +FU(KU, AU, dU) : qU[AU]))
        }
        if (xU) return nU = null, xU + "" || null
      }

      function AU() {
        return cU().defined(aU).curve(pU).context(gU)
      }
      return UU = "function" === typeof UU ? UU : void 0 === UU ? EU : (0, PU.e)(+UU), uU = "function" === typeof uU ? uU : void 0 === uU ? (0, PU.e)(0) : (0, PU.e)(+uU), FU = "function" === typeof FU ? FU : void 0 === FU ? yU : (0, PU.e)(+FU), dU.x = function(uU) {
        return arguments.length ? (UU = "function" === typeof uU ? uU : (0, PU.e)(+uU), tU = null, dU) : UU
      }, dU.x0 = function(uU) {
        return arguments.length ? (UU = "function" === typeof uU ? uU : (0, PU.e)(+uU), dU) : UU
      }, dU.x1 = function(UU) {
        return arguments.length ? (tU = null == UU ? null : "function" === typeof UU ? UU : (0, PU.e)(+UU), dU) : tU
      }, dU.y = function(UU) {
        return arguments.length ? (uU = "function" === typeof UU ? UU : (0, PU.e)(+UU), FU = null, dU) : uU
      }, dU.y0 = function(UU) {
        return arguments.length ? (uU = "function" === typeof UU ? UU : (0, PU.e)(+UU), dU) : uU
      }, dU.y1 = function(UU) {
        return arguments.length ? (FU = null == UU ? null : "function" === typeof UU ? UU : (0, PU.e)(+UU), dU) : FU
      }, dU.lineX0 = dU.lineY0 = function() {
        return AU().x(UU).y(uU)
      }, dU.lineY1 = function() {
        return AU().x(UU).y(FU)
      }, dU.lineX1 = function() {
        return AU().x(tU).y(uU)
      }, dU.defined = function(UU) {
        return arguments.length ? (aU = "function" === typeof UU ? UU : (0, PU.e)(!!UU), dU) : aU
      }, dU.curve = function(UU) {
        return arguments.length ? (pU = UU, null != gU && (nU = pU(gU)), dU) : pU
      }, dU.context = function(UU) {
        return arguments.length ? (null == UU ? gU = nU = null : nU = pU(gU = UU), dU) : gU
      }, dU
    }
    var JU = FU(7715),
      SU = FU.n(JU),
      ZU = FU(6898),
      jU = FU.n(ZU),
      QU = FU(6704),
      rU = FU(7101),
      IU = FU(7076),
      kU = FU(6805);

    function BU(UU) {
      return BU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, BU(UU)
    }

    function MU() {
      return MU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var uU = 1; uU < arguments.length; uU++) {
          var FU = arguments[uU];
          for (var tU in FU) Object.prototype.hasOwnProperty.call(FU, tU) && (UU[tU] = FU[tU])
        }
        return UU
      }, MU.apply(this, arguments)
    }

    function XU(UU, uU) {
      var FU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var tU = Object.getOwnPropertySymbols(UU);
        uU && (tU = tU.filter((function(uU) {
          return Object.getOwnPropertyDescriptor(UU, uU).enumerable
        }))), FU.push.apply(FU, tU)
      }
      return FU
    }

    function RU(UU) {
      for (var uU = 1; uU < arguments.length; uU++) {
        var FU = null != arguments[uU] ? arguments[uU] : {};
        uU % 2 ? XU(Object(FU), !0).forEach((function(uU) {
          fU(UU, uU, FU[uU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(FU)) : XU(Object(FU)).forEach((function(uU) {
          Object.defineProperty(UU, uU, Object.getOwnPropertyDescriptor(FU, uU))
        }))
      }
      return UU
    }

    function fU(UU, uU, FU) {
      return (uU = function(UU) {
        var uU = function(UU, uU) {
          if ("object" != BU(UU) || !UU) return UU;
          var FU = UU[Symbol.toPrimitive];
          if (void 0 !== FU) {
            var tU = FU.call(UU, uU || "default");
            if ("object" != BU(tU)) return tU;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === uU ? String : Number)(UU)
        }(UU, "string");
        return "symbol" == BU(uU) ? uU : uU + ""
      }(uU)) in UU ? Object.defineProperty(UU, uU, {
        value: FU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[uU] = FU, UU
    }
    var lU = {
        curveBasisClosed: function(UU) {
          return new nU(UU)
        },
        curveBasisOpen: function(UU) {
          return new NU(UU)
        },
        curveBasis: function(UU) {
          return new pU(UU)
        },
        curveBumpX: function(UU) {
          return new dU(UU, !0)
        },
        curveBumpY: function(UU) {
          return new dU(UU, !1)
        },
        curveLinearClosed: function(UU) {
          return new AU(UU)
        },
        curveLinear: WU,
        curveMonotoneX: function(UU) {
          return new bU(UU)
        },
        curveMonotoneY: function(UU) {
          return new qU(UU)
        },
        curveNatural: function(UU) {
          return new vU(UU)
        },
        curveStep: function(UU) {
          return new sU(UU, .5)
        },
        curveStepAfter: function(UU) {
          return new sU(UU, 1)
        },
        curveStepBefore: function(UU) {
          return new sU(UU, 0)
        }
      },
      OU = function(UU) {
        return UU.x === +UU.x && UU.y === +UU.y
      },
      TU = function(UU) {
        return UU.x
      },
      HU = function(UU) {
        return UU.y
      },
      mU = function(UU) {
        var uU, FU = UU.type,
          tU = void 0 === FU ? "linear" : FU,
          aU = UU.points,
          gU = void 0 === aU ? [] : aU,
          pU = UU.baseLine,
          nU = UU.layout,
          NU = UU.connectNulls,
          dU = void 0 !== NU && NU,
          AU = function(UU, uU) {
            if (jU()(UU)) return UU;
            var FU = "curve".concat(SU()(UU));
            return "curveMonotone" !== FU && "curveBump" !== FU || !uU ? lU[FU] || WU : lU["".concat(FU).concat("vertical" === uU ? "Y" : "X")]
          }(tU, nU),
          oU = dU ? gU.filter((function(UU) {
            return OU(UU)
          })) : gU;
        if (Array.isArray(pU)) {
          var KU = dU ? pU.filter((function(UU) {
              return OU(UU)
            })) : pU,
            xU = oU.map((function(UU, uU) {
              return RU(RU({}, UU), {}, {
                base: KU[uU]
              })
            }));
          return (uU = "vertical" === nU ? zU().y(HU).x1(TU).x0((function(UU) {
            return UU.base.x
          })) : zU().x(TU).y1(HU).y0((function(UU) {
            return UU.base.y
          }))).defined(OU).curve(AU), uU(xU)
        }
        return (uU = "vertical" === nU && (0, kU.y)(pU) ? zU().y(HU).x1(TU).x0(pU) : (0, kU.y)(pU) ? zU().x(TU).y1(HU).y0(pU) : cU().x(TU).y(HU)).defined(OU).curve(AU), uU(oU)
      },
      wU = function(UU) {
        var uU = UU.className,
          FU = UU.points,
          aU = UU.path,
          gU = UU.pathRef;
        if ((!FU || !FU.length) && !aU) return null;
        var pU = FU && FU.length ? mU(UU) : aU;
        return tU.createElement("path", MU({}, (0, IU.e)(UU, !1), (0, rU.i)(UU), {
          className: (0, QU.c)("recharts-curve", uU),
          d: pU,
          ref: gU
        }))
      }
  },
  7783: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => NU
    });
    var tU = FU(55),
      aU = FU(6704),
      gU = FU(7101),
      pU = FU(7076);

    function nU() {
      return nU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var uU = 1; uU < arguments.length; uU++) {
          var FU = arguments[uU];
          for (var tU in FU) Object.prototype.hasOwnProperty.call(FU, tU) && (UU[tU] = FU[tU])
        }
        return UU
      }, nU.apply(this, arguments)
    }
    var NU = function(UU) {
      var uU = UU.cx,
        FU = UU.cy,
        NU = UU.r,
        dU = UU.className,
        AU = (0, aU.c)("recharts-dot", dU);
      return uU === +uU && FU === +FU && NU === +NU ? tU.createElement("circle", nU({}, (0, pU.e)(UU, !1), (0, gU.i)(UU), {
        className: AU,
        cx: uU,
        cy: FU,
        r: NU
      })) : null
    }
  },
  7791: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => bU,
      g: () => LU
    });
    var tU = FU(55),
      aU = FU(6704),
      gU = FU(7799),
      pU = FU(7076);

    function nU(UU) {
      return nU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, nU(UU)
    }

    function NU() {
      return NU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var uU = 1; uU < arguments.length; uU++) {
          var FU = arguments[uU];
          for (var tU in FU) Object.prototype.hasOwnProperty.call(FU, tU) && (UU[tU] = FU[tU])
        }
        return UU
      }, NU.apply(this, arguments)
    }

    function dU(UU, uU) {
      return function(UU) {
        if (Array.isArray(UU)) return UU
      }(UU) || function(UU, uU) {
        var FU = null == UU ? null : "undefined" != typeof Symbol && UU[Symbol.iterator] || UU["@@iterator"];
        if (null != FU) {
          var tU, aU, gU, pU, nU = [],
            NU = !0,
            dU = !1;
          try {
            if (gU = (FU = FU.call(UU)).next, 0 === uU) {
              if (Object(FU) !== FU) return;
              NU = !1
            } else
              for (; !(NU = (tU = gU.call(FU)).done) && (nU.push(tU.value), nU.length !== uU); NU = !0);
          } catch (UU) {
            dU = !0, aU = UU
          } finally {
            try {
              if (!NU && null != FU.return && (pU = FU.return(), Object(pU) !== pU)) return
            } finally {
              if (dU) throw aU
            }
          }
          return nU
        }
      }(UU, uU) || function(UU, uU) {
        if (!UU) return;
        if ("string" === typeof UU) return AU(UU, uU);
        var FU = Object.prototype.toString.call(UU).slice(8, -1);
        "Object" === FU && UU.constructor && (FU = UU.constructor.name);
        if ("Map" === FU || "Set" === FU) return Array.from(UU);
        if ("Arguments" === FU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FU)) return AU(UU, uU)
      }(UU, uU) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function AU(UU, uU) {
      (null == uU || uU > UU.length) && (uU = UU.length);
      for (var FU = 0, tU = new Array(uU); FU < uU; FU++) tU[FU] = UU[FU];
      return tU
    }

    function oU(UU, uU) {
      var FU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var tU = Object.getOwnPropertySymbols(UU);
        uU && (tU = tU.filter((function(uU) {
          return Object.getOwnPropertyDescriptor(UU, uU).enumerable
        }))), FU.push.apply(FU, tU)
      }
      return FU
    }

    function WU(UU) {
      for (var uU = 1; uU < arguments.length; uU++) {
        var FU = null != arguments[uU] ? arguments[uU] : {};
        uU % 2 ? oU(Object(FU), !0).forEach((function(uU) {
          KU(UU, uU, FU[uU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(FU)) : oU(Object(FU)).forEach((function(uU) {
          Object.defineProperty(UU, uU, Object.getOwnPropertyDescriptor(FU, uU))
        }))
      }
      return UU
    }

    function KU(UU, uU, FU) {
      return (uU = function(UU) {
        var uU = function(UU, uU) {
          if ("object" != nU(UU) || !UU) return UU;
          var FU = UU[Symbol.toPrimitive];
          if (void 0 !== FU) {
            var tU = FU.call(UU, uU || "default");
            if ("object" != nU(tU)) return tU;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === uU ? String : Number)(UU)
        }(UU, "string");
        return "symbol" == nU(uU) ? uU : uU + ""
      }(uU)) in UU ? Object.defineProperty(UU, uU, {
        value: FU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[uU] = FU, UU
    }
    var xU = function(UU, uU, FU, tU, aU) {
        var gU, pU = Math.min(Math.abs(FU) / 2, Math.abs(tU) / 2),
          nU = tU >= 0 ? 1 : -1,
          NU = FU >= 0 ? 1 : -1,
          dU = tU >= 0 && FU >= 0 || tU < 0 && FU < 0 ? 1 : 0;
        if (pU > 0 && aU instanceof Array) {
          for (var AU = [0, 0, 0, 0], oU = 0; oU < 4; oU++) AU[oU] = aU[oU] > pU ? pU : aU[oU];
          gU = "M".concat(UU, ",").concat(uU + nU * AU[0]), AU[0] > 0 && (gU += "A ".concat(AU[0], ",").concat(AU[0], ",0,0,").concat(dU, ",").concat(UU + NU * AU[0], ",").concat(uU)), gU += "L ".concat(UU + FU - NU * AU[1], ",").concat(uU), AU[1] > 0 && (gU += "A ".concat(AU[1], ",").concat(AU[1], ",0,0,").concat(dU, ",\n        ").concat(UU + FU, ",").concat(uU + nU * AU[1])), gU += "L ".concat(UU + FU, ",").concat(uU + tU - nU * AU[2]), AU[2] > 0 && (gU += "A ".concat(AU[2], ",").concat(AU[2], ",0,0,").concat(dU, ",\n        ").concat(UU + FU - NU * AU[2], ",").concat(uU + tU)), gU += "L ".concat(UU + NU * AU[3], ",").concat(uU + tU), AU[3] > 0 && (gU += "A ".concat(AU[3], ",").concat(AU[3], ",0,0,").concat(dU, ",\n        ").concat(UU, ",").concat(uU + tU - nU * AU[3])), gU += "Z"
        } else if (pU > 0 && aU === +aU && aU > 0) {
          var WU = Math.min(pU, aU);
          gU = "M ".concat(UU, ",").concat(uU + nU * WU, "\n            A ").concat(WU, ",").concat(WU, ",0,0,").concat(dU, ",").concat(UU + NU * WU, ",").concat(uU, "\n            L ").concat(UU + FU - NU * WU, ",").concat(uU, "\n            A ").concat(WU, ",").concat(WU, ",0,0,").concat(dU, ",").concat(UU + FU, ",").concat(uU + nU * WU, "\n            L ").concat(UU + FU, ",").concat(uU + tU - nU * WU, "\n            A ").concat(WU, ",").concat(WU, ",0,0,").concat(dU, ",").concat(UU + FU - NU * WU, ",").concat(uU + tU, "\n            L ").concat(UU + NU * WU, ",").concat(uU + tU, "\n            A ").concat(WU, ",").concat(WU, ",0,0,").concat(dU, ",").concat(UU, ",").concat(uU + tU - nU * WU, " Z")
        } else gU = "M ".concat(UU, ",").concat(uU, " h ").concat(FU, " v ").concat(tU, " h ").concat(-FU, " Z");
        return gU
      },
      LU = function(UU, uU) {
        if (!UU || !uU) return !1;
        var FU = UU.x,
          tU = UU.y,
          aU = uU.x,
          gU = uU.y,
          pU = uU.width,
          nU = uU.height;
        if (Math.abs(pU) > 0 && Math.abs(nU) > 0) {
          var NU = Math.min(aU, aU + pU),
            dU = Math.max(aU, aU + pU),
            AU = Math.min(gU, gU + nU),
            oU = Math.max(gU, gU + nU);
          return FU >= NU && FU <= dU && tU >= AU && tU <= oU
        }
        return !1
      },
      eU = {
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
      bU = function(UU) {
        var uU = WU(WU({}, eU), UU),
          FU = (0, tU.useRef)(),
          nU = dU((0, tU.useState)(-1), 2),
          AU = nU[0],
          oU = nU[1];
        (0, tU.useEffect)((function() {
          if (FU.current && FU.current.getTotalLength) try {
            var UU = FU.current.getTotalLength();
            UU && oU(UU)
          } catch (uU) {}
        }), []);
        var KU = uU.x,
          LU = uU.y,
          bU = uU.width,
          qU = uU.height,
          CU = uU.radius,
          vU = uU.className,
          iU = uU.animationEasing,
          sU = uU.animationDuration,
          GU = uU.animationBegin,
          PU = uU.isAnimationActive,
          hU = uU.isUpdateAnimationActive;
        if (KU !== +KU || LU !== +LU || bU !== +bU || qU !== +qU || 0 === bU || 0 === qU) return null;
        var EU = (0, aU.c)("recharts-rectangle", vU);
        return hU ? tU.createElement(gU.e, {
          canBegin: AU > 0,
          from: {
            width: bU,
            height: qU,
            x: KU,
            y: LU
          },
          to: {
            width: bU,
            height: qU,
            x: KU,
            y: LU
          },
          duration: sU,
          animationEasing: iU,
          isActive: hU
        }, (function(UU) {
          var aU = UU.width,
            nU = UU.height,
            dU = UU.x,
            oU = UU.y;
          return tU.createElement(gU.e, {
            canBegin: AU > 0,
            from: "0px ".concat(-1 === AU ? 1 : AU, "px"),
            to: "".concat(AU, "px 0px"),
            attributeName: "strokeDasharray",
            co: GU,
            duration: sU,
            isActive: PU,
            easing: iU
          }, tU.createElement("path", NU({}, (0, pU.e)(uU, !0), {
            className: EU,
            d: xU(dU, oU, aU, nU, CU),
            ref: FU
          })))
        })) : tU.createElement("path", NU({}, (0, pU.e)(uU, !0), {
          className: EU,
          d: xU(KU, LU, bU, qU, CU)
        }))
      }
  },
  7991: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => eU
    });
    var tU = FU(55),
      aU = FU(6704),
      gU = FU(7076),
      pU = FU(7907),
      nU = FU(6805);

    function NU(UU) {
      return NU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, NU(UU)
    }

    function dU() {
      return dU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var uU = 1; uU < arguments.length; uU++) {
          var FU = arguments[uU];
          for (var tU in FU) Object.prototype.hasOwnProperty.call(FU, tU) && (UU[tU] = FU[tU])
        }
        return UU
      }, dU.apply(this, arguments)
    }

    function AU(UU, uU) {
      var FU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var tU = Object.getOwnPropertySymbols(UU);
        uU && (tU = tU.filter((function(uU) {
          return Object.getOwnPropertyDescriptor(UU, uU).enumerable
        }))), FU.push.apply(FU, tU)
      }
      return FU
    }

    function oU(UU) {
      for (var uU = 1; uU < arguments.length; uU++) {
        var FU = null != arguments[uU] ? arguments[uU] : {};
        uU % 2 ? AU(Object(FU), !0).forEach((function(uU) {
          WU(UU, uU, FU[uU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(FU)) : AU(Object(FU)).forEach((function(uU) {
          Object.defineProperty(UU, uU, Object.getOwnPropertyDescriptor(FU, uU))
        }))
      }
      return UU
    }

    function WU(UU, uU, FU) {
      return (uU = function(UU) {
        var uU = function(UU, uU) {
          if ("object" != NU(UU) || !UU) return UU;
          var FU = UU[Symbol.toPrimitive];
          if (void 0 !== FU) {
            var tU = FU.call(UU, uU || "default");
            if ("object" != NU(tU)) return tU;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === uU ? String : Number)(UU)
        }(UU, "string");
        return "symbol" == NU(uU) ? uU : uU + ""
      }(uU)) in UU ? Object.defineProperty(UU, uU, {
        value: FU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[uU] = FU, UU
    }
    var KU = function(UU) {
        var uU = UU.cx,
          FU = UU.cy,
          tU = UU.radius,
          aU = UU.angle,
          gU = UU.sign,
          nU = UU.isExternal,
          NU = UU.cornerRadius,
          dU = UU.cornerIsExternal,
          AU = NU * (nU ? 1 : -1) + tU,
          oU = Math.asin(NU / AU) / pU.b,
          WU = dU ? aU : aU + gU * oU,
          KU = dU ? aU - gU * oU : aU;
        return {
          center: (0, pU.i)(uU, FU, AU, WU),
          circleTangency: (0, pU.i)(uU, FU, tU, WU),
          lineTangency: (0, pU.i)(uU, FU, AU * Math.cos(oU * pU.b), KU),
          Ko: oU
        }
      },
      xU = function(UU) {
        var uU = UU.cx,
          FU = UU.cy,
          tU = UU.innerRadius,
          aU = UU.outerRadius,
          gU = UU.startAngle,
          NU = function(UU, uU) {
            return (0, nU.E)(uU - UU) * Math.min(Math.abs(uU - UU), 359.999)
          }(gU, UU.endAngle),
          dU = gU + NU,
          AU = (0, pU.i)(uU, FU, aU, gU),
          oU = (0, pU.i)(uU, FU, aU, dU),
          WU = "M ".concat(AU.x, ",").concat(AU.y, "\n    A ").concat(aU, ",").concat(aU, ",0,\n    ").concat(+(Math.abs(NU) > 180), ",").concat(+(gU > dU), ",\n    ").concat(oU.x, ",").concat(oU.y, "\n  ");
        if (tU > 0) {
          var KU = (0, pU.i)(uU, FU, tU, gU),
            xU = (0, pU.i)(uU, FU, tU, dU);
          WU += "L ".concat(xU.x, ",").concat(xU.y, "\n            A ").concat(tU, ",").concat(tU, ",0,\n            ").concat(+(Math.abs(NU) > 180), ",").concat(+(gU <= dU), ",\n            ").concat(KU.x, ",").concat(KU.y, " Z")
        } else WU += "L ".concat(uU, ",").concat(FU, " Z");
        return WU
      },
      LU = {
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
      eU = function(UU) {
        var uU = oU(oU({}, LU), UU),
          FU = uU.cx,
          pU = uU.cy,
          NU = uU.innerRadius,
          AU = uU.outerRadius,
          WU = uU.cornerRadius,
          eU = uU.forceCornerRadius,
          bU = uU.cornerIsExternal,
          qU = uU.startAngle,
          CU = uU.endAngle,
          vU = uU.className;
        if (AU < NU || qU === CU) return null;
        var iU, sU = (0, aU.c)("recharts-sector", vU),
          GU = AU - NU,
          PU = (0, nU.m)(WU, GU, 0, !0);
        return iU = PU > 0 && Math.abs(qU - CU) < 360 ? function(UU) {
          var uU = UU.cx,
            FU = UU.cy,
            tU = UU.innerRadius,
            aU = UU.outerRadius,
            gU = UU.cornerRadius,
            pU = UU.forceCornerRadius,
            NU = UU.cornerIsExternal,
            dU = UU.startAngle,
            AU = UU.endAngle,
            oU = (0, nU.E)(AU - dU),
            WU = KU({
              cx: uU,
              cy: FU,
              radius: aU,
              angle: dU,
              sign: oU,
              cornerRadius: gU,
              cornerIsExternal: NU
            }),
            LU = WU.circleTangency,
            eU = WU.lineTangency,
            bU = WU.Ko,
            qU = KU({
              cx: uU,
              cy: FU,
              radius: aU,
              angle: AU,
              sign: -oU,
              cornerRadius: gU,
              cornerIsExternal: NU
            }),
            CU = qU.circleTangency,
            vU = qU.lineTangency,
            iU = qU.Ko,
            sU = NU ? Math.abs(dU - AU) : Math.abs(dU - AU) - bU - iU;
          if (sU < 0) return pU ? "M ".concat(eU.x, ",").concat(eU.y, "\n        a").concat(gU, ",").concat(gU, ",0,0,1,").concat(2 * gU, ",0\n        a").concat(gU, ",").concat(gU, ",0,0,1,").concat(2 * -gU, ",0\n      ") : xU({
            cx: uU,
            cy: FU,
            innerRadius: tU,
            outerRadius: aU,
            startAngle: dU,
            endAngle: AU
          });
          var GU = "M ".concat(eU.x, ",").concat(eU.y, "\n    A").concat(gU, ",").concat(gU, ",0,0,").concat(+(oU < 0), ",").concat(LU.x, ",").concat(LU.y, "\n    A").concat(aU, ",").concat(aU, ",0,").concat(+(sU > 180), ",").concat(+(oU < 0), ",").concat(CU.x, ",").concat(CU.y, "\n    A").concat(gU, ",").concat(gU, ",0,0,").concat(+(oU < 0), ",").concat(vU.x, ",").concat(vU.y, "\n  ");
          if (tU > 0) {
            var PU = KU({
                cx: uU,
                cy: FU,
                radius: tU,
                angle: dU,
                sign: oU,
                isExternal: !0,
                cornerRadius: gU,
                cornerIsExternal: NU
              }),
              hU = PU.circleTangency,
              EU = PU.lineTangency,
              yU = PU.Ko,
              cU = KU({
                cx: uU,
                cy: FU,
                radius: tU,
                angle: AU,
                sign: -oU,
                isExternal: !0,
                cornerRadius: gU,
                cornerIsExternal: NU
              }),
              zU = cU.circleTangency,
              JU = cU.lineTangency,
              SU = cU.Ko,
              ZU = NU ? Math.abs(dU - AU) : Math.abs(dU - AU) - yU - SU;
            if (ZU < 0 && 0 === gU) return "".concat(GU, "L").concat(uU, ",").concat(FU, "Z");
            GU += "L".concat(JU.x, ",").concat(JU.y, "\n      A").concat(gU, ",").concat(gU, ",0,0,").concat(+(oU < 0), ",").concat(zU.x, ",").concat(zU.y, "\n      A").concat(tU, ",").concat(tU, ",0,").concat(+(ZU > 180), ",").concat(+(oU > 0), ",").concat(hU.x, ",").concat(hU.y, "\n      A").concat(gU, ",").concat(gU, ",0,0,").concat(+(oU < 0), ",").concat(EU.x, ",").concat(EU.y, "Z")
          } else GU += "L".concat(uU, ",").concat(FU, "Z");
          return GU
        }({
          cx: FU,
          cy: pU,
          innerRadius: NU,
          outerRadius: AU,
          cornerRadius: Math.min(PU, GU / 2),
          forceCornerRadius: eU,
          cornerIsExternal: bU,
          startAngle: qU,
          endAngle: CU
        }) : xU({
          cx: FU,
          cy: pU,
          innerRadius: NU,
          outerRadius: AU,
          startAngle: qU,
          endAngle: CU
        }), tU.createElement("path", dU({}, (0, gU.e)(uU, !0), {
          className: sU,
          d: iU,
          role: "img"
        }))
      }
  },
  7711: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => RU
    });
    var tU = FU(55),
      aU = FU(7715),
      gU = FU.n(aU);
    Math.abs, Math.atan2;
    const pU = Math.cos,
      nU = (Math.max, Math.min, Math.sin),
      NU = Math.sqrt,
      dU = Math.PI,
      AU = 2 * dU;
    const oU = {
        draw(UU, uU) {
          const FU = NU(uU / dU);
          UU.moveTo(FU, 0), UU.arc(0, 0, FU, 0, AU)
        }
      },
      WU = {
        draw(UU, uU) {
          const FU = NU(uU / 5) / 2;
          UU.moveTo(-3 * FU, -FU), UU.lineTo(-FU, -FU), UU.lineTo(-FU, -3 * FU), UU.lineTo(FU, -3 * FU), UU.lineTo(FU, -FU), UU.lineTo(3 * FU, -FU), UU.lineTo(3 * FU, FU), UU.lineTo(FU, FU), UU.lineTo(FU, 3 * FU), UU.lineTo(-FU, 3 * FU), UU.lineTo(-FU, FU), UU.lineTo(-3 * FU, FU), UU.closePath()
        }
      },
      KU = NU(1 / 3),
      xU = 2 * KU,
      LU = {
        draw(UU, uU) {
          const FU = NU(uU / xU),
            tU = FU * KU;
          UU.moveTo(0, -FU), UU.lineTo(tU, 0), UU.lineTo(0, FU), UU.lineTo(-tU, 0), UU.closePath()
        }
      },
      eU = {
        draw(UU, uU) {
          const FU = NU(uU),
            tU = -FU / 2;
          UU.rect(tU, tU, FU, FU)
        }
      },
      bU = nU(dU / 10) / nU(7 * dU / 10),
      qU = nU(AU / 10) * bU,
      CU = -pU(AU / 10) * bU,
      vU = {
        draw(UU, uU) {
          const FU = NU(.8908130915292852 * uU),
            tU = qU * FU,
            aU = CU * FU;
          UU.moveTo(0, -FU), UU.lineTo(tU, aU);
          for (let gU = 1; gU < 5; ++gU) {
            const uU = AU * gU / 5,
              NU = pU(uU),
              dU = nU(uU);
            UU.lineTo(dU * FU, -NU * FU), UU.lineTo(NU * tU - dU * aU, dU * tU + NU * aU)
          }
          UU.closePath()
        }
      },
      iU = NU(3),
      sU = {
        draw(UU, uU) {
          const FU = -NU(uU / (3 * iU));
          UU.moveTo(0, 2 * FU), UU.lineTo(-iU * FU, -FU), UU.lineTo(iU * FU, -FU), UU.closePath()
        }
      },
      GU = -.5,
      PU = NU(3) / 2,
      hU = 1 / NU(12),
      EU = 3 * (hU / 2 + 1),
      yU = {
        draw(UU, uU) {
          const FU = NU(uU / EU),
            tU = FU / 2,
            aU = FU * hU,
            gU = tU,
            pU = FU * hU + FU,
            nU = -gU,
            dU = pU;
          UU.moveTo(tU, aU), UU.lineTo(gU, pU), UU.lineTo(nU, dU), UU.lineTo(GU * tU - PU * aU, PU * tU + GU * aU), UU.lineTo(GU * gU - PU * pU, PU * gU + GU * pU), UU.lineTo(GU * nU - PU * dU, PU * nU + GU * dU), UU.lineTo(GU * tU + PU * aU, GU * aU - PU * tU), UU.lineTo(GU * gU + PU * pU, GU * pU - PU * gU), UU.lineTo(GU * nU + PU * dU, GU * dU - PU * nU), UU.closePath()
        }
      };
    var cU = FU(7766),
      zU = FU(7775);
    NU(3), NU(3);
    var JU = FU(6704),
      SU = FU(7076);

    function ZU(UU) {
      return ZU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, ZU(UU)
    }
    var jU = ["type", "size", "sizeType"];

    function QU() {
      return QU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var uU = 1; uU < arguments.length; uU++) {
          var FU = arguments[uU];
          for (var tU in FU) Object.prototype.hasOwnProperty.call(FU, tU) && (UU[tU] = FU[tU])
        }
        return UU
      }, QU.apply(this, arguments)
    }

    function rU(UU, uU) {
      var FU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var tU = Object.getOwnPropertySymbols(UU);
        uU && (tU = tU.filter((function(uU) {
          return Object.getOwnPropertyDescriptor(UU, uU).enumerable
        }))), FU.push.apply(FU, tU)
      }
      return FU
    }

    function IU(UU) {
      for (var uU = 1; uU < arguments.length; uU++) {
        var FU = null != arguments[uU] ? arguments[uU] : {};
        uU % 2 ? rU(Object(FU), !0).forEach((function(uU) {
          kU(UU, uU, FU[uU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(FU)) : rU(Object(FU)).forEach((function(uU) {
          Object.defineProperty(UU, uU, Object.getOwnPropertyDescriptor(FU, uU))
        }))
      }
      return UU
    }

    function kU(UU, uU, FU) {
      return (uU = function(UU) {
        var uU = function(UU, uU) {
          if ("object" != ZU(UU) || !UU) return UU;
          var FU = UU[Symbol.toPrimitive];
          if (void 0 !== FU) {
            var tU = FU.call(UU, uU || "default");
            if ("object" != ZU(tU)) return tU;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === uU ? String : Number)(UU)
        }(UU, "string");
        return "symbol" == ZU(uU) ? uU : uU + ""
      }(uU)) in UU ? Object.defineProperty(UU, uU, {
        value: FU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[uU] = FU, UU
    }

    function BU(UU, uU) {
      if (null == UU) return {};
      var FU, tU, aU = function(UU, uU) {
        if (null == UU) return {};
        var FU = {};
        for (var tU in UU)
          if (Object.prototype.hasOwnProperty.call(UU, tU)) {
            if (uU.indexOf(tU) >= 0) continue;
            FU[tU] = UU[tU]
          } return FU
      }(UU, uU);
      if (Object.getOwnPropertySymbols) {
        var gU = Object.getOwnPropertySymbols(UU);
        for (tU = 0; tU < gU.length; tU++) FU = gU[tU], uU.indexOf(FU) >= 0 || Object.prototype.propertyIsEnumerable.call(UU, FU) && (aU[FU] = UU[FU])
      }
      return aU
    }
    var MU = {
        symbolCircle: oU,
        symbolCross: WU,
        symbolDiamond: LU,
        symbolSquare: eU,
        symbolStar: vU,
        symbolTriangle: sU,
        symbolWye: yU
      },
      XU = Math.PI / 180,
      RU = function(UU) {
        var uU = UU.type,
          FU = void 0 === uU ? "circle" : uU,
          aU = UU.size,
          pU = void 0 === aU ? 64 : aU,
          nU = UU.sizeType,
          NU = void 0 === nU ? "area" : nU,
          dU = IU(IU({}, BU(UU, jU)), {}, {
            type: FU,
            size: pU,
            sizeType: NU
          }),
          AU = dU.className,
          WU = dU.cx,
          KU = dU.cy,
          xU = (0, SU.e)(dU, !0);
        return WU === +WU && KU === +KU && pU === +pU ? tU.createElement("path", QU({}, xU, {
          className: (0, JU.c)("recharts-symbols", AU),
          transform: "translate(".concat(WU, ", ").concat(KU, ")"),
          d: function() {
            var UU = function(UU) {
                var uU = "symbol".concat(gU()(UU));
                return MU[uU] || oU
              }(FU),
              uU = function(UU, uU) {
                let FU = null,
                  tU = (0, zU.e)(aU);

                function aU() {
                  let aU;
                  if (FU || (FU = aU = tU()), UU.apply(this, arguments).draw(FU, +uU.apply(this, arguments)), aU) return FU = null, aU + "" || null
                }
                return UU = "function" === typeof UU ? UU : (0, cU.e)(UU || oU), uU = "function" === typeof uU ? uU : (0, cU.e)(void 0 === uU ? 64 : +uU), aU.type = function(uU) {
                  return arguments.length ? (UU = "function" === typeof uU ? uU : (0, cU.e)(uU), aU) : UU
                }, aU.size = function(UU) {
                  return arguments.length ? (uU = "function" === typeof UU ? UU : (0, cU.e)(+UU), aU) : uU
                }, aU.context = function(UU) {
                  return arguments.length ? (FU = null == UU ? null : UU, aU) : FU
                }, aU
              }().type(UU).size(function(UU, uU, FU) {
                if ("area" === uU) return UU;
                switch (FU) {
                  case "cross":
                    return 5 * UU * UU / 9;
                  case "diamond":
                    return .5 * UU * UU / Math.sqrt(3);
                  case "square":
                    return UU * UU;
                  case "star":
                    var tU = 18 * XU;
                    return 1.25 * UU * UU * (Math.tan(tU) - Math.tan(2 * tU) * Math.pow(Math.tan(tU), 2));
                  case "triangle":
                    return Math.sqrt(3) * UU * UU / 4;
                  case "wye":
                    return (21 - 10 * Math.sqrt(3)) * UU * UU / 8;
                  default:
                    return Math.PI * UU * UU / 4
                }
              }(pU, NU, FU));
            return uU()
          }()
        })) : null
      };
    RU.registerSymbol = function(UU, uU) {
      MU["symbol".concat(gU()(UU))] = uU
    }
  },
  7961: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => kU,
      f: () => OU,
      i: () => BU,
      k: () => MU,
      l: () => XU
    });
    var tU = FU(55),
      aU = FU(6898),
      gU = FU.n(aU),
      pU = FU(7969),
      nU = FU.n(pU),
      NU = FU(7983),
      dU = FU.n(NU),
      AU = FU(7876),
      oU = FU.n(AU),
      WU = FU(7791),
      KU = FU(6704),
      xU = FU(7799),
      LU = FU(7076);

    function eU(UU) {
      return eU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, eU(UU)
    }

    function bU() {
      return bU = Object.assign ? Object.assign.bind() : function(UU) {
        for (var uU = 1; uU < arguments.length; uU++) {
          var FU = arguments[uU];
          for (var tU in FU) Object.prototype.hasOwnProperty.call(FU, tU) && (UU[tU] = FU[tU])
        }
        return UU
      }, bU.apply(this, arguments)
    }

    function qU(UU, uU) {
      return function(UU) {
        if (Array.isArray(UU)) return UU
      }(UU) || function(UU, uU) {
        var FU = null == UU ? null : "undefined" != typeof Symbol && UU[Symbol.iterator] || UU["@@iterator"];
        if (null != FU) {
          var tU, aU, gU, pU, nU = [],
            NU = !0,
            dU = !1;
          try {
            if (gU = (FU = FU.call(UU)).next, 0 === uU) {
              if (Object(FU) !== FU) return;
              NU = !1
            } else
              for (; !(NU = (tU = gU.call(FU)).done) && (nU.push(tU.value), nU.length !== uU); NU = !0);
          } catch (UU) {
            dU = !0, aU = UU
          } finally {
            try {
              if (!NU && null != FU.return && (pU = FU.return(), Object(pU) !== pU)) return
            } finally {
              if (dU) throw aU
            }
          }
          return nU
        }
      }(UU, uU) || function(UU, uU) {
        if (!UU) return;
        if ("string" === typeof UU) return CU(UU, uU);
        var FU = Object.prototype.toString.call(UU).slice(8, -1);
        "Object" === FU && UU.constructor && (FU = UU.constructor.name);
        if ("Map" === FU || "Set" === FU) return Array.from(UU);
        if ("Arguments" === FU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FU)) return CU(UU, uU)
      }(UU, uU) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function CU(UU, uU) {
      (null == uU || uU > UU.length) && (uU = UU.length);
      for (var FU = 0, tU = new Array(uU); FU < uU; FU++) tU[FU] = UU[FU];
      return tU
    }

    function vU(UU, uU) {
      var FU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var tU = Object.getOwnPropertySymbols(UU);
        uU && (tU = tU.filter((function(uU) {
          return Object.getOwnPropertyDescriptor(UU, uU).enumerable
        }))), FU.push.apply(FU, tU)
      }
      return FU
    }

    function iU(UU) {
      for (var uU = 1; uU < arguments.length; uU++) {
        var FU = null != arguments[uU] ? arguments[uU] : {};
        uU % 2 ? vU(Object(FU), !0).forEach((function(uU) {
          sU(UU, uU, FU[uU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(FU)) : vU(Object(FU)).forEach((function(uU) {
          Object.defineProperty(UU, uU, Object.getOwnPropertyDescriptor(FU, uU))
        }))
      }
      return UU
    }

    function sU(UU, uU, FU) {
      return (uU = function(UU) {
        var uU = function(UU, uU) {
          if ("object" != eU(UU) || !UU) return UU;
          var FU = UU[Symbol.toPrimitive];
          if (void 0 !== FU) {
            var tU = FU.call(UU, uU || "default");
            if ("object" != eU(tU)) return tU;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === uU ? String : Number)(UU)
        }(UU, "string");
        return "symbol" == eU(uU) ? uU : uU + ""
      }(uU)) in UU ? Object.defineProperty(UU, uU, {
        value: FU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[uU] = FU, UU
    }
    var GU = function(UU, uU, FU, tU, aU) {
        var gU, pU = FU - tU;
        return gU = "M ".concat(UU, ",").concat(uU), gU += "L ".concat(UU + FU, ",").concat(uU), gU += "L ".concat(UU + FU - pU / 2, ",").concat(uU + aU), gU += "L ".concat(UU + FU - pU / 2 - tU, ",").concat(uU + aU), gU += "L ".concat(UU, ",").concat(uU, " Z")
      },
      PU = {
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
      hU = function(UU) {
        var uU = iU(iU({}, PU), UU),
          FU = (0, tU.useRef)(),
          aU = qU((0, tU.useState)(-1), 2),
          gU = aU[0],
          pU = aU[1];
        (0, tU.useEffect)((function() {
          if (FU.current && FU.current.getTotalLength) try {
            var UU = FU.current.getTotalLength();
            UU && pU(UU)
          } catch (uU) {}
        }), []);
        var nU = uU.x,
          NU = uU.y,
          dU = uU.upperWidth,
          AU = uU.lowerWidth,
          oU = uU.height,
          WU = uU.className,
          eU = uU.animationEasing,
          CU = uU.animationDuration,
          vU = uU.animationBegin,
          sU = uU.isUpdateAnimationActive;
        if (nU !== +nU || NU !== +NU || dU !== +dU || AU !== +AU || oU !== +oU || 0 === dU && 0 === AU || 0 === oU) return null;
        var hU = (0, KU.c)("recharts-trapezoid", WU);
        return sU ? tU.createElement(xU.e, {
          canBegin: gU > 0,
          from: {
            upperWidth: 0,
            lowerWidth: 0,
            height: oU,
            x: nU,
            y: NU
          },
          to: {
            upperWidth: dU,
            lowerWidth: AU,
            height: oU,
            x: nU,
            y: NU
          },
          duration: CU,
          animationEasing: eU,
          isActive: sU
        }, (function(UU) {
          var aU = UU.upperWidth,
            pU = UU.lowerWidth,
            nU = UU.height,
            NU = UU.x,
            dU = UU.y;
          return tU.createElement(xU.e, {
            canBegin: gU > 0,
            from: "0px ".concat(-1 === gU ? 1 : gU, "px"),
            to: "".concat(gU, "px 0px"),
            attributeName: "strokeDasharray",
            co: vU,
            duration: CU,
            easing: eU
          }, tU.createElement("path", bU({}, (0, LU.e)(uU, !0), {
            className: hU,
            d: GU(NU, dU, aU, pU, nU),
            ref: FU
          })))
        })) : tU.createElement("g", null, tU.createElement("path", bU({}, (0, LU.e)(uU, !0), {
          className: hU,
          d: GU(nU, NU, dU, AU, oU)
        })))
      },
      EU = FU(7991),
      yU = FU(7623),
      cU = FU(7711),
      zU = ["option", "shapeType", "propTransformer", "activeClassName", "isActive"];

    function JU(UU) {
      return JU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, JU(UU)
    }

    function SU(UU, uU) {
      if (null == UU) return {};
      var FU, tU, aU = function(UU, uU) {
        if (null == UU) return {};
        var FU = {};
        for (var tU in UU)
          if (Object.prototype.hasOwnProperty.call(UU, tU)) {
            if (uU.indexOf(tU) >= 0) continue;
            FU[tU] = UU[tU]
          } return FU
      }(UU, uU);
      if (Object.getOwnPropertySymbols) {
        var gU = Object.getOwnPropertySymbols(UU);
        for (tU = 0; tU < gU.length; tU++) FU = gU[tU], uU.indexOf(FU) >= 0 || Object.prototype.propertyIsEnumerable.call(UU, FU) && (aU[FU] = UU[FU])
      }
      return aU
    }

    function ZU(UU, uU) {
      var FU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var tU = Object.getOwnPropertySymbols(UU);
        uU && (tU = tU.filter((function(uU) {
          return Object.getOwnPropertyDescriptor(UU, uU).enumerable
        }))), FU.push.apply(FU, tU)
      }
      return FU
    }

    function jU(UU) {
      for (var uU = 1; uU < arguments.length; uU++) {
        var FU = null != arguments[uU] ? arguments[uU] : {};
        uU % 2 ? ZU(Object(FU), !0).forEach((function(uU) {
          QU(UU, uU, FU[uU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(FU)) : ZU(Object(FU)).forEach((function(uU) {
          Object.defineProperty(UU, uU, Object.getOwnPropertyDescriptor(FU, uU))
        }))
      }
      return UU
    }

    function QU(UU, uU, FU) {
      return (uU = function(UU) {
        var uU = function(UU, uU) {
          if ("object" != JU(UU) || !UU) return UU;
          var FU = UU[Symbol.toPrimitive];
          if (void 0 !== FU) {
            var tU = FU.call(UU, uU || "default");
            if ("object" != JU(tU)) return tU;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === uU ? String : Number)(UU)
        }(UU, "string");
        return "symbol" == JU(uU) ? uU : uU + ""
      }(uU)) in UU ? Object.defineProperty(UU, uU, {
        value: FU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[uU] = FU, UU
    }

    function rU(UU, uU) {
      return jU(jU({}, uU), UU)
    }

    function IU(UU) {
      var uU = UU.shapeType,
        FU = UU.elementProps;
      switch (uU) {
        case "rectangle":
          return tU.createElement(WU.c, FU);
        case "trapezoid":
          return tU.createElement(hU, FU);
        case "sector":
          return tU.createElement(EU.e, FU);
        case "symbols":
          if (function(UU) {
              return "symbols" === UU
            }(uU)) return tU.createElement(cU.b, FU);
          break;
        default:
          return null
      }
    }

    function kU(UU) {
      var uU, FU = UU.option,
        aU = UU.shapeType,
        pU = UU.propTransformer,
        NU = void 0 === pU ? rU : pU,
        AU = UU.activeClassName,
        oU = void 0 === AU ? "recharts-active-shape" : AU,
        WU = UU.isActive,
        KU = SU(UU, zU);
      if ((0, tU.isValidElement)(FU)) uU = (0, tU.cloneElement)(FU, jU(jU({}, KU), function(UU) {
        return (0, tU.isValidElement)(UU) ? UU.props : UU
      }(FU)));
      else if (gU()(FU)) uU = FU(KU);
      else if (nU()(FU) && !dU()(FU)) {
        var xU = NU(FU, KU);
        uU = tU.createElement(IU, {
          shapeType: aU,
          elementProps: xU
        })
      } else {
        var LU = KU;
        uU = tU.createElement(IU, {
          shapeType: aU,
          elementProps: LU
        })
      }
      return WU ? tU.createElement(yU.d, {
        className: oU
      }, uU) : uU
    }

    function BU(UU, uU) {
      return null != uU && "trapezoids" in UU.props
    }

    function MU(UU, uU) {
      return null != uU && "sectors" in UU.props
    }

    function XU(UU, uU) {
      return null != uU && "points" in UU.props
    }

    function RU(UU, uU) {
      var FU, tU, aU = UU.x === (null === uU || void 0 === uU || null === (FU = uU.labelViewBox) || void 0 === FU ? void 0 : FU.x) || UU.x === uU.x,
        gU = UU.y === (null === uU || void 0 === uU || null === (tU = uU.labelViewBox) || void 0 === tU ? void 0 : tU.y) || UU.y === uU.y;
      return aU && gU
    }

    function fU(UU, uU) {
      var FU = UU.endAngle === uU.endAngle,
        tU = UU.startAngle === uU.startAngle;
      return FU && tU
    }

    function lU(UU, uU) {
      var FU = UU.x === uU.x,
        tU = UU.y === uU.y,
        aU = UU.z === uU.z;
      return FU && tU && aU
    }

    function OU(UU) {
      var uU = UU.activeTooltipItem,
        FU = UU.graphicalItem,
        tU = UU.itemData,
        aU = function(UU, uU) {
          var FU;
          return BU(UU, uU) ? FU = "trapezoids" : MU(UU, uU) ? FU = "sectors" : XU(UU, uU) && (FU = "points"), FU
        }(FU, uU),
        gU = function(UU, uU) {
          var FU, tU;
          return BU(UU, uU) ? null === (FU = uU.tooltipPayload) || void 0 === FU || null === (FU = FU[0]) || void 0 === FU || null === (FU = FU.payload) || void 0 === FU ? void 0 : FU.payload : MU(UU, uU) ? null === (tU = uU.tooltipPayload) || void 0 === tU || null === (tU = tU[0]) || void 0 === tU || null === (tU = tU.payload) || void 0 === tU ? void 0 : tU.payload : XU(UU, uU) ? uU.payload : {}
        }(FU, uU),
        pU = tU.filter((function(UU, tU) {
          var pU = oU()(gU, UU),
            nU = FU.props[aU].filter((function(UU) {
              var tU = function(UU, uU) {
                var FU;
                return BU(UU, uU) ? FU = RU : MU(UU, uU) ? FU = fU : XU(UU, uU) && (FU = lU), FU
              }(FU, uU);
              return tU(UU, uU)
            })),
            NU = FU.props[aU].indexOf(nU[nU.length - 1]);
          return pU && tU === NU
        }));
      return tU.indexOf(pU[pU.length - 1])
    }
  },
  7913: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => iU,
      f: () => bU,
      h: () => sU,
      i: () => CU,
      j: () => qU
    });
    var tU = FU(7921),
      aU = FU.n(tU),
      gU = FU(7932),
      pU = FU.n(gU),
      nU = FU(7814),
      NU = FU(7076),
      dU = FU(6805),
      AU = FU(7945);

    function oU(UU) {
      return oU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, oU(UU)
    }

    function WU(UU, uU) {
      for (var FU = 0; FU < uU.length; FU++) {
        var tU = uU[FU];
        tU.enumerable = tU.enumerable || !1, tU.configurable = !0, "value" in tU && (tU.writable = !0), Object.defineProperty(UU, eU(tU.key), tU)
      }
    }

    function KU(UU, uU) {
      var FU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var tU = Object.getOwnPropertySymbols(UU);
        uU && (tU = tU.filter((function(uU) {
          return Object.getOwnPropertyDescriptor(UU, uU).enumerable
        }))), FU.push.apply(FU, tU)
      }
      return FU
    }

    function xU(UU) {
      for (var uU = 1; uU < arguments.length; uU++) {
        var FU = null != arguments[uU] ? arguments[uU] : {};
        uU % 2 ? KU(Object(FU), !0).forEach((function(uU) {
          LU(UU, uU, FU[uU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(FU)) : KU(Object(FU)).forEach((function(uU) {
          Object.defineProperty(UU, uU, Object.getOwnPropertyDescriptor(FU, uU))
        }))
      }
      return UU
    }

    function LU(UU, uU, FU) {
      return (uU = eU(uU)) in UU ? Object.defineProperty(UU, uU, {
        value: FU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[uU] = FU, UU
    }

    function eU(UU) {
      var uU = function(UU, uU) {
        if ("object" != oU(UU) || !UU) return UU;
        var FU = UU[Symbol.toPrimitive];
        if (void 0 !== FU) {
          var tU = FU.call(UU, uU || "default");
          if ("object" != oU(tU)) return tU;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === uU ? String : Number)(UU)
      }(UU, "string");
      return "symbol" == oU(uU) ? uU : uU + ""
    }
    var bU = function(UU, uU, FU, tU, aU) {
        var gU = UU.width,
          pU = UU.height,
          oU = UU.layout,
          WU = UU.children,
          KU = Object.keys(uU),
          eU = {
            left: FU.left,
            leftMirror: FU.left,
            right: gU - FU.right,
            rightMirror: gU - FU.right,
            top: FU.top,
            topMirror: FU.top,
            bottom: pU - FU.bottom,
            bottomMirror: pU - FU.bottom
          },
          bU = !!(0, NU.g)(WU, AU.c);
        return KU.reduce((function(gU, pU) {
          var NU, AU, WU, KU, qU, CU = uU[pU],
            vU = CU.orientation,
            iU = CU.domain,
            sU = CU.padding,
            GU = void 0 === sU ? {} : sU,
            PU = CU.mirror,
            hU = CU.reversed,
            EU = "".concat(vU).concat(PU ? "Mirror" : "");
          if ("number" === CU.type && ("gap" === CU.padding || "no-gap" === CU.padding)) {
            var yU = iU[1] - iU[0],
              cU = 1 / 0,
              zU = CU.categoricalDomain.sort(dU.e);
            if (zU.forEach((function(UU, uU) {
                uU > 0 && (cU = Math.min((UU || 0) - (zU[uU - 1] || 0), cU))
              })), Number.isFinite(cU)) {
              var JU = cU / yU,
                SU = "vertical" === CU.layout ? FU.height : FU.width;
              if ("gap" === CU.padding && (NU = JU * SU / 2), "no-gap" === CU.padding) {
                var ZU = (0, dU.m)(UU.barCategoryGap, JU * SU),
                  jU = JU * SU / 2;
                NU = jU - ZU - (jU - ZU) / SU * ZU
              }
            }
          }
          AU = "xAxis" === tU ? [FU.left + (GU.left || 0) + (NU || 0), FU.left + FU.width - (GU.right || 0) - (NU || 0)] : "yAxis" === tU ? "horizontal" === oU ? [FU.top + FU.height - (GU.bottom || 0), FU.top + (GU.top || 0)] : [FU.top + (GU.top || 0) + (NU || 0), FU.top + FU.height - (GU.bottom || 0) - (NU || 0)] : CU.range, hU && (AU = [AU[1], AU[0]]);
          var QU = (0, nU.kb)(CU, aU, bU),
            rU = QU.scale,
            IU = QU.realScaleType;
          rU.domain(iU).range(AU), (0, nU.k)(rU);
          var kU = (0, nU.V)(rU, xU(xU({}, CU), {}, {
            realScaleType: IU
          }));
          "xAxis" === tU ? (qU = "top" === vU && !PU || "bottom" === vU && PU, WU = FU.left, KU = eU[EU] - qU * CU.height) : "yAxis" === tU && (qU = "left" === vU && !PU || "right" === vU && PU, WU = eU[EU] - qU * CU.width, KU = FU.top);
          var BU = xU(xU(xU({}, CU), kU), {}, {
            realScaleType: IU,
            x: WU,
            y: KU,
            scale: rU,
            width: "xAxis" === tU ? FU.width : CU.width,
            height: "yAxis" === tU ? FU.height : CU.height
          });
          return BU.bandSize = (0, nU.r)(BU, kU), CU.hide || "xAxis" !== tU ? CU.hide || (eU[EU] += (qU ? -1 : 1) * BU.width) : eU[EU] += (qU ? -1 : 1) * BU.height, xU(xU({}, gU), {}, LU({}, pU, BU))
        }), {})
      },
      qU = function(UU, uU) {
        var FU = UU.x,
          tU = UU.y,
          aU = uU.x,
          gU = uU.y;
        return {
          x: Math.min(FU, aU),
          y: Math.min(tU, gU),
          width: Math.abs(aU - FU),
          height: Math.abs(gU - tU)
        }
      },
      CU = function(UU) {
        var uU = UU.x1,
          FU = UU.y1,
          tU = UU.x2,
          aU = UU.y2;
        return qU({
          x: uU,
          y: FU
        }, {
          x: tU,
          y: aU
        })
      },
      vU = function() {
        function UU(uU) {
          ! function(UU, uU) {
            if (!(UU instanceof uU)) throw new TypeError("Cannot call a class as a function")
          }(this, UU), this.scale = uU
        }
        return uU = UU, FU = [{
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
            var uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              FU = uU.bandAware,
              tU = uU.position;
            if (void 0 !== UU) {
              if (tU) switch (tU) {
                case "start":
                default:
                  return this.scale(UU);
                case "middle":
                  var aU = this.bandwidth ? this.bandwidth() / 2 : 0;
                  return this.scale(UU) + aU;
                case "end":
                  var gU = this.bandwidth ? this.bandwidth() : 0;
                  return this.scale(UU) + gU
              }
              if (FU) {
                var pU = this.bandwidth ? this.bandwidth() / 2 : 0;
                return this.scale(UU) + pU
              }
              return this.scale(UU)
            }
          }
        }, {
          key: "isInRange",
          value: function(UU) {
            var uU = this.range(),
              FU = uU[0],
              tU = uU[uU.length - 1];
            return FU <= tU ? UU >= FU && UU <= tU : UU >= tU && UU <= FU
          }
        }], tU = [{
          key: "create",
          value: function(uU) {
            return new UU(uU)
          }
        }], FU && WU(uU.prototype, FU), tU && WU(uU, tU), Object.defineProperty(uU, "prototype", {
          writable: !1
        }), uU;
        var uU, FU, tU
      }();
    LU(vU, "EPS", 1e-4);
    var iU = function(UU) {
      var uU = Object.keys(UU).reduce((function(uU, FU) {
        return xU(xU({}, uU), {}, LU({}, FU, vU.create(UU[FU])))
      }), {});
      return xU(xU({}, uU), {}, {
        apply: function(UU) {
          var FU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            tU = FU.bandAware,
            gU = FU.position;
          return aU()(UU, (function(UU, FU) {
            return uU[FU].apply(UU, {
              bandAware: tU,
              position: gU
            })
          }))
        },
        isInRange: function(UU) {
          return pU()(UU, (function(UU, FU) {
            return uU[FU].isInRange(UU)
          }))
        }
      })
    };
    var sU = function(UU) {
      var uU = UU.width,
        FU = UU.height,
        tU = function(UU) {
          return (UU % 180 + 180) % 180
        }(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0),
        aU = tU * Math.PI / 180,
        gU = Math.atan(FU / uU),
        pU = aU > gU && aU < Math.PI - gU ? FU / Math.sin(aU) : uU / Math.cos(aU);
      return Math.abs(pU)
    }
  },
  7814: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => jp,
      h: () => zp,
      k: () => Op,
      o: () => Rp,
      q: () => Tp,
      r: () => nn,
      t: () => Zp,
      x: () => Sp,
      z: () => un,
      B: () => Un,
      C: () => Dp,
      G: () => Bp,
      I: () => cp,
      J: () => Ip,
      M: () => tn,
      P: () => Jp,
      R: () => Yp,
      T: () => Fn,
      U: () => Mp,
      V: () => Vp,
      Y: () => dn,
      ab: () => yp,
      cb: () => kp,
      gb: () => Nn,
      ib: () => rp,
      kb: () => fp,
      ob: () => pn,
      pb: () => Hp
    });
    var tU = {};
    FU.r(tU), FU.d(tU, {
      scaleBand: () => aU.b,
      scaleDiverging: () => dg,
      scaleDivergingLog: () => Ag,
      scaleDivergingPow: () => Wg,
      scaleDivergingSqrt: () => Kg,
      scaleDivergingSymlog: () => og,
      scaleIdentity: () => mu,
      scaleImplicit: () => dF.f,
      scaleLinear: () => Hu,
      scaleLog: () => aF,
      scaleOrdinal: () => dF.d,
      scalePoint: () => aU.f,
      scalePow: () => xF,
      scaleQuantile: () => EF,
      scaleQuantize: () => yF,
      scaleRadial: () => bF,
      scaleSequential: () => Fg,
      scaleSequentialLog: () => tg,
      scaleSequentialPow: () => gg,
      scaleSequentialQuantile: () => ng,
      scaleSequentialSqrt: () => pg,
      scaleSequentialSymlog: () => ag,
      scaleSqrt: () => LF,
      scaleSymlog: () => NF,
      scaleThreshold: () => cF,
      scaleTime: () => Va,
      scaleUtc: () => Da,
      tickFormat: () => Ou
    });
    var aU = FU(7820);
    const gU = Math.sqrt(50),
      pU = Math.sqrt(10),
      nU = Math.sqrt(2);

    function NU(UU, uU, FU) {
      const tU = (uU - UU) / Math.max(0, FU),
        aU = Math.floor(Math.log10(tU)),
        dU = tU / Math.pow(10, aU),
        AU = dU >= gU ? 10 : dU >= pU ? 5 : dU >= nU ? 2 : 1;
      let oU, WU, KU;
      return aU < 0 ? (KU = Math.pow(10, -aU) / AU, oU = Math.round(UU * KU), WU = Math.round(uU * KU), oU / KU < UU && ++oU, WU / KU > uU && --WU, KU = -KU) : (KU = Math.pow(10, aU) * AU, oU = Math.round(UU / KU), WU = Math.round(uU / KU), oU * KU < UU && ++oU, WU * KU > uU && --WU), WU < oU && .5 <= FU && FU < 2 ? NU(UU, uU, 2 * FU) : [oU, WU, KU]
    }

    function dU(UU, uU, FU) {
      if (!((FU = +FU) > 0)) return [];
      if ((UU = +UU) === (uU = +uU)) return [UU];
      const tU = uU < UU,
        [aU, gU, pU] = tU ? NU(uU, UU, FU) : NU(UU, uU, FU);
      if (!(gU >= aU)) return [];
      const nU = gU - aU + 1,
        dU = new Array(nU);
      if (tU)
        if (pU < 0)
          for (let NU = 0; NU < nU; ++NU) dU[NU] = (gU - NU) / -pU;
        else
          for (let NU = 0; NU < nU; ++NU) dU[NU] = (gU - NU) * pU;
      else if (pU < 0)
        for (let NU = 0; NU < nU; ++NU) dU[NU] = (aU + NU) / -pU;
      else
        for (let NU = 0; NU < nU; ++NU) dU[NU] = (aU + NU) * pU;
      return dU
    }

    function AU(UU, uU, FU) {
      return NU(UU = +UU, uU = +uU, FU = +FU)[2]
    }

    function oU(UU, uU, FU) {
      FU = +FU;
      const tU = (uU = +uU) < (UU = +UU),
        aU = tU ? AU(uU, UU, FU) : AU(UU, uU, FU);
      return (tU ? -1 : 1) * (aU < 0 ? 1 / -aU : aU)
    }

    function WU(UU, uU) {
      return null == UU || null == uU ? NaN : UU < uU ? -1 : UU > uU ? 1 : UU >= uU ? 0 : NaN
    }

    function KU(UU, uU) {
      return null == UU || null == uU ? NaN : uU < UU ? -1 : uU > UU ? 1 : uU >= UU ? 0 : NaN
    }

    function xU(UU) {
      let uU, FU, tU;

      function aU(UU, tU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          gU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : UU.length;
        if (aU < gU) {
          if (0 !== uU(tU, tU)) return gU;
          do {
            const uU = aU + gU >>> 1;
            FU(UU[uU], tU) < 0 ? aU = uU + 1 : gU = uU
          } while (aU < gU)
        }
        return aU
      }
      return 2 !== UU.length ? (uU = WU, FU = (uU, FU) => WU(UU(uU), FU), tU = (uU, FU) => UU(uU) - FU) : (uU = UU === WU || UU === KU ? UU : LU, FU = UU, tU = UU), {
        left: aU,
        center: function(UU, uU) {
          let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
          const gU = aU(UU, uU, FU, (arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : UU.length) - 1);
          return gU > FU && tU(UU[gU - 1], uU) > -tU(UU[gU], uU) ? gU - 1 : gU
        },
        right: function(UU, tU) {
          let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            gU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : UU.length;
          if (aU < gU) {
            if (0 !== uU(tU, tU)) return gU;
            do {
              const uU = aU + gU >>> 1;
              FU(UU[uU], tU) <= 0 ? aU = uU + 1 : gU = uU
            } while (aU < gU)
          }
          return aU
        }
      }
    }

    function LU() {
      return 0
    }

    function eU(UU) {
      return null === UU ? NaN : +UU
    }
    const bU = xU(WU),
      qU = bU.right,
      CU = (bU.left, xU(eU).center, qU);

    function vU(UU, uU, FU) {
      UU.prototype = uU.prototype = FU, FU.constructor = UU
    }

    function iU(UU, uU) {
      var FU = Object.create(UU.prototype);
      for (var tU in uU) FU[tU] = uU[tU];
      return FU
    }

    function sU() {}
    var GU = .7,
      PU = 1 / GU,
      hU = "\\s*([+-]?\\d+)\\s*",
      EU = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",
      yU = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",
      cU = /^#([0-9a-f]{3,8})$/,
      zU = new RegExp(`^rgb\\(${hU},${hU},${hU}\\)$`),
      JU = new RegExp(`^rgb\\(${yU},${yU},${yU}\\)$`),
      SU = new RegExp(`^rgba\\(${hU},${hU},${hU},${EU}\\)$`),
      ZU = new RegExp(`^rgba\\(${yU},${yU},${yU},${EU}\\)$`),
      jU = new RegExp(`^hsl\\(${EU},${yU},${yU}\\)$`),
      QU = new RegExp(`^hsla\\(${EU},${yU},${yU},${EU}\\)$`),
      rU = {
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

    function IU() {
      return this.rgb().formatHex()
    }

    function kU() {
      return this.rgb().formatRgb()
    }

    function BU(UU) {
      var uU, FU;
      return UU = (UU + "").trim().toLowerCase(), (uU = cU.exec(UU)) ? (FU = uU[1].length, uU = parseInt(uU[1], 16), 6 === FU ? MU(uU) : 3 === FU ? new fU(uU >> 8 & 15 | uU >> 4 & 240, uU >> 4 & 15 | 240 & uU, (15 & uU) << 4 | 15 & uU, 1) : 8 === FU ? XU(uU >> 24 & 255, uU >> 16 & 255, uU >> 8 & 255, (255 & uU) / 255) : 4 === FU ? XU(uU >> 12 & 15 | uU >> 8 & 240, uU >> 8 & 15 | uU >> 4 & 240, uU >> 4 & 15 | 240 & uU, ((15 & uU) << 4 | 15 & uU) / 255) : null) : (uU = zU.exec(UU)) ? new fU(uU[1], uU[2], uU[3], 1) : (uU = JU.exec(UU)) ? new fU(255 * uU[1] / 100, 255 * uU[2] / 100, 255 * uU[3] / 100, 1) : (uU = SU.exec(UU)) ? XU(uU[1], uU[2], uU[3], uU[4]) : (uU = ZU.exec(UU)) ? XU(255 * uU[1] / 100, 255 * uU[2] / 100, 255 * uU[3] / 100, uU[4]) : (uU = jU.exec(UU)) ? wU(uU[1], uU[2] / 100, uU[3] / 100, 1) : (uU = QU.exec(UU)) ? wU(uU[1], uU[2] / 100, uU[3] / 100, uU[4]) : rU.hasOwnProperty(UU) ? MU(rU[UU]) : "transparent" === UU ? new fU(NaN, NaN, NaN, 0) : null
    }

    function MU(UU) {
      return new fU(UU >> 16 & 255, UU >> 8 & 255, 255 & UU, 1)
    }

    function XU(UU, uU, FU, tU) {
      return tU <= 0 && (UU = uU = FU = NaN), new fU(UU, uU, FU, tU)
    }

    function RU(UU, uU, FU, tU) {
      return 1 === arguments.length ? ((aU = UU) instanceof sU || (aU = BU(aU)), aU ? new fU((aU = aU.rgb()).r, aU.g, aU.b, aU.opacity) : new fU) : new fU(UU, uU, FU, null == tU ? 1 : tU);
      var aU
    }

    function fU(UU, uU, FU, tU) {
      this.r = +UU, this.g = +uU, this.b = +FU, this.opacity = +tU
    }

    function lU() {
      return `#${mU(this.r)}${mU(this.g)}${mU(this.b)}`
    }

    function OU() {
      const UU = TU(this.opacity);
      return `${1===UU?"rgb(":"rgba("}${HU(this.r)}, ${HU(this.g)}, ${HU(this.b)}${1===UU?")":`, ${UU})`}`
    }

    function TU(UU) {
      return isNaN(UU) ? 1 : Math.max(0, Math.min(1, UU))
    }

    function HU(UU) {
      return Math.max(0, Math.min(255, Math.round(UU) || 0))
    }

    function mU(UU) {
      return ((UU = HU(UU)) < 16 ? "0" : "") + UU.toString(16)
    }

    function wU(UU, uU, FU, tU) {
      return tU <= 0 ? UU = uU = FU = NaN : FU <= 0 || FU >= 1 ? UU = uU = NaN : uU <= 0 && (UU = NaN), new VU(UU, uU, FU, tU)
    }

    function YU(UU) {
      if (UU instanceof VU) return new VU(UU.h, UU.s, UU.l, UU.opacity);
      if (UU instanceof sU || (UU = BU(UU)), !UU) return new VU;
      if (UU instanceof VU) return UU;
      var uU = (UU = UU.rgb()).r / 255,
        FU = UU.g / 255,
        tU = UU.b / 255,
        aU = Math.min(uU, FU, tU),
        gU = Math.max(uU, FU, tU),
        pU = NaN,
        nU = gU - aU,
        NU = (gU + aU) / 2;
      return nU ? (pU = uU === gU ? (FU - tU) / nU + 6 * (FU < tU) : FU === gU ? (tU - uU) / nU + 2 : (uU - FU) / nU + 4, nU /= NU < .5 ? gU + aU : 2 - gU - aU, pU *= 60) : nU = NU > 0 && NU < 1 ? 0 : pU, new VU(pU, nU, NU, UU.opacity)
    }

    function VU(UU, uU, FU, tU) {
      this.h = +UU, this.s = +uU, this.l = +FU, this.opacity = +tU
    }

    function DU(UU) {
      return (UU = (UU || 0) % 360) < 0 ? UU + 360 : UU
    }

    function Uu(UU) {
      return Math.max(0, Math.min(1, UU || 0))
    }

    function uu(UU, uU, FU) {
      return 255 * (UU < 60 ? uU + (FU - uU) * UU / 60 : UU < 180 ? FU : UU < 240 ? uU + (FU - uU) * (240 - UU) / 60 : uU)
    }

    function Fu(UU, uU, FU, tU, aU) {
      var gU = UU * UU,
        pU = gU * UU;
      return ((1 - 3 * UU + 3 * gU - pU) * uU + (4 - 6 * gU + 3 * pU) * FU + (1 + 3 * UU + 3 * gU - 3 * pU) * tU + pU * aU) / 6
    }
    vU(sU, BU, {
      copy(UU) {
        return Object.assign(new this.constructor, this, UU)
      },
      displayable() {
        return this.rgb().displayable()
      },
      hex: IU,
      formatHex: IU,
      formatHex8: function() {
        return this.rgb().formatHex8()
      },
      formatHsl: function() {
        return YU(this).formatHsl()
      },
      formatRgb: kU,
      toString: kU
    }), vU(fU, RU, iU(sU, {
      brighter(UU) {
        return UU = null == UU ? PU : Math.pow(PU, UU), new fU(this.r * UU, this.g * UU, this.b * UU, this.opacity)
      },
      darker(UU) {
        return UU = null == UU ? GU : Math.pow(GU, UU), new fU(this.r * UU, this.g * UU, this.b * UU, this.opacity)
      },
      rgb() {
        return this
      },
      clamp() {
        return new fU(HU(this.r), HU(this.g), HU(this.b), TU(this.opacity))
      },
      displayable() {
        return -.5 <= this.r && this.r < 255.5 && -.5 <= this.g && this.g < 255.5 && -.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1
      },
      hex: lU,
      formatHex: lU,
      formatHex8: function() {
        return `#${mU(this.r)}${mU(this.g)}${mU(this.b)}${mU(255*(isNaN(this.opacity)?1:this.opacity))}`
      },
      formatRgb: OU,
      toString: OU
    })), vU(VU, (function(UU, uU, FU, tU) {
      return 1 === arguments.length ? YU(UU) : new VU(UU, uU, FU, null == tU ? 1 : tU)
    }), iU(sU, {
      brighter(UU) {
        return UU = null == UU ? PU : Math.pow(PU, UU), new VU(this.h, this.s, this.l * UU, this.opacity)
      },
      darker(UU) {
        return UU = null == UU ? GU : Math.pow(GU, UU), new VU(this.h, this.s, this.l * UU, this.opacity)
      },
      rgb() {
        var UU = this.h % 360 + 360 * (this.h < 0),
          uU = isNaN(UU) || isNaN(this.s) ? 0 : this.s,
          FU = this.l,
          tU = FU + (FU < .5 ? FU : 1 - FU) * uU,
          aU = 2 * FU - tU;
        return new fU(uu(UU >= 240 ? UU - 240 : UU + 120, aU, tU), uu(UU, aU, tU), uu(UU < 120 ? UU + 240 : UU - 120, aU, tU), this.opacity)
      },
      clamp() {
        return new VU(DU(this.h), Uu(this.s), Uu(this.l), TU(this.opacity))
      },
      displayable() {
        return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1
      },
      formatHsl() {
        const UU = TU(this.opacity);
        return `${1===UU?"hsl(":"hsla("}${DU(this.h)}, ${100*Uu(this.s)}%, ${100*Uu(this.l)}%${1===UU?")":`, ${UU})`}`
      }
    }));
    const tu = UU => () => UU;

    function au(UU, uU) {
      return function(FU) {
        return UU + FU * uU
      }
    }

    function gu(UU) {
      return 1 === (UU = +UU) ? pu : function(uU, FU) {
        return FU - uU ? function(UU, uU, FU) {
          return UU = Math.pow(UU, FU), uU = Math.pow(uU, FU) - UU, FU = 1 / FU,
            function(tU) {
              return Math.pow(UU + tU * uU, FU)
            }
        }(uU, FU, UU) : tu(isNaN(uU) ? FU : uU)
      }
    }

    function pu(UU, uU) {
      var FU = uU - UU;
      return FU ? au(UU, FU) : tu(isNaN(UU) ? uU : UU)
    }
    const nu = function UU(uU) {
      var FU = gu(uU);

      function tU(UU, uU) {
        var tU = FU((UU = RU(UU)).r, (uU = RU(uU)).r),
          aU = FU(UU.g, uU.g),
          gU = FU(UU.b, uU.b),
          pU = pu(UU.opacity, uU.opacity);
        return function(uU) {
          return UU.r = tU(uU), UU.g = aU(uU), UU.b = gU(uU), UU.opacity = pU(uU), UU + ""
        }
      }
      return tU.gamma = UU, tU
    }(1);

    function Nu(UU) {
      return function(uU) {
        var FU, tU, aU = uU.length,
          gU = new Array(aU),
          pU = new Array(aU),
          nU = new Array(aU);
        for (FU = 0; FU < aU; ++FU) tU = RU(uU[FU]), gU[FU] = tU.r || 0, pU[FU] = tU.g || 0, nU[FU] = tU.b || 0;
        return gU = UU(gU), pU = UU(pU), nU = UU(nU), tU.opacity = 1,
          function(UU) {
            return tU.r = gU(UU), tU.g = pU(UU), tU.b = nU(UU), tU + ""
          }
      }
    }
    Nu((function(UU) {
      var uU = UU.length - 1;
      return function(FU) {
        var tU = FU <= 0 ? FU = 0 : FU >= 1 ? (FU = 1, uU - 1) : Math.floor(FU * uU),
          aU = UU[tU],
          gU = UU[tU + 1],
          pU = tU > 0 ? UU[tU - 1] : 2 * aU - gU,
          nU = tU < uU - 1 ? UU[tU + 2] : 2 * gU - aU;
        return Fu((FU - tU / uU) * uU, pU, aU, gU, nU)
      }
    })), Nu((function(UU) {
      var uU = UU.length;
      return function(FU) {
        var tU = Math.floor(((FU %= 1) < 0 ? ++FU : FU) * uU),
          aU = UU[(tU + uU - 1) % uU],
          gU = UU[tU % uU],
          pU = UU[(tU + 1) % uU],
          nU = UU[(tU + 2) % uU];
        return Fu((FU - tU / uU) * uU, aU, gU, pU, nU)
      }
    }));

    function du(UU, uU) {
      var FU, tU = uU ? uU.length : 0,
        aU = UU ? Math.min(tU, UU.length) : 0,
        gU = new Array(aU),
        pU = new Array(tU);
      for (FU = 0; FU < aU; ++FU) gU[FU] = bu(UU[FU], uU[FU]);
      for (; FU < tU; ++FU) pU[FU] = uU[FU];
      return function(UU) {
        for (FU = 0; FU < aU; ++FU) pU[FU] = gU[FU](UU);
        return pU
      }
    }

    function Au(UU, uU) {
      var FU = new Date;
      return UU = +UU, uU = +uU,
        function(tU) {
          return FU.setTime(UU * (1 - tU) + uU * tU), FU
        }
    }

    function ou(UU, uU) {
      return UU = +UU, uU = +uU,
        function(FU) {
          return UU * (1 - FU) + uU * FU
        }
    }

    function Wu(UU, uU) {
      var FU, tU = {},
        aU = {};
      for (FU in null !== UU && "object" === typeof UU || (UU = {}), null !== uU && "object" === typeof uU || (uU = {}), uU) FU in UU ? tU[FU] = bu(UU[FU], uU[FU]) : aU[FU] = uU[FU];
      return function(UU) {
        for (FU in tU) aU[FU] = tU[FU](UU);
        return aU
      }
    }
    var Ku = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,
      xu = new RegExp(Ku.source, "g");

    function Lu(UU, uU) {
      var FU, tU, aU, gU = Ku.lastIndex = xu.lastIndex = 0,
        pU = -1,
        nU = [],
        NU = [];
      for (UU += "", uU += "";
        (FU = Ku.exec(UU)) && (tU = xu.exec(uU));)(aU = tU.index) > gU && (aU = uU.slice(gU, aU), nU[pU] ? nU[pU] += aU : nU[++pU] = aU), (FU = FU[0]) === (tU = tU[0]) ? nU[pU] ? nU[pU] += tU : nU[++pU] = tU : (nU[++pU] = null, NU.push({
        i: pU,
        x: ou(FU, tU)
      })), gU = xu.lastIndex;
      return gU < uU.length && (aU = uU.slice(gU), nU[pU] ? nU[pU] += aU : nU[++pU] = aU), nU.length < 2 ? NU[0] ? function(UU) {
        return function(uU) {
          return UU(uU) + ""
        }
      }(NU[0].x) : function(UU) {
        return function() {
          return UU
        }
      }(uU) : (uU = NU.length, function(UU) {
        for (var FU, tU = 0; tU < uU; ++tU) nU[(FU = NU[tU]).i] = FU.x(UU);
        return nU.join("")
      })
    }

    function eu(UU, uU) {
      uU || (uU = []);
      var FU, tU = UU ? Math.min(uU.length, UU.length) : 0,
        aU = uU.slice();
      return function(gU) {
        for (FU = 0; FU < tU; ++FU) aU[FU] = UU[FU] * (1 - gU) + uU[FU] * gU;
        return aU
      }
    }

    function bu(UU, uU) {
      var FU, tU, aU = typeof uU;
      return null == uU || "boolean" === aU ? tu(uU) : ("number" === aU ? ou : "string" === aU ? (FU = BU(uU)) ? (uU = FU, nu) : Lu : uU instanceof BU ? nu : uU instanceof Date ? Au : (tU = uU, !ArrayBuffer.isView(tU) || tU instanceof DataView ? Array.isArray(uU) ? du : "function" !== typeof uU.valueOf && "function" !== typeof uU.toString || isNaN(uU) ? Wu : ou : eu))(UU, uU)
    }

    function qu(UU, uU) {
      return UU = +UU, uU = +uU,
        function(FU) {
          return Math.round(UU * (1 - FU) + uU * FU)
        }
    }

    function Cu(UU) {
      return +UU
    }
    var vu = [0, 1];

    function iu(UU) {
      return UU
    }

    function su(UU, uU) {
      return (uU -= UU = +UU) ? function(FU) {
        return (FU - UU) / uU
      } : (FU = isNaN(uU) ? NaN : .5, function() {
        return FU
      });
      var FU
    }

    function Gu(UU, uU, FU) {
      var tU = UU[0],
        aU = UU[1],
        gU = uU[0],
        pU = uU[1];
      return aU < tU ? (tU = su(aU, tU), gU = FU(pU, gU)) : (tU = su(tU, aU), gU = FU(gU, pU)),
        function(UU) {
          return gU(tU(UU))
        }
    }

    function Pu(UU, uU, FU) {
      var tU = Math.min(UU.length, uU.length) - 1,
        aU = new Array(tU),
        gU = new Array(tU),
        pU = -1;
      for (UU[tU] < UU[0] && (UU = UU.slice().reverse(), uU = uU.slice().reverse()); ++pU < tU;) aU[pU] = su(UU[pU], UU[pU + 1]), gU[pU] = FU(uU[pU], uU[pU + 1]);
      return function(uU) {
        var FU = CU(UU, uU, 1, tU) - 1;
        return gU[FU](aU[FU](uU))
      }
    }

    function hu(UU, uU) {
      return uU.domain(UU.domain()).range(UU.range()).interpolate(UU.interpolate()).clamp(UU.clamp()).unknown(UU.unknown())
    }

    function Eu() {
      var UU, uU, FU, tU, aU, gU, pU = vu,
        nU = vu,
        NU = bu,
        dU = iu;

      function AU() {
        var UU = Math.min(pU.length, nU.length);
        return dU !== iu && (dU = function(UU, uU) {
          var FU;
          return UU > uU && (FU = UU, UU = uU, uU = FU),
            function(FU) {
              return Math.max(UU, Math.min(uU, FU))
            }
        }(pU[0], pU[UU - 1])), tU = UU > 2 ? Pu : Gu, aU = gU = null, oU
      }

      function oU(uU) {
        return null == uU || isNaN(uU = +uU) ? FU : (aU || (aU = tU(pU.map(UU), nU, NU)))(UU(dU(uU)))
      }
      return oU.invert = function(FU) {
          return dU(uU((gU || (gU = tU(nU, pU.map(UU), ou)))(FU)))
        }, oU.domain = function(UU) {
          return arguments.length ? (pU = Array.from(UU, Cu), AU()) : pU.slice()
        }, oU.range = function(UU) {
          return arguments.length ? (nU = Array.from(UU), AU()) : nU.slice()
        }, oU.rangeRound = function(UU) {
          return nU = Array.from(UU), NU = qu, AU()
        }, oU.clamp = function(UU) {
          return arguments.length ? (dU = !!UU || iu, AU()) : dU !== iu
        }, oU.interpolate = function(UU) {
          return arguments.length ? (NU = UU, AU()) : NU
        }, oU.unknown = function(UU) {
          return arguments.length ? (FU = UU, oU) : FU
        },
        function(FU, tU) {
          return UU = FU, uU = tU, AU()
        }
    }

    function yu() {
      return Eu()(iu, iu)
    }
    var cu, zu = FU(7823),
      Ju = /^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;

    function Su(UU) {
      if (!(uU = Ju.exec(UU))) throw new Error("invalid format: " + UU);
      var uU;
      return new Zu({
        fill: uU[1],
        align: uU[2],
        sign: uU[3],
        symbol: uU[4],
        zero: uU[5],
        width: uU[6],
        comma: uU[7],
        precision: uU[8] && uU[8].slice(1),
        trim: uU[9],
        type: uU[10]
      })
    }

    function Zu(UU) {
      this.fill = void 0 === UU.fill ? " " : UU.fill + "", this.align = void 0 === UU.align ? ">" : UU.align + "", this.sign = void 0 === UU.sign ? "-" : UU.sign + "", this.symbol = void 0 === UU.symbol ? "" : UU.symbol + "", this.zero = !!UU.zero, this.width = void 0 === UU.width ? void 0 : +UU.width, this.comma = !!UU.comma, this.precision = void 0 === UU.precision ? void 0 : +UU.precision, this.trim = !!UU.trim, this.type = void 0 === UU.type ? "" : UU.type + ""
    }

    function ju(UU, uU) {
      if (!isFinite(UU) || 0 === UU) return null;
      var FU = (UU = uU ? UU.toExponential(uU - 1) : UU.toExponential()).indexOf("e"),
        tU = UU.slice(0, FU);
      return [tU.length > 1 ? tU[0] + tU.slice(2) : tU, +UU.slice(FU + 1)]
    }

    function Qu(UU) {
      return (UU = ju(Math.abs(UU))) ? UU[1] : NaN
    }

    function ru(UU, uU) {
      var FU = ju(UU, uU);
      if (!FU) return UU + "";
      var tU = FU[0],
        aU = FU[1];
      return aU < 0 ? "0." + new Array(-aU).join("0") + tU : tU.length > aU + 1 ? tU.slice(0, aU + 1) + "." + tU.slice(aU + 1) : tU + new Array(aU - tU.length + 2).join("0")
    }
    Su.prototype = Zu.prototype, Zu.prototype.toString = function() {
      return this.fill + this.align + this.sign + this.symbol + (this.zero ? "0" : "") + (void 0 === this.width ? "" : Math.max(1, 0 | this.width)) + (this.comma ? "," : "") + (void 0 === this.precision ? "" : "." + Math.max(0, 0 | this.precision)) + (this.trim ? "~" : "") + this.type
    };
    const Iu = {
      "%": (UU, uU) => (100 * UU).toFixed(uU),
      b: UU => Math.round(UU).toString(2),
      c: UU => UU + "",
      d: function(UU) {
        return Math.abs(UU = Math.round(UU)) >= 1e21 ? UU.toLocaleString("en").replace(/,/g, "") : UU.toString(10)
      },
      e: (UU, uU) => UU.toExponential(uU),
      f: (UU, uU) => UU.toFixed(uU),
      g: (UU, uU) => UU.toPrecision(uU),
      o: UU => Math.round(UU).toString(8),
      p: (UU, uU) => ru(100 * UU, uU),
      r: ru,
      s: function(UU, uU) {
        var FU = ju(UU, uU);
        if (!FU) return cu = void 0, UU.toPrecision(uU);
        var tU = FU[0],
          aU = FU[1],
          gU = aU - (cu = 3 * Math.max(-8, Math.min(8, Math.floor(aU / 3)))) + 1,
          pU = tU.length;
        return gU === pU ? tU : gU > pU ? tU + new Array(gU - pU + 1).join("0") : gU > 0 ? tU.slice(0, gU) + "." + tU.slice(gU) : "0." + new Array(1 - gU).join("0") + ju(UU, Math.max(0, uU + gU - 1))[0]
      },
      X: UU => Math.round(UU).toString(16).toUpperCase(),
      x: UU => Math.round(UU).toString(16)
    };

    function ku(UU) {
      return UU
    }
    var Bu, Mu, Xu, Ru = Array.prototype.map,
      fu = ["y", "z", "a", "f", "p", "n", "\xb5", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"];

    function lu(UU) {
      var uU, FU, tU = void 0 === UU.grouping || void 0 === UU.thousands ? ku : (uU = Ru.call(UU.grouping, Number), FU = UU.thousands + "", function(UU, tU) {
          for (var aU = UU.length, gU = [], pU = 0, nU = uU[0], NU = 0; aU > 0 && nU > 0 && (NU + nU + 1 > tU && (nU = Math.max(1, tU - NU)), gU.push(UU.substring(aU -= nU, aU + nU)), !((NU += nU + 1) > tU));) nU = uU[pU = (pU + 1) % uU.length];
          return gU.reverse().join(FU)
        }),
        aU = void 0 === UU.currency ? "" : UU.currency[0] + "",
        gU = void 0 === UU.currency ? "" : UU.currency[1] + "",
        pU = void 0 === UU.decimal ? "." : UU.decimal + "",
        nU = void 0 === UU.numerals ? ku : function(UU) {
          return function(uU) {
            return uU.replace(/[0-9]/g, (function(uU) {
              return UU[+uU]
            }))
          }
        }(Ru.call(UU.numerals, String)),
        NU = void 0 === UU.percent ? "%" : UU.percent + "",
        dU = void 0 === UU.minus ? "\u2212" : UU.minus + "",
        AU = void 0 === UU.nan ? "NaN" : UU.nan + "";

      function oU(UU, uU) {
        var FU = (UU = Su(UU)).fill,
          oU = UU.align,
          WU = UU.sign,
          KU = UU.symbol,
          xU = UU.zero,
          LU = UU.width,
          eU = UU.comma,
          bU = UU.precision,
          qU = UU.trim,
          CU = UU.type;
        "n" === CU ? (eU = !0, CU = "g") : Iu[CU] || (void 0 === bU && (bU = 12), qU = !0, CU = "g"), (xU || "0" === FU && "=" === oU) && (xU = !0, FU = "0", oU = "=");
        var vU = (uU && void 0 !== uU.prefix ? uU.prefix : "") + ("$" === KU ? aU : "#" === KU && /[boxX]/.test(CU) ? "0" + CU.toLowerCase() : ""),
          iU = ("$" === KU ? gU : /[%p]/.test(CU) ? NU : "") + (uU && void 0 !== uU.suffix ? uU.suffix : ""),
          sU = Iu[CU],
          GU = /[defgprs%]/.test(CU);

        function PU(UU) {
          var uU, aU, gU, NU = vU,
            KU = iU;
          if ("c" === CU) KU = sU(UU) + KU, UU = "";
          else {
            var PU = (UU = +UU) < 0 || 1 / UU < 0;
            if (UU = isNaN(UU) ? AU : sU(Math.abs(UU), bU), qU && (UU = function(UU) {
                UU: for (var uU, FU = UU.length, tU = 1, aU = -1; tU < FU; ++tU) switch (UU[tU]) {
                  case ".":
                    aU = uU = tU;
                    break;
                  case "0":
                    0 === aU && (aU = tU), uU = tU;
                    break;
                  default:
                    if (!+UU[tU]) break UU;
                    aU > 0 && (aU = 0)
                }
                return aU > 0 ? UU.slice(0, aU) + UU.slice(uU + 1) : UU
              }(UU)), PU && 0 === +UU && "+" !== WU && (PU = !1), NU = (PU ? "(" === WU ? WU : dU : "-" === WU || "(" === WU ? "" : WU) + NU, KU = ("s" !== CU || isNaN(UU) || void 0 === cu ? "" : fu[8 + cu / 3]) + KU + (PU && "(" === WU ? ")" : ""), GU)
              for (uU = -1, aU = UU.length; ++uU < aU;)
                if (48 > (gU = UU.charCodeAt(uU)) || gU > 57) {
                  KU = (46 === gU ? pU + UU.slice(uU + 1) : UU.slice(uU)) + KU, UU = UU.slice(0, uU);
                  break
                }
          }
          eU && !xU && (UU = tU(UU, 1 / 0));
          var hU = NU.length + UU.length + KU.length,
            EU = hU < LU ? new Array(LU - hU + 1).join(FU) : "";
          switch (eU && xU && (UU = tU(EU + UU, EU.length ? LU - KU.length : 1 / 0), EU = ""), oU) {
            case "<":
              UU = NU + UU + KU + EU;
              break;
            case "=":
              UU = NU + EU + UU + KU;
              break;
            case "^":
              UU = EU.slice(0, hU = EU.length >> 1) + NU + UU + KU + EU.slice(hU);
              break;
            default:
              UU = EU + NU + UU + KU
          }
          return nU(UU)
        }
        return bU = void 0 === bU ? 6 : /[gprs]/.test(CU) ? Math.max(1, Math.min(21, bU)) : Math.max(0, Math.min(20, bU)), PU.toString = function() {
          return UU + ""
        }, PU
      }
      return {
        format: oU,
        formatPrefix: function(UU, uU) {
          var FU = 3 * Math.max(-8, Math.min(8, Math.floor(Qu(uU) / 3))),
            tU = Math.pow(10, -FU),
            aU = oU(((UU = Su(UU)).type = "f", UU), {
              suffix: fu[8 + FU / 3]
            });
          return function(UU) {
            return aU(tU * UU)
          }
        }
      }
    }

    function Ou(UU, uU, FU, tU) {
      var aU, gU = oU(UU, uU, FU);
      switch ((tU = Su(null == tU ? ",f" : tU)).type) {
        case "s":
          var pU = Math.max(Math.abs(UU), Math.abs(uU));
          return null != tU.precision || isNaN(aU = function(UU, uU) {
            return Math.max(0, 3 * Math.max(-8, Math.min(8, Math.floor(Qu(uU) / 3))) - Qu(Math.abs(UU)))
          }(gU, pU)) || (tU.precision = aU), Xu(tU, pU);
        case "":
        case "e":
        case "g":
        case "p":
        case "r":
          null != tU.precision || isNaN(aU = function(UU, uU) {
            return UU = Math.abs(UU), uU = Math.abs(uU) - UU, Math.max(0, Qu(uU) - Qu(UU)) + 1
          }(gU, Math.max(Math.abs(UU), Math.abs(uU)))) || (tU.precision = aU - ("e" === tU.type));
          break;
        case "f":
        case "%":
          null != tU.precision || isNaN(aU = function(UU) {
            return Math.max(0, -Qu(Math.abs(UU)))
          }(gU)) || (tU.precision = aU - 2 * ("%" === tU.type))
      }
      return Mu(tU)
    }

    function Tu(UU) {
      var uU = UU.domain;
      return UU.ticks = function(UU) {
        var FU = uU();
        return dU(FU[0], FU[FU.length - 1], null == UU ? 10 : UU)
      }, UU.tickFormat = function(UU, FU) {
        var tU = uU();
        return Ou(tU[0], tU[tU.length - 1], null == UU ? 10 : UU, FU)
      }, UU.nice = function(FU) {
        null == FU && (FU = 10);
        var tU, aU, gU = uU(),
          pU = 0,
          nU = gU.length - 1,
          NU = gU[pU],
          dU = gU[nU],
          oU = 10;
        for (dU < NU && (aU = NU, NU = dU, dU = aU, aU = pU, pU = nU, nU = aU); oU-- > 0;) {
          if ((aU = AU(NU, dU, FU)) === tU) return gU[pU] = NU, gU[nU] = dU, uU(gU);
          if (aU > 0) NU = Math.floor(NU / aU) * aU, dU = Math.ceil(dU / aU) * aU;
          else {
            if (!(aU < 0)) break;
            NU = Math.ceil(NU * aU) / aU, dU = Math.floor(dU * aU) / aU
          }
          tU = aU
        }
        return UU
      }, UU
    }

    function Hu() {
      var UU = yu();
      return UU.copy = function() {
        return hu(UU, Hu())
      }, zu.e.apply(UU, arguments), Tu(UU)
    }

    function mu(UU) {
      var uU;

      function FU(UU) {
        return null == UU || isNaN(UU = +UU) ? uU : UU
      }
      return FU.invert = FU, FU.domain = FU.range = function(uU) {
        return arguments.length ? (UU = Array.from(uU, Cu), FU) : UU.slice()
      }, FU.unknown = function(UU) {
        return arguments.length ? (uU = UU, FU) : uU
      }, FU.copy = function() {
        return mu(UU).unknown(uU)
      }, UU = arguments.length ? Array.from(UU, Cu) : [0, 1], Tu(FU)
    }

    function wu(UU, uU) {
      var FU, tU = 0,
        aU = (UU = UU.slice()).length - 1,
        gU = UU[tU],
        pU = UU[aU];
      return pU < gU && (FU = tU, tU = aU, aU = FU, FU = gU, gU = pU, pU = FU), UU[tU] = uU.floor(gU), UU[aU] = uU.ceil(pU), UU
    }

    function Yu(UU) {
      return Math.log(UU)
    }

    function Vu(UU) {
      return Math.exp(UU)
    }

    function Du(UU) {
      return -Math.log(-UU)
    }

    function UF(UU) {
      return -Math.exp(-UU)
    }

    function uF(UU) {
      return isFinite(UU) ? +("1e" + UU) : UU < 0 ? 0 : UU
    }

    function FF(UU) {
      return (uU, FU) => -UU(-uU, FU)
    }

    function tF(UU) {
      const uU = UU(Yu, Vu),
        FU = uU.domain;
      let tU, aU, gU = 10;

      function pU() {
        return tU = function(UU) {
          return UU === Math.E ? Math.log : 10 === UU && Math.log10 || 2 === UU && Math.log2 || (UU = Math.log(UU), uU => Math.log(uU) / UU)
        }(gU), aU = function(UU) {
          return 10 === UU ? uF : UU === Math.E ? Math.exp : uU => Math.pow(UU, uU)
        }(gU), FU()[0] < 0 ? (tU = FF(tU), aU = FF(aU), UU(Du, UF)) : UU(Yu, Vu), uU
      }
      return uU.base = function(UU) {
        return arguments.length ? (gU = +UU, pU()) : gU
      }, uU.domain = function(UU) {
        return arguments.length ? (FU(UU), pU()) : FU()
      }, uU.ticks = UU => {
        const uU = FU();
        let pU = uU[0],
          nU = uU[uU.length - 1];
        const NU = nU < pU;
        NU && ([pU, nU] = [nU, pU]);
        let AU, oU, WU = tU(pU),
          KU = tU(nU);
        const xU = null == UU ? 10 : +UU;
        let LU = [];
        if (!(gU % 1) && KU - WU < xU) {
          if (WU = Math.floor(WU), KU = Math.ceil(KU), pU > 0) {
            for (; WU <= KU; ++WU)
              for (AU = 1; AU < gU; ++AU)
                if (oU = WU < 0 ? AU / aU(-WU) : AU * aU(WU), !(oU < pU)) {
                  if (oU > nU) break;
                  LU.push(oU)
                }
          } else
            for (; WU <= KU; ++WU)
              for (AU = gU - 1; AU >= 1; --AU)
                if (oU = WU > 0 ? AU / aU(-WU) : AU * aU(WU), !(oU < pU)) {
                  if (oU > nU) break;
                  LU.push(oU)
                } 2 * LU.length < xU && (LU = dU(pU, nU, xU))
        } else LU = dU(WU, KU, Math.min(KU - WU, xU)).map(aU);
        return NU ? LU.reverse() : LU
      }, uU.tickFormat = (UU, FU) => {
        if (null == UU && (UU = 10), null == FU && (FU = 10 === gU ? "s" : ","), "function" !== typeof FU && (gU % 1 || null != (FU = Su(FU)).precision || (FU.trim = !0), FU = Mu(FU)), UU === 1 / 0) return FU;
        const pU = Math.max(1, gU * UU / uU.ticks().length);
        return UU => {
          let uU = UU / aU(Math.round(tU(UU)));
          return uU * gU < gU - .5 && (uU *= gU), uU <= pU ? FU(UU) : ""
        }
      }, uU.nice = () => FU(wu(FU(), {
        floor: UU => aU(Math.floor(tU(UU))),
        ceil: UU => aU(Math.ceil(tU(UU)))
      })), uU
    }

    function aF() {
      const UU = tF(Eu()).domain([1, 10]);
      return UU.copy = () => hu(UU, aF()).base(UU.base()), zu.e.apply(UU, arguments), UU
    }

    function gF(UU) {
      return function(uU) {
        return Math.sign(uU) * Math.log1p(Math.abs(uU / UU))
      }
    }

    function pF(UU) {
      return function(uU) {
        return Math.sign(uU) * Math.expm1(Math.abs(uU)) * UU
      }
    }

    function nF(UU) {
      var uU = 1,
        FU = UU(gF(uU), pF(uU));
      return FU.constant = function(FU) {
        return arguments.length ? UU(gF(uU = +FU), pF(uU)) : uU
      }, Tu(FU)
    }

    function NF() {
      var UU = nF(Eu());
      return UU.copy = function() {
        return hu(UU, NF()).constant(UU.constant())
      }, zu.e.apply(UU, arguments)
    }
    Bu = lu({
      thousands: ",",
      grouping: [3],
      currency: ["$", ""]
    }), Mu = Bu.format, Xu = Bu.formatPrefix;
    var dF = FU(7828);

    function AF(UU) {
      return function(uU) {
        return uU < 0 ? -Math.pow(-uU, UU) : Math.pow(uU, UU)
      }
    }

    function oF(UU) {
      return UU < 0 ? -Math.sqrt(-UU) : Math.sqrt(UU)
    }

    function WF(UU) {
      return UU < 0 ? -UU * UU : UU * UU
    }

    function KF(UU) {
      var uU = UU(iu, iu),
        FU = 1;
      return uU.exponent = function(uU) {
        return arguments.length ? 1 === (FU = +uU) ? UU(iu, iu) : .5 === FU ? UU(oF, WF) : UU(AF(FU), AF(1 / FU)) : FU
      }, Tu(uU)
    }

    function xF() {
      var UU = KF(Eu());
      return UU.copy = function() {
        return hu(UU, xF()).exponent(UU.exponent())
      }, zu.e.apply(UU, arguments), UU
    }

    function LF() {
      return xF.apply(null, arguments).exponent(.5)
    }

    function eF(UU) {
      return Math.sign(UU) * UU * UU
    }

    function bF() {
      var UU, uU = yu(),
        FU = [0, 1],
        tU = !1;

      function aU(FU) {
        var aU = function(UU) {
          return Math.sign(UU) * Math.sqrt(Math.abs(UU))
        }(uU(FU));
        return isNaN(aU) ? UU : tU ? Math.round(aU) : aU
      }
      return aU.invert = function(UU) {
        return uU.invert(eF(UU))
      }, aU.domain = function(UU) {
        return arguments.length ? (uU.domain(UU), aU) : uU.domain()
      }, aU.range = function(UU) {
        return arguments.length ? (uU.range((FU = Array.from(UU, Cu)).map(eF)), aU) : FU.slice()
      }, aU.rangeRound = function(UU) {
        return aU.range(UU).round(!0)
      }, aU.round = function(UU) {
        return arguments.length ? (tU = !!UU, aU) : tU
      }, aU.clamp = function(UU) {
        return arguments.length ? (uU.clamp(UU), aU) : uU.clamp()
      }, aU.unknown = function(uU) {
        return arguments.length ? (UU = uU, aU) : UU
      }, aU.copy = function() {
        return bF(uU.domain(), FU).round(tU).clamp(uU.clamp()).unknown(UU)
      }, zu.e.apply(aU, arguments), Tu(aU)
    }

    function qF(UU, uU) {
      let FU;
      if (void 0 === uU)
        for (const tU of UU) null != tU && (FU < tU || void 0 === FU && tU >= tU) && (FU = tU);
      else {
        let tU = -1;
        for (let aU of UU) null != (aU = uU(aU, ++tU, UU)) && (FU < aU || void 0 === FU && aU >= aU) && (FU = aU)
      }
      return FU
    }

    function CF(UU, uU) {
      let FU;
      if (void 0 === uU)
        for (const tU of UU) null != tU && (FU > tU || void 0 === FU && tU >= tU) && (FU = tU);
      else {
        let tU = -1;
        for (let aU of UU) null != (aU = uU(aU, ++tU, UU)) && (FU > aU || void 0 === FU && aU >= aU) && (FU = aU)
      }
      return FU
    }

    function vF() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : WU;
      if (UU === WU) return iF;
      if ("function" !== typeof UU) throw new TypeError("compare is not a function");
      return (uU, FU) => {
        const tU = UU(uU, FU);
        return tU || 0 === tU ? tU : (0 === UU(FU, FU)) - (0 === UU(uU, uU))
      }
    }

    function iF(UU, uU) {
      return (null == UU || !(UU >= UU)) - (null == uU || !(uU >= uU)) || (UU < uU ? -1 : UU > uU ? 1 : 0)
    }

    function sF(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1 / 0,
        aU = arguments.length > 4 ? arguments[4] : void 0;
      if (uU = Math.floor(uU), FU = Math.floor(Math.max(0, FU)), tU = Math.floor(Math.min(UU.length - 1, tU)), !(FU <= uU && uU <= tU)) return UU;
      for (aU = void 0 === aU ? iF : vF(aU); tU > FU;) {
        if (tU - FU > 600) {
          const gU = tU - FU + 1,
            pU = uU - FU + 1,
            nU = Math.log(gU),
            NU = .5 * Math.exp(2 * nU / 3),
            dU = .5 * Math.sqrt(nU * NU * (gU - NU) / gU) * (pU - gU / 2 < 0 ? -1 : 1);
          sF(UU, uU, Math.max(FU, Math.floor(uU - pU * NU / gU + dU)), Math.min(tU, Math.floor(uU + (gU - pU) * NU / gU + dU)), aU)
        }
        const gU = UU[uU];
        let pU = FU,
          nU = tU;
        for (GF(UU, FU, uU), aU(UU[tU], gU) > 0 && GF(UU, FU, tU); pU < nU;) {
          for (GF(UU, pU, nU), ++pU, --nU; aU(UU[pU], gU) < 0;) ++pU;
          for (; aU(UU[nU], gU) > 0;) --nU
        }
        0 === aU(UU[FU], gU) ? GF(UU, FU, nU) : (++nU, GF(UU, nU, tU)), nU <= uU && (FU = nU + 1), uU <= nU && (tU = nU - 1)
      }
      return UU
    }

    function GF(UU, uU, FU) {
      const tU = UU[uU];
      UU[uU] = UU[FU], UU[FU] = tU
    }

    function PF(UU, uU, FU) {
      if (UU = Float64Array.from(function*(UU, uU) {
          if (void 0 === uU)
            for (let FU of UU) null != FU && (FU = +FU) >= FU && (yield FU);
          else {
            let FU = -1;
            for (let tU of UU) null != (tU = uU(tU, ++FU, UU)) && (tU = +tU) >= tU && (yield tU)
          }
        }(UU, FU)), (tU = UU.length) && !isNaN(uU = +uU)) {
        if (uU <= 0 || tU < 2) return CF(UU);
        if (uU >= 1) return qF(UU);
        var tU, aU = (tU - 1) * uU,
          gU = Math.floor(aU),
          pU = qF(sF(UU, gU).subarray(0, gU + 1));
        return pU + (CF(UU.subarray(gU + 1)) - pU) * (aU - gU)
      }
    }

    function hF(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : eU;
      if ((tU = UU.length) && !isNaN(uU = +uU)) {
        if (uU <= 0 || tU < 2) return +FU(UU[0], 0, UU);
        if (uU >= 1) return +FU(UU[tU - 1], tU - 1, UU);
        var tU, aU = (tU - 1) * uU,
          gU = Math.floor(aU),
          pU = +FU(UU[gU], gU, UU);
        return pU + (+FU(UU[gU + 1], gU + 1, UU) - pU) * (aU - gU)
      }
    }

    function EF() {
      var UU, uU = [],
        FU = [],
        tU = [];

      function aU() {
        var UU = 0,
          aU = Math.max(1, FU.length);
        for (tU = new Array(aU - 1); ++UU < aU;) tU[UU - 1] = hF(uU, UU / aU);
        return gU
      }

      function gU(uU) {
        return null == uU || isNaN(uU = +uU) ? UU : FU[CU(tU, uU)]
      }
      return gU.invertExtent = function(UU) {
        var aU = FU.indexOf(UU);
        return aU < 0 ? [NaN, NaN] : [aU > 0 ? tU[aU - 1] : uU[0], aU < tU.length ? tU[aU] : uU[uU.length - 1]]
      }, gU.domain = function(UU) {
        if (!arguments.length) return uU.slice();
        uU = [];
        for (let FU of UU) null == FU || isNaN(FU = +FU) || uU.push(FU);
        return uU.sort(WU), aU()
      }, gU.range = function(UU) {
        return arguments.length ? (FU = Array.from(UU), aU()) : FU.slice()
      }, gU.unknown = function(uU) {
        return arguments.length ? (UU = uU, gU) : UU
      }, gU.quantiles = function() {
        return tU.slice()
      }, gU.copy = function() {
        return EF().domain(uU).range(FU).unknown(UU)
      }, zu.e.apply(gU, arguments)
    }

    function yF() {
      var UU, uU = 0,
        FU = 1,
        tU = 1,
        aU = [.5],
        gU = [0, 1];

      function pU(uU) {
        return null != uU && uU <= uU ? gU[CU(aU, uU, 0, tU)] : UU
      }

      function nU() {
        var UU = -1;
        for (aU = new Array(tU); ++UU < tU;) aU[UU] = ((UU + 1) * FU - (UU - tU) * uU) / (tU + 1);
        return pU
      }
      return pU.domain = function(UU) {
        return arguments.length ? ([uU, FU] = UU, uU = +uU, FU = +FU, nU()) : [uU, FU]
      }, pU.range = function(UU) {
        return arguments.length ? (tU = (gU = Array.from(UU)).length - 1, nU()) : gU.slice()
      }, pU.invertExtent = function(UU) {
        var pU = gU.indexOf(UU);
        return pU < 0 ? [NaN, NaN] : pU < 1 ? [uU, aU[0]] : pU >= tU ? [aU[tU - 1], FU] : [aU[pU - 1], aU[pU]]
      }, pU.unknown = function(uU) {
        return arguments.length ? (UU = uU, pU) : pU
      }, pU.thresholds = function() {
        return aU.slice()
      }, pU.copy = function() {
        return yF().domain([uU, FU]).range(gU).unknown(UU)
      }, zu.e.apply(Tu(pU), arguments)
    }

    function cF() {
      var UU, uU = [.5],
        FU = [0, 1],
        tU = 1;

      function aU(aU) {
        return null != aU && aU <= aU ? FU[CU(uU, aU, 0, tU)] : UU
      }
      return aU.domain = function(UU) {
        return arguments.length ? (uU = Array.from(UU), tU = Math.min(uU.length, FU.length - 1), aU) : uU.slice()
      }, aU.range = function(UU) {
        return arguments.length ? (FU = Array.from(UU), tU = Math.min(uU.length, FU.length - 1), aU) : FU.slice()
      }, aU.invertExtent = function(UU) {
        var tU = FU.indexOf(UU);
        return [uU[tU - 1], uU[tU]]
      }, aU.unknown = function(uU) {
        return arguments.length ? (UU = uU, aU) : UU
      }, aU.copy = function() {
        return cF().domain(uU).range(FU).unknown(UU)
      }, zu.e.apply(aU, arguments)
    }
    const zF = 1e3,
      JF = 6e4,
      SF = 36e5,
      ZF = 864e5,
      jF = 6048e5,
      QF = 2592e6,
      rF = 31536e6,
      IF = new Date,
      kF = new Date;

    function BF(UU, uU, FU, tU) {
      function aU(uU) {
        return UU(uU = 0 === arguments.length ? new Date : new Date(+uU)), uU
      }
      return aU.floor = uU => (UU(uU = new Date(+uU)), uU), aU.ceil = FU => (UU(FU = new Date(FU - 1)), uU(FU, 1), UU(FU), FU), aU.round = UU => {
        const uU = aU(UU),
          FU = aU.ceil(UU);
        return UU - uU < FU - UU ? uU : FU
      }, aU.offset = (UU, FU) => (uU(UU = new Date(+UU), null == FU ? 1 : Math.floor(FU)), UU), aU.range = (FU, tU, gU) => {
        const pU = [];
        if (FU = aU.ceil(FU), gU = null == gU ? 1 : Math.floor(gU), !(FU < tU) || !(gU > 0)) return pU;
        let nU;
        do {
          pU.push(nU = new Date(+FU)), uU(FU, gU), UU(FU)
        } while (nU < FU && FU < tU);
        return pU
      }, aU.filter = FU => BF((uU => {
        if (uU >= uU)
          for (; UU(uU), !FU(uU);) uU.setTime(uU - 1)
      }), ((UU, tU) => {
        if (UU >= UU)
          if (tU < 0)
            for (; ++tU <= 0;)
              for (; uU(UU, -1), !FU(UU););
          else
            for (; --tU >= 0;)
              for (; uU(UU, 1), !FU(UU););
      })), FU && (aU.count = (uU, tU) => (IF.setTime(+uU), kF.setTime(+tU), UU(IF), UU(kF), Math.floor(FU(IF, kF))), aU.every = UU => (UU = Math.floor(UU), isFinite(UU) && UU > 0 ? UU > 1 ? aU.filter(tU ? uU => tU(uU) % UU === 0 : uU => aU.count(0, uU) % UU === 0) : aU : null)), aU
    }
    const MF = BF((() => {}), ((UU, uU) => {
      UU.setTime(+UU + uU)
    }), ((UU, uU) => uU - UU));
    MF.every = UU => (UU = Math.floor(UU), isFinite(UU) && UU > 0 ? UU > 1 ? BF((uU => {
      uU.setTime(Math.floor(uU / UU) * UU)
    }), ((uU, FU) => {
      uU.setTime(+uU + FU * UU)
    }), ((uU, FU) => (FU - uU) / UU)) : MF : null);
    MF.range;
    const XF = BF((UU => {
        UU.setTime(UU - UU.getMilliseconds())
      }), ((UU, uU) => {
        UU.setTime(+UU + uU * zF)
      }), ((UU, uU) => (uU - UU) / zF), (UU => UU.getUTCSeconds())),
      RF = (XF.range, BF((UU => {
        UU.setTime(UU - UU.getMilliseconds() - UU.getSeconds() * zF)
      }), ((UU, uU) => {
        UU.setTime(+UU + uU * JF)
      }), ((UU, uU) => (uU - UU) / JF), (UU => UU.getMinutes()))),
      fF = (RF.range, BF((UU => {
        UU.setUTCSeconds(0, 0)
      }), ((UU, uU) => {
        UU.setTime(+UU + uU * JF)
      }), ((UU, uU) => (uU - UU) / JF), (UU => UU.getUTCMinutes()))),
      lF = (fF.range, BF((UU => {
        UU.setTime(UU - UU.getMilliseconds() - UU.getSeconds() * zF - UU.getMinutes() * JF)
      }), ((UU, uU) => {
        UU.setTime(+UU + uU * SF)
      }), ((UU, uU) => (uU - UU) / SF), (UU => UU.getHours()))),
      OF = (lF.range, BF((UU => {
        UU.setUTCMinutes(0, 0, 0)
      }), ((UU, uU) => {
        UU.setTime(+UU + uU * SF)
      }), ((UU, uU) => (uU - UU) / SF), (UU => UU.getUTCHours()))),
      TF = (OF.range, BF((UU => UU.setHours(0, 0, 0, 0)), ((UU, uU) => UU.setDate(UU.getDate() + uU)), ((UU, uU) => (uU - UU - (uU.getTimezoneOffset() - UU.getTimezoneOffset()) * JF) / ZF), (UU => UU.getDate() - 1))),
      HF = (TF.range, BF((UU => {
        UU.setUTCHours(0, 0, 0, 0)
      }), ((UU, uU) => {
        UU.setUTCDate(UU.getUTCDate() + uU)
      }), ((UU, uU) => (uU - UU) / ZF), (UU => UU.getUTCDate() - 1))),
      mF = (HF.range, BF((UU => {
        UU.setUTCHours(0, 0, 0, 0)
      }), ((UU, uU) => {
        UU.setUTCDate(UU.getUTCDate() + uU)
      }), ((UU, uU) => (uU - UU) / ZF), (UU => Math.floor(UU / ZF))));
    mF.range;

    function wF(UU) {
      return BF((uU => {
        uU.setDate(uU.getDate() - (uU.getDay() + 7 - UU) % 7), uU.setHours(0, 0, 0, 0)
      }), ((UU, uU) => {
        UU.setDate(UU.getDate() + 7 * uU)
      }), ((UU, uU) => (uU - UU - (uU.getTimezoneOffset() - UU.getTimezoneOffset()) * JF) / jF))
    }
    const YF = wF(0),
      VF = wF(1),
      DF = wF(2),
      Ut = wF(3),
      ut = wF(4),
      Ft = wF(5),
      tt = wF(6);
    YF.range, VF.range, DF.range, Ut.range, ut.range, Ft.range, tt.range;

    function gt(UU) {
      return BF((uU => {
        uU.setUTCDate(uU.getUTCDate() - (uU.getUTCDay() + 7 - UU) % 7), uU.setUTCHours(0, 0, 0, 0)
      }), ((UU, uU) => {
        UU.setUTCDate(UU.getUTCDate() + 7 * uU)
      }), ((UU, uU) => (uU - UU) / jF))
    }
    const pt = gt(0),
      nt = gt(1),
      Nt = gt(2),
      dt = gt(3),
      At = gt(4),
      ot = gt(5),
      Wt = gt(6),
      Kt = (pt.range, nt.range, Nt.range, dt.range, At.range, ot.range, Wt.range, BF((UU => {
        UU.setDate(1), UU.setHours(0, 0, 0, 0)
      }), ((UU, uU) => {
        UU.setMonth(UU.getMonth() + uU)
      }), ((UU, uU) => uU.getMonth() - UU.getMonth() + 12 * (uU.getFullYear() - UU.getFullYear())), (UU => UU.getMonth()))),
      xt = (Kt.range, BF((UU => {
        UU.setUTCDate(1), UU.setUTCHours(0, 0, 0, 0)
      }), ((UU, uU) => {
        UU.setUTCMonth(UU.getUTCMonth() + uU)
      }), ((UU, uU) => uU.getUTCMonth() - UU.getUTCMonth() + 12 * (uU.getUTCFullYear() - UU.getUTCFullYear())), (UU => UU.getUTCMonth()))),
      Lt = (xt.range, BF((UU => {
        UU.setMonth(0, 1), UU.setHours(0, 0, 0, 0)
      }), ((UU, uU) => {
        UU.setFullYear(UU.getFullYear() + uU)
      }), ((UU, uU) => uU.getFullYear() - UU.getFullYear()), (UU => UU.getFullYear())));
    Lt.every = UU => isFinite(UU = Math.floor(UU)) && UU > 0 ? BF((uU => {
      uU.setFullYear(Math.floor(uU.getFullYear() / UU) * UU), uU.setMonth(0, 1), uU.setHours(0, 0, 0, 0)
    }), ((uU, FU) => {
      uU.setFullYear(uU.getFullYear() + FU * UU)
    })) : null;
    Lt.range;
    const et = BF((UU => {
      UU.setUTCMonth(0, 1), UU.setUTCHours(0, 0, 0, 0)
    }), ((UU, uU) => {
      UU.setUTCFullYear(UU.getUTCFullYear() + uU)
    }), ((UU, uU) => uU.getUTCFullYear() - UU.getUTCFullYear()), (UU => UU.getUTCFullYear()));
    et.every = UU => isFinite(UU = Math.floor(UU)) && UU > 0 ? BF((uU => {
      uU.setUTCFullYear(Math.floor(uU.getUTCFullYear() / UU) * UU), uU.setUTCMonth(0, 1), uU.setUTCHours(0, 0, 0, 0)
    }), ((uU, FU) => {
      uU.setUTCFullYear(uU.getUTCFullYear() + FU * UU)
    })) : null;
    et.range;

    function bt(UU, uU, FU, tU, aU, gU) {
      const pU = [
        [XF, 1, zF],
        [XF, 5, 5e3],
        [XF, 15, 15e3],
        [XF, 30, 3e4],
        [gU, 1, JF],
        [gU, 5, 3e5],
        [gU, 15, 9e5],
        [gU, 30, 18e5],
        [aU, 1, SF],
        [aU, 3, 108e5],
        [aU, 6, 216e5],
        [aU, 12, 432e5],
        [tU, 1, ZF],
        [tU, 2, 1728e5],
        [FU, 1, jF],
        [uU, 1, QF],
        [uU, 3, 7776e6],
        [UU, 1, rF]
      ];

      function nU(uU, FU, tU) {
        const aU = Math.abs(FU - uU) / tU,
          gU = xU((UU => {
            let [, , uU] = UU;
            return uU
          })).right(pU, aU);
        if (gU === pU.length) return UU.every(oU(uU / rF, FU / rF, tU));
        if (0 === gU) return MF.every(Math.max(oU(uU, FU, tU), 1));
        const [nU, NU] = pU[aU / pU[gU - 1][2] < pU[gU][2] / aU ? gU - 1 : gU];
        return nU.every(NU)
      }
      return [function(UU, uU, FU) {
        const tU = uU < UU;
        tU && ([UU, uU] = [uU, UU]);
        const aU = FU && "function" === typeof FU.range ? FU : nU(UU, uU, FU),
          gU = aU ? aU.range(UU, +uU + 1) : [];
        return tU ? gU.reverse() : gU
      }, nU]
    }
    const [qt, Ct] = bt(et, xt, pt, mF, OF, fF), [vt, it] = bt(Lt, Kt, YF, TF, lF, RF);

    function st(UU) {
      if (0 <= UU.y && UU.y < 100) {
        var uU = new Date(-1, UU.m, UU.d, UU.H, UU.M, UU.S, UU.L);
        return uU.setFullYear(UU.y), uU
      }
      return new Date(UU.y, UU.m, UU.d, UU.H, UU.M, UU.S, UU.L)
    }

    function Gt(UU) {
      if (0 <= UU.y && UU.y < 100) {
        var uU = new Date(Date.UTC(-1, UU.m, UU.d, UU.H, UU.M, UU.S, UU.L));
        return uU.setUTCFullYear(UU.y), uU
      }
      return new Date(Date.UTC(UU.y, UU.m, UU.d, UU.H, UU.M, UU.S, UU.L))
    }

    function Pt(UU, uU, FU) {
      return {
        y: UU,
        m: uU,
        d: FU,
        H: 0,
        M: 0,
        S: 0,
        L: 0
      }
    }
    var ht, Et, yt, ct = {
        "-": "",
        _: " ",
        0: "0"
      },
      zt = /^\s*\d+/,
      Jt = /^%/,
      St = /[\\^$*+?|[\]().{}]/g;

    function Zt(UU, uU, FU) {
      var tU = UU < 0 ? "-" : "",
        aU = (tU ? -UU : UU) + "",
        gU = aU.length;
      return tU + (gU < FU ? new Array(FU - gU + 1).join(uU) + aU : aU)
    }

    function jt(UU) {
      return UU.replace(St, "\\$&")
    }

    function Qt(UU) {
      return new RegExp("^(?:" + UU.map(jt).join("|") + ")", "i")
    }

    function rt(UU) {
      return new Map(UU.map(((UU, uU) => [UU.toLowerCase(), uU])))
    }

    function It(UU, uU, FU) {
      var tU = zt.exec(uU.slice(FU, FU + 1));
      return tU ? (UU.w = +tU[0], FU + tU[0].length) : -1
    }

    function kt(UU, uU, FU) {
      var tU = zt.exec(uU.slice(FU, FU + 1));
      return tU ? (UU.u = +tU[0], FU + tU[0].length) : -1
    }

    function Bt(UU, uU, FU) {
      var tU = zt.exec(uU.slice(FU, FU + 2));
      return tU ? (UU.U = +tU[0], FU + tU[0].length) : -1
    }

    function Mt(UU, uU, FU) {
      var tU = zt.exec(uU.slice(FU, FU + 2));
      return tU ? (UU.V = +tU[0], FU + tU[0].length) : -1
    }

    function Xt(UU, uU, FU) {
      var tU = zt.exec(uU.slice(FU, FU + 2));
      return tU ? (UU.W = +tU[0], FU + tU[0].length) : -1
    }

    function Rt(UU, uU, FU) {
      var tU = zt.exec(uU.slice(FU, FU + 4));
      return tU ? (UU.y = +tU[0], FU + tU[0].length) : -1
    }

    function ft(UU, uU, FU) {
      var tU = zt.exec(uU.slice(FU, FU + 2));
      return tU ? (UU.y = +tU[0] + (+tU[0] > 68 ? 1900 : 2e3), FU + tU[0].length) : -1
    }

    function lt(UU, uU, FU) {
      var tU = /^(Z)|([+-]\d\d)(?::?(\d\d))?/.exec(uU.slice(FU, FU + 6));
      return tU ? (UU.Z = tU[1] ? 0 : -(tU[2] + (tU[3] || "00")), FU + tU[0].length) : -1
    }

    function Ot(UU, uU, FU) {
      var tU = zt.exec(uU.slice(FU, FU + 1));
      return tU ? (UU.q = 3 * tU[0] - 3, FU + tU[0].length) : -1
    }

    function Tt(UU, uU, FU) {
      var tU = zt.exec(uU.slice(FU, FU + 2));
      return tU ? (UU.m = tU[0] - 1, FU + tU[0].length) : -1
    }

    function Ht(UU, uU, FU) {
      var tU = zt.exec(uU.slice(FU, FU + 2));
      return tU ? (UU.d = +tU[0], FU + tU[0].length) : -1
    }

    function mt(UU, uU, FU) {
      var tU = zt.exec(uU.slice(FU, FU + 3));
      return tU ? (UU.m = 0, UU.d = +tU[0], FU + tU[0].length) : -1
    }

    function wt(UU, uU, FU) {
      var tU = zt.exec(uU.slice(FU, FU + 2));
      return tU ? (UU.H = +tU[0], FU + tU[0].length) : -1
    }

    function Yt(UU, uU, FU) {
      var tU = zt.exec(uU.slice(FU, FU + 2));
      return tU ? (UU.M = +tU[0], FU + tU[0].length) : -1
    }

    function Vt(UU, uU, FU) {
      var tU = zt.exec(uU.slice(FU, FU + 2));
      return tU ? (UU.S = +tU[0], FU + tU[0].length) : -1
    }

    function Dt(UU, uU, FU) {
      var tU = zt.exec(uU.slice(FU, FU + 3));
      return tU ? (UU.L = +tU[0], FU + tU[0].length) : -1
    }

    function Ua(UU, uU, FU) {
      var tU = zt.exec(uU.slice(FU, FU + 6));
      return tU ? (UU.L = Math.floor(tU[0] / 1e3), FU + tU[0].length) : -1
    }

    function ua(UU, uU, FU) {
      var tU = Jt.exec(uU.slice(FU, FU + 1));
      return tU ? FU + tU[0].length : -1
    }

    function Fa(UU, uU, FU) {
      var tU = zt.exec(uU.slice(FU));
      return tU ? (UU.Q = +tU[0], FU + tU[0].length) : -1
    }

    function ta(UU, uU, FU) {
      var tU = zt.exec(uU.slice(FU));
      return tU ? (UU.s = +tU[0], FU + tU[0].length) : -1
    }

    function aa(UU, uU) {
      return Zt(UU.getDate(), uU, 2)
    }

    function ga(UU, uU) {
      return Zt(UU.getHours(), uU, 2)
    }

    function pa(UU, uU) {
      return Zt(UU.getHours() % 12 || 12, uU, 2)
    }

    function na(UU, uU) {
      return Zt(1 + TF.count(Lt(UU), UU), uU, 3)
    }

    function Na(UU, uU) {
      return Zt(UU.getMilliseconds(), uU, 3)
    }

    function da(UU, uU) {
      return Na(UU, uU) + "000"
    }

    function Aa(UU, uU) {
      return Zt(UU.getMonth() + 1, uU, 2)
    }

    function oa(UU, uU) {
      return Zt(UU.getMinutes(), uU, 2)
    }

    function Wa(UU, uU) {
      return Zt(UU.getSeconds(), uU, 2)
    }

    function Ka(UU) {
      var uU = UU.getDay();
      return 0 === uU ? 7 : uU
    }

    function xa(UU, uU) {
      return Zt(YF.count(Lt(UU) - 1, UU), uU, 2)
    }

    function La(UU) {
      var uU = UU.getDay();
      return uU >= 4 || 0 === uU ? ut(UU) : ut.ceil(UU)
    }

    function ea(UU, uU) {
      return UU = La(UU), Zt(ut.count(Lt(UU), UU) + (4 === Lt(UU).getDay()), uU, 2)
    }

    function ba(UU) {
      return UU.getDay()
    }

    function qa(UU, uU) {
      return Zt(VF.count(Lt(UU) - 1, UU), uU, 2)
    }

    function Ca(UU, uU) {
      return Zt(UU.getFullYear() % 100, uU, 2)
    }

    function va(UU, uU) {
      return Zt((UU = La(UU)).getFullYear() % 100, uU, 2)
    }

    function ia(UU, uU) {
      return Zt(UU.getFullYear() % 1e4, uU, 4)
    }

    function sa(UU, uU) {
      var FU = UU.getDay();
      return Zt((UU = FU >= 4 || 0 === FU ? ut(UU) : ut.ceil(UU)).getFullYear() % 1e4, uU, 4)
    }

    function Ga(UU) {
      var uU = UU.getTimezoneOffset();
      return (uU > 0 ? "-" : (uU *= -1, "+")) + Zt(uU / 60 | 0, "0", 2) + Zt(uU % 60, "0", 2)
    }

    function Pa(UU, uU) {
      return Zt(UU.getUTCDate(), uU, 2)
    }

    function ha(UU, uU) {
      return Zt(UU.getUTCHours(), uU, 2)
    }

    function Ea(UU, uU) {
      return Zt(UU.getUTCHours() % 12 || 12, uU, 2)
    }

    function ya(UU, uU) {
      return Zt(1 + HF.count(et(UU), UU), uU, 3)
    }

    function ca(UU, uU) {
      return Zt(UU.getUTCMilliseconds(), uU, 3)
    }

    function za(UU, uU) {
      return ca(UU, uU) + "000"
    }

    function Ja(UU, uU) {
      return Zt(UU.getUTCMonth() + 1, uU, 2)
    }

    function Sa(UU, uU) {
      return Zt(UU.getUTCMinutes(), uU, 2)
    }

    function Za(UU, uU) {
      return Zt(UU.getUTCSeconds(), uU, 2)
    }

    function ja(UU) {
      var uU = UU.getUTCDay();
      return 0 === uU ? 7 : uU
    }

    function Qa(UU, uU) {
      return Zt(pt.count(et(UU) - 1, UU), uU, 2)
    }

    function ra(UU) {
      var uU = UU.getUTCDay();
      return uU >= 4 || 0 === uU ? At(UU) : At.ceil(UU)
    }

    function Ia(UU, uU) {
      return UU = ra(UU), Zt(At.count(et(UU), UU) + (4 === et(UU).getUTCDay()), uU, 2)
    }

    function ka(UU) {
      return UU.getUTCDay()
    }

    function Ba(UU, uU) {
      return Zt(nt.count(et(UU) - 1, UU), uU, 2)
    }

    function Ma(UU, uU) {
      return Zt(UU.getUTCFullYear() % 100, uU, 2)
    }

    function Xa(UU, uU) {
      return Zt((UU = ra(UU)).getUTCFullYear() % 100, uU, 2)
    }

    function Ra(UU, uU) {
      return Zt(UU.getUTCFullYear() % 1e4, uU, 4)
    }

    function fa(UU, uU) {
      var FU = UU.getUTCDay();
      return Zt((UU = FU >= 4 || 0 === FU ? At(UU) : At.ceil(UU)).getUTCFullYear() % 1e4, uU, 4)
    }

    function la() {
      return "+0000"
    }

    function Oa() {
      return "%"
    }

    function Ta(UU) {
      return +UU
    }

    function Ha(UU) {
      return Math.floor(+UU / 1e3)
    }

    function ma(UU) {
      return new Date(UU)
    }

    function wa(UU) {
      return UU instanceof Date ? +UU : +new Date(+UU)
    }

    function Ya(UU, uU, FU, tU, aU, gU, pU, nU, NU, dU) {
      var AU = yu(),
        oU = AU.invert,
        WU = AU.domain,
        KU = dU(".%L"),
        xU = dU(":%S"),
        LU = dU("%I:%M"),
        eU = dU("%I %p"),
        bU = dU("%a %d"),
        qU = dU("%b %d"),
        CU = dU("%B"),
        vU = dU("%Y");

      function iU(UU) {
        return (NU(UU) < UU ? KU : nU(UU) < UU ? xU : pU(UU) < UU ? LU : gU(UU) < UU ? eU : tU(UU) < UU ? aU(UU) < UU ? bU : qU : FU(UU) < UU ? CU : vU)(UU)
      }
      return AU.invert = function(UU) {
        return new Date(oU(UU))
      }, AU.domain = function(UU) {
        return arguments.length ? WU(Array.from(UU, wa)) : WU().map(ma)
      }, AU.ticks = function(uU) {
        var FU = WU();
        return UU(FU[0], FU[FU.length - 1], null == uU ? 10 : uU)
      }, AU.tickFormat = function(UU, uU) {
        return null == uU ? iU : dU(uU)
      }, AU.nice = function(UU) {
        var FU = WU();
        return UU && "function" === typeof UU.range || (UU = uU(FU[0], FU[FU.length - 1], null == UU ? 10 : UU)), UU ? WU(wu(FU, UU)) : AU
      }, AU.copy = function() {
        return hu(AU, Ya(UU, uU, FU, tU, aU, gU, pU, nU, NU, dU))
      }, AU
    }

    function Va() {
      return zu.e.apply(Ya(vt, it, Lt, Kt, YF, TF, lF, RF, XF, Et).domain([new Date(2e3, 0, 1), new Date(2e3, 0, 2)]), arguments)
    }

    function Da() {
      return zu.e.apply(Ya(qt, Ct, et, xt, pt, HF, OF, fF, XF, yt).domain([Date.UTC(2e3, 0, 1), Date.UTC(2e3, 0, 2)]), arguments)
    }

    function Ug() {
      var UU, uU, FU, tU, aU, gU = 0,
        pU = 1,
        nU = iu,
        NU = !1;

      function dU(uU) {
        return null == uU || isNaN(uU = +uU) ? aU : nU(0 === FU ? .5 : (uU = (tU(uU) - UU) * FU, NU ? Math.max(0, Math.min(1, uU)) : uU))
      }

      function AU(UU) {
        return function(uU) {
          var FU, tU;
          return arguments.length ? ([FU, tU] = uU, nU = UU(FU, tU), dU) : [nU(0), nU(1)]
        }
      }
      return dU.domain = function(aU) {
          return arguments.length ? ([gU, pU] = aU, UU = tU(gU = +gU), uU = tU(pU = +pU), FU = UU === uU ? 0 : 1 / (uU - UU), dU) : [gU, pU]
        }, dU.clamp = function(UU) {
          return arguments.length ? (NU = !!UU, dU) : NU
        }, dU.interpolator = function(UU) {
          return arguments.length ? (nU = UU, dU) : nU
        }, dU.range = AU(bu), dU.rangeRound = AU(qu), dU.unknown = function(UU) {
          return arguments.length ? (aU = UU, dU) : aU
        },
        function(aU) {
          return tU = aU, UU = aU(gU), uU = aU(pU), FU = UU === uU ? 0 : 1 / (uU - UU), dU
        }
    }

    function ug(UU, uU) {
      return uU.domain(UU.domain()).interpolator(UU.interpolator()).clamp(UU.clamp()).unknown(UU.unknown())
    }

    function Fg() {
      var UU = Tu(Ug()(iu));
      return UU.copy = function() {
        return ug(UU, Fg())
      }, zu.c.apply(UU, arguments)
    }

    function tg() {
      var UU = tF(Ug()).domain([1, 10]);
      return UU.copy = function() {
        return ug(UU, tg()).base(UU.base())
      }, zu.c.apply(UU, arguments)
    }

    function ag() {
      var UU = nF(Ug());
      return UU.copy = function() {
        return ug(UU, ag()).constant(UU.constant())
      }, zu.c.apply(UU, arguments)
    }

    function gg() {
      var UU = KF(Ug());
      return UU.copy = function() {
        return ug(UU, gg()).exponent(UU.exponent())
      }, zu.c.apply(UU, arguments)
    }

    function pg() {
      return gg.apply(null, arguments).exponent(.5)
    }

    function ng() {
      var UU = [],
        uU = iu;

      function FU(FU) {
        if (null != FU && !isNaN(FU = +FU)) return uU((CU(UU, FU, 1) - 1) / (UU.length - 1))
      }
      return FU.domain = function(uU) {
        if (!arguments.length) return UU.slice();
        UU = [];
        for (let FU of uU) null == FU || isNaN(FU = +FU) || UU.push(FU);
        return UU.sort(WU), FU
      }, FU.interpolator = function(UU) {
        return arguments.length ? (uU = UU, FU) : uU
      }, FU.range = function() {
        return UU.map(((FU, tU) => uU(tU / (UU.length - 1))))
      }, FU.quantiles = function(uU) {
        return Array.from({
          length: uU + 1
        }, ((FU, tU) => PF(UU, tU / uU)))
      }, FU.copy = function() {
        return ng(uU).domain(UU)
      }, zu.c.apply(FU, arguments)
    }

    function Ng() {
      var UU, uU, FU, tU, aU, gU, pU, nU = 0,
        NU = .5,
        dU = 1,
        AU = 1,
        oU = iu,
        WU = !1;

      function KU(UU) {
        return isNaN(UU = +UU) ? pU : (UU = .5 + ((UU = +gU(UU)) - uU) * (AU * UU < AU * uU ? tU : aU), oU(WU ? Math.max(0, Math.min(1, UU)) : UU))
      }

      function xU(UU) {
        return function(uU) {
          var FU, tU, aU;
          return arguments.length ? ([FU, tU, aU] = uU, oU = function(UU, uU) {
            void 0 === uU && (uU = UU, UU = bu);
            for (var FU = 0, tU = uU.length - 1, aU = uU[0], gU = new Array(tU < 0 ? 0 : tU); FU < tU;) gU[FU] = UU(aU, aU = uU[++FU]);
            return function(UU) {
              var uU = Math.max(0, Math.min(tU - 1, Math.floor(UU *= tU)));
              return gU[uU](UU - uU)
            }
          }(UU, [FU, tU, aU]), KU) : [oU(0), oU(.5), oU(1)]
        }
      }
      return KU.domain = function(pU) {
          return arguments.length ? ([nU, NU, dU] = pU, UU = gU(nU = +nU), uU = gU(NU = +NU), FU = gU(dU = +dU), tU = UU === uU ? 0 : .5 / (uU - UU), aU = uU === FU ? 0 : .5 / (FU - uU), AU = uU < UU ? -1 : 1, KU) : [nU, NU, dU]
        }, KU.clamp = function(UU) {
          return arguments.length ? (WU = !!UU, KU) : WU
        }, KU.interpolator = function(UU) {
          return arguments.length ? (oU = UU, KU) : oU
        }, KU.range = xU(bu), KU.rangeRound = xU(qu), KU.unknown = function(UU) {
          return arguments.length ? (pU = UU, KU) : pU
        },
        function(pU) {
          return gU = pU, UU = pU(nU), uU = pU(NU), FU = pU(dU), tU = UU === uU ? 0 : .5 / (uU - UU), aU = uU === FU ? 0 : .5 / (FU - uU), AU = uU < UU ? -1 : 1, KU
        }
    }

    function dg() {
      var UU = Tu(Ng()(iu));
      return UU.copy = function() {
        return ug(UU, dg())
      }, zu.c.apply(UU, arguments)
    }

    function Ag() {
      var UU = tF(Ng()).domain([.1, 1, 10]);
      return UU.copy = function() {
        return ug(UU, Ag()).base(UU.base())
      }, zu.c.apply(UU, arguments)
    }

    function og() {
      var UU = nF(Ng());
      return UU.copy = function() {
        return ug(UU, og()).constant(UU.constant())
      }, zu.c.apply(UU, arguments)
    }

    function Wg() {
      var UU = KF(Ng());
      return UU.copy = function() {
        return ug(UU, Wg()).exponent(UU.exponent())
      }, zu.c.apply(UU, arguments)
    }

    function Kg() {
      return Wg.apply(null, arguments).exponent(.5)
    }

    function xg(UU, uU) {
      if ((aU = UU.length) > 1)
        for (var FU, tU, aU, gU = 1, pU = UU[uU[0]], nU = pU.length; gU < aU; ++gU)
          for (tU = pU, pU = UU[uU[gU]], FU = 0; FU < nU; ++FU) pU[FU][1] += pU[FU][0] = isNaN(tU[FU][1]) ? tU[FU][0] : tU[FU][1]
    }! function(UU) {
      ht = function(UU) {
        var uU = UU.dateTime,
          FU = UU.date,
          tU = UU.time,
          aU = UU.periods,
          gU = UU.days,
          pU = UU.shortDays,
          nU = UU.months,
          NU = UU.shortMonths,
          dU = Qt(aU),
          AU = rt(aU),
          oU = Qt(gU),
          WU = rt(gU),
          KU = Qt(pU),
          xU = rt(pU),
          LU = Qt(nU),
          eU = rt(nU),
          bU = Qt(NU),
          qU = rt(NU),
          CU = {
            a: function(UU) {
              return pU[UU.getDay()]
            },
            A: function(UU) {
              return gU[UU.getDay()]
            },
            b: function(UU) {
              return NU[UU.getMonth()]
            },
            B: function(UU) {
              return nU[UU.getMonth()]
            },
            c: null,
            d: aa,
            e: aa,
            f: da,
            g: va,
            G: sa,
            H: ga,
            I: pa,
            j: na,
            L: Na,
            m: Aa,
            M: oa,
            p: function(UU) {
              return aU[+(UU.getHours() >= 12)]
            },
            q: function(UU) {
              return 1 + ~~(UU.getMonth() / 3)
            },
            Q: Ta,
            s: Ha,
            S: Wa,
            u: Ka,
            U: xa,
            V: ea,
            w: ba,
            W: qa,
            x: null,
            X: null,
            y: Ca,
            Y: ia,
            Z: Ga,
            "%": Oa
          },
          vU = {
            a: function(UU) {
              return pU[UU.getUTCDay()]
            },
            A: function(UU) {
              return gU[UU.getUTCDay()]
            },
            b: function(UU) {
              return NU[UU.getUTCMonth()]
            },
            B: function(UU) {
              return nU[UU.getUTCMonth()]
            },
            c: null,
            d: Pa,
            e: Pa,
            f: za,
            g: Xa,
            G: fa,
            H: ha,
            I: Ea,
            j: ya,
            L: ca,
            m: Ja,
            M: Sa,
            p: function(UU) {
              return aU[+(UU.getUTCHours() >= 12)]
            },
            q: function(UU) {
              return 1 + ~~(UU.getUTCMonth() / 3)
            },
            Q: Ta,
            s: Ha,
            S: Za,
            u: ja,
            U: Qa,
            V: Ia,
            w: ka,
            W: Ba,
            x: null,
            X: null,
            y: Ma,
            Y: Ra,
            Z: la,
            "%": Oa
          },
          iU = {
            a: function(UU, uU, FU) {
              var tU = KU.exec(uU.slice(FU));
              return tU ? (UU.w = xU.get(tU[0].toLowerCase()), FU + tU[0].length) : -1
            },
            A: function(UU, uU, FU) {
              var tU = oU.exec(uU.slice(FU));
              return tU ? (UU.w = WU.get(tU[0].toLowerCase()), FU + tU[0].length) : -1
            },
            b: function(UU, uU, FU) {
              var tU = bU.exec(uU.slice(FU));
              return tU ? (UU.m = qU.get(tU[0].toLowerCase()), FU + tU[0].length) : -1
            },
            B: function(UU, uU, FU) {
              var tU = LU.exec(uU.slice(FU));
              return tU ? (UU.m = eU.get(tU[0].toLowerCase()), FU + tU[0].length) : -1
            },
            c: function(UU, FU, tU) {
              return PU(UU, uU, FU, tU)
            },
            d: Ht,
            e: Ht,
            f: Ua,
            g: ft,
            G: Rt,
            H: wt,
            I: wt,
            j: mt,
            L: Dt,
            m: Tt,
            M: Yt,
            p: function(UU, uU, FU) {
              var tU = dU.exec(uU.slice(FU));
              return tU ? (UU.p = AU.get(tU[0].toLowerCase()), FU + tU[0].length) : -1
            },
            q: Ot,
            Q: Fa,
            s: ta,
            S: Vt,
            u: kt,
            U: Bt,
            V: Mt,
            w: It,
            W: Xt,
            x: function(UU, uU, tU) {
              return PU(UU, FU, uU, tU)
            },
            X: function(UU, uU, FU) {
              return PU(UU, tU, uU, FU)
            },
            y: ft,
            Y: Rt,
            Z: lt,
            "%": ua
          };

        function sU(UU, uU) {
          return function(FU) {
            var tU, aU, gU, pU = [],
              nU = -1,
              NU = 0,
              dU = UU.length;
            for (FU instanceof Date || (FU = new Date(+FU)); ++nU < dU;) 37 === UU.charCodeAt(nU) && (pU.push(UU.slice(NU, nU)), null != (aU = ct[tU = UU.charAt(++nU)]) ? tU = UU.charAt(++nU) : aU = "e" === tU ? " " : "0", (gU = uU[tU]) && (tU = gU(FU, aU)), pU.push(tU), NU = nU + 1);
            return pU.push(UU.slice(NU, nU)), pU.join("")
          }
        }

        function GU(UU, uU) {
          return function(FU) {
            var tU, aU, gU = Pt(1900, void 0, 1);
            if (PU(gU, UU, FU += "", 0) != FU.length) return null;
            if ("Q" in gU) return new Date(gU.Q);
            if ("s" in gU) return new Date(1e3 * gU.s + ("L" in gU ? gU.L : 0));
            if (uU && !("Z" in gU) && (gU.Z = 0), "p" in gU && (gU.H = gU.H % 12 + 12 * gU.p), void 0 === gU.m && (gU.m = "q" in gU ? gU.q : 0), "V" in gU) {
              if (gU.V < 1 || gU.V > 53) return null;
              "w" in gU || (gU.w = 1), "Z" in gU ? (aU = (tU = Gt(Pt(gU.y, 0, 1))).getUTCDay(), tU = aU > 4 || 0 === aU ? nt.ceil(tU) : nt(tU), tU = HF.offset(tU, 7 * (gU.V - 1)), gU.y = tU.getUTCFullYear(), gU.m = tU.getUTCMonth(), gU.d = tU.getUTCDate() + (gU.w + 6) % 7) : (aU = (tU = st(Pt(gU.y, 0, 1))).getDay(), tU = aU > 4 || 0 === aU ? VF.ceil(tU) : VF(tU), tU = TF.offset(tU, 7 * (gU.V - 1)), gU.y = tU.getFullYear(), gU.m = tU.getMonth(), gU.d = tU.getDate() + (gU.w + 6) % 7)
            } else("W" in gU || "U" in gU) && ("w" in gU || (gU.w = "u" in gU ? gU.u % 7 : "W" in gU ? 1 : 0), aU = "Z" in gU ? Gt(Pt(gU.y, 0, 1)).getUTCDay() : st(Pt(gU.y, 0, 1)).getDay(), gU.m = 0, gU.d = "W" in gU ? (gU.w + 6) % 7 + 7 * gU.W - (aU + 5) % 7 : gU.w + 7 * gU.U - (aU + 6) % 7);
            return "Z" in gU ? (gU.H += gU.Z / 100 | 0, gU.M += gU.Z % 100, Gt(gU)) : st(gU)
          }
        }

        function PU(UU, uU, FU, tU) {
          for (var aU, gU, pU = 0, nU = uU.length, NU = FU.length; pU < nU;) {
            if (tU >= NU) return -1;
            if (37 === (aU = uU.charCodeAt(pU++))) {
              if (aU = uU.charAt(pU++), !(gU = iU[aU in ct ? uU.charAt(pU++) : aU]) || (tU = gU(UU, FU, tU)) < 0) return -1
            } else if (aU != FU.charCodeAt(tU++)) return -1
          }
          return tU
        }
        return CU.x = sU(FU, CU), CU.X = sU(tU, CU), CU.c = sU(uU, CU), vU.x = sU(FU, vU), vU.X = sU(tU, vU), vU.c = sU(uU, vU), {
          format: function(UU) {
            var uU = sU(UU += "", CU);
            return uU.toString = function() {
              return UU
            }, uU
          },
          parse: function(UU) {
            var uU = GU(UU += "", !1);
            return uU.toString = function() {
              return UU
            }, uU
          },
          utcFormat: function(UU) {
            var uU = sU(UU += "", vU);
            return uU.toString = function() {
              return UU
            }, uU
          },
          utcParse: function(UU) {
            var uU = GU(UU += "", !0);
            return uU.toString = function() {
              return UU
            }, uU
          }
        }
      }(UU), Et = ht.format, ht.parse, yt = ht.utcFormat, ht.utcParse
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
    var Lg = FU(7898),
      eg = FU(7766);

    function bg(UU) {
      for (var uU = UU.length, FU = new Array(uU); --uU >= 0;) FU[uU] = uU;
      return FU
    }

    function qg(UU, uU) {
      return UU[uU]
    }

    function Cg(UU) {
      const uU = [];
      return uU.key = UU, uU
    }
    var vg = FU(7834),
      ig = FU.n(vg),
      sg = FU(7856),
      Gg = FU.n(sg),
      Pg = FU(7067),
      hg = FU.n(Pg),
      Eg = FU(6898),
      yg = FU.n(Eg),
      cg = FU(6809),
      zg = FU.n(cg),
      Jg = FU(6826),
      Sg = FU.n(Jg),
      Zg = FU(7866),
      jg = FU.n(Zg),
      Qg = FU(6820),
      rg = FU.n(Qg),
      Ig = FU(7715),
      kg = FU.n(Ig),
      Bg = FU(7876),
      Mg = FU.n(Bg),
      Xg = FU(7165),
      Rg = FU.n(Xg),
      fg = FU(7883),
      lg = FU.n(fg);

    function Og(UU) {
      return function(UU) {
        if (Array.isArray(UU)) return Tg(UU)
      }(UU) || function(UU) {
        if ("undefined" !== typeof Symbol && Symbol.iterator in Object(UU)) return Array.from(UU)
      }(UU) || function(UU, uU) {
        if (!UU) return;
        if ("string" === typeof UU) return Tg(UU, uU);
        var FU = Object.prototype.toString.call(UU).slice(8, -1);
        "Object" === FU && UU.constructor && (FU = UU.constructor.name);
        if ("Map" === FU || "Set" === FU) return Array.from(UU);
        if ("Arguments" === FU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FU)) return Tg(UU, uU)
      }(UU) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Tg(UU, uU) {
      (null == uU || uU > UU.length) && (uU = UU.length);
      for (var FU = 0, tU = new Array(uU); FU < uU; FU++) tU[FU] = UU[FU];
      return tU
    }
    var Hg = function(UU) {
        return UU
      },
      mg = {
        "@@functional/placeholder": !0
      },
      wg = function(UU) {
        return UU === mg
      },
      Yg = function(UU) {
        return function uU() {
          return 0 === arguments.length || 1 === arguments.length && wg(arguments.length <= 0 ? void 0 : arguments[0]) ? uU : UU.apply(void 0, arguments)
        }
      },
      Vg = function UU(uU, FU) {
        return 1 === uU ? FU : Yg((function() {
          for (var tU = arguments.length, aU = new Array(tU), gU = 0; gU < tU; gU++) aU[gU] = arguments[gU];
          var pU = aU.filter((function(UU) {
            return UU !== mg
          })).length;
          return pU >= uU ? FU.apply(void 0, aU) : UU(uU - pU, Yg((function() {
            for (var UU = arguments.length, uU = new Array(UU), tU = 0; tU < UU; tU++) uU[tU] = arguments[tU];
            var gU = aU.map((function(UU) {
              return wg(UU) ? uU.shift() : UU
            }));
            return FU.apply(void 0, Og(gU).concat(uU))
          })))
        }))
      },
      Dg = function(UU) {
        return Vg(UU.length, UU)
      },
      Up = function(UU, uU) {
        for (var FU = [], tU = UU; tU < uU; ++tU) FU[tU - UU] = tU;
        return FU
      },
      Fp = Dg((function(UU, uU) {
        return Array.isArray(uU) ? uU.map(UU) : Object.keys(uU).map((function(UU) {
          return uU[UU]
        })).map(UU)
      })),
      tp = function() {
        for (var UU = arguments.length, uU = new Array(UU), FU = 0; FU < UU; FU++) uU[FU] = arguments[FU];
        if (!uU.length) return Hg;
        var tU = uU.reverse(),
          aU = tU[0],
          gU = tU.slice(1);
        return function() {
          return gU.reduce((function(UU, uU) {
            return uU(UU)
          }), aU.apply(void 0, arguments))
        }
      },
      ap = function(UU) {
        return Array.isArray(UU) ? UU.reverse() : UU.split("").reverse.join("")
      },
      gp = function(UU) {
        var uU = null,
          FU = null;
        return function() {
          for (var tU = arguments.length, aU = new Array(tU), gU = 0; gU < tU; gU++) aU[gU] = arguments[gU];
          return uU && aU.every((function(UU, FU) {
            return UU === uU[FU]
          })) ? FU : (uU = aU, FU = UU.apply(void 0, aU))
        }
      };
    const pp = {
      rangeStep: function(UU, uU, FU) {
        for (var tU = new(lg())(UU), aU = 0, gU = []; tU.lt(uU) && aU < 1e5;) gU.push(tU.toNumber()), tU = tU.add(FU), aU++;
        return gU
      },
      getDigitCount: function(UU) {
        return 0 === UU ? 1 : Math.floor(new(lg())(UU).abs().log(10).toNumber()) + 1
      },
      interpolateNumber: Dg((function(UU, uU, FU) {
        var tU = +UU;
        return tU + FU * (+uU - tU)
      })),
      uninterpolateNumber: Dg((function(UU, uU, FU) {
        var tU = uU - +UU;
        return (FU - UU) / (tU = tU || 1 / 0)
      })),
      uninterpolateTruncation: Dg((function(UU, uU, FU) {
        var tU = uU - +UU;
        return tU = tU || 1 / 0, Math.max(0, Math.min(1, (FU - UU) / tU))
      }))
    };

    function np(UU) {
      return function(UU) {
        if (Array.isArray(UU)) return Ap(UU)
      }(UU) || function(UU) {
        if ("undefined" !== typeof Symbol && Symbol.iterator in Object(UU)) return Array.from(UU)
      }(UU) || dp(UU) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Np(UU, uU) {
      return function(UU) {
        if (Array.isArray(UU)) return UU
      }(UU) || function(UU, uU) {
        if ("undefined" === typeof Symbol || !(Symbol.iterator in Object(UU))) return;
        var FU = [],
          tU = !0,
          aU = !1,
          gU = void 0;
        try {
          for (var pU, nU = UU[Symbol.iterator](); !(tU = (pU = nU.next()).done) && (FU.push(pU.value), !uU || FU.length !== uU); tU = !0);
        } catch (NU) {
          aU = !0, gU = NU
        } finally {
          try {
            tU || null == nU.return || nU.return()
          } finally {
            if (aU) throw gU
          }
        }
        return FU
      }(UU, uU) || dp(UU, uU) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function dp(UU, uU) {
      if (UU) {
        if ("string" === typeof UU) return Ap(UU, uU);
        var FU = Object.prototype.toString.call(UU).slice(8, -1);
        return "Object" === FU && UU.constructor && (FU = UU.constructor.name), "Map" === FU || "Set" === FU ? Array.from(UU) : "Arguments" === FU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FU) ? Ap(UU, uU) : void 0
      }
    }

    function Ap(UU, uU) {
      (null == uU || uU > UU.length) && (uU = UU.length);
      for (var FU = 0, tU = new Array(uU); FU < uU; FU++) tU[FU] = UU[FU];
      return tU
    }

    function op(UU) {
      var uU = Np(UU, 2),
        FU = uU[0],
        tU = uU[1],
        aU = FU,
        gU = tU;
      return FU > tU && (aU = tU, gU = FU), [aU, gU]
    }

    function Wp(UU, uU, FU) {
      if (UU.lte(0)) return new(lg())(0);
      var tU = pp.getDigitCount(UU.toNumber()),
        aU = new(lg())(10).pow(tU),
        gU = UU.div(aU),
        pU = 1 !== tU ? .05 : .1,
        nU = new(lg())(Math.ceil(gU.div(pU).toNumber())).add(FU).mul(pU).mul(aU);
      return uU ? nU : new(lg())(Math.ceil(nU))
    }

    function Kp(UU, uU, FU) {
      var tU = 1,
        aU = new(lg())(UU);
      if (!aU.isint() && FU) {
        var gU = Math.abs(UU);
        gU < 1 ? (tU = new(lg())(10).pow(pp.getDigitCount(UU) - 1), aU = new(lg())(Math.floor(aU.div(tU).toNumber())).mul(tU)) : gU > 1 && (aU = new(lg())(Math.floor(UU)))
      } else 0 === UU ? aU = new(lg())(Math.floor((uU - 1) / 2)) : FU || (aU = new(lg())(Math.floor(UU)));
      var pU = Math.floor((uU - 1) / 2);
      return tp(Fp((function(UU) {
        return aU.add(new(lg())(UU - pU).mul(tU)).toNumber()
      })), Up)(0, uU)
    }

    function xp(UU, uU, FU, tU) {
      var aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      if (!Number.isFinite((uU - UU) / (FU - 1))) return {
        step: new(lg())(0),
        tickMin: new(lg())(0),
        tickMax: new(lg())(0)
      };
      var gU, pU = Wp(new(lg())(uU).sub(UU).div(FU - 1), tU, aU);
      gU = UU <= 0 && uU >= 0 ? new(lg())(0) : (gU = new(lg())(UU).add(uU).div(2)).sub(new(lg())(gU).mod(pU));
      var nU = Math.ceil(gU.sub(UU).div(pU).toNumber()),
        NU = Math.ceil(new(lg())(uU).sub(gU).div(pU).toNumber()),
        dU = nU + NU + 1;
      return dU > FU ? xp(UU, uU, FU, tU, aU + 1) : (dU < FU && (NU = uU > 0 ? NU + (FU - dU) : NU, nU = uU > 0 ? nU : nU + (FU - dU)), {
        step: pU,
        tickMin: gU.sub(new(lg())(nU).mul(pU)),
        tickMax: gU.add(new(lg())(NU).mul(pU))
      })
    }
    var Lp = gp((function(UU) {
        var uU = Np(UU, 2),
          FU = uU[0],
          tU = uU[1],
          aU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6,
          gU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          pU = Math.max(aU, 2),
          nU = Np(op([FU, tU]), 2),
          NU = nU[0],
          dU = nU[1];
        if (NU === -1 / 0 || dU === 1 / 0) {
          var AU = dU === 1 / 0 ? [NU].concat(np(Up(0, aU - 1).map((function() {
            return 1 / 0
          })))) : [].concat(np(Up(0, aU - 1).map((function() {
            return -1 / 0
          }))), [dU]);
          return FU > tU ? ap(AU) : AU
        }
        if (NU === dU) return Kp(NU, aU, gU);
        var oU = xp(NU, dU, pU, gU),
          WU = oU.step,
          KU = oU.tickMin,
          xU = oU.tickMax,
          LU = pp.rangeStep(KU, xU.add(new(lg())(.1).mul(WU)), WU);
        return FU > tU ? ap(LU) : LU
      })),
      ep = (gp((function(UU) {
        var uU = Np(UU, 2),
          FU = uU[0],
          tU = uU[1],
          aU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6,
          gU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          pU = Math.max(aU, 2),
          nU = Np(op([FU, tU]), 2),
          NU = nU[0],
          dU = nU[1];
        if (NU === -1 / 0 || dU === 1 / 0) return [FU, tU];
        if (NU === dU) return Kp(NU, aU, gU);
        var AU = Wp(new(lg())(dU).sub(NU).div(pU - 1), gU, 0),
          oU = tp(Fp((function(UU) {
            return new(lg())(NU).add(new(lg())(UU).mul(AU)).toNumber()
          })), Up)(0, pU).filter((function(UU) {
            return UU >= NU && UU <= dU
          }));
        return FU > tU ? ap(oU) : oU
      })), gp((function(UU, uU) {
        var FU = Np(UU, 2),
          tU = FU[0],
          aU = FU[1],
          gU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          pU = Np(op([tU, aU]), 2),
          nU = pU[0],
          NU = pU[1];
        if (nU === -1 / 0 || NU === 1 / 0) return [tU, aU];
        if (nU === NU) return [nU];
        var dU = Math.max(uU, 2),
          AU = Wp(new(lg())(NU).sub(nU).div(dU - 1), gU, 0),
          oU = [].concat(np(pp.rangeStep(new(lg())(nU), new(lg())(NU).sub(new(lg())(.99).mul(AU)), AU)), [NU]);
        return tU > aU ? ap(oU) : oU
      }))),
      bp = FU(7885),
      qp = FU(6805),
      Cp = FU(7076),
      vp = FU(7891);

    function ip(UU) {
      return ip = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, ip(UU)
    }

    function sp(UU) {
      return function(UU) {
        if (Array.isArray(UU)) return Gp(UU)
      }(UU) || function(UU) {
        if ("undefined" !== typeof Symbol && null != UU[Symbol.iterator] || null != UU["@@iterator"]) return Array.from(UU)
      }(UU) || function(UU, uU) {
        if (!UU) return;
        if ("string" === typeof UU) return Gp(UU, uU);
        var FU = Object.prototype.toString.call(UU).slice(8, -1);
        "Object" === FU && UU.constructor && (FU = UU.constructor.name);
        if ("Map" === FU || "Set" === FU) return Array.from(UU);
        if ("Arguments" === FU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FU)) return Gp(UU, uU)
      }(UU) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Gp(UU, uU) {
      (null == uU || uU > UU.length) && (uU = UU.length);
      for (var FU = 0, tU = new Array(uU); FU < uU; FU++) tU[FU] = UU[FU];
      return tU
    }

    function Pp(UU, uU) {
      var FU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var tU = Object.getOwnPropertySymbols(UU);
        uU && (tU = tU.filter((function(uU) {
          return Object.getOwnPropertyDescriptor(UU, uU).enumerable
        }))), FU.push.apply(FU, tU)
      }
      return FU
    }

    function hp(UU) {
      for (var uU = 1; uU < arguments.length; uU++) {
        var FU = null != arguments[uU] ? arguments[uU] : {};
        uU % 2 ? Pp(Object(FU), !0).forEach((function(uU) {
          Ep(UU, uU, FU[uU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(FU)) : Pp(Object(FU)).forEach((function(uU) {
          Object.defineProperty(UU, uU, Object.getOwnPropertyDescriptor(FU, uU))
        }))
      }
      return UU
    }

    function Ep(UU, uU, FU) {
      return (uU = function(UU) {
        var uU = function(UU, uU) {
          if ("object" != ip(UU) || !UU) return UU;
          var FU = UU[Symbol.toPrimitive];
          if (void 0 !== FU) {
            var tU = FU.call(UU, uU || "default");
            if ("object" != ip(tU)) return tU;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === uU ? String : Number)(UU)
        }(UU, "string");
        return "symbol" == ip(uU) ? uU : uU + ""
      }(uU)) in UU ? Object.defineProperty(UU, uU, {
        value: FU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[uU] = FU, UU
    }

    function yp(UU, uU, FU) {
      return hg()(UU) || hg()(uU) ? FU : (0, qp.w)(uU) ? Sg()(UU, uU, FU) : yg()(uU) ? uU(UU) : FU
    }

    function cp(UU, uU, FU, tU) {
      var aU = jg()(UU, (function(UU) {
        return yp(UU, uU)
      }));
      if ("number" === FU) {
        var gU = aU.filter((function(UU) {
          return (0, qp.y)(UU) || parseFloat(UU)
        }));
        return gU.length ? [Gg()(gU), ig()(gU)] : [1 / 0, -1 / 0]
      }
      return (tU ? aU.filter((function(UU) {
        return !hg()(UU)
      })) : aU).map((function(UU) {
        return (0, qp.w)(UU) || UU instanceof Date ? UU : ""
      }))
    }
    var zp = function(UU) {
        var uU, FU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          tU = arguments.length > 2 ? arguments[2] : void 0,
          aU = arguments.length > 3 ? arguments[3] : void 0,
          gU = -1,
          pU = null !== (uU = null === FU || void 0 === FU ? void 0 : FU.length) && void 0 !== uU ? uU : 0;
        if (pU <= 1) return 0;
        if (aU && "angleAxis" === aU.axisType && Math.abs(Math.abs(aU.range[1] - aU.range[0]) - 360) <= 1e-6)
          for (var nU = aU.range, NU = 0; NU < pU; NU++) {
            var dU = NU > 0 ? tU[NU - 1].coordinate : tU[pU - 1].coordinate,
              AU = tU[NU].coordinate,
              oU = NU >= pU - 1 ? tU[0].coordinate : tU[NU + 1].coordinate,
              WU = void 0;
            if ((0, qp.E)(AU - dU) !== (0, qp.E)(oU - AU)) {
              var KU = [];
              if ((0, qp.E)(oU - AU) === (0, qp.E)(nU[1] - nU[0])) {
                WU = oU;
                var xU = AU + nU[1] - nU[0];
                KU[0] = Math.min(xU, (xU + dU) / 2), KU[1] = Math.max(xU, (xU + dU) / 2)
              } else {
                WU = dU;
                var LU = oU + nU[1] - nU[0];
                KU[0] = Math.min(AU, (LU + AU) / 2), KU[1] = Math.max(AU, (LU + AU) / 2)
              }
              var eU = [Math.min(AU, (WU + AU) / 2), Math.max(AU, (WU + AU) / 2)];
              if (UU > eU[0] && UU <= eU[1] || UU >= KU[0] && UU <= KU[1]) {
                gU = tU[NU].index;
                break
              }
            } else {
              var bU = Math.min(dU, oU),
                qU = Math.max(dU, oU);
              if (UU > (bU + AU) / 2 && UU <= (qU + AU) / 2) {
                gU = tU[NU].index;
                break
              }
            }
          } else
            for (var CU = 0; CU < pU; CU++)
              if (0 === CU && UU <= (FU[CU].coordinate + FU[CU + 1].coordinate) / 2 || CU > 0 && CU < pU - 1 && UU > (FU[CU].coordinate + FU[CU - 1].coordinate) / 2 && UU <= (FU[CU].coordinate + FU[CU + 1].coordinate) / 2 || CU === pU - 1 && UU > (FU[CU].coordinate + FU[CU - 1].coordinate) / 2) {
                gU = FU[CU].index;
                break
              } return gU
      },
      Jp = function(UU) {
        var uU, FU, tU = UU.type.displayName,
          aU = null !== (uU = UU.type) && void 0 !== uU && uU.defaultProps ? hp(hp({}, UU.type.defaultProps), UU.props) : UU.props,
          gU = aU.stroke,
          pU = aU.fill;
        switch (tU) {
          case "Line":
            FU = gU;
            break;
          case "Area":
          case "Radar":
            FU = gU && "none" !== gU ? gU : pU;
            break;
          default:
            FU = pU
        }
        return FU
      },
      Sp = function(UU) {
        var uU = UU.barSize,
          FU = UU.totalSize,
          tU = UU.stackGroups,
          aU = void 0 === tU ? {} : tU;
        if (!aU) return {};
        for (var gU = {}, pU = Object.keys(aU), nU = 0, NU = pU.length; nU < NU; nU++)
          for (var dU = aU[pU[nU]].stackGroups, AU = Object.keys(dU), oU = 0, WU = AU.length; oU < WU; oU++) {
            var KU = dU[AU[oU]],
              xU = KU.items,
              LU = KU.cateAxisId,
              eU = xU.filter((function(UU) {
                return (0, Cp.j)(UU.type).indexOf("Bar") >= 0
              }));
            if (eU && eU.length) {
              var bU = eU[0].type.defaultProps,
                qU = void 0 !== bU ? hp(hp({}, bU), eU[0].props) : eU[0].props,
                CU = qU.barSize,
                vU = qU[LU];
              gU[vU] || (gU[vU] = []);
              var iU = hg()(CU) ? uU : CU;
              gU[vU].push({
                item: eU[0],
                stackList: eU.slice(1),
                barSize: hg()(iU) ? void 0 : (0, qp.m)(iU, FU, 0)
              })
            }
          }
        return gU
      },
      Zp = function(UU) {
        var uU = UU.barGap,
          FU = UU.barCategoryGap,
          tU = UU.bandSize,
          aU = UU.sizeList,
          gU = void 0 === aU ? [] : aU,
          pU = UU.maxBarSize,
          nU = gU.length;
        if (nU < 1) return null;
        var NU, dU = (0, qp.m)(uU, tU, 0, !0),
          AU = [];
        if (gU[0].barSize === +gU[0].barSize) {
          var oU = !1,
            WU = tU / nU,
            KU = gU.reduce((function(UU, uU) {
              return UU + uU.barSize || 0
            }), 0);
          (KU += (nU - 1) * dU) >= tU && (KU -= (nU - 1) * dU, dU = 0), KU >= tU && WU > 0 && (oU = !0, KU = nU * (WU *= .9));
          var xU = {
            offset: ((tU - KU) / 2 | 0) - dU,
            size: 0
          };
          NU = gU.reduce((function(UU, uU) {
            var FU = {
                item: uU.item,
                position: {
                  offset: xU.offset + xU.size + dU,
                  size: oU ? WU : uU.barSize
                }
              },
              tU = [].concat(sp(UU), [FU]);
            return xU = tU[tU.length - 1].position, uU.stackList && uU.stackList.length && uU.stackList.forEach((function(UU) {
              tU.push({
                item: UU,
                position: xU
              })
            })), tU
          }), AU)
        } else {
          var LU = (0, qp.m)(FU, tU, 0, !0);
          tU - 2 * LU - (nU - 1) * dU <= 0 && (dU = 0);
          var eU = (tU - 2 * LU - (nU - 1) * dU) / nU;
          eU > 1 && (eU >>= 0);
          var bU = pU === +pU ? Math.min(eU, pU) : eU;
          NU = gU.reduce((function(UU, uU, FU) {
            var tU = [].concat(sp(UU), [{
              item: uU.item,
              position: {
                offset: LU + (eU + dU) * FU + (eU - bU) / 2,
                size: bU
              }
            }]);
            return uU.stackList && uU.stackList.length && uU.stackList.forEach((function(UU) {
              tU.push({
                item: UU,
                position: tU[tU.length - 1].position
              })
            })), tU
          }), AU)
        }
        return NU
      },
      jp = function(UU, uU, FU, tU) {
        var aU = FU.children,
          gU = FU.width,
          pU = FU.margin,
          nU = gU - (pU.left || 0) - (pU.right || 0),
          NU = (0, vp.e)({
            children: aU,
            legendWidth: nU
          });
        if (NU) {
          var dU = tU || {},
            AU = dU.width,
            oU = dU.height,
            WU = NU.align,
            KU = NU.verticalAlign,
            xU = NU.layout;
          if (("vertical" === xU || "horizontal" === xU && "middle" === KU) && "center" !== WU && (0, qp.y)(UU[WU])) return hp(hp({}, UU), {}, Ep({}, WU, UU[WU] + (AU || 0)));
          if (("horizontal" === xU || "vertical" === xU && "center" === WU) && "middle" !== KU && (0, qp.y)(UU[KU])) return hp(hp({}, UU), {}, Ep({}, KU, UU[KU] + (oU || 0)))
        }
        return UU
      },
      Qp = function(UU, uU, FU, tU, aU) {
        var gU = uU.props.children,
          pU = (0, Cp.f)(gU, bp.e).filter((function(UU) {
            return function(UU, uU, FU) {
              return !!hg()(uU) || ("horizontal" === UU ? "yAxis" === uU : "vertical" === UU || "x" === FU ? "xAxis" === uU : "y" !== FU || "yAxis" === uU)
            }(tU, aU, UU.props.direction)
          }));
        if (pU && pU.length) {
          var nU = pU.map((function(UU) {
            return UU.props.dataKey
          }));
          return UU.reduce((function(UU, uU) {
            var tU = yp(uU, FU);
            if (hg()(tU)) return UU;
            var aU = Array.isArray(tU) ? [Gg()(tU), ig()(tU)] : [tU, tU],
              gU = nU.reduce((function(UU, FU) {
                var tU = yp(uU, FU, 0),
                  gU = aU[0] - Math.abs(Array.isArray(tU) ? tU[0] : tU),
                  pU = aU[1] + Math.abs(Array.isArray(tU) ? tU[1] : tU);
                return [Math.min(gU, UU[0]), Math.max(pU, UU[1])]
              }), [1 / 0, -1 / 0]);
            return [Math.min(gU[0], UU[0]), Math.max(gU[1], UU[1])]
          }), [1 / 0, -1 / 0])
        }
        return null
      },
      rp = function(UU, uU, FU, tU, aU) {
        var gU = uU.map((function(uU) {
          return Qp(UU, uU, FU, aU, tU)
        })).filter((function(UU) {
          return !hg()(UU)
        }));
        return gU && gU.length ? gU.reduce((function(UU, uU) {
          return [Math.min(UU[0], uU[0]), Math.max(UU[1], uU[1])]
        }), [1 / 0, -1 / 0]) : null
      },
      Ip = function(UU, uU, FU, tU, aU) {
        var gU = uU.map((function(uU) {
          var gU = uU.props.dataKey;
          return "number" === FU && gU && Qp(UU, uU, gU, tU) || cp(UU, gU, FU, aU)
        }));
        if ("number" === FU) return gU.reduce((function(UU, uU) {
          return [Math.min(UU[0], uU[0]), Math.max(UU[1], uU[1])]
        }), [1 / 0, -1 / 0]);
        var pU = {};
        return gU.reduce((function(UU, uU) {
          for (var FU = 0, tU = uU.length; FU < tU; FU++) pU[uU[FU]] || (pU[uU[FU]] = !0, UU.push(uU[FU]));
          return UU
        }), [])
      },
      kp = function(UU, uU) {
        return "horizontal" === UU && "xAxis" === uU || "vertical" === UU && "yAxis" === uU || "centric" === UU && "angleAxis" === uU || "radial" === UU && "radiusAxis" === uU
      },
      Bp = function(UU, uU, FU, tU) {
        if (tU) return UU.map((function(UU) {
          return UU.coordinate
        }));
        var aU, gU, pU = UU.map((function(UU) {
          return UU.coordinate === uU && (aU = !0), UU.coordinate === FU && (gU = !0), UU.coordinate
        }));
        return aU || pU.push(uU), gU || pU.push(FU), pU
      },
      Mp = function(UU, uU, FU) {
        if (!UU) return null;
        var tU = UU.scale,
          aU = UU.duplicateDomain,
          gU = UU.type,
          pU = UU.range,
          nU = "scaleBand" === UU.realScaleType ? tU.bandwidth() / 2 : 2,
          NU = (uU || FU) && "category" === gU && tU.bandwidth ? tU.bandwidth() / nU : 0;
        return NU = "angleAxis" === UU.axisType && (null === pU || void 0 === pU ? void 0 : pU.length) >= 2 ? 2 * (0, qp.E)(pU[0] - pU[1]) * NU : NU, uU && (UU.ticks || UU.niceTicks) ? (UU.ticks || UU.niceTicks).map((function(UU) {
          var uU = aU ? aU.indexOf(UU) : UU;
          return {
            coordinate: tU(uU) + NU,
            value: UU,
            offset: NU
          }
        })).filter((function(UU) {
          return !rg()(UU.coordinate)
        })) : UU.isCategorical && UU.categoricalDomain ? UU.categoricalDomain.map((function(UU, uU) {
          return {
            coordinate: tU(UU) + NU,
            value: UU,
            index: uU,
            offset: NU
          }
        })) : tU.ticks && !FU ? tU.ticks(UU.tickCount).map((function(UU) {
          return {
            coordinate: tU(UU) + NU,
            value: UU,
            offset: NU
          }
        })) : tU.domain().map((function(UU, uU) {
          return {
            coordinate: tU(UU) + NU,
            value: aU ? aU[UU] : UU,
            index: uU,
            offset: NU
          }
        }))
      },
      Xp = new WeakMap,
      Rp = function(UU, uU) {
        if ("function" !== typeof uU) return UU;
        Xp.has(UU) || Xp.set(UU, new WeakMap);
        var FU = Xp.get(UU);
        if (FU.has(uU)) return FU.get(uU);
        var tU = function() {
          UU.apply(void 0, arguments), uU.apply(void 0, arguments)
        };
        return FU.set(uU, tU), tU
      },
      fp = function(UU, uU, FU) {
        var gU = UU.scale,
          pU = UU.type,
          nU = UU.layout,
          NU = UU.axisType;
        if ("auto" === gU) return "radial" === nU && "radiusAxis" === NU ? {
          scale: aU.b(),
          realScaleType: "band"
        } : "radial" === nU && "angleAxis" === NU ? {
          scale: Hu(),
          realScaleType: "linear"
        } : "category" === pU && uU && (uU.indexOf("LineChart") >= 0 || uU.indexOf("AreaChart") >= 0 || uU.indexOf("ComposedChart") >= 0 && !FU) ? {
          scale: aU.f(),
          realScaleType: "point"
        } : "category" === pU ? {
          scale: aU.b(),
          realScaleType: "band"
        } : {
          scale: Hu(),
          realScaleType: "linear"
        };
        if (zg()(gU)) {
          var dU = "scale".concat(kg()(gU));
          return {
            scale: (tU[dU] || aU.f)(),
            realScaleType: tU[dU] ? dU : "point"
          }
        }
        return yg()(gU) ? {
          scale: gU
        } : {
          scale: aU.f(),
          realScaleType: "point"
        }
      },
      lp = 1e-4,
      Op = function(UU) {
        var uU = UU.domain();
        if (uU && !(uU.length <= 2)) {
          var FU = uU.length,
            tU = UU.range(),
            aU = Math.min(tU[0], tU[1]) - lp,
            gU = Math.max(tU[0], tU[1]) + lp,
            pU = UU(uU[0]),
            nU = UU(uU[FU - 1]);
          (pU < aU || pU > gU || nU < aU || nU > gU) && UU.domain([uU[0], uU[FU - 1]])
        }
      },
      Tp = function(UU, uU) {
        if (!UU) return null;
        for (var FU = 0, tU = UU.length; FU < tU; FU++)
          if (UU[FU].item === uU) return UU[FU].position;
        return null
      },
      Hp = function(UU, uU) {
        if (!uU || 2 !== uU.length || !(0, qp.y)(uU[0]) || !(0, qp.y)(uU[1])) return UU;
        var FU = Math.min(uU[0], uU[1]),
          tU = Math.max(uU[0], uU[1]),
          aU = [UU[0], UU[1]];
        return (!(0, qp.y)(UU[0]) || UU[0] < FU) && (aU[0] = FU), (!(0, qp.y)(UU[1]) || UU[1] > tU) && (aU[1] = tU), aU[0] > tU && (aU[0] = tU), aU[1] < FU && (aU[1] = FU), aU
      },
      mp = {
        sign: function(UU) {
          var uU = UU.length;
          if (!(uU <= 0))
            for (var FU = 0, tU = UU[0].length; FU < tU; ++FU)
              for (var aU = 0, gU = 0, pU = 0; pU < uU; ++pU) {
                var nU = rg()(UU[pU][FU][1]) ? UU[pU][FU][0] : UU[pU][FU][1];
                nU >= 0 ? (UU[pU][FU][0] = aU, UU[pU][FU][1] = aU + nU, aU = UU[pU][FU][1]) : (UU[pU][FU][0] = gU, UU[pU][FU][1] = gU + nU, gU = UU[pU][FU][1])
              }
        },
        expand: function(UU, uU) {
          if ((tU = UU.length) > 0) {
            for (var FU, tU, aU, gU = 0, pU = UU[0].length; gU < pU; ++gU) {
              for (aU = FU = 0; FU < tU; ++FU) aU += UU[FU][gU][1] || 0;
              if (aU)
                for (FU = 0; FU < tU; ++FU) UU[FU][gU][1] /= aU
            }
            xg(UU, uU)
          }
        },
        none: xg,
        silhouette: function(UU, uU) {
          if ((FU = UU.length) > 0) {
            for (var FU, tU = 0, aU = UU[uU[0]], gU = aU.length; tU < gU; ++tU) {
              for (var pU = 0, nU = 0; pU < FU; ++pU) nU += UU[pU][tU][1] || 0;
              aU[tU][1] += aU[tU][0] = -nU / 2
            }
            xg(UU, uU)
          }
        },
        wiggle: function(UU, uU) {
          if ((aU = UU.length) > 0 && (tU = (FU = UU[uU[0]]).length) > 0) {
            for (var FU, tU, aU, gU = 0, pU = 1; pU < tU; ++pU) {
              for (var nU = 0, NU = 0, dU = 0; nU < aU; ++nU) {
                for (var AU = UU[uU[nU]], oU = AU[pU][1] || 0, WU = (oU - (AU[pU - 1][1] || 0)) / 2, KU = 0; KU < nU; ++KU) {
                  var xU = UU[uU[KU]];
                  WU += (xU[pU][1] || 0) - (xU[pU - 1][1] || 0)
                }
                NU += oU, dU += WU * oU
              }
              FU[pU - 1][1] += FU[pU - 1][0] = gU, NU && (gU -= dU / NU)
            }
            FU[pU - 1][1] += FU[pU - 1][0] = gU, xg(UU, uU)
          }
        },
        positive: function(UU) {
          var uU = UU.length;
          if (!(uU <= 0))
            for (var FU = 0, tU = UU[0].length; FU < tU; ++FU)
              for (var aU = 0, gU = 0; gU < uU; ++gU) {
                var pU = rg()(UU[gU][FU][1]) ? UU[gU][FU][0] : UU[gU][FU][1];
                pU >= 0 ? (UU[gU][FU][0] = aU, UU[gU][FU][1] = aU + pU, aU = UU[gU][FU][1]) : (UU[gU][FU][0] = 0, UU[gU][FU][1] = 0)
              }
        }
      },
      wp = function(UU, uU, FU) {
        var tU = uU.map((function(UU) {
            return UU.props.dataKey
          })),
          aU = mp[FU],
          gU = function() {
            var UU = (0, eg.e)([]),
              uU = bg,
              FU = xg,
              tU = qg;

            function aU(aU) {
              var gU, pU, nU = Array.from(UU.apply(this, arguments), Cg),
                NU = nU.length,
                dU = -1;
              for (const UU of aU)
                for (gU = 0, ++dU; gU < NU; ++gU)(nU[gU][dU] = [0, +tU(UU, nU[gU].key, dU, aU)]).data = UU;
              for (gU = 0, pU = (0, Lg.d)(uU(nU)); gU < NU; ++gU) nU[pU[gU]].index = gU;
              return FU(nU, pU), nU
            }
            return aU.keys = function(uU) {
              return arguments.length ? (UU = "function" === typeof uU ? uU : (0, eg.e)(Array.from(uU)), aU) : UU
            }, aU.value = function(UU) {
              return arguments.length ? (tU = "function" === typeof UU ? UU : (0, eg.e)(+UU), aU) : tU
            }, aU.order = function(UU) {
              return arguments.length ? (uU = null == UU ? bg : "function" === typeof UU ? UU : (0, eg.e)(Array.from(UU)), aU) : uU
            }, aU.offset = function(UU) {
              return arguments.length ? (FU = null == UU ? xg : UU, aU) : FU
            }, aU
          }().keys(tU).value((function(UU, uU) {
            return +yp(UU, uU, 0)
          })).order(bg).offset(aU);
        return gU(UU)
      },
      Yp = function(UU, uU, FU, tU, aU, gU) {
        if (!UU) return null;
        var pU = (gU ? uU.reverse() : uU).reduce((function(UU, uU) {
          var aU, gU = null !== (aU = uU.type) && void 0 !== aU && aU.defaultProps ? hp(hp({}, uU.type.defaultProps), uU.props) : uU.props,
            pU = gU.stackId;
          if (gU.hide) return UU;
          var nU = gU[FU],
            NU = UU[nU] || {
              hasStack: !1,
              stackGroups: {}
            };
          if ((0, qp.w)(pU)) {
            var dU = NU.stackGroups[pU] || {
              numericAxisId: FU,
              cateAxisId: tU,
              items: []
            };
            dU.items.push(uU), NU.hasStack = !0, NU.stackGroups[pU] = dU
          } else NU.stackGroups[(0, qp.I)("_stackId_")] = {
            numericAxisId: FU,
            cateAxisId: tU,
            items: [uU]
          };
          return hp(hp({}, UU), {}, Ep({}, nU, NU))
        }), {});
        return Object.keys(pU).reduce((function(uU, gU) {
          var nU = pU[gU];
          if (nU.hasStack) {
            nU.stackGroups = Object.keys(nU.stackGroups).reduce((function(uU, gU) {
              var pU = nU.stackGroups[gU];
              return hp(hp({}, uU), {}, Ep({}, gU, {
                numericAxisId: FU,
                cateAxisId: tU,
                items: pU.items,
                stackedData: wp(UU, pU.items, aU)
              }))
            }), {})
          }
          return hp(hp({}, uU), {}, Ep({}, gU, nU))
        }), {})
      },
      Vp = function(UU, uU) {
        var FU = uU.realScaleType,
          tU = uU.type,
          aU = uU.tickCount,
          gU = uU.originalDomain,
          pU = uU.allowDecimals,
          nU = FU || uU.scale;
        if ("auto" !== nU && "linear" !== nU) return null;
        if (aU && "number" === tU && gU && ("auto" === gU[0] || "auto" === gU[1])) {
          var NU = UU.domain();
          if (!NU.length) return null;
          var dU = Lp(NU, aU, pU);
          return UU.domain([Gg()(dU), ig()(dU)]), {
            niceTicks: dU
          }
        }
        if (aU && "number" === tU) {
          var AU = UU.domain();
          return {
            niceTicks: ep(AU, aU, pU)
          }
        }
        return null
      };

    function Dp(UU) {
      var uU = UU.axis,
        FU = UU.ticks,
        tU = UU.bandSize,
        aU = UU.entry,
        gU = UU.index,
        pU = UU.dataKey;
      if ("category" === uU.type) {
        if (!uU.allowDuplicatedCategory && uU.dataKey && !hg()(aU[uU.dataKey])) {
          var nU = (0, qp.i)(FU, "value", aU[uU.dataKey]);
          if (nU) return nU.coordinate + tU / 2
        }
        return FU[gU] ? FU[gU].coordinate + tU / 2 : null
      }
      var NU = yp(aU, hg()(pU) ? uU.dataKey : pU);
      return hg()(NU) ? null : uU.scale(NU)
    }
    var Un = function(UU) {
        var uU = UU.axis,
          FU = UU.ticks,
          tU = UU.offset,
          aU = UU.bandSize,
          gU = UU.entry,
          pU = UU.index;
        if ("category" === uU.type) return FU[pU] ? FU[pU].coordinate + tU : null;
        var nU = yp(gU, uU.dataKey, uU.domain[pU]);
        return hg()(nU) ? null : uU.scale(nU) - aU / 2 + tU
      },
      un = function(UU) {
        var uU = UU.numericAxis,
          FU = uU.scale.domain();
        if ("number" === uU.type) {
          var tU = Math.min(FU[0], FU[1]),
            aU = Math.max(FU[0], FU[1]);
          return tU <= 0 && aU >= 0 ? 0 : aU < 0 ? aU : tU
        }
        return FU[0]
      },
      Fn = function(UU, uU) {
        var FU, tU = (null !== (FU = UU.type) && void 0 !== FU && FU.defaultProps ? hp(hp({}, UU.type.defaultProps), UU.props) : UU.props).stackId;
        if ((0, qp.w)(tU)) {
          var aU = uU[tU];
          if (aU) {
            var gU = aU.items.indexOf(UU);
            return gU >= 0 ? aU.stackedData[gU] : null
          }
        }
        return null
      },
      tn = function(UU, uU, FU) {
        return Object.keys(UU).reduce((function(tU, aU) {
          var gU = UU[aU].stackedData.reduce((function(UU, tU) {
            var aU = tU.slice(uU, FU + 1).reduce((function(UU, uU) {
              return [Gg()(uU.concat([UU[0]]).filter(qp.y)), ig()(uU.concat([UU[1]]).filter(qp.y))]
            }), [1 / 0, -1 / 0]);
            return [Math.min(UU[0], aU[0]), Math.max(UU[1], aU[1])]
          }), [1 / 0, -1 / 0]);
          return [Math.min(gU[0], tU[0]), Math.max(gU[1], tU[1])]
        }), [1 / 0, -1 / 0]).map((function(UU) {
          return UU === 1 / 0 || UU === -1 / 0 ? 0 : UU
        }))
      },
      an = /^dataMin[\s]*-[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,
      gn = /^dataMax[\s]*\+[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,
      pn = function(UU, uU, FU) {
        if (yg()(UU)) return UU(uU, FU);
        if (!Array.isArray(UU)) return uU;
        var tU = [];
        if ((0, qp.y)(UU[0])) tU[0] = FU ? UU[0] : Math.min(UU[0], uU[0]);
        else if (an.test(UU[0])) {
          var aU = +an.exec(UU[0])[1];
          tU[0] = uU[0] - aU
        } else yg()(UU[0]) ? tU[0] = UU[0](uU[0]) : tU[0] = uU[0];
        if ((0, qp.y)(UU[1])) tU[1] = FU ? UU[1] : Math.max(UU[1], uU[1]);
        else if (gn.test(UU[1])) {
          var gU = +gn.exec(UU[1])[1];
          tU[1] = uU[1] + gU
        } else yg()(UU[1]) ? tU[1] = UU[1](uU[1]) : tU[1] = uU[1];
        return tU
      },
      nn = function(UU, uU, FU) {
        if (UU && UU.scale && UU.scale.bandwidth) {
          var tU = UU.scale.bandwidth();
          if (!FU || tU > 0) return tU
        }
        if (UU && uU && uU.length >= 2) {
          for (var aU = Rg()(uU, (function(UU) {
              return UU.coordinate
            })), gU = 1 / 0, pU = 1, nU = aU.length; pU < nU; pU++) {
            var NU = aU[pU],
              dU = aU[pU - 1];
            gU = Math.min((NU.coordinate || 0) - (dU.coordinate || 0), gU)
          }
          return gU === 1 / 0 ? 0 : gU
        }
        return FU ? void 0 : 0
      },
      Nn = function(UU, uU, FU) {
        return UU && UU.length ? Mg()(UU, Sg()(FU, "type.defaultProps.domain")) ? uU : UU : uU
      },
      dn = function(UU, uU) {
        var FU = UU.type.defaultProps ? hp(hp({}, UU.type.defaultProps), UU.props) : UU.props,
          tU = FU.dataKey,
          aU = FU.name,
          gU = FU.unit,
          pU = FU.formatter,
          nU = FU.tooltipType,
          NU = FU.chartType,
          dU = FU.hide;
        return hp(hp({}, (0, Cp.e)(UU, !1)), {}, {
          dataKey: tU,
          unit: gU,
          formatter: pU,
          name: aU || tU,
          color: Jp(UU),
          value: yp(uU, tU),
          type: nU,
          payload: uU,
          chartType: NU,
          hide: dU
        })
      }
  },
  7806: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => WU,
      g: () => oU
    });
    var tU = FU(7634);

    function aU(UU) {
      return aU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, aU(UU)
    }

    function gU(UU, uU) {
      var FU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var tU = Object.getOwnPropertySymbols(UU);
        uU && (tU = tU.filter((function(uU) {
          return Object.getOwnPropertyDescriptor(UU, uU).enumerable
        }))), FU.push.apply(FU, tU)
      }
      return FU
    }

    function pU(UU) {
      for (var uU = 1; uU < arguments.length; uU++) {
        var FU = null != arguments[uU] ? arguments[uU] : {};
        uU % 2 ? gU(Object(FU), !0).forEach((function(uU) {
          nU(UU, uU, FU[uU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(FU)) : gU(Object(FU)).forEach((function(uU) {
          Object.defineProperty(UU, uU, Object.getOwnPropertyDescriptor(FU, uU))
        }))
      }
      return UU
    }

    function nU(UU, uU, FU) {
      return (uU = function(UU) {
        var uU = function(UU, uU) {
          if ("object" != aU(UU) || !UU) return UU;
          var FU = UU[Symbol.toPrimitive];
          if (void 0 !== FU) {
            var tU = FU.call(UU, uU || "default");
            if ("object" != aU(tU)) return tU;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === uU ? String : Number)(UU)
        }(UU, "string");
        return "symbol" == aU(uU) ? uU : uU + ""
      }(uU)) in UU ? Object.defineProperty(UU, uU, {
        value: FU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[uU] = FU, UU
    }
    var NU = {
        widthCache: {},
        cacheCount: 0
      },
      dU = {
        position: "absolute",
        top: "-20000px",
        left: 0,
        padding: 0,
        margin: 0,
        border: "none",
        whiteSpace: "pre"
      },
      AU = "recharts_measurement_span";
    var oU = function(UU) {
        var uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (void 0 === UU || null === UU || tU.b.isSsr) return {
          width: 0,
          height: 0
        };
        var FU = function(UU) {
            var uU = pU({}, UU);
            return Object.keys(uU).forEach((function(UU) {
              uU[UU] || delete uU[UU]
            })), uU
          }(uU),
          aU = JSON.stringify({
            text: UU,
            copyStyle: FU
          });
        if (NU.widthCache[aU]) return NU.widthCache[aU];
        try {
          var gU = document.getElementById(AU);
          gU || ((gU = document.createElement("span")).setAttribute("id", AU), gU.setAttribute("aria-hidden", "true"), document.body.appendChild(gU));
          var nU = pU(pU({}, dU), FU);
          Object.assign(gU.style, nU), gU.textContent = "".concat(UU);
          var oU = gU.getBoundingClientRect(),
            WU = {
              width: oU.width,
              height: oU.height
            };
          return NU.widthCache[aU] = WU, ++NU.cacheCount > 2e3 && (NU.cacheCount = 0, NU.widthCache = {}), WU
        } catch (KU) {
          return {
            width: 0,
            height: 0
          }
        }
      },
      WU = function(UU) {
        return {
          top: UU.top + window.scrollY - document.documentElement.clientTop,
          left: UU.left + window.scrollX - document.documentElement.clientLeft
        }
      }
  },
  6805: (UU, uU, FU) => {
    FU.d(uU, {
      A: () => xU,
      E: () => KU,
      I: () => CU,
      e: () => EU,
      i: () => PU,
      k: () => iU,
      l: () => hU,
      m: () => vU,
      n: () => sU,
      q: () => GU,
      t: () => eU,
      w: () => bU,
      y: () => LU
    });
    var tU = FU(6809),
      aU = FU.n(tU),
      gU = FU(6820),
      pU = FU.n(gU),
      nU = FU(6826),
      NU = FU.n(nU),
      dU = FU(6822),
      AU = FU.n(dU),
      oU = FU(7067),
      WU = FU.n(oU),
      KU = function(UU) {
        return 0 === UU ? 0 : UU > 0 ? 1 : -1
      },
      xU = function(UU) {
        return aU()(UU) && UU.indexOf("%") === UU.length - 1
      },
      LU = function(UU) {
        return AU()(UU) && !pU()(UU)
      },
      eU = function(UU) {
        return WU()(UU)
      },
      bU = function(UU) {
        return LU(UU) || aU()(UU)
      },
      qU = 0,
      CU = function(UU) {
        var uU = ++qU;
        return "".concat(UU || "").concat(uU)
      },
      vU = function(UU, uU) {
        var FU, tU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          gU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (!LU(UU) && !aU()(UU)) return tU;
        if (xU(UU)) {
          var nU = UU.indexOf("%");
          FU = uU * parseFloat(UU.slice(0, nU)) / 100
        } else FU = +UU;
        return pU()(FU) && (FU = tU), gU && FU > uU && (FU = uU), FU
      },
      iU = function(UU) {
        if (!UU) return null;
        var uU = Object.keys(UU);
        return uU && uU.length ? UU[uU[0]] : null
      },
      sU = function(UU) {
        if (!Array.isArray(UU)) return !1;
        for (var uU = UU.length, FU = {}, tU = 0; tU < uU; tU++) {
          if (FU[UU[tU]]) return !0;
          FU[UU[tU]] = !0
        }
        return !1
      },
      GU = function(UU, uU) {
        return LU(UU) && LU(uU) ? function(FU) {
          return UU + FU * (uU - UU)
        } : function() {
          return uU
        }
      };

    function PU(UU, uU, FU) {
      return UU && UU.length ? UU.find((function(UU) {
        return UU && ("function" === typeof uU ? uU(UU) : NU()(UU, uU)) === FU
      })) : null
    }
    var hU = function(UU) {
        if (!UU || !UU.length) return null;
        for (var uU = UU.length, FU = 0, tU = 0, aU = 0, gU = 0, pU = 1 / 0, nU = -1 / 0, NU = 0, dU = 0, AU = 0; AU < uU; AU++) FU += NU = UU[AU].cx || 0, tU += dU = UU[AU].cy || 0, aU += NU * dU, gU += NU * NU, pU = Math.min(pU, NU), nU = Math.max(nU, NU);
        var oU = uU * gU !== FU * FU ? (uU * aU - FU * tU) / (uU * gU - FU * FU) : 0;
        return {
          xmin: pU,
          xmax: nU,
          a: oU,
          b: (tU - oU * FU) / uU
        }
      },
      EU = function(UU, uU) {
        return LU(UU) && LU(uU) ? UU - uU : aU()(UU) && aU()(uU) ? UU.localeCompare(uU) : UU instanceof Date && uU instanceof Date ? UU.getTime() - uU.getTime() : String(UU).localeCompare(String(uU))
      }
  },
  7634: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => tU
    });
    var tU = {
      isSsr: !("undefined" !== typeof window && window.document && window.document.createElement && window.setTimeout),
      get: function(UU) {
        return tU[UU]
      },
      set: function(UU, uU) {
        if ("string" === typeof UU) tU[UU] = uU;
        else {
          var FU = Object.keys(UU);
          FU && FU.length && FU.forEach((function(uU) {
            tU[uU] = UU[uU]
          }))
        }
      }
    }
  },
  7910: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => tU
    });
    var tU = function(UU, uU) {
      var FU = UU.alwaysShow,
        tU = UU.ifOverflow;
      return FU && (tU = "extendDomain"), tU === uU
    }
  },
  7070: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => tU
    });
    var tU = function(UU, uU) {
      for (var FU = arguments.length, tU = new Array(FU > 2 ? FU - 2 : 0), aU = 2; aU < FU; aU++) tU[aU - 2] = arguments[aU]
    }
  },
  7907: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => nU,
      e: () => WU,
      i: () => dU
    });
    FU(7067), FU(55), FU(6898);

    function tU(UU) {
      return tU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, tU(UU)
    }

    function aU(UU, uU) {
      var FU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var tU = Object.getOwnPropertySymbols(UU);
        uU && (tU = tU.filter((function(uU) {
          return Object.getOwnPropertyDescriptor(UU, uU).enumerable
        }))), FU.push.apply(FU, tU)
      }
      return FU
    }

    function gU(UU) {
      for (var uU = 1; uU < arguments.length; uU++) {
        var FU = null != arguments[uU] ? arguments[uU] : {};
        uU % 2 ? aU(Object(FU), !0).forEach((function(uU) {
          pU(UU, uU, FU[uU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(FU)) : aU(Object(FU)).forEach((function(uU) {
          Object.defineProperty(UU, uU, Object.getOwnPropertyDescriptor(FU, uU))
        }))
      }
      return UU
    }

    function pU(UU, uU, FU) {
      return (uU = function(UU) {
        var uU = function(UU, uU) {
          if ("object" != tU(UU) || !UU) return UU;
          var FU = UU[Symbol.toPrimitive];
          if (void 0 !== FU) {
            var aU = FU.call(UU, uU || "default");
            if ("object" != tU(aU)) return aU;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === uU ? String : Number)(UU)
        }(UU, "string");
        return "symbol" == tU(uU) ? uU : uU + ""
      }(uU)) in UU ? Object.defineProperty(UU, uU, {
        value: FU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[uU] = FU, UU
    }
    var nU = Math.PI / 180,
      NU = function(UU) {
        return 180 * UU / Math.PI
      },
      dU = function(UU, uU, FU, tU) {
        return {
          x: UU + Math.cos(-nU * tU) * FU,
          y: uU + Math.sin(-nU * tU) * FU
        }
      },
      AU = function(UU, uU) {
        var FU = UU.x,
          tU = UU.y,
          aU = uU.cx,
          gU = uU.cy,
          pU = function(UU, uU) {
            var FU = UU.x,
              tU = UU.y,
              aU = uU.x,
              gU = uU.y;
            return Math.sqrt(Math.pow(FU - aU, 2) + Math.pow(tU - gU, 2))
          }({
            x: FU,
            y: tU
          }, {
            x: aU,
            y: gU
          });
        if (pU <= 0) return {
          radius: pU
        };
        var nU = (FU - aU) / pU,
          dU = Math.acos(nU);
        return tU > gU && (dU = 2 * Math.PI - dU), {
          radius: pU,
          angle: NU(dU),
          angleInRadian: dU
        }
      },
      oU = function(UU, uU) {
        var FU = uU.startAngle,
          tU = uU.endAngle,
          aU = Math.floor(FU / 360),
          gU = Math.floor(tU / 360);
        return UU + 360 * Math.min(aU, gU)
      },
      WU = function(UU, uU) {
        var FU = UU.x,
          tU = UU.y,
          aU = AU({
            x: FU,
            y: tU
          }, uU),
          pU = aU.radius,
          nU = aU.angle,
          NU = uU.innerRadius,
          dU = uU.outerRadius;
        if (pU < NU || pU > dU) return !1;
        if (0 === pU) return !0;
        var WU, KU = function(UU) {
            var uU = UU.startAngle,
              FU = UU.endAngle,
              tU = Math.floor(uU / 360),
              aU = Math.floor(FU / 360),
              gU = Math.min(tU, aU);
            return {
              startAngle: uU - 360 * gU,
              endAngle: FU - 360 * gU
            }
          }(uU),
          xU = KU.startAngle,
          LU = KU.endAngle,
          eU = nU;
        if (xU <= LU) {
          for (; eU > LU;) eU -= 360;
          for (; eU < xU;) eU += 360;
          WU = eU >= xU && eU <= LU
        } else {
          for (; eU > xU;) eU -= 360;
          for (; eU < LU;) eU += 360;
          WU = eU >= LU && eU <= xU
        }
        return WU ? gU(gU({}, uU), {}, {
          radius: pU,
          angle: oU(eU, uU)
        }) : null
      }
  },
  7076: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => jU,
      f: () => yU,
      g: () => cU,
      j: () => GU,
      m: () => kU,
      p: () => ZU,
      q: () => QU,
      t: () => BU,
      u: () => IU,
      x: () => zU
    });
    var tU = FU(6826),
      aU = FU.n(tU),
      gU = FU(7067),
      pU = FU.n(gU),
      nU = FU(6809),
      NU = FU.n(nU),
      dU = FU(6898),
      AU = FU.n(dU),
      oU = FU(6725),
      WU = FU.n(oU),
      KU = FU(55),
      xU = FU(7078),
      LU = FU(6805),
      eU = FU(7096),
      bU = FU(7101),
      qU = ["children"],
      CU = ["children"];

    function vU(UU, uU) {
      if (null == UU) return {};
      var FU, tU, aU = function(UU, uU) {
        if (null == UU) return {};
        var FU = {};
        for (var tU in UU)
          if (Object.prototype.hasOwnProperty.call(UU, tU)) {
            if (uU.indexOf(tU) >= 0) continue;
            FU[tU] = UU[tU]
          } return FU
      }(UU, uU);
      if (Object.getOwnPropertySymbols) {
        var gU = Object.getOwnPropertySymbols(UU);
        for (tU = 0; tU < gU.length; tU++) FU = gU[tU], uU.indexOf(FU) >= 0 || Object.prototype.propertyIsEnumerable.call(UU, FU) && (aU[FU] = UU[FU])
      }
      return aU
    }

    function iU(UU) {
      return iU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, iU(UU)
    }
    var sU = {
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
      GU = function(UU) {
        return "string" === typeof UU ? UU : UU ? UU.displayName || UU.name || "Component" : ""
      },
      PU = null,
      hU = null,
      EU = function UU(uU) {
        if (uU === PU && Array.isArray(hU)) return hU;
        var FU = [];
        return KU.Children.forEach(uU, (function(uU) {
          pU()(uU) || ((0, xU.isFragment)(uU) ? FU = FU.concat(UU(uU.props.children)) : FU.push(uU))
        })), hU = FU, PU = uU, FU
      };

    function yU(UU, uU) {
      var FU = [],
        tU = [];
      return tU = Array.isArray(uU) ? uU.map((function(UU) {
        return GU(UU)
      })) : [GU(uU)], EU(UU).forEach((function(UU) {
        var uU = aU()(UU, "type.displayName") || aU()(UU, "type.name"); - 1 !== tU.indexOf(uU) && FU.push(UU)
      })), FU
    }

    function cU(UU, uU) {
      var FU = yU(UU, uU);
      return FU && FU[0]
    }
    var zU = function(UU) {
        if (!UU || !UU.props) return !1;
        var uU = UU.props,
          FU = uU.width,
          tU = uU.height;
        return !(!(0, LU.y)(FU) || FU <= 0 || !(0, LU.y)(tU) || tU <= 0)
      },
      JU = ["a", "altGlyph", "altGlyphDef", "altGlyphItem", "animate", "animateColor", "animateMotion", "animateTransform", "circle", "clipPath", "color-profile", "cursor", "defs", "desc", "ellipse", "feBlend", "feColormatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence", "filter", "font", "font-face", "font-face-format", "font-face-name", "font-face-url", "foreignObject", "g", "glyph", "glyphRef", "hkern", "image", "line", "lineGradient", "marker", "mask", "metadata", "missing-glyph", "mpath", "path", "pattern", "polygon", "polyline", "radialGradient", "rect", "script", "set", "stop", "style", "svg", "switch", "symbol", "text", "textPath", "title", "tref", "tspan", "use", "view", "vkern"],
      SU = function(UU) {
        return UU && UU.type && NU()(UU.type) && JU.indexOf(UU.type) >= 0
      },
      ZU = function(UU) {
        return UU && "object" === iU(UU) && "clipDot" in UU
      },
      jU = function(UU, uU, FU) {
        if (!UU || "function" === typeof UU || "boolean" === typeof UU) return null;
        var tU = UU;
        if ((0, KU.isValidElement)(UU) && (tU = UU.props), !WU()(tU)) return null;
        var aU = {};
        return Object.keys(tU).forEach((function(UU) {
          var gU;
          (function(UU, uU, FU, tU) {
            var aU, gU = null !== (aU = null === bU.d || void 0 === bU.d ? void 0 : bU.d[tU]) && void 0 !== aU ? aU : [];
            return uU.startsWith("data-") || !AU()(UU) && (tU && gU.includes(uU) || bU.e.includes(uU)) || FU && bU.c.includes(uU)
          })(null === (gU = tU) || void 0 === gU ? void 0 : gU[UU], UU, uU, FU) && (aU[UU] = tU[UU])
        })), aU
      },
      QU = function UU(uU, FU) {
        if (uU === FU) return !0;
        var tU = KU.Children.count(uU);
        if (tU !== KU.Children.count(FU)) return !1;
        if (0 === tU) return !0;
        if (1 === tU) return rU(Array.isArray(uU) ? uU[0] : uU, Array.isArray(FU) ? FU[0] : FU);
        for (var aU = 0; aU < tU; aU++) {
          var gU = uU[aU],
            pU = FU[aU];
          if (Array.isArray(gU) || Array.isArray(pU)) {
            if (!UU(gU, pU)) return !1
          } else if (!rU(gU, pU)) return !1
        }
        return !0
      },
      rU = function(UU, uU) {
        if (pU()(UU) && pU()(uU)) return !0;
        if (!pU()(UU) && !pU()(uU)) {
          var FU = UU.props || {},
            tU = FU.children,
            aU = vU(FU, qU),
            gU = uU.props || {},
            nU = gU.children,
            NU = vU(gU, CU);
          return tU && nU ? (0, eU.c)(aU, NU) && QU(tU, nU) : !tU && !nU && (0, eU.c)(aU, NU)
        }
        return !1
      },
      IU = function(UU, uU) {
        var FU = [],
          tU = {};
        return EU(UU).forEach((function(UU, aU) {
          if (SU(UU)) FU.push(UU);
          else if (UU) {
            var gU = GU(UU.type),
              pU = uU[gU] || {},
              nU = pU.handler,
              NU = pU.once;
            if (nU && (!NU || !tU[gU])) {
              var dU = nU(UU, gU, aU);
              FU.push(dU), tU[gU] = !0
            }
          }
        })), FU
      },
      kU = function(UU) {
        var uU = UU && UU.type;
        return uU && sU[uU] ? sU[uU] : null
      },
      BU = function(UU, uU) {
        return EU(uU).indexOf(UU)
      }
  },
  7096: (UU, uU, FU) => {
    function tU(UU, uU) {
      for (var FU in UU)
        if ({}.hasOwnProperty.call(UU, FU) && (!{}.hasOwnProperty.call(uU, FU) || UU[FU] !== uU[FU])) return !1;
      for (var tU in uU)
        if ({}.hasOwnProperty.call(uU, tU) && !{}.hasOwnProperty.call(UU, tU)) return !1;
      return !0
    }
    FU.d(uU, {
      c: () => tU
    })
  },
  7891: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => AU
    });
    var tU = FU(7703),
      aU = FU(7814),
      gU = FU(7076);

    function pU(UU) {
      return pU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, pU(UU)
    }

    function nU(UU, uU) {
      var FU = Object.keys(UU);
      if (Object.getOwnPropertySymbols) {
        var tU = Object.getOwnPropertySymbols(UU);
        uU && (tU = tU.filter((function(uU) {
          return Object.getOwnPropertyDescriptor(UU, uU).enumerable
        }))), FU.push.apply(FU, tU)
      }
      return FU
    }

    function NU(UU) {
      for (var uU = 1; uU < arguments.length; uU++) {
        var FU = null != arguments[uU] ? arguments[uU] : {};
        uU % 2 ? nU(Object(FU), !0).forEach((function(uU) {
          dU(UU, uU, FU[uU])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(FU)) : nU(Object(FU)).forEach((function(uU) {
          Object.defineProperty(UU, uU, Object.getOwnPropertyDescriptor(FU, uU))
        }))
      }
      return UU
    }

    function dU(UU, uU, FU) {
      return (uU = function(UU) {
        var uU = function(UU, uU) {
          if ("object" != pU(UU) || !UU) return UU;
          var FU = UU[Symbol.toPrimitive];
          if (void 0 !== FU) {
            var tU = FU.call(UU, uU || "default");
            if ("object" != pU(tU)) return tU;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === uU ? String : Number)(UU)
        }(UU, "string");
        return "symbol" == pU(uU) ? uU : uU + ""
      }(uU)) in UU ? Object.defineProperty(UU, uU, {
        value: FU,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : UU[uU] = FU, UU
    }
    var AU = function(UU) {
      var uU = UU.children,
        FU = UU.formattedGraphicalItems,
        pU = UU.legendWidth,
        nU = UU.legendContent,
        dU = (0, gU.g)(uU, tU.d);
      if (!dU) return null;
      var AU, oU = tU.d.defaultProps,
        WU = void 0 !== oU ? NU(NU({}, oU), dU.props) : {};
      return AU = dU.props && dU.props.payload ? dU.props && dU.props.payload : "children" === nU ? (FU || []).reduce((function(UU, uU) {
        var FU = uU.item,
          tU = uU.props,
          aU = tU.sectors || tU.data || [];
        return UU.concat(aU.map((function(UU) {
          return {
            type: dU.props.iconType || FU.props.legendType,
            value: UU.name,
            color: UU.fill,
            payload: UU
          }
        })))
      }), []) : (FU || []).map((function(UU) {
        var uU = UU.item,
          FU = uU.type.defaultProps,
          tU = void 0 !== FU ? NU(NU({}, FU), uU.props) : {},
          gU = tU.dataKey,
          pU = tU.name,
          nU = tU.legendType;
        return {
          inactive: tU.hide,
          dataKey: gU,
          type: WU.iconType || nU || "square",
          color: (0, aU.P)(uU),
          value: pU || gU,
          payload: tU
        }
      })), NU(NU(NU({}, WU), tU.d.getWithHeight(dU, pU)), {}, {
        payload: AU,
        item: dU
      })
    }
  },
  7641: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => nU
    });
    var tU = FU(7644),
      aU = FU.n(tU),
      gU = FU(6898),
      pU = FU.n(gU);

    function nU(UU, uU, FU) {
      return !0 === uU ? aU()(UU, FU) : pU()(uU) ? aU()(UU, uU) : UU
    }
  },
  7101: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => AU,
      d: () => dU,
      e: () => nU,
      i: () => oU,
      k: () => WU
    });
    var tU = FU(55),
      aU = FU(6725),
      gU = FU.n(aU);

    function pU(UU) {
      return pU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
        return typeof UU
      } : function(UU) {
        return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
      }, pU(UU)
    }
    var nU = ["aria-activedescendant", "aria-atomic", "aria-autocomplete", "aria-busy", "aria-checked", "aria-colcount", "aria-colindex", "aria-colspan", "aria-controls", "aria-current", "aria-describedby", "aria-details", "aria-disabled", "aria-errormessage", "aria-expanded", "aria-flowto", "aria-haspopup", "aria-hidden", "aria-invalid", "aria-keyshortcuts", "aria-label", "aria-labelledby", "aria-level", "aria-live", "aria-modal", "aria-multiline", "aria-multiselectable", "aria-orientation", "aria-owns", "aria-placeholder", "aria-posinset", "aria-pressed", "aria-readonly", "aria-relevant", "aria-required", "aria-roledescription", "aria-rowcount", "aria-rowindex", "aria-rowspan", "aria-selected", "aria-setsize", "aria-sort", "aria-valuemax", "aria-valuemin", "aria-valuenow", "aria-valuetext", "className", "color", "height", "id", "lang", "max", "media", "method", "min", "name", "style", "target", "width", "role", "tabIndex", "accentHeight", "accumulate", "additive", "alignmentBaseline", "allowReorder", "alphabetic", "amplitude", "arabicForm", "ascent", "attributeName", "attributeType", "autoReverse", "azimuth", "baseFrequency", "baselineShift", "baseProfile", "bbox", "co", "bias", "by", "calcMode", "capHeight", "clip", "clipPath", "clipPathUnits", "clipRule", "colorInterpolation", "colorInterpolationFilters", "colorProfile", "colorRendering", "contentScriptType", "contentStyleType", "cursor", "cx", "cy", "d", "decelerate", "descent", "diffuseConstant", "direction", "display", "divisor", "dominantBaseline", "dur", "dx", "dy", "edgeMode", "elevation", "enableBackground", "end", "exponent", "externalResourcesRequired", "fill", "fillOpacity", "fillRule", "filter", "filterRes", "filterUnits", "floodColor", "floodOpacity", "focusable", "fontFamily", "fontSize", "fontSizeAdjust", "fontStretch", "fontStyle", "fontVariant", "fontWeight", "format", "from", "fx", "fy", "g1", "g2", "glyphName", "glyphOrientationHorizontal", "glyphOrientationVertical", "glyphRef", "gradientTransform", "gradientUnits", "hanging", "horizAdvX", "horizOriginX", "href", "ideographic", "imageRendering", "in2", "in", "intercept", "k1", "k2", "k3", "k4", "k", "kernelMatrix", "kernelUnitLength", "kerning", "keyPoints", "keySplines", "keyTimes", "lengthAdjust", "letterSpacing", "lightingColor", "limitingConeAngle", "local", "markerEnd", "markerHeight", "markerMid", "markerStart", "markerUnits", "markerWidth", "mask", "maskContentUnits", "maskUnits", "mathematical", "mode", "numOctaves", "offset", "opacity", "operator", "order", "orient", "orientation", "origin", "overflow", "overlinePosition", "overlineThickness", "paintOrder", "panose1", "pathLength", "patternContentUnits", "patternTransform", "patternUnits", "pointerEvents", "pointsAtX", "pointsAtY", "pointsAtZ", "preserveAlpha", "preserveAspectRatio", "primitiveUnits", "r", "radius", "refX", "refY", "renderingIntent", "repeatCount", "repeatDur", "requiredExtensions", "requiredFeatures", "restart", "result", "rotate", "rx", "ry", "seed", "shapeRendering", "slope", "spacing", "specularConstant", "specularExponent", "speed", "spreadMethod", "startOffset", "stdDeviation", "stemh", "stemv", "stitchTiles", "stopColor", "stopOpacity", "strikethroughPosition", "strikethroughThickness", "string", "stroke", "strokeDasharray", "strokeDashoffset", "strokeLinecap", "strokeLinejoin", "strokeMiterlimit", "strokeOpacity", "strokeWidth", "surfaceScale", "systemLanguage", "tableValues", "targetX", "targetY", "textAnchor", "textDecoration", "textLength", "textRendering", "to", "transform", "u1", "u2", "underlinePosition", "underlineThickness", "unicode", "unicodeBidi", "unicodeRange", "unitsPerEm", "vAlphabetic", "values", "vectorEffect", "version", "vertAdvY", "vertOriginX", "vertOriginY", "vHanging", "vIdeographic", "viewTarget", "visibility", "vMathematical", "widths", "wordSpacing", "writingMode", "x1", "x2", "x", "xChannelSelector", "xHeight", "xlinkActuate", "xlinkArcrole", "xlinkHref", "xlinkRole", "xlinkShow", "xlinkTitle", "xlinkType", "xmlBase", "xmlLang", "xmlns", "xmlnsXlink", "xmlSpace", "y1", "y2", "y", "yChannelSelector", "z", "zoomAndPan", "ref", "key", "angle"],
      NU = ["points", "pathLength"],
      dU = {
        svg: ["viewBox", "children"],
        polygon: NU,
        polyline: NU
      },
      AU = ["dangerouslySetInnerHTML", "onCopy", "onCopyCapture", "onCut", "onCutCapture", "onPaste", "onPasteCapture", "onCompositionEnd", "onCompositionEndCapture", "onCompositionStart", "onCompositionStartCapture", "onCompositionUpdate", "onCompositionUpdateCapture", "onFocus", "onFocusCapture", "onBlur", "onBlurCapture", "onChange", "onChangeCapture", "onBeforeInput", "onBeforeInputCapture", "onInput", "onInputCapture", "onReset", "onResetCapture", "onSubmit", "onSubmitCapture", "onInvalid", "onInvalidCapture", "onLoad", "onLoadCapture", "onError", "onErrorCapture", "onKeyDown", "onKeyDownCapture", "onKeyPress", "onKeyPressCapture", "onKeyUp", "onKeyUpCapture", "onAbort", "onAbortCapture", "onCanPlay", "onCanPlayCapture", "onCanPlayThrough", "onCanPlayThroughCapture", "onDurationChange", "onDurationChangeCapture", "onEmptied", "onEmptiedCapture", "onEncrypted", "onEncryptedCapture", "onEnded", "onEndedCapture", "onLoadedData", "onLoadedDataCapture", "onLoadedMetadata", "onLoadedMetadataCapture", "onLoadStart", "onLoadStartCapture", "onPause", "onPauseCapture", "onPlay", "onPlayCapture", "onPlaying", "onPlayingCapture", "onProgress", "onProgressCapture", "onRateChange", "onRateChangeCapture", "onSeeked", "onSeekedCapture", "onSeeking", "onSeekingCapture", "onStalled", "onStalledCapture", "onSuspend", "onSuspendCapture", "onTimeUpdate", "onTimeUpdateCapture", "onVolumeChange", "onVolumeChangeCapture", "onWaiting", "onWaitingCapture", "onAuxClick", "onAuxClickCapture", "onClick", "onClickCapture", "onContextMenu", "onContextMenuCapture", "onDoubleClick", "onDoubleClickCapture", "onDrag", "onDragCapture", "onDragEnd", "onDragEndCapture", "onDragEnter", "onDragEnterCapture", "onDragExit", "onDragExitCapture", "onDragLeave", "onDragLeaveCapture", "onDragOver", "onDragOverCapture", "onDragStart", "onDragStartCapture", "onDrop", "onDropCapture", "onMouseDown", "onMouseDownCapture", "onMouseEnter", "onMouseLeave", "onMouseMove", "onMouseMoveCapture", "onMouseOut", "onMouseOutCapture", "onMouseOver", "onMouseOverCapture", "onMouseUp", "onMouseUpCapture", "onSelect", "onSelectCapture", "onTouchCancel", "onTouchCancelCapture", "onTouchEnd", "onTouchEndCapture", "onTouchMove", "onTouchMoveCapture", "onTouchStart", "onTouchStartCapture", "onPointerDown", "onPointerDownCapture", "onPointerMove", "onPointerMoveCapture", "onPointerUp", "onPointerUpCapture", "onPointerCancel", "onPointerCancelCapture", "onPointerEnter", "onPointerEnterCapture", "onPointerLeave", "onPointerLeaveCapture", "onPointerOver", "onPointerOverCapture", "onPointerOut", "onPointerOutCapture", "onGotPointerCapture", "onGotPointerCaptureCapture", "onLostPointerCapture", "onLostPointerCaptureCapture", "onScroll", "onScrollCapture", "onWheel", "onWheelCapture", "onAnimationStart", "onAnimationStartCapture", "onAnimationEnd", "onAnimationEndCapture", "onAnimationIteration", "onAnimationIterationCapture", "onTransitionEnd", "onTransitionEndCapture"],
      oU = function(UU, uU) {
        if (!UU || "function" === typeof UU || "boolean" === typeof UU) return null;
        var FU = UU;
        if ((0, tU.isValidElement)(UU) && (FU = UU.props), !gU()(FU)) return null;
        var aU = {};
        return Object.keys(FU).forEach((function(UU) {
          AU.includes(UU) && (aU[UU] = uU || function(uU) {
            return FU[UU](FU, uU)
          })
        })), aU
      },
      WU = function(UU, uU, FU) {
        if (!gU()(UU) || "object" !== pU(UU)) return null;
        var tU = null;
        return Object.keys(UU).forEach((function(aU) {
          var gU = UU[aU];
          AU.includes(aU) && "function" === typeof gU && (tU || (tU = {}), tU[aU] = function(UU, uU, FU) {
            return function(tU) {
              return UU(uU, FU, tU), null
            }
          }(gU, uU, FU))
        })), tU
      }
  },
  7087: (UU, uU) => {
    var FU, tU = Symbol.for("react.element"),
      aU = Symbol.for("react.portal"),
      gU = Symbol.for("react.fragment"),
      pU = Symbol.for("react.strict_mode"),
      nU = Symbol.for("react.profiler"),
      NU = Symbol.for("react.provider"),
      dU = Symbol.for("react.context"),
      AU = Symbol.for("react.server_context"),
      oU = Symbol.for("react.forward_ref"),
      WU = Symbol.for("react.suspense"),
      KU = Symbol.for("react.suspense_list"),
      xU = Symbol.for("react.memo"),
      LU = Symbol.for("react.lazy"),
      eU = Symbol.for("react.offscreen");

    function bU(UU) {
      if ("object" === typeof UU && null !== UU) {
        var uU = UU.$$typeof;
        switch (uU) {
          case tU:
            switch (UU = UU.type) {
              case gU:
              case nU:
              case pU:
              case WU:
              case KU:
                return UU;
              default:
                switch (UU = UU && UU.$$typeof) {
                  case AU:
                  case dU:
                  case oU:
                  case LU:
                  case xU:
                  case NU:
                    return UU;
                  default:
                    return uU
                }
            }
          case aU:
            return uU
        }
      }
    }
    FU = Symbol.for("react.module.reference"), uU.isFragment = function(UU) {
      return bU(UU) === gU
    }
  },
  7078: (UU, uU, FU) => {
    UU.exports = FU(7087)
  },
  6704: (UU, uU, FU) => {
    function tU(UU) {
      var uU, FU, aU = "";
      if ("string" == typeof UU || "number" == typeof UU) aU += UU;
      else if ("object" == typeof UU)
        if (Array.isArray(UU)) {
          var gU = UU.length;
          for (uU = 0; uU < gU; uU++) UU[uU] && (FU = tU(UU[uU])) && (aU && (aU += " "), aU += FU)
        } else
          for (FU in UU) UU[FU] && (aU && (aU += " "), aU += FU);
      return aU
    }
    FU.d(uU, {
      c: () => aU
    });
    const aU = function() {
      for (var UU, uU, FU = 0, aU = "", gU = arguments.length; FU < gU; FU++)(UU = arguments[FU]) && (uU = tU(UU)) && (aU && (aU += " "), aU += uU);
      return aU
    }
  },
  7820: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => gU,
      f: () => nU
    });
    var tU = FU(7823),
      aU = FU(7828);

    function gU() {
      var UU, uU, FU = (0, aU.d)().unknown(void 0),
        pU = FU.domain,
        nU = FU.range,
        NU = 0,
        dU = 1,
        AU = !1,
        oU = 0,
        WU = 0,
        KU = .5;

      function xU() {
        var FU = pU().length,
          tU = dU < NU,
          aU = tU ? dU : NU,
          gU = tU ? NU : dU;
        UU = (gU - aU) / Math.max(1, FU - oU + 2 * WU), AU && (UU = Math.floor(UU)), aU += (gU - aU - UU * (FU - oU)) * KU, uU = UU * (1 - oU), AU && (aU = Math.round(aU), uU = Math.round(uU));
        var xU = function(UU, uU, FU) {
          UU = +UU, uU = +uU, FU = (aU = arguments.length) < 2 ? (uU = UU, UU = 0, 1) : aU < 3 ? 1 : +FU;
          for (var tU = -1, aU = 0 | Math.max(0, Math.ceil((uU - UU) / FU)), gU = new Array(aU); ++tU < aU;) gU[tU] = UU + tU * FU;
          return gU
        }(FU).map((function(uU) {
          return aU + UU * uU
        }));
        return nU(tU ? xU.reverse() : xU)
      }
      return delete FU.unknown, FU.domain = function(UU) {
        return arguments.length ? (pU(UU), xU()) : pU()
      }, FU.range = function(UU) {
        return arguments.length ? ([NU, dU] = UU, NU = +NU, dU = +dU, xU()) : [NU, dU]
      }, FU.rangeRound = function(UU) {
        return [NU, dU] = UU, NU = +NU, dU = +dU, AU = !0, xU()
      }, FU.bandwidth = function() {
        return uU
      }, FU.step = function() {
        return UU
      }, FU.round = function(UU) {
        return arguments.length ? (AU = !!UU, xU()) : AU
      }, FU.padding = function(UU) {
        return arguments.length ? (oU = Math.min(1, WU = +UU), xU()) : oU
      }, FU.paddingInner = function(UU) {
        return arguments.length ? (oU = Math.min(1, UU), xU()) : oU
      }, FU.paddingOuter = function(UU) {
        return arguments.length ? (WU = +UU, xU()) : WU
      }, FU.align = function(UU) {
        return arguments.length ? (KU = Math.max(0, Math.min(1, UU)), xU()) : KU
      }, FU.copy = function() {
        return gU(pU(), [NU, dU]).round(AU).paddingInner(oU).paddingOuter(WU).align(KU)
      }, tU.e.apply(xU(), arguments)
    }

    function pU(UU) {
      var uU = UU.copy;
      return UU.padding = UU.paddingOuter, delete UU.paddingInner, delete UU.paddingOuter, UU.copy = function() {
        return pU(uU())
      }, UU
    }

    function nU() {
      return pU(gU.apply(null, arguments).paddingInner(1))
    }
  },
  7823: (UU, uU, FU) => {
    function tU(UU, uU) {
      switch (arguments.length) {
        case 0:
          break;
        case 1:
          this.range(UU);
          break;
        default:
          this.range(uU).domain(UU)
      }
      return this
    }

    function aU(UU, uU) {
      switch (arguments.length) {
        case 0:
          break;
        case 1:
          "function" === typeof UU ? this.interpolator(UU) : this.range(UU);
          break;
        default:
          this.domain(UU), "function" === typeof uU ? this.interpolator(uU) : this.range(uU)
      }
      return this
    }
    FU.d(uU, {
      c: () => aU,
      e: () => tU
    })
  },
  7828: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => AU,
      f: () => dU
    });
    class tU extends Map {
      constructor(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nU;
        if (super(), Object.defineProperties(this, {
            _intern: {
              value: new Map
            },
            _key: {
              value: uU
            }
          }), null != UU)
          for (const [FU, tU] of UU) this.set(FU, tU)
      }
      get(UU) {
        return super.get(aU(this, UU))
      }
      has(UU) {
        return super.has(aU(this, UU))
      }
      set(UU, uU) {
        return super.set(gU(this, UU), uU)
      }
      delete(UU) {
        return super.delete(pU(this, UU))
      }
    }
    Set;

    function aU(UU, uU) {
      let {
        _intern: FU,
        _key: tU
      } = UU;
      const aU = tU(uU);
      return FU.has(aU) ? FU.get(aU) : uU
    }

    function gU(UU, uU) {
      let {
        _intern: FU,
        _key: tU
      } = UU;
      const aU = tU(uU);
      return FU.has(aU) ? FU.get(aU) : (FU.set(aU, uU), uU)
    }

    function pU(UU, uU) {
      let {
        _intern: FU,
        _key: tU
      } = UU;
      const aU = tU(uU);
      return FU.has(aU) && (uU = FU.get(aU), FU.delete(aU)), uU
    }

    function nU(UU) {
      return null !== UU && "object" === typeof UU ? UU.valueOf() : UU
    }
    var NU = FU(7823);
    const dU = Symbol("implicit");

    function AU() {
      var UU = new tU,
        uU = [],
        FU = [],
        aU = dU;

      function gU(tU) {
        let gU = UU.get(tU);
        if (void 0 === gU) {
          if (aU !== dU) return aU;
          UU.set(tU, gU = uU.push(tU) - 1)
        }
        return FU[gU % FU.length]
      }
      return gU.domain = function(FU) {
        if (!arguments.length) return uU.slice();
        uU = [], UU = new tU;
        for (const tU of FU) UU.has(tU) || UU.set(tU, uU.push(tU) - 1);
        return gU
      }, gU.range = function(UU) {
        return arguments.length ? (FU = Array.from(UU), gU) : FU.slice()
      }, gU.unknown = function(UU) {
        return arguments.length ? (aU = UU, gU) : aU
      }, gU.copy = function() {
        return AU(uU, FU).unknown(aU)
      }, NU.e.apply(gU, arguments), gU
    }
  },
  7898: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => tU
    });
    Array.prototype.slice;

    function tU(UU) {
      return "object" === typeof UU && "length" in UU ? UU : Array.from(UU)
    }
  },
  7766: (UU, uU, FU) => {
    function tU(UU) {
      return function() {
        return UU
      }
    }
    FU.d(uU, {
      e: () => tU
    })
  },
  7775: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => dU
    });
    const tU = Math.PI,
      aU = 2 * tU,
      gU = 1e-6,
      pU = aU - gU;

    function nU(UU) {
      this._ += UU[0];
      for (let uU = 1, FU = UU.length; uU < FU; ++uU) this._ += arguments[uU] + UU[uU]
    }
    class NU {
      constructor(UU) {
        this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == UU ? nU : function(UU) {
          let uU = Math.floor(UU);
          if (!(uU >= 0)) throw new Error(`invalid digits: ${UU}`);
          if (uU > 15) return nU;
          const FU = 10 ** uU;
          return function(UU) {
            this._ += UU[0];
            for (let uU = 1, tU = UU.length; uU < tU; ++uU) this._ += Math.round(arguments[uU] * FU) / FU + UU[uU]
          }
        }(UU)
      }
      moveTo(UU, uU) {
        this._append`M${this._x0=this._x1=+UU},${this._y0=this._y1=+uU}`
      }
      closePath() {
        null !== this._x1 && (this._x1 = this._x0, this._y1 = this._y0, this._append`Z`)
      }
      lineTo(UU, uU) {
        this._append`L${this._x1=+UU},${this._y1=+uU}`
      }
      quadraticCurveTo(UU, uU, FU, tU) {
        this._append`Q${+UU},${+uU},${this._x1=+FU},${this._y1=+tU}`
      }
      bezierCurveTo(UU, uU, FU, tU, aU, gU) {
        this._append`C${+UU},${+uU},${+FU},${+tU},${this._x1=+aU},${this._y1=+gU}`
      }
      arcTo(UU, uU, FU, aU, pU) {
        if (UU = +UU, uU = +uU, FU = +FU, aU = +aU, (pU = +pU) < 0) throw new Error(`negative radius: ${pU}`);
        let nU = this._x1,
          NU = this._y1,
          dU = FU - UU,
          AU = aU - uU,
          oU = nU - UU,
          WU = NU - uU,
          KU = oU * oU + WU * WU;
        if (null === this._x1) this._append`M${this._x1=UU},${this._y1=uU}`;
        else if (KU > gU)
          if (Math.abs(WU * dU - AU * oU) > gU && pU) {
            let xU = FU - nU,
              LU = aU - NU,
              eU = dU * dU + AU * AU,
              bU = xU * xU + LU * LU,
              qU = Math.sqrt(eU),
              CU = Math.sqrt(KU),
              vU = pU * Math.tan((tU - Math.acos((eU + KU - bU) / (2 * qU * CU))) / 2),
              iU = vU / CU,
              sU = vU / qU;
            Math.abs(iU - 1) > gU && this._append`L${UU+iU*oU},${uU+iU*WU}`, this._append`A${pU},${pU},0,0,${+(WU*xU>oU*LU)},${this._x1=UU+sU*dU},${this._y1=uU+sU*AU}`
          } else this._append`L${this._x1=UU},${this._y1=uU}`;
        else;
      }
      arc(UU, uU, FU, nU, NU, dU) {
        if (UU = +UU, uU = +uU, dU = !!dU, (FU = +FU) < 0) throw new Error(`negative radius: ${FU}`);
        let AU = FU * Math.cos(nU),
          oU = FU * Math.sin(nU),
          WU = UU + AU,
          KU = uU + oU,
          xU = 1 ^ dU,
          LU = dU ? nU - NU : NU - nU;
        null === this._x1 ? this._append`M${WU},${KU}` : (Math.abs(this._x1 - WU) > gU || Math.abs(this._y1 - KU) > gU) && this._append`L${WU},${KU}`, FU && (LU < 0 && (LU = LU % aU + aU), LU > pU ? this._append`A${FU},${FU},0,1,${xU},${UU-AU},${uU-oU}A${FU},${FU},0,1,${xU},${this._x1=WU},${this._y1=KU}` : LU > gU && this._append`A${FU},${FU},0,${+(LU>=tU)},${xU},${this._x1=UU+FU*Math.cos(NU)},${this._y1=uU+FU*Math.sin(NU)}`)
      }
      rect(UU, uU, FU, tU) {
        this._append`M${this._x0=this._x1=+UU},${this._y0=this._y1=+uU}h${FU=+FU}v${+tU}h${-FU}Z`
      }
      toString() {
        return this._
      }
    }

    function dU(UU) {
      let uU = 3;
      return UU.digits = function(FU) {
        if (!arguments.length) return uU;
        if (null == FU) uU = null;
        else {
          const UU = Math.floor(FU);
          if (!(UU >= 0)) throw new RangeError(`invalid digits: ${FU}`);
          uU = UU
        }
        return UU
      }, () => new NU(uU)
    }
    NU.prototype
  },
  7606: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => gU
    });
    var tU = !0,
      aU = "Invariant failed";

    function gU(UU, uU) {
      if (!UU) {
        if (tU) throw new Error(aU);
        var FU = "function" === typeof uU ? uU() : uU,
          gU = FU ? "".concat(aU, ": ").concat(FU) : aU;
        throw new Error(gU)
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);