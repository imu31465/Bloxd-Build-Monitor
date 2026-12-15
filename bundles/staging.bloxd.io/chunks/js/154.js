/*! For license information please see f5x29.154.468c6491.chunk.js.LICENSE.txt */
export const id = 154;
export const ids = [154];
export const modules = {
  8942: function(DD, JD, FD) {
    var kD;
    ! function() {
      var sD, UD = 1e9,
        xD = {
          precision: 20,
          rounding: 4,
          toExpNeg: -7,
          toExpPos: 21,
          LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
        },
        dD = !0,
        uD = "[DecimalError] ",
        pD = uD + "Invalid argument: ",
        zD = uD + "Exponent out of range: ",
        jD = Math.floor,
        tD = Math.pow,
        eD = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
        yD = 1e7,
        hD = 9007199254740991,
        rD = jD(1286742750677284.5),
        GD = {};

      function BD(DD, JD) {
        var FD, kD, sD, UD, xD, uD, pD, zD, jD = DD.constructor,
          tD = jD.precision;
        if (!DD.s || !JD.s) return JD.s || (JD = new jD(DD)), dD ? VD(JD, tD) : JD;
        if (pD = DD.d, zD = JD.d, xD = DD.e, sD = JD.e, pD = pD.slice(), UD = xD - sD) {
          for (UD < 0 ? (kD = pD, UD = -UD, uD = zD.length) : (kD = zD, sD = xD, uD = pD.length), UD > (uD = (xD = Math.ceil(tD / 7)) > uD ? xD + 1 : uD + 1) && (UD = uD, kD.length = 1), kD.reverse(); UD--;) kD.push(0);
          kD.reverse()
        }
        for ((uD = pD.length) - (UD = zD.length) < 0 && (UD = uD, kD = zD, zD = pD, pD = kD), FD = 0; UD;) FD = (pD[--UD] = pD[UD] + zD[UD] + FD) / yD | 0, pD[UD] %= yD;
        for (FD && (pD.unshift(FD), ++sD), uD = pD.length; 0 == pD[--uD];) pD.pop();
        return JD.d = pD, JD.e = sD, dD ? VD(JD, tD) : JD
      }

      function LD(DD, JD, FD) {
        if (DD !== ~~DD || DD < JD || DD > FD) throw Error(pD + DD)
      }

      function SD(DD) {
        var JD, FD, kD, sD = DD.length - 1,
          UD = "",
          xD = DD[0];
        if (sD > 0) {
          for (UD += xD, JD = 1; JD < sD; JD++)(FD = 7 - (kD = DD[JD] + "").length) && (UD += cD(FD)), UD += kD;
          (FD = 7 - (kD = (xD = DD[JD]) + "").length) && (UD += cD(FD))
        } else if (0 === xD) return "0";
        for (; xD % 10 === 0;) xD /= 10;
        return UD + xD
      }
      GD.absoluteValue = GD.abs = function() {
        var DD = new this.constructor(this);
        return DD.s && (DD.s = 1), DD
      }, GD.comparedTo = GD.cmp = function(DD) {
        var JD, FD, kD, sD, UD = this;
        if (DD = new UD.constructor(DD), UD.s !== DD.s) return UD.s || -DD.s;
        if (UD.e !== DD.e) return UD.e > DD.e ^ UD.s < 0 ? 1 : -1;
        for (JD = 0, FD = (kD = UD.d.length) < (sD = DD.d.length) ? kD : sD; JD < FD; ++JD)
          if (UD.d[JD] !== DD.d[JD]) return UD.d[JD] > DD.d[JD] ^ UD.s < 0 ? 1 : -1;
        return kD === sD ? 0 : kD > sD ^ UD.s < 0 ? 1 : -1
      }, GD.decimalPlaces = GD.dp = function() {
        var DD = this,
          JD = DD.d.length - 1,
          FD = 7 * (JD - DD.e);
        if (JD = DD.d[JD])
          for (; JD % 10 == 0; JD /= 10) FD--;
        return FD < 0 ? 0 : FD
      }, GD.dividedBy = GD.div = function(DD) {
        return fD(this, new this.constructor(DD))
      }, GD.dividedToIntegerBy = GD.idiv = function(DD) {
        var JD = this.constructor;
        return VD(fD(this, new JD(DD), 0, 1), JD.precision)
      }, GD.equals = GD.eq = function(DD) {
        return !this.cmp(DD)
      }, GD.exponent = function() {
        return qD(this)
      }, GD.greaterThan = GD.gt = function(DD) {
        return this.cmp(DD) > 0
      }, GD.greaterThanOrEqualTo = GD.gte = function(DD) {
        return this.cmp(DD) >= 0
      }, GD.isInteger = GD.isint = function() {
        return this.e > this.d.length - 2
      }, GD.isNegative = GD.isneg = function() {
        return this.s < 0
      }, GD.isPositive = GD.ispos = function() {
        return this.s > 0
      }, GD.isZero = function() {
        return 0 === this.s
      }, GD.lessThan = GD.lt = function(DD) {
        return this.cmp(DD) < 0
      }, GD.lessThanOrEqualTo = GD.lte = function(DD) {
        return this.cmp(DD) < 1
      }, GD.logarithm = GD.log = function(DD) {
        var JD, FD = this,
          kD = FD.constructor,
          UD = kD.precision,
          xD = UD + 5;
        if (void 0 === DD) DD = new kD(10);
        else if ((DD = new kD(DD)).s < 1 || DD.eq(sD)) throw Error(uD + "NaN");
        if (FD.s < 1) throw Error(uD + (FD.s ? "NaN" : "-Infinity"));
        return FD.eq(sD) ? new kD(0) : (dD = !1, JD = fD(CD(FD, xD), CD(DD, xD), xD), dD = !0, VD(JD, UD))
      }, GD.minus = GD.sub = function(DD) {
        var JD = this;
        return DD = new JD.constructor(DD), JD.s == DD.s ? bD(JD, DD) : BD(JD, (DD.s = -DD.s, DD))
      }, GD.modulo = GD.mod = function(DD) {
        var JD, FD = this,
          kD = FD.constructor,
          sD = kD.precision;
        if (!(DD = new kD(DD)).s) throw Error(uD + "NaN");
        return FD.s ? (dD = !1, JD = fD(FD, DD, 0, 1).times(DD), dD = !0, FD.minus(JD)) : VD(new kD(FD), sD)
      }, GD.naturalExponential = GD.exp = function() {
        return nD(this)
      }, GD.naturalLogarithm = GD.ln = function() {
        return CD(this)
      }, GD.negated = GD.neg = function() {
        var DD = new this.constructor(this);
        return DD.s = -DD.s || 0, DD
      }, GD.plus = GD.add = function(DD) {
        var JD = this;
        return DD = new JD.constructor(DD), JD.s == DD.s ? BD(JD, DD) : bD(JD, (DD.s = -DD.s, DD))
      }, GD.precision = GD.sd = function(DD) {
        var JD, FD, kD, sD = this;
        if (void 0 !== DD && DD !== !!DD && 1 !== DD && 0 !== DD) throw Error(pD + DD);
        if (JD = qD(sD) + 1, FD = 7 * (kD = sD.d.length - 1) + 1, kD = sD.d[kD]) {
          for (; kD % 10 == 0; kD /= 10) FD--;
          for (kD = sD.d[0]; kD >= 10; kD /= 10) FD++
        }
        return DD && JD > FD ? JD : FD
      }, GD.squareRoot = GD.sqrt = function() {
        var DD, JD, FD, kD, sD, UD, xD, pD = this,
          zD = pD.constructor;
        if (pD.s < 1) {
          if (!pD.s) return new zD(0);
          throw Error(uD + "NaN")
        }
        for (DD = qD(pD), dD = !1, 0 == (sD = Math.sqrt(+pD)) || sD == 1 / 0 ? (((JD = SD(pD.d)).length + DD) % 2 == 0 && (JD += "0"), sD = Math.sqrt(JD), DD = jD((DD + 1) / 2) - (DD < 0 || DD % 2), kD = new zD(JD = sD == 1 / 0 ? "1e" + DD : (JD = sD.toExponential()).slice(0, JD.indexOf("e") + 1) + DD)) : kD = new zD(sD.toString()), sD = xD = (FD = zD.precision) + 3;;)
          if (kD = (UD = kD).plus(fD(pD, UD, xD + 2)).times(.5), SD(UD.d).slice(0, xD) === (JD = SD(kD.d)).slice(0, xD)) {
            if (JD = JD.slice(xD - 3, xD + 1), sD == xD && "4999" == JD) {
              if (VD(UD, FD + 1, 0), UD.times(UD).eq(pD)) {
                kD = UD;
                break
              }
            } else if ("9999" != JD) break;
            xD += 4
          } return dD = !0, VD(kD, FD)
      }, GD.times = GD.mul = function(DD) {
        var JD, FD, kD, sD, UD, xD, uD, pD, zD, jD = this,
          tD = jD.constructor,
          eD = jD.d,
          hD = (DD = new tD(DD)).d;
        if (!jD.s || !DD.s) return new tD(0);
        for (DD.s *= jD.s, FD = jD.e + DD.e, (pD = eD.length) < (zD = hD.length) && (UD = eD, eD = hD, hD = UD, xD = pD, pD = zD, zD = xD), UD = [], kD = xD = pD + zD; kD--;) UD.push(0);
        for (kD = zD; --kD >= 0;) {
          for (JD = 0, sD = pD + kD; sD > kD;) uD = UD[sD] + hD[kD] * eD[sD - kD - 1] + JD, UD[sD--] = uD % yD | 0, JD = uD / yD | 0;
          UD[sD] = (UD[sD] + JD) % yD | 0
        }
        for (; !UD[--xD];) UD.pop();
        return JD ? ++FD : UD.shift(), DD.d = UD, DD.e = FD, dD ? VD(DD, tD.precision) : DD
      }, GD.toDecimalPlaces = GD.todp = function(DD, JD) {
        var FD = this,
          kD = FD.constructor;
        return FD = new kD(FD), void 0 === DD ? FD : (LD(DD, 0, UD), void 0 === JD ? JD = kD.rounding : LD(JD, 0, 8), VD(FD, DD + qD(FD) + 1, JD))
      }, GD.toExponential = function(DD, JD) {
        var FD, kD = this,
          sD = kD.constructor;
        return void 0 === DD ? FD = TD(kD, !0) : (LD(DD, 0, UD), void 0 === JD ? JD = sD.rounding : LD(JD, 0, 8), FD = TD(kD = VD(new sD(kD), DD + 1, JD), !0, DD + 1)), FD
      }, GD.toFixed = function(DD, JD) {
        var FD, kD, sD = this,
          xD = sD.constructor;
        return void 0 === DD ? TD(sD) : (LD(DD, 0, UD), void 0 === JD ? JD = xD.rounding : LD(JD, 0, 8), FD = TD((kD = VD(new xD(sD), DD + qD(sD) + 1, JD)).abs(), !1, DD + qD(kD) + 1), sD.isneg() && !sD.isZero() ? "-" + FD : FD)
      }, GD.toInteger = GD.toint = function() {
        var DD = this,
          JD = DD.constructor;
        return VD(new JD(DD), qD(DD) + 1, JD.rounding)
      }, GD.toNumber = function() {
        return +this
      }, GD.toPower = GD.pow = function(DD) {
        var JD, FD, kD, UD, xD, pD, zD = this,
          tD = zD.constructor,
          eD = +(DD = new tD(DD));
        if (!DD.s) return new tD(sD);
        if (!(zD = new tD(zD)).s) {
          if (DD.s < 1) throw Error(uD + "Infinity");
          return zD
        }
        if (zD.eq(sD)) return zD;
        if (kD = tD.precision, DD.eq(sD)) return VD(zD, kD);
        if (pD = (JD = DD.e) >= (FD = DD.d.length - 1), xD = zD.s, pD) {
          if ((FD = eD < 0 ? -eD : eD) <= hD) {
            for (UD = new tD(sD), JD = Math.ceil(kD / 7 + 4), dD = !1; FD % 2 && iD((UD = UD.times(zD)).d, JD), 0 !== (FD = jD(FD / 2));) iD((zD = zD.times(zD)).d, JD);
            return dD = !0, DD.s < 0 ? new tD(sD).div(UD) : VD(UD, kD)
          }
        } else if (xD < 0) throw Error(uD + "NaN");
        return xD = xD < 0 && 1 & DD.d[Math.max(JD, FD)] ? -1 : 1, zD.s = 1, dD = !1, UD = DD.times(CD(zD, kD + 12)), dD = !0, (UD = nD(UD)).s = xD, UD
      }, GD.toPrecision = function(DD, JD) {
        var FD, kD, sD = this,
          xD = sD.constructor;
        return void 0 === DD ? kD = TD(sD, (FD = qD(sD)) <= xD.toExpNeg || FD >= xD.toExpPos) : (LD(DD, 1, UD), void 0 === JD ? JD = xD.rounding : LD(JD, 0, 8), kD = TD(sD = VD(new xD(sD), DD, JD), DD <= (FD = qD(sD)) || FD <= xD.toExpNeg, DD)), kD
      }, GD.toSignificantDigits = GD.tosd = function(DD, JD) {
        var FD = this.constructor;
        return void 0 === DD ? (DD = FD.precision, JD = FD.rounding) : (LD(DD, 1, UD), void 0 === JD ? JD = FD.rounding : LD(JD, 0, 8)), VD(new FD(this), DD, JD)
      }, GD.toString = GD.valueOf = GD.val = GD.toJSON = function() {
        var DD = this,
          JD = qD(DD),
          FD = DD.constructor;
        return TD(DD, JD <= FD.toExpNeg || JD >= FD.toExpPos)
      };
      var fD = function() {
        function DD(DD, JD) {
          var FD, kD = 0,
            sD = DD.length;
          for (DD = DD.slice(); sD--;) FD = DD[sD] * JD + kD, DD[sD] = FD % yD | 0, kD = FD / yD | 0;
          return kD && DD.unshift(kD), DD
        }

        function JD(DD, JD, FD, kD) {
          var sD, UD;
          if (FD != kD) UD = FD > kD ? 1 : -1;
          else
            for (sD = UD = 0; sD < FD; sD++)
              if (DD[sD] != JD[sD]) {
                UD = DD[sD] > JD[sD] ? 1 : -1;
                break
              } return UD
        }

        function FD(DD, JD, FD) {
          for (var kD = 0; FD--;) DD[FD] -= kD, kD = DD[FD] < JD[FD] ? 1 : 0, DD[FD] = kD * yD + DD[FD] - JD[FD];
          for (; !DD[0] && DD.length > 1;) DD.shift()
        }
        return function(kD, sD, UD, xD) {
          var dD, pD, zD, jD, tD, eD, hD, rD, GD, BD, LD, SD, fD, nD, ID, cD, CD, ZD, bD = kD.constructor,
            TD = kD.s == sD.s ? 1 : -1,
            iD = kD.d,
            mD = sD.d;
          if (!kD.s) return new bD(kD);
          if (!sD.s) throw Error(uD + "Division by zero");
          for (pD = kD.e - sD.e, CD = mD.length, ID = iD.length, rD = (hD = new bD(TD)).d = [], zD = 0; mD[zD] == (iD[zD] || 0);) ++zD;
          if (mD[zD] > (iD[zD] || 0) && --pD, (SD = null == UD ? UD = bD.precision : xD ? UD + (qD(kD) - qD(sD)) + 1 : UD) < 0) return new bD(0);
          if (SD = SD / 7 + 2 | 0, zD = 0, 1 == CD)
            for (jD = 0, mD = mD[0], SD++;
              (zD < ID || jD) && SD--; zD++) fD = jD * yD + (iD[zD] || 0), rD[zD] = fD / mD | 0, jD = fD % mD | 0;
          else {
            for ((jD = yD / (mD[0] + 1) | 0) > 1 && (mD = DD(mD, jD), iD = DD(iD, jD), CD = mD.length, ID = iD.length), nD = CD, BD = (GD = iD.slice(0, CD)).length; BD < CD;) GD[BD++] = 0;
            (ZD = mD.slice()).unshift(0), cD = mD[0], mD[1] >= yD / 2 && ++cD;
            do {
              jD = 0, (dD = JD(mD, GD, CD, BD)) < 0 ? (LD = GD[0], CD != BD && (LD = LD * yD + (GD[1] || 0)), (jD = LD / cD | 0) > 1 ? (jD >= yD && (jD = yD - 1), 1 == (dD = JD(tD = DD(mD, jD), GD, eD = tD.length, BD = GD.length)) && (jD--, FD(tD, CD < eD ? ZD : mD, eD))) : (0 == jD && (dD = jD = 1), tD = mD.slice()), (eD = tD.length) < BD && tD.unshift(0), FD(GD, tD, BD), -1 == dD && (dD = JD(mD, GD, CD, BD = GD.length)) < 1 && (jD++, FD(GD, CD < BD ? ZD : mD, BD)), BD = GD.length) : 0 === dD && (jD++, GD = [0]), rD[zD++] = jD, dD && GD[0] ? GD[BD++] = iD[nD] || 0 : (GD = [iD[nD]], BD = 1)
            } while ((nD++ < ID || void 0 !== GD[0]) && SD--)
          }
          return rD[0] || rD.shift(), hD.e = pD, VD(hD, xD ? UD + qD(hD) + 1 : UD)
        }
      }();

      function nD(DD, JD) {
        var FD, kD, UD, xD, uD, pD = 0,
          jD = 0,
          eD = DD.constructor,
          yD = eD.precision;
        if (qD(DD) > 16) throw Error(zD + qD(DD));
        if (!DD.s) return new eD(sD);
        for (null == JD ? (dD = !1, uD = yD) : uD = JD, xD = new eD(.03125); DD.abs().gte(.1);) DD = DD.times(xD), jD += 5;
        for (uD += Math.log(tD(2, jD)) / Math.LN10 * 2 + 5 | 0, FD = kD = UD = new eD(sD), eD.precision = uD;;) {
          if (kD = VD(kD.times(DD), uD), FD = FD.times(++pD), SD((xD = UD.plus(fD(kD, FD, uD))).d).slice(0, uD) === SD(UD.d).slice(0, uD)) {
            for (; jD--;) UD = VD(UD.times(UD), uD);
            return eD.precision = yD, null == JD ? (dD = !0, VD(UD, yD)) : UD
          }
          UD = xD
        }
      }

      function qD(DD) {
        for (var JD = 7 * DD.e, FD = DD.d[0]; FD >= 10; FD /= 10) JD++;
        return JD
      }

      function ID(DD, JD, FD) {
        if (JD > DD.LN10.sd()) throw dD = !0, FD && (DD.precision = FD), Error(uD + "LN10 precision limit exceeded");
        return VD(new DD(DD.LN10), JD)
      }

      function cD(DD) {
        for (var JD = ""; DD--;) JD += "0";
        return JD
      }

      function CD(DD, JD) {
        var FD, kD, UD, xD, pD, zD, jD, tD, eD, yD = 1,
          hD = DD,
          rD = hD.d,
          GD = hD.constructor,
          BD = GD.precision;
        if (hD.s < 1) throw Error(uD + (hD.s ? "NaN" : "-Infinity"));
        if (hD.eq(sD)) return new GD(0);
        if (null == JD ? (dD = !1, tD = BD) : tD = JD, hD.eq(10)) return null == JD && (dD = !0), ID(GD, tD);
        if (tD += 10, GD.precision = tD, kD = (FD = SD(rD)).charAt(0), xD = qD(hD), !(Math.abs(xD) < 15e14)) return jD = ID(GD, tD + 2, BD).times(xD + ""), hD = CD(new GD(kD + "." + FD.slice(1)), tD - 10).plus(jD), GD.precision = BD, null == JD ? (dD = !0, VD(hD, BD)) : hD;
        for (; kD < 7 && 1 != kD || 1 == kD && FD.charAt(1) > 3;) kD = (FD = SD((hD = hD.times(DD)).d)).charAt(0), yD++;
        for (xD = qD(hD), kD > 1 ? (hD = new GD("0." + FD), xD++) : hD = new GD(kD + "." + FD.slice(1)), zD = pD = hD = fD(hD.minus(sD), hD.plus(sD), tD), eD = VD(hD.times(hD), tD), UD = 3;;) {
          if (pD = VD(pD.times(eD), tD), SD((jD = zD.plus(fD(pD, new GD(UD), tD))).d).slice(0, tD) === SD(zD.d).slice(0, tD)) return zD = zD.times(2), 0 !== xD && (zD = zD.plus(ID(GD, tD + 2, BD).times(xD + ""))), zD = fD(zD, new GD(yD), tD), GD.precision = BD, null == JD ? (dD = !0, VD(zD, BD)) : zD;
          zD = jD, UD += 2
        }
      }

      function ZD(DD, JD) {
        var FD, kD, sD;
        for ((FD = JD.indexOf(".")) > -1 && (JD = JD.replace(".", "")), (kD = JD.search(/e/i)) > 0 ? (FD < 0 && (FD = kD), FD += +JD.slice(kD + 1), JD = JD.substring(0, kD)) : FD < 0 && (FD = JD.length), kD = 0; 48 === JD.charCodeAt(kD);) ++kD;
        for (sD = JD.length; 48 === JD.charCodeAt(sD - 1);) --sD;
        if (JD = JD.slice(kD, sD)) {
          if (sD -= kD, FD = FD - kD - 1, DD.e = jD(FD / 7), DD.d = [], kD = (FD + 1) % 7, FD < 0 && (kD += 7), kD < sD) {
            for (kD && DD.d.push(+JD.slice(0, kD)), sD -= 7; kD < sD;) DD.d.push(+JD.slice(kD, kD += 7));
            kD = 7 - (JD = JD.slice(kD)).length
          } else kD -= sD;
          for (; kD--;) JD += "0";
          if (DD.d.push(+JD), dD && (DD.e > rD || DD.e < -rD)) throw Error(zD + FD)
        } else DD.s = 0, DD.e = 0, DD.d = [0];
        return DD
      }

      function VD(DD, JD, FD) {
        var kD, sD, UD, xD, uD, pD, eD, hD, GD = DD.d;
        for (xD = 1, UD = GD[0]; UD >= 10; UD /= 10) xD++;
        if ((kD = JD - xD) < 0) kD += 7, sD = JD, eD = GD[hD = 0];
        else {
          if ((hD = Math.ceil((kD + 1) / 7)) >= (UD = GD.length)) return DD;
          for (eD = UD = GD[hD], xD = 1; UD >= 10; UD /= 10) xD++;
          sD = (kD %= 7) - 7 + xD
        }
        if (void 0 !== FD && (uD = eD / (UD = tD(10, xD - sD - 1)) % 10 | 0, pD = JD < 0 || void 0 !== GD[hD + 1] || eD % UD, pD = FD < 4 ? (uD || pD) && (0 == FD || FD == (DD.s < 0 ? 3 : 2)) : uD > 5 || 5 == uD && (4 == FD || pD || 6 == FD && (kD > 0 ? sD > 0 ? eD / tD(10, xD - sD) : 0 : GD[hD - 1]) % 10 & 1 || FD == (DD.s < 0 ? 8 : 7))), JD < 1 || !GD[0]) return pD ? (UD = qD(DD), GD.length = 1, JD = JD - UD - 1, GD[0] = tD(10, (7 - JD % 7) % 7), DD.e = jD(-JD / 7) || 0) : (GD.length = 1, GD[0] = DD.e = DD.s = 0), DD;
        if (0 == kD ? (GD.length = hD, UD = 1, hD--) : (GD.length = hD + 1, UD = tD(10, 7 - kD), GD[hD] = sD > 0 ? (eD / tD(10, xD - sD) % tD(10, sD) | 0) * UD : 0), pD)
          for (;;) {
            if (0 == hD) {
              (GD[0] += UD) == yD && (GD[0] = 1, ++DD.e);
              break
            }
            if (GD[hD] += UD, GD[hD] != yD) break;
            GD[hD--] = 0, UD = 1
          }
        for (kD = GD.length; 0 === GD[--kD];) GD.pop();
        if (dD && (DD.e > rD || DD.e < -rD)) throw Error(zD + qD(DD));
        return DD
      }

      function bD(DD, JD) {
        var FD, kD, sD, UD, xD, uD, pD, zD, jD, tD, eD = DD.constructor,
          hD = eD.precision;
        if (!DD.s || !JD.s) return JD.s ? JD.s = -JD.s : JD = new eD(DD), dD ? VD(JD, hD) : JD;
        if (pD = DD.d, tD = JD.d, kD = JD.e, zD = DD.e, pD = pD.slice(), xD = zD - kD) {
          for ((jD = xD < 0) ? (FD = pD, xD = -xD, uD = tD.length) : (FD = tD, kD = zD, uD = pD.length), xD > (sD = Math.max(Math.ceil(hD / 7), uD) + 2) && (xD = sD, FD.length = 1), FD.reverse(), sD = xD; sD--;) FD.push(0);
          FD.reverse()
        } else {
          for ((jD = (sD = pD.length) < (uD = tD.length)) && (uD = sD), sD = 0; sD < uD; sD++)
            if (pD[sD] != tD[sD]) {
              jD = pD[sD] < tD[sD];
              break
            } xD = 0
        }
        for (jD && (FD = pD, pD = tD, tD = FD, JD.s = -JD.s), uD = pD.length, sD = tD.length - uD; sD > 0; --sD) pD[uD++] = 0;
        for (sD = tD.length; sD > xD;) {
          if (pD[--sD] < tD[sD]) {
            for (UD = sD; UD && 0 === pD[--UD];) pD[UD] = yD - 1;
            --pD[UD], pD[sD] += yD
          }
          pD[sD] -= tD[sD]
        }
        for (; 0 === pD[--uD];) pD.pop();
        for (; 0 === pD[0]; pD.shift()) --kD;
        return pD[0] ? (JD.d = pD, JD.e = kD, dD ? VD(JD, hD) : JD) : new eD(0)
      }

      function TD(DD, JD, FD) {
        var kD, sD = qD(DD),
          UD = SD(DD.d),
          xD = UD.length;
        return JD ? (FD && (kD = FD - xD) > 0 ? UD = UD.charAt(0) + "." + UD.slice(1) + cD(kD) : xD > 1 && (UD = UD.charAt(0) + "." + UD.slice(1)), UD = UD + (sD < 0 ? "e" : "e+") + sD) : sD < 0 ? (UD = "0." + cD(-sD - 1) + UD, FD && (kD = FD - xD) > 0 && (UD += cD(kD))) : sD >= xD ? (UD += cD(sD + 1 - xD), FD && (kD = FD - sD - 1) > 0 && (UD = UD + "." + cD(kD))) : ((kD = sD + 1) < xD && (UD = UD.slice(0, kD) + "." + UD.slice(kD)), FD && (kD = FD - xD) > 0 && (sD + 1 === xD && (UD += "."), UD += cD(kD))), DD.s < 0 ? "-" + UD : UD
      }

      function iD(DD, JD) {
        if (DD.length > JD) return DD.length = JD, !0
      }

      function mD(DD) {
        if (!DD || "object" !== typeof DD) throw Error(uD + "Object expected");
        var JD, FD, kD, sD = ["precision", 1, UD, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
        for (JD = 0; JD < sD.length; JD += 3)
          if (void 0 !== (kD = DD[FD = sD[JD]])) {
            if (!(jD(kD) === kD && kD >= sD[JD + 1] && kD <= sD[JD + 2])) throw Error(pD + FD + ": " + kD);
            this[FD] = kD
          } if (void 0 !== (kD = DD[FD = "LN10"])) {
          if (kD != Math.LN10) throw Error(pD + FD + ": " + kD);
          this[FD] = new this(kD)
        }
        return this
      }
      xD = function DD(JD) {
        var FD, kD, sD;

        function UD(DD) {
          var JD = this;
          if (!(JD instanceof UD)) return new UD(DD);
          if (JD.constructor = UD, DD instanceof UD) return JD.s = DD.s, JD.e = DD.e, void(JD.d = (DD = DD.d) ? DD.slice() : DD);
          if ("number" === typeof DD) {
            if (0 * DD !== 0) throw Error(pD + DD);
            if (DD > 0) JD.s = 1;
            else {
              if (!(DD < 0)) return JD.s = 0, JD.e = 0, void(JD.d = [0]);
              DD = -DD, JD.s = -1
            }
            return DD === ~~DD && DD < 1e7 ? (JD.e = 0, void(JD.d = [DD])) : ZD(JD, DD.toString())
          }
          if ("string" !== typeof DD) throw Error(pD + DD);
          if (45 === DD.charCodeAt(0) ? (DD = DD.slice(1), JD.s = -1) : JD.s = 1, !eD.test(DD)) throw Error(pD + DD);
          ZD(JD, DD)
        }
        if (UD.prototype = GD, UD.ROUND_UP = 0, UD.ROUND_DOWN = 1, UD.ROUND_CEIL = 2, UD.ROUND_FLOOR = 3, UD.ROUND_HALF_UP = 4, UD.ROUND_HALF_DOWN = 5, UD.ROUND_HALF_EVEN = 6, UD.ROUND_HALF_CEIL = 7, UD.ROUND_HALF_FLOOR = 8, UD.clone = DD, UD.config = UD.set = mD, void 0 === JD && (JD = {}), JD)
          for (sD = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], FD = 0; FD < sD.length;) JD.hasOwnProperty(kD = sD[FD++]) || (JD[kD] = this[kD]);
        return UD.config(JD), UD
      }(xD), xD.default = xD.Decimal = xD, sD = new xD(1), void 0 === (kD = function() {
        return xD
      }.call(JD, FD, JD, DD)) || (DD.exports = kD)
    }()
  },
  8509: (DD, JD, FD) => {
    var kD = FD(8031)(FD(7858), "DataView");
    DD.exports = kD
  },
  8014: (DD, JD, FD) => {
    var kD = FD(8020),
      sD = FD(8062),
      UD = FD(8070),
      xD = FD(8074),
      dD = FD(8076);

    function uD(DD) {
      var JD = -1,
        FD = null == DD ? 0 : DD.length;
      for (this.clear(); ++JD < FD;) {
        var kD = DD[JD];
        this.set(kD[0], kD[1])
      }
    }
    uD.prototype.clear = kD, uD.prototype.delete = sD, uD.prototype.get = UD, uD.prototype.has = xD, uD.prototype.set = dD, DD.exports = uD
  },
  8078: (DD, JD, FD) => {
    var kD = FD(8080),
      sD = FD(8089),
      UD = FD(8108),
      xD = FD(8111),
      dD = FD(8120);

    function uD(DD) {
      var JD = -1,
        FD = null == DD ? 0 : DD.length;
      for (this.clear(); ++JD < FD;) {
        var kD = DD[JD];
        this.set(kD[0], kD[1])
      }
    }
    uD.prototype.clear = kD, uD.prototype.delete = sD, uD.prototype.get = UD, uD.prototype.has = xD, uD.prototype.set = dD, DD.exports = uD
  },
  8128: (DD, JD, FD) => {
    var kD = FD(8031)(FD(7858), "Map");
    DD.exports = kD
  },
  8005: (DD, JD, FD) => {
    var kD = FD(8012),
      sD = FD(8135),
      UD = FD(8153),
      xD = FD(8156),
      dD = FD(8158);

    function uD(DD) {
      var JD = -1,
        FD = null == DD ? 0 : DD.length;
      for (this.clear(); ++JD < FD;) {
        var kD = DD[JD];
        this.set(kD[0], kD[1])
      }
    }
    uD.prototype.clear = kD, uD.prototype.delete = sD, uD.prototype.get = UD, uD.prototype.has = xD, uD.prototype.set = dD, DD.exports = uD
  },
  8515: (DD, JD, FD) => {
    var kD = FD(8031)(FD(7858), "Promise");
    DD.exports = kD
  },
  8519: (DD, JD, FD) => {
    var kD = FD(8031)(FD(7858), "Set");
    DD.exports = kD
  },
  8373: (DD, JD, FD) => {
    var kD = FD(8005),
      sD = FD(8381),
      UD = FD(8387);

    function xD(DD) {
      var JD = -1,
        FD = null == DD ? 0 : DD.length;
      for (this.__data__ = new kD; ++JD < FD;) this.add(DD[JD])
    }
    xD.prototype.add = xD.prototype.push = sD, xD.prototype.has = UD, DD.exports = xD
  },
  8315: (DD, JD, FD) => {
    var kD = FD(8078),
      sD = FD(8321),
      UD = FD(8327),
      xD = FD(8335),
      dD = FD(8341),
      uD = FD(8346);

    function pD(DD) {
      var JD = this.__data__ = new kD(DD);
      this.size = JD.size
    }
    pD.prototype.clear = sD, pD.prototype.delete = UD, pD.prototype.get = xD, pD.prototype.has = dD, pD.prototype.set = uD, DD.exports = pD
  },
  7904: (DD, JD, FD) => {
    var kD = FD(7858).Symbol;
    DD.exports = kD
  },
  8407: (DD, JD, FD) => {
    var kD = FD(7858).Uint8Array;
    DD.exports = kD
  },
  8527: (DD, JD, FD) => {
    var kD = FD(8031)(FD(7858), "WeakMap");
    DD.exports = kD
  },
  8642: DD => {
    DD.exports = function(DD, JD, FD) {
      switch (FD.length) {
        case 0:
          return DD.call(JD);
        case 1:
          return DD.call(JD, FD[0]);
        case 2:
          return DD.call(JD, FD[0], FD[1]);
        case 3:
          return DD.call(JD, FD[0], FD[1], FD[2])
      }
      return DD.apply(JD, FD)
    }
  },
  9007: DD => {
    DD.exports = function(DD, JD) {
      for (var FD = -1, kD = null == DD ? 0 : DD.length; ++FD < kD;)
        if (!JD(DD[FD], FD, DD)) return !1;
      return !0
    }
  },
  8432: DD => {
    DD.exports = function(DD, JD) {
      for (var FD = -1, kD = null == DD ? 0 : DD.length, sD = 0, UD = []; ++FD < kD;) {
        var xD = DD[FD];
        JD(xD, FD, DD) && (UD[sD++] = xD)
      }
      return UD
    }
  },
  8732: (DD, JD, FD) => {
    var kD = FD(8740);
    DD.exports = function(DD, JD) {
      return !!(null == DD ? 0 : DD.length) && kD(DD, JD, 0) > -1
    }
  },
  8760: DD => {
    DD.exports = function(DD, JD, FD) {
      for (var kD = -1, sD = null == DD ? 0 : DD.length; ++kD < sD;)
        if (FD(JD, DD[kD])) return !0;
      return !1
    }
  },
  8447: (DD, JD, FD) => {
    var kD = FD(8456),
      sD = FD(8287),
      UD = FD(7939),
      xD = FD(8462),
      dD = FD(8255),
      uD = FD(8469),
      pD = Object.prototype.hasOwnProperty;
    DD.exports = function(DD, JD) {
      var FD = UD(DD),
        zD = !FD && sD(DD),
        jD = !FD && !zD && xD(DD),
        tD = !FD && !zD && !jD && uD(DD),
        eD = FD || zD || jD || tD,
        yD = eD ? kD(DD.length, String) : [],
        hD = yD.length;
      for (var rD in DD) !JD && !pD.call(DD, rD) || eD && ("length" == rD || jD && ("offset" == rD || "parent" == rD) || tD && ("buffer" == rD || "byteLength" == rD || "byteOffset" == rD) || dD(rD, hD)) || yD.push(rD);
      return yD
    }
  },
  8170: DD => {
    DD.exports = function(DD, JD) {
      for (var FD = -1, kD = null == DD ? 0 : DD.length, sD = Array(kD); ++FD < kD;) sD[FD] = JD(DD[FD], FD, DD);
      return sD
    }
  },
  8279: DD => {
    DD.exports = function(DD, JD) {
      for (var FD = -1, kD = JD.length, sD = DD.length; ++FD < kD;) DD[sD + FD] = JD[FD];
      return DD
    }
  },
  8389: DD => {
    DD.exports = function(DD, JD) {
      for (var FD = -1, kD = null == DD ? 0 : DD.length; ++FD < kD;)
        if (JD(DD[FD], FD, DD)) return !0;
      return !1
    }
  },
  8814: DD => {
    DD.exports = function(DD) {
      return DD.split("")
    }
  },
  8093: (DD, JD, FD) => {
    var kD = FD(8101);
    DD.exports = function(DD, JD) {
      for (var FD = DD.length; FD--;)
        if (kD(DD[FD][0], JD)) return FD;
      return -1
    }
  },
  8990: (DD, JD, FD) => {
    var kD = FD(8667);
    DD.exports = function(DD, JD, FD) {
      "__proto__" == JD && kD ? kD(DD, JD, {
        configurable: !0,
        enumerable: !0,
        value: FD,
        writable: !0
      }) : DD[JD] = FD
    }
  },
  8586: (DD, JD, FD) => {
    var kD = FD(8595),
      sD = FD(8610)(kD);
    DD.exports = sD
  },
  9016: (DD, JD, FD) => {
    var kD = FD(8586);
    DD.exports = function(DD, JD) {
      var FD = !0;
      return kD(DD, (function(DD, kD, sD) {
        return FD = !!JD(DD, kD, sD)
      })), FD
    }
  },
  8899: (DD, JD, FD) => {
    var kD = FD(7892);
    DD.exports = function(DD, JD, FD) {
      for (var sD = -1, UD = DD.length; ++sD < UD;) {
        var xD = DD[sD],
          dD = JD(xD);
        if (null != dD && (void 0 === uD ? dD === dD && !kD(dD) : FD(dD, uD))) var uD = dD,
          pD = xD
      }
      return pD
    }
  },
  8745: DD => {
    DD.exports = function(DD, JD, FD, kD) {
      for (var sD = DD.length, UD = FD + (kD ? 1 : -1); kD ? UD-- : ++UD < sD;)
        if (JD(DD[UD], UD, DD)) return UD;
      return -1
    }
  },
  8270: (DD, JD, FD) => {
    var kD = FD(8279),
      sD = FD(8284);
    DD.exports = function DD(JD, FD, UD, xD, dD) {
      var uD = -1,
        pD = JD.length;
      for (UD || (UD = sD), dD || (dD = []); ++uD < pD;) {
        var zD = JD[uD];
        FD > 0 && UD(zD) ? FD > 1 ? DD(zD, FD - 1, UD, xD, dD) : kD(dD, zD) : xD || (dD[dD.length] = zD)
      }
      return dD
    }
  },
  8602: (DD, JD, FD) => {
    var kD = FD(8605)();
    DD.exports = kD
  },
  8595: (DD, JD, FD) => {
    var kD = FD(8602),
      sD = FD(8442);
    DD.exports = function(DD, JD) {
      return DD && kD(DD, JD, sD)
    }
  },
  7967: (DD, JD, FD) => {
    var kD = FD(7973),
      sD = FD(8174);
    DD.exports = function(DD, JD) {
      for (var FD = 0, UD = (JD = kD(JD, DD)).length; null != DD && FD < UD;) DD = DD[sD(JD[FD++])];
      return FD && FD == UD ? DD : void 0
    }
  },
  8423: (DD, JD, FD) => {
    var kD = FD(8279),
      sD = FD(7939);
    DD.exports = function(DD, JD, FD) {
      var UD = JD(DD);
      return sD(DD) ? UD : kD(UD, FD(DD))
    }
  },
  7896: (DD, JD, FD) => {
    var kD = FD(7904),
      sD = FD(7911),
      UD = FD(7919),
      xD = kD ? kD.toStringTag : void 0;
    DD.exports = function(DD) {
      return null == DD ? void 0 === DD ? "[object Undefined]" : "[object Null]" : xD && xD in Object(DD) ? sD(DD) : UD(DD)
    }
  },
  8902: DD => {
    DD.exports = function(DD, JD) {
      return DD > JD
    }
  },
  8558: DD => {
    DD.exports = function(DD, JD) {
      return null != DD && JD in Object(DD)
    }
  },
  8740: (DD, JD, FD) => {
    var kD = FD(8745),
      sD = FD(8752),
      UD = FD(8758);
    DD.exports = function(DD, JD, FD) {
      return JD === JD ? UD(DD, JD, FD) : kD(DD, sD, FD)
    }
  },
  8289: (DD, JD, FD) => {
    var kD = FD(7896),
      sD = FD(7921);
    DD.exports = function(DD) {
      return sD(DD) && "[object Arguments]" == kD(DD)
    }
  },
  8350: (DD, JD, FD) => {
    var kD = FD(8358),
      sD = FD(7921);
    DD.exports = function DD(JD, FD, UD, xD, dD) {
      return JD === FD || (null == JD || null == FD || !sD(JD) && !sD(FD) ? JD !== JD && FD !== FD : kD(JD, FD, UD, xD, DD, dD))
    }
  },
  8358: (DD, JD, FD) => {
    var kD = FD(8315),
      sD = FD(8364),
      UD = FD(8401),
      xD = FD(8417),
      dD = FD(8505),
      uD = FD(7939),
      pD = FD(8462),
      zD = FD(8469),
      jD = "[object Arguments]",
      tD = "[object Array]",
      eD = "[object Object]",
      yD = Object.prototype.hasOwnProperty;
    DD.exports = function(DD, JD, FD, hD, rD, GD) {
      var BD = uD(DD),
        LD = uD(JD),
        SD = BD ? tD : dD(DD),
        fD = LD ? tD : dD(JD),
        nD = (SD = SD == jD ? eD : SD) == eD,
        qD = (fD = fD == jD ? eD : fD) == eD,
        ID = SD == fD;
      if (ID && pD(DD)) {
        if (!pD(JD)) return !1;
        BD = !0, nD = !1
      }
      if (ID && !nD) return GD || (GD = new kD), BD || zD(DD) ? sD(DD, JD, FD, hD, rD, GD) : UD(DD, JD, SD, FD, hD, rD, GD);
      if (!(1 & FD)) {
        var cD = nD && yD.call(DD, "__wrapped__"),
          CD = qD && yD.call(JD, "__wrapped__");
        if (cD || CD) {
          var ZD = cD ? DD.value() : DD,
            VD = CD ? JD.value() : JD;
          return GD || (GD = new kD), rD(ZD, VD, FD, hD, GD)
        }
      }
      return !!ID && (GD || (GD = new kD), xD(DD, JD, FD, hD, rD, GD))
    }
  },
  8308: (DD, JD, FD) => {
    var kD = FD(8315),
      sD = FD(8350);
    DD.exports = function(DD, JD, FD, UD) {
      var xD = FD.length,
        dD = xD,
        uD = !UD;
      if (null == DD) return !dD;
      for (DD = Object(DD); xD--;) {
        var pD = FD[xD];
        if (uD && pD[2] ? pD[1] !== DD[pD[0]] : !(pD[0] in DD)) return !1
      }
      for (; ++xD < dD;) {
        var zD = (pD = FD[xD])[0],
          jD = DD[zD],
          tD = pD[1];
        if (uD && pD[2]) {
          if (void 0 === jD && !(zD in DD)) return !1
        } else {
          var eD = new kD;
          if (UD) var yD = UD(jD, tD, zD, DD, JD, eD);
          if (!(void 0 === yD ? sD(tD, jD, 3, UD, eD) : yD)) return !1
        }
      }
      return !0
    }
  },
  8752: DD => {
    DD.exports = function(DD) {
      return DD !== DD
    }
  },
  8036: (DD, JD, FD) => {
    var kD = FD(8038),
      sD = FD(8045),
      UD = FD(7847),
      xD = FD(8055),
      dD = /^\[object .+?Constructor\]$/,
      uD = Function.prototype,
      pD = Object.prototype,
      zD = uD.toString,
      jD = pD.hasOwnProperty,
      tD = RegExp("^" + zD.call(jD).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
    DD.exports = function(DD) {
      return !(!UD(DD) || sD(DD)) && (kD(DD) ? tD : dD).test(xD(DD))
    }
  },
  8472: (DD, JD, FD) => {
    var kD = FD(7896),
      sD = FD(8252),
      UD = FD(7921),
      xD = {};
    xD["[object Float32Array]"] = xD["[object Float64Array]"] = xD["[object Int8Array]"] = xD["[object Int16Array]"] = xD["[object Int32Array]"] = xD["[object Uint8Array]"] = xD["[object Uint8ClampedArray]"] = xD["[object Uint16Array]"] = xD["[object Uint32Array]"] = !0, xD["[object Arguments]"] = xD["[object Array]"] = xD["[object ArrayBuffer]"] = xD["[object Boolean]"] = xD["[object DataView]"] = xD["[object Date]"] = xD["[object Error]"] = xD["[object Function]"] = xD["[object Map]"] = xD["[object Number]"] = xD["[object Object]"] = xD["[object RegExp]"] = xD["[object Set]"] = xD["[object String]"] = xD["[object WeakMap]"] = !1, DD.exports = function(DD) {
      return UD(DD) && sD(DD.length) && !!xD[kD(DD)]
    }
  },
  8297: (DD, JD, FD) => {
    var kD = FD(8306),
      sD = FD(8546),
      UD = FD(8562),
      xD = FD(7939),
      dD = FD(8568);
    DD.exports = function(DD) {
      return "function" == typeof DD ? DD : null == DD ? UD : "object" == typeof DD ? xD(DD) ? sD(DD[0], DD[1]) : kD(DD) : dD(DD)
    }
  },
  8488: (DD, JD, FD) => {
    var kD = FD(8496),
      sD = FD(8501),
      UD = Object.prototype.hasOwnProperty;
    DD.exports = function(DD) {
      if (!kD(DD)) return sD(DD);
      var JD = [];
      for (var FD in Object(DD)) UD.call(DD, FD) && "constructor" != FD && JD.push(FD);
      return JD
    }
  },
  8915: DD => {
    DD.exports = function(DD, JD) {
      return DD < JD
    }
  },
  8584: (DD, JD, FD) => {
    var kD = FD(8586),
      sD = FD(8244);
    DD.exports = function(DD, JD) {
      var FD = -1,
        UD = sD(DD) ? Array(DD.length) : [];
      return kD(DD, (function(DD, kD, sD) {
        UD[++FD] = JD(DD, kD, sD)
      })), UD
    }
  },
  8306: (DD, JD, FD) => {
    var kD = FD(8308),
      sD = FD(8531),
      UD = FD(8542);
    DD.exports = function(DD) {
      var JD = sD(DD);
      return 1 == JD.length && JD[0][2] ? UD(JD[0][0], JD[0][1]) : function(FD) {
        return FD === DD || kD(FD, DD, JD)
      }
    }
  },
  8546: (DD, JD, FD) => {
    var kD = FD(8350),
      sD = FD(7959),
      UD = FD(8554),
      xD = FD(7975),
      dD = FD(8538),
      uD = FD(8542),
      pD = FD(8174);
    DD.exports = function(DD, JD) {
      return xD(DD) && dD(JD) ? uD(pD(DD), JD) : function(FD) {
        var xD = sD(FD, DD);
        return void 0 === xD && xD === JD ? UD(FD, DD) : kD(JD, xD, 3)
      }
    }
  },
  8294: (DD, JD, FD) => {
    var kD = FD(8170),
      sD = FD(7967),
      UD = FD(8297),
      xD = FD(8584),
      dD = FD(8613),
      uD = FD(8476),
      pD = FD(8618),
      zD = FD(8562),
      jD = FD(7939);
    DD.exports = function(DD, JD, FD) {
      JD = JD.length ? kD(JD, (function(DD) {
        return jD(DD) ? function(JD) {
          return sD(JD, 1 === DD.length ? DD[0] : DD)
        } : DD
      })) : [zD];
      var tD = -1;
      JD = kD(JD, uD(UD));
      var eD = xD(DD, (function(DD, FD, sD) {
        return {
          criteria: kD(JD, (function(JD) {
            return JD(DD)
          })),
          index: ++tD,
          value: DD
        }
      }));
      return dD(eD, (function(DD, JD) {
        return pD(DD, JD, FD)
      }))
    }
  },
  8574: DD => {
    DD.exports = function(DD) {
      return function(JD) {
        return null == JD ? void 0 : JD[DD]
      }
    }
  },
  8579: (DD, JD, FD) => {
    var kD = FD(7967);
    DD.exports = function(DD) {
      return function(JD) {
        return kD(JD, DD)
      }
    }
  },
  8236: DD => {
    var JD = Math.ceil,
      FD = Math.max;
    DD.exports = function(DD, kD, sD, UD) {
      for (var xD = -1, dD = FD(JD((kD - DD) / (sD || 1)), 0), uD = Array(dD); dD--;) uD[UD ? dD : ++xD] = DD, DD += sD;
      return uD
    }
  },
  8632: (DD, JD, FD) => {
    var kD = FD(8562),
      sD = FD(8640),
      UD = FD(8645);
    DD.exports = function(DD, JD) {
      return UD(sD(DD, JD, kD), DD + "")
    }
  },
  8654: (DD, JD, FD) => {
    var kD = FD(8658),
      sD = FD(8667),
      UD = FD(8562),
      xD = sD ? function(DD, JD) {
        return sD(DD, "toString", {
          configurable: !0,
          enumerable: !1,
          value: kD(JD),
          writable: !0
        })
      } : UD;
    DD.exports = xD
  },
  8801: DD => {
    DD.exports = function(DD, JD, FD) {
      var kD = -1,
        sD = DD.length;
      JD < 0 && (JD = -JD > sD ? 0 : sD + JD), (FD = FD > sD ? sD : FD) < 0 && (FD += sD), sD = JD > FD ? 0 : FD - JD >>> 0, JD >>>= 0;
      for (var UD = Array(sD); ++kD < sD;) UD[kD] = DD[kD + JD];
      return UD
    }
  },
  9083: (DD, JD, FD) => {
    var kD = FD(8586);
    DD.exports = function(DD, JD) {
      var FD;
      return kD(DD, (function(DD, kD, sD) {
        return !(FD = JD(DD, kD, sD))
      })), !!FD
    }
  },
  8613: DD => {
    DD.exports = function(DD, JD) {
      var FD = DD.length;
      for (DD.sort(JD); FD--;) DD[FD] = DD[FD].value;
      return DD
    }
  },
  8456: DD => {
    DD.exports = function(DD, JD) {
      for (var FD = -1, kD = Array(DD); ++FD < DD;) kD[FD] = JD(FD);
      return kD
    }
  },
  8166: (DD, JD, FD) => {
    var kD = FD(7904),
      sD = FD(8170),
      UD = FD(7939),
      xD = FD(7892),
      dD = kD ? kD.prototype : void 0,
      uD = dD ? dD.toString : void 0;
    DD.exports = function DD(JD) {
      if ("string" == typeof JD) return JD;
      if (UD(JD)) return sD(JD, DD) + "";
      if (xD(JD)) return uD ? uD.call(JD) : "";
      var FD = JD + "";
      return "0" == FD && 1 / JD == -1 / 0 ? "-0" : FD
    }
  },
  7876: (DD, JD, FD) => {
    var kD = FD(7883),
      sD = /^\s+/;
    DD.exports = function(DD) {
      return DD ? DD.slice(0, kD(DD) + 1).replace(sD, "") : DD
    }
  },
  8476: DD => {
    DD.exports = function(DD) {
      return function(JD) {
        return DD(JD)
      }
    }
  },
  8724: (DD, JD, FD) => {
    var kD = FD(8373),
      sD = FD(8732),
      UD = FD(8760),
      xD = FD(8396),
      dD = FD(8768),
      uD = FD(8412);
    DD.exports = function(DD, JD, FD) {
      var pD = -1,
        zD = sD,
        jD = DD.length,
        tD = !0,
        eD = [],
        yD = eD;
      if (FD) tD = !1, zD = UD;
      else if (jD >= 200) {
        var hD = JD ? null : dD(DD);
        if (hD) return uD(hD);
        tD = !1, zD = xD, yD = new kD
      } else yD = JD ? [] : eD;
      DD: for (; ++pD < jD;) {
        var rD = DD[pD],
          GD = JD ? JD(rD) : rD;
        if (rD = FD || 0 !== rD ? rD : 0, tD && GD === GD) {
          for (var BD = yD.length; BD--;)
            if (yD[BD] === GD) continue DD;
          JD && yD.push(GD), eD.push(rD)
        } else zD(yD, GD, FD) || (yD !== eD && yD.push(GD), eD.push(rD))
      }
      return eD
    }
  },
  8396: DD => {
    DD.exports = function(DD, JD) {
      return DD.has(JD)
    }
  },
  7973: (DD, JD, FD) => {
    var kD = FD(7939),
      sD = FD(7975),
      UD = FD(7984),
      xD = FD(8163);
    DD.exports = function(DD, JD) {
      return kD(DD) ? DD : sD(DD, JD) ? [DD] : UD(xD(DD))
    }
  },
  8799: (DD, JD, FD) => {
    var kD = FD(8801);
    DD.exports = function(DD, JD, FD) {
      var sD = DD.length;
      return FD = void 0 === FD ? sD : FD, !JD && FD >= sD ? DD : kD(DD, JD, FD)
    }
  },
  8625: (DD, JD, FD) => {
    var kD = FD(7892);
    DD.exports = function(DD, JD) {
      if (DD !== JD) {
        var FD = void 0 !== DD,
          sD = null === DD,
          UD = DD === DD,
          xD = kD(DD),
          dD = void 0 !== JD,
          uD = null === JD,
          pD = JD === JD,
          zD = kD(JD);
        if (!uD && !zD && !xD && DD > JD || xD && dD && pD && !uD && !zD || sD && dD && pD || !FD && pD || !UD) return 1;
        if (!sD && !xD && !zD && DD < JD || zD && FD && UD && !sD && !xD || uD && FD && UD || !dD && UD || !pD) return -1
      }
      return 0
    }
  },
  8618: (DD, JD, FD) => {
    var kD = FD(8625);
    DD.exports = function(DD, JD, FD) {
      for (var sD = -1, UD = DD.criteria, xD = JD.criteria, dD = UD.length, uD = FD.length; ++sD < dD;) {
        var pD = kD(UD[sD], xD[sD]);
        if (pD) return sD >= uD ? pD : pD * ("desc" == FD[sD] ? -1 : 1)
      }
      return DD.index - JD.index
    }
  },
  8053: (DD, JD, FD) => {
    var kD = FD(7858)["__core-js_shared__"];
    DD.exports = kD
  },
  8610: (DD, JD, FD) => {
    var kD = FD(8244);
    DD.exports = function(DD, JD) {
      return function(FD, sD) {
        if (null == FD) return FD;
        if (!kD(FD)) return DD(FD, sD);
        for (var UD = FD.length, xD = JD ? UD : -1, dD = Object(FD);
          (JD ? xD-- : ++xD < UD) && !1 !== sD(dD[xD], xD, dD););
        return FD
      }
    }
  },
  8605: DD => {
    DD.exports = function(DD) {
      return function(JD, FD, kD) {
        for (var sD = -1, UD = Object(JD), xD = kD(JD), dD = xD.length; dD--;) {
          var uD = xD[DD ? dD : ++sD];
          if (!1 === FD(UD[uD], uD, UD)) break
        }
        return JD
      }
    }
  },
  8794: (DD, JD, FD) => {
    var kD = FD(8799),
      sD = FD(8803),
      UD = FD(8806),
      xD = FD(8163);
    DD.exports = function(DD) {
      return function(JD) {
        JD = xD(JD);
        var FD = sD(JD) ? UD(JD) : void 0,
          dD = FD ? FD[0] : JD.charAt(0),
          uD = FD ? kD(FD, 1).join("") : JD.slice(1);
        return dD[DD]() + uD
      }
    }
  },
  9100: (DD, JD, FD) => {
    var kD = FD(8297),
      sD = FD(8244),
      UD = FD(8442);
    DD.exports = function(DD) {
      return function(JD, FD, xD) {
        var dD = Object(JD);
        if (!sD(JD)) {
          var uD = kD(FD, 3);
          JD = UD(JD), FD = function(DD) {
            return uD(dD[DD], DD, dD)
          }
        }
        var pD = DD(JD, FD, xD);
        return pD > -1 ? dD[uD ? JD[pD] : pD] : void 0
      }
    }
  },
  8233: (DD, JD, FD) => {
    var kD = FD(8236),
      sD = FD(8242),
      UD = FD(8260);
    DD.exports = function(DD) {
      return function(JD, FD, xD) {
        return xD && "number" != typeof xD && sD(JD, FD, xD) && (FD = xD = void 0), JD = UD(JD), void 0 === FD ? (FD = JD, JD = 0) : FD = UD(FD), xD = void 0 === xD ? JD < FD ? 1 : -1 : UD(xD), kD(JD, FD, xD, DD)
      }
    }
  },
  8768: (DD, JD, FD) => {
    var kD = FD(8519),
      sD = FD(8770),
      UD = FD(8412),
      xD = kD && 1 / UD(new kD([, -0]))[1] == 1 / 0 ? function(DD) {
        return new kD(DD)
      } : sD;
    DD.exports = xD
  },
  8667: (DD, JD, FD) => {
    var kD = FD(8031),
      sD = function() {
        try {
          var DD = kD(Object, "defineProperty");
          return DD({}, "", {}), DD
        } catch (JD) {}
      }();
    DD.exports = sD
  },
  8364: (DD, JD, FD) => {
    var kD = FD(8373),
      sD = FD(8389),
      UD = FD(8396);
    DD.exports = function(DD, JD, FD, xD, dD, uD) {
      var pD = 1 & FD,
        zD = DD.length,
        jD = JD.length;
      if (zD != jD && !(pD && jD > zD)) return !1;
      var tD = uD.get(DD),
        eD = uD.get(JD);
      if (tD && eD) return tD == JD && eD == DD;
      var yD = -1,
        hD = !0,
        rD = 2 & FD ? new kD : void 0;
      for (uD.set(DD, JD), uD.set(JD, DD); ++yD < zD;) {
        var GD = DD[yD],
          BD = JD[yD];
        if (xD) var LD = pD ? xD(BD, GD, yD, JD, DD, uD) : xD(GD, BD, yD, DD, JD, uD);
        if (void 0 !== LD) {
          if (LD) continue;
          hD = !1;
          break
        }
        if (rD) {
          if (!sD(JD, (function(DD, JD) {
              if (!UD(rD, JD) && (GD === DD || dD(GD, DD, FD, xD, uD))) return rD.push(JD)
            }))) {
            hD = !1;
            break
          }
        } else if (GD !== BD && !dD(GD, BD, FD, xD, uD)) {
          hD = !1;
          break
        }
      }
      return uD.delete(DD), uD.delete(JD), hD
    }
  },
  8401: (DD, JD, FD) => {
    var kD = FD(7904),
      sD = FD(8407),
      UD = FD(8101),
      xD = FD(8364),
      dD = FD(8410),
      uD = FD(8412),
      pD = kD ? kD.prototype : void 0,
      zD = pD ? pD.valueOf : void 0;
    DD.exports = function(DD, JD, FD, kD, pD, jD, tD) {
      switch (FD) {
        case "[object DataView]":
          if (DD.byteLength != JD.byteLength || DD.byteOffset != JD.byteOffset) return !1;
          DD = DD.buffer, JD = JD.buffer;
        case "[object ArrayBuffer]":
          return !(DD.byteLength != JD.byteLength || !jD(new sD(DD), new sD(JD)));
        case "[object Boolean]":
        case "[object Date]":
        case "[object Number]":
          return UD(+DD, +JD);
        case "[object Error]":
          return DD.name == JD.name && DD.message == JD.message;
        case "[object RegExp]":
        case "[object String]":
          return DD == JD + "";
        case "[object Map]":
          var eD = dD;
        case "[object Set]":
          var yD = 1 & kD;
          if (eD || (eD = uD), DD.size != JD.size && !yD) return !1;
          var hD = tD.get(DD);
          if (hD) return hD == JD;
          kD |= 2, tD.set(DD, JD);
          var rD = xD(eD(DD), eD(JD), kD, pD, jD, tD);
          return tD.delete(DD), rD;
        case "[object Symbol]":
          if (zD) return zD.call(DD) == zD.call(JD)
      }
      return !1
    }
  },
  8417: (DD, JD, FD) => {
    var kD = FD(8420),
      sD = Object.prototype.hasOwnProperty;
    DD.exports = function(DD, JD, FD, UD, xD, dD) {
      var uD = 1 & FD,
        pD = kD(DD),
        zD = pD.length;
      if (zD != kD(JD).length && !uD) return !1;
      for (var jD = zD; jD--;) {
        var tD = pD[jD];
        if (!(uD ? tD in JD : sD.call(JD, tD))) return !1
      }
      var eD = dD.get(DD),
        yD = dD.get(JD);
      if (eD && yD) return eD == JD && yD == DD;
      var hD = !0;
      dD.set(DD, JD), dD.set(JD, DD);
      for (var rD = uD; ++jD < zD;) {
        var GD = DD[tD = pD[jD]],
          BD = JD[tD];
        if (UD) var LD = uD ? UD(BD, GD, tD, JD, DD, dD) : UD(GD, BD, tD, DD, JD, dD);
        if (!(void 0 === LD ? GD === BD || xD(GD, BD, FD, UD, dD) : LD)) {
          hD = !1;
          break
        }
        rD || (rD = "constructor" == tD)
      }
      if (hD && !rD) {
        var SD = DD.constructor,
          fD = JD.constructor;
        SD == fD || !("constructor" in DD) || !("constructor" in JD) || "function" == typeof SD && SD instanceof SD && "function" == typeof fD && fD instanceof fD || (hD = !1)
      }
      return dD.delete(DD), dD.delete(JD), hD
    }
  },
  7860: (DD, JD, FD) => {
    var kD = "object" == typeof FD.g && FD.g && FD.g.Object === Object && FD.g;
    DD.exports = kD
  },
  8420: (DD, JD, FD) => {
    var kD = FD(8423),
      sD = FD(8426),
      UD = FD(8442);
    DD.exports = function(DD) {
      return kD(DD, UD, sD)
    }
  },
  8144: (DD, JD, FD) => {
    var kD = FD(8151);
    DD.exports = function(DD, JD) {
      var FD = DD.__data__;
      return kD(JD) ? FD["string" == typeof JD ? "string" : "hash"] : FD.map
    }
  },
  8531: (DD, JD, FD) => {
    var kD = FD(8538),
      sD = FD(8442);
    DD.exports = function(DD) {
      for (var JD = sD(DD), FD = JD.length; FD--;) {
        var UD = JD[FD],
          xD = DD[UD];
        JD[FD] = [UD, xD, kD(xD)]
      }
      return JD
    }
  },
  8031: (DD, JD, FD) => {
    var kD = FD(8036),
      sD = FD(8060);
    DD.exports = function(DD, JD) {
      var FD = sD(DD, JD);
      return kD(FD) ? FD : void 0
    }
  },
  9058: (DD, JD, FD) => {
    var kD = FD(8503)(Object.getPrototypeOf, Object);
    DD.exports = kD
  },
  7911: (DD, JD, FD) => {
    var kD = FD(7904),
      sD = Object.prototype,
      UD = sD.hasOwnProperty,
      xD = sD.toString,
      dD = kD ? kD.toStringTag : void 0;
    DD.exports = function(DD) {
      var JD = UD.call(DD, dD),
        FD = DD[dD];
      try {
        DD[dD] = void 0;
        var kD = !0
      } catch (uD) {}
      var sD = xD.call(DD);
      return kD && (JD ? DD[dD] = FD : delete DD[dD]), sD
    }
  },
  8426: (DD, JD, FD) => {
    var kD = FD(8432),
      sD = FD(8438),
      UD = Object.prototype.propertyIsEnumerable,
      xD = Object.getOwnPropertySymbols,
      dD = xD ? function(DD) {
        return null == DD ? [] : (DD = Object(DD), kD(xD(DD), (function(JD) {
          return UD.call(DD, JD)
        })))
      } : sD;
    DD.exports = dD
  },
  8505: (DD, JD, FD) => {
    var kD = FD(8509),
      sD = FD(8128),
      UD = FD(8515),
      xD = FD(8519),
      dD = FD(8527),
      uD = FD(7896),
      pD = FD(8055),
      zD = "[object Map]",
      jD = "[object Promise]",
      tD = "[object Set]",
      eD = "[object WeakMap]",
      yD = "[object DataView]",
      hD = pD(kD),
      rD = pD(sD),
      GD = pD(UD),
      BD = pD(xD),
      LD = pD(dD),
      SD = uD;
    (kD && SD(new kD(new ArrayBuffer(1))) != yD || sD && SD(new sD) != zD || UD && SD(UD.resolve()) != jD || xD && SD(new xD) != tD || dD && SD(new dD) != eD) && (SD = function(DD) {
      var JD = uD(DD),
        FD = "[object Object]" == JD ? DD.constructor : void 0,
        kD = FD ? pD(FD) : "";
      if (kD) switch (kD) {
        case hD:
          return yD;
        case rD:
          return zD;
        case GD:
          return jD;
        case BD:
          return tD;
        case LD:
          return eD
      }
      return JD
    }), DD.exports = SD
  },
  8060: DD => {
    DD.exports = function(DD, JD) {
      return null == DD ? void 0 : DD[JD]
    }
  },
  8560: (DD, JD, FD) => {
    var kD = FD(7973),
      sD = FD(8287),
      UD = FD(7939),
      xD = FD(8255),
      dD = FD(8252),
      uD = FD(8174);
    DD.exports = function(DD, JD, FD) {
      for (var pD = -1, zD = (JD = kD(JD, DD)).length, jD = !1; ++pD < zD;) {
        var tD = uD(JD[pD]);
        if (!(jD = null != DD && FD(DD, tD))) break;
        DD = DD[tD]
      }
      return jD || ++pD != zD ? jD : !!(zD = null == DD ? 0 : DD.length) && dD(zD) && xD(tD, zD) && (UD(DD) || sD(DD))
    }
  },
  8803: DD => {
    var JD = RegExp("[\\u200d\\ud800-\\udfff\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff\\ufe0e\\ufe0f]");
    DD.exports = function(DD) {
      return JD.test(DD)
    }
  },
  8020: (DD, JD, FD) => {
    var kD = FD(8023);
    DD.exports = function() {
      this.__data__ = kD ? kD(null) : {}, this.size = 0
    }
  },
  8062: DD => {
    DD.exports = function(DD) {
      var JD = this.has(DD) && delete this.__data__[DD];
      return this.size -= JD ? 1 : 0, JD
    }
  },
  8070: (DD, JD, FD) => {
    var kD = FD(8023),
      sD = Object.prototype.hasOwnProperty;
    DD.exports = function(DD) {
      var JD = this.__data__;
      if (kD) {
        var FD = JD[DD];
        return "__lodash_hash_undefined__" === FD ? void 0 : FD
      }
      return sD.call(JD, DD) ? JD[DD] : void 0
    }
  },
  8074: (DD, JD, FD) => {
    var kD = FD(8023),
      sD = Object.prototype.hasOwnProperty;
    DD.exports = function(DD) {
      var JD = this.__data__;
      return kD ? void 0 !== JD[DD] : sD.call(JD, DD)
    }
  },
  8076: (DD, JD, FD) => {
    var kD = FD(8023);
    DD.exports = function(DD, JD) {
      var FD = this.__data__;
      return this.size += this.has(DD) ? 0 : 1, FD[DD] = kD && void 0 === JD ? "__lodash_hash_undefined__" : JD, this
    }
  },
  8284: (DD, JD, FD) => {
    var kD = FD(7904),
      sD = FD(8287),
      UD = FD(7939),
      xD = kD ? kD.isConcatSpreadable : void 0;
    DD.exports = function(DD) {
      return UD(DD) || sD(DD) || !!(xD && DD && DD[xD])
    }
  },
  8255: DD => {
    var JD = /^(?:0|[1-9]\d*)$/;
    DD.exports = function(DD, FD) {
      var kD = typeof DD;
      return !!(FD = null == FD ? 9007199254740991 : FD) && ("number" == kD || "symbol" != kD && JD.test(DD)) && DD > -1 && DD % 1 == 0 && DD < FD
    }
  },
  8242: (DD, JD, FD) => {
    var kD = FD(8101),
      sD = FD(8244),
      UD = FD(8255),
      xD = FD(7847);
    DD.exports = function(DD, JD, FD) {
      if (!xD(FD)) return !1;
      var dD = typeof JD;
      return !!("number" == dD ? sD(FD) && UD(JD, FD.length) : "string" == dD && JD in FD) && kD(FD[JD], DD)
    }
  },
  7975: (DD, JD, FD) => {
    var kD = FD(7939),
      sD = FD(7892),
      UD = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
      xD = /^\w*$/;
    DD.exports = function(DD, JD) {
      if (kD(DD)) return !1;
      var FD = typeof DD;
      return !("number" != FD && "symbol" != FD && "boolean" != FD && null != DD && !sD(DD)) || (xD.test(DD) || !UD.test(DD) || null != JD && DD in Object(JD))
    }
  },
  8151: DD => {
    DD.exports = function(DD) {
      var JD = typeof DD;
      return "string" == JD || "number" == JD || "symbol" == JD || "boolean" == JD ? "__proto__" !== DD : null === DD
    }
  },
  8045: (DD, JD, FD) => {
    var kD = FD(8053),
      sD = function() {
        var DD = /[^.]+$/.exec(kD && kD.keys && kD.keys.IE_PROTO || "");
        return DD ? "Symbol(src)_1." + DD : ""
      }();
    DD.exports = function(DD) {
      return !!sD && sD in DD
    }
  },
  8496: DD => {
    var JD = Object.prototype;
    DD.exports = function(DD) {
      var FD = DD && DD.constructor;
      return DD === ("function" == typeof FD && FD.prototype || JD)
    }
  },
  8538: (DD, JD, FD) => {
    var kD = FD(7847);
    DD.exports = function(DD) {
      return DD === DD && !kD(DD)
    }
  },
  8080: DD => {
    DD.exports = function() {
      this.__data__ = [], this.size = 0
    }
  },
  8089: (DD, JD, FD) => {
    var kD = FD(8093),
      sD = Array.prototype.splice;
    DD.exports = function(DD) {
      var JD = this.__data__,
        FD = kD(JD, DD);
      return !(FD < 0) && (FD == JD.length - 1 ? JD.pop() : sD.call(JD, FD, 1), --this.size, !0)
    }
  },
  8108: (DD, JD, FD) => {
    var kD = FD(8093);
    DD.exports = function(DD) {
      var JD = this.__data__,
        FD = kD(JD, DD);
      return FD < 0 ? void 0 : JD[FD][1]
    }
  },
  8111: (DD, JD, FD) => {
    var kD = FD(8093);
    DD.exports = function(DD) {
      return kD(this.__data__, DD) > -1
    }
  },
  8120: (DD, JD, FD) => {
    var kD = FD(8093);
    DD.exports = function(DD, JD) {
      var FD = this.__data__,
        sD = kD(FD, DD);
      return sD < 0 ? (++this.size, FD.push([DD, JD])) : FD[sD][1] = JD, this
    }
  },
  8012: (DD, JD, FD) => {
    var kD = FD(8014),
      sD = FD(8078),
      UD = FD(8128);
    DD.exports = function() {
      this.size = 0, this.__data__ = {
        hash: new kD,
        map: new(UD || sD),
        string: new kD
      }
    }
  },
  8135: (DD, JD, FD) => {
    var kD = FD(8144);
    DD.exports = function(DD) {
      var JD = kD(this, DD).delete(DD);
      return this.size -= JD ? 1 : 0, JD
    }
  },
  8153: (DD, JD, FD) => {
    var kD = FD(8144);
    DD.exports = function(DD) {
      return kD(this, DD).get(DD)
    }
  },
  8156: (DD, JD, FD) => {
    var kD = FD(8144);
    DD.exports = function(DD) {
      return kD(this, DD).has(DD)
    }
  },
  8158: (DD, JD, FD) => {
    var kD = FD(8144);
    DD.exports = function(DD, JD) {
      var FD = kD(this, DD),
        sD = FD.size;
      return FD.set(DD, JD), this.size += FD.size == sD ? 0 : 1, this
    }
  },
  8410: DD => {
    DD.exports = function(DD) {
      var JD = -1,
        FD = Array(DD.size);
      return DD.forEach((function(DD, kD) {
        FD[++JD] = [kD, DD]
      })), FD
    }
  },
  8542: DD => {
    DD.exports = function(DD, JD) {
      return function(FD) {
        return null != FD && (FD[DD] === JD && (void 0 !== JD || DD in Object(FD)))
      }
    }
  },
  7992: (DD, JD, FD) => {
    var kD = FD(7999);
    DD.exports = function(DD) {
      var JD = kD(DD, (function(DD) {
          return 500 === FD.size && FD.clear(), DD
        })),
        FD = JD.cache;
      return JD
    }
  },
  8023: (DD, JD, FD) => {
    var kD = FD(8031)(Object, "create");
    DD.exports = kD
  },
  8501: (DD, JD, FD) => {
    var kD = FD(8503)(Object.keys, Object);
    DD.exports = kD
  },
  8480: (DD, JD, FD) => {
    DD = FD.nmd(DD);
    var kD = FD(7860),
      sD = JD && !JD.nodeType && JD,
      UD = sD && DD && !DD.nodeType && DD,
      xD = UD && UD.exports === sD && kD.process,
      dD = function() {
        try {
          var DD = UD && UD.require && UD.require("util").types;
          return DD || xD && xD.binding && xD.binding("util")
        } catch (JD) {}
      }();
    DD.exports = dD
  },
  7919: DD => {
    var JD = Object.prototype.toString;
    DD.exports = function(DD) {
      return JD.call(DD)
    }
  },
  8503: DD => {
    DD.exports = function(DD, JD) {
      return function(FD) {
        return DD(JD(FD))
      }
    }
  },
  8640: (DD, JD, FD) => {
    var kD = FD(8642),
      sD = Math.max;
    DD.exports = function(DD, JD, FD) {
      return JD = sD(void 0 === JD ? DD.length - 1 : JD, 0),
        function() {
          for (var UD = arguments, xD = -1, dD = sD(UD.length - JD, 0), uD = Array(dD); ++xD < dD;) uD[xD] = UD[JD + xD];
          xD = -1;
          for (var pD = Array(JD + 1); ++xD < JD;) pD[xD] = UD[xD];
          return pD[JD] = FD(uD), kD(DD, this, pD)
        }
    }
  },
  7858: (DD, JD, FD) => {
    var kD = FD(7860),
      sD = "object" == typeof self && self && self.Object === Object && self,
      UD = kD || sD || Function("return this")();
    DD.exports = UD
  },
  8381: DD => {
    DD.exports = function(DD) {
      return this.__data__.set(DD, "__lodash_hash_undefined__"), this
    }
  },
  8387: DD => {
    DD.exports = function(DD) {
      return this.__data__.has(DD)
    }
  },
  8412: DD => {
    DD.exports = function(DD) {
      var JD = -1,
        FD = Array(DD.size);
      return DD.forEach((function(DD) {
        FD[++JD] = DD
      })), FD
    }
  },
  8645: (DD, JD, FD) => {
    var kD = FD(8654),
      sD = FD(8676)(kD);
    DD.exports = sD
  },
  8676: DD => {
    var JD = Date.now;
    DD.exports = function(DD) {
      var FD = 0,
        kD = 0;
      return function() {
        var sD = JD(),
          UD = 16 - (sD - kD);
        if (kD = sD, UD > 0) {
          if (++FD >= 800) return arguments[0]
        } else FD = 0;
        return DD.apply(void 0, arguments)
      }
    }
  },
  8321: (DD, JD, FD) => {
    var kD = FD(8078);
    DD.exports = function() {
      this.__data__ = new kD, this.size = 0
    }
  },
  8327: DD => {
    DD.exports = function(DD) {
      var JD = this.__data__,
        FD = JD.delete(DD);
      return this.size = JD.size, FD
    }
  },
  8335: DD => {
    DD.exports = function(DD) {
      return this.__data__.get(DD)
    }
  },
  8341: DD => {
    DD.exports = function(DD) {
      return this.__data__.has(DD)
    }
  },
  8346: (DD, JD, FD) => {
    var kD = FD(8078),
      sD = FD(8128),
      UD = FD(8005);
    DD.exports = function(DD, JD) {
      var FD = this.__data__;
      if (FD instanceof kD) {
        var xD = FD.__data__;
        if (!sD || xD.length < 199) return xD.push([DD, JD]), this.size = ++FD.size, this;
        FD = this.__data__ = new UD(xD)
      }
      return FD.set(DD, JD), this.size = FD.size, this
    }
  },
  8758: DD => {
    DD.exports = function(DD, JD, FD) {
      for (var kD = FD - 1, sD = DD.length; ++kD < sD;)
        if (DD[kD] === JD) return kD;
      return -1
    }
  },
  8806: (DD, JD, FD) => {
    var kD = FD(8814),
      sD = FD(8803),
      UD = FD(8817);
    DD.exports = function(DD) {
      return sD(DD) ? UD(DD) : kD(DD)
    }
  },
  7984: (DD, JD, FD) => {
    var kD = FD(7992),
      sD = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
      UD = /\\(\\)?/g,
      xD = kD((function(DD) {
        var JD = [];
        return 46 === DD.charCodeAt(0) && JD.push(""), DD.replace(sD, (function(DD, FD, kD, sD) {
          JD.push(kD ? sD.replace(UD, "$1") : FD || DD)
        })), JD
      }));
    DD.exports = xD
  },
  8174: (DD, JD, FD) => {
    var kD = FD(7892);
    DD.exports = function(DD) {
      if ("string" == typeof DD || kD(DD)) return DD;
      var JD = DD + "";
      return "0" == JD && 1 / DD == -1 / 0 ? "-0" : JD
    }
  },
  8055: DD => {
    var JD = Function.prototype.toString;
    DD.exports = function(DD) {
      if (null != DD) {
        try {
          return JD.call(DD)
        } catch (FD) {}
        try {
          return DD + ""
        } catch (FD) {}
      }
      return ""
    }
  },
  7883: DD => {
    var JD = /\s/;
    DD.exports = function(DD) {
      for (var FD = DD.length; FD-- && JD.test(DD.charAt(FD)););
      return FD
    }
  },
  8817: DD => {
    var JD = "\\ud800-\\udfff",
      FD = "[" + JD + "]",
      kD = "[\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff]",
      sD = "\\ud83c[\\udffb-\\udfff]",
      UD = "[^" + JD + "]",
      xD = "(?:\\ud83c[\\udde6-\\uddff]){2}",
      dD = "[\\ud800-\\udbff][\\udc00-\\udfff]",
      uD = "(?:" + kD + "|" + sD + ")" + "?",
      pD = "[\\ufe0e\\ufe0f]?",
      zD = pD + uD + ("(?:\\u200d(?:" + [UD, xD, dD].join("|") + ")" + pD + uD + ")*"),
      jD = "(?:" + [UD + kD + "?", kD, xD, dD, FD].join("|") + ")",
      tD = RegExp(sD + "(?=" + sD + ")|" + jD + zD, "g");
    DD.exports = function(DD) {
      return DD.match(tD) || []
    }
  },
  8658: DD => {
    DD.exports = function(DD) {
      return function() {
        return DD
      }
    }
  },
  7838: (DD, JD, FD) => {
    var kD = FD(7847),
      sD = FD(7854),
      UD = FD(7868),
      xD = Math.max,
      dD = Math.min;
    DD.exports = function(DD, JD, FD) {
      var uD, pD, zD, jD, tD, eD, yD = 0,
        hD = !1,
        rD = !1,
        GD = !0;
      if ("function" != typeof DD) throw new TypeError("Expected a function");

      function BD(JD) {
        var FD = uD,
          kD = pD;
        return uD = pD = void 0, yD = JD, jD = DD.apply(kD, FD)
      }

      function LD(DD) {
        var FD = DD - eD;
        return void 0 === eD || FD >= JD || FD < 0 || rD && DD - yD >= zD
      }

      function SD() {
        var DD = sD();
        if (LD(DD)) return fD(DD);
        tD = setTimeout(SD, function(DD) {
          var FD = JD - (DD - eD);
          return rD ? dD(FD, zD - (DD - yD)) : FD
        }(DD))
      }

      function fD(DD) {
        return tD = void 0, GD && uD ? BD(DD) : (uD = pD = void 0, jD)
      }

      function nD() {
        var DD = sD(),
          FD = LD(DD);
        if (uD = arguments, pD = this, eD = DD, FD) {
          if (void 0 === tD) return function(DD) {
            return yD = DD, tD = setTimeout(SD, JD), hD ? BD(DD) : jD
          }(eD);
          if (rD) return clearTimeout(tD), tD = setTimeout(SD, JD), BD(eD)
        }
        return void 0 === tD && (tD = setTimeout(SD, JD)), jD
      }
      return JD = UD(JD) || 0, kD(FD) && (hD = !!FD.leading, zD = (rD = "maxWait" in FD) ? xD(UD(FD.maxWait) || 0, JD) : zD, GD = "trailing" in FD ? !!FD.trailing : GD), nD.cancel = function() {
        void 0 !== tD && clearTimeout(tD), yD = 0, uD = eD = pD = tD = void 0
      }, nD.flush = function() {
        return void 0 === tD ? jD : fD(sD())
      }, nD
    }
  },
  8101: DD => {
    DD.exports = function(DD, JD) {
      return DD === JD || DD !== DD && JD !== JD
    }
  },
  8998: (DD, JD, FD) => {
    var kD = FD(9007),
      sD = FD(9016),
      UD = FD(8297),
      xD = FD(7939),
      dD = FD(8242);
    DD.exports = function(DD, JD, FD) {
      var uD = xD(DD) ? kD : sD;
      return FD && dD(DD, JD, FD) && (JD = void 0), uD(DD, UD(JD, 3))
    }
  },
  9094: (DD, JD, FD) => {
    var kD = FD(9100)(FD(9107));
    DD.exports = kD
  },
  9107: (DD, JD, FD) => {
    var kD = FD(8745),
      sD = FD(8297),
      UD = FD(9112),
      xD = Math.max;
    DD.exports = function(DD, JD, FD) {
      var dD = null == DD ? 0 : DD.length;
      if (!dD) return -1;
      var uD = null == FD ? 0 : UD(FD);
      return uD < 0 && (uD = xD(dD + uD, 0)), kD(DD, sD(JD, 3), uD)
    }
  },
  8924: (DD, JD, FD) => {
    var kD = FD(8270),
      sD = FD(8929);
    DD.exports = function(DD, JD) {
      return kD(sD(DD, JD), 1)
    }
  },
  7959: (DD, JD, FD) => {
    var kD = FD(7967);
    DD.exports = function(DD, JD, FD) {
      var sD = null == DD ? void 0 : kD(DD, JD);
      return void 0 === sD ? FD : sD
    }
  },
  8554: (DD, JD, FD) => {
    var kD = FD(8558),
      sD = FD(8560);
    DD.exports = function(DD, JD) {
      return null != DD && sD(DD, JD, kD)
    }
  },
  8562: DD => {
    DD.exports = function(DD) {
      return DD
    }
  },
  8287: (DD, JD, FD) => {
    var kD = FD(8289),
      sD = FD(7921),
      UD = Object.prototype,
      xD = UD.hasOwnProperty,
      dD = UD.propertyIsEnumerable,
      uD = kD(function() {
        return arguments
      }()) ? kD : function(DD) {
        return sD(DD) && xD.call(DD, "callee") && !dD.call(DD, "callee")
      };
    DD.exports = uD
  },
  7939: DD => {
    var JD = Array.isArray;
    DD.exports = JD
  },
  8244: (DD, JD, FD) => {
    var kD = FD(8038),
      sD = FD(8252);
    DD.exports = function(DD) {
      return null != DD && sD(DD.length) && !kD(DD)
    }
  },
  9062: (DD, JD, FD) => {
    var kD = FD(7896),
      sD = FD(7921);
    DD.exports = function(DD) {
      return !0 === DD || !1 === DD || sD(DD) && "[object Boolean]" == kD(DD)
    }
  },
  8462: (DD, JD, FD) => {
    DD = FD.nmd(DD);
    var kD = FD(7858),
      sD = FD(8465),
      UD = JD && !JD.nodeType && JD,
      xD = UD && DD && !DD.nodeType && DD,
      dD = xD && xD.exports === UD ? kD.jj : void 0,
      uD = (dD ? dD.isBuffer : void 0) || sD;
    DD.exports = uD
  },
  8937: (DD, JD, FD) => {
    var kD = FD(8350);
    DD.exports = function(DD, JD) {
      return kD(DD, JD)
    }
  },
  8038: (DD, JD, FD) => {
    var kD = FD(7896),
      sD = FD(7847);
    DD.exports = function(DD) {
      if (!sD(DD)) return !1;
      var JD = kD(DD);
      return "[object Function]" == JD || "[object GeneratorFunction]" == JD || "[object AsyncFunction]" == JD || "[object Proxy]" == JD
    }
  },
  8252: DD => {
    DD.exports = function(DD) {
      return "number" == typeof DD && DD > -1 && DD % 1 == 0 && DD <= 9007199254740991
    }
  },
  7946: (DD, JD, FD) => {
    var kD = FD(7953);
    DD.exports = function(DD) {
      return kD(DD) && DD != +DD
    }
  },
  8183: DD => {
    DD.exports = function(DD) {
      return null == DD
    }
  },
  7953: (DD, JD, FD) => {
    var kD = FD(7896),
      sD = FD(7921);
    DD.exports = function(DD) {
      return "number" == typeof DD || sD(DD) && "[object Number]" == kD(DD)
    }
  },
  7847: DD => {
    DD.exports = function(DD) {
      var JD = typeof DD;
      return null != DD && ("object" == JD || "function" == JD)
    }
  },
  7921: DD => {
    DD.exports = function(DD) {
      return null != DD && "object" == typeof DD
    }
  },
  9052: (DD, JD, FD) => {
    var kD = FD(7896),
      sD = FD(9058),
      UD = FD(7921),
      xD = Function.prototype,
      dD = Object.prototype,
      uD = xD.toString,
      pD = dD.hasOwnProperty,
      zD = uD.call(Object);
    DD.exports = function(DD) {
      if (!UD(DD) || "[object Object]" != kD(DD)) return !1;
      var JD = sD(DD);
      if (null === JD) return !0;
      var FD = pD.call(JD, "constructor") && JD.constructor;
      return "function" == typeof FD && FD instanceof FD && uD.call(FD) == zD
    }
  },
  7935: (DD, JD, FD) => {
    var kD = FD(7896),
      sD = FD(7939),
      UD = FD(7921);
    DD.exports = function(DD) {
      return "string" == typeof DD || !sD(DD) && UD(DD) && "[object String]" == kD(DD)
    }
  },
  7892: (DD, JD, FD) => {
    var kD = FD(7896),
      sD = FD(7921);
    DD.exports = function(DD) {
      return "symbol" == typeof DD || sD(DD) && "[object Symbol]" == kD(DD)
    }
  },
  8469: (DD, JD, FD) => {
    var kD = FD(8472),
      sD = FD(8476),
      UD = FD(8480),
      xD = UD && UD.isTypedArray,
      dD = xD ? sD(xD) : kD;
    DD.exports = dD
  },
  8442: (DD, JD, FD) => {
    var kD = FD(8447),
      sD = FD(8488),
      UD = FD(8244);
    DD.exports = function(DD) {
      return UD(DD) ? kD(DD) : sD(DD)
    }
  },
  9039: DD => {
    DD.exports = function(DD) {
      var JD = null == DD ? 0 : DD.length;
      return JD ? DD[JD - 1] : void 0
    }
  },
  8929: (DD, JD, FD) => {
    var kD = FD(8170),
      sD = FD(8297),
      UD = FD(8584),
      xD = FD(7939);
    DD.exports = function(DD, JD) {
      return (xD(DD) ? kD : UD)(DD, sD(JD, 3))
    }
  },
  8982: (DD, JD, FD) => {
    var kD = FD(8990),
      sD = FD(8595),
      UD = FD(8297);
    DD.exports = function(DD, JD) {
      var FD = {};
      return JD = UD(JD, 3), sD(DD, (function(DD, sD, UD) {
        kD(FD, sD, JD(DD, sD, UD))
      })), FD
    }
  },
  8891: (DD, JD, FD) => {
    var kD = FD(8899),
      sD = FD(8902),
      UD = FD(8562);
    DD.exports = function(DD) {
      return DD && DD.length ? kD(DD, UD, sD) : void 0
    }
  },
  7999: (DD, JD, FD) => {
    var kD = FD(8005);

    function sD(DD, JD) {
      if ("function" != typeof DD || null != JD && "function" != typeof JD) throw new TypeError("Expected a function");
      var FD = function() {
        var kD = arguments,
          sD = JD ? JD.apply(this, kD) : kD[0],
          UD = FD.cache;
        if (UD.has(sD)) return UD.get(sD);
        var xD = DD.apply(this, kD);
        return FD.cache = UD.set(sD, xD) || UD, xD
      };
      return FD.cache = new(sD.Cache || kD), FD
    }
    sD.Cache = kD, DD.exports = sD
  },
  8906: (DD, JD, FD) => {
    var kD = FD(8899),
      sD = FD(8915),
      UD = FD(8562);
    DD.exports = function(DD) {
      return DD && DD.length ? kD(DD, UD, sD) : void 0
    }
  },
  8770: DD => {
    DD.exports = function() {}
  },
  7854: (DD, JD, FD) => {
    var kD = FD(7858);
    DD.exports = function() {
      return kD.Date.now()
    }
  },
  8568: (DD, JD, FD) => {
    var kD = FD(8574),
      sD = FD(8579),
      UD = FD(7975),
      xD = FD(8174);
    DD.exports = function(DD) {
      return UD(DD) ? kD(xD(DD)) : sD(DD)
    }
  },
  8228: (DD, JD, FD) => {
    var kD = FD(8233)();
    DD.exports = kD
  },
  9078: (DD, JD, FD) => {
    var kD = FD(8389),
      sD = FD(8297),
      UD = FD(9083),
      xD = FD(7939),
      dD = FD(8242);
    DD.exports = function(DD, JD, FD) {
      var uD = xD(DD) ? kD : UD;
      return FD && dD(DD, JD, FD) && (JD = void 0), uD(DD, sD(JD, 3))
    }
  },
  8263: (DD, JD, FD) => {
    var kD = FD(8270),
      sD = FD(8294),
      UD = FD(8632),
      xD = FD(8242),
      dD = UD((function(DD, JD) {
        if (null == DD) return [];
        var FD = JD.length;
        return FD > 1 && xD(DD, JD[0], JD[1]) ? JD = [] : FD > 2 && xD(JD[0], JD[1], JD[2]) && (JD = [JD[0]]), sD(DD, kD(JD, 1), [])
      }));
    DD.exports = dD
  },
  8438: DD => {
    DD.exports = function() {
      return []
    }
  },
  8465: DD => {
    DD.exports = function() {
      return !1
    }
  },
  7830: (DD, JD, FD) => {
    var kD = FD(7838),
      sD = FD(7847);
    DD.exports = function(DD, JD, FD) {
      var UD = !0,
        xD = !0;
      if ("function" != typeof DD) throw new TypeError("Expected a function");
      return sD(FD) && (UD = "leading" in FD ? !!FD.leading : UD, xD = "trailing" in FD ? !!FD.trailing : xD), kD(DD, JD, {
        leading: UD,
        maxWait: JD,
        trailing: xD
      })
    }
  },
  8260: (DD, JD, FD) => {
    var kD = FD(7868),
      sD = 1 / 0;
    DD.exports = function(DD) {
      return DD ? (DD = kD(DD)) === sD || DD === -1 / 0 ? 17976931348623157e292 * (DD < 0 ? -1 : 1) : DD === DD ? DD : 0 : 0 === DD ? DD : 0
    }
  },
  9112: (DD, JD, FD) => {
    var kD = FD(8260);
    DD.exports = function(DD) {
      var JD = kD(DD),
        FD = JD % 1;
      return JD === JD ? FD ? JD - FD : JD : 0
    }
  },
  7868: (DD, JD, FD) => {
    var kD = FD(7876),
      sD = FD(7847),
      UD = FD(7892),
      xD = /^[-+]0x[0-9a-f]+$/i,
      dD = /^0b[01]+$/i,
      uD = /^0o[0-7]+$/i,
      pD = parseInt;
    DD.exports = function(DD) {
      if ("number" == typeof DD) return DD;
      if (UD(DD)) return NaN;
      if (sD(DD)) {
        var JD = "function" == typeof DD.valueOf ? DD.valueOf() : DD;
        DD = sD(JD) ? JD + "" : JD
      }
      if ("string" != typeof DD) return 0 === DD ? DD : +DD;
      DD = kD(DD);
      var FD = dD.test(DD);
      return FD || uD.test(DD) ? pD(DD.slice(2), FD ? 2 : 8) : xD.test(DD) ? NaN : +DD
    }
  },
  8163: (DD, JD, FD) => {
    var kD = FD(8166);
    DD.exports = function(DD) {
      return null == DD ? "" : kD(DD)
    }
  },
  8717: (DD, JD, FD) => {
    var kD = FD(8297),
      sD = FD(8724);
    DD.exports = function(DD, JD) {
      return DD && DD.length ? sD(DD, kD(JD, 2)) : []
    }
  },
  8786: (DD, JD, FD) => {
    var kD = FD(8794)("toUpperCase");
    DD.exports = kD
  },
  7736: (DD, JD, FD) => {
    var kD = FD(7739);

    function sD() {}

    function UD() {}
    UD.resetWarningCache = sD, DD.exports = function() {
      function DD(DD, JD, FD, sD, UD, xD) {
        if (xD !== kD) {
          var dD = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw dD.name = "Invariant Violation", dD
        }
      }

      function JD() {
        return DD
      }
      DD.isRequired = DD;
      var FD = {
        array: DD,
        bigint: DD,
        bool: DD,
        func: DD,
        number: DD,
        object: DD,
        string: DD,
        symbol: DD,
        any: DD,
        arrayOf: JD,
        element: DD,
        elementType: DD,
        instanceOf: JD,
        node: DD,
        objectOf: JD,
        oneOf: JD,
        oneOfType: JD,
        shape: JD,
        exact: JD,
        checkPropTypes: UD,
        resetWarningCache: sD
      };
      return FD.PropTypes = FD, FD
    }
  },
  7727: (DD, JD, FD) => {
    DD.exports = FD(7736)()
  },
  7739: DD => {
    DD.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  8840: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => YJ
    });
    var kD = FD(66),
      sD = FD(7727),
      UD = FD.n(sD);
    const {
      getOwnPropertyNames: xD,
      getOwnPropertySymbols: dD
    } = Object, {
      hasOwnProperty: uD
    } = Object.prototype;

    function pD(DD, JD) {
      return function(FD, kD, sD) {
        return DD(FD, kD, sD) && JD(FD, kD, sD)
      }
    }

    function zD(DD) {
      return function(JD, FD, kD) {
        if (!JD || !FD || "object" !== typeof JD || "object" !== typeof FD) return DD(JD, FD, kD);
        const {
          cache: sD
        } = kD, UD = sD.get(JD), xD = sD.get(FD);
        if (UD && xD) return UD === FD && xD === JD;
        sD.set(JD, FD), sD.set(FD, JD);
        const dD = DD(JD, FD, kD);
        return sD.delete(JD), sD.delete(FD), dD
      }
    }

    function jD(DD) {
      return xD(DD).concat(dD(DD))
    }
    const tD = Object.hasOwn || ((DD, JD) => uD.call(DD, JD));

    function eD(DD, JD) {
      return DD === JD || !DD && !JD && DD !== DD && JD !== JD
    }
    const {
      getOwnPropertyDescriptor: yD,
      keys: hD
    } = Object;

    function rD(DD, JD) {
      return DD.byteLength === JD.byteLength && bD(new Uint8Array(DD), new Uint8Array(JD))
    }

    function GD(DD, JD, FD) {
      let kD = DD.length;
      if (JD.length !== kD) return !1;
      for (; kD-- > 0;)
        if (!FD.equals(DD[kD], JD[kD], kD, kD, DD, JD, FD)) return !1;
      return !0
    }

    function BD(DD, JD) {
      return DD.byteLength === JD.byteLength && bD(new Uint8Array(DD.buffer, DD.byteOffset, DD.byteLength), new Uint8Array(JD.buffer, JD.byteOffset, JD.byteLength))
    }

    function LD(DD, JD) {
      return eD(DD.getTime(), JD.getTime())
    }

    function SD(DD, JD) {
      return DD.name === JD.name && DD.message === JD.message && DD.cause === JD.cause && DD.stack === JD.stack
    }

    function fD(DD, JD) {
      return DD === JD
    }

    function nD(DD, JD, FD) {
      const kD = DD.size;
      if (kD !== JD.size) return !1;
      if (!kD) return !0;
      const sD = new Array(kD),
        UD = DD.entries();
      let xD, dD, uD = 0;
      for (;
        (xD = UD.next()) && !xD.done;) {
        const kD = JD.entries();
        let UD = !1,
          pD = 0;
        for (;
          (dD = kD.next()) && !dD.done;) {
          if (sD[pD]) {
            pD++;
            continue
          }
          const kD = xD.value,
            zD = dD.value;
          if (FD.equals(kD[0], zD[0], uD, pD, DD, JD, FD) && FD.equals(kD[1], zD[1], kD[0], zD[0], DD, JD, FD)) {
            UD = sD[pD] = !0;
            break
          }
          pD++
        }
        if (!UD) return !1;
        uD++
      }
      return !0
    }
    const qD = eD;

    function ID(DD, JD, FD) {
      const kD = hD(DD);
      let sD = kD.length;
      if (hD(JD).length !== sD) return !1;
      for (; sD-- > 0;)
        if (!iD(DD, JD, FD, kD[sD])) return !1;
      return !0
    }

    function cD(DD, JD, FD) {
      const kD = jD(DD);
      let sD, UD, xD, dD = kD.length;
      if (jD(JD).length !== dD) return !1;
      for (; dD-- > 0;) {
        if (sD = kD[dD], !iD(DD, JD, FD, sD)) return !1;
        if (UD = yD(DD, sD), xD = yD(JD, sD), (UD || xD) && (!UD || !xD || UD.configurable !== xD.configurable || UD.enumerable !== xD.enumerable || UD.writable !== xD.writable)) return !1
      }
      return !0
    }

    function CD(DD, JD) {
      return eD(DD.valueOf(), JD.valueOf())
    }

    function ZD(DD, JD) {
      return DD.source === JD.source && DD.flags === JD.flags
    }

    function VD(DD, JD, FD) {
      const kD = DD.size;
      if (kD !== JD.size) return !1;
      if (!kD) return !0;
      const sD = new Array(kD),
        UD = DD.values();
      let xD, dD;
      for (;
        (xD = UD.next()) && !xD.done;) {
        const kD = JD.values();
        let UD = !1,
          uD = 0;
        for (;
          (dD = kD.next()) && !dD.done;) {
          if (!sD[uD] && FD.equals(xD.value, dD.value, xD.value, dD.value, DD, JD, FD)) {
            UD = sD[uD] = !0;
            break
          }
          uD++
        }
        if (!UD) return !1
      }
      return !0
    }

    function bD(DD, JD) {
      let FD = DD.byteLength;
      if (JD.byteLength !== FD || DD.byteOffset !== JD.byteOffset) return !1;
      for (; FD-- > 0;)
        if (DD[FD] !== JD[FD]) return !1;
      return !0
    }

    function TD(DD, JD) {
      return DD.hostname === JD.hostname && DD.pathname === JD.pathname && DD.protocol === JD.protocol && DD.port === JD.port && DD.hash === JD.hash && DD.username === JD.username && DD.password === JD.password
    }

    function iD(DD, JD, FD, kD) {
      return !("_owner" !== kD && "__o" !== kD && "__v" !== kD || !DD.$$typeof && !JD.$$typeof) || tD(JD, kD) && FD.equals(DD[kD], JD[kD], kD, kD, DD, JD, FD)
    }
    const mD = {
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
      KD = Object.prototype.toString;

    function ED(DD) {
      let {
        areArrayBuffersEqual: JD,
        areArraysEqual: FD,
        areDataViewsEqual: kD,
        areDatesEqual: sD,
        areErrorsEqual: UD,
        areFunctionsEqual: xD,
        areMapsEqual: dD,
        areNumbersEqual: uD,
        areObjectsEqual: pD,
        arePrimitiveWrappersEqual: zD,
        areRegExpsEqual: jD,
        areSetsEqual: tD,
        areTypedArraysEqual: eD,
        areUrlsEqual: yD,
        unknownTagComparators: hD
      } = DD;
      return function(DD, rD, GD) {
        if (DD === rD) return !0;
        if (null == DD || null == rD) return !1;
        const BD = typeof DD;
        if (BD !== typeof rD) return !1;
        if ("object" !== BD) return "number" === BD ? uD(DD, rD, GD) : "function" === BD && xD(DD, rD, GD);
        const LD = DD.constructor;
        if (LD !== rD.constructor) return !1;
        if (LD === Object) return pD(DD, rD, GD);
        if (Array.isArray(DD)) return FD(DD, rD, GD);
        if (LD === Date) return sD(DD, rD, GD);
        if (LD === RegExp) return jD(DD, rD, GD);
        if (LD === Map) return dD(DD, rD, GD);
        if (LD === Set) return tD(DD, rD, GD);
        const SD = KD.call(DD);
        if ("[object Date]" === SD) return sD(DD, rD, GD);
        if ("[object RegExp]" === SD) return jD(DD, rD, GD);
        if ("[object Map]" === SD) return dD(DD, rD, GD);
        if ("[object Set]" === SD) return tD(DD, rD, GD);
        if ("[object Object]" === SD) return "function" !== typeof DD.then && "function" !== typeof rD.then && pD(DD, rD, GD);
        if ("[object URL]" === SD) return yD(DD, rD, GD);
        if ("[object Error]" === SD) return UD(DD, rD, GD);
        if ("[object Arguments]" === SD) return pD(DD, rD, GD);
        if (mD[SD]) return eD(DD, rD, GD);
        if ("[object ArrayBuffer]" === SD) return JD(DD, rD, GD);
        if ("[object DataView]" === SD) return kD(DD, rD, GD);
        if ("[object Boolean]" === SD || "[object Number]" === SD || "[object String]" === SD) return zD(DD, rD, GD);
        if (hD) {
          let JD = hD[SD];
          if (!JD) {
            const FD = null != (fD = DD) ? fD[Symbol.toStringTag] : void 0;
            FD && (JD = hD[FD])
          }
          if (JD) return JD(DD, rD, GD)
        }
        var fD;
        return !1
      }
    }
    const YD = MD();
    MD({
      strict: !0
    }), MD({
      circular: !0
    }), MD({
      circular: !0,
      strict: !0
    }), MD({
      createInternalComparator: () => eD
    }), MD({
      strict: !0,
      createInternalComparator: () => eD
    }), MD({
      circular: !0,
      createInternalComparator: () => eD
    }), MD({
      circular: !0,
      createInternalComparator: () => eD,
      strict: !0
    });

    function MD() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        circular: JD = !1,
        createInternalComparator: FD,
        createState: kD,
        strict: sD = !1
      } = DD, UD = function(DD) {
        let {
          circular: JD,
          createCustomConfig: FD,
          strict: kD
        } = DD, sD = {
          areArrayBuffersEqual: rD,
          areArraysEqual: kD ? cD : GD,
          areDataViewsEqual: BD,
          areDatesEqual: LD,
          areErrorsEqual: SD,
          areFunctionsEqual: fD,
          areMapsEqual: kD ? pD(nD, cD) : nD,
          areNumbersEqual: qD,
          areObjectsEqual: kD ? cD : ID,
          arePrimitiveWrappersEqual: CD,
          areRegExpsEqual: ZD,
          areSetsEqual: kD ? pD(VD, cD) : VD,
          areTypedArraysEqual: kD ? pD(bD, cD) : bD,
          areUrlsEqual: TD,
          unknownTagComparators: void 0
        };
        if (FD && (sD = Object.assign({}, sD, FD(sD))), JD) {
          const DD = zD(sD.areArraysEqual),
            JD = zD(sD.areMapsEqual),
            FD = zD(sD.areObjectsEqual),
            kD = zD(sD.areSetsEqual);
          sD = Object.assign({}, sD, {
            areArraysEqual: DD,
            areMapsEqual: JD,
            areObjectsEqual: FD,
            areSetsEqual: kD
          })
        }
        return sD
      }(DD), xD = ED(UD);
      var dD;
      return function(DD) {
        let {
          circular: JD,
          comparator: FD,
          createState: kD,
          equals: sD,
          strict: UD
        } = DD;
        if (kD) return function(DD, xD) {
          const {
            cache: dD = (JD ? new WeakMap : void 0),
            meta: uD
          } = kD();
          return FD(DD, xD, {
            cache: dD,
            equals: sD,
            meta: uD,
            strict: UD
          })
        };
        if (JD) return function(DD, JD) {
          return FD(DD, JD, {
            cache: new WeakMap,
            equals: sD,
            meta: void 0,
            strict: UD
          })
        };
        const xD = {
          cache: void 0,
          equals: sD,
          meta: void 0,
          strict: UD
        };
        return function(DD, JD) {
          return FD(DD, JD, xD)
        }
      }({
        circular: JD,
        comparator: xD,
        createState: kD,
        equals: FD ? FD(xD) : (dD = xD, function(DD, JD, FD, kD, sD, UD, xD) {
          return dD(DD, JD, xD)
        }),
        strict: sD
      })
    }

    function ND(DD) {
      var JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        FD = -1;
      requestAnimationFrame((function kD(sD) {
        FD < 0 && (FD = sD), sD - FD > JD ? (DD(sD), FD = -1) : function(DD) {
          "undefined" !== typeof requestAnimationFrame && requestAnimationFrame(DD)
        }(kD)
      }))
    }

    function aD(DD) {
      return aD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, aD(DD)
    }

    function RD(DD) {
      return function(DD) {
        if (Array.isArray(DD)) return DD
      }(DD) || function(DD) {
        if ("undefined" !== typeof Symbol && null != DD[Symbol.iterator] || null != DD["@@iterator"]) return Array.from(DD)
      }(DD) || function(DD, JD) {
        if (!DD) return;
        if ("string" === typeof DD) return HD(DD, JD);
        var FD = Object.prototype.toString.call(DD).slice(8, -1);
        "Object" === FD && DD.constructor && (FD = DD.constructor.name);
        if ("Map" === FD || "Set" === FD) return Array.from(DD);
        if ("Arguments" === FD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FD)) return HD(DD, JD)
      }(DD) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function HD(DD, JD) {
      (null == JD || JD > DD.length) && (JD = DD.length);
      for (var FD = 0, kD = new Array(JD); FD < JD; FD++) kD[FD] = DD[FD];
      return kD
    }

    function oD() {
      var DD = function() {
          return null
        },
        JD = !1,
        FD = function FD(kD) {
          if (!JD) {
            if (Array.isArray(kD)) {
              if (!kD.length) return;
              var sD = RD(kD),
                UD = sD[0],
                xD = sD.slice(1);
              return "number" === typeof UD ? void ND(FD.bind(null, xD), UD) : (FD(UD), void ND(FD.bind(null, xD)))
            }
            "object" === aD(kD) && DD(kD), "function" === typeof kD && kD()
          }
        };
      return {
        stop: function() {
          JD = !0
        },
        start: function(DD) {
          JD = !1, FD(DD)
        },
        subscribe: function(JD) {
          return DD = JD,
            function() {
              DD = function() {
                return null
              }
            }
        }
      }
    }

    function gD(DD) {
      return gD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, gD(DD)
    }

    function vD(DD, JD) {
      var FD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var kD = Object.getOwnPropertySymbols(DD);
        JD && (kD = kD.filter((function(JD) {
          return Object.getOwnPropertyDescriptor(DD, JD).enumerable
        }))), FD.push.apply(FD, kD)
      }
      return FD
    }

    function PD(DD) {
      for (var JD = 1; JD < arguments.length; JD++) {
        var FD = null != arguments[JD] ? arguments[JD] : {};
        JD % 2 ? vD(Object(FD), !0).forEach((function(JD) {
          lD(DD, JD, FD[JD])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(FD)) : vD(Object(FD)).forEach((function(JD) {
          Object.defineProperty(DD, JD, Object.getOwnPropertyDescriptor(FD, JD))
        }))
      }
      return DD
    }

    function lD(DD, JD, FD) {
      return (JD = function(DD) {
        var JD = function(DD, JD) {
          if ("object" !== gD(DD) || null === DD) return DD;
          var FD = DD[Symbol.toPrimitive];
          if (void 0 !== FD) {
            var kD = FD.call(DD, JD || "default");
            if ("object" !== gD(kD)) return kD;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === JD ? String : Number)(DD)
        }(DD, "string");
        return "symbol" === gD(JD) ? JD : String(JD)
      }(JD)) in DD ? Object.defineProperty(DD, JD, {
        value: FD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[JD] = FD, DD
    }
    var OD = function(DD) {
        return DD
      },
      QD = function(DD, JD) {
        return Object.keys(JD).reduce((function(FD, kD) {
          return PD(PD({}, FD), {}, lD({}, kD, DD(kD, JD[kD])))
        }), {})
      },
      XD = function(DD, JD, FD) {
        return DD.map((function(DD) {
          return "".concat((kD = DD, kD.replace(/([A-Z])/g, (function(DD) {
            return "-".concat(DD.toLowerCase())
          }))), " ").concat(JD, "ms ").concat(FD);
          var kD
        })).join(",")
      };

    function wD(DD, JD) {
      return function(DD) {
        if (Array.isArray(DD)) return DD
      }(DD) || function(DD, JD) {
        var FD = null == DD ? null : "undefined" != typeof Symbol && DD[Symbol.iterator] || DD["@@iterator"];
        if (null != FD) {
          var kD, sD, UD, xD, dD = [],
            uD = !0,
            pD = !1;
          try {
            if (UD = (FD = FD.call(DD)).next, 0 === JD) {
              if (Object(FD) !== FD) return;
              uD = !1
            } else
              for (; !(uD = (kD = UD.call(FD)).done) && (dD.push(kD.value), dD.length !== JD); uD = !0);
          } catch (DD) {
            pD = !0, sD = DD
          } finally {
            try {
              if (!uD && null != FD.return && (xD = FD.return(), Object(xD) !== xD)) return
            } finally {
              if (pD) throw sD
            }
          }
          return dD
        }
      }(DD, JD) || AD(DD, JD) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function WD(DD) {
      return function(DD) {
        if (Array.isArray(DD)) return DJ(DD)
      }(DD) || function(DD) {
        if ("undefined" !== typeof Symbol && null != DD[Symbol.iterator] || null != DD["@@iterator"]) return Array.from(DD)
      }(DD) || AD(DD) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function AD(DD, JD) {
      if (DD) {
        if ("string" === typeof DD) return DJ(DD, JD);
        var FD = Object.prototype.toString.call(DD).slice(8, -1);
        return "Object" === FD && DD.constructor && (FD = DD.constructor.name), "Map" === FD || "Set" === FD ? Array.from(DD) : "Arguments" === FD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FD) ? DJ(DD, JD) : void 0
      }
    }

    function DJ(DD, JD) {
      (null == JD || JD > DD.length) && (JD = DD.length);
      for (var FD = 0, kD = new Array(JD); FD < JD; FD++) kD[FD] = DD[FD];
      return kD
    }
    var JJ = 1e-4,
      FJ = function(DD, JD) {
        return [0, 3 * DD, 3 * JD - 6 * DD, 3 * DD - 3 * JD + 1]
      },
      kJ = function(DD, JD) {
        return DD.map((function(DD, FD) {
          return DD * Math.pow(JD, FD)
        })).reduce((function(DD, JD) {
          return DD + JD
        }))
      },
      sJ = function(DD, JD) {
        return function(FD) {
          var kD = FJ(DD, JD);
          return kJ(kD, FD)
        }
      },
      UJ = function() {
        for (var DD = arguments.length, JD = new Array(DD), FD = 0; FD < DD; FD++) JD[FD] = arguments[FD];
        var kD = JD[0],
          sD = JD[1],
          UD = JD[2],
          xD = JD[3];
        if (1 === JD.length) switch (JD[0]) {
          case "linear":
            kD = 0, sD = 0, UD = 1, xD = 1;
            break;
          case "ease":
            kD = .25, sD = .1, UD = .25, xD = 1;
            break;
          case "ease-in":
            kD = .42, sD = 0, UD = 1, xD = 1;
            break;
          case "ease-out":
            kD = .42, sD = 0, UD = .58, xD = 1;
            break;
          case "ease-in-out":
            kD = 0, sD = 0, UD = .58, xD = 1;
            break;
          default:
            var dD = JD[0].split("(");
            if ("cubic-bezier" === dD[0] && 4 === dD[1].split(")")[0].split(",").length) {
              var uD = wD(dD[1].split(")")[0].split(",").map((function(DD) {
                return parseFloat(DD)
              })), 4);
              kD = uD[0], sD = uD[1], UD = uD[2], xD = uD[3]
            }
        } [kD, UD, sD, xD].every((function(DD) {
          return "number" === typeof DD && DD >= 0 && DD <= 1
        }));
        var pD, zD, jD = sJ(kD, UD),
          tD = sJ(sD, xD),
          eD = (pD = kD, zD = UD, function(DD) {
            var JD = FJ(pD, zD),
              FD = [].concat(WD(JD.map((function(DD, JD) {
                return DD * JD
              })).slice(1)), [0]);
            return kJ(FD, DD)
          }),
          yD = function(DD) {
            for (var JD, FD = DD > 1 ? 1 : DD, kD = FD, sD = 0; sD < 8; ++sD) {
              var UD = jD(kD) - FD,
                xD = eD(kD);
              if (Math.abs(UD - FD) < JJ || xD < JJ) return tD(kD);
              kD = (JD = kD - UD / xD) > 1 ? 1 : JD < 0 ? 0 : JD
            }
            return tD(kD)
          };
        return yD.isStepper = !1, yD
      },
      xJ = function() {
        for (var DD = arguments.length, JD = new Array(DD), FD = 0; FD < DD; FD++) JD[FD] = arguments[FD];
        var kD = JD[0];
        if ("string" === typeof kD) switch (kD) {
          case "ease":
          case "ease-in-out":
          case "ease-out":
          case "ease-in":
          case "linear":
            return UJ(kD);
          case "spring":
            return function() {
              var DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                JD = DD.stiff,
                FD = void 0 === JD ? 100 : JD,
                kD = DD.damping,
                sD = void 0 === kD ? 8 : kD,
                UD = DD.dt,
                xD = void 0 === UD ? 17 : UD,
                dD = function(DD, JD, kD) {
                  var UD = kD + (-(DD - JD) * FD - kD * sD) * xD / 1e3,
                    dD = kD * xD / 1e3 + DD;
                  return Math.abs(dD - JD) < JJ && Math.abs(UD) < JJ ? [JD, 0] : [dD, UD]
                };
              return dD.isStepper = !0, dD.dt = xD, dD
            }();
          default:
            if ("cubic-bezier" === kD.split("(")[0]) return UJ(kD)
        }
        return "function" === typeof kD ? kD : null
      };

    function dJ(DD) {
      return dJ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, dJ(DD)
    }

    function uJ(DD) {
      return function(DD) {
        if (Array.isArray(DD)) return yJ(DD)
      }(DD) || function(DD) {
        if ("undefined" !== typeof Symbol && null != DD[Symbol.iterator] || null != DD["@@iterator"]) return Array.from(DD)
      }(DD) || eJ(DD) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function pJ(DD, JD) {
      var FD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var kD = Object.getOwnPropertySymbols(DD);
        JD && (kD = kD.filter((function(JD) {
          return Object.getOwnPropertyDescriptor(DD, JD).enumerable
        }))), FD.push.apply(FD, kD)
      }
      return FD
    }

    function zJ(DD) {
      for (var JD = 1; JD < arguments.length; JD++) {
        var FD = null != arguments[JD] ? arguments[JD] : {};
        JD % 2 ? pJ(Object(FD), !0).forEach((function(JD) {
          jJ(DD, JD, FD[JD])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(FD)) : pJ(Object(FD)).forEach((function(JD) {
          Object.defineProperty(DD, JD, Object.getOwnPropertyDescriptor(FD, JD))
        }))
      }
      return DD
    }

    function jJ(DD, JD, FD) {
      return (JD = function(DD) {
        var JD = function(DD, JD) {
          if ("object" !== dJ(DD) || null === DD) return DD;
          var FD = DD[Symbol.toPrimitive];
          if (void 0 !== FD) {
            var kD = FD.call(DD, JD || "default");
            if ("object" !== dJ(kD)) return kD;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === JD ? String : Number)(DD)
        }(DD, "string");
        return "symbol" === dJ(JD) ? JD : String(JD)
      }(JD)) in DD ? Object.defineProperty(DD, JD, {
        value: FD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[JD] = FD, DD
    }

    function tJ(DD, JD) {
      return function(DD) {
        if (Array.isArray(DD)) return DD
      }(DD) || function(DD, JD) {
        var FD = null == DD ? null : "undefined" != typeof Symbol && DD[Symbol.iterator] || DD["@@iterator"];
        if (null != FD) {
          var kD, sD, UD, xD, dD = [],
            uD = !0,
            pD = !1;
          try {
            if (UD = (FD = FD.call(DD)).next, 0 === JD) {
              if (Object(FD) !== FD) return;
              uD = !1
            } else
              for (; !(uD = (kD = UD.call(FD)).done) && (dD.push(kD.value), dD.length !== JD); uD = !0);
          } catch (DD) {
            pD = !0, sD = DD
          } finally {
            try {
              if (!uD && null != FD.return && (xD = FD.return(), Object(xD) !== xD)) return
            } finally {
              if (pD) throw sD
            }
          }
          return dD
        }
      }(DD, JD) || eJ(DD, JD) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function eJ(DD, JD) {
      if (DD) {
        if ("string" === typeof DD) return yJ(DD, JD);
        var FD = Object.prototype.toString.call(DD).slice(8, -1);
        return "Object" === FD && DD.constructor && (FD = DD.constructor.name), "Map" === FD || "Set" === FD ? Array.from(DD) : "Arguments" === FD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FD) ? yJ(DD, JD) : void 0
      }
    }

    function yJ(DD, JD) {
      (null == JD || JD > DD.length) && (JD = DD.length);
      for (var FD = 0, kD = new Array(JD); FD < JD; FD++) kD[FD] = DD[FD];
      return kD
    }
    var hJ = function(DD, JD, FD) {
        return DD + (JD - DD) * FD
      },
      rJ = function(DD) {
        return DD.from !== DD.to
      },
      GJ = function DD(JD, FD, kD) {
        var sD = QD((function(DD, FD) {
          if (rJ(FD)) {
            var kD = tJ(JD(FD.from, FD.to, FD.Tr), 2),
              sD = kD[0],
              UD = kD[1];
            return zJ(zJ({}, FD), {}, {
              from: sD,
              Tr: UD
            })
          }
          return FD
        }), FD);
        return kD < 1 ? QD((function(DD, JD) {
          return rJ(JD) ? zJ(zJ({}, JD), {}, {
            Tr: hJ(JD.Tr, sD[DD].Tr, kD),
            from: hJ(JD.from, sD[DD].from, kD)
          }) : JD
        }), FD) : DD(JD, sD, kD - 1)
      };
    const BJ = function(DD, JD, FD, kD, sD) {
      var UD, xD, dD, uD, pD = (UD = DD, xD = JD, [Object.keys(UD), Object.keys(xD)].reduce((function(DD, JD) {
          return DD.filter((function(DD) {
            return JD.includes(DD)
          }))
        }))),
        zD = pD.reduce((function(FD, kD) {
          return zJ(zJ({}, FD), {}, jJ({}, kD, [DD[kD], JD[kD]]))
        }), {}),
        jD = pD.reduce((function(FD, kD) {
          return zJ(zJ({}, FD), {}, jJ({}, kD, {
            from: DD[kD],
            Tr: 0,
            to: JD[kD]
          }))
        }), {}),
        tD = -1,
        eD = function() {
          return null
        };
      return eD = FD.isStepper ? function(kD) {
          dD || (dD = kD);
          var UD = (kD - dD) / FD.dt;
          jD = GJ(FD, jD, UD), sD(zJ(zJ(zJ({}, DD), JD), QD((function(DD, JD) {
            return JD.from
          }), jD))), dD = kD, Object.values(jD).filter(rJ).length && (tD = requestAnimationFrame(eD))
        } : function(UD) {
          uD || (uD = UD);
          var xD = (UD - uD) / kD,
            dD = QD((function(DD, JD) {
              return hJ.apply(void 0, uJ(JD).concat([FD(xD)]))
            }), zD);
          if (sD(zJ(zJ(zJ({}, DD), JD), dD)), xD < 1) tD = requestAnimationFrame(eD);
          else {
            var pD = QD((function(DD, JD) {
              return hJ.apply(void 0, uJ(JD).concat([FD(1)]))
            }), zD);
            sD(zJ(zJ(zJ({}, DD), JD), pD))
          }
        },
        function() {
          return requestAnimationFrame(eD),
            function() {
              cancelAnimationFrame(tD)
            }
        }
    };

    function LJ(DD) {
      return LJ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, LJ(DD)
    }
    var SJ = ["children", "Zj", "duration", "attributeName", "easing", "isActive", "steps", "from", "to", "canBegin", "onAnimationEnd", "shouldReAnimate", "onAnimationReStart"];

    function fJ(DD, JD) {
      if (null == DD) return {};
      var FD, kD, sD = function(DD, JD) {
        if (null == DD) return {};
        var FD, kD, sD = {},
          UD = Object.keys(DD);
        for (kD = 0; kD < UD.length; kD++) FD = UD[kD], JD.indexOf(FD) >= 0 || (sD[FD] = DD[FD]);
        return sD
      }(DD, JD);
      if (Object.getOwnPropertySymbols) {
        var UD = Object.getOwnPropertySymbols(DD);
        for (kD = 0; kD < UD.length; kD++) FD = UD[kD], JD.indexOf(FD) >= 0 || Object.prototype.propertyIsEnumerable.call(DD, FD) && (sD[FD] = DD[FD])
      }
      return sD
    }

    function nJ(DD) {
      return function(DD) {
        if (Array.isArray(DD)) return qJ(DD)
      }(DD) || function(DD) {
        if ("undefined" !== typeof Symbol && null != DD[Symbol.iterator] || null != DD["@@iterator"]) return Array.from(DD)
      }(DD) || function(DD, JD) {
        if (!DD) return;
        if ("string" === typeof DD) return qJ(DD, JD);
        var FD = Object.prototype.toString.call(DD).slice(8, -1);
        "Object" === FD && DD.constructor && (FD = DD.constructor.name);
        if ("Map" === FD || "Set" === FD) return Array.from(DD);
        if ("Arguments" === FD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FD)) return qJ(DD, JD)
      }(DD) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function qJ(DD, JD) {
      (null == JD || JD > DD.length) && (JD = DD.length);
      for (var FD = 0, kD = new Array(JD); FD < JD; FD++) kD[FD] = DD[FD];
      return kD
    }

    function IJ(DD, JD) {
      var FD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var kD = Object.getOwnPropertySymbols(DD);
        JD && (kD = kD.filter((function(JD) {
          return Object.getOwnPropertyDescriptor(DD, JD).enumerable
        }))), FD.push.apply(FD, kD)
      }
      return FD
    }

    function cJ(DD) {
      for (var JD = 1; JD < arguments.length; JD++) {
        var FD = null != arguments[JD] ? arguments[JD] : {};
        JD % 2 ? IJ(Object(FD), !0).forEach((function(JD) {
          CJ(DD, JD, FD[JD])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(FD)) : IJ(Object(FD)).forEach((function(JD) {
          Object.defineProperty(DD, JD, Object.getOwnPropertyDescriptor(FD, JD))
        }))
      }
      return DD
    }

    function CJ(DD, JD, FD) {
      return (JD = VJ(JD)) in DD ? Object.defineProperty(DD, JD, {
        value: FD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[JD] = FD, DD
    }

    function ZJ(DD, JD) {
      for (var FD = 0; FD < JD.length; FD++) {
        var kD = JD[FD];
        kD.enumerable = kD.enumerable || !1, kD.configurable = !0, "value" in kD && (kD.writable = !0), Object.defineProperty(DD, VJ(kD.key), kD)
      }
    }

    function VJ(DD) {
      var JD = function(DD, JD) {
        if ("object" !== LJ(DD) || null === DD) return DD;
        var FD = DD[Symbol.toPrimitive];
        if (void 0 !== FD) {
          var kD = FD.call(DD, JD || "default");
          if ("object" !== LJ(kD)) return kD;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === JD ? String : Number)(DD)
      }(DD, "string");
      return "symbol" === LJ(JD) ? JD : String(JD)
    }

    function bJ(DD, JD) {
      return bJ = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(DD, JD) {
        return DD.__proto__ = JD, DD
      }, bJ(DD, JD)
    }

    function TJ(DD) {
      var JD = function() {
        if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" === typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
        } catch (DD) {
          return !1
        }
      }();
      return function() {
        var FD, kD = KJ(DD);
        if (JD) {
          var sD = KJ(this).constructor;
          FD = Reflect.construct(kD, arguments, sD)
        } else FD = kD.apply(this, arguments);
        return iJ(this, FD)
      }
    }

    function iJ(DD, JD) {
      if (JD && ("object" === LJ(JD) || "function" === typeof JD)) return JD;
      if (void 0 !== JD) throw new TypeError("Derived constructors may only return object or undefined");
      return mJ(DD)
    }

    function mJ(DD) {
      if (void 0 === DD) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return DD
    }

    function KJ(DD) {
      return KJ = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(DD) {
        return DD.__proto__ || Object.getPrototypeOf(DD)
      }, KJ(DD)
    }
    var EJ = function(DD) {
      ! function(DD, JD) {
        if ("function" !== typeof JD && null !== JD) throw new TypeError("Super expression must either be null or a function");
        DD.prototype = Object.create(JD && JD.prototype, {
          constructor: {
            value: DD,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(DD, "prototype", {
          writable: !1
        }), JD && bJ(DD, JD)
      }(xD, DD);
      var JD, FD, sD, UD = TJ(xD);

      function xD(DD, JD) {
        var FD;
        ! function(DD, JD) {
          if (!(DD instanceof JD)) throw new TypeError("Cannot call a class as a function")
        }(this, xD);
        var kD = (FD = UD.call(this, DD, JD)).props,
          sD = kD.isActive,
          dD = kD.attributeName,
          uD = kD.from,
          pD = kD.to,
          zD = kD.steps,
          jD = kD.children,
          tD = kD.duration;
        if (FD.handleStyleChange = FD.handleStyleChange.bind(mJ(FD)), FD.changeStyle = FD.changeStyle.bind(mJ(FD)), !sD || tD <= 0) return FD.state = {
          style: {}
        }, "function" === typeof jD && (FD.state = {
          style: pD
        }), iJ(FD);
        if (zD && zD.length) FD.state = {
          style: zD[0].style
        };
        else if (uD) {
          if ("function" === typeof jD) return FD.state = {
            style: uD
          }, iJ(FD);
          FD.state = {
            style: dD ? CJ({}, dD, uD) : uD
          }
        } else FD.state = {
          style: {}
        };
        return FD
      }
      return JD = xD, (FD = [{
        key: "componentDidMount",
        value: function() {
          var DD = this.props,
            JD = DD.isActive,
            FD = DD.canBegin;
          this.mounted = !0, JD && FD && this.runAnimation(this.props)
        }
      }, {
        key: "componentDidUpdate",
        value: function(DD) {
          var JD = this.props,
            FD = JD.isActive,
            kD = JD.canBegin,
            sD = JD.attributeName,
            UD = JD.shouldReAnimate,
            xD = JD.to,
            dD = JD.from,
            uD = this.state.style;
          if (kD)
            if (FD) {
              if (!(YD(DD.to, xD) && DD.canBegin && DD.isActive)) {
                var pD = !DD.canBegin || !DD.isActive;
                this.manager && this.manager.stop(), this.stopJSAnimation && this.stopJSAnimation();
                var zD = pD || UD ? dD : DD.to;
                if (this.state && uD) {
                  var jD = {
                    style: sD ? CJ({}, sD, zD) : zD
                  };
                  (sD && uD[sD] !== zD || !sD && uD !== zD) && this.setState(jD)
                }
                this.runAnimation(cJ(cJ({}, this.props), {}, {
                  from: zD,
                  Zj: 0
                }))
              }
            } else {
              var tD = {
                style: sD ? CJ({}, sD, xD) : xD
              };
              this.state && uD && (sD && uD[sD] !== xD || !sD && uD !== xD) && this.setState(tD)
            }
        }
      }, {
        key: "componentWillUnmount",
        value: function() {
          this.mounted = !1;
          var DD = this.props.onAnimationEnd;
          this.unSubscribe && this.unSubscribe(), this.manager && (this.manager.stop(), this.manager = null), this.stopJSAnimation && this.stopJSAnimation(), DD && DD()
        }
      }, {
        key: "handleStyleChange",
        value: function(DD) {
          this.changeStyle(DD)
        }
      }, {
        key: "changeStyle",
        value: function(DD) {
          this.mounted && this.setState({
            style: DD
          })
        }
      }, {
        key: "runJSAnimation",
        value: function(DD) {
          var JD = this,
            FD = DD.from,
            kD = DD.to,
            sD = DD.duration,
            UD = DD.easing,
            xD = DD.Zj,
            dD = DD.onAnimationEnd,
            uD = DD.onAnimationStart,
            pD = BJ(FD, kD, xJ(UD), sD, this.changeStyle);
          this.manager.start([uD, xD, function() {
            JD.stopJSAnimation = pD()
          }, sD, dD])
        }
      }, {
        key: "runStepAnimation",
        value: function(DD) {
          var JD = this,
            FD = DD.steps,
            kD = DD.Zj,
            sD = DD.onAnimationStart,
            UD = FD[0],
            xD = UD.style,
            dD = UD.duration,
            uD = void 0 === dD ? 0 : dD;
          return this.manager.start([sD].concat(nJ(FD.reduce((function(DD, kD, sD) {
            if (0 === sD) return DD;
            var UD = kD.duration,
              xD = kD.easing,
              dD = void 0 === xD ? "ease" : xD,
              uD = kD.style,
              pD = kD.properties,
              zD = kD.onAnimationEnd,
              jD = sD > 0 ? FD[sD - 1] : kD,
              tD = pD || Object.keys(uD);
            if ("function" === typeof dD || "spring" === dD) return [].concat(nJ(DD), [JD.runJSAnimation.bind(JD, {
              from: jD.style,
              to: uD,
              duration: UD,
              easing: dD
            }), UD]);
            var eD = XD(tD, UD, dD),
              yD = cJ(cJ(cJ({}, jD.style), uD), {}, {
                transition: eD
              });
            return [].concat(nJ(DD), [yD, UD, zD]).filter(OD)
          }), [xD, Math.max(uD, kD)])), [DD.onAnimationEnd]))
        }
      }, {
        key: "runAnimation",
        value: function(DD) {
          this.manager || (this.manager = oD());
          var JD = DD.Zj,
            FD = DD.duration,
            kD = DD.attributeName,
            sD = DD.to,
            UD = DD.easing,
            xD = DD.onAnimationStart,
            dD = DD.onAnimationEnd,
            uD = DD.steps,
            pD = DD.children,
            zD = this.manager;
          if (this.unSubscribe = zD.subscribe(this.handleStyleChange), "function" !== typeof UD && "function" !== typeof pD && "spring" !== UD)
            if (uD.length > 1) this.runStepAnimation(DD);
            else {
              var jD = kD ? CJ({}, kD, sD) : sD,
                tD = XD(Object.keys(jD), FD, UD);
              zD.start([xD, JD, cJ(cJ({}, jD), {}, {
                transition: tD
              }), FD, dD])
            }
          else this.runJSAnimation(DD)
        }
      }, {
        key: "render",
        value: function() {
          var DD = this.props,
            JD = DD.children,
            FD = (DD.Zj, DD.duration),
            sD = (DD.attributeName, DD.easing, DD.isActive),
            UD = (DD.steps, DD.from, DD.to, DD.canBegin, DD.onAnimationEnd, DD.shouldReAnimate, DD.onAnimationReStart, fJ(DD, SJ)),
            xD = kD.Children.count(JD),
            dD = this.state.style;
          if ("function" === typeof JD) return JD(dD);
          if (!sD || 0 === xD || FD <= 0) return JD;
          var uD = function(DD) {
            var JD = DD.props,
              FD = JD.style,
              sD = void 0 === FD ? {} : FD,
              xD = JD.className;
            return (0, kD.cloneElement)(DD, cJ(cJ({}, UD), {}, {
              style: cJ(cJ({}, sD), dD),
              className: xD
            }))
          };
          return 1 === xD ? uD(kD.Children.only(JD)) : kD.createElement("div", null, kD.Children.map(JD, (function(DD) {
            return uD(DD)
          })))
        }
      }]) && ZJ(JD.prototype, FD), sD && ZJ(JD, sD), Object.defineProperty(JD, "prototype", {
        writable: !1
      }), xD
    }(kD.PureComponent);
    EJ.displayName = "Animate", EJ.defaultProps = {
      Zj: 0,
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
    }, EJ.propTypes = {
      from: UD().oneOfType([UD().object, UD().string]),
      to: UD().oneOfType([UD().object, UD().string]),
      attributeName: UD().string,
      duration: UD().number,
      Zj: UD().number,
      easing: UD().oneOfType([UD().string, UD().func]),
      steps: UD().arrayOf(UD().shape({
        duration: UD().number.isRequired,
        style: UD().object.isRequired,
        easing: UD().oneOfType([UD().oneOf(["ease", "ease-in", "ease-out", "ease-in-out", "linear"]), UD().func]),
        properties: UD().arrayOf("string"),
        onAnimationEnd: UD().func
      })),
      children: UD().oneOfType([UD().node, UD().func]),
      isActive: UD().bool,
      canBegin: UD().bool,
      onAnimationEnd: UD().func,
      shouldReAnimate: UD().bool,
      onAnimationStart: UD().func,
      onAnimationReStart: UD().func
    };
    const YJ = EJ
  },
  9127: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => RD
    });
    var kD, sD = FD(66),
      UD = FD(7824),
      xD = FD(8840),
      dD = FD(8038),
      uD = FD.n(dD),
      pD = FD(8891),
      zD = FD.n(pD),
      jD = FD(8183),
      tD = FD.n(jD),
      eD = FD(7946),
      yD = FD.n(eD),
      hD = FD(8937),
      rD = FD.n(hD),
      GD = FD(9119),
      BD = FD(8833),
      LD = FD(8700),
      SD = FD(9032),
      fD = FD(8711),
      nD = FD(7928),
      qD = FD(8861),
      ID = FD(8195),
      cD = ["layout", "type", "stroke", "connectNulls", "isRange", "ref"],
      CD = ["key"];

    function ZD(DD) {
      return ZD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, ZD(DD)
    }

    function VD(DD, JD) {
      if (null == DD) return {};
      var FD, kD, sD = function(DD, JD) {
        if (null == DD) return {};
        var FD = {};
        for (var kD in DD)
          if (Object.prototype.hasOwnProperty.call(DD, kD)) {
            if (JD.indexOf(kD) >= 0) continue;
            FD[kD] = DD[kD]
          } return FD
      }(DD, JD);
      if (Object.getOwnPropertySymbols) {
        var UD = Object.getOwnPropertySymbols(DD);
        for (kD = 0; kD < UD.length; kD++) FD = UD[kD], JD.indexOf(FD) >= 0 || Object.prototype.propertyIsEnumerable.call(DD, FD) && (sD[FD] = DD[FD])
      }
      return sD
    }

    function bD() {
      return bD = Object.assign ? Object.assign.bind() : function(DD) {
        for (var JD = 1; JD < arguments.length; JD++) {
          var FD = arguments[JD];
          for (var kD in FD) Object.prototype.hasOwnProperty.call(FD, kD) && (DD[kD] = FD[kD])
        }
        return DD
      }, bD.apply(this, arguments)
    }

    function TD(DD, JD) {
      var FD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var kD = Object.getOwnPropertySymbols(DD);
        JD && (kD = kD.filter((function(JD) {
          return Object.getOwnPropertyDescriptor(DD, JD).enumerable
        }))), FD.push.apply(FD, kD)
      }
      return FD
    }

    function iD(DD) {
      for (var JD = 1; JD < arguments.length; JD++) {
        var FD = null != arguments[JD] ? arguments[JD] : {};
        JD % 2 ? TD(Object(FD), !0).forEach((function(JD) {
          ND(DD, JD, FD[JD])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(FD)) : TD(Object(FD)).forEach((function(JD) {
          Object.defineProperty(DD, JD, Object.getOwnPropertyDescriptor(FD, JD))
        }))
      }
      return DD
    }

    function mD(DD, JD) {
      for (var FD = 0; FD < JD.length; FD++) {
        var kD = JD[FD];
        kD.enumerable = kD.enumerable || !1, kD.configurable = !0, "value" in kD && (kD.writable = !0), Object.defineProperty(DD, aD(kD.key), kD)
      }
    }

    function KD(DD, JD, FD) {
      return JD = YD(JD),
        function(DD, JD) {
          if (JD && ("object" === ZD(JD) || "function" === typeof JD)) return JD;
          if (void 0 !== JD) throw new TypeError("Derived constructors may only return object or undefined");
          return function(DD) {
            if (void 0 === DD) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return DD
          }(DD)
        }(DD, ED() ? Reflect.construct(JD, FD || [], YD(DD).constructor) : JD.apply(DD, FD))
    }

    function ED() {
      try {
        var DD = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (DD) {}
      return (ED = function() {
        return !!DD
      })()
    }

    function YD(DD) {
      return YD = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(DD) {
        return DD.__proto__ || Object.getPrototypeOf(DD)
      }, YD(DD)
    }

    function MD(DD, JD) {
      return MD = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(DD, JD) {
        return DD.__proto__ = JD, DD
      }, MD(DD, JD)
    }

    function ND(DD, JD, FD) {
      return (JD = aD(JD)) in DD ? Object.defineProperty(DD, JD, {
        value: FD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[JD] = FD, DD
    }

    function aD(DD) {
      var JD = function(DD, JD) {
        if ("object" != ZD(DD) || !DD) return DD;
        var FD = DD[Symbol.toPrimitive];
        if (void 0 !== FD) {
          var kD = FD.call(DD, JD || "default");
          if ("object" != ZD(kD)) return kD;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === JD ? String : Number)(DD)
      }(DD, "string");
      return "symbol" == ZD(JD) ? JD : JD + ""
    }
    var RD = function(DD) {
      function JD() {
        var DD;
        ! function(DD, JD) {
          if (!(DD instanceof JD)) throw new TypeError("Cannot call a class as a function")
        }(this, JD);
        for (var FD = arguments.length, kD = new Array(FD), sD = 0; sD < FD; sD++) kD[sD] = arguments[sD];
        return ND(DD = KD(this, JD, [].concat(kD)), "state", {
          isAnimationFinished: !0
        }), ND(DD, "id", (0, nD.J)("recharts-area-")), ND(DD, "handleAnimationEnd", (function() {
          var JD = DD.props.onAnimationEnd;
          DD.setState({
            isAnimationFinished: !0
          }), uD()(JD) && JD()
        })), ND(DD, "handleAnimationStart", (function() {
          var JD = DD.props.onAnimationStart;
          DD.setState({
            isAnimationFinished: !1
          }), uD()(JD) && JD()
        })), DD
      }
      return function(DD, JD) {
        if ("function" !== typeof JD && null !== JD) throw new TypeError("Super expression must either be null or a function");
        DD.prototype = Object.create(JD && JD.prototype, {
          constructor: {
            value: DD,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(DD, "prototype", {
          writable: !1
        }), JD && MD(DD, JD)
      }(JD, DD), FD = JD, kD = [{
        key: "renderDots",
        value: function(DD, FD, kD) {
          var UD = this.props.isAnimationActive,
            xD = this.state.isAnimationFinished;
          if (UD && !xD) return null;
          var dD = this.props,
            uD = dD.dot,
            pD = dD.points,
            zD = dD.dataKey,
            jD = (0, ID.e)(this.props, !1),
            tD = (0, ID.e)(uD, !0),
            eD = pD.map((function(DD, FD) {
              var kD = iD(iD(iD({
                key: "dot-".concat(FD),
                r: 3
              }, jD), tD), {}, {
                index: FD,
                cx: DD.x,
                cy: DD.y,
                dataKey: zD,
                value: DD.value,
                payload: DD.payload,
                points: pD
              });
              return JD.renderDotItem(uD, kD)
            })),
            yD = {
              clipPath: DD ? "url(#clipPath-".concat(FD ? "" : "dots-").concat(kD, ")") : null
            };
          return sD.createElement(LD.e, bD({
            className: "recharts-area-dots"
          }, yD), eD)
        }
      }, {
        key: "renderHorizontalRect",
        value: function(DD) {
          var JD = this.props,
            FD = JD.baseLine,
            kD = JD.points,
            UD = JD.strokeWidth,
            xD = kD[0].x,
            dD = kD[kD.length - 1].x,
            uD = DD * Math.abs(xD - dD),
            pD = zD()(kD.map((function(DD) {
              return DD.y || 0
            })));
          return (0, nD.A)(FD) && "number" === typeof FD ? pD = Math.max(FD, pD) : FD && Array.isArray(FD) && FD.length && (pD = Math.max(zD()(FD.map((function(DD) {
            return DD.y || 0
          }))), pD)), (0, nD.A)(pD) ? sD.createElement("rect", {
            x: xD < dD ? xD : xD - uD,
            y: 0,
            width: uD,
            height: Math.floor(pD + (UD ? parseInt("".concat(UD), 10) : 1))
          }) : null
        }
      }, {
        key: "renderVerticalRect",
        value: function(DD) {
          var JD = this.props,
            FD = JD.baseLine,
            kD = JD.points,
            UD = JD.strokeWidth,
            xD = kD[0].y,
            dD = kD[kD.length - 1].y,
            uD = DD * Math.abs(xD - dD),
            pD = zD()(kD.map((function(DD) {
              return DD.x || 0
            })));
          return (0, nD.A)(FD) && "number" === typeof FD ? pD = Math.max(FD, pD) : FD && Array.isArray(FD) && FD.length && (pD = Math.max(zD()(FD.map((function(DD) {
            return DD.x || 0
          }))), pD)), (0, nD.A)(pD) ? sD.createElement("rect", {
            x: 0,
            y: xD < dD ? xD : xD - uD,
            width: pD + (UD ? parseInt("".concat(UD), 10) : 1),
            height: Math.floor(uD)
          }) : null
        }
      }, {
        key: "renderClipRect",
        value: function(DD) {
          return "vertical" === this.props.layout ? this.renderVerticalRect(DD) : this.renderHorizontalRect(DD)
        }
      }, {
        key: "renderAreaStatically",
        value: function(DD, JD, FD, kD) {
          var UD = this.props,
            xD = UD.layout,
            dD = UD.type,
            uD = UD.stroke,
            pD = UD.connectNulls,
            zD = UD.isRange,
            jD = (UD.ref, VD(UD, cD));
          return sD.createElement(LD.e, {
            clipPath: FD ? "url(#clipPath-".concat(kD, ")") : null
          }, sD.createElement(GD.b, bD({}, (0, ID.e)(jD, !0), {
            points: DD,
            connectNulls: pD,
            type: dD,
            baseLine: JD,
            layout: xD,
            stroke: "none",
            className: "recharts-area-area"
          })), "none" !== uD && sD.createElement(GD.b, bD({}, (0, ID.e)(this.props, !1), {
            className: "recharts-area-curve",
            layout: xD,
            type: dD,
            connectNulls: pD,
            fill: "none",
            points: DD
          })), "none" !== uD && zD && sD.createElement(GD.b, bD({}, (0, ID.e)(this.props, !1), {
            className: "recharts-area-curve",
            layout: xD,
            type: dD,
            connectNulls: pD,
            fill: "none",
            points: JD
          })))
        }
      }, {
        key: "renderAreaWithAnimation",
        value: function(DD, JD) {
          var FD = this,
            kD = this.props,
            UD = kD.points,
            dD = kD.baseLine,
            uD = kD.isAnimationActive,
            pD = kD.animationBegin,
            zD = kD.animationDuration,
            jD = kD.animationEasing,
            eD = kD.animationId,
            hD = this.state,
            rD = hD.prevPoints,
            GD = hD.prevBaseLine;
          return sD.createElement(xD.d, {
            Zj: pD,
            duration: zD,
            isActive: uD,
            easing: jD,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "area-".concat(eD),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(kD) {
            var xD = kD.t;
            if (rD) {
              var uD, pD = rD.length / UD.length,
                zD = UD.map((function(DD, JD) {
                  var FD = Math.floor(JD * pD);
                  if (rD[FD]) {
                    var kD = rD[FD],
                      sD = (0, nD.s)(kD.x, DD.x),
                      UD = (0, nD.s)(kD.y, DD.y);
                    return iD(iD({}, DD), {}, {
                      x: sD(xD),
                      y: UD(xD)
                    })
                  }
                  return DD
                }));
              return uD = (0, nD.A)(dD) && "number" === typeof dD ? (0, nD.s)(GD, dD)(xD) : tD()(dD) || yD()(dD) ? (0, nD.s)(GD, 0)(xD) : dD.map((function(DD, JD) {
                var FD = Math.floor(JD * pD);
                if (GD[FD]) {
                  var kD = GD[FD],
                    sD = (0, nD.s)(kD.x, DD.x),
                    UD = (0, nD.s)(kD.y, DD.y);
                  return iD(iD({}, DD), {}, {
                    x: sD(xD),
                    y: UD(xD)
                  })
                }
                return DD
              })), FD.renderAreaStatically(zD, uD, DD, JD)
            }
            return sD.createElement(LD.e, null, sD.createElement("defs", null, sD.createElement("clipPath", {
              id: "animationClipPath-".concat(JD)
            }, FD.renderClipRect(xD))), sD.createElement(LD.e, {
              clipPath: "url(#animationClipPath-".concat(JD, ")")
            }, FD.renderAreaStatically(UD, dD, DD, JD)))
          }))
        }
      }, {
        key: "renderArea",
        value: function(DD, JD) {
          var FD = this.props,
            kD = FD.points,
            sD = FD.baseLine,
            UD = FD.isAnimationActive,
            xD = this.state,
            dD = xD.prevPoints,
            uD = xD.prevBaseLine,
            pD = xD.totalLength;
          return UD && kD && kD.length && (!dD && pD > 0 || !rD()(dD, kD) || !rD()(uD, sD)) ? this.renderAreaWithAnimation(DD, JD) : this.renderAreaStatically(kD, sD, DD, JD)
        }
      }, {
        key: "render",
        value: function() {
          var DD, JD = this.props,
            FD = JD.hide,
            kD = JD.dot,
            xD = JD.points,
            dD = JD.className,
            uD = JD.top,
            pD = JD.left,
            zD = JD.xAxis,
            jD = JD.yAxis,
            eD = JD.width,
            yD = JD.height,
            hD = JD.isAnimationActive,
            rD = JD.id;
          if (FD || !xD || !xD.length) return null;
          var GD = this.state.isAnimationFinished,
            BD = 1 === xD.length,
            fD = (0, UD.b)("recharts-area", dD),
            nD = zD && zD.allowDataOverflow,
            qD = jD && jD.allowDataOverflow,
            cD = nD || qD,
            CD = tD()(rD) ? this.id : rD,
            ZD = null !== (DD = (0, ID.e)(kD, !1)) && void 0 !== DD ? DD : {
              r: 3,
              strokeWidth: 2
            },
            VD = ZD.r,
            bD = void 0 === VD ? 3 : VD,
            TD = ZD.strokeWidth,
            iD = void 0 === TD ? 2 : TD,
            mD = ((0, ID.r)(kD) ? kD : {}).clipDot,
            KD = void 0 === mD || mD,
            ED = 2 * bD + iD;
          return sD.createElement(LD.e, {
            className: fD
          }, nD || qD ? sD.createElement("defs", null, sD.createElement("clipPath", {
            id: "clipPath-".concat(CD)
          }, sD.createElement("rect", {
            x: nD ? pD : pD - eD / 2,
            y: qD ? uD : uD - yD / 2,
            width: nD ? eD : 2 * eD,
            height: qD ? yD : 2 * yD
          })), !KD && sD.createElement("clipPath", {
            id: "clipPath-dots-".concat(CD)
          }, sD.createElement("rect", {
            x: pD - ED / 2,
            y: uD - ED / 2,
            width: eD + ED,
            height: yD + ED
          }))) : null, BD ? null : this.renderArea(cD, CD), (kD || BD) && this.renderDots(cD, KD, CD), (!hD || GD) && SD.c.renderCallByParent(this.props, xD))
        }
      }], dD = [{
        key: "getDerivedStateFromProps",
        value: function(DD, JD) {
          return DD.animationId !== JD.prevAnimationId ? {
            prevAnimationId: DD.animationId,
            curPoints: DD.points,
            curBaseLine: DD.baseLine,
            prevPoints: JD.curPoints,
            prevBaseLine: JD.curBaseLine
          } : DD.points !== JD.curPoints || DD.baseLine !== JD.curBaseLine ? {
            curPoints: DD.points,
            curBaseLine: DD.baseLine
          } : null
        }
      }], kD && mD(FD.prototype, kD), dD && mD(FD, dD), Object.defineProperty(FD, "prototype", {
        writable: !1
      }), FD;
      var FD, kD, dD
    }(sD.PureComponent);
    kD = RD, ND(RD, "displayName", "Area"), ND(RD, "defaultProps", {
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
      isAnimationActive: !fD.c.isSsr,
      animationBegin: 0,
      animationDuration: 1500,
      animationEasing: "ease"
    }), ND(RD, "getBaseValue", (function(DD, JD, FD, kD) {
      var sD = DD.layout,
        UD = DD.baseValue,
        xD = JD.props.baseValue,
        dD = null !== xD && void 0 !== xD ? xD : UD;
      if ((0, nD.A)(dD) && "number" === typeof dD) return dD;
      var uD = "horizontal" === sD ? kD : FD,
        pD = uD.scale.domain();
      if ("number" === uD.type) {
        var zD = Math.max(pD[0], pD[1]),
          jD = Math.min(pD[0], pD[1]);
        return "dataMin" === dD ? jD : "dataMax" === dD || zD < 0 ? zD : Math.max(Math.min(pD[0], pD[1]), 0)
      }
      return "dataMin" === dD ? pD[0] : "dataMax" === dD ? pD[1] : pD[0]
    })), ND(RD, "getComposedData", (function(DD) {
      var JD, FD = DD.props,
        sD = DD.item,
        UD = DD.xAxis,
        xD = DD.yAxis,
        dD = DD.xAxisTicks,
        uD = DD.yAxisTicks,
        pD = DD.bandSize,
        zD = DD.dataKey,
        jD = DD.stackedData,
        tD = DD.dataStartIndex,
        eD = DD.displayedData,
        yD = DD.offset,
        hD = FD.layout,
        rD = jD && jD.length,
        GD = kD.getBaseValue(FD, sD, UD, xD),
        BD = "horizontal" === hD,
        LD = !1,
        SD = eD.map((function(DD, JD) {
          var FD;
          rD ? FD = jD[tD + JD] : (FD = (0, qD.fb)(DD, zD), Array.isArray(FD) ? LD = !0 : FD = [GD, FD]);
          var kD = null == FD[1] || rD && null == (0, qD.fb)(DD, zD);
          return BD ? {
            x: (0, qD.F)({
              axis: UD,
              ticks: dD,
              bandSize: pD,
              entry: DD,
              index: JD
            }),
            y: kD ? null : xD.scale(FD[1]),
            value: FD,
            payload: DD
          } : {
            x: kD ? null : UD.scale(FD[1]),
            y: (0, qD.F)({
              axis: xD,
              ticks: uD,
              bandSize: pD,
              entry: DD,
              index: JD
            }),
            value: FD,
            payload: DD
          }
        }));
      return JD = rD || LD ? SD.map((function(DD) {
        var JD = Array.isArray(DD.value) ? DD.value[0] : null;
        return BD ? {
          x: DD.x,
          y: null != JD && null != DD.y ? xD.scale(JD) : null
        } : {
          x: null != JD ? UD.scale(JD) : null,
          y: DD.y
        }
      })) : BD ? xD.scale(GD) : UD.scale(GD), iD({
        points: SD,
        baseLine: JD,
        layout: hD,
        isRange: LD
      }, yD)
    })), ND(RD, "renderDotItem", (function(DD, JD) {
      var FD;
      if (sD.isValidElement(DD)) FD = sD.cloneElement(DD, JD);
      else if (uD()(DD)) FD = DD(JD);
      else {
        var kD = (0, UD.b)("recharts-area-dot", "boolean" !== typeof DD ? DD.className : ""),
          xD = JD.key,
          dD = VD(JD, CD);
        FD = sD.createElement(BD.e, bD({}, dD, {
          key: xD,
          className: kD
        }))
      }
      return FD
    }))
  },
  9024: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => PD
    });
    var kD = FD(66),
      sD = FD(7824),
      UD = FD(8840),
      xD = FD(8937),
      dD = FD.n(xD),
      uD = FD(8183),
      pD = FD.n(uD),
      zD = FD(8700),
      jD = FD(8947),
      tD = FD(9030),
      eD = FD(9032),
      yD = FD(7928),
      hD = FD(8195),
      rD = FD(8711),
      GD = FD(8861),
      BD = FD(8214),
      LD = FD(8685),
      SD = FD(9048),
      fD = ["x", "y"];

    function nD(DD) {
      return nD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, nD(DD)
    }

    function qD() {
      return qD = Object.assign ? Object.assign.bind() : function(DD) {
        for (var JD = 1; JD < arguments.length; JD++) {
          var FD = arguments[JD];
          for (var kD in FD) Object.prototype.hasOwnProperty.call(FD, kD) && (DD[kD] = FD[kD])
        }
        return DD
      }, qD.apply(this, arguments)
    }

    function ID(DD, JD) {
      var FD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var kD = Object.getOwnPropertySymbols(DD);
        JD && (kD = kD.filter((function(JD) {
          return Object.getOwnPropertyDescriptor(DD, JD).enumerable
        }))), FD.push.apply(FD, kD)
      }
      return FD
    }

    function cD(DD) {
      for (var JD = 1; JD < arguments.length; JD++) {
        var FD = null != arguments[JD] ? arguments[JD] : {};
        JD % 2 ? ID(Object(FD), !0).forEach((function(JD) {
          CD(DD, JD, FD[JD])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(FD)) : ID(Object(FD)).forEach((function(JD) {
          Object.defineProperty(DD, JD, Object.getOwnPropertyDescriptor(FD, JD))
        }))
      }
      return DD
    }

    function CD(DD, JD, FD) {
      return (JD = function(DD) {
        var JD = function(DD, JD) {
          if ("object" != nD(DD) || !DD) return DD;
          var FD = DD[Symbol.toPrimitive];
          if (void 0 !== FD) {
            var kD = FD.call(DD, JD || "default");
            if ("object" != nD(kD)) return kD;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === JD ? String : Number)(DD)
        }(DD, "string");
        return "symbol" == nD(JD) ? JD : JD + ""
      }(JD)) in DD ? Object.defineProperty(DD, JD, {
        value: FD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[JD] = FD, DD
    }

    function ZD(DD, JD) {
      if (null == DD) return {};
      var FD, kD, sD = function(DD, JD) {
        if (null == DD) return {};
        var FD = {};
        for (var kD in DD)
          if (Object.prototype.hasOwnProperty.call(DD, kD)) {
            if (JD.indexOf(kD) >= 0) continue;
            FD[kD] = DD[kD]
          } return FD
      }(DD, JD);
      if (Object.getOwnPropertySymbols) {
        var UD = Object.getOwnPropertySymbols(DD);
        for (kD = 0; kD < UD.length; kD++) FD = UD[kD], JD.indexOf(FD) >= 0 || Object.prototype.propertyIsEnumerable.call(DD, FD) && (sD[FD] = DD[FD])
      }
      return sD
    }

    function VD(DD, JD) {
      var FD = DD.x,
        kD = DD.y,
        sD = ZD(DD, fD),
        UD = "".concat(FD),
        xD = parseInt(UD, 10),
        dD = "".concat(kD),
        uD = parseInt(dD, 10),
        pD = "".concat(JD.height || sD.height),
        zD = parseInt(pD, 10),
        jD = "".concat(JD.width || sD.width),
        tD = parseInt(jD, 10);
      return cD(cD(cD(cD(cD({}, JD), sD), xD ? {
        x: xD
      } : {}), uD ? {
        y: uD
      } : {}), {}, {
        height: zD,
        width: tD,
        name: JD.name,
        radius: JD.radius
      })
    }

    function bD(DD) {
      return kD.createElement(SD.b, qD({
        shapeType: "rectangle",
        propTransformer: VD,
        activeClassName: "recharts-active-bar"
      }, DD))
    }
    var TD, iD = ["value", "background"];

    function mD(DD) {
      return mD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, mD(DD)
    }

    function KD(DD, JD) {
      if (null == DD) return {};
      var FD, kD, sD = function(DD, JD) {
        if (null == DD) return {};
        var FD = {};
        for (var kD in DD)
          if (Object.prototype.hasOwnProperty.call(DD, kD)) {
            if (JD.indexOf(kD) >= 0) continue;
            FD[kD] = DD[kD]
          } return FD
      }(DD, JD);
      if (Object.getOwnPropertySymbols) {
        var UD = Object.getOwnPropertySymbols(DD);
        for (kD = 0; kD < UD.length; kD++) FD = UD[kD], JD.indexOf(FD) >= 0 || Object.prototype.propertyIsEnumerable.call(DD, FD) && (sD[FD] = DD[FD])
      }
      return sD
    }

    function ED() {
      return ED = Object.assign ? Object.assign.bind() : function(DD) {
        for (var JD = 1; JD < arguments.length; JD++) {
          var FD = arguments[JD];
          for (var kD in FD) Object.prototype.hasOwnProperty.call(FD, kD) && (DD[kD] = FD[kD])
        }
        return DD
      }, ED.apply(this, arguments)
    }

    function YD(DD, JD) {
      var FD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var kD = Object.getOwnPropertySymbols(DD);
        JD && (kD = kD.filter((function(JD) {
          return Object.getOwnPropertyDescriptor(DD, JD).enumerable
        }))), FD.push.apply(FD, kD)
      }
      return FD
    }

    function MD(DD) {
      for (var JD = 1; JD < arguments.length; JD++) {
        var FD = null != arguments[JD] ? arguments[JD] : {};
        JD % 2 ? YD(Object(FD), !0).forEach((function(JD) {
          gD(DD, JD, FD[JD])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(FD)) : YD(Object(FD)).forEach((function(JD) {
          Object.defineProperty(DD, JD, Object.getOwnPropertyDescriptor(FD, JD))
        }))
      }
      return DD
    }

    function ND(DD, JD) {
      for (var FD = 0; FD < JD.length; FD++) {
        var kD = JD[FD];
        kD.enumerable = kD.enumerable || !1, kD.configurable = !0, "value" in kD && (kD.writable = !0), Object.defineProperty(DD, vD(kD.key), kD)
      }
    }

    function aD(DD, JD, FD) {
      return JD = HD(JD),
        function(DD, JD) {
          if (JD && ("object" === mD(JD) || "function" === typeof JD)) return JD;
          if (void 0 !== JD) throw new TypeError("Derived constructors may only return object or undefined");
          return function(DD) {
            if (void 0 === DD) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return DD
          }(DD)
        }(DD, RD() ? Reflect.construct(JD, FD || [], HD(DD).constructor) : JD.apply(DD, FD))
    }

    function RD() {
      try {
        var DD = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (DD) {}
      return (RD = function() {
        return !!DD
      })()
    }

    function HD(DD) {
      return HD = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(DD) {
        return DD.__proto__ || Object.getPrototypeOf(DD)
      }, HD(DD)
    }

    function oD(DD, JD) {
      return oD = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(DD, JD) {
        return DD.__proto__ = JD, DD
      }, oD(DD, JD)
    }

    function gD(DD, JD, FD) {
      return (JD = vD(JD)) in DD ? Object.defineProperty(DD, JD, {
        value: FD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[JD] = FD, DD
    }

    function vD(DD) {
      var JD = function(DD, JD) {
        if ("object" != mD(DD) || !DD) return DD;
        var FD = DD[Symbol.toPrimitive];
        if (void 0 !== FD) {
          var kD = FD.call(DD, JD || "default");
          if ("object" != mD(kD)) return kD;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === JD ? String : Number)(DD)
      }(DD, "string");
      return "symbol" == mD(JD) ? JD : JD + ""
    }
    var PD = function(DD) {
      function JD() {
        var DD;
        ! function(DD, JD) {
          if (!(DD instanceof JD)) throw new TypeError("Cannot call a class as a function")
        }(this, JD);
        for (var FD = arguments.length, kD = new Array(FD), sD = 0; sD < FD; sD++) kD[sD] = arguments[sD];
        return gD(DD = aD(this, JD, [].concat(kD)), "state", {
          isAnimationFinished: !1
        }), gD(DD, "id", (0, yD.J)("recharts-bar-")), gD(DD, "handleAnimationEnd", (function() {
          var JD = DD.props.onAnimationEnd;
          DD.setState({
            isAnimationFinished: !0
          }), JD && JD()
        })), gD(DD, "handleAnimationStart", (function() {
          var JD = DD.props.onAnimationStart;
          DD.setState({
            isAnimationFinished: !1
          }), JD && JD()
        })), DD
      }
      return function(DD, JD) {
        if ("function" !== typeof JD && null !== JD) throw new TypeError("Super expression must either be null or a function");
        DD.prototype = Object.create(JD && JD.prototype, {
          constructor: {
            value: DD,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(DD, "prototype", {
          writable: !1
        }), JD && oD(DD, JD)
      }(JD, DD), FD = JD, xD = [{
        key: "renderRectanglesStatically",
        value: function(DD) {
          var JD = this,
            FD = this.props,
            sD = FD.shape,
            UD = FD.dataKey,
            xD = FD.activeIndex,
            dD = FD.activeBar,
            uD = (0, hD.e)(this.props, !1);
          return DD && DD.map((function(DD, FD) {
            var pD = FD === xD,
              jD = pD ? dD : sD,
              tD = MD(MD(MD({}, uD), DD), {}, {
                isActive: pD,
                option: jD,
                index: FD,
                dataKey: UD,
                onAnimationStart: JD.handleAnimationStart,
                onAnimationEnd: JD.handleAnimationEnd
              });
            return kD.createElement(zD.e, ED({
              className: "recharts-bar-rectangle"
            }, (0, BD.n)(JD.props, DD, FD), {
              key: "rectangle-".concat(null === DD || void 0 === DD ? void 0 : DD.x, "-").concat(null === DD || void 0 === DD ? void 0 : DD.y, "-").concat(null === DD || void 0 === DD ? void 0 : DD.value, "-").concat(FD)
            }), kD.createElement(bD, tD))
          }))
        }
      }, {
        key: "renderRectanglesWithAnimation",
        value: function() {
          var DD = this,
            JD = this.props,
            FD = JD.data,
            sD = JD.layout,
            xD = JD.isAnimationActive,
            dD = JD.animationBegin,
            uD = JD.animationDuration,
            pD = JD.animationEasing,
            jD = JD.animationId,
            tD = this.state.prevData;
          return kD.createElement(UD.d, {
            Zj: dD,
            duration: uD,
            isActive: xD,
            easing: pD,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "bar-".concat(jD),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(JD) {
            var UD = JD.t,
              xD = FD.map((function(DD, JD) {
                var FD = tD && tD[JD];
                if (FD) {
                  var kD = (0, yD.s)(FD.x, DD.x),
                    xD = (0, yD.s)(FD.y, DD.y),
                    dD = (0, yD.s)(FD.width, DD.width),
                    uD = (0, yD.s)(FD.height, DD.height);
                  return MD(MD({}, DD), {}, {
                    x: kD(UD),
                    y: xD(UD),
                    width: dD(UD),
                    height: uD(UD)
                  })
                }
                if ("horizontal" === sD) {
                  var pD = (0, yD.s)(0, DD.height)(UD);
                  return MD(MD({}, DD), {}, {
                    y: DD.y + DD.height - pD,
                    height: pD
                  })
                }
                var zD = (0, yD.s)(0, DD.width)(UD);
                return MD(MD({}, DD), {}, {
                  width: zD
                })
              }));
            return kD.createElement(zD.e, null, DD.renderRectanglesStatically(xD))
          }))
        }
      }, {
        key: "renderRectangles",
        value: function() {
          var DD = this.props,
            JD = DD.data,
            FD = DD.isAnimationActive,
            kD = this.state.prevData;
          return !(FD && JD && JD.length) || kD && dD()(kD, JD) ? this.renderRectanglesStatically(JD) : this.renderRectanglesWithAnimation()
        }
      }, {
        key: "renderBackground",
        value: function() {
          var DD = this,
            JD = this.props,
            FD = JD.data,
            sD = JD.dataKey,
            UD = JD.activeIndex,
            xD = (0, hD.e)(this.props.background, !1);
          return FD.map((function(JD, FD) {
            JD.value;
            var dD = JD.background,
              uD = KD(JD, iD);
            if (!dD) return null;
            var pD = MD(MD(MD(MD(MD({}, uD), {}, {
              fill: "#eee"
            }, dD), xD), (0, BD.n)(DD.props, JD, FD)), {}, {
              onAnimationStart: DD.handleAnimationStart,
              onAnimationEnd: DD.handleAnimationEnd,
              dataKey: sD,
              index: FD,
              className: "recharts-bar-background-rectangle"
            });
            return kD.createElement(bD, ED({
              key: "background-bar-".concat(FD),
              option: DD.props.background,
              isActive: FD === UD
            }, pD))
          }))
        }
      }, {
        key: "renderErrorBar",
        value: function(DD, JD) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var FD = this.props,
            sD = FD.data,
            UD = FD.xAxis,
            xD = FD.yAxis,
            dD = FD.layout,
            uD = FD.children,
            pD = (0, hD.h)(uD, jD.d);
          if (!pD) return null;
          var tD = "vertical" === dD ? sD[0].height / 2 : sD[0].width / 2,
            eD = function(DD, JD) {
              var FD = Array.isArray(DD.value) ? DD.value[1] : DD.value;
              return {
                x: DD.x,
                y: DD.y,
                value: FD,
                errorVal: (0, GD.fb)(DD, JD)
              }
            },
            yD = {
              clipPath: DD ? "url(#clipPath-".concat(JD, ")") : null
            };
          return kD.createElement(zD.e, yD, pD.map((function(DD) {
            return kD.cloneElement(DD, {
              key: "error-bar-".concat(JD, "-").concat(DD.props.dataKey),
              data: sD,
              xAxis: UD,
              yAxis: xD,
              layout: dD,
              offset: tD,
              dataPointFormatter: eD
            })
          })))
        }
      }, {
        key: "render",
        value: function() {
          var DD = this.props,
            JD = DD.hide,
            FD = DD.data,
            UD = DD.className,
            xD = DD.xAxis,
            dD = DD.yAxis,
            uD = DD.left,
            jD = DD.top,
            tD = DD.width,
            yD = DD.height,
            hD = DD.isAnimationActive,
            rD = DD.background,
            GD = DD.id;
          if (JD || !FD || !FD.length) return null;
          var BD = this.state.isAnimationFinished,
            LD = (0, sD.b)("recharts-bar", UD),
            SD = xD && xD.allowDataOverflow,
            fD = dD && dD.allowDataOverflow,
            nD = SD || fD,
            qD = pD()(GD) ? this.id : GD;
          return kD.createElement(zD.e, {
            className: LD
          }, SD || fD ? kD.createElement("defs", null, kD.createElement("clipPath", {
            id: "clipPath-".concat(qD)
          }, kD.createElement("rect", {
            x: SD ? uD : uD - tD / 2,
            y: fD ? jD : jD - yD / 2,
            width: SD ? tD : 2 * tD,
            height: fD ? yD : 2 * yD
          }))) : null, kD.createElement(zD.e, {
            className: "recharts-bar-rectangles",
            clipPath: nD ? "url(#clipPath-".concat(qD, ")") : null
          }, rD ? this.renderBackground() : null, this.renderRectangles()), this.renderErrorBar(nD, qD), (!hD || BD) && eD.c.renderCallByParent(this.props, FD))
        }
      }], uD = [{
        key: "getDerivedStateFromProps",
        value: function(DD, JD) {
          return DD.animationId !== JD.prevAnimationId ? {
            prevAnimationId: DD.animationId,
            curData: DD.data,
            prevData: JD.curData
          } : DD.data !== JD.curData ? {
            curData: DD.data
          } : null
        }
      }], xD && ND(FD.prototype, xD), uD && ND(FD, uD), Object.defineProperty(FD, "prototype", {
        writable: !1
      }), FD;
      var FD, xD, uD
    }(kD.PureComponent);
    TD = PD, gD(PD, "displayName", "Bar"), gD(PD, "defaultProps", {
      xAxisId: 0,
      yAxisId: 0,
      legendType: "rect",
      minPointSize: 0,
      hide: !1,
      data: [],
      layout: "vertical",
      activeBar: !1,
      isAnimationActive: !rD.c.isSsr,
      animationBegin: 0,
      animationDuration: 400,
      animationEasing: "ease"
    }), gD(PD, "getComposedData", (function(DD) {
      var JD = DD.props,
        FD = DD.item,
        kD = DD.barPosition,
        sD = DD.bandSize,
        UD = DD.xAxis,
        xD = DD.yAxis,
        dD = DD.xAxisTicks,
        uD = DD.yAxisTicks,
        pD = DD.stackedData,
        zD = DD.dataStartIndex,
        jD = DD.displayedData,
        eD = DD.offset,
        rD = (0, GD.p)(kD, FD);
      if (!rD) return null;
      var BD = JD.layout,
        SD = FD.type.defaultProps,
        fD = void 0 !== SD ? MD(MD({}, SD), FD.props) : FD.props,
        nD = fD.dataKey,
        qD = fD.children,
        ID = fD.minPointSize,
        cD = "horizontal" === BD ? xD : UD,
        CD = pD ? cD.scale.domain() : null,
        ZD = (0, GD.A)({
          numericAxis: cD
        }),
        VD = (0, hD.h)(qD, tD.c),
        bD = jD.map((function(DD, JD) {
          var kD, jD, tD, eD, hD, SD;
          pD ? kD = (0, GD.wb)(pD[zD + JD], CD) : (kD = (0, GD.fb)(DD, nD), Array.isArray(kD) || (kD = [ZD, kD]));
          var fD = function(DD) {
            var JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return function(FD, kD) {
              if ("number" === typeof DD) return DD;
              var sD = (0, yD.A)(FD) || (0, yD.w)(FD);
              return sD ? DD(FD, kD) : (sD || (0, LD.b)(!1), JD)
            }
          }(ID, TD.defaultProps.minPointSize)(kD[1], JD);
          if ("horizontal" === BD) {
            var qD, cD = [xD.scale(kD[0]), xD.scale(kD[1])],
              bD = cD[0],
              iD = cD[1];
            jD = (0, GD.B)({
              axis: UD,
              ticks: dD,
              bandSize: sD,
              offset: rD.offset,
              entry: DD,
              index: JD
            }), tD = null !== (qD = null !== iD && void 0 !== iD ? iD : bD) && void 0 !== qD ? qD : void 0, eD = rD.size;
            var mD = bD - iD;
            if (hD = Number.isNaN(mD) ? 0 : mD, SD = {
                x: jD,
                y: xD.y,
                width: eD,
                height: xD.height
              }, Math.abs(fD) > 0 && Math.abs(hD) < Math.abs(fD)) {
              var KD = (0, yD.F)(hD || fD) * (Math.abs(fD) - Math.abs(hD));
              tD -= KD, hD += KD
            }
          } else {
            var ED = [UD.scale(kD[0]), UD.scale(kD[1])],
              YD = ED[0],
              ND = ED[1];
            if (jD = YD, tD = (0, GD.B)({
                axis: xD,
                ticks: uD,
                bandSize: sD,
                offset: rD.offset,
                entry: DD,
                index: JD
              }), eD = ND - YD, hD = rD.size, SD = {
                x: UD.x,
                y: tD,
                width: UD.width,
                height: hD
              }, Math.abs(fD) > 0 && Math.abs(eD) < Math.abs(fD)) eD += (0, yD.F)(eD || fD) * (Math.abs(fD) - Math.abs(eD))
          }
          return MD(MD(MD({}, DD), {}, {
            x: jD,
            y: tD,
            width: eD,
            height: hD,
            value: pD ? kD : kD[1],
            payload: DD,
            background: SD
          }, VD && VD[JD] && VD[JD].props), {}, {
            tooltipPayload: [(0, GD.cb)(FD, DD)],
            tooltipPosition: {
              x: jD + eD / 2,
              y: tD + hD / 2
            }
          })
        }));
      return MD({
        data: bD,
        layout: BD
      }, eD)
    }))
  },
  9146: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => mD
    });
    var kD = FD(66),
      sD = FD(8038),
      UD = FD.n(sD),
      xD = FD(7959),
      dD = FD.n(xD),
      uD = FD(7824),
      pD = FD(8208),
      zD = FD(8700),
      jD = FD(8846),
      tD = FD(8959),
      eD = FD(7928),
      yD = FD(8214),
      hD = FD(8195),
      rD = FD(9155),
      GD = ["viewBox"],
      BD = ["viewBox"],
      LD = ["ticks"];

    function SD(DD) {
      return SD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, SD(DD)
    }

    function fD() {
      return fD = Object.assign ? Object.assign.bind() : function(DD) {
        for (var JD = 1; JD < arguments.length; JD++) {
          var FD = arguments[JD];
          for (var kD in FD) Object.prototype.hasOwnProperty.call(FD, kD) && (DD[kD] = FD[kD])
        }
        return DD
      }, fD.apply(this, arguments)
    }

    function nD(DD, JD) {
      var FD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var kD = Object.getOwnPropertySymbols(DD);
        JD && (kD = kD.filter((function(JD) {
          return Object.getOwnPropertyDescriptor(DD, JD).enumerable
        }))), FD.push.apply(FD, kD)
      }
      return FD
    }

    function qD(DD) {
      for (var JD = 1; JD < arguments.length; JD++) {
        var FD = null != arguments[JD] ? arguments[JD] : {};
        JD % 2 ? nD(Object(FD), !0).forEach((function(JD) {
          TD(DD, JD, FD[JD])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(FD)) : nD(Object(FD)).forEach((function(JD) {
          Object.defineProperty(DD, JD, Object.getOwnPropertyDescriptor(FD, JD))
        }))
      }
      return DD
    }

    function ID(DD, JD) {
      if (null == DD) return {};
      var FD, kD, sD = function(DD, JD) {
        if (null == DD) return {};
        var FD = {};
        for (var kD in DD)
          if (Object.prototype.hasOwnProperty.call(DD, kD)) {
            if (JD.indexOf(kD) >= 0) continue;
            FD[kD] = DD[kD]
          } return FD
      }(DD, JD);
      if (Object.getOwnPropertySymbols) {
        var UD = Object.getOwnPropertySymbols(DD);
        for (kD = 0; kD < UD.length; kD++) FD = UD[kD], JD.indexOf(FD) >= 0 || Object.prototype.propertyIsEnumerable.call(DD, FD) && (sD[FD] = DD[FD])
      }
      return sD
    }

    function cD(DD, JD) {
      for (var FD = 0; FD < JD.length; FD++) {
        var kD = JD[FD];
        kD.enumerable = kD.enumerable || !1, kD.configurable = !0, "value" in kD && (kD.writable = !0), Object.defineProperty(DD, iD(kD.key), kD)
      }
    }

    function CD(DD, JD, FD) {
      return JD = VD(JD),
        function(DD, JD) {
          if (JD && ("object" === SD(JD) || "function" === typeof JD)) return JD;
          if (void 0 !== JD) throw new TypeError("Derived constructors may only return object or undefined");
          return function(DD) {
            if (void 0 === DD) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return DD
          }(DD)
        }(DD, ZD() ? Reflect.construct(JD, FD || [], VD(DD).constructor) : JD.apply(DD, FD))
    }

    function ZD() {
      try {
        var DD = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (DD) {}
      return (ZD = function() {
        return !!DD
      })()
    }

    function VD(DD) {
      return VD = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(DD) {
        return DD.__proto__ || Object.getPrototypeOf(DD)
      }, VD(DD)
    }

    function bD(DD, JD) {
      return bD = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(DD, JD) {
        return DD.__proto__ = JD, DD
      }, bD(DD, JD)
    }

    function TD(DD, JD, FD) {
      return (JD = iD(JD)) in DD ? Object.defineProperty(DD, JD, {
        value: FD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[JD] = FD, DD
    }

    function iD(DD) {
      var JD = function(DD, JD) {
        if ("object" != SD(DD) || !DD) return DD;
        var FD = DD[Symbol.toPrimitive];
        if (void 0 !== FD) {
          var kD = FD.call(DD, JD || "default");
          if ("object" != SD(kD)) return kD;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === JD ? String : Number)(DD)
      }(DD, "string");
      return "symbol" == SD(JD) ? JD : JD + ""
    }
    var mD = function(DD) {
      function JD(DD) {
        var FD;
        return function(DD, JD) {
          if (!(DD instanceof JD)) throw new TypeError("Cannot call a class as a function")
        }(this, JD), (FD = CD(this, JD, [DD])).state = {
          fontSize: "",
          letterSpacing: ""
        }, FD
      }
      return function(DD, JD) {
        if ("function" !== typeof JD && null !== JD) throw new TypeError("Super expression must either be null or a function");
        DD.prototype = Object.create(JD && JD.prototype, {
          constructor: {
            value: DD,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(DD, "prototype", {
          writable: !1
        }), JD && bD(DD, JD)
      }(JD, DD), FD = JD, xD = [{
        key: "renderTickItem",
        value: function(DD, JD, FD) {
          var sD = (0, uD.b)(JD.className, "recharts-cartesian-axis-tick-value");
          return kD.isValidElement(DD) ? kD.cloneElement(DD, qD(qD({}, JD), {}, {
            className: sD
          })) : UD()(DD) ? DD(qD(qD({}, JD), {}, {
            className: sD
          })) : kD.createElement(jD.e, fD({}, JD, {
            className: "recharts-cartesian-axis-tick-value"
          }), FD)
        }
      }], (sD = [{
        key: "shouldComponentUpdate",
        value: function(DD, JD) {
          var FD = DD.viewBox,
            kD = ID(DD, GD),
            sD = this.props,
            UD = sD.viewBox,
            xD = ID(sD, BD);
          return !(0, pD.e)(FD, UD) || !(0, pD.e)(kD, xD) || !(0, pD.e)(JD, this.state)
        }
      }, {
        key: "componentDidMount",
        value: function() {
          var DD = this.layerReference;
          if (DD) {
            var JD = DD.getElementsByClassName("recharts-cartesian-axis-tick-value")[0];
            JD && this.setState({
              fontSize: window.getComputedStyle(JD).fontSize,
              letterSpacing: window.getComputedStyle(JD).letterSpacing
            })
          }
        }
      }, {
        key: "getTickLineCoord",
        value: function(DD) {
          var JD, FD, kD, sD, UD, xD, dD = this.props,
            uD = dD.x,
            pD = dD.y,
            zD = dD.width,
            jD = dD.height,
            tD = dD.orientation,
            yD = dD.tickSize,
            hD = dD.mirror,
            rD = dD.tickMargin,
            GD = hD ? -1 : 1,
            BD = DD.tickSize || yD,
            LD = (0, eD.A)(DD.tickCoord) ? DD.tickCoord : DD.coordinate;
          switch (tD) {
            case "top":
              JD = FD = DD.coordinate, xD = (kD = (sD = pD + +!hD * jD) - GD * BD) - GD * rD, UD = LD;
              break;
            case "left":
              kD = sD = DD.coordinate, UD = (JD = (FD = uD + +!hD * zD) - GD * BD) - GD * rD, xD = LD;
              break;
            case "right":
              kD = sD = DD.coordinate, UD = (JD = (FD = uD + +hD * zD) + GD * BD) + GD * rD, xD = LD;
              break;
            default:
              JD = FD = DD.coordinate, xD = (kD = (sD = pD + +hD * jD) + GD * BD) + GD * rD, UD = LD
          }
          return {
            line: {
              x1: JD,
              y1: kD,
              x2: FD,
              y2: sD
            },
            Yj: {
              x: UD,
              y: xD
            }
          }
        }
      }, {
        key: "getTickTextAnchor",
        value: function() {
          var DD, JD = this.props,
            FD = JD.orientation,
            kD = JD.mirror;
          switch (FD) {
            case "left":
              DD = kD ? "start" : "end";
              break;
            case "right":
              DD = kD ? "end" : "start";
              break;
            default:
              DD = "middle"
          }
          return DD
        }
      }, {
        key: "getTickVerticalAnchor",
        value: function() {
          var DD = this.props,
            JD = DD.orientation,
            FD = DD.mirror,
            kD = "end";
          switch (JD) {
            case "left":
            case "right":
              kD = "middle";
              break;
            case "top":
              kD = FD ? "start" : "end";
              break;
            default:
              kD = FD ? "end" : "start"
          }
          return kD
        }
      }, {
        key: "renderAxisLine",
        value: function() {
          var DD = this.props,
            JD = DD.x,
            FD = DD.y,
            sD = DD.width,
            UD = DD.height,
            xD = DD.orientation,
            pD = DD.mirror,
            zD = DD.axisLine,
            jD = qD(qD(qD({}, (0, hD.e)(this.props, !1)), (0, hD.e)(zD, !1)), {}, {
              fill: "none"
            });
          if ("top" === xD || "bottom" === xD) {
            var tD = +("top" === xD && !pD || "bottom" === xD && pD);
            jD = qD(qD({}, jD), {}, {
              x1: JD,
              y1: FD + tD * UD,
              x2: JD + sD,
              y2: FD + tD * UD
            })
          } else {
            var eD = +("left" === xD && !pD || "right" === xD && pD);
            jD = qD(qD({}, jD), {}, {
              x1: JD + eD * sD,
              y1: FD,
              x2: JD + eD * sD,
              y2: FD + UD
            })
          }
          return kD.createElement("line", fD({}, jD, {
            className: (0, uD.b)("recharts-cartesian-axis-line", dD()(zD, "className"))
          }))
        }
      }, {
        key: "renderTicks",
        value: function(DD, FD, sD) {
          var xD = this,
            pD = this.props,
            jD = pD.tickLine,
            tD = pD.stroke,
            eD = pD.Yj,
            GD = pD.tickFormatter,
            BD = pD.unit,
            LD = (0, rD.d)(qD(qD({}, this.props), {}, {
              ticks: DD
            }), FD, sD),
            SD = this.getTickTextAnchor(),
            nD = this.getTickVerticalAnchor(),
            ID = (0, hD.e)(this.props, !1),
            cD = (0, hD.e)(eD, !1),
            CD = qD(qD({}, ID), {}, {
              fill: "none"
            }, (0, hD.e)(jD, !1)),
            ZD = LD.map((function(DD, FD) {
              var sD = xD.getTickLineCoord(DD),
                pD = sD.line,
                hD = sD.Yj,
                rD = qD(qD(qD(qD({
                  textAnchor: SD,
                  verticalAnchor: nD
                }, ID), {}, {
                  stroke: "none",
                  fill: tD
                }, cD), hD), {}, {
                  index: FD,
                  payload: DD,
                  visibleTicksCount: LD.length,
                  tickFormatter: GD
                });
              return kD.createElement(zD.e, fD({
                className: "recharts-cartesian-axis-tick",
                key: "tick-".concat(DD.value, "-").concat(DD.coordinate, "-").concat(DD.tickCoord)
              }, (0, yD.n)(xD.props, DD, FD)), jD && kD.createElement("line", fD({}, CD, pD, {
                className: (0, uD.b)("recharts-cartesian-axis-tick-line", dD()(jD, "className"))
              })), eD && JD.renderTickItem(eD, rD, "".concat(UD()(GD) ? GD(DD.value, FD) : DD.value).concat(BD || "")))
            }));
          return kD.createElement("g", {
            className: "recharts-cartesian-axis-ticks"
          }, ZD)
        }
      }, {
        key: "render",
        value: function() {
          var DD = this,
            JD = this.props,
            FD = JD.axisLine,
            sD = JD.width,
            xD = JD.height,
            dD = JD.ticksGenerator,
            pD = JD.className;
          if (JD.hide) return null;
          var jD = this.props,
            eD = jD.ticks,
            yD = ID(jD, LD),
            hD = eD;
          return UD()(dD) && (hD = eD && eD.length > 0 ? dD(this.props) : dD(yD)), sD <= 0 || xD <= 0 || !hD || !hD.length ? null : kD.createElement(zD.e, {
            className: (0, uD.b)("recharts-cartesian-axis", pD),
            ref: function(JD) {
              DD.layerReference = JD
            }
          }, FD && this.renderAxisLine(), this.renderTicks(hD, this.state.fontSize, this.state.letterSpacing), tD.b.renderCallByParent(this.props))
        }
      }]) && cD(FD.prototype, sD), xD && cD(FD, xD), Object.defineProperty(FD, "prototype", {
        writable: !1
      }), FD;
      var FD, sD, xD
    }(kD.Component);
    TD(mD, "displayName", "CartesianAxis"), TD(mD, "defaultProps", {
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
      Yj: !0,
      mirror: !1,
      minTickGap: 5,
      tickSize: 6,
      tickMargin: 2,
      interval: "preserveEnd"
    })
  },
  9166: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => TD
    });
    var kD = FD(66),
      sD = FD(8038),
      UD = FD.n(sD),
      xD = FD(8189),
      dD = FD(7928),
      uD = FD(8195),
      pD = FD(8861),
      zD = FD(9155),
      jD = FD(9146),
      tD = FD(9085),
      eD = ["x1", "y1", "x2", "y2", "key"],
      yD = ["offset"];

    function hD(DD) {
      return hD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, hD(DD)
    }

    function rD(DD, JD) {
      var FD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var kD = Object.getOwnPropertySymbols(DD);
        JD && (kD = kD.filter((function(JD) {
          return Object.getOwnPropertyDescriptor(DD, JD).enumerable
        }))), FD.push.apply(FD, kD)
      }
      return FD
    }

    function GD(DD) {
      for (var JD = 1; JD < arguments.length; JD++) {
        var FD = null != arguments[JD] ? arguments[JD] : {};
        JD % 2 ? rD(Object(FD), !0).forEach((function(JD) {
          BD(DD, JD, FD[JD])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(FD)) : rD(Object(FD)).forEach((function(JD) {
          Object.defineProperty(DD, JD, Object.getOwnPropertyDescriptor(FD, JD))
        }))
      }
      return DD
    }

    function BD(DD, JD, FD) {
      return (JD = function(DD) {
        var JD = function(DD, JD) {
          if ("object" != hD(DD) || !DD) return DD;
          var FD = DD[Symbol.toPrimitive];
          if (void 0 !== FD) {
            var kD = FD.call(DD, JD || "default");
            if ("object" != hD(kD)) return kD;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === JD ? String : Number)(DD)
        }(DD, "string");
        return "symbol" == hD(JD) ? JD : JD + ""
      }(JD)) in DD ? Object.defineProperty(DD, JD, {
        value: FD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[JD] = FD, DD
    }

    function LD() {
      return LD = Object.assign ? Object.assign.bind() : function(DD) {
        for (var JD = 1; JD < arguments.length; JD++) {
          var FD = arguments[JD];
          for (var kD in FD) Object.prototype.hasOwnProperty.call(FD, kD) && (DD[kD] = FD[kD])
        }
        return DD
      }, LD.apply(this, arguments)
    }

    function SD(DD, JD) {
      if (null == DD) return {};
      var FD, kD, sD = function(DD, JD) {
        if (null == DD) return {};
        var FD = {};
        for (var kD in DD)
          if (Object.prototype.hasOwnProperty.call(DD, kD)) {
            if (JD.indexOf(kD) >= 0) continue;
            FD[kD] = DD[kD]
          } return FD
      }(DD, JD);
      if (Object.getOwnPropertySymbols) {
        var UD = Object.getOwnPropertySymbols(DD);
        for (kD = 0; kD < UD.length; kD++) FD = UD[kD], JD.indexOf(FD) >= 0 || Object.prototype.propertyIsEnumerable.call(DD, FD) && (sD[FD] = DD[FD])
      }
      return sD
    }
    var fD = function(DD) {
      var JD = DD.fill;
      if (!JD || "none" === JD) return null;
      var FD = DD.fillOpacity,
        sD = DD.x,
        UD = DD.y,
        xD = DD.width,
        dD = DD.height,
        uD = DD.ry;
      return kD.createElement("rect", {
        x: sD,
        y: UD,
        ry: uD,
        width: xD,
        height: dD,
        stroke: "none",
        fill: JD,
        fillOpacity: FD,
        className: "recharts-cartesian-grid-bg"
      })
    };

    function nD(DD, JD) {
      var FD;
      if (kD.isValidElement(DD)) FD = kD.cloneElement(DD, JD);
      else if (UD()(DD)) FD = DD(JD);
      else {
        var sD = JD.x1,
          xD = JD.y1,
          dD = JD.x2,
          pD = JD.y2,
          zD = JD.key,
          jD = SD(JD, eD),
          tD = (0, uD.e)(jD, !1),
          hD = (tD.offset, SD(tD, yD));
        FD = kD.createElement("line", LD({}, hD, {
          x1: sD,
          y1: xD,
          x2: dD,
          y2: pD,
          fill: "none",
          key: zD
        }))
      }
      return FD
    }

    function qD(DD) {
      var JD = DD.x,
        FD = DD.width,
        sD = DD.horizontal,
        UD = void 0 === sD || sD,
        xD = DD.horizontalPoints;
      if (!UD || !xD || !xD.length) return null;
      var dD = xD.map((function(kD, sD) {
        var xD = GD(GD({}, DD), {}, {
          x1: JD,
          y1: kD,
          x2: JD + FD,
          y2: kD,
          key: "line-".concat(sD),
          index: sD
        });
        return nD(UD, xD)
      }));
      return kD.createElement("g", {
        className: "recharts-cartesian-grid-horizontal"
      }, dD)
    }

    function ID(DD) {
      var JD = DD.y,
        FD = DD.height,
        sD = DD.vertical,
        UD = void 0 === sD || sD,
        xD = DD.verticalPoints;
      if (!UD || !xD || !xD.length) return null;
      var dD = xD.map((function(kD, sD) {
        var xD = GD(GD({}, DD), {}, {
          x1: kD,
          y1: JD,
          x2: kD,
          y2: JD + FD,
          key: "line-".concat(sD),
          index: sD
        });
        return nD(UD, xD)
      }));
      return kD.createElement("g", {
        className: "recharts-cartesian-grid-vertical"
      }, dD)
    }

    function cD(DD) {
      var JD = DD.horizontalFill,
        FD = DD.fillOpacity,
        sD = DD.x,
        UD = DD.y,
        xD = DD.width,
        dD = DD.height,
        uD = DD.horizontalPoints,
        pD = DD.horizontal;
      if (!(void 0 === pD || pD) || !JD || !JD.length) return null;
      var zD = uD.map((function(DD) {
        return Math.round(DD + UD - UD)
      })).sort((function(DD, JD) {
        return DD - JD
      }));
      UD !== zD[0] && zD.unshift(0);
      var jD = zD.map((function(DD, uD) {
        var pD = !zD[uD + 1] ? UD + dD - DD : zD[uD + 1] - DD;
        if (pD <= 0) return null;
        var jD = uD % JD.length;
        return kD.createElement("rect", {
          key: "react-".concat(uD),
          y: DD,
          x: sD,
          height: pD,
          width: xD,
          stroke: "none",
          fill: JD[jD],
          fillOpacity: FD,
          className: "recharts-cartesian-grid-bg"
        })
      }));
      return kD.createElement("g", {
        className: "recharts-cartesian-gridstripes-horizontal"
      }, jD)
    }

    function CD(DD) {
      var JD = DD.vertical,
        FD = void 0 === JD || JD,
        sD = DD.verticalFill,
        UD = DD.fillOpacity,
        xD = DD.x,
        dD = DD.y,
        uD = DD.width,
        pD = DD.height,
        zD = DD.verticalPoints;
      if (!FD || !sD || !sD.length) return null;
      var jD = zD.map((function(DD) {
        return Math.round(DD + xD - xD)
      })).sort((function(DD, JD) {
        return DD - JD
      }));
      xD !== jD[0] && jD.unshift(0);
      var tD = jD.map((function(DD, JD) {
        var FD = !jD[JD + 1] ? xD + uD - DD : jD[JD + 1] - DD;
        if (FD <= 0) return null;
        var zD = JD % sD.length;
        return kD.createElement("rect", {
          key: "react-".concat(JD),
          x: DD,
          y: dD,
          width: FD,
          height: pD,
          stroke: "none",
          fill: sD[zD],
          fillOpacity: UD,
          className: "recharts-cartesian-grid-bg"
        })
      }));
      return kD.createElement("g", {
        className: "recharts-cartesian-gridstripes-vertical"
      }, tD)
    }
    var ZD = function(DD, JD) {
        var FD = DD.xAxis,
          kD = DD.width,
          sD = DD.height,
          UD = DD.offset;
        return (0, pD.I)((0, zD.d)(GD(GD(GD({}, jD.b.defaultProps), FD), {}, {
          ticks: (0, pD.X)(FD, !0),
          viewBox: {
            x: 0,
            y: 0,
            width: kD,
            height: sD
          }
        })), UD.left, UD.left + UD.width, JD)
      },
      VD = function(DD, JD) {
        var FD = DD.yAxis,
          kD = DD.width,
          sD = DD.height,
          UD = DD.offset;
        return (0, pD.I)((0, zD.d)(GD(GD(GD({}, jD.b.defaultProps), FD), {}, {
          ticks: (0, pD.X)(FD, !0),
          viewBox: {
            x: 0,
            y: 0,
            width: kD,
            height: sD
          }
        })), UD.top, UD.top + UD.height, JD)
      },
      bD = {
        horizontal: !0,
        vertical: !0,
        horizontalPoints: [],
        verticalPoints: [],
        stroke: "#ccc",
        fill: "none",
        verticalFill: [],
        horizontalFill: []
      };

    function TD(DD) {
      var JD, FD, sD, uD, pD, zD, jD = (0, tD.h)(),
        eD = (0, tD.f)(),
        yD = (0, tD.l)(),
        rD = GD(GD({}, DD), {}, {
          stroke: null !== (JD = DD.stroke) && void 0 !== JD ? JD : bD.stroke,
          fill: null !== (FD = DD.fill) && void 0 !== FD ? FD : bD.fill,
          horizontal: null !== (sD = DD.horizontal) && void 0 !== sD ? sD : bD.horizontal,
          horizontalFill: null !== (uD = DD.horizontalFill) && void 0 !== uD ? uD : bD.horizontalFill,
          vertical: null !== (pD = DD.vertical) && void 0 !== pD ? pD : bD.vertical,
          verticalFill: null !== (zD = DD.verticalFill) && void 0 !== zD ? zD : bD.verticalFill,
          x: (0, dD.A)(DD.x) ? DD.x : yD.left,
          y: (0, dD.A)(DD.y) ? DD.y : yD.top,
          width: (0, dD.A)(DD.width) ? DD.width : yD.width,
          height: (0, dD.A)(DD.height) ? DD.height : yD.height
        }),
        BD = rD.x,
        SD = rD.y,
        nD = rD.width,
        TD = rD.height,
        iD = rD.syncWithTicks,
        mD = rD.horizontalValues,
        KD = rD.verticalValues,
        ED = (0, tD.d)(),
        YD = (0, tD.u)();
      if (!(0, dD.A)(nD) || nD <= 0 || !(0, dD.A)(TD) || TD <= 0 || !(0, dD.A)(BD) || BD !== +BD || !(0, dD.A)(SD) || SD !== +SD) return null;
      var MD = rD.verticalCoordinatesGenerator || ZD,
        ND = rD.horizontalCoordinatesGenerator || VD,
        aD = rD.horizontalPoints,
        RD = rD.verticalPoints;
      if ((!aD || !aD.length) && UD()(ND)) {
        var HD = mD && mD.length,
          oD = ND({
            yAxis: YD ? GD(GD({}, YD), {}, {
              ticks: HD ? mD : YD.ticks
            }) : void 0,
            width: jD,
            height: eD,
            offset: yD
          }, !!HD || iD);
        (0, xD.c)(Array.isArray(oD), "horizontalCoordinatesGenerator should return Array but instead it returned [".concat(hD(oD), "]")), Array.isArray(oD) && (aD = oD)
      }
      if ((!RD || !RD.length) && UD()(MD)) {
        var gD = KD && KD.length,
          vD = MD({
            xAxis: ED ? GD(GD({}, ED), {}, {
              ticks: gD ? KD : ED.ticks
            }) : void 0,
            width: jD,
            height: eD,
            offset: yD
          }, !!gD || iD);
        (0, xD.c)(Array.isArray(vD), "verticalCoordinatesGenerator should return Array but instead it returned [".concat(hD(vD), "]")), Array.isArray(vD) && (RD = vD)
      }
      return kD.createElement("g", {
        className: "recharts-cartesian-grid"
      }, kD.createElement(fD, {
        fill: rD.fill,
        fillOpacity: rD.fillOpacity,
        x: rD.x,
        y: rD.y,
        width: rD.width,
        height: rD.height,
        ry: rD.ry
      }), kD.createElement(qD, LD({}, rD, {
        offset: yD,
        horizontalPoints: aD,
        xAxis: ED,
        yAxis: YD
      })), kD.createElement(ID, LD({}, rD, {
        offset: yD,
        verticalPoints: RD,
        xAxis: ED,
        yAxis: YD
      })), kD.createElement(cD, LD({}, rD, {
        horizontalPoints: aD
      })), kD.createElement(CD, LD({}, rD, {
        verticalPoints: RD
      })))
    }
    TD.displayName = "CartesianGrid"
  },
  8947: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => SD
    });
    var kD = FD(66),
      sD = FD(8685),
      UD = FD(8700),
      xD = FD(8195),
      dD = ["offset", "layout", "width", "dataKey", "data", "dataPointFormatter", "xAxis", "yAxis"];

    function uD(DD) {
      return uD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, uD(DD)
    }

    function pD() {
      return pD = Object.assign ? Object.assign.bind() : function(DD) {
        for (var JD = 1; JD < arguments.length; JD++) {
          var FD = arguments[JD];
          for (var kD in FD) Object.prototype.hasOwnProperty.call(FD, kD) && (DD[kD] = FD[kD])
        }
        return DD
      }, pD.apply(this, arguments)
    }

    function zD(DD, JD) {
      return function(DD) {
        if (Array.isArray(DD)) return DD
      }(DD) || function(DD, JD) {
        var FD = null == DD ? null : "undefined" != typeof Symbol && DD[Symbol.iterator] || DD["@@iterator"];
        if (null != FD) {
          var kD, sD, UD, xD, dD = [],
            uD = !0,
            pD = !1;
          try {
            if (UD = (FD = FD.call(DD)).next, 0 === JD) {
              if (Object(FD) !== FD) return;
              uD = !1
            } else
              for (; !(uD = (kD = UD.call(FD)).done) && (dD.push(kD.value), dD.length !== JD); uD = !0);
          } catch (DD) {
            pD = !0, sD = DD
          } finally {
            try {
              if (!uD && null != FD.return && (xD = FD.return(), Object(xD) !== xD)) return
            } finally {
              if (pD) throw sD
            }
          }
          return dD
        }
      }(DD, JD) || function(DD, JD) {
        if (!DD) return;
        if ("string" === typeof DD) return jD(DD, JD);
        var FD = Object.prototype.toString.call(DD).slice(8, -1);
        "Object" === FD && DD.constructor && (FD = DD.constructor.name);
        if ("Map" === FD || "Set" === FD) return Array.from(DD);
        if ("Arguments" === FD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FD)) return jD(DD, JD)
      }(DD, JD) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function jD(DD, JD) {
      (null == JD || JD > DD.length) && (JD = DD.length);
      for (var FD = 0, kD = new Array(JD); FD < JD; FD++) kD[FD] = DD[FD];
      return kD
    }

    function tD(DD, JD) {
      if (null == DD) return {};
      var FD, kD, sD = function(DD, JD) {
        if (null == DD) return {};
        var FD = {};
        for (var kD in DD)
          if (Object.prototype.hasOwnProperty.call(DD, kD)) {
            if (JD.indexOf(kD) >= 0) continue;
            FD[kD] = DD[kD]
          } return FD
      }(DD, JD);
      if (Object.getOwnPropertySymbols) {
        var UD = Object.getOwnPropertySymbols(DD);
        for (kD = 0; kD < UD.length; kD++) FD = UD[kD], JD.indexOf(FD) >= 0 || Object.prototype.propertyIsEnumerable.call(DD, FD) && (sD[FD] = DD[FD])
      }
      return sD
    }

    function eD(DD, JD) {
      for (var FD = 0; FD < JD.length; FD++) {
        var kD = JD[FD];
        kD.enumerable = kD.enumerable || !1, kD.configurable = !0, "value" in kD && (kD.writable = !0), Object.defineProperty(DD, LD(kD.key), kD)
      }
    }

    function yD(DD, JD, FD) {
      return JD = rD(JD),
        function(DD, JD) {
          if (JD && ("object" === uD(JD) || "function" === typeof JD)) return JD;
          if (void 0 !== JD) throw new TypeError("Derived constructors may only return object or undefined");
          return function(DD) {
            if (void 0 === DD) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return DD
          }(DD)
        }(DD, hD() ? Reflect.construct(JD, FD || [], rD(DD).constructor) : JD.apply(DD, FD))
    }

    function hD() {
      try {
        var DD = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (DD) {}
      return (hD = function() {
        return !!DD
      })()
    }

    function rD(DD) {
      return rD = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(DD) {
        return DD.__proto__ || Object.getPrototypeOf(DD)
      }, rD(DD)
    }

    function GD(DD, JD) {
      return GD = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(DD, JD) {
        return DD.__proto__ = JD, DD
      }, GD(DD, JD)
    }

    function BD(DD, JD, FD) {
      return (JD = LD(JD)) in DD ? Object.defineProperty(DD, JD, {
        value: FD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[JD] = FD, DD
    }

    function LD(DD) {
      var JD = function(DD, JD) {
        if ("object" != uD(DD) || !DD) return DD;
        var FD = DD[Symbol.toPrimitive];
        if (void 0 !== FD) {
          var kD = FD.call(DD, JD || "default");
          if ("object" != uD(kD)) return kD;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === JD ? String : Number)(DD)
      }(DD, "string");
      return "symbol" == uD(JD) ? JD : JD + ""
    }
    var SD = function(DD) {
      function JD() {
        return function(DD, JD) {
          if (!(DD instanceof JD)) throw new TypeError("Cannot call a class as a function")
        }(this, JD), yD(this, JD, arguments)
      }
      return function(DD, JD) {
        if ("function" !== typeof JD && null !== JD) throw new TypeError("Super expression must either be null or a function");
        DD.prototype = Object.create(JD && JD.prototype, {
          constructor: {
            value: DD,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(DD, "prototype", {
          writable: !1
        }), JD && GD(DD, JD)
      }(JD, DD), FD = JD, (uD = [{
        key: "render",
        value: function() {
          var DD = this.props,
            JD = DD.offset,
            FD = DD.layout,
            uD = DD.width,
            jD = DD.dataKey,
            eD = DD.data,
            yD = DD.dataPointFormatter,
            hD = DD.xAxis,
            rD = DD.yAxis,
            GD = tD(DD, dD),
            BD = (0, xD.e)(GD, !1);
          "x" === this.props.direction && "number" !== hD.type && (0, sD.b)(!1);
          var LD = eD.map((function(DD) {
            var sD = yD(DD, jD),
              xD = sD.x,
              dD = sD.y,
              tD = sD.value,
              eD = sD.errorVal;
            if (!eD) return null;
            var GD, LD, SD = [];
            if (Array.isArray(eD)) {
              var fD = zD(eD, 2);
              GD = fD[0], LD = fD[1]
            } else GD = LD = eD;
            if ("vertical" === FD) {
              var nD = hD.scale,
                qD = dD + JD,
                ID = qD + uD,
                cD = qD - uD,
                CD = nD(tD - GD),
                ZD = nD(tD + LD);
              SD.push({
                x1: ZD,
                y1: ID,
                x2: ZD,
                y2: cD
              }), SD.push({
                x1: CD,
                y1: qD,
                x2: ZD,
                y2: qD
              }), SD.push({
                x1: CD,
                y1: ID,
                x2: CD,
                y2: cD
              })
            } else if ("horizontal" === FD) {
              var VD = rD.scale,
                bD = xD + JD,
                TD = bD - uD,
                iD = bD + uD,
                mD = VD(tD - GD),
                KD = VD(tD + LD);
              SD.push({
                x1: TD,
                y1: KD,
                x2: iD,
                y2: KD
              }), SD.push({
                x1: bD,
                y1: mD,
                x2: bD,
                y2: KD
              }), SD.push({
                x1: TD,
                y1: mD,
                x2: iD,
                y2: mD
              })
            }
            return kD.createElement(UD.e, pD({
              className: "recharts-errorBar",
              key: "bar-".concat(SD.map((function(DD) {
                return "".concat(DD.x1, "-").concat(DD.x2, "-").concat(DD.y1, "-").concat(DD.y2)
              })))
            }, BD), SD.map((function(DD) {
              return kD.createElement("line", pD({}, DD, {
                key: "line-".concat(DD.x1, "-").concat(DD.x2, "-").concat(DD.y1, "-").concat(DD.y2)
              }))
            })))
          }));
          return kD.createElement(UD.e, {
            className: "recharts-errorBars"
          }, LD)
        }
      }]) && eD(FD.prototype, uD), jD && eD(FD, jD), Object.defineProperty(FD, "prototype", {
        writable: !1
      }), FD;
      var FD, uD, jD
    }(kD.Component);
    BD(SD, "defaultProps", {
      stroke: "black",
      strokeWidth: 1.5,
      width: 5,
      offset: 0,
      layout: "horizontal"
    }), BD(SD, "displayName", "ErrorBar")
  },
  9130: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => ND
    });
    var kD = FD(66),
      sD = FD(8840),
      UD = FD(8038),
      xD = FD.n(UD),
      dD = FD(8183),
      uD = FD.n(dD),
      pD = FD(8937),
      zD = FD.n(pD),
      jD = FD(7824),
      tD = FD(9119),
      eD = FD(8833),
      yD = FD(8700),
      hD = FD(9032),
      rD = FD(8947),
      GD = FD(7928),
      BD = FD(8195),
      LD = FD(8711),
      SD = FD(8861),
      fD = ["type", "layout", "connectNulls", "ref"],
      nD = ["key"];

    function qD(DD) {
      return qD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, qD(DD)
    }

    function ID(DD, JD) {
      if (null == DD) return {};
      var FD, kD, sD = function(DD, JD) {
        if (null == DD) return {};
        var FD = {};
        for (var kD in DD)
          if (Object.prototype.hasOwnProperty.call(DD, kD)) {
            if (JD.indexOf(kD) >= 0) continue;
            FD[kD] = DD[kD]
          } return FD
      }(DD, JD);
      if (Object.getOwnPropertySymbols) {
        var UD = Object.getOwnPropertySymbols(DD);
        for (kD = 0; kD < UD.length; kD++) FD = UD[kD], JD.indexOf(FD) >= 0 || Object.prototype.propertyIsEnumerable.call(DD, FD) && (sD[FD] = DD[FD])
      }
      return sD
    }

    function cD() {
      return cD = Object.assign ? Object.assign.bind() : function(DD) {
        for (var JD = 1; JD < arguments.length; JD++) {
          var FD = arguments[JD];
          for (var kD in FD) Object.prototype.hasOwnProperty.call(FD, kD) && (DD[kD] = FD[kD])
        }
        return DD
      }, cD.apply(this, arguments)
    }

    function CD(DD, JD) {
      var FD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var kD = Object.getOwnPropertySymbols(DD);
        JD && (kD = kD.filter((function(JD) {
          return Object.getOwnPropertyDescriptor(DD, JD).enumerable
        }))), FD.push.apply(FD, kD)
      }
      return FD
    }

    function ZD(DD) {
      for (var JD = 1; JD < arguments.length; JD++) {
        var FD = null != arguments[JD] ? arguments[JD] : {};
        JD % 2 ? CD(Object(FD), !0).forEach((function(JD) {
          YD(DD, JD, FD[JD])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(FD)) : CD(Object(FD)).forEach((function(JD) {
          Object.defineProperty(DD, JD, Object.getOwnPropertyDescriptor(FD, JD))
        }))
      }
      return DD
    }

    function VD(DD) {
      return function(DD) {
        if (Array.isArray(DD)) return bD(DD)
      }(DD) || function(DD) {
        if ("undefined" !== typeof Symbol && null != DD[Symbol.iterator] || null != DD["@@iterator"]) return Array.from(DD)
      }(DD) || function(DD, JD) {
        if (!DD) return;
        if ("string" === typeof DD) return bD(DD, JD);
        var FD = Object.prototype.toString.call(DD).slice(8, -1);
        "Object" === FD && DD.constructor && (FD = DD.constructor.name);
        if ("Map" === FD || "Set" === FD) return Array.from(DD);
        if ("Arguments" === FD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FD)) return bD(DD, JD)
      }(DD) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function bD(DD, JD) {
      (null == JD || JD > DD.length) && (JD = DD.length);
      for (var FD = 0, kD = new Array(JD); FD < JD; FD++) kD[FD] = DD[FD];
      return kD
    }

    function TD(DD, JD) {
      for (var FD = 0; FD < JD.length; FD++) {
        var kD = JD[FD];
        kD.enumerable = kD.enumerable || !1, kD.configurable = !0, "value" in kD && (kD.writable = !0), Object.defineProperty(DD, MD(kD.key), kD)
      }
    }

    function iD(DD, JD, FD) {
      return JD = KD(JD),
        function(DD, JD) {
          if (JD && ("object" === qD(JD) || "function" === typeof JD)) return JD;
          if (void 0 !== JD) throw new TypeError("Derived constructors may only return object or undefined");
          return function(DD) {
            if (void 0 === DD) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return DD
          }(DD)
        }(DD, mD() ? Reflect.construct(JD, FD || [], KD(DD).constructor) : JD.apply(DD, FD))
    }

    function mD() {
      try {
        var DD = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (DD) {}
      return (mD = function() {
        return !!DD
      })()
    }

    function KD(DD) {
      return KD = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(DD) {
        return DD.__proto__ || Object.getPrototypeOf(DD)
      }, KD(DD)
    }

    function ED(DD, JD) {
      return ED = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(DD, JD) {
        return DD.__proto__ = JD, DD
      }, ED(DD, JD)
    }

    function YD(DD, JD, FD) {
      return (JD = MD(JD)) in DD ? Object.defineProperty(DD, JD, {
        value: FD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[JD] = FD, DD
    }

    function MD(DD) {
      var JD = function(DD, JD) {
        if ("object" != qD(DD) || !DD) return DD;
        var FD = DD[Symbol.toPrimitive];
        if (void 0 !== FD) {
          var kD = FD.call(DD, JD || "default");
          if ("object" != qD(kD)) return kD;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === JD ? String : Number)(DD)
      }(DD, "string");
      return "symbol" == qD(JD) ? JD : JD + ""
    }
    var ND = function(DD) {
      function JD() {
        var DD;
        ! function(DD, JD) {
          if (!(DD instanceof JD)) throw new TypeError("Cannot call a class as a function")
        }(this, JD);
        for (var FD = arguments.length, kD = new Array(FD), sD = 0; sD < FD; sD++) kD[sD] = arguments[sD];
        return YD(DD = iD(this, JD, [].concat(kD)), "state", {
          isAnimationFinished: !0,
          totalLength: 0
        }), YD(DD, "generateSimpleStrokeDasharray", (function(DD, JD) {
          return "".concat(JD, "px ").concat(DD - JD, "px")
        })), YD(DD, "getStrokeDasharray", (function(FD, kD, sD) {
          var UD = sD.reduce((function(DD, JD) {
            return DD + JD
          }));
          if (!UD) return DD.generateSimpleStrokeDasharray(kD, FD);
          for (var xD = Math.floor(FD / UD), dD = FD % UD, uD = kD - FD, pD = [], zD = 0, jD = 0; zD < sD.length; jD += sD[zD], ++zD)
            if (jD + sD[zD] > dD) {
              pD = [].concat(VD(sD.slice(0, zD)), [dD - jD]);
              break
            } var tD = pD.length % 2 === 0 ? [0, uD] : [uD];
          return [].concat(VD(JD.repeat(sD, xD)), VD(pD), tD).map((function(DD) {
            return "".concat(DD, "px")
          })).join(", ")
        })), YD(DD, "id", (0, GD.J)("recharts-line-")), YD(DD, "pathRef", (function(JD) {
          DD.mainCurve = JD
        })), YD(DD, "handleAnimationEnd", (function() {
          DD.setState({
            isAnimationFinished: !0
          }), DD.props.onAnimationEnd && DD.props.onAnimationEnd()
        })), YD(DD, "handleAnimationStart", (function() {
          DD.setState({
            isAnimationFinished: !1
          }), DD.props.onAnimationStart && DD.props.onAnimationStart()
        })), DD
      }
      return function(DD, JD) {
        if ("function" !== typeof JD && null !== JD) throw new TypeError("Super expression must either be null or a function");
        DD.prototype = Object.create(JD && JD.prototype, {
          constructor: {
            value: DD,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(DD, "prototype", {
          writable: !1
        }), JD && ED(DD, JD)
      }(JD, DD), FD = JD, UD = [{
        key: "componentDidMount",
        value: function() {
          if (this.props.isAnimationActive) {
            var DD = this.getTotalLength();
            this.setState({
              totalLength: DD
            })
          }
        }
      }, {
        key: "componentDidUpdate",
        value: function() {
          if (this.props.isAnimationActive) {
            var DD = this.getTotalLength();
            DD !== this.state.totalLength && this.setState({
              totalLength: DD
            })
          }
        }
      }, {
        key: "getTotalLength",
        value: function() {
          var DD = this.mainCurve;
          try {
            return DD && DD.getTotalLength && DD.getTotalLength() || 0
          } catch (JD) {
            return 0
          }
        }
      }, {
        key: "renderErrorBar",
        value: function(DD, JD) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var FD = this.props,
            sD = FD.points,
            UD = FD.xAxis,
            xD = FD.yAxis,
            dD = FD.layout,
            uD = FD.children,
            pD = (0, BD.h)(uD, rD.d);
          if (!pD) return null;
          var zD = function(DD, JD) {
              return {
                x: DD.x,
                y: DD.y,
                value: DD.value,
                errorVal: (0, SD.fb)(DD.payload, JD)
              }
            },
            jD = {
              clipPath: DD ? "url(#clipPath-".concat(JD, ")") : null
            };
          return kD.createElement(yD.e, jD, pD.map((function(DD) {
            return kD.cloneElement(DD, {
              key: "bar-".concat(DD.props.dataKey),
              data: sD,
              xAxis: UD,
              yAxis: xD,
              layout: dD,
              dataPointFormatter: zD
            })
          })))
        }
      }, {
        key: "renderDots",
        value: function(DD, FD, sD) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var UD = this.props,
            xD = UD.dot,
            dD = UD.points,
            uD = UD.dataKey,
            pD = (0, BD.e)(this.props, !1),
            zD = (0, BD.e)(xD, !0),
            jD = dD.map((function(DD, FD) {
              var kD = ZD(ZD(ZD({
                key: "dot-".concat(FD),
                r: 3
              }, pD), zD), {}, {
                index: FD,
                cx: DD.x,
                cy: DD.y,
                value: DD.value,
                dataKey: uD,
                payload: DD.payload,
                points: dD
              });
              return JD.renderDotItem(xD, kD)
            })),
            tD = {
              clipPath: DD ? "url(#clipPath-".concat(FD ? "" : "dots-").concat(sD, ")") : null
            };
          return kD.createElement(yD.e, cD({
            className: "recharts-line-dots",
            key: "dots"
          }, tD), jD)
        }
      }, {
        key: "renderCurveStatically",
        value: function(DD, JD, FD, sD) {
          var UD = this.props,
            xD = UD.type,
            dD = UD.layout,
            uD = UD.connectNulls,
            pD = (UD.ref, ID(UD, fD)),
            zD = ZD(ZD(ZD({}, (0, BD.e)(pD, !0)), {}, {
              fill: "none",
              className: "recharts-line-curve",
              clipPath: JD ? "url(#clipPath-".concat(FD, ")") : null,
              points: DD
            }, sD), {}, {
              type: xD,
              layout: dD,
              connectNulls: uD
            });
          return kD.createElement(tD.b, cD({}, zD, {
            pathRef: this.pathRef
          }))
        }
      }, {
        key: "renderCurveWithAnimation",
        value: function(DD, JD) {
          var FD = this,
            UD = this.props,
            xD = UD.points,
            dD = UD.strokeDasharray,
            uD = UD.isAnimationActive,
            pD = UD.animationBegin,
            zD = UD.animationDuration,
            jD = UD.animationEasing,
            tD = UD.animationId,
            eD = UD.animateNewValues,
            yD = UD.width,
            hD = UD.height,
            rD = this.state,
            BD = rD.prevPoints,
            LD = rD.totalLength;
          return kD.createElement(sD.d, {
            Zj: pD,
            duration: zD,
            isActive: uD,
            easing: jD,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "line-".concat(tD),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(kD) {
            var sD = kD.t;
            if (BD) {
              var UD = BD.length / xD.length,
                uD = xD.map((function(DD, JD) {
                  var FD = Math.floor(JD * UD);
                  if (BD[FD]) {
                    var kD = BD[FD],
                      xD = (0, GD.s)(kD.x, DD.x),
                      dD = (0, GD.s)(kD.y, DD.y);
                    return ZD(ZD({}, DD), {}, {
                      x: xD(sD),
                      y: dD(sD)
                    })
                  }
                  if (eD) {
                    var uD = (0, GD.s)(2 * yD, DD.x),
                      pD = (0, GD.s)(hD / 2, DD.y);
                    return ZD(ZD({}, DD), {}, {
                      x: uD(sD),
                      y: pD(sD)
                    })
                  }
                  return ZD(ZD({}, DD), {}, {
                    x: DD.x,
                    y: DD.y
                  })
                }));
              return FD.renderCurveStatically(uD, DD, JD)
            }
            var pD, zD = (0, GD.s)(0, LD)(sD);
            if (dD) {
              var jD = "".concat(dD).split(/[,\s]+/gim).map((function(DD) {
                return parseFloat(DD)
              }));
              pD = FD.getStrokeDasharray(zD, LD, jD)
            } else pD = FD.generateSimpleStrokeDasharray(LD, zD);
            return FD.renderCurveStatically(xD, DD, JD, {
              strokeDasharray: pD
            })
          }))
        }
      }, {
        key: "renderCurve",
        value: function(DD, JD) {
          var FD = this.props,
            kD = FD.points,
            sD = FD.isAnimationActive,
            UD = this.state,
            xD = UD.prevPoints,
            dD = UD.totalLength;
          return sD && kD && kD.length && (!xD && dD > 0 || !zD()(xD, kD)) ? this.renderCurveWithAnimation(DD, JD) : this.renderCurveStatically(kD, DD, JD)
        }
      }, {
        key: "render",
        value: function() {
          var DD, JD = this.props,
            FD = JD.hide,
            sD = JD.dot,
            UD = JD.points,
            xD = JD.className,
            dD = JD.xAxis,
            pD = JD.yAxis,
            zD = JD.top,
            tD = JD.left,
            eD = JD.width,
            rD = JD.height,
            GD = JD.isAnimationActive,
            LD = JD.id;
          if (FD || !UD || !UD.length) return null;
          var SD = this.state.isAnimationFinished,
            fD = 1 === UD.length,
            nD = (0, jD.b)("recharts-line", xD),
            qD = dD && dD.allowDataOverflow,
            ID = pD && pD.allowDataOverflow,
            cD = qD || ID,
            CD = uD()(LD) ? this.id : LD,
            ZD = null !== (DD = (0, BD.e)(sD, !1)) && void 0 !== DD ? DD : {
              r: 3,
              strokeWidth: 2
            },
            VD = ZD.r,
            bD = void 0 === VD ? 3 : VD,
            TD = ZD.strokeWidth,
            iD = void 0 === TD ? 2 : TD,
            mD = ((0, BD.r)(sD) ? sD : {}).clipDot,
            KD = void 0 === mD || mD,
            ED = 2 * bD + iD;
          return kD.createElement(yD.e, {
            className: nD
          }, qD || ID ? kD.createElement("defs", null, kD.createElement("clipPath", {
            id: "clipPath-".concat(CD)
          }, kD.createElement("rect", {
            x: qD ? tD : tD - eD / 2,
            y: ID ? zD : zD - rD / 2,
            width: qD ? eD : 2 * eD,
            height: ID ? rD : 2 * rD
          })), !KD && kD.createElement("clipPath", {
            id: "clipPath-dots-".concat(CD)
          }, kD.createElement("rect", {
            x: tD - ED / 2,
            y: zD - ED / 2,
            width: eD + ED,
            height: rD + ED
          }))) : null, !fD && this.renderCurve(cD, CD), this.renderErrorBar(cD, CD), (fD || sD) && this.renderDots(cD, KD, CD), (!GD || SD) && hD.c.renderCallByParent(this.props, UD))
        }
      }], dD = [{
        key: "getDerivedStateFromProps",
        value: function(DD, JD) {
          return DD.animationId !== JD.prevAnimationId ? {
            prevAnimationId: DD.animationId,
            curPoints: DD.points,
            prevPoints: JD.curPoints
          } : DD.points !== JD.curPoints ? {
            curPoints: DD.points
          } : null
        }
      }, {
        key: "repeat",
        value: function(DD, JD) {
          for (var FD = DD.length % 2 !== 0 ? [].concat(VD(DD), [0]) : DD, kD = [], sD = 0; sD < JD; ++sD) kD = [].concat(VD(kD), VD(FD));
          return kD
        }
      }, {
        key: "renderDotItem",
        value: function(DD, JD) {
          var FD;
          if (kD.isValidElement(DD)) FD = kD.cloneElement(DD, JD);
          else if (xD()(DD)) FD = DD(JD);
          else {
            var sD = JD.key,
              UD = ID(JD, nD),
              dD = (0, jD.b)("recharts-line-dot", "boolean" !== typeof DD ? DD.className : "");
            FD = kD.createElement(eD.e, cD({
              key: sD
            }, UD, {
              className: dD
            }))
          }
          return FD
        }
      }], UD && TD(FD.prototype, UD), dD && TD(FD, dD), Object.defineProperty(FD, "prototype", {
        writable: !1
      }), FD;
      var FD, UD, dD
    }(kD.PureComponent);
    YD(ND, "displayName", "Line"), YD(ND, "defaultProps", {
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
      isAnimationActive: !LD.c.isSsr,
      animateNewValues: !0,
      animationBegin: 0,
      animationDuration: 1500,
      animationEasing: "ease",
      hide: !1,
      label: !1
    }), YD(ND, "getComposedData", (function(DD) {
      var JD = DD.props,
        FD = DD.xAxis,
        kD = DD.yAxis,
        sD = DD.xAxisTicks,
        UD = DD.yAxisTicks,
        xD = DD.dataKey,
        dD = DD.bandSize,
        pD = DD.displayedData,
        zD = DD.offset,
        jD = JD.layout;
      return ZD({
        points: pD.map((function(DD, JD) {
          var pD = (0, SD.fb)(DD, xD);
          return "horizontal" === jD ? {
            x: (0, SD.F)({
              axis: FD,
              ticks: sD,
              bandSize: dD,
              entry: DD,
              index: JD
            }),
            y: uD()(pD) ? null : kD.scale(pD),
            value: pD,
            payload: DD
          } : {
            x: uD()(pD) ? null : FD.scale(pD),
            y: (0, SD.F)({
              axis: kD,
              ticks: UD,
              bandSize: dD,
              entry: DD,
              index: JD
            }),
            value: pD,
            payload: DD
          }
        })),
        layout: jD
      }, zD)
    }))
  },
  9074: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => iD
    });
    var kD = FD(66),
      sD = FD(8038),
      UD = FD.n(sD),
      xD = FD(9078),
      dD = FD.n(xD),
      uD = FD(7824),
      pD = FD(8700),
      zD = FD(8959),
      jD = FD(8973),
      tD = FD(7928),
      eD = FD(8979),
      yD = FD(8189),
      hD = FD(8195),
      rD = FD(9085);

    function GD(DD) {
      return GD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, GD(DD)
    }

    function BD(DD, JD) {
      for (var FD = 0; FD < JD.length; FD++) {
        var kD = JD[FD];
        kD.enumerable = kD.enumerable || !1, kD.configurable = !0, "value" in kD && (kD.writable = !0), Object.defineProperty(DD, CD(kD.key), kD)
      }
    }

    function LD(DD, JD, FD) {
      return JD = fD(JD),
        function(DD, JD) {
          if (JD && ("object" === GD(JD) || "function" === typeof JD)) return JD;
          if (void 0 !== JD) throw new TypeError("Derived constructors may only return object or undefined");
          return function(DD) {
            if (void 0 === DD) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return DD
          }(DD)
        }(DD, SD() ? Reflect.construct(JD, FD || [], fD(DD).constructor) : JD.apply(DD, FD))
    }

    function SD() {
      try {
        var DD = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (DD) {}
      return (SD = function() {
        return !!DD
      })()
    }

    function fD(DD) {
      return fD = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(DD) {
        return DD.__proto__ || Object.getPrototypeOf(DD)
      }, fD(DD)
    }

    function nD(DD, JD) {
      return nD = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(DD, JD) {
        return DD.__proto__ = JD, DD
      }, nD(DD, JD)
    }

    function qD(DD, JD) {
      var FD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var kD = Object.getOwnPropertySymbols(DD);
        JD && (kD = kD.filter((function(JD) {
          return Object.getOwnPropertyDescriptor(DD, JD).enumerable
        }))), FD.push.apply(FD, kD)
      }
      return FD
    }

    function ID(DD) {
      for (var JD = 1; JD < arguments.length; JD++) {
        var FD = null != arguments[JD] ? arguments[JD] : {};
        JD % 2 ? qD(Object(FD), !0).forEach((function(JD) {
          cD(DD, JD, FD[JD])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(FD)) : qD(Object(FD)).forEach((function(JD) {
          Object.defineProperty(DD, JD, Object.getOwnPropertyDescriptor(FD, JD))
        }))
      }
      return DD
    }

    function cD(DD, JD, FD) {
      return (JD = CD(JD)) in DD ? Object.defineProperty(DD, JD, {
        value: FD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[JD] = FD, DD
    }

    function CD(DD) {
      var JD = function(DD, JD) {
        if ("object" != GD(DD) || !DD) return DD;
        var FD = DD[Symbol.toPrimitive];
        if (void 0 !== FD) {
          var kD = FD.call(DD, JD || "default");
          if ("object" != GD(kD)) return kD;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === JD ? String : Number)(DD)
      }(DD, "string");
      return "symbol" == GD(JD) ? JD : JD + ""
    }

    function ZD(DD, JD) {
      return function(DD) {
        if (Array.isArray(DD)) return DD
      }(DD) || function(DD, JD) {
        var FD = null == DD ? null : "undefined" != typeof Symbol && DD[Symbol.iterator] || DD["@@iterator"];
        if (null != FD) {
          var kD, sD, UD, xD, dD = [],
            uD = !0,
            pD = !1;
          try {
            if (UD = (FD = FD.call(DD)).next, 0 === JD) {
              if (Object(FD) !== FD) return;
              uD = !1
            } else
              for (; !(uD = (kD = UD.call(FD)).done) && (dD.push(kD.value), dD.length !== JD); uD = !0);
          } catch (DD) {
            pD = !0, sD = DD
          } finally {
            try {
              if (!uD && null != FD.return && (xD = FD.return(), Object(xD) !== xD)) return
            } finally {
              if (pD) throw sD
            }
          }
          return dD
        }
      }(DD, JD) || function(DD, JD) {
        if (!DD) return;
        if ("string" === typeof DD) return VD(DD, JD);
        var FD = Object.prototype.toString.call(DD).slice(8, -1);
        "Object" === FD && DD.constructor && (FD = DD.constructor.name);
        if ("Map" === FD || "Set" === FD) return Array.from(DD);
        if ("Arguments" === FD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FD)) return VD(DD, JD)
      }(DD, JD) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function VD(DD, JD) {
      (null == JD || JD > DD.length) && (JD = DD.length);
      for (var FD = 0, kD = new Array(JD); FD < JD; FD++) kD[FD] = DD[FD];
      return kD
    }

    function bD() {
      return bD = Object.assign ? Object.assign.bind() : function(DD) {
        for (var JD = 1; JD < arguments.length; JD++) {
          var FD = arguments[JD];
          for (var kD in FD) Object.prototype.hasOwnProperty.call(FD, kD) && (DD[kD] = FD[kD])
        }
        return DD
      }, bD.apply(this, arguments)
    }

    function TD(DD) {
      var JD = DD.x,
        FD = DD.y,
        sD = DD.segment,
        xD = DD.xAxisId,
        GD = DD.yAxisId,
        BD = DD.shape,
        LD = DD.className,
        SD = DD.alwaysShow,
        fD = (0, rD.j)(),
        nD = (0, rD.q)(xD),
        qD = (0, rD.s)(GD),
        cD = (0, rD.o)();
      if (!fD || !cD) return null;
      (0, yD.c)(void 0 === SD, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.');
      var CD = function(DD, JD, FD, kD, sD, UD, xD, uD, pD) {
        var zD = sD.x,
          tD = sD.y,
          eD = sD.width,
          yD = sD.height;
        if (FD) {
          var hD = pD.y,
            rD = DD.y.apply(hD, {
              position: UD
            });
          if ((0, jD.e)(pD, "discard") && !DD.y.isInRange(rD)) return null;
          var GD = [{
            x: zD + eD,
            y: rD
          }, {
            x: zD,
            y: rD
          }];
          return "left" === uD ? GD.reverse() : GD
        }
        if (JD) {
          var BD = pD.x,
            LD = DD.x.apply(BD, {
              position: UD
            });
          if ((0, jD.e)(pD, "discard") && !DD.x.isInRange(LD)) return null;
          var SD = [{
            x: LD,
            y: tD + yD
          }, {
            x: LD,
            y: tD
          }];
          return "top" === xD ? SD.reverse() : SD
        }
        if (kD) {
          var fD = pD.segment.map((function(JD) {
            return DD.apply(JD, {
              position: UD
            })
          }));
          return (0, jD.e)(pD, "discard") && dD()(fD, (function(JD) {
            return !DD.isInRange(JD)
          })) ? null : fD
        }
        return null
      }((0, eD.e)({
        x: nD.scale,
        y: qD.scale
      }), (0, tD.y)(JD), (0, tD.y)(FD), sD && 2 === sD.length, cD, DD.position, nD.orientation, qD.orientation, DD);
      if (!CD) return null;
      var VD = ZD(CD, 2),
        TD = VD[0],
        iD = TD.x,
        mD = TD.y,
        KD = VD[1],
        ED = KD.x,
        YD = KD.y,
        MD = ID(ID({
          clipPath: (0, jD.e)(DD, "hidden") ? "url(#".concat(fD, ")") : void 0
        }, (0, hD.e)(DD, !0)), {}, {
          x1: iD,
          y1: mD,
          x2: ED,
          y2: YD
        });
      return kD.createElement(pD.e, {
        className: (0, uD.b)("recharts-reference-line", LD)
      }, function(DD, JD) {
        return kD.isValidElement(DD) ? kD.cloneElement(DD, JD) : UD()(DD) ? DD(JD) : kD.createElement("line", bD({}, JD, {
          className: "recharts-reference-line-line"
        }))
      }(BD, MD), zD.b.renderCallByParent(DD, (0, eD.m)({
        x1: iD,
        y1: mD,
        x2: ED,
        y2: YD
      })))
    }
    var iD = function(DD) {
      function JD() {
        return function(DD, JD) {
          if (!(DD instanceof JD)) throw new TypeError("Cannot call a class as a function")
        }(this, JD), LD(this, JD, arguments)
      }
      return function(DD, JD) {
        if ("function" !== typeof JD && null !== JD) throw new TypeError("Super expression must either be null or a function");
        DD.prototype = Object.create(JD && JD.prototype, {
          constructor: {
            value: DD,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(DD, "prototype", {
          writable: !1
        }), JD && nD(DD, JD)
      }(JD, DD), FD = JD, (sD = [{
        key: "render",
        value: function() {
          return kD.createElement(TD, this.props)
        }
      }]) && BD(FD.prototype, sD), UD && BD(FD, UD), Object.defineProperty(FD, "prototype", {
        writable: !1
      }), FD;
      var FD, sD, UD
    }(kD.Component);
    cD(iD, "displayName", "ReferenceLine"), cD(iD, "defaultProps", {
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
  9137: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => BD
    });
    var kD = FD(66),
      sD = FD(7824),
      UD = FD(9085),
      xD = FD(9146),
      dD = FD(8861);

    function uD(DD) {
      return uD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, uD(DD)
    }

    function pD(DD, JD) {
      for (var FD = 0; FD < JD.length; FD++) {
        var kD = JD[FD];
        kD.enumerable = kD.enumerable || !1, kD.configurable = !0, "value" in kD && (kD.writable = !0), Object.defineProperty(DD, hD(kD.key), kD)
      }
    }

    function zD(DD, JD, FD) {
      return JD = tD(JD),
        function(DD, JD) {
          if (JD && ("object" === uD(JD) || "function" === typeof JD)) return JD;
          if (void 0 !== JD) throw new TypeError("Derived constructors may only return object or undefined");
          return function(DD) {
            if (void 0 === DD) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return DD
          }(DD)
        }(DD, jD() ? Reflect.construct(JD, FD || [], tD(DD).constructor) : JD.apply(DD, FD))
    }

    function jD() {
      try {
        var DD = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (DD) {}
      return (jD = function() {
        return !!DD
      })()
    }

    function tD(DD) {
      return tD = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(DD) {
        return DD.__proto__ || Object.getPrototypeOf(DD)
      }, tD(DD)
    }

    function eD(DD, JD) {
      return eD = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(DD, JD) {
        return DD.__proto__ = JD, DD
      }, eD(DD, JD)
    }

    function yD(DD, JD, FD) {
      return (JD = hD(JD)) in DD ? Object.defineProperty(DD, JD, {
        value: FD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[JD] = FD, DD
    }

    function hD(DD) {
      var JD = function(DD, JD) {
        if ("object" != uD(DD) || !DD) return DD;
        var FD = DD[Symbol.toPrimitive];
        if (void 0 !== FD) {
          var kD = FD.call(DD, JD || "default");
          if ("object" != uD(kD)) return kD;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === JD ? String : Number)(DD)
      }(DD, "string");
      return "symbol" == uD(JD) ? JD : JD + ""
    }

    function rD() {
      return rD = Object.assign ? Object.assign.bind() : function(DD) {
        for (var JD = 1; JD < arguments.length; JD++) {
          var FD = arguments[JD];
          for (var kD in FD) Object.prototype.hasOwnProperty.call(FD, kD) && (DD[kD] = FD[kD])
        }
        return DD
      }, rD.apply(this, arguments)
    }

    function GD(DD) {
      var JD = DD.xAxisId,
        FD = (0, UD.h)(),
        uD = (0, UD.f)(),
        pD = (0, UD.q)(JD);
      return null == pD ? null : kD.createElement(xD.b, rD({}, pD, {
        className: (0, sD.b)("recharts-".concat(pD.axisType, " ").concat(pD.axisType), pD.className),
        viewBox: {
          x: 0,
          y: 0,
          width: FD,
          height: uD
        },
        ticksGenerator: function(DD) {
          return (0, dD.X)(DD, !0)
        }
      }))
    }
    var BD = function(DD) {
      function JD() {
        return function(DD, JD) {
          if (!(DD instanceof JD)) throw new TypeError("Cannot call a class as a function")
        }(this, JD), zD(this, JD, arguments)
      }
      return function(DD, JD) {
        if ("function" !== typeof JD && null !== JD) throw new TypeError("Super expression must either be null or a function");
        DD.prototype = Object.create(JD && JD.prototype, {
          constructor: {
            value: DD,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(DD, "prototype", {
          writable: !1
        }), JD && eD(DD, JD)
      }(JD, DD), FD = JD, (sD = [{
        key: "render",
        value: function() {
          return kD.createElement(GD, this.props)
        }
      }]) && pD(FD.prototype, sD), UD && pD(FD, UD), Object.defineProperty(FD, "prototype", {
        writable: !1
      }), FD;
      var FD, sD, UD
    }(kD.Component);
    yD(BD, "displayName", "XAxis"), yD(BD, "defaultProps", {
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
  9163: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => BD
    });
    var kD = FD(66),
      sD = FD(7824),
      UD = FD(9085),
      xD = FD(9146),
      dD = FD(8861);

    function uD(DD) {
      return uD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, uD(DD)
    }

    function pD(DD, JD) {
      for (var FD = 0; FD < JD.length; FD++) {
        var kD = JD[FD];
        kD.enumerable = kD.enumerable || !1, kD.configurable = !0, "value" in kD && (kD.writable = !0), Object.defineProperty(DD, hD(kD.key), kD)
      }
    }

    function zD(DD, JD, FD) {
      return JD = tD(JD),
        function(DD, JD) {
          if (JD && ("object" === uD(JD) || "function" === typeof JD)) return JD;
          if (void 0 !== JD) throw new TypeError("Derived constructors may only return object or undefined");
          return function(DD) {
            if (void 0 === DD) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return DD
          }(DD)
        }(DD, jD() ? Reflect.construct(JD, FD || [], tD(DD).constructor) : JD.apply(DD, FD))
    }

    function jD() {
      try {
        var DD = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (DD) {}
      return (jD = function() {
        return !!DD
      })()
    }

    function tD(DD) {
      return tD = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(DD) {
        return DD.__proto__ || Object.getPrototypeOf(DD)
      }, tD(DD)
    }

    function eD(DD, JD) {
      return eD = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(DD, JD) {
        return DD.__proto__ = JD, DD
      }, eD(DD, JD)
    }

    function yD(DD, JD, FD) {
      return (JD = hD(JD)) in DD ? Object.defineProperty(DD, JD, {
        value: FD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[JD] = FD, DD
    }

    function hD(DD) {
      var JD = function(DD, JD) {
        if ("object" != uD(DD) || !DD) return DD;
        var FD = DD[Symbol.toPrimitive];
        if (void 0 !== FD) {
          var kD = FD.call(DD, JD || "default");
          if ("object" != uD(kD)) return kD;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === JD ? String : Number)(DD)
      }(DD, "string");
      return "symbol" == uD(JD) ? JD : JD + ""
    }

    function rD() {
      return rD = Object.assign ? Object.assign.bind() : function(DD) {
        for (var JD = 1; JD < arguments.length; JD++) {
          var FD = arguments[JD];
          for (var kD in FD) Object.prototype.hasOwnProperty.call(FD, kD) && (DD[kD] = FD[kD])
        }
        return DD
      }, rD.apply(this, arguments)
    }
    var GD = function(DD) {
        var JD = DD.yAxisId,
          FD = (0, UD.h)(),
          uD = (0, UD.f)(),
          pD = (0, UD.s)(JD);
        return null == pD ? null : kD.createElement(xD.b, rD({}, pD, {
          className: (0, sD.b)("recharts-".concat(pD.axisType, " ").concat(pD.axisType), pD.className),
          viewBox: {
            x: 0,
            y: 0,
            width: FD,
            height: uD
          },
          ticksGenerator: function(DD) {
            return (0, dD.X)(DD, !0)
          }
        }))
      },
      BD = function(DD) {
        function JD() {
          return function(DD, JD) {
            if (!(DD instanceof JD)) throw new TypeError("Cannot call a class as a function")
          }(this, JD), zD(this, JD, arguments)
        }
        return function(DD, JD) {
          if ("function" !== typeof JD && null !== JD) throw new TypeError("Super expression must either be null or a function");
          DD.prototype = Object.create(JD && JD.prototype, {
            constructor: {
              value: DD,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(DD, "prototype", {
            writable: !1
          }), JD && eD(DD, JD)
        }(JD, DD), FD = JD, (sD = [{
          key: "render",
          value: function() {
            return kD.createElement(GD, this.props)
          }
        }]) && pD(FD.prototype, sD), UD && pD(FD, UD), Object.defineProperty(FD, "prototype", {
          writable: !1
        }), FD;
        var FD, sD, UD
      }(kD.Component);
    yD(BD, "displayName", "YAxis"), yD(BD, "defaultProps", {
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
  9155: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => hD
    });
    var kD = FD(8038),
      sD = FD.n(kD),
      UD = FD(7928),
      xD = FD(8855),
      dD = FD(8711),
      uD = FD(8979);

    function pD(DD, JD, FD) {
      if (JD < 1) return [];
      if (1 === JD && void 0 === FD) return DD;
      for (var kD = [], sD = 0; sD < DD.length; sD += JD) {
        if (void 0 !== FD && !0 !== FD(DD[sD])) return;
        kD.push(DD[sD])
      }
      return kD
    }

    function zD(DD, JD, FD, kD, sD) {
      if (DD * JD < DD * kD || DD * JD > DD * sD) return !1;
      var UD = FD();
      return DD * (JD - DD * UD / 2 - kD) >= 0 && DD * (JD + DD * UD / 2 - sD) <= 0
    }

    function jD(DD) {
      return jD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, jD(DD)
    }

    function tD(DD, JD) {
      var FD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var kD = Object.getOwnPropertySymbols(DD);
        JD && (kD = kD.filter((function(JD) {
          return Object.getOwnPropertyDescriptor(DD, JD).enumerable
        }))), FD.push.apply(FD, kD)
      }
      return FD
    }

    function eD(DD) {
      for (var JD = 1; JD < arguments.length; JD++) {
        var FD = null != arguments[JD] ? arguments[JD] : {};
        JD % 2 ? tD(Object(FD), !0).forEach((function(JD) {
          yD(DD, JD, FD[JD])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(FD)) : tD(Object(FD)).forEach((function(JD) {
          Object.defineProperty(DD, JD, Object.getOwnPropertyDescriptor(FD, JD))
        }))
      }
      return DD
    }

    function yD(DD, JD, FD) {
      return (JD = function(DD) {
        var JD = function(DD, JD) {
          if ("object" != jD(DD) || !DD) return DD;
          var FD = DD[Symbol.toPrimitive];
          if (void 0 !== FD) {
            var kD = FD.call(DD, JD || "default");
            if ("object" != jD(kD)) return kD;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === JD ? String : Number)(DD)
        }(DD, "string");
        return "symbol" == jD(JD) ? JD : JD + ""
      }(JD)) in DD ? Object.defineProperty(DD, JD, {
        value: FD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[JD] = FD, DD
    }

    function hD(DD, JD, FD) {
      var kD = DD.Yj,
        jD = DD.ticks,
        tD = DD.viewBox,
        yD = DD.minTickGap,
        hD = DD.orientation,
        rD = DD.interval,
        GD = DD.tickFormatter,
        BD = DD.unit,
        LD = DD.angle;
      if (!jD || !jD.length || !kD) return [];
      if ((0, UD.A)(rD) || dD.c.isSsr) return function(DD, JD) {
        return pD(DD, JD + 1)
      }(jD, "number" === typeof rD && (0, UD.A)(rD) ? rD : 0);
      var SD = [],
        fD = "top" === hD || "bottom" === hD ? "width" : "height",
        nD = BD && "width" === fD ? (0, xD.h)(BD, {
          fontSize: JD,
          letterSpacing: FD
        }) : {
          width: 0,
          height: 0
        },
        qD = function(DD, kD) {
          var UD = sD()(GD) ? GD(DD.value, kD) : DD.value;
          return "width" === fD ? function(DD, JD, FD) {
            var kD = {
              width: DD.width + JD.width,
              height: DD.height + JD.height
            };
            return (0, uD.j)(kD, FD)
          }((0, xD.h)(UD, {
            fontSize: JD,
            letterSpacing: FD
          }), nD, LD) : (0, xD.h)(UD, {
            fontSize: JD,
            letterSpacing: FD
          })[fD]
        },
        ID = jD.length >= 2 ? (0, UD.F)(jD[1].coordinate - jD[0].coordinate) : 1,
        cD = function(DD, JD, FD) {
          var kD = "width" === FD,
            sD = DD.x,
            UD = DD.y,
            xD = DD.width,
            dD = DD.height;
          return 1 === JD ? {
            start: kD ? sD : UD,
            end: kD ? sD + xD : UD + dD
          } : {
            start: kD ? sD + xD : UD + dD,
            end: kD ? sD : UD
          }
        }(tD, ID, fD);
      return "equidistantPreserveStart" === rD ? function(DD, JD, FD, kD, sD) {
        for (var UD, xD = (kD || []).slice(), dD = JD.start, uD = JD.end, jD = 0, tD = 1, eD = dD, yD = function() {
            var JD = null === kD || void 0 === kD ? void 0 : kD[jD];
            if (void 0 === JD) return {
              v: pD(kD, tD)
            };
            var UD, xD = jD,
              yD = function() {
                return void 0 === UD && (UD = FD(JD, xD)), UD
              },
              hD = JD.coordinate,
              rD = 0 === jD || zD(DD, hD, yD, eD, uD);
            rD || (jD = 0, eD = dD, tD += 1), rD && (eD = hD + DD * (yD() / 2 + sD), jD += tD)
          }; tD <= xD.length;)
          if (UD = yD()) return UD.v;
        return []
      }(ID, cD, qD, jD, yD) : (SD = "preserveStart" === rD || "preserveStartEnd" === rD ? function(DD, JD, FD, kD, sD, UD) {
        var xD = (kD || []).slice(),
          dD = xD.length,
          uD = JD.start,
          pD = JD.end;
        if (UD) {
          var jD = kD[dD - 1],
            tD = FD(jD, dD - 1),
            yD = DD * (jD.coordinate + DD * tD / 2 - pD);
          xD[dD - 1] = jD = eD(eD({}, jD), {}, {
            tickCoord: yD > 0 ? jD.coordinate - yD * DD : jD.coordinate
          }), zD(DD, jD.tickCoord, (function() {
            return tD
          }), uD, pD) && (pD = jD.tickCoord - DD * (tD / 2 + sD), xD[dD - 1] = eD(eD({}, jD), {}, {
            isShow: !0
          }))
        }
        for (var hD = UD ? dD - 1 : dD, rD = function(JD) {
            var kD, UD = xD[JD],
              dD = function() {
                return void 0 === kD && (kD = FD(UD, JD)), kD
              };
            if (0 === JD) {
              var jD = DD * (UD.coordinate - DD * dD() / 2 - uD);
              xD[JD] = UD = eD(eD({}, UD), {}, {
                tickCoord: jD < 0 ? UD.coordinate - jD * DD : UD.coordinate
              })
            } else xD[JD] = UD = eD(eD({}, UD), {}, {
              tickCoord: UD.coordinate
            });
            zD(DD, UD.tickCoord, dD, uD, pD) && (uD = UD.tickCoord + DD * (dD() / 2 + sD), xD[JD] = eD(eD({}, UD), {}, {
              isShow: !0
            }))
          }, GD = 0; GD < hD; GD++) rD(GD);
        return xD
      }(ID, cD, qD, jD, yD, "preserveStartEnd" === rD) : function(DD, JD, FD, kD, sD) {
        for (var UD = (kD || []).slice(), xD = UD.length, dD = JD.start, uD = JD.end, pD = function(JD) {
            var kD, pD = UD[JD],
              jD = function() {
                return void 0 === kD && (kD = FD(pD, JD)), kD
              };
            if (JD === xD - 1) {
              var tD = DD * (pD.coordinate + DD * jD() / 2 - uD);
              UD[JD] = pD = eD(eD({}, pD), {}, {
                tickCoord: tD > 0 ? pD.coordinate - tD * DD : pD.coordinate
              })
            } else UD[JD] = pD = eD(eD({}, pD), {}, {
              tickCoord: pD.coordinate
            });
            zD(DD, pD.tickCoord, jD, dD, uD) && (uD = pD.tickCoord - DD * (jD() / 2 + sD), UD[JD] = eD(eD({}, pD), {}, {
              isShow: !0
            }))
          }, jD = xD - 1; jD >= 0; jD--) pD(jD);
        return UD
      }(ID, cD, qD, jD, yD), SD.filter((function(DD) {
        return DD.isShow
      })))
    }
  },
  9169: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => uD
    });
    var kD = FD(8225),
      sD = FD(9024),
      UD = FD(9137),
      xD = FD(9163),
      dD = FD(8979),
      uD = (0, kD.e)({
        chartName: "BarChart",
        GraphicalChild: sD.c,
        defaultTooltipEventType: "axis",
        validateTooltipEventTypes: ["axis", "item"],
        axisComponents: [{
          axisType: "xAxis",
          AxisComp: UD.b
        }, {
          axisType: "yAxis",
          AxisComp: xD.c
        }],
        formatAxisMap: dD.f
      })
  },
  8222: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => sJ
    });
    var kD = FD(8225),
      sD = FD(9127),
      UD = FD(9024),
      xD = FD(9130),
      dD = FD(66),
      uD = FD(8840),
      pD = FD(8183),
      zD = FD.n(pD),
      jD = FD(8937),
      tD = FD.n(jD),
      eD = FD(8038),
      yD = FD.n(eD),
      hD = FD(7824),
      rD = FD(8700),
      GD = FD(9032),
      BD = FD(8195),
      LD = FD(8711);

    function SD(DD) {
      return SD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, SD(DD)
    }

    function fD(DD, JD) {
      for (var FD = 0; FD < JD.length; FD++) {
        var kD = JD[FD];
        kD.enumerable = kD.enumerable || !1, kD.configurable = !0, "value" in kD && (kD.writable = !0), Object.defineProperty(DD, ZD(kD.key), kD)
      }
    }

    function nD(DD, JD, FD) {
      return JD = ID(JD),
        function(DD, JD) {
          if (JD && ("object" === SD(JD) || "function" === typeof JD)) return JD;
          if (void 0 !== JD) throw new TypeError("Derived constructors may only return object or undefined");
          return function(DD) {
            if (void 0 === DD) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return DD
          }(DD)
        }(DD, qD() ? Reflect.construct(JD, FD || [], ID(DD).constructor) : JD.apply(DD, FD))
    }

    function qD() {
      try {
        var DD = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (DD) {}
      return (qD = function() {
        return !!DD
      })()
    }

    function ID(DD) {
      return ID = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(DD) {
        return DD.__proto__ || Object.getPrototypeOf(DD)
      }, ID(DD)
    }

    function cD(DD, JD) {
      return cD = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(DD, JD) {
        return DD.__proto__ = JD, DD
      }, cD(DD, JD)
    }

    function CD(DD, JD, FD) {
      return (JD = ZD(JD)) in DD ? Object.defineProperty(DD, JD, {
        value: FD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[JD] = FD, DD
    }

    function ZD(DD) {
      var JD = function(DD, JD) {
        if ("object" != SD(DD) || !DD) return DD;
        var FD = DD[Symbol.toPrimitive];
        if (void 0 !== FD) {
          var kD = FD.call(DD, JD || "default");
          if ("object" != SD(kD)) return kD;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === JD ? String : Number)(DD)
      }(DD, "string");
      return "symbol" == SD(JD) ? JD : JD + ""
    }
    var VD = function(DD) {
      function JD() {
        return function(DD, JD) {
          if (!(DD instanceof JD)) throw new TypeError("Cannot call a class as a function")
        }(this, JD), nD(this, JD, arguments)
      }
      return function(DD, JD) {
        if ("function" !== typeof JD && null !== JD) throw new TypeError("Super expression must either be null or a function");
        DD.prototype = Object.create(JD && JD.prototype, {
          constructor: {
            value: DD,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(DD, "prototype", {
          writable: !1
        }), JD && cD(DD, JD)
      }(JD, DD), FD = JD, (kD = [{
        key: "render",
        value: function() {
          return null
        }
      }]) && fD(FD.prototype, kD), sD && fD(FD, sD), Object.defineProperty(FD, "prototype", {
        writable: !1
      }), FD;
      var FD, kD, sD
    }(dD.Component);
    CD(VD, "displayName", "ZAxis"), CD(VD, "defaultProps", {
      zAxisId: 0,
      range: [64, 64],
      scale: "auto",
      type: "number"
    });
    var bD = FD(9119),
      TD = FD(8947),
      iD = FD(9030),
      mD = FD(7928),
      KD = FD(8861),
      ED = FD(8214),
      YD = FD(8777),
      MD = FD(9048),
      ND = ["option", "isActive"];

    function aD() {
      return aD = Object.assign ? Object.assign.bind() : function(DD) {
        for (var JD = 1; JD < arguments.length; JD++) {
          var FD = arguments[JD];
          for (var kD in FD) Object.prototype.hasOwnProperty.call(FD, kD) && (DD[kD] = FD[kD])
        }
        return DD
      }, aD.apply(this, arguments)
    }

    function RD(DD, JD) {
      if (null == DD) return {};
      var FD, kD, sD = function(DD, JD) {
        if (null == DD) return {};
        var FD = {};
        for (var kD in DD)
          if (Object.prototype.hasOwnProperty.call(DD, kD)) {
            if (JD.indexOf(kD) >= 0) continue;
            FD[kD] = DD[kD]
          } return FD
      }(DD, JD);
      if (Object.getOwnPropertySymbols) {
        var UD = Object.getOwnPropertySymbols(DD);
        for (kD = 0; kD < UD.length; kD++) FD = UD[kD], JD.indexOf(FD) >= 0 || Object.prototype.propertyIsEnumerable.call(DD, FD) && (sD[FD] = DD[FD])
      }
      return sD
    }

    function HD(DD) {
      var JD = DD.option,
        FD = DD.isActive,
        kD = RD(DD, ND);
      return "string" === typeof JD ? dD.createElement(MD.b, aD({
        option: dD.createElement(YD.c, aD({
          type: JD
        }, kD)),
        isActive: FD,
        shapeType: "symbols"
      }, kD)) : dD.createElement(MD.b, aD({
        option: JD,
        isActive: FD,
        shapeType: "symbols"
      }, kD))
    }

    function oD(DD) {
      return oD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, oD(DD)
    }

    function gD() {
      return gD = Object.assign ? Object.assign.bind() : function(DD) {
        for (var JD = 1; JD < arguments.length; JD++) {
          var FD = arguments[JD];
          for (var kD in FD) Object.prototype.hasOwnProperty.call(FD, kD) && (DD[kD] = FD[kD])
        }
        return DD
      }, gD.apply(this, arguments)
    }

    function vD(DD, JD) {
      var FD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var kD = Object.getOwnPropertySymbols(DD);
        JD && (kD = kD.filter((function(JD) {
          return Object.getOwnPropertyDescriptor(DD, JD).enumerable
        }))), FD.push.apply(FD, kD)
      }
      return FD
    }

    function PD(DD) {
      for (var JD = 1; JD < arguments.length; JD++) {
        var FD = null != arguments[JD] ? arguments[JD] : {};
        JD % 2 ? vD(Object(FD), !0).forEach((function(JD) {
          WD(DD, JD, FD[JD])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(FD)) : vD(Object(FD)).forEach((function(JD) {
          Object.defineProperty(DD, JD, Object.getOwnPropertyDescriptor(FD, JD))
        }))
      }
      return DD
    }

    function lD(DD, JD) {
      for (var FD = 0; FD < JD.length; FD++) {
        var kD = JD[FD];
        kD.enumerable = kD.enumerable || !1, kD.configurable = !0, "value" in kD && (kD.writable = !0), Object.defineProperty(DD, AD(kD.key), kD)
      }
    }

    function OD(DD, JD, FD) {
      return JD = XD(JD),
        function(DD, JD) {
          if (JD && ("object" === oD(JD) || "function" === typeof JD)) return JD;
          if (void 0 !== JD) throw new TypeError("Derived constructors may only return object or undefined");
          return function(DD) {
            if (void 0 === DD) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return DD
          }(DD)
        }(DD, QD() ? Reflect.construct(JD, FD || [], XD(DD).constructor) : JD.apply(DD, FD))
    }

    function QD() {
      try {
        var DD = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (DD) {}
      return (QD = function() {
        return !!DD
      })()
    }

    function XD(DD) {
      return XD = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(DD) {
        return DD.__proto__ || Object.getPrototypeOf(DD)
      }, XD(DD)
    }

    function wD(DD, JD) {
      return wD = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(DD, JD) {
        return DD.__proto__ = JD, DD
      }, wD(DD, JD)
    }

    function WD(DD, JD, FD) {
      return (JD = AD(JD)) in DD ? Object.defineProperty(DD, JD, {
        value: FD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[JD] = FD, DD
    }

    function AD(DD) {
      var JD = function(DD, JD) {
        if ("object" != oD(DD) || !DD) return DD;
        var FD = DD[Symbol.toPrimitive];
        if (void 0 !== FD) {
          var kD = FD.call(DD, JD || "default");
          if ("object" != oD(kD)) return kD;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === JD ? String : Number)(DD)
      }(DD, "string");
      return "symbol" == oD(JD) ? JD : JD + ""
    }
    var DJ = function(DD) {
      function JD() {
        var DD;
        ! function(DD, JD) {
          if (!(DD instanceof JD)) throw new TypeError("Cannot call a class as a function")
        }(this, JD);
        for (var FD = arguments.length, kD = new Array(FD), sD = 0; sD < FD; sD++) kD[sD] = arguments[sD];
        return WD(DD = OD(this, JD, [].concat(kD)), "state", {
          isAnimationFinished: !1
        }), WD(DD, "handleAnimationEnd", (function() {
          DD.setState({
            isAnimationFinished: !0
          })
        })), WD(DD, "handleAnimationStart", (function() {
          DD.setState({
            isAnimationFinished: !1
          })
        })), WD(DD, "id", (0, mD.J)("recharts-scatter-")), DD
      }
      return function(DD, JD) {
        if ("function" !== typeof JD && null !== JD) throw new TypeError("Super expression must either be null or a function");
        DD.prototype = Object.create(JD && JD.prototype, {
          constructor: {
            value: DD,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(DD, "prototype", {
          writable: !1
        }), JD && wD(DD, JD)
      }(JD, DD), FD = JD, kD = [{
        key: "renderSymbolsStatically",
        value: function(DD) {
          var JD = this,
            FD = this.props,
            kD = FD.shape,
            sD = FD.activeShape,
            UD = FD.activeIndex,
            xD = (0, BD.e)(this.props, !1);
          return DD.map((function(DD, FD) {
            var uD = UD === FD,
              pD = uD ? sD : kD,
              zD = PD(PD({}, xD), DD);
            return dD.createElement(rD.e, gD({
              className: "recharts-scatter-symbol",
              key: "symbol-".concat(null === DD || void 0 === DD ? void 0 : DD.cx, "-").concat(null === DD || void 0 === DD ? void 0 : DD.cy, "-").concat(null === DD || void 0 === DD ? void 0 : DD.size, "-").concat(FD)
            }, (0, ED.n)(JD.props, DD, FD), {
              role: "img"
            }), dD.createElement(HD, gD({
              option: pD,
              isActive: uD,
              key: "symbol-".concat(FD)
            }, zD)))
          }))
        }
      }, {
        key: "renderSymbolsWithAnimation",
        value: function() {
          var DD = this,
            JD = this.props,
            FD = JD.points,
            kD = JD.isAnimationActive,
            sD = JD.animationBegin,
            UD = JD.animationDuration,
            xD = JD.animationEasing,
            pD = JD.animationId,
            zD = this.state.prevPoints;
          return dD.createElement(uD.d, {
            Zj: sD,
            duration: UD,
            isActive: kD,
            easing: xD,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "pie-".concat(pD),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(JD) {
            var kD = JD.t,
              sD = FD.map((function(DD, JD) {
                var FD = zD && zD[JD];
                if (FD) {
                  var sD = (0, mD.s)(FD.cx, DD.cx),
                    UD = (0, mD.s)(FD.cy, DD.cy),
                    xD = (0, mD.s)(FD.size, DD.size);
                  return PD(PD({}, DD), {}, {
                    cx: sD(kD),
                    cy: UD(kD),
                    size: xD(kD)
                  })
                }
                var dD = (0, mD.s)(0, DD.size);
                return PD(PD({}, DD), {}, {
                  size: dD(kD)
                })
              }));
            return dD.createElement(rD.e, null, DD.renderSymbolsStatically(sD))
          }))
        }
      }, {
        key: "renderSymbols",
        value: function() {
          var DD = this.props,
            JD = DD.points,
            FD = DD.isAnimationActive,
            kD = this.state.prevPoints;
          return !(FD && JD && JD.length) || kD && tD()(kD, JD) ? this.renderSymbolsStatically(JD) : this.renderSymbolsWithAnimation()
        }
      }, {
        key: "renderErrorBar",
        value: function() {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var DD = this.props,
            JD = DD.points,
            FD = DD.xAxis,
            kD = DD.yAxis,
            sD = DD.children,
            UD = (0, BD.h)(sD, TD.d);
          return UD ? UD.map((function(DD, sD) {
            var UD = DD.props,
              xD = UD.direction,
              uD = UD.dataKey;
            return dD.cloneElement(DD, {
              key: "".concat(xD, "-").concat(uD, "-").concat(JD[sD]),
              data: JD,
              xAxis: FD,
              yAxis: kD,
              layout: "x" === xD ? "vertical" : "horizontal",
              dataPointFormatter: function(DD, JD) {
                return {
                  x: DD.cx,
                  y: DD.cy,
                  value: "x" === xD ? +DD.node.x : +DD.node.y,
                  errorVal: (0, KD.fb)(DD, JD)
                }
              }
            })
          })) : null
        }
      }, {
        key: "renderLine",
        value: function() {
          var DD, JD, FD = this.props,
            kD = FD.points,
            sD = FD.line,
            UD = FD.lineType,
            xD = FD.lineJointType,
            uD = (0, BD.e)(this.props, !1),
            pD = (0, BD.e)(sD, !1);
          if ("joint" === UD) DD = kD.map((function(DD) {
            return {
              x: DD.cx,
              y: DD.cy
            }
          }));
          else if ("fitting" === UD) {
            var zD = (0, mD.m)(kD),
              jD = zD.xmin,
              tD = zD.xmax,
              eD = zD.a,
              hD = zD.b,
              GD = function(DD) {
                return eD * DD + hD
              };
            DD = [{
              x: jD,
              y: GD(jD)
            }, {
              x: tD,
              y: GD(tD)
            }]
          }
          var LD = PD(PD(PD({}, uD), {}, {
            fill: "none",
            stroke: uD && uD.fill
          }, pD), {}, {
            points: DD
          });
          return JD = dD.isValidElement(sD) ? dD.cloneElement(sD, LD) : yD()(sD) ? sD(LD) : dD.createElement(bD.b, gD({}, LD, {
            type: xD
          })), dD.createElement(rD.e, {
            className: "recharts-scatter-line",
            key: "recharts-scatter-line"
          }, JD)
        }
      }, {
        key: "render",
        value: function() {
          var DD = this.props,
            JD = DD.hide,
            FD = DD.points,
            kD = DD.line,
            sD = DD.className,
            UD = DD.xAxis,
            xD = DD.yAxis,
            uD = DD.left,
            pD = DD.top,
            jD = DD.width,
            tD = DD.height,
            eD = DD.id,
            yD = DD.isAnimationActive;
          if (JD || !FD || !FD.length) return null;
          var BD = this.state.isAnimationFinished,
            LD = (0, hD.b)("recharts-scatter", sD),
            SD = UD && UD.allowDataOverflow,
            fD = xD && xD.allowDataOverflow,
            nD = SD || fD,
            qD = zD()(eD) ? this.id : eD;
          return dD.createElement(rD.e, {
            className: LD,
            clipPath: nD ? "url(#clipPath-".concat(qD, ")") : null
          }, SD || fD ? dD.createElement("defs", null, dD.createElement("clipPath", {
            id: "clipPath-".concat(qD)
          }, dD.createElement("rect", {
            x: SD ? uD : uD - jD / 2,
            y: fD ? pD : pD - tD / 2,
            width: SD ? jD : 2 * jD,
            height: fD ? tD : 2 * tD
          }))) : null, kD && this.renderLine(), this.renderErrorBar(), dD.createElement(rD.e, {
            key: "recharts-scatter-symbols"
          }, this.renderSymbols()), (!yD || BD) && GD.c.renderCallByParent(this.props, FD))
        }
      }], sD = [{
        key: "getDerivedStateFromProps",
        value: function(DD, JD) {
          return DD.animationId !== JD.prevAnimationId ? {
            prevAnimationId: DD.animationId,
            curPoints: DD.points,
            prevPoints: JD.curPoints
          } : DD.points !== JD.curPoints ? {
            curPoints: DD.points
          } : null
        }
      }], kD && lD(FD.prototype, kD), sD && lD(FD, sD), Object.defineProperty(FD, "prototype", {
        writable: !1
      }), FD;
      var FD, kD, sD
    }(dD.PureComponent);
    WD(DJ, "displayName", "Scatter"), WD(DJ, "defaultProps", {
      xAxisId: 0,
      yAxisId: 0,
      zAxisId: 0,
      legendType: "circle",
      lineType: "joint",
      lineJointType: "linear",
      data: [],
      shape: "circle",
      hide: !1,
      isAnimationActive: !LD.c.isSsr,
      animationBegin: 0,
      animationDuration: 400,
      animationEasing: "linear"
    }), WD(DJ, "getComposedData", (function(DD) {
      var JD = DD.xAxis,
        FD = DD.yAxis,
        kD = DD.zAxis,
        sD = DD.item,
        UD = DD.displayedData,
        xD = DD.xAxisTicks,
        dD = DD.yAxisTicks,
        uD = DD.offset,
        pD = sD.props.tooltipType,
        jD = (0, BD.h)(sD.props.children, iD.c),
        tD = zD()(JD.dataKey) ? sD.props.dataKey : JD.dataKey,
        eD = zD()(FD.dataKey) ? sD.props.dataKey : FD.dataKey,
        yD = kD && kD.dataKey,
        hD = kD ? kD.range : VD.defaultProps.range,
        rD = hD && hD[0],
        GD = JD.scale.bandwidth ? JD.scale.bandwidth() : 0,
        LD = FD.scale.bandwidth ? FD.scale.bandwidth() : 0,
        SD = UD.map((function(DD, UD) {
          var uD = (0, KD.fb)(DD, tD),
            hD = (0, KD.fb)(DD, eD),
            BD = !zD()(yD) && (0, KD.fb)(DD, yD) || "-",
            SD = [{
              name: zD()(JD.dataKey) ? sD.props.name : JD.name || JD.dataKey,
              unit: JD.unit || "",
              value: uD,
              payload: DD,
              dataKey: tD,
              type: pD
            }, {
              name: zD()(FD.dataKey) ? sD.props.name : FD.name || FD.dataKey,
              unit: FD.unit || "",
              value: hD,
              payload: DD,
              dataKey: eD,
              type: pD
            }];
          "-" !== BD && SD.push({
            name: kD.name || kD.dataKey,
            unit: kD.unit || "",
            value: BD,
            payload: DD,
            dataKey: yD,
            type: pD
          });
          var fD = (0, KD.F)({
              axis: JD,
              ticks: xD,
              bandSize: GD,
              entry: DD,
              index: UD,
              dataKey: tD
            }),
            nD = (0, KD.F)({
              axis: FD,
              ticks: dD,
              bandSize: LD,
              entry: DD,
              index: UD,
              dataKey: eD
            }),
            qD = "-" !== BD ? kD.scale(BD) : rD,
            ID = Math.sqrt(Math.max(qD, 0) / Math.PI);
          return PD(PD({}, DD), {}, {
            cx: fD,
            cy: nD,
            x: fD - ID,
            y: nD - ID,
            xAxis: JD,
            yAxis: FD,
            zAxis: kD,
            width: 2 * ID,
            height: 2 * ID,
            size: qD,
            node: {
              x: uD,
              y: hD,
              z: BD
            },
            tooltipPayload: SD,
            tooltipPosition: {
              x: fD,
              y: nD
            },
            payload: DD
          }, jD && jD[UD] && jD[UD].props)
        }));
      return PD({
        points: SD
      }, uD)
    }));
    var JJ = FD(9137),
      FJ = FD(9163),
      kJ = FD(8979),
      sJ = (0, kD.e)({
        chartName: "ComposedChart",
        GraphicalChild: [xD.d, sD.b, UD.c, DJ],
        axisComponents: [{
          axisType: "xAxis",
          AxisComp: JJ.b
        }, {
          axisType: "yAxis",
          AxisComp: FJ.c
        }, {
          axisType: "zAxis",
          AxisComp: VD
        }],
        formatAxisMap: kJ.f
      })
  },
  8225: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => aF
    });
    var kD = FD(66),
      sD = FD(8183),
      UD = FD.n(sD),
      xD = FD(8038),
      dD = FD.n(xD),
      uD = FD(8228),
      pD = FD.n(uD),
      zD = FD(7959),
      jD = FD.n(zD),
      tD = FD(8263),
      eD = FD.n(tD),
      yD = FD(7830),
      hD = FD.n(yD),
      rD = FD(7824),
      GD = FD(8685),
      BD = FD(8692),
      LD = FD(8700),
      SD = FD(8702),
      fD = FD(8773),
      nD = FD(8833),
      qD = FD(8838),
      ID = FD(8195),
      cD = FD(8864),
      CD = FD(8846),
      ZD = FD(8861),
      VD = FD(7928);

    function bD(DD) {
      return bD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, bD(DD)
    }

    function TD(DD, JD) {
      var FD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var kD = Object.getOwnPropertySymbols(DD);
        JD && (kD = kD.filter((function(JD) {
          return Object.getOwnPropertyDescriptor(DD, JD).enumerable
        }))), FD.push.apply(FD, kD)
      }
      return FD
    }

    function iD(DD) {
      for (var JD = 1; JD < arguments.length; JD++) {
        var FD = null != arguments[JD] ? arguments[JD] : {};
        JD % 2 ? TD(Object(FD), !0).forEach((function(JD) {
          mD(DD, JD, FD[JD])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(FD)) : TD(Object(FD)).forEach((function(JD) {
          Object.defineProperty(DD, JD, Object.getOwnPropertyDescriptor(FD, JD))
        }))
      }
      return DD
    }

    function mD(DD, JD, FD) {
      return (JD = function(DD) {
        var JD = function(DD, JD) {
          if ("object" != bD(DD) || !DD) return DD;
          var FD = DD[Symbol.toPrimitive];
          if (void 0 !== FD) {
            var kD = FD.call(DD, JD || "default");
            if ("object" != bD(kD)) return kD;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === JD ? String : Number)(DD)
        }(DD, "string");
        return "symbol" == bD(JD) ? JD : JD + ""
      }(JD)) in DD ? Object.defineProperty(DD, JD, {
        value: FD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[JD] = FD, DD
    }
    var KD = ["Webkit", "Moz", "O", "ms"];

    function ED(DD) {
      return ED = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, ED(DD)
    }

    function YD() {
      return YD = Object.assign ? Object.assign.bind() : function(DD) {
        for (var JD = 1; JD < arguments.length; JD++) {
          var FD = arguments[JD];
          for (var kD in FD) Object.prototype.hasOwnProperty.call(FD, kD) && (DD[kD] = FD[kD])
        }
        return DD
      }, YD.apply(this, arguments)
    }

    function MD(DD, JD) {
      var FD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var kD = Object.getOwnPropertySymbols(DD);
        JD && (kD = kD.filter((function(JD) {
          return Object.getOwnPropertyDescriptor(DD, JD).enumerable
        }))), FD.push.apply(FD, kD)
      }
      return FD
    }

    function ND(DD) {
      for (var JD = 1; JD < arguments.length; JD++) {
        var FD = null != arguments[JD] ? arguments[JD] : {};
        JD % 2 ? MD(Object(FD), !0).forEach((function(JD) {
          vD(DD, JD, FD[JD])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(FD)) : MD(Object(FD)).forEach((function(JD) {
          Object.defineProperty(DD, JD, Object.getOwnPropertyDescriptor(FD, JD))
        }))
      }
      return DD
    }

    function aD(DD, JD) {
      for (var FD = 0; FD < JD.length; FD++) {
        var kD = JD[FD];
        kD.enumerable = kD.enumerable || !1, kD.configurable = !0, "value" in kD && (kD.writable = !0), Object.defineProperty(DD, PD(kD.key), kD)
      }
    }

    function RD(DD, JD, FD) {
      return JD = oD(JD),
        function(DD, JD) {
          if (JD && ("object" === ED(JD) || "function" === typeof JD)) return JD;
          if (void 0 !== JD) throw new TypeError("Derived constructors may only return object or undefined");
          return function(DD) {
            if (void 0 === DD) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return DD
          }(DD)
        }(DD, HD() ? Reflect.construct(JD, FD || [], oD(DD).constructor) : JD.apply(DD, FD))
    }

    function HD() {
      try {
        var DD = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (DD) {}
      return (HD = function() {
        return !!DD
      })()
    }

    function oD(DD) {
      return oD = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(DD) {
        return DD.__proto__ || Object.getPrototypeOf(DD)
      }, oD(DD)
    }

    function gD(DD, JD) {
      return gD = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(DD, JD) {
        return DD.__proto__ = JD, DD
      }, gD(DD, JD)
    }

    function vD(DD, JD, FD) {
      return (JD = PD(JD)) in DD ? Object.defineProperty(DD, JD, {
        value: FD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[JD] = FD, DD
    }

    function PD(DD) {
      var JD = function(DD, JD) {
        if ("object" != ED(DD) || !DD) return DD;
        var FD = DD[Symbol.toPrimitive];
        if (void 0 !== FD) {
          var kD = FD.call(DD, JD || "default");
          if ("object" != ED(kD)) return kD;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === JD ? String : Number)(DD)
      }(DD, "string");
      return "symbol" == ED(JD) ? JD : JD + ""
    }
    var lD = function(DD) {
        return DD.changedTouches && !!DD.changedTouches.length
      },
      OD = function(DD) {
        function JD(DD) {
          var FD;
          return function(DD, JD) {
            if (!(DD instanceof JD)) throw new TypeError("Cannot call a class as a function")
          }(this, JD), vD(FD = RD(this, JD, [DD]), "handleDrag", (function(DD) {
            FD.leaveTimer && (clearTimeout(FD.leaveTimer), FD.leaveTimer = null), FD.state.isTravellerMoving ? FD.handleTravellerMove(DD) : FD.state.isSlideMoving && FD.handleSlideDrag(DD)
          })), vD(FD, "handleTouchMove", (function(DD) {
            null != DD.changedTouches && DD.changedTouches.length > 0 && FD.handleDrag(DD.changedTouches[0])
          })), vD(FD, "handleDragEnd", (function() {
            FD.setState({
              isTravellerMoving: !1,
              isSlideMoving: !1
            }, (function() {
              var DD = FD.props,
                JD = DD.endIndex,
                kD = DD.onDragEnd,
                sD = DD.startIndex;
              null === kD || void 0 === kD || kD({
                endIndex: JD,
                startIndex: sD
              })
            })), FD.detachDragEndListener()
          })), vD(FD, "handleLeaveWrapper", (function() {
            (FD.state.isTravellerMoving || FD.state.isSlideMoving) && (FD.leaveTimer = window.setTimeout(FD.handleDragEnd, FD.props.leaveTimeOut))
          })), vD(FD, "handleEnterSlideOrTraveller", (function() {
            FD.setState({
              isTextActive: !0
            })
          })), vD(FD, "handleLeaveSlideOrTraveller", (function() {
            FD.setState({
              isTextActive: !1
            })
          })), vD(FD, "handleSlideDragStart", (function(DD) {
            var JD = lD(DD) ? DD.changedTouches[0] : DD;
            FD.setState({
              isTravellerMoving: !1,
              isSlideMoving: !0,
              slideMoveStartX: JD.pageX
            }), FD.attachDragEndListener()
          })), FD.travellerDragStartHandlers = {
            startX: FD.handleTravellerDragStart.bind(FD, "startX"),
            endX: FD.handleTravellerDragStart.bind(FD, "endX")
          }, FD.state = {}, FD
        }
        return function(DD, JD) {
          if ("function" !== typeof JD && null !== JD) throw new TypeError("Super expression must either be null or a function");
          DD.prototype = Object.create(JD && JD.prototype, {
            constructor: {
              value: DD,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(DD, "prototype", {
            writable: !1
          }), JD && gD(DD, JD)
        }(JD, DD), FD = JD, sD = [{
          key: "componentWillUnmount",
          value: function() {
            this.leaveTimer && (clearTimeout(this.leaveTimer), this.leaveTimer = null), this.detachDragEndListener()
          }
        }, {
          key: "getIndex",
          value: function(DD) {
            var FD = DD.startX,
              kD = DD.endX,
              sD = this.state.scaleValues,
              UD = this.props,
              xD = UD.gap,
              dD = UD.data.length - 1,
              uD = Math.min(FD, kD),
              pD = Math.max(FD, kD),
              zD = JD.getIndexInRange(sD, uD),
              jD = JD.getIndexInRange(sD, pD);
            return {
              startIndex: zD - zD % xD,
              endIndex: jD === dD ? dD : jD - jD % xD
            }
          }
        }, {
          key: "getTextOfTick",
          value: function(DD) {
            var JD = this.props,
              FD = JD.data,
              kD = JD.tickFormatter,
              sD = JD.dataKey,
              UD = (0, ZD.fb)(FD[DD], sD, DD);
            return dD()(kD) ? kD(UD, DD) : UD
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
          value: function(DD) {
            var JD = this.state,
              FD = JD.slideMoveStartX,
              kD = JD.startX,
              sD = JD.endX,
              UD = this.props,
              xD = UD.x,
              dD = UD.width,
              uD = UD.travellerWidth,
              pD = UD.startIndex,
              zD = UD.endIndex,
              jD = UD.onChange,
              tD = DD.pageX - FD;
            tD > 0 ? tD = Math.min(tD, xD + dD - uD - sD, xD + dD - uD - kD) : tD < 0 && (tD = Math.max(tD, xD - kD, xD - sD));
            var eD = this.getIndex({
              startX: kD + tD,
              endX: sD + tD
            });
            eD.startIndex === pD && eD.endIndex === zD || !jD || jD(eD), this.setState({
              startX: kD + tD,
              endX: sD + tD,
              slideMoveStartX: DD.pageX
            })
          }
        }, {
          key: "handleTravellerDragStart",
          value: function(DD, JD) {
            var FD = lD(JD) ? JD.changedTouches[0] : JD;
            this.setState({
              isSlideMoving: !1,
              isTravellerMoving: !0,
              movingTravellerId: DD,
              brushMoveStartX: FD.pageX
            }), this.attachDragEndListener()
          }
        }, {
          key: "handleTravellerMove",
          value: function(DD) {
            var JD = this.state,
              FD = JD.brushMoveStartX,
              kD = JD.movingTravellerId,
              sD = JD.endX,
              UD = JD.startX,
              xD = this.state[kD],
              dD = this.props,
              uD = dD.x,
              pD = dD.width,
              zD = dD.travellerWidth,
              jD = dD.onChange,
              tD = dD.gap,
              eD = dD.data,
              yD = {
                startX: this.state.startX,
                endX: this.state.endX
              },
              hD = DD.pageX - FD;
            hD > 0 ? hD = Math.min(hD, uD + pD - zD - xD) : hD < 0 && (hD = Math.max(hD, uD - xD)), yD[kD] = xD + hD;
            var rD = this.getIndex(yD),
              GD = rD.startIndex,
              BD = rD.endIndex;
            this.setState(vD(vD({}, kD, xD + hD), "brushMoveStartX", DD.pageX), (function() {
              jD && function() {
                var DD = eD.length - 1;
                return "startX" === kD && (sD > UD ? GD % tD === 0 : BD % tD === 0) || sD < UD && BD === DD || "endX" === kD && (sD > UD ? BD % tD === 0 : GD % tD === 0) || sD > UD && BD === DD
              }() && jD(rD)
            }))
          }
        }, {
          key: "handleTravellerMoveKeyboard",
          value: function(DD, JD) {
            var FD = this,
              kD = this.state,
              sD = kD.scaleValues,
              UD = kD.startX,
              xD = kD.endX,
              dD = this.state[JD],
              uD = sD.indexOf(dD);
            if (-1 !== uD) {
              var pD = uD + DD;
              if (!(-1 === pD || pD >= sD.length)) {
                var zD = sD[pD];
                "startX" === JD && zD >= xD || "endX" === JD && zD <= UD || this.setState(vD({}, JD, zD), (function() {
                  FD.props.onChange(FD.getIndex({
                    startX: FD.state.startX,
                    endX: FD.state.endX
                  }))
                }))
              }
            }
          }
        }, {
          key: "renderBackground",
          value: function() {
            var DD = this.props,
              JD = DD.x,
              FD = DD.y,
              sD = DD.width,
              UD = DD.height,
              xD = DD.fill,
              dD = DD.stroke;
            return kD.createElement("rect", {
              stroke: dD,
              fill: xD,
              x: JD,
              y: FD,
              width: sD,
              height: UD
            })
          }
        }, {
          key: "renderPanorama",
          value: function() {
            var DD = this.props,
              JD = DD.x,
              FD = DD.y,
              sD = DD.width,
              UD = DD.height,
              xD = DD.data,
              dD = DD.children,
              uD = DD.padding,
              pD = kD.Children.only(dD);
            return pD ? kD.cloneElement(pD, {
              x: JD,
              y: FD,
              width: sD,
              height: UD,
              margin: uD,
              compact: !0,
              data: xD
            }) : null
          }
        }, {
          key: "renderTravellerLayer",
          value: function(DD, FD) {
            var sD, UD, xD = this,
              dD = this.props,
              uD = dD.y,
              pD = dD.travellerWidth,
              zD = dD.height,
              jD = dD.traveller,
              tD = dD.ariaLabel,
              eD = dD.data,
              yD = dD.startIndex,
              hD = dD.endIndex,
              rD = Math.max(DD, this.props.x),
              GD = ND(ND({}, (0, ID.e)(this.props, !1)), {}, {
                x: rD,
                y: uD,
                width: pD,
                height: zD
              }),
              BD = tD || "Min value: ".concat(null === (sD = eD[yD]) || void 0 === sD ? void 0 : sD.name, ", Max value: ").concat(null === (UD = eD[hD]) || void 0 === UD ? void 0 : UD.name);
            return kD.createElement(LD.e, {
              tabIndex: 0,
              role: "slider",
              "aria-label": BD,
              "aria-valuenow": DD,
              className: "recharts-brush-traveller",
              onMouseEnter: this.handleEnterSlideOrTraveller,
              onMouseLeave: this.handleLeaveSlideOrTraveller,
              onMouseDown: this.travellerDragStartHandlers[FD],
              onTouchStart: this.travellerDragStartHandlers[FD],
              onKeyDown: function(DD) {
                ["ArrowLeft", "ArrowRight"].includes(DD.key) && (DD.preventDefault(), DD.stopPropagation(), xD.handleTravellerMoveKeyboard("ArrowRight" === DD.key ? 1 : -1, FD))
              },
              onFocus: function() {
                xD.setState({
                  isTravellerFocused: !0
                })
              },
              onBlur: function() {
                xD.setState({
                  isTravellerFocused: !1
                })
              },
              style: {
                cursor: "col-resize"
              }
            }, JD.renderTraveller(jD, GD))
          }
        }, {
          key: "renderSlide",
          value: function(DD, JD) {
            var FD = this.props,
              sD = FD.y,
              UD = FD.height,
              xD = FD.stroke,
              dD = FD.travellerWidth,
              uD = Math.min(DD, JD) + dD,
              pD = Math.max(Math.abs(JD - DD) - dD, 0);
            return kD.createElement("rect", {
              className: "recharts-brush-slide",
              onMouseEnter: this.handleEnterSlideOrTraveller,
              onMouseLeave: this.handleLeaveSlideOrTraveller,
              onMouseDown: this.handleSlideDragStart,
              onTouchStart: this.handleSlideDragStart,
              style: {
                cursor: "move"
              },
              stroke: "none",
              fill: xD,
              fillOpacity: .2,
              x: uD,
              y: sD,
              width: pD,
              height: UD
            })
          }
        }, {
          key: "renderText",
          value: function() {
            var DD = this.props,
              JD = DD.startIndex,
              FD = DD.endIndex,
              sD = DD.y,
              UD = DD.height,
              xD = DD.travellerWidth,
              dD = DD.stroke,
              uD = this.state,
              pD = uD.startX,
              zD = uD.endX,
              jD = {
                pointerEvents: "none",
                fill: dD
              };
            return kD.createElement(LD.e, {
              className: "recharts-brush-texts"
            }, kD.createElement(CD.e, YD({
              textAnchor: "end",
              verticalAnchor: "middle",
              x: Math.min(pD, zD) - 5,
              y: sD + UD / 2
            }, jD), this.getTextOfTick(JD)), kD.createElement(CD.e, YD({
              textAnchor: "start",
              verticalAnchor: "middle",
              x: Math.max(pD, zD) + xD + 5,
              y: sD + UD / 2
            }, jD), this.getTextOfTick(FD)))
          }
        }, {
          key: "render",
          value: function() {
            var DD = this.props,
              JD = DD.data,
              FD = DD.className,
              sD = DD.children,
              UD = DD.x,
              xD = DD.y,
              dD = DD.width,
              uD = DD.height,
              pD = DD.alwaysShowText,
              zD = this.state,
              jD = zD.startX,
              tD = zD.endX,
              eD = zD.isTextActive,
              yD = zD.isSlideMoving,
              hD = zD.isTravellerMoving,
              GD = zD.isTravellerFocused;
            if (!JD || !JD.length || !(0, VD.A)(UD) || !(0, VD.A)(xD) || !(0, VD.A)(dD) || !(0, VD.A)(uD) || dD <= 0 || uD <= 0) return null;
            var BD = (0, rD.b)("recharts-brush", FD),
              SD = 1 === kD.Children.count(sD),
              fD = function(DD, JD) {
                if (!DD) return null;
                var FD = DD.replace(/(\w)/, (function(DD) {
                    return DD.toUpperCase()
                  })),
                  kD = KD.reduce((function(DD, kD) {
                    return iD(iD({}, DD), {}, mD({}, kD + FD, JD))
                  }), {});
                return kD[DD] = JD, kD
              }("userSelect", "none");
            return kD.createElement(LD.e, {
              className: BD,
              onMouseLeave: this.handleLeaveWrapper,
              onTouchMove: this.handleTouchMove,
              style: fD
            }, this.renderBackground(), SD && this.renderPanorama(), this.renderSlide(jD, tD), this.renderTravellerLayer(jD, "startX"), this.renderTravellerLayer(tD, "endX"), (eD || yD || hD || GD || pD) && this.renderText())
          }
        }], UD = [{
          key: "renderDefaultTraveller",
          value: function(DD) {
            var JD = DD.x,
              FD = DD.y,
              sD = DD.width,
              UD = DD.height,
              xD = DD.stroke,
              dD = Math.floor(FD + UD / 2) - 1;
            return kD.createElement(kD.Fragment, null, kD.createElement("rect", {
              x: JD,
              y: FD,
              width: sD,
              height: UD,
              fill: xD,
              stroke: "none"
            }), kD.createElement("line", {
              x1: JD + 1,
              y1: dD,
              x2: JD + sD - 1,
              y2: dD,
              fill: "none",
              stroke: "#fff"
            }), kD.createElement("line", {
              x1: JD + 1,
              y1: dD + 2,
              x2: JD + sD - 1,
              y2: dD + 2,
              fill: "none",
              stroke: "#fff"
            }))
          }
        }, {
          key: "renderTraveller",
          value: function(DD, FD) {
            return kD.isValidElement(DD) ? kD.cloneElement(DD, FD) : dD()(DD) ? DD(FD) : JD.renderDefaultTraveller(FD)
          }
        }, {
          key: "getDerivedStateFromProps",
          value: function(DD, JD) {
            var FD = DD.data,
              kD = DD.width,
              sD = DD.x,
              UD = DD.travellerWidth,
              xD = DD.updateId,
              dD = DD.startIndex,
              uD = DD.endIndex;
            if (FD !== JD.prevData || xD !== JD.prevUpdateId) return ND({
              prevData: FD,
              prevTravellerWidth: UD,
              prevUpdateId: xD,
              prevX: sD,
              prevWidth: kD
            }, FD && FD.length ? function(DD) {
              var JD = DD.data,
                FD = DD.startIndex,
                kD = DD.endIndex,
                sD = DD.x,
                UD = DD.width,
                xD = DD.travellerWidth;
              if (!JD || !JD.length) return {};
              var dD = JD.length,
                uD = (0, cD.c)().domain(pD()(0, dD)).range([sD, sD + UD - xD]),
                zD = uD.domain().map((function(DD) {
                  return uD(DD)
                }));
              return {
                isTextActive: !1,
                isSlideMoving: !1,
                isTravellerMoving: !1,
                isTravellerFocused: !1,
                startX: uD(FD),
                endX: uD(kD),
                scale: uD,
                scaleValues: zD
              }
            }({
              data: FD,
              width: kD,
              x: sD,
              travellerWidth: UD,
              startIndex: dD,
              endIndex: uD
            }) : {
              scale: null,
              scaleValues: null
            });
            if (JD.scale && (kD !== JD.prevWidth || sD !== JD.prevX || UD !== JD.prevTravellerWidth)) {
              JD.scale.range([sD, sD + kD - UD]);
              var zD = JD.scale.domain().map((function(DD) {
                return JD.scale(DD)
              }));
              return {
                prevData: FD,
                prevTravellerWidth: UD,
                prevUpdateId: xD,
                prevX: sD,
                prevWidth: kD,
                startX: JD.scale(DD.startIndex),
                endX: JD.scale(DD.endIndex),
                scaleValues: zD
              }
            }
            return null
          }
        }, {
          key: "getIndexInRange",
          value: function(DD, JD) {
            for (var FD = 0, kD = DD.length - 1; kD - FD > 1;) {
              var sD = Math.floor((FD + kD) / 2);
              DD[sD] > JD ? kD = sD : FD = sD
            }
            return JD >= DD[kD] ? kD : FD
          }
        }], sD && aD(FD.prototype, sD), UD && aD(FD, UD), Object.defineProperty(FD, "prototype", {
          writable: !1
        }), FD;
        var FD, sD, UD
      }(kD.PureComponent);
    vD(OD, "displayName", "Brush"), vD(OD, "defaultProps", {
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
    var QD = FD(8855),
      XD = FD(8950),
      wD = FD(8959),
      WD = FD(8973),
      AD = FD(8979),
      DJ = FD(8189);

    function JJ() {
      return JJ = Object.assign ? Object.assign.bind() : function(DD) {
        for (var JD = 1; JD < arguments.length; JD++) {
          var FD = arguments[JD];
          for (var kD in FD) Object.prototype.hasOwnProperty.call(FD, kD) && (DD[kD] = FD[kD])
        }
        return DD
      }, JJ.apply(this, arguments)
    }

    function FJ(DD) {
      return FJ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, FJ(DD)
    }

    function kJ(DD, JD) {
      var FD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var kD = Object.getOwnPropertySymbols(DD);
        JD && (kD = kD.filter((function(JD) {
          return Object.getOwnPropertyDescriptor(DD, JD).enumerable
        }))), FD.push.apply(FD, kD)
      }
      return FD
    }

    function sJ(DD) {
      for (var JD = 1; JD < arguments.length; JD++) {
        var FD = null != arguments[JD] ? arguments[JD] : {};
        JD % 2 ? kJ(Object(FD), !0).forEach((function(JD) {
          zJ(DD, JD, FD[JD])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(FD)) : kJ(Object(FD)).forEach((function(JD) {
          Object.defineProperty(DD, JD, Object.getOwnPropertyDescriptor(FD, JD))
        }))
      }
      return DD
    }

    function UJ(DD, JD) {
      for (var FD = 0; FD < JD.length; FD++) {
        var kD = JD[FD];
        kD.enumerable = kD.enumerable || !1, kD.configurable = !0, "value" in kD && (kD.writable = !0), Object.defineProperty(DD, jJ(kD.key), kD)
      }
    }

    function xJ(DD, JD, FD) {
      return JD = uJ(JD),
        function(DD, JD) {
          if (JD && ("object" === FJ(JD) || "function" === typeof JD)) return JD;
          if (void 0 !== JD) throw new TypeError("Derived constructors may only return object or undefined");
          return function(DD) {
            if (void 0 === DD) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return DD
          }(DD)
        }(DD, dJ() ? Reflect.construct(JD, FD || [], uJ(DD).constructor) : JD.apply(DD, FD))
    }

    function dJ() {
      try {
        var DD = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (DD) {}
      return (dJ = function() {
        return !!DD
      })()
    }

    function uJ(DD) {
      return uJ = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(DD) {
        return DD.__proto__ || Object.getPrototypeOf(DD)
      }, uJ(DD)
    }

    function pJ(DD, JD) {
      return pJ = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(DD, JD) {
        return DD.__proto__ = JD, DD
      }, pJ(DD, JD)
    }

    function zJ(DD, JD, FD) {
      return (JD = jJ(JD)) in DD ? Object.defineProperty(DD, JD, {
        value: FD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[JD] = FD, DD
    }

    function jJ(DD) {
      var JD = function(DD, JD) {
        if ("object" != FJ(DD) || !DD) return DD;
        var FD = DD[Symbol.toPrimitive];
        if (void 0 !== FD) {
          var kD = FD.call(DD, JD || "default");
          if ("object" != FJ(kD)) return kD;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === JD ? String : Number)(DD)
      }(DD, "string");
      return "symbol" == FJ(JD) ? JD : JD + ""
    }
    var tJ = function(DD) {
      function JD() {
        return function(DD, JD) {
          if (!(DD instanceof JD)) throw new TypeError("Cannot call a class as a function")
        }(this, JD), xJ(this, JD, arguments)
      }
      return function(DD, JD) {
        if ("function" !== typeof JD && null !== JD) throw new TypeError("Super expression must either be null or a function");
        DD.prototype = Object.create(JD && JD.prototype, {
          constructor: {
            value: DD,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(DD, "prototype", {
          writable: !1
        }), JD && pJ(DD, JD)
      }(JD, DD), FD = JD, (sD = [{
        key: "render",
        value: function() {
          var DD = this.props,
            FD = DD.x,
            sD = DD.y,
            UD = DD.r,
            xD = DD.alwaysShow,
            dD = DD.clipPathId,
            uD = (0, VD.y)(FD),
            pD = (0, VD.y)(sD);
          if ((0, DJ.c)(void 0 === xD, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.'), !uD || !pD) return null;
          var zD = function(DD) {
            var JD = DD.x,
              FD = DD.y,
              kD = DD.xAxis,
              sD = DD.yAxis,
              UD = (0, AD.e)({
                x: kD.scale,
                y: sD.scale
              }),
              xD = UD.apply({
                x: JD,
                y: FD
              }, {
                bandAware: !0
              });
            return (0, WD.e)(DD, "discard") && !UD.isInRange(xD) ? null : xD
          }(this.props);
          if (!zD) return null;
          var jD = zD.x,
            tD = zD.y,
            eD = this.props,
            yD = eD.shape,
            hD = eD.className,
            GD = sJ(sJ({
              clipPath: (0, WD.e)(this.props, "hidden") ? "url(#".concat(dD, ")") : void 0
            }, (0, ID.e)(this.props, !0)), {}, {
              cx: jD,
              cy: tD
            });
          return kD.createElement(LD.e, {
            className: (0, rD.b)("recharts-reference-dot", hD)
          }, JD.renderDot(yD, GD), wD.b.renderCallByParent(this.props, {
            x: jD - UD,
            y: tD - UD,
            width: 2 * UD,
            height: 2 * UD
          }))
        }
      }]) && UJ(FD.prototype, sD), UD && UJ(FD, UD), Object.defineProperty(FD, "prototype", {
        writable: !1
      }), FD;
      var FD, sD, UD
    }(kD.Component);
    zJ(tJ, "displayName", "ReferenceDot"), zJ(tJ, "defaultProps", {
      isFront: !1,
      ifOverflow: "discard",
      xAxisId: 0,
      yAxisId: 0,
      r: 10,
      fill: "#fff",
      stroke: "#ccc",
      fillOpacity: 1,
      strokeWidth: 1
    }), zJ(tJ, "renderDot", (function(DD, JD) {
      return kD.isValidElement(DD) ? kD.cloneElement(DD, JD) : dD()(DD) ? DD(JD) : kD.createElement(nD.e, JJ({}, JD, {
        cx: JD.cx,
        cy: JD.cy,
        className: "recharts-reference-dot-dot"
      }))
    }));
    var eJ = FD(9074);

    function yJ() {
      return yJ = Object.assign ? Object.assign.bind() : function(DD) {
        for (var JD = 1; JD < arguments.length; JD++) {
          var FD = arguments[JD];
          for (var kD in FD) Object.prototype.hasOwnProperty.call(FD, kD) && (DD[kD] = FD[kD])
        }
        return DD
      }, yJ.apply(this, arguments)
    }

    function hJ(DD) {
      return hJ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, hJ(DD)
    }

    function rJ(DD, JD) {
      var FD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var kD = Object.getOwnPropertySymbols(DD);
        JD && (kD = kD.filter((function(JD) {
          return Object.getOwnPropertyDescriptor(DD, JD).enumerable
        }))), FD.push.apply(FD, kD)
      }
      return FD
    }

    function GJ(DD) {
      for (var JD = 1; JD < arguments.length; JD++) {
        var FD = null != arguments[JD] ? arguments[JD] : {};
        JD % 2 ? rJ(Object(FD), !0).forEach((function(JD) {
          qJ(DD, JD, FD[JD])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(FD)) : rJ(Object(FD)).forEach((function(JD) {
          Object.defineProperty(DD, JD, Object.getOwnPropertyDescriptor(FD, JD))
        }))
      }
      return DD
    }

    function BJ(DD, JD) {
      for (var FD = 0; FD < JD.length; FD++) {
        var kD = JD[FD];
        kD.enumerable = kD.enumerable || !1, kD.configurable = !0, "value" in kD && (kD.writable = !0), Object.defineProperty(DD, IJ(kD.key), kD)
      }
    }

    function LJ(DD, JD, FD) {
      return JD = fJ(JD),
        function(DD, JD) {
          if (JD && ("object" === hJ(JD) || "function" === typeof JD)) return JD;
          if (void 0 !== JD) throw new TypeError("Derived constructors may only return object or undefined");
          return function(DD) {
            if (void 0 === DD) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return DD
          }(DD)
        }(DD, SJ() ? Reflect.construct(JD, FD || [], fJ(DD).constructor) : JD.apply(DD, FD))
    }

    function SJ() {
      try {
        var DD = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (DD) {}
      return (SJ = function() {
        return !!DD
      })()
    }

    function fJ(DD) {
      return fJ = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(DD) {
        return DD.__proto__ || Object.getPrototypeOf(DD)
      }, fJ(DD)
    }

    function nJ(DD, JD) {
      return nJ = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(DD, JD) {
        return DD.__proto__ = JD, DD
      }, nJ(DD, JD)
    }

    function qJ(DD, JD, FD) {
      return (JD = IJ(JD)) in DD ? Object.defineProperty(DD, JD, {
        value: FD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[JD] = FD, DD
    }

    function IJ(DD) {
      var JD = function(DD, JD) {
        if ("object" != hJ(DD) || !DD) return DD;
        var FD = DD[Symbol.toPrimitive];
        if (void 0 !== FD) {
          var kD = FD.call(DD, JD || "default");
          if ("object" != hJ(kD)) return kD;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === JD ? String : Number)(DD)
      }(DD, "string");
      return "symbol" == hJ(JD) ? JD : JD + ""
    }
    var cJ = function(DD) {
      function JD() {
        return function(DD, JD) {
          if (!(DD instanceof JD)) throw new TypeError("Cannot call a class as a function")
        }(this, JD), LJ(this, JD, arguments)
      }
      return function(DD, JD) {
        if ("function" !== typeof JD && null !== JD) throw new TypeError("Super expression must either be null or a function");
        DD.prototype = Object.create(JD && JD.prototype, {
          constructor: {
            value: DD,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(DD, "prototype", {
          writable: !1
        }), JD && nJ(DD, JD)
      }(JD, DD), FD = JD, (sD = [{
        key: "render",
        value: function() {
          var DD = this.props,
            FD = DD.x1,
            sD = DD.x2,
            UD = DD.y1,
            xD = DD.y2,
            dD = DD.className,
            uD = DD.alwaysShow,
            pD = DD.clipPathId;
          (0, DJ.c)(void 0 === uD, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.');
          var zD = (0, VD.y)(FD),
            jD = (0, VD.y)(sD),
            tD = (0, VD.y)(UD),
            eD = (0, VD.y)(xD),
            yD = this.props.shape;
          if (!zD && !jD && !tD && !eD && !yD) return null;
          var hD = function(DD, JD, FD, kD, sD) {
            var UD = sD.x1,
              xD = sD.x2,
              dD = sD.y1,
              uD = sD.y2,
              pD = sD.xAxis,
              zD = sD.yAxis;
            if (!pD || !zD) return null;
            var jD = (0, AD.e)({
                x: pD.scale,
                y: zD.scale
              }),
              tD = {
                x: DD ? jD.x.apply(UD, {
                  position: "start"
                }) : jD.x.rangeMin,
                y: FD ? jD.y.apply(dD, {
                  position: "start"
                }) : jD.y.rangeMin
              },
              eD = {
                x: JD ? jD.x.apply(xD, {
                  position: "end"
                }) : jD.x.rangeMax,
                y: kD ? jD.y.apply(uD, {
                  position: "end"
                }) : jD.y.rangeMax
              };
            return !(0, WD.e)(sD, "discard") || jD.isInRange(tD) && jD.isInRange(eD) ? (0, AD.o)(tD, eD) : null
          }(zD, jD, tD, eD, this.props);
          if (!hD && !yD) return null;
          var GD = (0, WD.e)(this.props, "hidden") ? "url(#".concat(pD, ")") : void 0;
          return kD.createElement(LD.e, {
            className: (0, rD.b)("recharts-reference-area", dD)
          }, JD.renderRect(yD, GJ(GJ({
            clipPath: GD
          }, (0, ID.e)(this.props, !0)), hD)), wD.b.renderCallByParent(this.props, hD))
        }
      }]) && BJ(FD.prototype, sD), UD && BJ(FD, UD), Object.defineProperty(FD, "prototype", {
        writable: !1
      }), FD;
      var FD, sD, UD
    }(kD.Component);

    function CJ(DD) {
      return function(DD) {
        if (Array.isArray(DD)) return ZJ(DD)
      }(DD) || function(DD) {
        if ("undefined" !== typeof Symbol && null != DD[Symbol.iterator] || null != DD["@@iterator"]) return Array.from(DD)
      }(DD) || function(DD, JD) {
        if (!DD) return;
        if ("string" === typeof DD) return ZJ(DD, JD);
        var FD = Object.prototype.toString.call(DD).slice(8, -1);
        "Object" === FD && DD.constructor && (FD = DD.constructor.name);
        if ("Map" === FD || "Set" === FD) return Array.from(DD);
        if ("Arguments" === FD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FD)) return ZJ(DD, JD)
      }(DD) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function ZJ(DD, JD) {
      (null == JD || JD > DD.length) && (JD = DD.length);
      for (var FD = 0, kD = new Array(JD); FD < JD; FD++) kD[FD] = DD[FD];
      return kD
    }
    qJ(cJ, "displayName", "ReferenceArea"), qJ(cJ, "defaultProps", {
      isFront: !1,
      ifOverflow: "discard",
      xAxisId: 0,
      yAxisId: 0,
      r: 10,
      fill: "#ccc",
      fillOpacity: .5,
      stroke: "none",
      strokeWidth: 1
    }), qJ(cJ, "renderRect", (function(DD, JD) {
      return kD.isValidElement(DD) ? kD.cloneElement(DD, JD) : dD()(DD) ? DD(JD) : kD.createElement(qD.d, yJ({}, JD, {
        className: "recharts-reference-area-rect"
      }))
    }));
    var VJ = function(DD, JD, FD, kD, sD) {
        var UD = (0, ID.h)(DD, eJ.d),
          xD = (0, ID.h)(DD, tJ),
          dD = [].concat(CJ(UD), CJ(xD)),
          uD = (0, ID.h)(DD, cJ),
          pD = "".concat(kD, "Id"),
          zD = kD[0],
          jD = JD;
        if (dD.length && (jD = dD.reduce((function(DD, JD) {
            if (JD.props[pD] === FD && (0, WD.e)(JD.props, "extendDomain") && (0, VD.A)(JD.props[zD])) {
              var kD = JD.props[zD];
              return [Math.min(DD[0], kD), Math.max(DD[1], kD)]
            }
            return DD
          }), jD)), uD.length) {
          var tD = "".concat(zD, "1"),
            eD = "".concat(zD, "2");
          jD = uD.reduce((function(DD, JD) {
            if (JD.props[pD] === FD && (0, WD.e)(JD.props, "extendDomain") && (0, VD.A)(JD.props[tD]) && (0, VD.A)(JD.props[eD])) {
              var kD = JD.props[tD],
                sD = JD.props[eD];
              return [Math.min(DD[0], kD, sD), Math.max(DD[1], kD, sD)]
            }
            return DD
          }), jD)
        }
        return sD && sD.length && (jD = sD.reduce((function(DD, JD) {
          return (0, VD.A)(JD) ? [Math.min(DD[0], JD), Math.max(DD[1], JD)] : DD
        }), jD)), jD
      },
      bJ = FD(8964),
      TJ = FD(8208),
      iJ = FD(25),
      mJ = new(FD.n(iJ)()),
      KJ = "recharts.syncMouseEvents",
      EJ = FD(8214);

    function YJ(DD) {
      return YJ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, YJ(DD)
    }

    function MJ(DD, JD) {
      for (var FD = 0; FD < JD.length; FD++) {
        var kD = JD[FD];
        kD.enumerable = kD.enumerable || !1, kD.configurable = !0, "value" in kD && (kD.writable = !0), Object.defineProperty(DD, aJ(kD.key), kD)
      }
    }

    function NJ(DD, JD, FD) {
      return (JD = aJ(JD)) in DD ? Object.defineProperty(DD, JD, {
        value: FD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[JD] = FD, DD
    }

    function aJ(DD) {
      var JD = function(DD, JD) {
        if ("object" != YJ(DD) || !DD) return DD;
        var FD = DD[Symbol.toPrimitive];
        if (void 0 !== FD) {
          var kD = FD.call(DD, JD || "default");
          if ("object" != YJ(kD)) return kD;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === JD ? String : Number)(DD)
      }(DD, "string");
      return "symbol" == YJ(JD) ? JD : JD + ""
    }
    var RJ = function() {
      return DD = function DD() {
        ! function(DD, JD) {
          if (!(DD instanceof JD)) throw new TypeError("Cannot call a class as a function")
        }(this, DD), NJ(this, "activeIndex", 0), NJ(this, "coordinateList", []), NJ(this, "layout", "horizontal")
      }, (JD = [{
        key: "setDetails",
        value: function(DD) {
          var JD, FD = DD.coordinateList,
            kD = void 0 === FD ? null : FD,
            sD = DD.container,
            UD = void 0 === sD ? null : sD,
            xD = DD.layout,
            dD = void 0 === xD ? null : xD,
            uD = DD.offset,
            pD = void 0 === uD ? null : uD,
            zD = DD.mouseHandlerCallback,
            jD = void 0 === zD ? null : zD;
          this.coordinateList = null !== (JD = null !== kD && void 0 !== kD ? kD : this.coordinateList) && void 0 !== JD ? JD : [], this.container = null !== UD && void 0 !== UD ? UD : this.container, this.layout = null !== dD && void 0 !== dD ? dD : this.layout, this.offset = null !== pD && void 0 !== pD ? pD : this.offset, this.mouseHandlerCallback = null !== jD && void 0 !== jD ? jD : this.mouseHandlerCallback, this.activeIndex = Math.min(Math.max(this.activeIndex, 0), this.coordinateList.length - 1)
        }
      }, {
        key: "focus",
        value: function() {
          this.spoofMouse()
        }
      }, {
        key: "keyboardEvent",
        value: function(DD) {
          if (0 !== this.coordinateList.length) switch (DD.key) {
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
        value: function(DD) {
          this.activeIndex = DD
        }
      }, {
        key: "spoofMouse",
        value: function() {
          var DD, JD;
          if ("horizontal" === this.layout && 0 !== this.coordinateList.length) {
            var FD = this.container.getBoundingClientRect(),
              kD = FD.x,
              sD = FD.y,
              UD = FD.height,
              xD = this.coordinateList[this.activeIndex].coordinate,
              dD = (null === (DD = window) || void 0 === DD ? void 0 : DD.scrollX) || 0,
              uD = (null === (JD = window) || void 0 === JD ? void 0 : JD.scrollY) || 0,
              pD = kD + xD + dD,
              zD = sD + this.offset.top + UD / 2 + uD;
            this.mouseHandlerCallback({
              pageX: pD,
              pageY: zD
            })
          }
        }
      }]) && MJ(DD.prototype, JD), FD && MJ(DD, FD), Object.defineProperty(DD, "prototype", {
        writable: !1
      }), DD;
      var DD, JD, FD
    }();
    var HJ = FD(9048),
      oJ = FD(9119);

    function gJ(DD) {
      return gJ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, gJ(DD)
    }
    var vJ = ["x", "y", "top", "left", "width", "height", "className"];

    function PJ() {
      return PJ = Object.assign ? Object.assign.bind() : function(DD) {
        for (var JD = 1; JD < arguments.length; JD++) {
          var FD = arguments[JD];
          for (var kD in FD) Object.prototype.hasOwnProperty.call(FD, kD) && (DD[kD] = FD[kD])
        }
        return DD
      }, PJ.apply(this, arguments)
    }

    function lJ(DD, JD) {
      var FD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var kD = Object.getOwnPropertySymbols(DD);
        JD && (kD = kD.filter((function(JD) {
          return Object.getOwnPropertyDescriptor(DD, JD).enumerable
        }))), FD.push.apply(FD, kD)
      }
      return FD
    }

    function OJ(DD, JD, FD) {
      return (JD = function(DD) {
        var JD = function(DD, JD) {
          if ("object" != gJ(DD) || !DD) return DD;
          var FD = DD[Symbol.toPrimitive];
          if (void 0 !== FD) {
            var kD = FD.call(DD, JD || "default");
            if ("object" != gJ(kD)) return kD;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === JD ? String : Number)(DD)
        }(DD, "string");
        return "symbol" == gJ(JD) ? JD : JD + ""
      }(JD)) in DD ? Object.defineProperty(DD, JD, {
        value: FD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[JD] = FD, DD
    }

    function QJ(DD, JD) {
      if (null == DD) return {};
      var FD, kD, sD = function(DD, JD) {
        if (null == DD) return {};
        var FD = {};
        for (var kD in DD)
          if (Object.prototype.hasOwnProperty.call(DD, kD)) {
            if (JD.indexOf(kD) >= 0) continue;
            FD[kD] = DD[kD]
          } return FD
      }(DD, JD);
      if (Object.getOwnPropertySymbols) {
        var UD = Object.getOwnPropertySymbols(DD);
        for (kD = 0; kD < UD.length; kD++) FD = UD[kD], JD.indexOf(FD) >= 0 || Object.prototype.propertyIsEnumerable.call(DD, FD) && (sD[FD] = DD[FD])
      }
      return sD
    }
    var XJ = function(DD, JD, FD, kD, sD, UD) {
        return "M".concat(DD, ",").concat(sD, "v").concat(kD, "M").concat(UD, ",").concat(JD, "h").concat(FD)
      },
      wJ = function(DD) {
        var JD = DD.x,
          FD = void 0 === JD ? 0 : JD,
          sD = DD.y,
          UD = void 0 === sD ? 0 : sD,
          xD = DD.top,
          dD = void 0 === xD ? 0 : xD,
          uD = DD.left,
          pD = void 0 === uD ? 0 : uD,
          zD = DD.width,
          jD = void 0 === zD ? 0 : zD,
          tD = DD.height,
          eD = void 0 === tD ? 0 : tD,
          yD = DD.className,
          hD = function(DD) {
            for (var JD = 1; JD < arguments.length; JD++) {
              var FD = null != arguments[JD] ? arguments[JD] : {};
              JD % 2 ? lJ(Object(FD), !0).forEach((function(JD) {
                OJ(DD, JD, FD[JD])
              })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(FD)) : lJ(Object(FD)).forEach((function(JD) {
                Object.defineProperty(DD, JD, Object.getOwnPropertyDescriptor(FD, JD))
              }))
            }
            return DD
          }({
            x: FD,
            y: UD,
            top: dD,
            left: pD,
            width: jD,
            height: eD
          }, QJ(DD, vJ));
        return (0, VD.A)(FD) && (0, VD.A)(UD) && (0, VD.A)(jD) && (0, VD.A)(eD) && (0, VD.A)(dD) && (0, VD.A)(pD) ? kD.createElement("path", PJ({}, (0, ID.e)(hD, !0), {
          className: (0, rD.b)("recharts-cross", yD),
          d: XJ(FD, UD, jD, eD, dD, pD)
        })) : null
      };

    function WJ(DD) {
      var JD = DD.cx,
        FD = DD.cy,
        kD = DD.radius,
        sD = DD.startAngle,
        UD = DD.endAngle;
      return {
        points: [(0, bJ.d)(JD, FD, kD, sD), (0, bJ.d)(JD, FD, kD, UD)],
        cx: JD,
        cy: FD,
        radius: kD,
        startAngle: sD,
        endAngle: UD
      }
    }
    var AJ = FD(9071);

    function DF(DD, JD, FD) {
      var kD, sD, UD, xD;
      if ("horizontal" === DD) UD = kD = JD.x, sD = FD.top, xD = FD.top + FD.height;
      else if ("vertical" === DD) xD = sD = JD.y, kD = FD.left, UD = FD.left + FD.width;
      else if (null != JD.cx && null != JD.cy) {
        if ("centric" !== DD) return WJ(JD);
        var dD = JD.cx,
          uD = JD.cy,
          pD = JD.innerRadius,
          zD = JD.outerRadius,
          jD = JD.angle,
          tD = (0, bJ.d)(dD, uD, pD, jD),
          eD = (0, bJ.d)(dD, uD, zD, jD);
        kD = tD.x, sD = tD.y, UD = eD.x, xD = eD.y
      }
      return [{
        x: kD,
        y: sD
      }, {
        x: UD,
        y: xD
      }]
    }

    function JF(DD) {
      return JF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, JF(DD)
    }

    function FF(DD, JD) {
      var FD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var kD = Object.getOwnPropertySymbols(DD);
        JD && (kD = kD.filter((function(JD) {
          return Object.getOwnPropertyDescriptor(DD, JD).enumerable
        }))), FD.push.apply(FD, kD)
      }
      return FD
    }

    function kF(DD) {
      for (var JD = 1; JD < arguments.length; JD++) {
        var FD = null != arguments[JD] ? arguments[JD] : {};
        JD % 2 ? FF(Object(FD), !0).forEach((function(JD) {
          sF(DD, JD, FD[JD])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(FD)) : FF(Object(FD)).forEach((function(JD) {
          Object.defineProperty(DD, JD, Object.getOwnPropertyDescriptor(FD, JD))
        }))
      }
      return DD
    }

    function sF(DD, JD, FD) {
      return (JD = function(DD) {
        var JD = function(DD, JD) {
          if ("object" != JF(DD) || !DD) return DD;
          var FD = DD[Symbol.toPrimitive];
          if (void 0 !== FD) {
            var kD = FD.call(DD, JD || "default");
            if ("object" != JF(kD)) return kD;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === JD ? String : Number)(DD)
        }(DD, "string");
        return "symbol" == JF(JD) ? JD : JD + ""
      }(JD)) in DD ? Object.defineProperty(DD, JD, {
        value: FD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[JD] = FD, DD
    }

    function UF(DD) {
      var JD, FD, sD, UD = DD.element,
        xD = DD.tooltipEventType,
        dD = DD.isActive,
        uD = DD.activeCoordinate,
        pD = DD.activePayload,
        zD = DD.offset,
        jD = DD.activeTooltipIndex,
        tD = DD.tooltipAxisBandSize,
        eD = DD.layout,
        yD = DD.chartName,
        hD = null !== (JD = UD.props.cursor) && void 0 !== JD ? JD : null === (FD = UD.type.defaultProps) || void 0 === FD ? void 0 : FD.cursor;
      if (!UD || !hD || !dD || !uD || "ScatterChart" !== yD && "axis" !== xD) return null;
      var GD = oJ.b;
      if ("ScatterChart" === yD) sD = uD, GD = wJ;
      else if ("BarChart" === yD) sD = function(DD, JD, FD, kD) {
        var sD = kD / 2;
        return {
          stroke: "none",
          fill: "#ccc",
          x: "horizontal" === DD ? JD.x - sD : FD.left + .5,
          y: "horizontal" === DD ? FD.top + .5 : JD.y - sD,
          width: "horizontal" === DD ? kD : FD.width - 1,
          height: "horizontal" === DD ? FD.height - 1 : kD
        }
      }(eD, uD, zD, tD), GD = qD.d;
      else if ("radial" === eD) {
        var BD = WJ(uD),
          LD = BD.cx,
          SD = BD.cy,
          fD = BD.radius;
        sD = {
          cx: LD,
          cy: SD,
          startAngle: BD.startAngle,
          endAngle: BD.endAngle,
          innerRadius: fD,
          outerRadius: fD
        }, GD = AJ.c
      } else sD = {
        points: DF(eD, uD, zD)
      }, GD = oJ.b;
      var nD = kF(kF(kF(kF({
        stroke: "#ccc",
        pointerEvents: "none"
      }, zD), sD), (0, ID.e)(hD, !1)), {}, {
        payload: pD,
        payloadIndex: jD,
        className: (0, rD.b)("recharts-tooltip-cursor", hD.className)
      });
      return (0, kD.isValidElement)(hD) ? (0, kD.cloneElement)(hD, nD) : (0, kD.createElement)(GD, nD)
    }
    var xF = FD(9085),
      dF = ["item"],
      uF = ["children", "className", "width", "height", "style", "compact", "title", "desc"];

    function pF(DD) {
      return pF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, pF(DD)
    }

    function zF() {
      return zF = Object.assign ? Object.assign.bind() : function(DD) {
        for (var JD = 1; JD < arguments.length; JD++) {
          var FD = arguments[JD];
          for (var kD in FD) Object.prototype.hasOwnProperty.call(FD, kD) && (DD[kD] = FD[kD])
        }
        return DD
      }, zF.apply(this, arguments)
    }

    function jF(DD, JD) {
      return function(DD) {
        if (Array.isArray(DD)) return DD
      }(DD) || function(DD, JD) {
        var FD = null == DD ? null : "undefined" != typeof Symbol && DD[Symbol.iterator] || DD["@@iterator"];
        if (null != FD) {
          var kD, sD, UD, xD, dD = [],
            uD = !0,
            pD = !1;
          try {
            if (UD = (FD = FD.call(DD)).next, 0 === JD) {
              if (Object(FD) !== FD) return;
              uD = !1
            } else
              for (; !(uD = (kD = UD.call(FD)).done) && (dD.push(kD.value), dD.length !== JD); uD = !0);
          } catch (DD) {
            pD = !0, sD = DD
          } finally {
            try {
              if (!uD && null != FD.return && (xD = FD.return(), Object(xD) !== xD)) return
            } finally {
              if (pD) throw sD
            }
          }
          return dD
        }
      }(DD, JD) || LF(DD, JD) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function tF(DD, JD) {
      if (null == DD) return {};
      var FD, kD, sD = function(DD, JD) {
        if (null == DD) return {};
        var FD = {};
        for (var kD in DD)
          if (Object.prototype.hasOwnProperty.call(DD, kD)) {
            if (JD.indexOf(kD) >= 0) continue;
            FD[kD] = DD[kD]
          } return FD
      }(DD, JD);
      if (Object.getOwnPropertySymbols) {
        var UD = Object.getOwnPropertySymbols(DD);
        for (kD = 0; kD < UD.length; kD++) FD = UD[kD], JD.indexOf(FD) >= 0 || Object.prototype.propertyIsEnumerable.call(DD, FD) && (sD[FD] = DD[FD])
      }
      return sD
    }

    function eF(DD, JD) {
      for (var FD = 0; FD < JD.length; FD++) {
        var kD = JD[FD];
        kD.enumerable = kD.enumerable || !1, kD.configurable = !0, "value" in kD && (kD.writable = !0), Object.defineProperty(DD, IF(kD.key), kD)
      }
    }

    function yF(DD, JD, FD) {
      return JD = rF(JD),
        function(DD, JD) {
          if (JD && ("object" === pF(JD) || "function" === typeof JD)) return JD;
          if (void 0 !== JD) throw new TypeError("Derived constructors may only return object or undefined");
          return function(DD) {
            if (void 0 === DD) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return DD
          }(DD)
        }(DD, hF() ? Reflect.construct(JD, FD || [], rF(DD).constructor) : JD.apply(DD, FD))
    }

    function hF() {
      try {
        var DD = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (DD) {}
      return (hF = function() {
        return !!DD
      })()
    }

    function rF(DD) {
      return rF = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(DD) {
        return DD.__proto__ || Object.getPrototypeOf(DD)
      }, rF(DD)
    }

    function GF(DD, JD) {
      return GF = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(DD, JD) {
        return DD.__proto__ = JD, DD
      }, GF(DD, JD)
    }

    function BF(DD) {
      return function(DD) {
        if (Array.isArray(DD)) return SF(DD)
      }(DD) || function(DD) {
        if ("undefined" !== typeof Symbol && null != DD[Symbol.iterator] || null != DD["@@iterator"]) return Array.from(DD)
      }(DD) || LF(DD) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function LF(DD, JD) {
      if (DD) {
        if ("string" === typeof DD) return SF(DD, JD);
        var FD = Object.prototype.toString.call(DD).slice(8, -1);
        return "Object" === FD && DD.constructor && (FD = DD.constructor.name), "Map" === FD || "Set" === FD ? Array.from(DD) : "Arguments" === FD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FD) ? SF(DD, JD) : void 0
      }
    }

    function SF(DD, JD) {
      (null == JD || JD > DD.length) && (JD = DD.length);
      for (var FD = 0, kD = new Array(JD); FD < JD; FD++) kD[FD] = DD[FD];
      return kD
    }

    function fF(DD, JD) {
      var FD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var kD = Object.getOwnPropertySymbols(DD);
        JD && (kD = kD.filter((function(JD) {
          return Object.getOwnPropertyDescriptor(DD, JD).enumerable
        }))), FD.push.apply(FD, kD)
      }
      return FD
    }

    function nF(DD) {
      for (var JD = 1; JD < arguments.length; JD++) {
        var FD = null != arguments[JD] ? arguments[JD] : {};
        JD % 2 ? fF(Object(FD), !0).forEach((function(JD) {
          qF(DD, JD, FD[JD])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(FD)) : fF(Object(FD)).forEach((function(JD) {
          Object.defineProperty(DD, JD, Object.getOwnPropertyDescriptor(FD, JD))
        }))
      }
      return DD
    }

    function qF(DD, JD, FD) {
      return (JD = IF(JD)) in DD ? Object.defineProperty(DD, JD, {
        value: FD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[JD] = FD, DD
    }

    function IF(DD) {
      var JD = function(DD, JD) {
        if ("object" != pF(DD) || !DD) return DD;
        var FD = DD[Symbol.toPrimitive];
        if (void 0 !== FD) {
          var kD = FD.call(DD, JD || "default");
          if ("object" != pF(kD)) return kD;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === JD ? String : Number)(DD)
      }(DD, "string");
      return "symbol" == pF(JD) ? JD : JD + ""
    }
    var cF = {
        xAxis: ["bottom", "top"],
        yAxis: ["left", "right"]
      },
      CF = {
        width: "100%",
        height: "100%"
      },
      ZF = {
        x: 0,
        y: 0
      };

    function VF(DD) {
      return DD
    }
    var bF = function(DD, JD) {
      var FD = JD.graphicalItems,
        kD = JD.dataStartIndex,
        sD = JD.dataEndIndex,
        UD = (null !== FD && void 0 !== FD ? FD : []).reduce((function(DD, JD) {
          var FD = JD.props.data;
          return FD && FD.length ? [].concat(BF(DD), BF(FD)) : DD
        }), []);
      return UD.length > 0 ? UD : DD && DD.length && (0, VD.A)(kD) && (0, VD.A)(sD) ? DD.slice(kD, sD + 1) : []
    };

    function TF(DD) {
      return "number" === DD ? [0, "auto"] : void 0
    }
    var iF = function(DD, JD, FD, kD) {
        var sD = DD.graphicalItems,
          UD = DD.tooltipAxis,
          xD = bF(JD, DD);
        return FD < 0 || !sD || !sD.length || FD >= xD.length ? null : sD.reduce((function(sD, dD) {
          var uD, pD, zD = null !== (uD = dD.props.data) && void 0 !== uD ? uD : JD;
          if (zD && DD.dataStartIndex + DD.dataEndIndex !== 0 && DD.dataEndIndex - DD.dataStartIndex >= FD && (zD = zD.slice(DD.dataStartIndex, DD.dataEndIndex + 1)), UD.dataKey && !UD.allowDuplicatedCategory) {
            var jD = void 0 === zD ? xD : zD;
            pD = (0, VD.h)(jD, UD.dataKey, kD)
          } else pD = zD && zD[FD] || xD[FD];
          return pD ? [].concat(BF(sD), [(0, ZD.cb)(dD, pD)]) : sD
        }), [])
      },
      mF = function(DD, JD, FD, kD) {
        var sD = kD || {
            x: DD.chartX,
            y: DD.chartY
          },
          UD = function(DD, JD) {
            return "horizontal" === JD ? DD.x : "vertical" === JD ? DD.y : "centric" === JD ? DD.angle : DD.radius
          }(sD, FD),
          xD = DD.orderedTooltipTicks,
          dD = DD.tooltipAxis,
          uD = DD.tooltipTicks,
          pD = (0, ZD.h)(UD, xD, uD, dD);
        if (pD >= 0 && uD) {
          var zD = uD[pD] && uD[pD].value,
            jD = iF(DD, JD, pD, zD),
            tD = function(DD, JD, FD, kD) {
              var sD = JD.find((function(DD) {
                return DD && DD.index === FD
              }));
              if (sD) {
                if ("horizontal" === DD) return {
                  x: sD.coordinate,
                  y: kD.y
                };
                if ("vertical" === DD) return {
                  x: kD.x,
                  y: sD.coordinate
                };
                if ("centric" === DD) {
                  var UD = sD.coordinate,
                    xD = kD.radius;
                  return nF(nF(nF({}, kD), (0, bJ.d)(kD.cx, kD.cy, xD, UD)), {}, {
                    angle: UD,
                    radius: xD
                  })
                }
                var dD = sD.coordinate,
                  uD = kD.angle;
                return nF(nF(nF({}, kD), (0, bJ.d)(kD.cx, kD.cy, dD, uD)), {}, {
                  angle: uD,
                  radius: dD
                })
              }
              return ZF
            }(FD, xD, pD, sD);
          return {
            activeTooltipIndex: pD,
            activeLabel: zD,
            activePayload: jD,
            activeCoordinate: tD
          }
        }
        return null
      },
      KF = function(DD, JD) {
        var FD = JD.axes,
          kD = JD.graphicalItems,
          sD = JD.axisType,
          xD = JD.axisIdKey,
          dD = JD.stackGroups,
          uD = JD.dataStartIndex,
          zD = JD.dataEndIndex,
          jD = DD.layout,
          tD = DD.children,
          eD = DD.stackOffset,
          yD = (0, ZD.jb)(jD, sD);
        return FD.reduce((function(JD, FD) {
          var hD, rD = void 0 !== FD.type.defaultProps ? nF(nF({}, FD.type.defaultProps), FD.props) : FD.props,
            GD = rD.type,
            BD = rD.dataKey,
            LD = rD.allowDataOverflow,
            SD = rD.allowDuplicatedCategory,
            fD = rD.scale,
            nD = rD.ticks,
            qD = rD.includeHidden,
            ID = rD[xD];
          if (JD[ID]) return JD;
          var cD, CD, bD, TD = bF(DD.data, {
              graphicalItems: kD.filter((function(DD) {
                var JD;
                return (xD in DD.props ? DD.props[xD] : null === (JD = DD.type.defaultProps) || void 0 === JD ? void 0 : JD[xD]) === ID
              })),
              dataStartIndex: uD,
              dataEndIndex: zD
            }),
            iD = TD.length;
          (function(DD, JD, FD) {
            if ("number" === FD && !0 === JD && Array.isArray(DD)) {
              var kD = null === DD || void 0 === DD ? void 0 : DD[0],
                sD = null === DD || void 0 === DD ? void 0 : DD[1];
              if (kD && sD && (0, VD.A)(kD) && (0, VD.A)(sD)) return !0
            }
            return !1
          })(rD.domain, LD, GD) && (cD = (0, ZD.ub)(rD.domain, null, LD), !yD || "number" !== GD && "auto" === fD || (bD = (0, ZD.J)(TD, BD, "category")));
          var mD = TF(GD);
          if (!cD || 0 === cD.length) {
            var KD, ED = null !== (KD = rD.domain) && void 0 !== KD ? KD : mD;
            if (BD) {
              if (cD = (0, ZD.J)(TD, BD, GD), "category" === GD && yD) {
                var YD = (0, VD.r)(cD);
                SD && YD ? (CD = cD, cD = pD()(0, iD)) : SD || (cD = (0, ZD.nb)(ED, cD, FD).reduce((function(DD, JD) {
                  return DD.indexOf(JD) >= 0 ? DD : [].concat(BF(DD), [JD])
                }), []))
              } else if ("category" === GD) cD = SD ? cD.filter((function(DD) {
                return "" !== DD && !UD()(DD)
              })) : (0, ZD.nb)(ED, cD, FD).reduce((function(DD, JD) {
                return DD.indexOf(JD) >= 0 || "" === JD || UD()(JD) ? DD : [].concat(BF(DD), [JD])
              }), []);
              else if ("number" === GD) {
                var MD = (0, ZD.pb)(TD, kD.filter((function(DD) {
                  var JD, FD, kD = xD in DD.props ? DD.props[xD] : null === (JD = DD.type.defaultProps) || void 0 === JD ? void 0 : JD[xD],
                    sD = "hide" in DD.props ? DD.props.hide : null === (FD = DD.type.defaultProps) || void 0 === FD ? void 0 : FD.hide;
                  return kD === ID && (qD || !sD)
                })), BD, sD, jD);
                MD && (cD = MD)
              }!yD || "number" !== GD && "auto" === fD || (bD = (0, ZD.J)(TD, BD, "category"))
            } else cD = yD ? pD()(0, iD) : dD && dD[ID] && dD[ID].hasStack && "number" === GD ? "expand" === eD ? [0, 1] : (0, ZD.O)(dD[ID].stackGroups, uD, zD) : (0, ZD.M)(TD, kD.filter((function(DD) {
              var JD = xD in DD.props ? DD.props[xD] : DD.type.defaultProps[xD],
                FD = "hide" in DD.props ? DD.props.hide : DD.type.defaultProps.hide;
              return JD === ID && (qD || !FD)
            })), GD, jD, !0);
            if ("number" === GD) cD = VJ(tD, cD, ID, sD, nD), ED && (cD = (0, ZD.ub)(ED, cD, LD));
            else if ("category" === GD && ED) {
              var ND = ED;
              cD.every((function(DD) {
                return ND.indexOf(DD) >= 0
              })) && (cD = ND)
            }
          }
          return nF(nF({}, JD), {}, qF({}, ID, nF(nF({}, rD), {}, {
            axisType: sD,
            domain: cD,
            categoricalDomain: bD,
            duplicateDomain: CD,
            originalDomain: null !== (hD = rD.domain) && void 0 !== hD ? hD : mD,
            isCategorical: yD,
            layout: jD
          })))
        }), {})
      },
      EF = function(DD, JD) {
        var FD = JD.axisType,
          kD = void 0 === FD ? "xAxis" : FD,
          sD = JD.AxisComp,
          UD = JD.graphicalItems,
          xD = JD.stackGroups,
          dD = JD.dataStartIndex,
          uD = JD.dataEndIndex,
          zD = DD.children,
          tD = "".concat(kD, "Id"),
          eD = (0, ID.h)(zD, sD),
          yD = {};
        return eD && eD.length ? yD = KF(DD, {
          axes: eD,
          graphicalItems: UD,
          axisType: kD,
          axisIdKey: tD,
          stackGroups: xD,
          dataStartIndex: dD,
          dataEndIndex: uD
        }) : UD && UD.length && (yD = function(DD, JD) {
          var FD = JD.graphicalItems,
            kD = JD.Axis,
            sD = JD.axisType,
            UD = JD.axisIdKey,
            xD = JD.stackGroups,
            dD = JD.dataStartIndex,
            uD = JD.dataEndIndex,
            zD = DD.layout,
            tD = DD.children,
            eD = bF(DD.data, {
              graphicalItems: FD,
              dataStartIndex: dD,
              dataEndIndex: uD
            }),
            yD = eD.length,
            hD = (0, ZD.jb)(zD, sD),
            rD = -1;
          return FD.reduce((function(DD, JD) {
            var GD, BD = (void 0 !== JD.type.defaultProps ? nF(nF({}, JD.type.defaultProps), JD.props) : JD.props)[UD],
              LD = TF("number");
            return DD[BD] ? DD : (rD++, hD ? GD = pD()(0, yD) : xD && xD[BD] && xD[BD].hasStack ? (GD = (0, ZD.O)(xD[BD].stackGroups, dD, uD), GD = VJ(tD, GD, BD, sD)) : (GD = (0, ZD.ub)(LD, (0, ZD.M)(eD, FD.filter((function(DD) {
              var JD, FD, kD = UD in DD.props ? DD.props[UD] : null === (JD = DD.type.defaultProps) || void 0 === JD ? void 0 : JD[UD],
                sD = "hide" in DD.props ? DD.props.hide : null === (FD = DD.type.defaultProps) || void 0 === FD ? void 0 : FD.hide;
              return kD === BD && !sD
            })), "number", zD), kD.defaultProps.allowDataOverflow), GD = VJ(tD, GD, BD, sD)), nF(nF({}, DD), {}, qF({}, BD, nF(nF({
              axisType: sD
            }, kD.defaultProps), {}, {
              hide: !0,
              orientation: jD()(cF, "".concat(sD, ".").concat(rD % 2), null),
              domain: GD,
              originalDomain: LD,
              isCategorical: hD,
              layout: zD
            }))))
          }), {})
        }(DD, {
          Axis: sD,
          graphicalItems: UD,
          axisType: kD,
          axisIdKey: tD,
          stackGroups: xD,
          dataStartIndex: dD,
          dataEndIndex: uD
        })), yD
      },
      YF = function(DD) {
        var JD = DD.children,
          FD = DD.defaultShowTooltip,
          kD = (0, ID.j)(JD, OD),
          sD = 0,
          UD = 0;
        return DD.data && 0 !== DD.data.length && (UD = DD.data.length - 1), kD && kD.props && (kD.props.startIndex >= 0 && (sD = kD.props.startIndex), kD.props.endIndex >= 0 && (UD = kD.props.endIndex)), {
          chartX: 0,
          chartY: 0,
          dataStartIndex: sD,
          dataEndIndex: UD,
          activeTooltipIndex: -1,
          isTooltipActive: Boolean(FD)
        }
      },
      MF = function(DD) {
        return "horizontal" === DD ? {
          numericAxisName: "yAxis",
          cateAxisName: "xAxis"
        } : "vertical" === DD ? {
          numericAxisName: "xAxis",
          cateAxisName: "yAxis"
        } : "centric" === DD ? {
          numericAxisName: "radiusAxis",
          cateAxisName: "angleAxis"
        } : {
          numericAxisName: "angleAxis",
          cateAxisName: "radiusAxis"
        }
      },
      NF = function(DD, JD) {
        return "xAxis" === JD ? DD[JD].width : "yAxis" === JD ? DD[JD].height : void 0
      },
      aF = function(DD) {
        var JD = DD.chartName,
          FD = DD.GraphicalChild,
          sD = DD.defaultTooltipEventType,
          xD = void 0 === sD ? "axis" : sD,
          uD = DD.validateTooltipEventTypes,
          pD = void 0 === uD ? ["axis"] : uD,
          zD = DD.axisComponents,
          tD = DD.legendContent,
          yD = DD.formatAxisMap,
          cD = DD.defaultProps,
          CD = function(DD, JD) {
            var FD = JD.graphicalItems,
              kD = JD.stackGroups,
              sD = JD.offset,
              xD = JD.updateId,
              dD = JD.dataStartIndex,
              uD = JD.dataEndIndex,
              pD = DD.barSize,
              jD = DD.layout,
              tD = DD.barGap,
              eD = DD.barCategoryGap,
              yD = DD.maxBarSize,
              hD = MF(jD),
              rD = hD.numericAxisName,
              BD = hD.cateAxisName,
              LD = function(DD) {
                return !(!DD || !DD.length) && DD.some((function(DD) {
                  var JD = (0, ID.m)(DD && DD.type);
                  return JD && JD.indexOf("Bar") >= 0
                }))
              }(FD),
              SD = [];
            return FD.forEach((function(FD, hD) {
              var fD = bF(DD.data, {
                  graphicalItems: [FD],
                  dataStartIndex: dD,
                  dataEndIndex: uD
                }),
                nD = void 0 !== FD.type.defaultProps ? nF(nF({}, FD.type.defaultProps), FD.props) : FD.props,
                qD = nD.dataKey,
                cD = nD.maxBarSize,
                CD = nD["".concat(rD, "Id")],
                VD = nD["".concat(BD, "Id")],
                bD = zD.reduce((function(DD, FD) {
                  var kD = JD["".concat(FD.axisType, "Map")],
                    sD = nD["".concat(FD.axisType, "Id")];
                  kD && kD[sD] || "zAxis" === FD.axisType || (0, GD.b)(!1);
                  var UD = kD[sD];
                  return nF(nF({}, DD), {}, qF(qF({}, FD.axisType, UD), "".concat(FD.axisType, "Ticks"), (0, ZD.X)(UD)))
                }), {}),
                TD = bD[BD],
                iD = bD["".concat(BD, "Ticks")],
                mD = kD && kD[CD] && kD[CD].hasStack && (0, ZD.V)(FD, kD[CD].stackGroups),
                KD = (0, ID.m)(FD.type).indexOf("Bar") >= 0,
                ED = (0, ZD.t)(TD, iD),
                YD = [],
                MD = LD && (0, ZD.w)({
                  barSize: pD,
                  stackGroups: kD,
                  totalSize: NF(bD, BD)
                });
              if (KD) {
                var ND, aD, RD = UD()(cD) ? yD : cD,
                  HD = null !== (ND = null !== (aD = (0, ZD.t)(TD, iD, !0)) && void 0 !== aD ? aD : RD) && void 0 !== ND ? ND : 0;
                YD = (0, ZD.u)({
                  barGap: tD,
                  barCategoryGap: eD,
                  bandSize: HD !== ED ? HD : ED,
                  sizeList: MD[VD],
                  maxBarSize: RD
                }), HD !== ED && (YD = YD.map((function(DD) {
                  return nF(nF({}, DD), {}, {
                    position: nF(nF({}, DD.position), {}, {
                      offset: DD.position.offset - HD / 2
                    })
                  })
                })))
              }
              var oD = FD && FD.type && FD.type.getComposedData;
              oD && SD.push({
                props: nF(nF({}, oD(nF(nF({}, bD), {}, {
                  displayedData: fD,
                  props: DD,
                  dataKey: qD,
                  item: FD,
                  bandSize: ED,
                  barPosition: YD,
                  offset: sD,
                  stackedData: mD,
                  layout: jD,
                  dataStartIndex: dD,
                  dataEndIndex: uD
                }))), {}, qF(qF(qF({
                  key: FD.key || "item-".concat(hD)
                }, rD, bD[rD]), BD, bD[BD]), "animationId", xD)),
                childIndex: (0, ID.u)(FD, DD.children),
                item: FD
              })
            })), SD
          },
          bD = function(DD, kD) {
            var sD = DD.props,
              UD = DD.dataStartIndex,
              xD = DD.dataEndIndex,
              dD = DD.updateId;
            if (!(0, ID.C)({
                props: sD
              })) return null;
            var uD = sD.children,
              pD = sD.layout,
              tD = sD.stackOffset,
              hD = sD.data,
              rD = sD.reverseStackOrder,
              GD = MF(pD),
              BD = GD.numericAxisName,
              LD = GD.cateAxisName,
              SD = (0, ID.h)(uD, FD),
              nD = (0, ZD.T)(hD, SD, "".concat(BD, "Id"), "".concat(LD, "Id"), tD, rD),
              qD = zD.reduce((function(DD, JD) {
                var FD = "".concat(JD.axisType, "Map");
                return nF(nF({}, DD), {}, qF({}, FD, EF(sD, nF(nF({}, JD), {}, {
                  graphicalItems: SD,
                  stackGroups: JD.axisType === BD && nD,
                  dataStartIndex: UD,
                  dataEndIndex: xD
                }))))
              }), {}),
              cD = function(DD, JD) {
                var FD = DD.props,
                  kD = DD.graphicalItems,
                  sD = DD.xAxisMap,
                  UD = void 0 === sD ? {} : sD,
                  xD = DD.yAxisMap,
                  dD = void 0 === xD ? {} : xD,
                  uD = FD.width,
                  pD = FD.height,
                  zD = FD.children,
                  tD = FD.margin || {},
                  eD = (0, ID.j)(zD, OD),
                  yD = (0, ID.j)(zD, fD.b),
                  hD = Object.keys(dD).reduce((function(DD, JD) {
                    var FD = dD[JD],
                      kD = FD.orientation;
                    return FD.mirror || FD.hide ? DD : nF(nF({}, DD), {}, qF({}, kD, DD[kD] + FD.width))
                  }), {
                    left: tD.left || 0,
                    right: tD.right || 0
                  }),
                  rD = Object.keys(UD).reduce((function(DD, JD) {
                    var FD = UD[JD],
                      kD = FD.orientation;
                    return FD.mirror || FD.hide ? DD : nF(nF({}, DD), {}, qF({}, kD, jD()(DD, "".concat(kD)) + FD.height))
                  }), {
                    top: tD.top || 0,
                    bottom: tD.bottom || 0
                  }),
                  GD = nF(nF({}, rD), hD),
                  BD = GD.bottom;
                eD && (GD.bottom += eD.props.height || OD.defaultProps.height), yD && JD && (GD = (0, ZD.e)(GD, kD, FD, JD));
                var LD = uD - GD.left - GD.right,
                  SD = pD - GD.top - GD.bottom;
                return nF(nF({
                  brushBottom: BD
                }, GD), {}, {
                  width: Math.max(LD, 0),
                  height: Math.max(SD, 0)
                })
              }(nF(nF({}, qD), {}, {
                props: sD,
                graphicalItems: SD
              }), null === kD || void 0 === kD ? void 0 : kD.legendBBox);
            Object.keys(qD).forEach((function(DD) {
              qD[DD] = yD(sD, qD[DD], cD, DD.replace("Map", ""), JD)
            }));
            var bD = function(DD) {
                var JD = (0, VD.i)(DD),
                  FD = (0, ZD.X)(JD, !1, !0);
                return {
                  tooltipTicks: FD,
                  orderedTooltipTicks: eD()(FD, (function(DD) {
                    return DD.coordinate
                  })),
                  tooltipAxis: JD,
                  tooltipAxisBandSize: (0, ZD.t)(JD, FD)
                }
              }(qD["".concat(LD, "Map")]),
              TD = CD(sD, nF(nF({}, qD), {}, {
                dataStartIndex: UD,
                dataEndIndex: xD,
                updateId: dD,
                graphicalItems: SD,
                stackGroups: nD,
                offset: cD
              }));
            return nF(nF({
              formattedGraphicalItems: TD,
              graphicalItems: SD,
              offset: cD,
              stackGroups: nD
            }, bD), qD)
          },
          TD = function(DD) {
            function FD(DD) {
              var sD, xD, uD;
              return function(DD, JD) {
                if (!(DD instanceof JD)) throw new TypeError("Cannot call a class as a function")
              }(this, FD), qF(uD = yF(this, FD, [DD]), "eventEmitterSymbol", Symbol("rechartsEventEmitter")), qF(uD, "accessibilityManager", new RJ), qF(uD, "handleLegendBBoxUpdate", (function(DD) {
                if (DD) {
                  var JD = uD.state,
                    FD = JD.dataStartIndex,
                    kD = JD.dataEndIndex,
                    sD = JD.updateId;
                  uD.setState(nF({
                    legendBBox: DD
                  }, bD({
                    props: uD.props,
                    dataStartIndex: FD,
                    dataEndIndex: kD,
                    updateId: sD
                  }, nF(nF({}, uD.state), {}, {
                    legendBBox: DD
                  }))))
                }
              })), qF(uD, "handleReceiveSyncEvent", (function(DD, JD, FD) {
                if (uD.props.syncId === DD) {
                  if (FD === uD.eventEmitterSymbol && "function" !== typeof uD.props.syncMethod) return;
                  uD.applySyncEvent(JD)
                }
              })), qF(uD, "handleBrushChange", (function(DD) {
                var JD = DD.startIndex,
                  FD = DD.endIndex;
                if (JD !== uD.state.dataStartIndex || FD !== uD.state.dataEndIndex) {
                  var kD = uD.state.updateId;
                  uD.setState((function() {
                    return nF({
                      dataStartIndex: JD,
                      dataEndIndex: FD
                    }, bD({
                      props: uD.props,
                      dataStartIndex: JD,
                      dataEndIndex: FD,
                      updateId: kD
                    }, uD.state))
                  })), uD.triggerSyncEvent({
                    dataStartIndex: JD,
                    dataEndIndex: FD
                  })
                }
              })), qF(uD, "handleMouseEnter", (function(DD) {
                var JD = uD.getMouseInfo(DD);
                if (JD) {
                  var FD = nF(nF({}, JD), {}, {
                    isTooltipActive: !0
                  });
                  uD.setState(FD), uD.triggerSyncEvent(FD);
                  var kD = uD.props.onMouseEnter;
                  dD()(kD) && kD(FD, DD)
                }
              })), qF(uD, "triggeredAfterMouseMove", (function(DD) {
                var JD = uD.getMouseInfo(DD),
                  FD = JD ? nF(nF({}, JD), {}, {
                    isTooltipActive: !0
                  }) : {
                    isTooltipActive: !1
                  };
                uD.setState(FD), uD.triggerSyncEvent(FD);
                var kD = uD.props.onMouseMove;
                dD()(kD) && kD(FD, DD)
              })), qF(uD, "handleItemMouseEnter", (function(DD) {
                uD.setState((function() {
                  return {
                    isTooltipActive: !0,
                    activeItem: DD,
                    activePayload: DD.tooltipPayload,
                    activeCoordinate: DD.tooltipPosition || {
                      x: DD.cx,
                      y: DD.cy
                    }
                  }
                }))
              })), qF(uD, "handleItemMouseLeave", (function() {
                uD.setState((function() {
                  return {
                    isTooltipActive: !1
                  }
                }))
              })), qF(uD, "handleMouseMove", (function(DD) {
                DD.persist(), uD.throttleTriggeredAfterMouseMove(DD)
              })), qF(uD, "handleMouseLeave", (function(DD) {
                uD.throttleTriggeredAfterMouseMove.cancel();
                var JD = {
                  isTooltipActive: !1
                };
                uD.setState(JD), uD.triggerSyncEvent(JD);
                var FD = uD.props.onMouseLeave;
                dD()(FD) && FD(JD, DD)
              })), qF(uD, "handleOuterEvent", (function(DD) {
                var JD, FD = (0, ID.n)(DD),
                  kD = jD()(uD.props, "".concat(FD));
                FD && dD()(kD) && kD(null !== (JD = /.*touch.*/i.test(FD) ? uD.getMouseInfo(DD.changedTouches[0]) : uD.getMouseInfo(DD)) && void 0 !== JD ? JD : {}, DD)
              })), qF(uD, "handleClick", (function(DD) {
                var JD = uD.getMouseInfo(DD);
                if (JD) {
                  var FD = nF(nF({}, JD), {}, {
                    isTooltipActive: !0
                  });
                  uD.setState(FD), uD.triggerSyncEvent(FD);
                  var kD = uD.props.onClick;
                  dD()(kD) && kD(FD, DD)
                }
              })), qF(uD, "handleMouseDown", (function(DD) {
                var JD = uD.props.onMouseDown;
                dD()(JD) && JD(uD.getMouseInfo(DD), DD)
              })), qF(uD, "handleMouseUp", (function(DD) {
                var JD = uD.props.onMouseUp;
                dD()(JD) && JD(uD.getMouseInfo(DD), DD)
              })), qF(uD, "handleTouchMove", (function(DD) {
                null != DD.changedTouches && DD.changedTouches.length > 0 && uD.throttleTriggeredAfterMouseMove(DD.changedTouches[0])
              })), qF(uD, "handleTouchStart", (function(DD) {
                null != DD.changedTouches && DD.changedTouches.length > 0 && uD.handleMouseDown(DD.changedTouches[0])
              })), qF(uD, "handleTouchEnd", (function(DD) {
                null != DD.changedTouches && DD.changedTouches.length > 0 && uD.handleMouseUp(DD.changedTouches[0])
              })), qF(uD, "handleDoubleClick", (function(DD) {
                var JD = uD.props.onDoubleClick;
                dD()(JD) && JD(uD.getMouseInfo(DD), DD)
              })), qF(uD, "handleContextMenu", (function(DD) {
                var JD = uD.props.onContextMenu;
                dD()(JD) && JD(uD.getMouseInfo(DD), DD)
              })), qF(uD, "triggerSyncEvent", (function(DD) {
                void 0 !== uD.props.syncId && mJ.emit(KJ, uD.props.syncId, DD, uD.eventEmitterSymbol)
              })), qF(uD, "applySyncEvent", (function(DD) {
                var JD = uD.props,
                  FD = JD.layout,
                  kD = JD.syncMethod,
                  sD = uD.state.updateId,
                  UD = DD.dataStartIndex,
                  xD = DD.dataEndIndex;
                if (void 0 !== DD.dataStartIndex || void 0 !== DD.dataEndIndex) uD.setState(nF({
                  dataStartIndex: UD,
                  dataEndIndex: xD
                }, bD({
                  props: uD.props,
                  dataStartIndex: UD,
                  dataEndIndex: xD,
                  updateId: sD
                }, uD.state)));
                else if (void 0 !== DD.activeTooltipIndex) {
                  var dD = DD.chartX,
                    pD = DD.chartY,
                    zD = DD.activeTooltipIndex,
                    jD = uD.state,
                    tD = jD.offset,
                    eD = jD.tooltipTicks;
                  if (!tD) return;
                  if ("function" === typeof kD) zD = kD(eD, DD);
                  else if ("value" === kD) {
                    zD = -1;
                    for (var yD = 0; yD < eD.length; yD++)
                      if (eD[yD].value === DD.activeLabel) {
                        zD = yD;
                        break
                      }
                  }
                  var hD = nF(nF({}, tD), {}, {
                      x: tD.left,
                      y: tD.top
                    }),
                    rD = Math.min(dD, hD.x + hD.width),
                    GD = Math.min(pD, hD.y + hD.height),
                    BD = eD[zD] && eD[zD].value,
                    LD = iF(uD.state, uD.props.data, zD),
                    SD = eD[zD] ? {
                      x: "horizontal" === FD ? eD[zD].coordinate : rD,
                      y: "horizontal" === FD ? GD : eD[zD].coordinate
                    } : ZF;
                  uD.setState(nF(nF({}, DD), {}, {
                    activeLabel: BD,
                    activeCoordinate: SD,
                    activePayload: LD,
                    activeTooltipIndex: zD
                  }))
                } else uD.setState(DD)
              })), qF(uD, "renderCursor", (function(DD) {
                var FD, sD = uD.state,
                  UD = sD.isTooltipActive,
                  xD = sD.activeCoordinate,
                  dD = sD.activePayload,
                  pD = sD.offset,
                  zD = sD.activeTooltipIndex,
                  jD = sD.tooltipAxisBandSize,
                  tD = uD.getTooltipEventType(),
                  eD = null !== (FD = DD.props.active) && void 0 !== FD ? FD : UD,
                  yD = uD.props.layout,
                  hD = DD.key || "_recharts-cursor";
                return kD.createElement(UF, {
                  key: hD,
                  activeCoordinate: xD,
                  activePayload: dD,
                  activeTooltipIndex: zD,
                  chartName: JD,
                  element: DD,
                  isActive: eD,
                  layout: yD,
                  offset: pD,
                  tooltipAxisBandSize: jD,
                  tooltipEventType: tD
                })
              })), qF(uD, "renderPolarAxis", (function(DD, JD, FD) {
                var sD = jD()(DD, "type.axisType"),
                  UD = jD()(uD.state, "".concat(sD, "Map")),
                  xD = DD.type.defaultProps,
                  dD = void 0 !== xD ? nF(nF({}, xD), DD.props) : DD.props,
                  pD = UD && UD[dD["".concat(sD, "Id")]];
                return (0, kD.cloneElement)(DD, nF(nF({}, pD), {}, {
                  className: (0, rD.b)(sD, pD.className),
                  key: DD.key || "".concat(JD, "-").concat(FD),
                  ticks: (0, ZD.X)(pD, !0)
                }))
              })), qF(uD, "renderPolarGrid", (function(DD) {
                var JD = DD.props,
                  FD = JD.radialLines,
                  sD = JD.polarAngles,
                  UD = JD.polarRadius,
                  xD = uD.state,
                  dD = xD.radiusAxisMap,
                  pD = xD.angleAxisMap,
                  zD = (0, VD.i)(dD),
                  jD = (0, VD.i)(pD),
                  tD = jD.cx,
                  eD = jD.cy,
                  yD = jD.innerRadius,
                  hD = jD.outerRadius;
                return (0, kD.cloneElement)(DD, {
                  polarAngles: Array.isArray(sD) ? sD : (0, ZD.X)(jD, !0).map((function(DD) {
                    return DD.coordinate
                  })),
                  polarRadius: Array.isArray(UD) ? UD : (0, ZD.X)(zD, !0).map((function(DD) {
                    return DD.coordinate
                  })),
                  cx: tD,
                  cy: eD,
                  innerRadius: yD,
                  outerRadius: hD,
                  key: DD.key || "polar-grid",
                  radialLines: FD
                })
              })), qF(uD, "renderLegend", (function() {
                var DD = uD.state.formattedGraphicalItems,
                  JD = uD.props,
                  FD = JD.children,
                  sD = JD.width,
                  UD = JD.height,
                  xD = uD.props.margin || {},
                  dD = sD - (xD.left || 0) - (xD.right || 0),
                  pD = (0, XD.d)({
                    children: FD,
                    formattedGraphicalItems: DD,
                    legendWidth: dD,
                    legendContent: tD
                  });
                if (!pD) return null;
                var zD = pD.item,
                  jD = tF(pD, dF);
                return (0, kD.cloneElement)(zD, nF(nF({}, jD), {}, {
                  chartWidth: sD,
                  chartHeight: UD,
                  margin: xD,
                  onBBoxUpdate: uD.handleLegendBBoxUpdate
                }))
              })), qF(uD, "renderTooltip", (function() {
                var DD, JD = uD.props,
                  FD = JD.children,
                  sD = JD.accessibilityLayer,
                  UD = (0, ID.j)(FD, SD.b);
                if (!UD) return null;
                var xD = uD.state,
                  dD = xD.isTooltipActive,
                  pD = xD.activeCoordinate,
                  zD = xD.activePayload,
                  jD = xD.activeLabel,
                  tD = xD.offset,
                  eD = null !== (DD = UD.props.active) && void 0 !== DD ? DD : dD;
                return (0, kD.cloneElement)(UD, {
                  viewBox: nF(nF({}, tD), {}, {
                    x: tD.left,
                    y: tD.top
                  }),
                  active: eD,
                  label: jD,
                  payload: eD ? zD : [],
                  coordinate: pD,
                  accessibilityLayer: sD
                })
              })), qF(uD, "renderBrush", (function(DD) {
                var JD = uD.props,
                  FD = JD.margin,
                  sD = JD.data,
                  UD = uD.state,
                  xD = UD.offset,
                  dD = UD.dataStartIndex,
                  pD = UD.dataEndIndex,
                  zD = UD.updateId;
                return (0, kD.cloneElement)(DD, {
                  key: DD.key || "_recharts-brush",
                  onChange: (0, ZD.l)(uD.handleBrushChange, DD.props.onChange),
                  data: sD,
                  x: (0, VD.A)(DD.props.x) ? DD.props.x : xD.left,
                  y: (0, VD.A)(DD.props.y) ? DD.props.y : xD.top + xD.height + xD.brushBottom - (FD.bottom || 0),
                  width: (0, VD.A)(DD.props.width) ? DD.props.width : xD.width,
                  startIndex: dD,
                  endIndex: pD,
                  updateId: "brush-".concat(zD)
                })
              })), qF(uD, "renderReferenceElement", (function(DD, JD, FD) {
                if (!DD) return null;
                var sD = uD.clipPathId,
                  UD = uD.state,
                  xD = UD.xAxisMap,
                  dD = UD.yAxisMap,
                  pD = UD.offset,
                  zD = DD.type.defaultProps || {},
                  jD = DD.props,
                  tD = jD.xAxisId,
                  eD = void 0 === tD ? zD.xAxisId : tD,
                  yD = jD.yAxisId,
                  hD = void 0 === yD ? zD.yAxisId : yD;
                return (0, kD.cloneElement)(DD, {
                  key: DD.key || "".concat(JD, "-").concat(FD),
                  xAxis: xD[eD],
                  yAxis: dD[hD],
                  viewBox: {
                    x: pD.left,
                    y: pD.top,
                    width: pD.width,
                    height: pD.height
                  },
                  clipPathId: sD
                })
              })), qF(uD, "renderActivePoints", (function(DD) {
                var JD = DD.item,
                  kD = DD.activePoint,
                  sD = DD.basePoint,
                  UD = DD.childIndex,
                  xD = DD.isRange,
                  dD = [],
                  uD = JD.props.key,
                  pD = void 0 !== JD.item.type.defaultProps ? nF(nF({}, JD.item.type.defaultProps), JD.item.props) : JD.item.props,
                  zD = pD.activeDot,
                  jD = nF(nF({
                    index: UD,
                    dataKey: pD.dataKey,
                    cx: kD.x,
                    cy: kD.y,
                    r: 4,
                    fill: (0, ZD.P)(JD.item),
                    strokeWidth: 2,
                    stroke: "#fff",
                    payload: kD.payload,
                    value: kD.value
                  }, (0, ID.e)(zD, !1)), (0, EJ.l)(zD));
                return dD.push(FD.renderActiveDot(zD, jD, "".concat(uD, "-activePoint-").concat(UD))), sD ? dD.push(FD.renderActiveDot(zD, nF(nF({}, jD), {}, {
                  cx: sD.x,
                  cy: sD.y
                }), "".concat(uD, "-basePoint-").concat(UD))) : xD && dD.push(null), dD
              })), qF(uD, "renderGraphicChild", (function(DD, JD, FD) {
                var sD = uD.filterFormatItem(DD, JD, FD);
                if (!sD) return null;
                var xD = uD.getTooltipEventType(),
                  dD = uD.state,
                  pD = dD.isTooltipActive,
                  zD = dD.tooltipAxis,
                  jD = dD.activeTooltipIndex,
                  tD = dD.activeLabel,
                  eD = uD.props.children,
                  yD = (0, ID.j)(eD, SD.b),
                  hD = sD.props,
                  rD = hD.points,
                  GD = hD.isRange,
                  BD = hD.baseLine,
                  LD = void 0 !== sD.item.type.defaultProps ? nF(nF({}, sD.item.type.defaultProps), sD.item.props) : sD.item.props,
                  fD = LD.activeDot,
                  nD = LD.hide,
                  qD = LD.activeBar,
                  cD = LD.activeShape,
                  CD = Boolean(!nD && pD && yD && (fD || qD || cD)),
                  bD = {};
                "axis" !== xD && yD && "click" === yD.props.trigger ? bD = {
                  onClick: (0, ZD.l)(uD.handleItemMouseEnter, DD.props.onClick)
                } : "axis" !== xD && (bD = {
                  onMouseLeave: (0, ZD.l)(uD.handleItemMouseLeave, DD.props.onMouseLeave),
                  onMouseEnter: (0, ZD.l)(uD.handleItemMouseEnter, DD.props.onMouseEnter)
                });
                var TD = (0, kD.cloneElement)(DD, nF(nF({}, sD.props), bD));
                if (CD) {
                  if (!(jD >= 0)) {
                    var iD, mD = (null !== (iD = uD.getItemByXY(uD.state.activeCoordinate)) && void 0 !== iD ? iD : {
                        graphicalItem: TD
                      }).graphicalItem,
                      KD = mD.item,
                      ED = void 0 === KD ? DD : KD,
                      YD = mD.childIndex,
                      MD = nF(nF(nF({}, sD.props), bD), {}, {
                        activeIndex: YD
                      });
                    return [(0, kD.cloneElement)(ED, MD), null, null]
                  }
                  var ND, aD;
                  if (zD.dataKey && !zD.allowDuplicatedCategory) {
                    var RD = "function" === typeof zD.dataKey ? function(DD) {
                      return "function" === typeof zD.dataKey ? zD.dataKey(DD.payload) : null
                    } : "payload.".concat(zD.dataKey.toString());
                    ND = (0, VD.h)(rD, RD, tD), aD = GD && BD && (0, VD.h)(BD, RD, tD)
                  } else ND = null === rD || void 0 === rD ? void 0 : rD[jD], aD = GD && BD && BD[jD];
                  if (cD || qD) {
                    var HD = void 0 !== DD.props.activeIndex ? DD.props.activeIndex : jD;
                    return [(0, kD.cloneElement)(DD, nF(nF(nF({}, sD.props), bD), {}, {
                      activeIndex: HD
                    })), null, null]
                  }
                  if (!UD()(ND)) return [TD].concat(BF(uD.renderActivePoints({
                    item: sD,
                    activePoint: ND,
                    basePoint: aD,
                    childIndex: jD,
                    isRange: GD
                  })))
                }
                return GD ? [TD, null, null] : [TD, null]
              })), qF(uD, "renderCustomized", (function(DD, JD, FD) {
                return (0, kD.cloneElement)(DD, nF(nF({
                  key: "recharts-customized-".concat(FD)
                }, uD.props), uD.state))
              })), qF(uD, "renderMap", {
                CartesianGrid: {
                  handler: VF,
                  once: !0
                },
                ReferenceArea: {
                  handler: uD.renderReferenceElement
                },
                ReferenceLine: {
                  handler: VF
                },
                ReferenceDot: {
                  handler: uD.renderReferenceElement
                },
                XAxis: {
                  handler: VF
                },
                YAxis: {
                  handler: VF
                },
                Brush: {
                  handler: uD.renderBrush,
                  once: !0
                },
                Bar: {
                  handler: uD.renderGraphicChild
                },
                Line: {
                  handler: uD.renderGraphicChild
                },
                Area: {
                  handler: uD.renderGraphicChild
                },
                Radar: {
                  handler: uD.renderGraphicChild
                },
                RadialBar: {
                  handler: uD.renderGraphicChild
                },
                Scatter: {
                  handler: uD.renderGraphicChild
                },
                Pie: {
                  handler: uD.renderGraphicChild
                },
                Funnel: {
                  handler: uD.renderGraphicChild
                },
                Tooltip: {
                  handler: uD.renderCursor,
                  once: !0
                },
                PolarGrid: {
                  handler: uD.renderPolarGrid,
                  once: !0
                },
                PolarAngleAxis: {
                  handler: uD.renderPolarAxis
                },
                PolarRadiusAxis: {
                  handler: uD.renderPolarAxis
                },
                Customized: {
                  handler: uD.renderCustomized
                }
              }), uD.clipPathId = "".concat(null !== (sD = DD.id) && void 0 !== sD ? sD : (0, VD.J)("recharts"), "-clip"), uD.throttleTriggeredAfterMouseMove = hD()(uD.triggeredAfterMouseMove, null !== (xD = DD.throttleDelay) && void 0 !== xD ? xD : 1e3 / 60), uD.state = {}, uD
            }
            return function(DD, JD) {
              if ("function" !== typeof JD && null !== JD) throw new TypeError("Super expression must either be null or a function");
              DD.prototype = Object.create(JD && JD.prototype, {
                constructor: {
                  value: DD,
                  writable: !0,
                  configurable: !0
                }
              }), Object.defineProperty(DD, "prototype", {
                writable: !1
              }), JD && GF(DD, JD)
            }(FD, DD), sD = FD, uD = [{
              key: "componentDidMount",
              value: function() {
                var DD, JD;
                this.addListener(), this.accessibilityManager.setDetails({
                  container: this.container,
                  offset: {
                    left: null !== (DD = this.props.margin.left) && void 0 !== DD ? DD : 0,
                    top: null !== (JD = this.props.margin.top) && void 0 !== JD ? JD : 0
                  },
                  coordinateList: this.state.tooltipTicks,
                  mouseHandlerCallback: this.triggeredAfterMouseMove,
                  layout: this.props.layout
                }), this.displayDefaultTooltip()
              }
            }, {
              key: "displayDefaultTooltip",
              value: function() {
                var DD = this.props,
                  JD = DD.children,
                  FD = DD.data,
                  kD = DD.height,
                  sD = DD.layout,
                  UD = (0, ID.j)(JD, SD.b);
                if (UD) {
                  var xD = UD.props.defaultIndex;
                  if (!("number" !== typeof xD || xD < 0 || xD > this.state.tooltipTicks.length - 1)) {
                    var dD = this.state.tooltipTicks[xD] && this.state.tooltipTicks[xD].value,
                      uD = iF(this.state, FD, xD, dD),
                      pD = this.state.tooltipTicks[xD].coordinate,
                      zD = (this.state.offset.top + kD) / 2,
                      jD = "horizontal" === sD ? {
                        x: pD,
                        y: zD
                      } : {
                        y: pD,
                        x: zD
                      },
                      tD = this.state.formattedGraphicalItems.find((function(DD) {
                        return "Scatter" === DD.item.type.name
                      }));
                    tD && (jD = nF(nF({}, jD), tD.props.points[xD].tooltipPosition), uD = tD.props.points[xD].tooltipPayload);
                    var eD = {
                      activeTooltipIndex: xD,
                      isTooltipActive: !0,
                      activeLabel: dD,
                      activePayload: uD,
                      activeCoordinate: jD
                    };
                    this.setState(eD), this.renderCursor(UD), this.accessibilityManager.setIndex(xD)
                  }
                }
              }
            }, {
              key: "getSnapshotBeforeUpdate",
              value: function(DD, JD) {
                return this.props.accessibilityLayer ? (this.state.tooltipTicks !== JD.tooltipTicks && this.accessibilityManager.setDetails({
                  coordinateList: this.state.tooltipTicks
                }), this.props.layout !== DD.layout && this.accessibilityManager.setDetails({
                  layout: this.props.layout
                }), this.props.margin !== DD.margin && this.accessibilityManager.setDetails({
                  offset: {
                    left: null !== (FD = this.props.margin.left) && void 0 !== FD ? FD : 0,
                    top: null !== (kD = this.props.margin.top) && void 0 !== kD ? kD : 0
                  }
                }), null) : null;
                var FD, kD
              }
            }, {
              key: "componentDidUpdate",
              value: function(DD) {
                (0, ID.s)([(0, ID.j)(DD.children, SD.b)], [(0, ID.j)(this.props.children, SD.b)]) || this.displayDefaultTooltip()
              }
            }, {
              key: "componentWillUnmount",
              value: function() {
                this.removeListener(), this.throttleTriggeredAfterMouseMove.cancel()
              }
            }, {
              key: "getTooltipEventType",
              value: function() {
                var DD = (0, ID.j)(this.props.children, SD.b);
                if (DD && "boolean" === typeof DD.props.shared) {
                  var JD = DD.props.shared ? "axis" : "item";
                  return pD.indexOf(JD) >= 0 ? JD : xD
                }
                return xD
              }
            }, {
              key: "getMouseInfo",
              value: function(DD) {
                if (!this.container) return null;
                var JD = this.container,
                  FD = JD.getBoundingClientRect(),
                  kD = (0, QD.d)(FD),
                  sD = {
                    chartX: Math.round(DD.pageX - kD.left),
                    chartY: Math.round(DD.pageY - kD.top)
                  },
                  UD = FD.width / JD.offsetWidth || 1,
                  xD = this.inRange(sD.chartX, sD.chartY, UD);
                if (!xD) return null;
                var dD = this.state,
                  uD = dD.xAxisMap,
                  pD = dD.yAxisMap,
                  zD = this.getTooltipEventType(),
                  jD = mF(this.state, this.props.data, this.props.layout, xD);
                if ("axis" !== zD && uD && pD) {
                  var tD = (0, VD.i)(uD).scale,
                    eD = (0, VD.i)(pD).scale,
                    yD = tD && tD.invert ? tD.invert(sD.chartX) : null,
                    hD = eD && eD.invert ? eD.invert(sD.chartY) : null;
                  return nF(nF({}, sD), {}, {
                    xValue: yD,
                    yValue: hD
                  }, jD)
                }
                return jD ? nF(nF({}, sD), jD) : null
              }
            }, {
              key: "inRange",
              value: function(DD, JD) {
                var FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
                  kD = this.props.layout,
                  sD = DD / FD,
                  UD = JD / FD;
                if ("horizontal" === kD || "vertical" === kD) {
                  var xD = this.state.offset;
                  return sD >= xD.left && sD <= xD.left + xD.width && UD >= xD.top && UD <= xD.top + xD.height ? {
                    x: sD,
                    y: UD
                  } : null
                }
                var dD = this.state,
                  uD = dD.angleAxisMap,
                  pD = dD.radiusAxisMap;
                if (uD && pD) {
                  var zD = (0, VD.i)(uD);
                  return (0, bJ.c)({
                    x: sD,
                    y: UD
                  }, zD)
                }
                return null
              }
            }, {
              key: "parseEventsOfWrapper",
              value: function() {
                var DD = this.props.children,
                  JD = this.getTooltipEventType(),
                  FD = (0, ID.j)(DD, SD.b),
                  kD = {};
                return FD && "axis" === JD && (kD = "click" === FD.props.trigger ? {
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
                }), nF(nF({}, (0, EJ.l)(this.props, this.handleOuterEvent)), kD)
              }
            }, {
              key: "addListener",
              value: function() {
                mJ.on(KJ, this.handleReceiveSyncEvent)
              }
            }, {
              key: "removeListener",
              value: function() {
                mJ.removeListener(KJ, this.handleReceiveSyncEvent)
              }
            }, {
              key: "filterFormatItem",
              value: function(DD, JD, FD) {
                for (var kD = this.state.formattedGraphicalItems, sD = 0, UD = kD.length; sD < UD; sD++) {
                  var xD = kD[sD];
                  if (xD.item === DD || xD.props.key === DD.key || JD === (0, ID.m)(xD.item.type) && FD === xD.childIndex) return xD
                }
                return null
              }
            }, {
              key: "renderClipPath",
              value: function() {
                var DD = this.clipPathId,
                  JD = this.state.offset,
                  FD = JD.left,
                  sD = JD.top,
                  UD = JD.height,
                  xD = JD.width;
                return kD.createElement("defs", null, kD.createElement("clipPath", {
                  id: DD
                }, kD.createElement("rect", {
                  x: FD,
                  y: sD,
                  height: UD,
                  width: xD
                })))
              }
            }, {
              key: "getXScales",
              value: function() {
                var DD = this.state.xAxisMap;
                return DD ? Object.entries(DD).reduce((function(DD, JD) {
                  var FD = jF(JD, 2),
                    kD = FD[0],
                    sD = FD[1];
                  return nF(nF({}, DD), {}, qF({}, kD, sD.scale))
                }), {}) : null
              }
            }, {
              key: "getYScales",
              value: function() {
                var DD = this.state.yAxisMap;
                return DD ? Object.entries(DD).reduce((function(DD, JD) {
                  var FD = jF(JD, 2),
                    kD = FD[0],
                    sD = FD[1];
                  return nF(nF({}, DD), {}, qF({}, kD, sD.scale))
                }), {}) : null
              }
            }, {
              key: "getXScaleByAxisId",
              value: function(DD) {
                var JD;
                return null === (JD = this.state.xAxisMap) || void 0 === JD || null === (JD = JD[DD]) || void 0 === JD ? void 0 : JD.scale
              }
            }, {
              key: "getYScaleByAxisId",
              value: function(DD) {
                var JD;
                return null === (JD = this.state.yAxisMap) || void 0 === JD || null === (JD = JD[DD]) || void 0 === JD ? void 0 : JD.scale
              }
            }, {
              key: "getItemByXY",
              value: function(DD) {
                var JD = this.state,
                  FD = JD.formattedGraphicalItems,
                  kD = JD.activeItem;
                if (FD && FD.length)
                  for (var sD = 0, UD = FD.length; sD < UD; sD++) {
                    var xD = FD[sD],
                      dD = xD.props,
                      uD = xD.item,
                      pD = void 0 !== uD.type.defaultProps ? nF(nF({}, uD.type.defaultProps), uD.props) : uD.props,
                      zD = (0, ID.m)(uD.type);
                    if ("Bar" === zD) {
                      var jD = (dD.data || []).find((function(JD) {
                        return (0, qD.f)(DD, JD)
                      }));
                      if (jD) return {
                        graphicalItem: xD,
                        payload: jD
                      }
                    } else if ("RadialBar" === zD) {
                      var tD = (dD.data || []).find((function(JD) {
                        return (0, bJ.c)(DD, JD)
                      }));
                      if (tD) return {
                        graphicalItem: xD,
                        payload: tD
                      }
                    } else if ((0, HJ.i)(xD, kD) || (0, HJ.j)(xD, kD) || (0, HJ.n)(xD, kD)) {
                      var eD = (0, HJ.e)({
                          graphicalItem: xD,
                          activeTooltipItem: kD,
                          itemData: pD.data
                        }),
                        yD = void 0 === pD.activeIndex ? eD : pD.activeIndex;
                      return {
                        graphicalItem: nF(nF({}, xD), {}, {
                          childIndex: yD
                        }),
                        payload: (0, HJ.n)(xD, kD) ? pD.data[eD] : xD.props.data[eD]
                      }
                    }
                  }
                return null
              }
            }, {
              key: "render",
              value: function() {
                var DD = this;
                if (!(0, ID.C)(this)) return null;
                var JD, FD, sD = this.props,
                  UD = sD.children,
                  xD = sD.className,
                  dD = sD.width,
                  uD = sD.height,
                  pD = sD.style,
                  zD = sD.compact,
                  jD = sD.title,
                  tD = sD.desc,
                  eD = tF(sD, uF),
                  yD = (0, ID.e)(eD, !1);
                if (zD) return kD.createElement(xF.c, {
                  state: this.state,
                  width: this.props.width,
                  height: this.props.height,
                  clipPathId: this.clipPathId
                }, kD.createElement(BD.c, zF({}, yD, {
                  width: dD,
                  height: uD,
                  title: jD,
                  desc: tD
                }), this.renderClipPath(), (0, ID.y)(UD, this.renderMap)));
                this.props.accessibilityLayer && (yD.tabIndex = null !== (JD = this.props.tabIndex) && void 0 !== JD ? JD : 0, yD.role = null !== (FD = this.props.role) && void 0 !== FD ? FD : "application", yD.onKeyDown = function(JD) {
                  DD.accessibilityManager.keyboardEvent(JD)
                }, yD.onFocus = function() {
                  DD.accessibilityManager.focus()
                });
                var hD = this.parseEventsOfWrapper();
                return kD.createElement(xF.c, {
                  state: this.state,
                  width: this.props.width,
                  height: this.props.height,
                  clipPathId: this.clipPathId
                }, kD.createElement("div", zF({
                  className: (0, rD.b)("recharts-wrapper", xD),
                  style: nF({
                    position: "relative",
                    cursor: "default",
                    width: dD,
                    height: uD
                  }, pD)
                }, hD, {
                  ref: function(JD) {
                    DD.container = JD
                  }
                }), kD.createElement(BD.c, zF({}, yD, {
                  width: dD,
                  height: uD,
                  title: jD,
                  desc: tD,
                  style: CF
                }), this.renderClipPath(), (0, ID.y)(UD, this.renderMap)), this.renderLegend(), this.renderTooltip()))
              }
            }], uD && eF(sD.prototype, uD), zD && eF(sD, zD), Object.defineProperty(sD, "prototype", {
              writable: !1
            }), sD;
            var sD, uD, zD
          }(kD.Component);
        qF(TD, "displayName", JD), qF(TD, "defaultProps", nF({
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
        }, cD)), qF(TD, "getDerivedStateFromProps", (function(DD, JD) {
          var FD = DD.dataKey,
            kD = DD.data,
            sD = DD.children,
            xD = DD.width,
            dD = DD.height,
            uD = DD.layout,
            pD = DD.stackOffset,
            zD = DD.margin,
            jD = JD.dataStartIndex,
            tD = JD.dataEndIndex;
          if (void 0 === JD.updateId) {
            var eD = YF(DD);
            return nF(nF(nF({}, eD), {}, {
              updateId: 0
            }, bD(nF(nF({
              props: DD
            }, eD), {}, {
              updateId: 0
            }), JD)), {}, {
              prevDataKey: FD,
              prevData: kD,
              prevWidth: xD,
              prevHeight: dD,
              prevLayout: uD,
              prevStackOffset: pD,
              prevMargin: zD,
              prevChildren: sD
            })
          }
          if (FD !== JD.prevDataKey || kD !== JD.prevData || xD !== JD.prevWidth || dD !== JD.prevHeight || uD !== JD.prevLayout || pD !== JD.prevStackOffset || !(0, TJ.e)(zD, JD.prevMargin)) {
            var yD = YF(DD),
              hD = {
                chartX: JD.chartX,
                chartY: JD.chartY,
                isTooltipActive: JD.isTooltipActive
              },
              rD = nF(nF({}, mF(JD, kD, uD)), {}, {
                updateId: JD.updateId + 1
              }),
              GD = nF(nF(nF({}, yD), hD), rD);
            return nF(nF(nF({}, GD), bD(nF({
              props: DD
            }, GD), JD)), {}, {
              prevDataKey: FD,
              prevData: kD,
              prevWidth: xD,
              prevHeight: dD,
              prevLayout: uD,
              prevStackOffset: pD,
              prevMargin: zD,
              prevChildren: sD
            })
          }
          if (!(0, ID.s)(sD, JD.prevChildren)) {
            var BD, LD, SD, fD, nD = (0, ID.j)(sD, OD),
              qD = nD && null !== (BD = null === (LD = nD.props) || void 0 === LD ? void 0 : LD.startIndex) && void 0 !== BD ? BD : jD,
              cD = nD && null !== (SD = null === (fD = nD.props) || void 0 === fD ? void 0 : fD.endIndex) && void 0 !== SD ? SD : tD,
              CD = qD !== jD || cD !== tD,
              ZD = !UD()(kD) && !CD ? JD.updateId : JD.updateId + 1;
            return nF(nF({
              updateId: ZD
            }, bD(nF(nF({
              props: DD
            }, JD), {}, {
              updateId: ZD,
              dataStartIndex: qD,
              dataEndIndex: cD
            }), JD)), {}, {
              prevChildren: sD,
              dataStartIndex: qD,
              dataEndIndex: cD
            })
          }
          return null
        })), qF(TD, "renderActiveDot", (function(DD, JD, FD) {
          var sD;
          return sD = (0, kD.isValidElement)(DD) ? (0, kD.cloneElement)(DD, JD) : dD()(DD) ? DD(JD) : kD.createElement(nD.e, JD), kD.createElement(LD.e, {
            className: "recharts-active-dot",
            key: FD
          }, sD)
        }));
        var iD = (0, kD.forwardRef)((function(DD, JD) {
          return kD.createElement(TD, zF({}, DD, {
            ref: JD
          }))
        }));
        return iD.displayName = TD.displayName, iD
      }
  },
  9030: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => kD
    });
    var kD = function(DD) {
      return null
    };
    kD.displayName = "Cell"
  },
  8959: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => bD
    });
    var kD = FD(66),
      sD = FD(8183),
      UD = FD.n(sD),
      xD = FD(8038),
      dD = FD.n(xD),
      uD = FD(7847),
      pD = FD.n(uD),
      zD = FD(7824),
      jD = FD(8846),
      tD = FD(8195),
      eD = FD(7928),
      yD = FD(8964);

    function hD(DD) {
      return hD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, hD(DD)
    }
    var rD = ["offset"];

    function GD(DD) {
      return function(DD) {
        if (Array.isArray(DD)) return BD(DD)
      }(DD) || function(DD) {
        if ("undefined" !== typeof Symbol && null != DD[Symbol.iterator] || null != DD["@@iterator"]) return Array.from(DD)
      }(DD) || function(DD, JD) {
        if (!DD) return;
        if ("string" === typeof DD) return BD(DD, JD);
        var FD = Object.prototype.toString.call(DD).slice(8, -1);
        "Object" === FD && DD.constructor && (FD = DD.constructor.name);
        if ("Map" === FD || "Set" === FD) return Array.from(DD);
        if ("Arguments" === FD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FD)) return BD(DD, JD)
      }(DD) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function BD(DD, JD) {
      (null == JD || JD > DD.length) && (JD = DD.length);
      for (var FD = 0, kD = new Array(JD); FD < JD; FD++) kD[FD] = DD[FD];
      return kD
    }

    function LD(DD, JD) {
      if (null == DD) return {};
      var FD, kD, sD = function(DD, JD) {
        if (null == DD) return {};
        var FD = {};
        for (var kD in DD)
          if (Object.prototype.hasOwnProperty.call(DD, kD)) {
            if (JD.indexOf(kD) >= 0) continue;
            FD[kD] = DD[kD]
          } return FD
      }(DD, JD);
      if (Object.getOwnPropertySymbols) {
        var UD = Object.getOwnPropertySymbols(DD);
        for (kD = 0; kD < UD.length; kD++) FD = UD[kD], JD.indexOf(FD) >= 0 || Object.prototype.propertyIsEnumerable.call(DD, FD) && (sD[FD] = DD[FD])
      }
      return sD
    }

    function SD(DD, JD) {
      var FD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var kD = Object.getOwnPropertySymbols(DD);
        JD && (kD = kD.filter((function(JD) {
          return Object.getOwnPropertyDescriptor(DD, JD).enumerable
        }))), FD.push.apply(FD, kD)
      }
      return FD
    }

    function fD(DD) {
      for (var JD = 1; JD < arguments.length; JD++) {
        var FD = null != arguments[JD] ? arguments[JD] : {};
        JD % 2 ? SD(Object(FD), !0).forEach((function(JD) {
          nD(DD, JD, FD[JD])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(FD)) : SD(Object(FD)).forEach((function(JD) {
          Object.defineProperty(DD, JD, Object.getOwnPropertyDescriptor(FD, JD))
        }))
      }
      return DD
    }

    function nD(DD, JD, FD) {
      return (JD = function(DD) {
        var JD = function(DD, JD) {
          if ("object" != hD(DD) || !DD) return DD;
          var FD = DD[Symbol.toPrimitive];
          if (void 0 !== FD) {
            var kD = FD.call(DD, JD || "default");
            if ("object" != hD(kD)) return kD;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === JD ? String : Number)(DD)
        }(DD, "string");
        return "symbol" == hD(JD) ? JD : JD + ""
      }(JD)) in DD ? Object.defineProperty(DD, JD, {
        value: FD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[JD] = FD, DD
    }

    function qD() {
      return qD = Object.assign ? Object.assign.bind() : function(DD) {
        for (var JD = 1; JD < arguments.length; JD++) {
          var FD = arguments[JD];
          for (var kD in FD) Object.prototype.hasOwnProperty.call(FD, kD) && (DD[kD] = FD[kD])
        }
        return DD
      }, qD.apply(this, arguments)
    }
    var ID = function(DD) {
        var JD = DD.value,
          FD = DD.formatter,
          kD = UD()(DD.children) ? JD : DD.children;
        return dD()(FD) ? FD(kD) : kD
      },
      cD = function(DD, JD, FD) {
        var sD, xD, dD = DD.position,
          uD = DD.viewBox,
          pD = DD.offset,
          jD = DD.className,
          tD = uD,
          hD = tD.cx,
          rD = tD.cy,
          GD = tD.innerRadius,
          BD = tD.outerRadius,
          LD = tD.startAngle,
          SD = tD.endAngle,
          fD = tD.clockWise,
          nD = (GD + BD) / 2,
          ID = function(DD, JD) {
            return (0, eD.F)(JD - DD) * Math.min(Math.abs(JD - DD), 360)
          }(LD, SD),
          cD = ID >= 0 ? 1 : -1;
        "insideStart" === dD ? (sD = LD + cD * pD, xD = fD) : "insideEnd" === dD ? (sD = SD - cD * pD, xD = !fD) : "end" === dD && (sD = SD + cD * pD, xD = fD), xD = ID <= 0 ? xD : !xD;
        var CD = (0, yD.d)(hD, rD, nD, sD),
          ZD = (0, yD.d)(hD, rD, nD, sD + 359 * (xD ? 1 : -1)),
          VD = "M".concat(CD.x, ",").concat(CD.y, "\n    A").concat(nD, ",").concat(nD, ",0,1,").concat(xD ? 0 : 1, ",\n    ").concat(ZD.x, ",").concat(ZD.y),
          bD = UD()(DD.id) ? (0, eD.J)("recharts-radial-line-") : DD.id;
        return kD.createElement("text", qD({}, FD, {
          dominantBaseline: "central",
          className: (0, zD.b)("recharts-radial-bar-label", jD)
        }), kD.createElement("defs", null, kD.createElement("path", {
          id: bD,
          d: VD
        })), kD.createElement("textPath", {
          xlinkHref: "#".concat(bD)
        }, JD))
      },
      CD = function(DD) {
        var JD = DD.viewBox,
          FD = DD.offset,
          kD = DD.position,
          sD = JD,
          UD = sD.cx,
          xD = sD.cy,
          dD = sD.innerRadius,
          uD = sD.outerRadius,
          pD = (sD.startAngle + sD.endAngle) / 2;
        if ("outside" === kD) {
          var zD = (0, yD.d)(UD, xD, uD + FD, pD),
            jD = zD.x;
          return {
            x: jD,
            y: zD.y,
            textAnchor: jD >= UD ? "start" : "end",
            verticalAnchor: "middle"
          }
        }
        if ("center" === kD) return {
          x: UD,
          y: xD,
          textAnchor: "middle",
          verticalAnchor: "middle"
        };
        if ("centerTop" === kD) return {
          x: UD,
          y: xD,
          textAnchor: "middle",
          verticalAnchor: "start"
        };
        if ("centerBottom" === kD) return {
          x: UD,
          y: xD,
          textAnchor: "middle",
          verticalAnchor: "end"
        };
        var tD = (dD + uD) / 2,
          eD = (0, yD.d)(UD, xD, tD, pD);
        return {
          x: eD.x,
          y: eD.y,
          textAnchor: "middle",
          verticalAnchor: "middle"
        }
      },
      ZD = function(DD) {
        var JD = DD.viewBox,
          FD = DD.parentViewBox,
          kD = DD.offset,
          sD = DD.position,
          UD = JD,
          xD = UD.x,
          dD = UD.y,
          uD = UD.width,
          zD = UD.height,
          jD = zD >= 0 ? 1 : -1,
          tD = jD * kD,
          yD = jD > 0 ? "end" : "start",
          hD = jD > 0 ? "start" : "end",
          rD = uD >= 0 ? 1 : -1,
          GD = rD * kD,
          BD = rD > 0 ? "end" : "start",
          LD = rD > 0 ? "start" : "end";
        if ("top" === sD) return fD(fD({}, {
          x: xD + uD / 2,
          y: dD - jD * kD,
          textAnchor: "middle",
          verticalAnchor: yD
        }), FD ? {
          height: Math.max(dD - FD.y, 0),
          width: uD
        } : {});
        if ("bottom" === sD) return fD(fD({}, {
          x: xD + uD / 2,
          y: dD + zD + tD,
          textAnchor: "middle",
          verticalAnchor: hD
        }), FD ? {
          height: Math.max(FD.y + FD.height - (dD + zD), 0),
          width: uD
        } : {});
        if ("left" === sD) {
          var SD = {
            x: xD - GD,
            y: dD + zD / 2,
            textAnchor: BD,
            verticalAnchor: "middle"
          };
          return fD(fD({}, SD), FD ? {
            width: Math.max(SD.x - FD.x, 0),
            height: zD
          } : {})
        }
        if ("right" === sD) {
          var nD = {
            x: xD + uD + GD,
            y: dD + zD / 2,
            textAnchor: LD,
            verticalAnchor: "middle"
          };
          return fD(fD({}, nD), FD ? {
            width: Math.max(FD.x + FD.width - nD.x, 0),
            height: zD
          } : {})
        }
        var qD = FD ? {
          width: uD,
          height: zD
        } : {};
        return "insideLeft" === sD ? fD({
          x: xD + GD,
          y: dD + zD / 2,
          textAnchor: LD,
          verticalAnchor: "middle"
        }, qD) : "insideRight" === sD ? fD({
          x: xD + uD - GD,
          y: dD + zD / 2,
          textAnchor: BD,
          verticalAnchor: "middle"
        }, qD) : "insideTop" === sD ? fD({
          x: xD + uD / 2,
          y: dD + tD,
          textAnchor: "middle",
          verticalAnchor: hD
        }, qD) : "insideBottom" === sD ? fD({
          x: xD + uD / 2,
          y: dD + zD - tD,
          textAnchor: "middle",
          verticalAnchor: yD
        }, qD) : "insideTopLeft" === sD ? fD({
          x: xD + GD,
          y: dD + tD,
          textAnchor: LD,
          verticalAnchor: hD
        }, qD) : "insideTopRight" === sD ? fD({
          x: xD + uD - GD,
          y: dD + tD,
          textAnchor: BD,
          verticalAnchor: hD
        }, qD) : "insideBottomLeft" === sD ? fD({
          x: xD + GD,
          y: dD + zD - tD,
          textAnchor: LD,
          verticalAnchor: yD
        }, qD) : "insideBottomRight" === sD ? fD({
          x: xD + uD - GD,
          y: dD + zD - tD,
          textAnchor: BD,
          verticalAnchor: yD
        }, qD) : pD()(sD) && ((0, eD.A)(sD.x) || (0, eD.B)(sD.x)) && ((0, eD.A)(sD.y) || (0, eD.B)(sD.y)) ? fD({
          x: xD + (0, eD.o)(sD.x, uD),
          y: dD + (0, eD.o)(sD.y, zD),
          textAnchor: "end",
          verticalAnchor: "end"
        }, qD) : fD({
          x: xD + uD / 2,
          y: dD + zD / 2,
          textAnchor: "middle",
          verticalAnchor: "middle"
        }, qD)
      },
      VD = function(DD) {
        return "cx" in DD && (0, eD.A)(DD.cx)
      };

    function bD(DD) {
      var JD, FD = DD.offset,
        sD = fD({
          offset: void 0 === FD ? 5 : FD
        }, LD(DD, rD)),
        xD = sD.viewBox,
        uD = sD.position,
        pD = sD.value,
        eD = sD.children,
        yD = sD.content,
        hD = sD.className,
        GD = void 0 === hD ? "" : hD,
        BD = sD.textBreakAll;
      if (!xD || UD()(pD) && UD()(eD) && !(0, kD.isValidElement)(yD) && !dD()(yD)) return null;
      if ((0, kD.isValidElement)(yD)) return (0, kD.cloneElement)(yD, sD);
      if (dD()(yD)) {
        if (JD = (0, kD.createElement)(yD, sD), (0, kD.isValidElement)(JD)) return JD
      } else JD = ID(sD);
      var SD = VD(xD),
        nD = (0, tD.e)(sD, !0);
      if (SD && ("insideStart" === uD || "insideEnd" === uD || "end" === uD)) return cD(sD, JD, nD);
      var bD = SD ? CD(sD) : ZD(sD);
      return kD.createElement(jD.e, qD({
        className: (0, zD.b)("recharts-label", GD)
      }, nD, bD, {
        breakAll: BD
      }), JD)
    }
    bD.displayName = "Label";
    var TD = function(DD) {
      var JD = DD.cx,
        FD = DD.cy,
        kD = DD.angle,
        sD = DD.startAngle,
        UD = DD.endAngle,
        xD = DD.r,
        dD = DD.radius,
        uD = DD.innerRadius,
        pD = DD.outerRadius,
        zD = DD.x,
        jD = DD.y,
        tD = DD.top,
        yD = DD.left,
        hD = DD.width,
        rD = DD.height,
        GD = DD.clockWise,
        BD = DD.labelViewBox;
      if (BD) return BD;
      if ((0, eD.A)(hD) && (0, eD.A)(rD)) {
        if ((0, eD.A)(zD) && (0, eD.A)(jD)) return {
          x: zD,
          y: jD,
          width: hD,
          height: rD
        };
        if ((0, eD.A)(tD) && (0, eD.A)(yD)) return {
          x: tD,
          y: yD,
          width: hD,
          height: rD
        }
      }
      return (0, eD.A)(zD) && (0, eD.A)(jD) ? {
        x: zD,
        y: jD,
        width: 0,
        height: 0
      } : (0, eD.A)(JD) && (0, eD.A)(FD) ? {
        cx: JD,
        cy: FD,
        startAngle: sD || kD || 0,
        endAngle: UD || kD || 0,
        innerRadius: uD || 0,
        outerRadius: pD || dD || xD || 0,
        clockWise: GD
      } : DD.viewBox ? DD.viewBox : {}
    };
    bD.parseViewBox = TD, bD.renderCallByParent = function(DD, JD) {
      var FD = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!DD || !DD.children && FD && !DD.label) return null;
      var sD = DD.children,
        UD = TD(DD),
        xD = (0, tD.h)(sD, bD).map((function(DD, FD) {
          return (0, kD.cloneElement)(DD, {
            viewBox: JD || UD,
            key: "label-".concat(FD)
          })
        }));
      if (!FD) return xD;
      var uD = function(DD, JD) {
        return DD ? !0 === DD ? kD.createElement(bD, {
          key: "label-implicit",
          viewBox: JD
        }) : (0, eD.y)(DD) ? kD.createElement(bD, {
          key: "label-implicit",
          viewBox: JD,
          value: DD
        }) : (0, kD.isValidElement)(DD) ? DD.type === bD ? (0, kD.cloneElement)(DD, {
          key: "label-implicit",
          viewBox: JD
        }) : kD.createElement(bD, {
          key: "label-implicit",
          content: DD,
          viewBox: JD
        }) : dD()(DD) ? kD.createElement(bD, {
          key: "label-implicit",
          content: DD,
          viewBox: JD
        }) : pD()(DD) ? kD.createElement(bD, qD({
          viewBox: JD
        }, DD, {
          key: "label-implicit"
        })) : null : null
      }(DD.label, JD || UD);
      return [uD].concat(GD(xD))
    }
  },
  9032: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => ZD
    });
    var kD = FD(66),
      sD = FD(8183),
      UD = FD.n(sD),
      xD = FD(7847),
      dD = FD.n(xD),
      uD = FD(8038),
      pD = FD.n(uD),
      zD = FD(9039),
      jD = FD.n(zD),
      tD = FD(8959),
      eD = FD(8700),
      yD = FD(8195),
      hD = FD(8861);

    function rD(DD) {
      return rD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, rD(DD)
    }
    var GD = ["valueAccessor"],
      BD = ["data", "dataKey", "clockWise", "id", "textBreakAll"];

    function LD(DD) {
      return function(DD) {
        if (Array.isArray(DD)) return SD(DD)
      }(DD) || function(DD) {
        if ("undefined" !== typeof Symbol && null != DD[Symbol.iterator] || null != DD["@@iterator"]) return Array.from(DD)
      }(DD) || function(DD, JD) {
        if (!DD) return;
        if ("string" === typeof DD) return SD(DD, JD);
        var FD = Object.prototype.toString.call(DD).slice(8, -1);
        "Object" === FD && DD.constructor && (FD = DD.constructor.name);
        if ("Map" === FD || "Set" === FD) return Array.from(DD);
        if ("Arguments" === FD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FD)) return SD(DD, JD)
      }(DD) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function SD(DD, JD) {
      (null == JD || JD > DD.length) && (JD = DD.length);
      for (var FD = 0, kD = new Array(JD); FD < JD; FD++) kD[FD] = DD[FD];
      return kD
    }

    function fD() {
      return fD = Object.assign ? Object.assign.bind() : function(DD) {
        for (var JD = 1; JD < arguments.length; JD++) {
          var FD = arguments[JD];
          for (var kD in FD) Object.prototype.hasOwnProperty.call(FD, kD) && (DD[kD] = FD[kD])
        }
        return DD
      }, fD.apply(this, arguments)
    }

    function nD(DD, JD) {
      var FD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var kD = Object.getOwnPropertySymbols(DD);
        JD && (kD = kD.filter((function(JD) {
          return Object.getOwnPropertyDescriptor(DD, JD).enumerable
        }))), FD.push.apply(FD, kD)
      }
      return FD
    }

    function qD(DD) {
      for (var JD = 1; JD < arguments.length; JD++) {
        var FD = null != arguments[JD] ? arguments[JD] : {};
        JD % 2 ? nD(Object(FD), !0).forEach((function(JD) {
          ID(DD, JD, FD[JD])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(FD)) : nD(Object(FD)).forEach((function(JD) {
          Object.defineProperty(DD, JD, Object.getOwnPropertyDescriptor(FD, JD))
        }))
      }
      return DD
    }

    function ID(DD, JD, FD) {
      return (JD = function(DD) {
        var JD = function(DD, JD) {
          if ("object" != rD(DD) || !DD) return DD;
          var FD = DD[Symbol.toPrimitive];
          if (void 0 !== FD) {
            var kD = FD.call(DD, JD || "default");
            if ("object" != rD(kD)) return kD;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === JD ? String : Number)(DD)
        }(DD, "string");
        return "symbol" == rD(JD) ? JD : JD + ""
      }(JD)) in DD ? Object.defineProperty(DD, JD, {
        value: FD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[JD] = FD, DD
    }

    function cD(DD, JD) {
      if (null == DD) return {};
      var FD, kD, sD = function(DD, JD) {
        if (null == DD) return {};
        var FD = {};
        for (var kD in DD)
          if (Object.prototype.hasOwnProperty.call(DD, kD)) {
            if (JD.indexOf(kD) >= 0) continue;
            FD[kD] = DD[kD]
          } return FD
      }(DD, JD);
      if (Object.getOwnPropertySymbols) {
        var UD = Object.getOwnPropertySymbols(DD);
        for (kD = 0; kD < UD.length; kD++) FD = UD[kD], JD.indexOf(FD) >= 0 || Object.prototype.propertyIsEnumerable.call(DD, FD) && (sD[FD] = DD[FD])
      }
      return sD
    }
    var CD = function(DD) {
      return Array.isArray(DD.value) ? jD()(DD.value) : DD.value
    };

    function ZD(DD) {
      var JD = DD.valueAccessor,
        FD = void 0 === JD ? CD : JD,
        sD = cD(DD, GD),
        xD = sD.data,
        dD = sD.dataKey,
        uD = sD.clockWise,
        pD = sD.id,
        zD = sD.textBreakAll,
        jD = cD(sD, BD);
      return xD && xD.length ? kD.createElement(eD.e, {
        className: "recharts-label-list"
      }, xD.map((function(DD, JD) {
        var sD = UD()(dD) ? FD(DD, JD) : (0, hD.fb)(DD && DD.payload, dD),
          xD = UD()(pD) ? {} : {
            id: "".concat(pD, "-").concat(JD)
          };
        return kD.createElement(tD.b, fD({}, (0, yD.e)(DD, !0), jD, xD, {
          parentViewBox: DD.parentViewBox,
          value: sD,
          textBreakAll: zD,
          viewBox: tD.b.parseViewBox(UD()(uD) ? DD : qD(qD({}, DD), {}, {
            clockWise: uD
          })),
          key: "label-".concat(JD),
          index: JD
        }))
      }))) : null
    }
    ZD.displayName = "LabelList", ZD.renderCallByParent = function(DD, JD) {
      var FD = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!DD || !DD.children && FD && !DD.label) return null;
      var sD = DD.children,
        UD = (0, yD.h)(sD, ZD).map((function(DD, FD) {
          return (0, kD.cloneElement)(DD, {
            data: JD,
            key: "labelList-".concat(FD)
          })
        }));
      return FD ? [function(DD, JD) {
        return DD ? !0 === DD ? kD.createElement(ZD, {
          key: "labelList-implicit",
          data: JD
        }) : kD.isValidElement(DD) || pD()(DD) ? kD.createElement(ZD, {
          key: "labelList-implicit",
          data: JD,
          content: DD
        }) : dD()(DD) ? kD.createElement(ZD, fD({
          data: JD
        }, DD, {
          key: "labelList-implicit"
        })) : null : null
      }(DD.label, JD)].concat(LD(UD)) : UD
    }
  },
  8773: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => aD
    });
    var kD = FD(66),
      sD = FD(8038),
      UD = FD.n(sD),
      xD = FD(7824),
      dD = FD(8189),
      uD = FD(8692),
      pD = FD(8777),
      zD = FD(8214);

    function jD(DD) {
      return jD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, jD(DD)
    }

    function tD() {
      return tD = Object.assign ? Object.assign.bind() : function(DD) {
        for (var JD = 1; JD < arguments.length; JD++) {
          var FD = arguments[JD];
          for (var kD in FD) Object.prototype.hasOwnProperty.call(FD, kD) && (DD[kD] = FD[kD])
        }
        return DD
      }, tD.apply(this, arguments)
    }

    function eD(DD, JD) {
      var FD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var kD = Object.getOwnPropertySymbols(DD);
        JD && (kD = kD.filter((function(JD) {
          return Object.getOwnPropertyDescriptor(DD, JD).enumerable
        }))), FD.push.apply(FD, kD)
      }
      return FD
    }

    function yD(DD, JD) {
      for (var FD = 0; FD < JD.length; FD++) {
        var kD = JD[FD];
        kD.enumerable = kD.enumerable || !1, kD.configurable = !0, "value" in kD && (kD.writable = !0), Object.defineProperty(DD, SD(kD.key), kD)
      }
    }

    function hD(DD, JD, FD) {
      return JD = GD(JD),
        function(DD, JD) {
          if (JD && ("object" === jD(JD) || "function" === typeof JD)) return JD;
          if (void 0 !== JD) throw new TypeError("Derived constructors may only return object or undefined");
          return function(DD) {
            if (void 0 === DD) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return DD
          }(DD)
        }(DD, rD() ? Reflect.construct(JD, FD || [], GD(DD).constructor) : JD.apply(DD, FD))
    }

    function rD() {
      try {
        var DD = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (DD) {}
      return (rD = function() {
        return !!DD
      })()
    }

    function GD(DD) {
      return GD = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(DD) {
        return DD.__proto__ || Object.getPrototypeOf(DD)
      }, GD(DD)
    }

    function BD(DD, JD) {
      return BD = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(DD, JD) {
        return DD.__proto__ = JD, DD
      }, BD(DD, JD)
    }

    function LD(DD, JD, FD) {
      return (JD = SD(JD)) in DD ? Object.defineProperty(DD, JD, {
        value: FD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[JD] = FD, DD
    }

    function SD(DD) {
      var JD = function(DD, JD) {
        if ("object" != jD(DD) || !DD) return DD;
        var FD = DD[Symbol.toPrimitive];
        if (void 0 !== FD) {
          var kD = FD.call(DD, JD || "default");
          if ("object" != jD(kD)) return kD;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === JD ? String : Number)(DD)
      }(DD, "string");
      return "symbol" == jD(JD) ? JD : JD + ""
    }
    var fD = 32,
      nD = function(DD) {
        function JD() {
          return function(DD, JD) {
            if (!(DD instanceof JD)) throw new TypeError("Cannot call a class as a function")
          }(this, JD), hD(this, JD, arguments)
        }
        return function(DD, JD) {
          if ("function" !== typeof JD && null !== JD) throw new TypeError("Super expression must either be null or a function");
          DD.prototype = Object.create(JD && JD.prototype, {
            constructor: {
              value: DD,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(DD, "prototype", {
            writable: !1
          }), JD && BD(DD, JD)
        }(JD, DD), FD = JD, sD = [{
          key: "renderIcon",
          value: function(DD) {
            var JD = this.props.inactiveColor,
              FD = 16,
              sD = fD / 6,
              UD = fD / 3,
              xD = DD.inactive ? JD : DD.color;
            if ("plainline" === DD.type) return kD.createElement("line", {
              strokeWidth: 4,
              fill: "none",
              stroke: xD,
              strokeDasharray: DD.payload.strokeDasharray,
              x1: 0,
              y1: FD,
              x2: fD,
              y2: FD,
              className: "recharts-legend-icon"
            });
            if ("line" === DD.type) return kD.createElement("path", {
              strokeWidth: 4,
              fill: "none",
              stroke: xD,
              d: "M0,".concat(FD, "h").concat(UD, "\n            A").concat(sD, ",").concat(sD, ",0,1,1,").concat(2 * UD, ",").concat(FD, "\n            H").concat(fD, "M").concat(2 * UD, ",").concat(FD, "\n            A").concat(sD, ",").concat(sD, ",0,1,1,").concat(UD, ",").concat(FD),
              className: "recharts-legend-icon"
            });
            if ("rect" === DD.type) return kD.createElement("path", {
              stroke: "none",
              fill: xD,
              d: "M0,".concat(4, "h").concat(fD, "v").concat(24, "h").concat(-32, "z"),
              className: "recharts-legend-icon"
            });
            if (kD.isValidElement(DD.legendIcon)) {
              var dD = function(DD) {
                for (var JD = 1; JD < arguments.length; JD++) {
                  var FD = null != arguments[JD] ? arguments[JD] : {};
                  JD % 2 ? eD(Object(FD), !0).forEach((function(JD) {
                    LD(DD, JD, FD[JD])
                  })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(FD)) : eD(Object(FD)).forEach((function(JD) {
                    Object.defineProperty(DD, JD, Object.getOwnPropertyDescriptor(FD, JD))
                  }))
                }
                return DD
              }({}, DD);
              return delete dD.legendIcon, kD.cloneElement(DD.legendIcon, dD)
            }
            return kD.createElement(pD.c, {
              fill: xD,
              cx: FD,
              cy: FD,
              size: fD,
              sizeType: "diameter",
              type: DD.type
            })
          }
        }, {
          key: "renderItems",
          value: function() {
            var DD = this,
              JD = this.props,
              FD = JD.payload,
              sD = JD.iconSize,
              pD = JD.layout,
              jD = JD.formatter,
              eD = JD.inactiveColor,
              yD = {
                x: 0,
                y: 0,
                width: fD,
                height: fD
              },
              hD = {
                display: "horizontal" === pD ? "inline-block" : "block",
                marginRight: 10
              },
              rD = {
                display: "inline-block",
                verticalAlign: "middle",
                marginRight: 4
              };
            return FD.map((function(JD, FD) {
              var pD = JD.formatter || jD,
                GD = (0, xD.b)(LD(LD({
                  "recharts-legend-item": !0
                }, "legend-item-".concat(FD), !0), "inactive", JD.inactive));
              if ("none" === JD.type) return null;
              var BD = UD()(JD.value) ? null : JD.value;
              (0, dD.c)(!UD()(JD.value), 'The name property is also required when using a function for the dataKey of a chart\'s cartesian components. Ex: <Bar name="Name of my Data"/>');
              var SD = JD.inactive ? eD : JD.color;
              return kD.createElement("li", tD({
                className: GD,
                style: hD,
                key: "legend-item-".concat(FD)
              }, (0, zD.n)(DD.props, JD, FD)), kD.createElement(uD.c, {
                width: sD,
                height: sD,
                viewBox: yD,
                style: rD
              }, DD.renderIcon(JD)), kD.createElement("span", {
                className: "recharts-legend-item-text",
                style: {
                  color: SD
                }
              }, pD ? pD(BD, JD, FD) : BD))
            }))
          }
        }, {
          key: "render",
          value: function() {
            var DD = this.props,
              JD = DD.payload,
              FD = DD.layout,
              sD = DD.align;
            if (!JD || !JD.length) return null;
            var UD = {
              padding: 0,
              margin: 0,
              textAlign: "horizontal" === FD ? sD : "left"
            };
            return kD.createElement("ul", {
              className: "recharts-default-legend",
              style: UD
            }, this.renderItems())
          }
        }], sD && yD(FD.prototype, sD), jD && yD(FD, jD), Object.defineProperty(FD, "prototype", {
          writable: !1
        }), FD;
        var FD, sD, jD
      }(kD.PureComponent);
    LD(nD, "displayName", "Legend"), LD(nD, "defaultProps", {
      iconSize: 14,
      layout: "horizontal",
      align: "center",
      verticalAlign: "middle",
      inactiveColor: "#ccc"
    });
    var qD = FD(7928),
      ID = FD(8713);

    function cD(DD) {
      return cD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, cD(DD)
    }
    var CD = ["ref"];

    function ZD(DD, JD) {
      var FD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var kD = Object.getOwnPropertySymbols(DD);
        JD && (kD = kD.filter((function(JD) {
          return Object.getOwnPropertyDescriptor(DD, JD).enumerable
        }))), FD.push.apply(FD, kD)
      }
      return FD
    }

    function VD(DD) {
      for (var JD = 1; JD < arguments.length; JD++) {
        var FD = null != arguments[JD] ? arguments[JD] : {};
        JD % 2 ? ZD(Object(FD), !0).forEach((function(JD) {
          ED(DD, JD, FD[JD])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(FD)) : ZD(Object(FD)).forEach((function(JD) {
          Object.defineProperty(DD, JD, Object.getOwnPropertyDescriptor(FD, JD))
        }))
      }
      return DD
    }

    function bD(DD, JD) {
      for (var FD = 0; FD < JD.length; FD++) {
        var kD = JD[FD];
        kD.enumerable = kD.enumerable || !1, kD.configurable = !0, "value" in kD && (kD.writable = !0), Object.defineProperty(DD, YD(kD.key), kD)
      }
    }

    function TD(DD, JD, FD) {
      return JD = mD(JD),
        function(DD, JD) {
          if (JD && ("object" === cD(JD) || "function" === typeof JD)) return JD;
          if (void 0 !== JD) throw new TypeError("Derived constructors may only return object or undefined");
          return function(DD) {
            if (void 0 === DD) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return DD
          }(DD)
        }(DD, iD() ? Reflect.construct(JD, FD || [], mD(DD).constructor) : JD.apply(DD, FD))
    }

    function iD() {
      try {
        var DD = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (DD) {}
      return (iD = function() {
        return !!DD
      })()
    }

    function mD(DD) {
      return mD = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(DD) {
        return DD.__proto__ || Object.getPrototypeOf(DD)
      }, mD(DD)
    }

    function KD(DD, JD) {
      return KD = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(DD, JD) {
        return DD.__proto__ = JD, DD
      }, KD(DD, JD)
    }

    function ED(DD, JD, FD) {
      return (JD = YD(JD)) in DD ? Object.defineProperty(DD, JD, {
        value: FD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[JD] = FD, DD
    }

    function YD(DD) {
      var JD = function(DD, JD) {
        if ("object" != cD(DD) || !DD) return DD;
        var FD = DD[Symbol.toPrimitive];
        if (void 0 !== FD) {
          var kD = FD.call(DD, JD || "default");
          if ("object" != cD(kD)) return kD;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === JD ? String : Number)(DD)
      }(DD, "string");
      return "symbol" == cD(JD) ? JD : JD + ""
    }

    function MD(DD, JD) {
      if (null == DD) return {};
      var FD, kD, sD = function(DD, JD) {
        if (null == DD) return {};
        var FD = {};
        for (var kD in DD)
          if (Object.prototype.hasOwnProperty.call(DD, kD)) {
            if (JD.indexOf(kD) >= 0) continue;
            FD[kD] = DD[kD]
          } return FD
      }(DD, JD);
      if (Object.getOwnPropertySymbols) {
        var UD = Object.getOwnPropertySymbols(DD);
        for (kD = 0; kD < UD.length; kD++) FD = UD[kD], JD.indexOf(FD) >= 0 || Object.prototype.propertyIsEnumerable.call(DD, FD) && (sD[FD] = DD[FD])
      }
      return sD
    }

    function ND(DD) {
      return DD.value
    }
    var aD = function(DD) {
      function JD() {
        var DD;
        ! function(DD, JD) {
          if (!(DD instanceof JD)) throw new TypeError("Cannot call a class as a function")
        }(this, JD);
        for (var FD = arguments.length, kD = new Array(FD), sD = 0; sD < FD; sD++) kD[sD] = arguments[sD];
        return ED(DD = TD(this, JD, [].concat(kD)), "lastBoundingBox", {
          width: -1,
          height: -1
        }), DD
      }
      return function(DD, JD) {
        if ("function" !== typeof JD && null !== JD) throw new TypeError("Super expression must either be null or a function");
        DD.prototype = Object.create(JD && JD.prototype, {
          constructor: {
            value: DD,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(DD, "prototype", {
          writable: !1
        }), JD && KD(DD, JD)
      }(JD, DD), FD = JD, UD = [{
        key: "getWithHeight",
        value: function(DD, JD) {
          var FD = VD(VD({}, this.defaultProps), DD.props).layout;
          return "vertical" === FD && (0, qD.A)(DD.props.height) ? {
            height: DD.props.height
          } : "horizontal" === FD ? {
            width: DD.props.width || JD
          } : null
        }
      }], (sD = [{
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
            var DD = this.wrapperNode.getBoundingClientRect();
            return DD.height = this.wrapperNode.offsetHeight, DD.width = this.wrapperNode.offsetWidth, DD
          }
          return null
        }
      }, {
        key: "updateBBox",
        value: function() {
          var DD = this.props.onBBoxUpdate,
            JD = this.getBBox();
          JD ? (Math.abs(JD.width - this.lastBoundingBox.width) > 1 || Math.abs(JD.height - this.lastBoundingBox.height) > 1) && (this.lastBoundingBox.width = JD.width, this.lastBoundingBox.height = JD.height, DD && DD(JD)) : -1 === this.lastBoundingBox.width && -1 === this.lastBoundingBox.height || (this.lastBoundingBox.width = -1, this.lastBoundingBox.height = -1, DD && DD(null))
        }
      }, {
        key: "getBBoxSnapshot",
        value: function() {
          return this.lastBoundingBox.width >= 0 && this.lastBoundingBox.height >= 0 ? VD({}, this.lastBoundingBox) : {
            width: 0,
            height: 0
          }
        }
      }, {
        key: "getDefaultPosition",
        value: function(DD) {
          var JD, FD, kD = this.props,
            sD = kD.layout,
            UD = kD.align,
            xD = kD.verticalAlign,
            dD = kD.margin,
            uD = kD.chartWidth,
            pD = kD.chartHeight;
          return DD && (void 0 !== DD.left && null !== DD.left || void 0 !== DD.right && null !== DD.right) || (JD = "center" === UD && "vertical" === sD ? {
            left: ((uD || 0) - this.getBBoxSnapshot().width) / 2
          } : "right" === UD ? {
            right: dD && dD.right || 0
          } : {
            left: dD && dD.left || 0
          }), DD && (void 0 !== DD.top && null !== DD.top || void 0 !== DD.bottom && null !== DD.bottom) || (FD = "middle" === xD ? {
            top: ((pD || 0) - this.getBBoxSnapshot().height) / 2
          } : "bottom" === xD ? {
            bottom: dD && dD.bottom || 0
          } : {
            top: dD && dD.top || 0
          }), VD(VD({}, JD), FD)
        }
      }, {
        key: "render",
        value: function() {
          var DD = this,
            JD = this.props,
            FD = JD.content,
            sD = JD.width,
            UD = JD.height,
            xD = JD.wrapperStyle,
            dD = JD.payloadUniqBy,
            uD = JD.payload,
            pD = VD(VD({
              position: "absolute",
              width: sD || "auto",
              height: UD || "auto"
            }, this.getDefaultPosition(xD)), xD);
          return kD.createElement("div", {
            className: "recharts-legend-wrapper",
            style: pD,
            ref: function(JD) {
              DD.wrapperNode = JD
            }
          }, function(DD, JD) {
            if (kD.isValidElement(DD)) return kD.cloneElement(DD, JD);
            if ("function" === typeof DD) return kD.createElement(DD, JD);
            JD.ref;
            var FD = MD(JD, CD);
            return kD.createElement(nD, FD)
          }(FD, VD(VD({}, this.props), {}, {
            payload: (0, ID.e)(uD, dD, ND)
          })))
        }
      }]) && bD(FD.prototype, sD), UD && bD(FD, UD), Object.defineProperty(FD, "prototype", {
        writable: !1
      }), FD;
      var FD, sD, UD
    }(kD.PureComponent);
    ED(aD, "displayName", "Legend"), ED(aD, "defaultProps", {
      iconSize: 14,
      layout: "horizontal",
      align: "center",
      verticalAlign: "bottom"
    })
  },
  7817: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => rD
    });
    var kD = FD(7824),
      sD = FD(66),
      UD = FD(7830),
      xD = FD.n(UD),
      dD = FD(7928),
      uD = FD(8189),
      pD = FD(8195);

    function zD(DD) {
      return zD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, zD(DD)
    }

    function jD(DD, JD) {
      var FD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var kD = Object.getOwnPropertySymbols(DD);
        JD && (kD = kD.filter((function(JD) {
          return Object.getOwnPropertyDescriptor(DD, JD).enumerable
        }))), FD.push.apply(FD, kD)
      }
      return FD
    }

    function tD(DD) {
      for (var JD = 1; JD < arguments.length; JD++) {
        var FD = null != arguments[JD] ? arguments[JD] : {};
        JD % 2 ? jD(Object(FD), !0).forEach((function(JD) {
          eD(DD, JD, FD[JD])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(FD)) : jD(Object(FD)).forEach((function(JD) {
          Object.defineProperty(DD, JD, Object.getOwnPropertyDescriptor(FD, JD))
        }))
      }
      return DD
    }

    function eD(DD, JD, FD) {
      return (JD = function(DD) {
        var JD = function(DD, JD) {
          if ("object" != zD(DD) || !DD) return DD;
          var FD = DD[Symbol.toPrimitive];
          if (void 0 !== FD) {
            var kD = FD.call(DD, JD || "default");
            if ("object" != zD(kD)) return kD;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === JD ? String : Number)(DD)
        }(DD, "string");
        return "symbol" == zD(JD) ? JD : JD + ""
      }(JD)) in DD ? Object.defineProperty(DD, JD, {
        value: FD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[JD] = FD, DD
    }

    function yD(DD, JD) {
      return function(DD) {
        if (Array.isArray(DD)) return DD
      }(DD) || function(DD, JD) {
        var FD = null == DD ? null : "undefined" != typeof Symbol && DD[Symbol.iterator] || DD["@@iterator"];
        if (null != FD) {
          var kD, sD, UD, xD, dD = [],
            uD = !0,
            pD = !1;
          try {
            if (UD = (FD = FD.call(DD)).next, 0 === JD) {
              if (Object(FD) !== FD) return;
              uD = !1
            } else
              for (; !(uD = (kD = UD.call(FD)).done) && (dD.push(kD.value), dD.length !== JD); uD = !0);
          } catch (DD) {
            pD = !0, sD = DD
          } finally {
            try {
              if (!uD && null != FD.return && (xD = FD.return(), Object(xD) !== xD)) return
            } finally {
              if (pD) throw sD
            }
          }
          return dD
        }
      }(DD, JD) || function(DD, JD) {
        if (!DD) return;
        if ("string" === typeof DD) return hD(DD, JD);
        var FD = Object.prototype.toString.call(DD).slice(8, -1);
        "Object" === FD && DD.constructor && (FD = DD.constructor.name);
        if ("Map" === FD || "Set" === FD) return Array.from(DD);
        if ("Arguments" === FD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FD)) return hD(DD, JD)
      }(DD, JD) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function hD(DD, JD) {
      (null == JD || JD > DD.length) && (JD = DD.length);
      for (var FD = 0, kD = new Array(JD); FD < JD; FD++) kD[FD] = DD[FD];
      return kD
    }
    var rD = (0, sD.forwardRef)((function(DD, JD) {
      var FD = DD.aspect,
        UD = DD.initialDimension,
        zD = void 0 === UD ? {
          width: -1,
          height: -1
        } : UD,
        jD = DD.width,
        eD = void 0 === jD ? "100%" : jD,
        hD = DD.height,
        rD = void 0 === hD ? "100%" : hD,
        GD = DD.minWidth,
        BD = void 0 === GD ? 0 : GD,
        LD = DD.minHeight,
        SD = DD.maxHeight,
        fD = DD.children,
        nD = DD.debounce,
        qD = void 0 === nD ? 0 : nD,
        ID = DD.id,
        cD = DD.className,
        CD = DD.WG,
        ZD = DD.style,
        VD = void 0 === ZD ? {} : ZD,
        bD = (0, sD.useRef)(null),
        TD = (0, sD.useRef)();
      TD.current = CD, (0, sD.useImperativeHandle)(JD, (function() {
        return Object.defineProperty(bD.current, "current", {
          get: function() {
            return console.warn("The usage of ref.current.current is deprecated and will no longer be supported."), bD.current
          },
          configurable: !0
        })
      }));
      var iD = yD((0, sD.useState)({
          containerWidth: zD.width,
          containerHeight: zD.height
        }), 2),
        mD = iD[0],
        KD = iD[1],
        ED = (0, sD.useCallback)((function(DD, JD) {
          KD((function(FD) {
            var kD = Math.round(DD),
              sD = Math.round(JD);
            return FD.containerWidth === kD && FD.containerHeight === sD ? FD : {
              containerWidth: kD,
              containerHeight: sD
            }
          }))
        }), []);
      (0, sD.useEffect)((function() {
        var DD = function(DD) {
          var JD, FD = DD[0].contentRect,
            kD = FD.width,
            sD = FD.height;
          ED(kD, sD), null === (JD = TD.current) || void 0 === JD || JD.call(TD, kD, sD)
        };
        qD > 0 && (DD = xD()(DD, qD, {
          trailing: !0,
          leading: !1
        }));
        var JD = new ResizeObserver(DD),
          FD = bD.current.getBoundingClientRect(),
          kD = FD.width,
          sD = FD.height;
        return ED(kD, sD), JD.observe(bD.current),
          function() {
            JD.disconnect()
          }
      }), [ED, qD]);
      var YD = (0, sD.useMemo)((function() {
        var DD = mD.containerWidth,
          JD = mD.containerHeight;
        if (DD < 0 || JD < 0) return null;
        (0, uD.c)((0, dD.B)(eD) || (0, dD.B)(rD), "The width(%s) and height(%s) are both fixed numbers,\n       maybe you don't need to use a ResponsiveContainer.", eD, rD), (0, uD.c)(!FD || FD > 0, "The aspect(%s) must be greater than zero.", FD);
        var kD = (0, dD.B)(eD) ? DD : eD,
          UD = (0, dD.B)(rD) ? JD : rD;
        FD && FD > 0 && (kD ? UD = kD / FD : UD && (kD = UD * FD), SD && UD > SD && (UD = SD)), (0, uD.c)(kD > 0 || UD > 0, "The width(%s) and height(%s) of chart should be greater than 0,\n       please check the style of container, or the props width(%s) and height(%s),\n       or add a minWidth(%s) or minHeight(%s) or use aspect(%s) to control the\n       height and width.", kD, UD, eD, rD, BD, LD, FD);
        var xD = !Array.isArray(fD) && (0, pD.m)(fD.type).endsWith("Chart");
        return sD.Children.map(fD, (function(DD) {
          return sD.isValidElement(DD) ? (0, sD.cloneElement)(DD, tD({
            width: kD,
            height: UD
          }, xD ? {
            style: tD({
              height: "100%",
              width: "100%",
              maxHeight: UD,
              maxWidth: kD
            }, DD.props.style)
          } : {})) : DD
        }))
      }), [FD, fD, rD, SD, LD, BD, mD, eD]);
      return sD.createElement("div", {
        id: ID ? "".concat(ID) : void 0,
        className: (0, kD.b)("recharts-responsive-container", cD),
        style: tD(tD({}, VD), {}, {
          width: eD,
          height: rD,
          minWidth: BD,
          minHeight: LD,
          maxHeight: SD
        }),
        ref: bD
      }, YD)
    }))
  },
  8846: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => RD
    });
    var kD = FD(66),
      sD = FD(8183),
      UD = FD.n(sD),
      xD = FD(7824),
      dD = FD(7928),
      uD = FD(8711),
      pD = FD(8195),
      zD = FD(8855);

    function jD(DD) {
      return jD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, jD(DD)
    }

    function tD(DD, JD) {
      return function(DD) {
        if (Array.isArray(DD)) return DD
      }(DD) || function(DD, JD) {
        var FD = null == DD ? null : "undefined" != typeof Symbol && DD[Symbol.iterator] || DD["@@iterator"];
        if (null != FD) {
          var kD, sD, UD, xD, dD = [],
            uD = !0,
            pD = !1;
          try {
            if (UD = (FD = FD.call(DD)).next, 0 === JD) {
              if (Object(FD) !== FD) return;
              uD = !1
            } else
              for (; !(uD = (kD = UD.call(FD)).done) && (dD.push(kD.value), dD.length !== JD); uD = !0);
          } catch (DD) {
            pD = !0, sD = DD
          } finally {
            try {
              if (!uD && null != FD.return && (xD = FD.return(), Object(xD) !== xD)) return
            } finally {
              if (pD) throw sD
            }
          }
          return dD
        }
      }(DD, JD) || function(DD, JD) {
        if (!DD) return;
        if ("string" === typeof DD) return eD(DD, JD);
        var FD = Object.prototype.toString.call(DD).slice(8, -1);
        "Object" === FD && DD.constructor && (FD = DD.constructor.name);
        if ("Map" === FD || "Set" === FD) return Array.from(DD);
        if ("Arguments" === FD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FD)) return eD(DD, JD)
      }(DD, JD) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function eD(DD, JD) {
      (null == JD || JD > DD.length) && (JD = DD.length);
      for (var FD = 0, kD = new Array(JD); FD < JD; FD++) kD[FD] = DD[FD];
      return kD
    }

    function yD(DD, JD) {
      for (var FD = 0; FD < JD.length; FD++) {
        var kD = JD[FD];
        kD.enumerable = kD.enumerable || !1, kD.configurable = !0, "value" in kD && (kD.writable = !0), Object.defineProperty(DD, hD(kD.key), kD)
      }
    }

    function hD(DD) {
      var JD = function(DD, JD) {
        if ("object" != jD(DD) || !DD) return DD;
        var FD = DD[Symbol.toPrimitive];
        if (void 0 !== FD) {
          var kD = FD.call(DD, JD || "default");
          if ("object" != jD(kD)) return kD;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === JD ? String : Number)(DD)
      }(DD, "string");
      return "symbol" == jD(JD) ? JD : JD + ""
    }
    var rD = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([*/])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,
      GD = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([+-])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,
      BD = /^px|cm|vh|vw|em|rem|%|mm|in|pt|pc|ex|ch|vmin|vmax|Q$/,
      LD = /(-?\d+(?:\.\d+)?)([a-zA-Z%]+)?/,
      SD = {
        cm: 96 / 2.54,
        mm: 96 / 25.4,
        pt: 96 / 72,
        pc: 16,
        in: 96,
        Q: 96 / 101.6,
        px: 1
      },
      fD = Object.keys(SD),
      nD = "NaN";
    var qD = function() {
      function DD(JD, FD) {
        ! function(DD, JD) {
          if (!(DD instanceof JD)) throw new TypeError("Cannot call a class as a function")
        }(this, DD), this.num = JD, this.unit = FD, this.num = JD, this.unit = FD, Number.isNaN(JD) && (this.unit = ""), "" === FD || BD.test(FD) || (this.num = NaN, this.unit = ""), fD.includes(FD) && (this.num = function(DD, JD) {
          return DD * SD[JD]
        }(JD, FD), this.unit = "px")
      }
      return JD = DD, kD = [{
        key: "parse",
        value: function(JD) {
          var FD, kD = tD(null !== (FD = LD.exec(JD)) && void 0 !== FD ? FD : [], 3),
            sD = kD[1],
            UD = kD[2];
          return new DD(parseFloat(sD), null !== UD && void 0 !== UD ? UD : "")
        }
      }], (FD = [{
        key: "add",
        value: function(JD) {
          return this.unit !== JD.unit ? new DD(NaN, "") : new DD(this.num + JD.num, this.unit)
        }
      }, {
        key: "subtract",
        value: function(JD) {
          return this.unit !== JD.unit ? new DD(NaN, "") : new DD(this.num - JD.num, this.unit)
        }
      }, {
        key: "multiply",
        value: function(JD) {
          return "" !== this.unit && "" !== JD.unit && this.unit !== JD.unit ? new DD(NaN, "") : new DD(this.num * JD.num, this.unit || JD.unit)
        }
      }, {
        key: "divide",
        value: function(JD) {
          return "" !== this.unit && "" !== JD.unit && this.unit !== JD.unit ? new DD(NaN, "") : new DD(this.num / JD.num, this.unit || JD.unit)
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
      }]) && yD(JD.prototype, FD), kD && yD(JD, kD), Object.defineProperty(JD, "prototype", {
        writable: !1
      }), JD;
      var JD, FD, kD
    }();

    function ID(DD) {
      if (DD.includes(nD)) return nD;
      for (var JD = DD; JD.includes("*") || JD.includes("/");) {
        var FD, kD = tD(null !== (FD = rD.exec(JD)) && void 0 !== FD ? FD : [], 4),
          sD = kD[1],
          UD = kD[2],
          xD = kD[3],
          dD = qD.parse(null !== sD && void 0 !== sD ? sD : ""),
          uD = qD.parse(null !== xD && void 0 !== xD ? xD : ""),
          pD = "*" === UD ? dD.multiply(uD) : dD.divide(uD);
        if (pD.isNaN()) return nD;
        JD = JD.replace(rD, pD.toString())
      }
      for (; JD.includes("+") || /.-\d+(?:\.\d+)?/.test(JD);) {
        var zD, jD = tD(null !== (zD = GD.exec(JD)) && void 0 !== zD ? zD : [], 4),
          eD = jD[1],
          yD = jD[2],
          hD = jD[3],
          BD = qD.parse(null !== eD && void 0 !== eD ? eD : ""),
          LD = qD.parse(null !== hD && void 0 !== hD ? hD : ""),
          SD = "+" === yD ? BD.add(LD) : BD.subtract(LD);
        if (SD.isNaN()) return nD;
        JD = JD.replace(GD, SD.toString())
      }
      return JD
    }
    var cD = /\(([^()]*)\)/;

    function CD(DD) {
      var JD = DD.replace(/\s+/g, "");
      return JD = function(DD) {
        for (var JD = DD; JD.includes("(");) {
          var FD = tD(cD.exec(JD), 2)[1];
          JD = JD.replace(cD, ID(FD))
        }
        return JD
      }(JD), JD = ID(JD)
    }

    function ZD(DD) {
      var JD = function(DD) {
        try {
          return CD(DD)
        } catch (JD) {
          return nD
        }
      }(DD.slice(5, -1));
      return JD === nD ? "" : JD
    }
    var VD = ["x", "y", "lineHeight", "capHeight", "scaleToFit", "textAnchor", "verticalAnchor", "fill"],
      bD = ["dx", "dy", "angle", "className", "breakAll"];

    function TD() {
      return TD = Object.assign ? Object.assign.bind() : function(DD) {
        for (var JD = 1; JD < arguments.length; JD++) {
          var FD = arguments[JD];
          for (var kD in FD) Object.prototype.hasOwnProperty.call(FD, kD) && (DD[kD] = FD[kD])
        }
        return DD
      }, TD.apply(this, arguments)
    }

    function iD(DD, JD) {
      if (null == DD) return {};
      var FD, kD, sD = function(DD, JD) {
        if (null == DD) return {};
        var FD = {};
        for (var kD in DD)
          if (Object.prototype.hasOwnProperty.call(DD, kD)) {
            if (JD.indexOf(kD) >= 0) continue;
            FD[kD] = DD[kD]
          } return FD
      }(DD, JD);
      if (Object.getOwnPropertySymbols) {
        var UD = Object.getOwnPropertySymbols(DD);
        for (kD = 0; kD < UD.length; kD++) FD = UD[kD], JD.indexOf(FD) >= 0 || Object.prototype.propertyIsEnumerable.call(DD, FD) && (sD[FD] = DD[FD])
      }
      return sD
    }

    function mD(DD, JD) {
      return function(DD) {
        if (Array.isArray(DD)) return DD
      }(DD) || function(DD, JD) {
        var FD = null == DD ? null : "undefined" != typeof Symbol && DD[Symbol.iterator] || DD["@@iterator"];
        if (null != FD) {
          var kD, sD, UD, xD, dD = [],
            uD = !0,
            pD = !1;
          try {
            if (UD = (FD = FD.call(DD)).next, 0 === JD) {
              if (Object(FD) !== FD) return;
              uD = !1
            } else
              for (; !(uD = (kD = UD.call(FD)).done) && (dD.push(kD.value), dD.length !== JD); uD = !0);
          } catch (DD) {
            pD = !0, sD = DD
          } finally {
            try {
              if (!uD && null != FD.return && (xD = FD.return(), Object(xD) !== xD)) return
            } finally {
              if (pD) throw sD
            }
          }
          return dD
        }
      }(DD, JD) || function(DD, JD) {
        if (!DD) return;
        if ("string" === typeof DD) return KD(DD, JD);
        var FD = Object.prototype.toString.call(DD).slice(8, -1);
        "Object" === FD && DD.constructor && (FD = DD.constructor.name);
        if ("Map" === FD || "Set" === FD) return Array.from(DD);
        if ("Arguments" === FD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FD)) return KD(DD, JD)
      }(DD, JD) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function KD(DD, JD) {
      (null == JD || JD > DD.length) && (JD = DD.length);
      for (var FD = 0, kD = new Array(JD); FD < JD; FD++) kD[FD] = DD[FD];
      return kD
    }
    var ED = /[ \f\n\r\t\v\u2028\u2029]+/,
      YD = function(DD) {
        var JD = DD.children,
          FD = DD.breakAll,
          kD = DD.style;
        try {
          var sD = [];
          return UD()(JD) || (sD = FD ? JD.toString().split("") : JD.toString().split(ED)), {
            wordsWithComputedWidth: sD.map((function(DD) {
              return {
                word: DD,
                width: (0, zD.h)(DD, kD).width
              }
            })),
            spaceWidth: FD ? 0 : (0, zD.h)("\xa0", kD).width
          }
        } catch (xD) {
          return null
        }
      },
      MD = function(DD) {
        return [{
          words: UD()(DD) ? [] : DD.toString().split(ED)
        }]
      },
      ND = function(DD) {
        var JD = DD.width,
          FD = DD.scaleToFit,
          kD = DD.children,
          sD = DD.style,
          UD = DD.breakAll,
          xD = DD.maxLines;
        if ((JD || FD) && !uD.c.isSsr) {
          var pD = YD({
            breakAll: UD,
            children: kD,
            style: sD
          });
          return pD ? function(DD, JD, FD, kD, sD) {
            var UD = DD.maxLines,
              xD = DD.children,
              uD = DD.style,
              pD = DD.breakAll,
              zD = (0, dD.A)(UD),
              jD = xD,
              tD = function() {
                return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : []).reduce((function(DD, JD) {
                  var UD = JD.word,
                    xD = JD.width,
                    dD = DD[DD.length - 1];
                  if (dD && (null == kD || sD || dD.width + xD + FD < Number(kD))) dD.words.push(UD), dD.width += xD + FD;
                  else {
                    var uD = {
                      words: [UD],
                      width: xD
                    };
                    DD.push(uD)
                  }
                  return DD
                }), [])
              },
              eD = tD(JD);
            if (!zD) return eD;
            for (var yD, hD = function(DD) {
                var JD = jD.slice(0, DD),
                  FD = YD({
                    breakAll: pD,
                    style: uD,
                    children: JD + "\u2026"
                  }).wordsWithComputedWidth,
                  sD = tD(FD),
                  xD = sD.length > UD || function(DD) {
                    return DD.reduce((function(DD, JD) {
                      return DD.width > JD.width ? DD : JD
                    }))
                  }(sD).width > Number(kD);
                return [xD, sD]
              }, rD = 0, GD = jD.length - 1, BD = 0; rD <= GD && BD <= jD.length - 1;) {
              var LD = Math.floor((rD + GD) / 2),
                SD = mD(hD(LD - 1), 2),
                fD = SD[0],
                nD = SD[1],
                qD = mD(hD(LD), 1)[0];
              if (fD || qD || (rD = LD + 1), fD && qD && (GD = LD - 1), !fD && qD) {
                yD = nD;
                break
              }
              BD++
            }
            return yD || eD
          }({
            breakAll: UD,
            children: kD,
            maxLines: xD,
            style: sD
          }, pD.wordsWithComputedWidth, pD.spaceWidth, JD, FD) : MD(kD)
        }
        return MD(kD)
      },
      aD = "#808080",
      RD = function(DD) {
        var JD = DD.x,
          FD = void 0 === JD ? 0 : JD,
          sD = DD.y,
          UD = void 0 === sD ? 0 : sD,
          uD = DD.lineHeight,
          zD = void 0 === uD ? "1em" : uD,
          jD = DD.capHeight,
          tD = void 0 === jD ? "0.71em" : jD,
          eD = DD.scaleToFit,
          yD = void 0 !== eD && eD,
          hD = DD.textAnchor,
          rD = void 0 === hD ? "start" : hD,
          GD = DD.verticalAnchor,
          BD = void 0 === GD ? "end" : GD,
          LD = DD.fill,
          SD = void 0 === LD ? aD : LD,
          fD = iD(DD, VD),
          nD = (0, kD.useMemo)((function() {
            return ND({
              breakAll: fD.breakAll,
              children: fD.children,
              maxLines: fD.maxLines,
              scaleToFit: yD,
              style: fD.style,
              width: fD.width
            })
          }), [fD.breakAll, fD.children, fD.maxLines, yD, fD.style, fD.width]),
          qD = fD.dx,
          ID = fD.dy,
          cD = fD.angle,
          CD = fD.className,
          mD = fD.breakAll,
          KD = iD(fD, bD);
        if (!(0, dD.y)(FD) || !(0, dD.y)(UD)) return null;
        var ED, YD = FD + ((0, dD.A)(qD) ? qD : 0),
          MD = UD + ((0, dD.A)(ID) ? ID : 0);
        switch (BD) {
          case "start":
            ED = ZD("calc(".concat(tD, ")"));
            break;
          case "middle":
            ED = ZD("calc(".concat((nD.length - 1) / 2, " * -").concat(zD, " + (").concat(tD, " / 2))"));
            break;
          default:
            ED = ZD("calc(".concat(nD.length - 1, " * -").concat(zD, ")"))
        }
        var RD = [];
        if (yD) {
          var HD = nD[0].width,
            oD = fD.width;
          RD.push("scale(".concat(((0, dD.A)(oD) ? oD / HD : 1) / HD, ")"))
        }
        return cD && RD.push("rotate(".concat(cD, ", ").concat(YD, ", ").concat(MD, ")")), RD.length && (KD.transform = RD.join(" ")), kD.createElement("text", TD({}, (0, pD.e)(KD, !0), {
          x: YD,
          y: MD,
          className: (0, xD.b)("recharts-text", CD),
          textAnchor: rD,
          fill: SD.includes("url") ? aD : SD
        }), nD.map((function(DD, JD) {
          var FD = DD.words.join(mD ? "" : " ");
          return kD.createElement("tspan", {
            x: YD,
            dy: 0 === JD ? ED : zD,
            key: "".concat(FD, "-").concat(JD)
          }, FD)
        })))
      }
  },
  8702: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => wD
    });
    var kD = FD(66),
      sD = FD(8263),
      UD = FD.n(sD),
      xD = FD(8183),
      dD = FD.n(xD),
      uD = FD(7824),
      pD = FD(7928);

    function zD(DD) {
      return zD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, zD(DD)
    }

    function jD() {
      return jD = Object.assign ? Object.assign.bind() : function(DD) {
        for (var JD = 1; JD < arguments.length; JD++) {
          var FD = arguments[JD];
          for (var kD in FD) Object.prototype.hasOwnProperty.call(FD, kD) && (DD[kD] = FD[kD])
        }
        return DD
      }, jD.apply(this, arguments)
    }

    function tD(DD, JD) {
      return function(DD) {
        if (Array.isArray(DD)) return DD
      }(DD) || function(DD, JD) {
        var FD = null == DD ? null : "undefined" != typeof Symbol && DD[Symbol.iterator] || DD["@@iterator"];
        if (null != FD) {
          var kD, sD, UD, xD, dD = [],
            uD = !0,
            pD = !1;
          try {
            if (UD = (FD = FD.call(DD)).next, 0 === JD) {
              if (Object(FD) !== FD) return;
              uD = !1
            } else
              for (; !(uD = (kD = UD.call(FD)).done) && (dD.push(kD.value), dD.length !== JD); uD = !0);
          } catch (DD) {
            pD = !0, sD = DD
          } finally {
            try {
              if (!uD && null != FD.return && (xD = FD.return(), Object(xD) !== xD)) return
            } finally {
              if (pD) throw sD
            }
          }
          return dD
        }
      }(DD, JD) || function(DD, JD) {
        if (!DD) return;
        if ("string" === typeof DD) return eD(DD, JD);
        var FD = Object.prototype.toString.call(DD).slice(8, -1);
        "Object" === FD && DD.constructor && (FD = DD.constructor.name);
        if ("Map" === FD || "Set" === FD) return Array.from(DD);
        if ("Arguments" === FD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FD)) return eD(DD, JD)
      }(DD, JD) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function eD(DD, JD) {
      (null == JD || JD > DD.length) && (JD = DD.length);
      for (var FD = 0, kD = new Array(JD); FD < JD; FD++) kD[FD] = DD[FD];
      return kD
    }

    function yD(DD, JD) {
      var FD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var kD = Object.getOwnPropertySymbols(DD);
        JD && (kD = kD.filter((function(JD) {
          return Object.getOwnPropertyDescriptor(DD, JD).enumerable
        }))), FD.push.apply(FD, kD)
      }
      return FD
    }

    function hD(DD) {
      for (var JD = 1; JD < arguments.length; JD++) {
        var FD = null != arguments[JD] ? arguments[JD] : {};
        JD % 2 ? yD(Object(FD), !0).forEach((function(JD) {
          rD(DD, JD, FD[JD])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(FD)) : yD(Object(FD)).forEach((function(JD) {
          Object.defineProperty(DD, JD, Object.getOwnPropertyDescriptor(FD, JD))
        }))
      }
      return DD
    }

    function rD(DD, JD, FD) {
      return (JD = function(DD) {
        var JD = function(DD, JD) {
          if ("object" != zD(DD) || !DD) return DD;
          var FD = DD[Symbol.toPrimitive];
          if (void 0 !== FD) {
            var kD = FD.call(DD, JD || "default");
            if ("object" != zD(kD)) return kD;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === JD ? String : Number)(DD)
        }(DD, "string");
        return "symbol" == zD(JD) ? JD : JD + ""
      }(JD)) in DD ? Object.defineProperty(DD, JD, {
        value: FD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[JD] = FD, DD
    }

    function GD(DD) {
      return Array.isArray(DD) && (0, pD.y)(DD[0]) && (0, pD.y)(DD[1]) ? DD.join(" ~ ") : DD
    }
    var BD = function(DD) {
      var JD = DD.separator,
        FD = void 0 === JD ? " : " : JD,
        sD = DD.contentStyle,
        xD = void 0 === sD ? {} : sD,
        zD = DD.itemStyle,
        eD = void 0 === zD ? {} : zD,
        yD = DD.labelStyle,
        rD = void 0 === yD ? {} : yD,
        BD = DD.payload,
        LD = DD.formatter,
        SD = DD.itemSorter,
        fD = DD.wrapperClassName,
        nD = DD.labelClassName,
        qD = DD.label,
        ID = DD.labelFormatter,
        cD = DD.accessibilityLayer,
        CD = void 0 !== cD && cD,
        ZD = hD({
          margin: 0,
          padding: 10,
          backgroundColor: "#fff",
          border: "1px solid #ccc",
          whiteSpace: "nowrap"
        }, xD),
        VD = hD({
          margin: 0
        }, rD),
        bD = !dD()(qD),
        TD = bD ? qD : "",
        iD = (0, uD.b)("recharts-default-tooltip", fD),
        mD = (0, uD.b)("recharts-tooltip-label", nD);
      bD && ID && void 0 !== BD && null !== BD && (TD = ID(qD, BD));
      var KD = CD ? {
        role: "status",
        "aria-live": "assertive"
      } : {};
      return kD.createElement("div", jD({
        className: iD,
        style: ZD
      }, KD), kD.createElement("p", {
        className: mD,
        style: VD
      }, kD.isValidElement(TD) ? TD : "".concat(TD)), function() {
        if (BD && BD.length) {
          var DD = (SD ? UD()(BD, SD) : BD).map((function(DD, JD) {
            if ("none" === DD.type) return null;
            var sD = hD({
                display: "block",
                paddingTop: 4,
                paddingBottom: 4,
                color: DD.color || "#000"
              }, eD),
              UD = DD.formatter || LD || GD,
              xD = DD.value,
              dD = DD.name,
              uD = xD,
              zD = dD;
            if (UD && null != uD && null != zD) {
              var jD = UD(xD, dD, DD, JD, BD);
              if (Array.isArray(jD)) {
                var yD = tD(jD, 2);
                uD = yD[0], zD = yD[1]
              } else uD = jD
            }
            return kD.createElement("li", {
              className: "recharts-tooltip-item",
              key: "tooltip-item-".concat(JD),
              style: sD
            }, (0, pD.y)(zD) ? kD.createElement("span", {
              className: "recharts-tooltip-item-name"
            }, zD) : null, (0, pD.y)(zD) ? kD.createElement("span", {
              className: "recharts-tooltip-item-separator"
            }, FD) : null, kD.createElement("span", {
              className: "recharts-tooltip-item-value"
            }, uD), kD.createElement("span", {
              className: "recharts-tooltip-item-unit"
            }, DD.unit || ""))
          }));
          return kD.createElement("ul", {
            className: "recharts-tooltip-item-list",
            style: {
              padding: 0,
              margin: 0
            }
          }, DD)
        }
        return null
      }())
    };

    function LD(DD) {
      return LD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, LD(DD)
    }

    function SD(DD, JD, FD) {
      return (JD = function(DD) {
        var JD = function(DD, JD) {
          if ("object" != LD(DD) || !DD) return DD;
          var FD = DD[Symbol.toPrimitive];
          if (void 0 !== FD) {
            var kD = FD.call(DD, JD || "default");
            if ("object" != LD(kD)) return kD;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === JD ? String : Number)(DD)
        }(DD, "string");
        return "symbol" == LD(JD) ? JD : JD + ""
      }(JD)) in DD ? Object.defineProperty(DD, JD, {
        value: FD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[JD] = FD, DD
    }
    var fD = "recharts-tooltip-wrapper",
      nD = {
        visibility: "hidden"
      };

    function qD(DD) {
      var JD = DD.coordinate,
        FD = DD.translateX,
        kD = DD.translateY;
      return (0, uD.b)(fD, SD(SD(SD(SD({}, "".concat(fD, "-right"), (0, pD.A)(FD) && JD && (0, pD.A)(JD.x) && FD >= JD.x), "".concat(fD, "-left"), (0, pD.A)(FD) && JD && (0, pD.A)(JD.x) && FD < JD.x), "".concat(fD, "-bottom"), (0, pD.A)(kD) && JD && (0, pD.A)(JD.y) && kD >= JD.y), "".concat(fD, "-top"), (0, pD.A)(kD) && JD && (0, pD.A)(JD.y) && kD < JD.y))
    }

    function ID(DD) {
      var JD = DD.allowEscapeViewBox,
        FD = DD.coordinate,
        kD = DD.key,
        sD = DD.offsetTopLeft,
        UD = DD.position,
        xD = DD.reverseDirection,
        dD = DD.tooltipDimension,
        uD = DD.viewBox,
        zD = DD.viewBoxDimension;
      if (UD && (0, pD.A)(UD[kD])) return UD[kD];
      var jD = FD[kD] - dD - sD,
        tD = FD[kD] + sD;
      return JD[kD] ? xD[kD] ? jD : tD : xD[kD] ? jD < uD[kD] ? Math.max(tD, uD[kD]) : Math.max(jD, uD[kD]) : tD + dD > uD[kD] + zD ? Math.max(jD, uD[kD]) : Math.max(tD, uD[kD])
    }

    function cD(DD) {
      return cD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, cD(DD)
    }

    function CD(DD, JD) {
      var FD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var kD = Object.getOwnPropertySymbols(DD);
        JD && (kD = kD.filter((function(JD) {
          return Object.getOwnPropertyDescriptor(DD, JD).enumerable
        }))), FD.push.apply(FD, kD)
      }
      return FD
    }

    function ZD(DD) {
      for (var JD = 1; JD < arguments.length; JD++) {
        var FD = null != arguments[JD] ? arguments[JD] : {};
        JD % 2 ? CD(Object(FD), !0).forEach((function(JD) {
          KD(DD, JD, FD[JD])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(FD)) : CD(Object(FD)).forEach((function(JD) {
          Object.defineProperty(DD, JD, Object.getOwnPropertyDescriptor(FD, JD))
        }))
      }
      return DD
    }

    function VD(DD, JD) {
      for (var FD = 0; FD < JD.length; FD++) {
        var kD = JD[FD];
        kD.enumerable = kD.enumerable || !1, kD.configurable = !0, "value" in kD && (kD.writable = !0), Object.defineProperty(DD, ED(kD.key), kD)
      }
    }

    function bD(DD, JD, FD) {
      return JD = iD(JD),
        function(DD, JD) {
          if (JD && ("object" === cD(JD) || "function" === typeof JD)) return JD;
          if (void 0 !== JD) throw new TypeError("Derived constructors may only return object or undefined");
          return function(DD) {
            if (void 0 === DD) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return DD
          }(DD)
        }(DD, TD() ? Reflect.construct(JD, FD || [], iD(DD).constructor) : JD.apply(DD, FD))
    }

    function TD() {
      try {
        var DD = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (DD) {}
      return (TD = function() {
        return !!DD
      })()
    }

    function iD(DD) {
      return iD = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(DD) {
        return DD.__proto__ || Object.getPrototypeOf(DD)
      }, iD(DD)
    }

    function mD(DD, JD) {
      return mD = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(DD, JD) {
        return DD.__proto__ = JD, DD
      }, mD(DD, JD)
    }

    function KD(DD, JD, FD) {
      return (JD = ED(JD)) in DD ? Object.defineProperty(DD, JD, {
        value: FD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[JD] = FD, DD
    }

    function ED(DD) {
      var JD = function(DD, JD) {
        if ("object" != cD(DD) || !DD) return DD;
        var FD = DD[Symbol.toPrimitive];
        if (void 0 !== FD) {
          var kD = FD.call(DD, JD || "default");
          if ("object" != cD(kD)) return kD;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === JD ? String : Number)(DD)
      }(DD, "string");
      return "symbol" == cD(JD) ? JD : JD + ""
    }
    var YD = function(DD) {
        function JD() {
          var DD;
          ! function(DD, JD) {
            if (!(DD instanceof JD)) throw new TypeError("Cannot call a class as a function")
          }(this, JD);
          for (var FD = arguments.length, kD = new Array(FD), sD = 0; sD < FD; sD++) kD[sD] = arguments[sD];
          return KD(DD = bD(this, JD, [].concat(kD)), "state", {
            dismissed: !1,
            dismissedAtCoordinate: {
              x: 0,
              y: 0
            },
            lastBoundingBox: {
              width: -1,
              height: -1
            }
          }), KD(DD, "handleKeyDown", (function(JD) {
            var FD, kD, sD, UD;
            "Escape" === JD.key && DD.setState({
              dismissed: !0,
              dismissedAtCoordinate: {
                x: null !== (FD = null === (kD = DD.props.coordinate) || void 0 === kD ? void 0 : kD.x) && void 0 !== FD ? FD : 0,
                y: null !== (sD = null === (UD = DD.props.coordinate) || void 0 === UD ? void 0 : UD.y) && void 0 !== sD ? sD : 0
              }
            })
          })), DD
        }
        return function(DD, JD) {
          if ("function" !== typeof JD && null !== JD) throw new TypeError("Super expression must either be null or a function");
          DD.prototype = Object.create(JD && JD.prototype, {
            constructor: {
              value: DD,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(DD, "prototype", {
            writable: !1
          }), JD && mD(DD, JD)
        }(JD, DD), FD = JD, (sD = [{
          key: "updateBBox",
          value: function() {
            if (this.wrapperNode && this.wrapperNode.getBoundingClientRect) {
              var DD = this.wrapperNode.getBoundingClientRect();
              (Math.abs(DD.width - this.state.lastBoundingBox.width) > 1 || Math.abs(DD.height - this.state.lastBoundingBox.height) > 1) && this.setState({
                lastBoundingBox: {
                  width: DD.width,
                  height: DD.height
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
            var DD, JD;
            this.props.active && this.updateBBox(), this.state.dismissed && ((null === (DD = this.props.coordinate) || void 0 === DD ? void 0 : DD.x) === this.state.dismissedAtCoordinate.x && (null === (JD = this.props.coordinate) || void 0 === JD ? void 0 : JD.y) === this.state.dismissedAtCoordinate.y || (this.state.dismissed = !1))
          }
        }, {
          key: "render",
          value: function() {
            var DD = this,
              JD = this.props,
              FD = JD.active,
              sD = JD.allowEscapeViewBox,
              UD = JD.animationDuration,
              xD = JD.animationEasing,
              dD = JD.children,
              uD = JD.coordinate,
              pD = JD.hasPayload,
              zD = JD.isAnimationActive,
              jD = JD.offset,
              tD = JD.position,
              eD = JD.reverseDirection,
              yD = JD.useTranslate3d,
              hD = JD.viewBox,
              rD = JD.wrapperStyle,
              GD = function(DD) {
                var JD, FD, kD = DD.allowEscapeViewBox,
                  sD = DD.coordinate,
                  UD = DD.offsetTopLeft,
                  xD = DD.position,
                  dD = DD.reverseDirection,
                  uD = DD.tooltipBox,
                  pD = DD.useTranslate3d,
                  zD = DD.viewBox;
                return {
                  cssProperties: uD.height > 0 && uD.width > 0 && sD ? function(DD) {
                    var JD = DD.translateX,
                      FD = DD.translateY;
                    return {
                      transform: DD.useTranslate3d ? "translate3d(".concat(JD, "px, ").concat(FD, "px, 0)") : "translate(".concat(JD, "px, ").concat(FD, "px)")
                    }
                  }({
                    translateX: JD = ID({
                      allowEscapeViewBox: kD,
                      coordinate: sD,
                      key: "x",
                      offsetTopLeft: UD,
                      position: xD,
                      reverseDirection: dD,
                      tooltipDimension: uD.width,
                      viewBox: zD,
                      viewBoxDimension: zD.width
                    }),
                    translateY: FD = ID({
                      allowEscapeViewBox: kD,
                      coordinate: sD,
                      key: "y",
                      offsetTopLeft: UD,
                      position: xD,
                      reverseDirection: dD,
                      tooltipDimension: uD.height,
                      viewBox: zD,
                      viewBoxDimension: zD.height
                    }),
                    useTranslate3d: pD
                  }) : nD,
                  cssClasses: qD({
                    translateX: JD,
                    translateY: FD,
                    coordinate: sD
                  })
                }
              }({
                allowEscapeViewBox: sD,
                coordinate: uD,
                offsetTopLeft: jD,
                position: tD,
                reverseDirection: eD,
                tooltipBox: this.state.lastBoundingBox,
                useTranslate3d: yD,
                viewBox: hD
              }),
              BD = GD.cssClasses,
              LD = GD.cssProperties,
              SD = ZD(ZD({
                transition: zD && FD ? "transform ".concat(UD, "ms ").concat(xD) : void 0
              }, LD), {}, {
                pointerEvents: "none",
                visibility: !this.state.dismissed && FD && pD ? "visible" : "hidden",
                position: "absolute",
                top: 0,
                left: 0
              }, rD);
            return kD.createElement("div", {
              tabIndex: -1,
              className: BD,
              style: SD,
              ref: function(JD) {
                DD.wrapperNode = JD
              }
            }, dD)
          }
        }]) && VD(FD.prototype, sD), UD && VD(FD, UD), Object.defineProperty(FD, "prototype", {
          writable: !1
        }), FD;
        var FD, sD, UD
      }(kD.PureComponent),
      MD = FD(8711),
      ND = FD(8713);

    function aD(DD) {
      return aD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, aD(DD)
    }

    function RD(DD, JD) {
      var FD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var kD = Object.getOwnPropertySymbols(DD);
        JD && (kD = kD.filter((function(JD) {
          return Object.getOwnPropertyDescriptor(DD, JD).enumerable
        }))), FD.push.apply(FD, kD)
      }
      return FD
    }

    function HD(DD) {
      for (var JD = 1; JD < arguments.length; JD++) {
        var FD = null != arguments[JD] ? arguments[JD] : {};
        JD % 2 ? RD(Object(FD), !0).forEach((function(JD) {
          OD(DD, JD, FD[JD])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(FD)) : RD(Object(FD)).forEach((function(JD) {
          Object.defineProperty(DD, JD, Object.getOwnPropertyDescriptor(FD, JD))
        }))
      }
      return DD
    }

    function oD(DD, JD) {
      for (var FD = 0; FD < JD.length; FD++) {
        var kD = JD[FD];
        kD.enumerable = kD.enumerable || !1, kD.configurable = !0, "value" in kD && (kD.writable = !0), Object.defineProperty(DD, QD(kD.key), kD)
      }
    }

    function gD(DD, JD, FD) {
      return JD = PD(JD),
        function(DD, JD) {
          if (JD && ("object" === aD(JD) || "function" === typeof JD)) return JD;
          if (void 0 !== JD) throw new TypeError("Derived constructors may only return object or undefined");
          return function(DD) {
            if (void 0 === DD) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return DD
          }(DD)
        }(DD, vD() ? Reflect.construct(JD, FD || [], PD(DD).constructor) : JD.apply(DD, FD))
    }

    function vD() {
      try {
        var DD = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (DD) {}
      return (vD = function() {
        return !!DD
      })()
    }

    function PD(DD) {
      return PD = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(DD) {
        return DD.__proto__ || Object.getPrototypeOf(DD)
      }, PD(DD)
    }

    function lD(DD, JD) {
      return lD = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(DD, JD) {
        return DD.__proto__ = JD, DD
      }, lD(DD, JD)
    }

    function OD(DD, JD, FD) {
      return (JD = QD(JD)) in DD ? Object.defineProperty(DD, JD, {
        value: FD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[JD] = FD, DD
    }

    function QD(DD) {
      var JD = function(DD, JD) {
        if ("object" != aD(DD) || !DD) return DD;
        var FD = DD[Symbol.toPrimitive];
        if (void 0 !== FD) {
          var kD = FD.call(DD, JD || "default");
          if ("object" != aD(kD)) return kD;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === JD ? String : Number)(DD)
      }(DD, "string");
      return "symbol" == aD(JD) ? JD : JD + ""
    }

    function XD(DD) {
      return DD.dataKey
    }
    var wD = function(DD) {
      function JD() {
        return function(DD, JD) {
          if (!(DD instanceof JD)) throw new TypeError("Cannot call a class as a function")
        }(this, JD), gD(this, JD, arguments)
      }
      return function(DD, JD) {
        if ("function" !== typeof JD && null !== JD) throw new TypeError("Super expression must either be null or a function");
        DD.prototype = Object.create(JD && JD.prototype, {
          constructor: {
            value: DD,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(DD, "prototype", {
          writable: !1
        }), JD && lD(DD, JD)
      }(JD, DD), FD = JD, (sD = [{
        key: "render",
        value: function() {
          var DD = this,
            JD = this.props,
            FD = JD.active,
            sD = JD.allowEscapeViewBox,
            UD = JD.animationDuration,
            xD = JD.animationEasing,
            dD = JD.content,
            uD = JD.coordinate,
            pD = JD.filterNull,
            zD = JD.isAnimationActive,
            jD = JD.offset,
            tD = JD.payload,
            eD = JD.payloadUniqBy,
            yD = JD.position,
            hD = JD.reverseDirection,
            rD = JD.useTranslate3d,
            GD = JD.viewBox,
            LD = JD.wrapperStyle,
            SD = null !== tD && void 0 !== tD ? tD : [];
          pD && SD.length && (SD = (0, ND.e)(tD.filter((function(JD) {
            return null != JD.value && (!0 !== JD.hide || DD.props.includeHidden)
          })), eD, XD));
          var fD = SD.length > 0;
          return kD.createElement(YD, {
            allowEscapeViewBox: sD,
            animationDuration: UD,
            animationEasing: xD,
            isAnimationActive: zD,
            active: FD,
            coordinate: uD,
            hasPayload: fD,
            offset: jD,
            position: yD,
            reverseDirection: hD,
            useTranslate3d: rD,
            viewBox: GD,
            wrapperStyle: LD
          }, function(DD, JD) {
            return kD.isValidElement(DD) ? kD.cloneElement(DD, JD) : "function" === typeof DD ? kD.createElement(DD, JD) : kD.createElement(BD, JD)
          }(dD, HD(HD({}, this.props), {}, {
            payload: SD
          })))
        }
      }]) && oD(FD.prototype, sD), UD && oD(FD, UD), Object.defineProperty(FD, "prototype", {
        writable: !1
      }), FD;
      var FD, sD, UD
    }(kD.PureComponent);
    OD(wD, "displayName", "Tooltip"), OD(wD, "defaultProps", {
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
      isAnimationActive: !MD.c.isSsr,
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
  8700: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => pD
    });
    var kD = FD(66),
      sD = FD(7824),
      UD = FD(8195),
      xD = ["children", "className"];

    function dD() {
      return dD = Object.assign ? Object.assign.bind() : function(DD) {
        for (var JD = 1; JD < arguments.length; JD++) {
          var FD = arguments[JD];
          for (var kD in FD) Object.prototype.hasOwnProperty.call(FD, kD) && (DD[kD] = FD[kD])
        }
        return DD
      }, dD.apply(this, arguments)
    }

    function uD(DD, JD) {
      if (null == DD) return {};
      var FD, kD, sD = function(DD, JD) {
        if (null == DD) return {};
        var FD = {};
        for (var kD in DD)
          if (Object.prototype.hasOwnProperty.call(DD, kD)) {
            if (JD.indexOf(kD) >= 0) continue;
            FD[kD] = DD[kD]
          } return FD
      }(DD, JD);
      if (Object.getOwnPropertySymbols) {
        var UD = Object.getOwnPropertySymbols(DD);
        for (kD = 0; kD < UD.length; kD++) FD = UD[kD], JD.indexOf(FD) >= 0 || Object.prototype.propertyIsEnumerable.call(DD, FD) && (sD[FD] = DD[FD])
      }
      return sD
    }
    var pD = kD.forwardRef((function(DD, JD) {
      var FD = DD.children,
        pD = DD.className,
        zD = uD(DD, xD),
        jD = (0, sD.b)("recharts-layer", pD);
      return kD.createElement("g", dD({
        className: jD
      }, (0, UD.e)(zD, !0), {
        ref: JD
      }), FD)
    }))
  },
  8692: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => pD
    });
    var kD = FD(66),
      sD = FD(7824),
      UD = FD(8195),
      xD = ["children", "width", "height", "viewBox", "className", "style", "title", "desc"];

    function dD() {
      return dD = Object.assign ? Object.assign.bind() : function(DD) {
        for (var JD = 1; JD < arguments.length; JD++) {
          var FD = arguments[JD];
          for (var kD in FD) Object.prototype.hasOwnProperty.call(FD, kD) && (DD[kD] = FD[kD])
        }
        return DD
      }, dD.apply(this, arguments)
    }

    function uD(DD, JD) {
      if (null == DD) return {};
      var FD, kD, sD = function(DD, JD) {
        if (null == DD) return {};
        var FD = {};
        for (var kD in DD)
          if (Object.prototype.hasOwnProperty.call(DD, kD)) {
            if (JD.indexOf(kD) >= 0) continue;
            FD[kD] = DD[kD]
          } return FD
      }(DD, JD);
      if (Object.getOwnPropertySymbols) {
        var UD = Object.getOwnPropertySymbols(DD);
        for (kD = 0; kD < UD.length; kD++) FD = UD[kD], JD.indexOf(FD) >= 0 || Object.prototype.propertyIsEnumerable.call(DD, FD) && (sD[FD] = DD[FD])
      }
      return sD
    }

    function pD(DD) {
      var JD = DD.children,
        FD = DD.width,
        pD = DD.height,
        zD = DD.viewBox,
        jD = DD.className,
        tD = DD.style,
        eD = DD.title,
        yD = DD.desc,
        hD = uD(DD, xD),
        rD = zD || {
          width: FD,
          height: pD,
          x: 0,
          y: 0
        },
        GD = (0, sD.b)("recharts-surface", jD);
      return kD.createElement("svg", dD({}, (0, UD.e)(hD, !0, "svg"), {
        className: GD,
        width: FD,
        height: pD,
        style: tD,
        viewBox: "".concat(rD.x, " ").concat(rD.y, " ").concat(rD.width, " ").concat(rD.height)
      }), kD.createElement("title", null, eD), kD.createElement("desc", null, yD), JD)
    }
  },
  9085: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => LD,
      d: () => nD,
      f: () => VD,
      h: () => ZD,
      j: () => SD,
      l: () => CD,
      o: () => cD,
      q: () => fD,
      s: () => ID,
      u: () => qD
    });
    var kD = FD(66),
      sD = FD(8685),
      UD = FD(9094),
      xD = FD.n(UD),
      dD = FD(8998),
      uD = FD.n(dD),
      pD = FD(7999),
      zD = FD.n(pD)()((function(DD) {
        return {
          x: DD.left,
          y: DD.top,
          width: DD.width,
          height: DD.height
        }
      }), (function(DD) {
        return ["l", DD.left, "t", DD.top, "w", DD.width, "h", DD.height].join("")
      })),
      jD = FD(7928);
    var tD = (0, kD.createContext)(void 0),
      eD = (0, kD.createContext)(void 0),
      yD = (0, kD.createContext)(void 0),
      hD = (0, kD.createContext)({}),
      rD = (0, kD.createContext)(void 0),
      GD = (0, kD.createContext)(0),
      BD = (0, kD.createContext)(0),
      LD = function(DD) {
        var JD = DD.state,
          FD = JD.xAxisMap,
          sD = JD.yAxisMap,
          UD = JD.offset,
          xD = DD.clipPathId,
          dD = DD.children,
          uD = DD.width,
          pD = DD.height,
          jD = zD(UD);
        return kD.createElement(tD.Provider, {
          value: FD
        }, kD.createElement(eD.Provider, {
          value: sD
        }, kD.createElement(hD.Provider, {
          value: UD
        }, kD.createElement(yD.Provider, {
          value: jD
        }, kD.createElement(rD.Provider, {
          value: xD
        }, kD.createElement(GD.Provider, {
          value: pD
        }, kD.createElement(BD.Provider, {
          value: uD
        }, dD)))))))
      },
      SD = function() {
        return (0, kD.useContext)(rD)
      };
    var fD = function(DD) {
        var JD = (0, kD.useContext)(tD);
        null == JD && (0, sD.b)(!1);
        var FD = JD[DD];
        return null == FD && (0, sD.b)(!1), FD
      },
      nD = function() {
        var DD = (0, kD.useContext)(tD);
        return (0, jD.i)(DD)
      },
      qD = function() {
        var DD = (0, kD.useContext)(eD);
        return xD()(DD, (function(DD) {
          return uD()(DD.domain, Number.isFinite)
        })) || (0, jD.i)(DD)
      },
      ID = function(DD) {
        var JD = (0, kD.useContext)(eD);
        null == JD && (0, sD.b)(!1);
        var FD = JD[DD];
        return null == FD && (0, sD.b)(!1), FD
      },
      cD = function() {
        return (0, kD.useContext)(yD)
      },
      CD = function() {
        return (0, kD.useContext)(hD)
      },
      ZD = function() {
        return (0, kD.useContext)(BD)
      },
      VD = function() {
        return (0, kD.useContext)(GD)
      }
  },
  9119: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => XD
    });
    var kD = FD(66);

    function sD() {}

    function UD(DD, JD, FD) {
      DD._context.bezierCurveTo((2 * DD._x0 + DD._x1) / 3, (2 * DD._y0 + DD._y1) / 3, (DD._x0 + 2 * DD._x1) / 3, (DD._y0 + 2 * DD._y1) / 3, (DD._x0 + 4 * DD._x1 + JD) / 6, (DD._y0 + 4 * DD._y1 + FD) / 6)
    }

    function xD(DD) {
      this._context = DD
    }

    function dD(DD) {
      this._context = DD
    }

    function uD(DD) {
      this._context = DD
    }
    xD.prototype = {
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
            UD(this, this._x1, this._y1);
          case 2:
            this._context.lineTo(this._x1, this._y1)
        }(this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line
      },
      point: function(DD, JD) {
        switch (DD = +DD, JD = +JD, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(DD, JD) : this._context.moveTo(DD, JD);
            break;
          case 1:
            this._point = 2;
            break;
          case 2:
            this._point = 3, this._context.lineTo((5 * this._x0 + this._x1) / 6, (5 * this._y0 + this._y1) / 6);
          default:
            UD(this, DD, JD)
        }
        this._x0 = this._x1, this._x1 = DD, this._y0 = this._y1, this._y1 = JD
      }
    }, dD.prototype = {
      areaStart: sD,
      areaEnd: sD,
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
      point: function(DD, JD) {
        switch (DD = +DD, JD = +JD, this._point) {
          case 0:
            this._point = 1, this._x2 = DD, this._y2 = JD;
            break;
          case 1:
            this._point = 2, this._x3 = DD, this._y3 = JD;
            break;
          case 2:
            this._point = 3, this._x4 = DD, this._y4 = JD, this._context.moveTo((this._x0 + 4 * this._x1 + DD) / 6, (this._y0 + 4 * this._y1 + JD) / 6);
            break;
          default:
            UD(this, DD, JD)
        }
        this._x0 = this._x1, this._x1 = DD, this._y0 = this._y1, this._y1 = JD
      }
    }, uD.prototype = {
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
      point: function(DD, JD) {
        switch (DD = +DD, JD = +JD, this._point) {
          case 0:
            this._point = 1;
            break;
          case 1:
            this._point = 2;
            break;
          case 2:
            this._point = 3;
            var FD = (this._x0 + 4 * this._x1 + DD) / 6,
              kD = (this._y0 + 4 * this._y1 + JD) / 6;
            this._line ? this._context.lineTo(FD, kD) : this._context.moveTo(FD, kD);
            break;
          case 3:
            this._point = 4;
          default:
            UD(this, DD, JD)
        }
        this._x0 = this._x1, this._x1 = DD, this._y0 = this._y1, this._y1 = JD
      }
    };
    class pD {
      constructor(DD, JD) {
        this._context = DD, this._x = JD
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
      point(DD, JD) {
        switch (DD = +DD, JD = +JD, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(DD, JD) : this._context.moveTo(DD, JD);
            break;
          case 1:
            this._point = 2;
          default:
            this._x ? this._context.bezierCurveTo(this._x0 = (this._x0 + DD) / 2, this._y0, this._x0, JD, DD, JD) : this._context.bezierCurveTo(this._x0, this._y0 = (this._y0 + JD) / 2, DD, this._y0, DD, JD)
        }
        this._x0 = DD, this._y0 = JD
      }
    }

    function zD(DD) {
      this._context = DD
    }

    function jD(DD) {
      this._context = DD
    }

    function tD(DD) {
      return new jD(DD)
    }

    function eD(DD) {
      return DD < 0 ? -1 : 1
    }

    function yD(DD, JD, FD) {
      var kD = DD._x1 - DD._x0,
        sD = JD - DD._x1,
        UD = (DD._y1 - DD._y0) / (kD || sD < 0 && -0),
        xD = (FD - DD._y1) / (sD || kD < 0 && -0),
        dD = (UD * sD + xD * kD) / (kD + sD);
      return (eD(UD) + eD(xD)) * Math.min(Math.abs(UD), Math.abs(xD), .5 * Math.abs(dD)) || 0
    }

    function hD(DD, JD) {
      var FD = DD._x1 - DD._x0;
      return FD ? (3 * (DD._y1 - DD._y0) / FD - JD) / 2 : JD
    }

    function rD(DD, JD, FD) {
      var kD = DD._x0,
        sD = DD._y0,
        UD = DD._x1,
        xD = DD._y1,
        dD = (UD - kD) / 3;
      DD._context.bezierCurveTo(kD + dD, sD + dD * JD, UD - dD, xD - dD * FD, UD, xD)
    }

    function GD(DD) {
      this._context = DD
    }

    function BD(DD) {
      this._context = new LD(DD)
    }

    function LD(DD) {
      this._context = DD
    }

    function SD(DD) {
      this._context = DD
    }

    function fD(DD) {
      var JD, FD, kD = DD.length - 1,
        sD = new Array(kD),
        UD = new Array(kD),
        xD = new Array(kD);
      for (sD[0] = 0, UD[0] = 2, xD[0] = DD[0] + 2 * DD[1], JD = 1; JD < kD - 1; ++JD) sD[JD] = 1, UD[JD] = 4, xD[JD] = 4 * DD[JD] + 2 * DD[JD + 1];
      for (sD[kD - 1] = 2, UD[kD - 1] = 7, xD[kD - 1] = 8 * DD[kD - 1] + DD[kD], JD = 1; JD < kD; ++JD) FD = sD[JD] / UD[JD - 1], UD[JD] -= FD, xD[JD] -= FD * xD[JD - 1];
      for (sD[kD - 1] = xD[kD - 1] / UD[kD - 1], JD = kD - 2; JD >= 0; --JD) sD[JD] = (xD[JD] - sD[JD + 1]) / UD[JD];
      for (UD[kD - 1] = (DD[kD] + sD[kD - 1]) / 2, JD = 0; JD < kD - 1; ++JD) UD[JD] = 2 * DD[JD + 1] - sD[JD + 1];
      return [sD, UD]
    }

    function nD(DD, JD) {
      this._context = DD, this._t = JD
    }
    zD.prototype = {
      areaStart: sD,
      areaEnd: sD,
      lineStart: function() {
        this._point = 0
      },
      lineEnd: function() {
        this._point && this._context.closePath()
      },
      point: function(DD, JD) {
        DD = +DD, JD = +JD, this._point ? this._context.lineTo(DD, JD) : (this._point = 1, this._context.moveTo(DD, JD))
      }
    }, jD.prototype = {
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
      point: function(DD, JD) {
        switch (DD = +DD, JD = +JD, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(DD, JD) : this._context.moveTo(DD, JD);
            break;
          case 1:
            this._point = 2;
          default:
            this._context.lineTo(DD, JD)
        }
      }
    }, GD.prototype = {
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
            rD(this, this._t0, hD(this, this._t0))
        }(this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line
      },
      point: function(DD, JD) {
        var FD = NaN;
        if (JD = +JD, (DD = +DD) !== this._x1 || JD !== this._y1) {
          switch (this._point) {
            case 0:
              this._point = 1, this._line ? this._context.lineTo(DD, JD) : this._context.moveTo(DD, JD);
              break;
            case 1:
              this._point = 2;
              break;
            case 2:
              this._point = 3, rD(this, hD(this, FD = yD(this, DD, JD)), FD);
              break;
            default:
              rD(this, this._t0, FD = yD(this, DD, JD))
          }
          this._x0 = this._x1, this._x1 = DD, this._y0 = this._y1, this._y1 = JD, this._t0 = FD
        }
      }
    }, (BD.prototype = Object.create(GD.prototype)).point = function(DD, JD) {
      GD.prototype.point.call(this, JD, DD)
    }, LD.prototype = {
      moveTo: function(DD, JD) {
        this._context.moveTo(JD, DD)
      },
      closePath: function() {
        this._context.closePath()
      },
      lineTo: function(DD, JD) {
        this._context.lineTo(JD, DD)
      },
      bezierCurveTo: function(DD, JD, FD, kD, sD, UD) {
        this._context.bezierCurveTo(JD, DD, kD, FD, UD, sD)
      }
    }, SD.prototype = {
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
        var DD = this._x,
          JD = this._y,
          FD = DD.length;
        if (FD)
          if (this._line ? this._context.lineTo(DD[0], JD[0]) : this._context.moveTo(DD[0], JD[0]), 2 === FD) this._context.lineTo(DD[1], JD[1]);
          else
            for (var kD = fD(DD), sD = fD(JD), UD = 0, xD = 1; xD < FD; ++UD, ++xD) this._context.bezierCurveTo(kD[0][UD], sD[0][UD], kD[1][UD], sD[1][UD], DD[xD], JD[xD]);
        (this._line || 0 !== this._line && 1 === FD) && this._context.closePath(), this._line = 1 - this._line, this._x = this._y = null
      },
      point: function(DD, JD) {
        this._x.push(+DD), this._y.push(+JD)
      }
    }, nD.prototype = {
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
      point: function(DD, JD) {
        switch (DD = +DD, JD = +JD, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(DD, JD) : this._context.moveTo(DD, JD);
            break;
          case 1:
            this._point = 2;
          default:
            if (this._t <= 0) this._context.lineTo(this._x, JD), this._context.lineTo(DD, JD);
            else {
              var FD = this._x * (1 - this._t) + DD * this._t;
              this._context.lineTo(FD, this._y), this._context.lineTo(FD, JD)
            }
        }
        this._x = DD, this._y = JD
      }
    };
    var qD = FD(8957),
      ID = FD(8822),
      cD = FD(8831);

    function CD(DD) {
      return DD[0]
    }

    function ZD(DD) {
      return DD[1]
    }

    function VD(DD, JD) {
      var FD = (0, ID.b)(!0),
        kD = null,
        sD = tD,
        UD = null,
        xD = (0, cD.c)(dD);

      function dD(dD) {
        var uD, pD, zD, jD = (dD = (0, qD.b)(dD)).length,
          tD = !1;
        for (null == kD && (UD = sD(zD = xD())), uD = 0; uD <= jD; ++uD) !(uD < jD && FD(pD = dD[uD], uD, dD)) === tD && ((tD = !tD) ? UD.lineStart() : UD.lineEnd()), tD && UD.point(+DD(pD, uD, dD), +JD(pD, uD, dD));
        if (zD) return UD = null, zD + "" || null
      }
      return DD = "function" === typeof DD ? DD : void 0 === DD ? CD : (0, ID.b)(DD), JD = "function" === typeof JD ? JD : void 0 === JD ? ZD : (0, ID.b)(JD), dD.x = function(JD) {
        return arguments.length ? (DD = "function" === typeof JD ? JD : (0, ID.b)(+JD), dD) : DD
      }, dD.y = function(DD) {
        return arguments.length ? (JD = "function" === typeof DD ? DD : (0, ID.b)(+DD), dD) : JD
      }, dD.defined = function(DD) {
        return arguments.length ? (FD = "function" === typeof DD ? DD : (0, ID.b)(!!DD), dD) : FD
      }, dD.curve = function(DD) {
        return arguments.length ? (sD = DD, null != kD && (UD = sD(kD)), dD) : sD
      }, dD.context = function(DD) {
        return arguments.length ? (null == DD ? kD = UD = null : UD = sD(kD = DD), dD) : kD
      }, dD
    }

    function bD(DD, JD, FD) {
      var kD = null,
        sD = (0, ID.b)(!0),
        UD = null,
        xD = tD,
        dD = null,
        uD = (0, cD.c)(pD);

      function pD(pD) {
        var zD, jD, tD, eD, yD, hD = (pD = (0, qD.b)(pD)).length,
          rD = !1,
          GD = new Array(hD),
          BD = new Array(hD);
        for (null == UD && (dD = xD(yD = uD())), zD = 0; zD <= hD; ++zD) {
          if (!(zD < hD && sD(eD = pD[zD], zD, pD)) === rD)
            if (rD = !rD) jD = zD, dD.areaStart(), dD.lineStart();
            else {
              for (dD.lineEnd(), dD.lineStart(), tD = zD - 1; tD >= jD; --tD) dD.point(GD[tD], BD[tD]);
              dD.lineEnd(), dD.areaEnd()
            } rD && (GD[zD] = +DD(eD, zD, pD), BD[zD] = +JD(eD, zD, pD), dD.point(kD ? +kD(eD, zD, pD) : GD[zD], FD ? +FD(eD, zD, pD) : BD[zD]))
        }
        if (yD) return dD = null, yD + "" || null
      }

      function zD() {
        return VD().defined(sD).curve(xD).context(UD)
      }
      return DD = "function" === typeof DD ? DD : void 0 === DD ? CD : (0, ID.b)(+DD), JD = "function" === typeof JD ? JD : void 0 === JD ? (0, ID.b)(0) : (0, ID.b)(+JD), FD = "function" === typeof FD ? FD : void 0 === FD ? ZD : (0, ID.b)(+FD), pD.x = function(JD) {
        return arguments.length ? (DD = "function" === typeof JD ? JD : (0, ID.b)(+JD), kD = null, pD) : DD
      }, pD.x0 = function(JD) {
        return arguments.length ? (DD = "function" === typeof JD ? JD : (0, ID.b)(+JD), pD) : DD
      }, pD.x1 = function(DD) {
        return arguments.length ? (kD = null == DD ? null : "function" === typeof DD ? DD : (0, ID.b)(+DD), pD) : kD
      }, pD.y = function(DD) {
        return arguments.length ? (JD = "function" === typeof DD ? DD : (0, ID.b)(+DD), FD = null, pD) : JD
      }, pD.y0 = function(DD) {
        return arguments.length ? (JD = "function" === typeof DD ? DD : (0, ID.b)(+DD), pD) : JD
      }, pD.y1 = function(DD) {
        return arguments.length ? (FD = null == DD ? null : "function" === typeof DD ? DD : (0, ID.b)(+DD), pD) : FD
      }, pD.lineX0 = pD.lineY0 = function() {
        return zD().x(DD).y(JD)
      }, pD.lineY1 = function() {
        return zD().x(DD).y(FD)
      }, pD.lineX1 = function() {
        return zD().x(kD).y(JD)
      }, pD.defined = function(DD) {
        return arguments.length ? (sD = "function" === typeof DD ? DD : (0, ID.b)(!!DD), pD) : sD
      }, pD.curve = function(DD) {
        return arguments.length ? (xD = DD, null != UD && (dD = xD(UD)), pD) : xD
      }, pD.context = function(DD) {
        return arguments.length ? (null == DD ? UD = dD = null : dD = xD(UD = DD), pD) : UD
      }, pD
    }
    var TD = FD(8786),
      iD = FD.n(TD),
      mD = FD(8038),
      KD = FD.n(mD),
      ED = FD(7824),
      YD = FD(8214),
      MD = FD(8195),
      ND = FD(7928);

    function aD(DD) {
      return aD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, aD(DD)
    }

    function RD() {
      return RD = Object.assign ? Object.assign.bind() : function(DD) {
        for (var JD = 1; JD < arguments.length; JD++) {
          var FD = arguments[JD];
          for (var kD in FD) Object.prototype.hasOwnProperty.call(FD, kD) && (DD[kD] = FD[kD])
        }
        return DD
      }, RD.apply(this, arguments)
    }

    function HD(DD, JD) {
      var FD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var kD = Object.getOwnPropertySymbols(DD);
        JD && (kD = kD.filter((function(JD) {
          return Object.getOwnPropertyDescriptor(DD, JD).enumerable
        }))), FD.push.apply(FD, kD)
      }
      return FD
    }

    function oD(DD) {
      for (var JD = 1; JD < arguments.length; JD++) {
        var FD = null != arguments[JD] ? arguments[JD] : {};
        JD % 2 ? HD(Object(FD), !0).forEach((function(JD) {
          gD(DD, JD, FD[JD])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(FD)) : HD(Object(FD)).forEach((function(JD) {
          Object.defineProperty(DD, JD, Object.getOwnPropertyDescriptor(FD, JD))
        }))
      }
      return DD
    }

    function gD(DD, JD, FD) {
      return (JD = function(DD) {
        var JD = function(DD, JD) {
          if ("object" != aD(DD) || !DD) return DD;
          var FD = DD[Symbol.toPrimitive];
          if (void 0 !== FD) {
            var kD = FD.call(DD, JD || "default");
            if ("object" != aD(kD)) return kD;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === JD ? String : Number)(DD)
        }(DD, "string");
        return "symbol" == aD(JD) ? JD : JD + ""
      }(JD)) in DD ? Object.defineProperty(DD, JD, {
        value: FD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[JD] = FD, DD
    }
    var vD = {
        curveBasisClosed: function(DD) {
          return new dD(DD)
        },
        curveBasisOpen: function(DD) {
          return new uD(DD)
        },
        curveBasis: function(DD) {
          return new xD(DD)
        },
        curveBumpX: function(DD) {
          return new pD(DD, !0)
        },
        curveBumpY: function(DD) {
          return new pD(DD, !1)
        },
        curveLinearClosed: function(DD) {
          return new zD(DD)
        },
        curveLinear: tD,
        curveMonotoneX: function(DD) {
          return new GD(DD)
        },
        curveMonotoneY: function(DD) {
          return new BD(DD)
        },
        curveNatural: function(DD) {
          return new SD(DD)
        },
        curveStep: function(DD) {
          return new nD(DD, .5)
        },
        curveStepAfter: function(DD) {
          return new nD(DD, 1)
        },
        curveStepBefore: function(DD) {
          return new nD(DD, 0)
        }
      },
      PD = function(DD) {
        return DD.x === +DD.x && DD.y === +DD.y
      },
      lD = function(DD) {
        return DD.x
      },
      OD = function(DD) {
        return DD.y
      },
      QD = function(DD) {
        var JD, FD = DD.type,
          kD = void 0 === FD ? "linear" : FD,
          sD = DD.points,
          UD = void 0 === sD ? [] : sD,
          xD = DD.baseLine,
          dD = DD.layout,
          uD = DD.connectNulls,
          pD = void 0 !== uD && uD,
          zD = function(DD, JD) {
            if (KD()(DD)) return DD;
            var FD = "curve".concat(iD()(DD));
            return "curveMonotone" !== FD && "curveBump" !== FD || !JD ? vD[FD] || tD : vD["".concat(FD).concat("vertical" === JD ? "Y" : "X")]
          }(kD, dD),
          jD = pD ? UD.filter((function(DD) {
            return PD(DD)
          })) : UD;
        if (Array.isArray(xD)) {
          var eD = pD ? xD.filter((function(DD) {
              return PD(DD)
            })) : xD,
            yD = jD.map((function(DD, JD) {
              return oD(oD({}, DD), {}, {
                base: eD[JD]
              })
            }));
          return (JD = "vertical" === dD ? bD().y(OD).x1(lD).x0((function(DD) {
            return DD.base.x
          })) : bD().x(lD).y1(OD).y0((function(DD) {
            return DD.base.y
          }))).defined(PD).curve(zD), JD(yD)
        }
        return (JD = "vertical" === dD && (0, ND.A)(xD) ? bD().y(OD).x1(lD).x0(xD) : (0, ND.A)(xD) ? bD().x(lD).y1(OD).y0(xD) : VD().x(lD).y(OD)).defined(PD).curve(zD), JD(jD)
      },
      XD = function(DD) {
        var JD = DD.className,
          FD = DD.points,
          sD = DD.path,
          UD = DD.pathRef;
        if ((!FD || !FD.length) && !sD) return null;
        var xD = FD && FD.length ? QD(DD) : sD;
        return kD.createElement("path", RD({}, (0, MD.e)(DD, !1), (0, YD.l)(DD), {
          className: (0, ED.b)("recharts-curve", JD),
          d: xD,
          ref: UD
        }))
      }
  },
  8833: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => uD
    });
    var kD = FD(66),
      sD = FD(7824),
      UD = FD(8214),
      xD = FD(8195);

    function dD() {
      return dD = Object.assign ? Object.assign.bind() : function(DD) {
        for (var JD = 1; JD < arguments.length; JD++) {
          var FD = arguments[JD];
          for (var kD in FD) Object.prototype.hasOwnProperty.call(FD, kD) && (DD[kD] = FD[kD])
        }
        return DD
      }, dD.apply(this, arguments)
    }
    var uD = function(DD) {
      var JD = DD.cx,
        FD = DD.cy,
        uD = DD.r,
        pD = DD.className,
        zD = (0, sD.b)("recharts-dot", pD);
      return JD === +JD && FD === +FD && uD === +uD ? kD.createElement("circle", dD({}, (0, xD.e)(DD, !1), (0, UD.l)(DD), {
        className: zD,
        cx: JD,
        cy: FD,
        r: uD
      })) : null
    }
  },
  8838: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => GD,
      f: () => hD
    });
    var kD = FD(66),
      sD = FD(7824),
      UD = FD(8840),
      xD = FD(8195);

    function dD(DD) {
      return dD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, dD(DD)
    }

    function uD() {
      return uD = Object.assign ? Object.assign.bind() : function(DD) {
        for (var JD = 1; JD < arguments.length; JD++) {
          var FD = arguments[JD];
          for (var kD in FD) Object.prototype.hasOwnProperty.call(FD, kD) && (DD[kD] = FD[kD])
        }
        return DD
      }, uD.apply(this, arguments)
    }

    function pD(DD, JD) {
      return function(DD) {
        if (Array.isArray(DD)) return DD
      }(DD) || function(DD, JD) {
        var FD = null == DD ? null : "undefined" != typeof Symbol && DD[Symbol.iterator] || DD["@@iterator"];
        if (null != FD) {
          var kD, sD, UD, xD, dD = [],
            uD = !0,
            pD = !1;
          try {
            if (UD = (FD = FD.call(DD)).next, 0 === JD) {
              if (Object(FD) !== FD) return;
              uD = !1
            } else
              for (; !(uD = (kD = UD.call(FD)).done) && (dD.push(kD.value), dD.length !== JD); uD = !0);
          } catch (DD) {
            pD = !0, sD = DD
          } finally {
            try {
              if (!uD && null != FD.return && (xD = FD.return(), Object(xD) !== xD)) return
            } finally {
              if (pD) throw sD
            }
          }
          return dD
        }
      }(DD, JD) || function(DD, JD) {
        if (!DD) return;
        if ("string" === typeof DD) return zD(DD, JD);
        var FD = Object.prototype.toString.call(DD).slice(8, -1);
        "Object" === FD && DD.constructor && (FD = DD.constructor.name);
        if ("Map" === FD || "Set" === FD) return Array.from(DD);
        if ("Arguments" === FD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FD)) return zD(DD, JD)
      }(DD, JD) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function zD(DD, JD) {
      (null == JD || JD > DD.length) && (JD = DD.length);
      for (var FD = 0, kD = new Array(JD); FD < JD; FD++) kD[FD] = DD[FD];
      return kD
    }

    function jD(DD, JD) {
      var FD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var kD = Object.getOwnPropertySymbols(DD);
        JD && (kD = kD.filter((function(JD) {
          return Object.getOwnPropertyDescriptor(DD, JD).enumerable
        }))), FD.push.apply(FD, kD)
      }
      return FD
    }

    function tD(DD) {
      for (var JD = 1; JD < arguments.length; JD++) {
        var FD = null != arguments[JD] ? arguments[JD] : {};
        JD % 2 ? jD(Object(FD), !0).forEach((function(JD) {
          eD(DD, JD, FD[JD])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(FD)) : jD(Object(FD)).forEach((function(JD) {
          Object.defineProperty(DD, JD, Object.getOwnPropertyDescriptor(FD, JD))
        }))
      }
      return DD
    }

    function eD(DD, JD, FD) {
      return (JD = function(DD) {
        var JD = function(DD, JD) {
          if ("object" != dD(DD) || !DD) return DD;
          var FD = DD[Symbol.toPrimitive];
          if (void 0 !== FD) {
            var kD = FD.call(DD, JD || "default");
            if ("object" != dD(kD)) return kD;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === JD ? String : Number)(DD)
        }(DD, "string");
        return "symbol" == dD(JD) ? JD : JD + ""
      }(JD)) in DD ? Object.defineProperty(DD, JD, {
        value: FD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[JD] = FD, DD
    }
    var yD = function(DD, JD, FD, kD, sD) {
        var UD, xD = Math.min(Math.abs(FD) / 2, Math.abs(kD) / 2),
          dD = kD >= 0 ? 1 : -1,
          uD = FD >= 0 ? 1 : -1,
          pD = kD >= 0 && FD >= 0 || kD < 0 && FD < 0 ? 1 : 0;
        if (xD > 0 && sD instanceof Array) {
          for (var zD = [0, 0, 0, 0], jD = 0; jD < 4; jD++) zD[jD] = sD[jD] > xD ? xD : sD[jD];
          UD = "M".concat(DD, ",").concat(JD + dD * zD[0]), zD[0] > 0 && (UD += "A ".concat(zD[0], ",").concat(zD[0], ",0,0,").concat(pD, ",").concat(DD + uD * zD[0], ",").concat(JD)), UD += "L ".concat(DD + FD - uD * zD[1], ",").concat(JD), zD[1] > 0 && (UD += "A ".concat(zD[1], ",").concat(zD[1], ",0,0,").concat(pD, ",\n        ").concat(DD + FD, ",").concat(JD + dD * zD[1])), UD += "L ".concat(DD + FD, ",").concat(JD + kD - dD * zD[2]), zD[2] > 0 && (UD += "A ".concat(zD[2], ",").concat(zD[2], ",0,0,").concat(pD, ",\n        ").concat(DD + FD - uD * zD[2], ",").concat(JD + kD)), UD += "L ".concat(DD + uD * zD[3], ",").concat(JD + kD), zD[3] > 0 && (UD += "A ".concat(zD[3], ",").concat(zD[3], ",0,0,").concat(pD, ",\n        ").concat(DD, ",").concat(JD + kD - dD * zD[3])), UD += "Z"
        } else if (xD > 0 && sD === +sD && sD > 0) {
          var tD = Math.min(xD, sD);
          UD = "M ".concat(DD, ",").concat(JD + dD * tD, "\n            A ").concat(tD, ",").concat(tD, ",0,0,").concat(pD, ",").concat(DD + uD * tD, ",").concat(JD, "\n            L ").concat(DD + FD - uD * tD, ",").concat(JD, "\n            A ").concat(tD, ",").concat(tD, ",0,0,").concat(pD, ",").concat(DD + FD, ",").concat(JD + dD * tD, "\n            L ").concat(DD + FD, ",").concat(JD + kD - dD * tD, "\n            A ").concat(tD, ",").concat(tD, ",0,0,").concat(pD, ",").concat(DD + FD - uD * tD, ",").concat(JD + kD, "\n            L ").concat(DD + uD * tD, ",").concat(JD + kD, "\n            A ").concat(tD, ",").concat(tD, ",0,0,").concat(pD, ",").concat(DD, ",").concat(JD + kD - dD * tD, " Z")
        } else UD = "M ".concat(DD, ",").concat(JD, " h ").concat(FD, " v ").concat(kD, " h ").concat(-FD, " Z");
        return UD
      },
      hD = function(DD, JD) {
        if (!DD || !JD) return !1;
        var FD = DD.x,
          kD = DD.y,
          sD = JD.x,
          UD = JD.y,
          xD = JD.width,
          dD = JD.height;
        if (Math.abs(xD) > 0 && Math.abs(dD) > 0) {
          var uD = Math.min(sD, sD + xD),
            pD = Math.max(sD, sD + xD),
            zD = Math.min(UD, UD + dD),
            jD = Math.max(UD, UD + dD);
          return FD >= uD && FD <= pD && kD >= zD && kD <= jD
        }
        return !1
      },
      rD = {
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
      GD = function(DD) {
        var JD = tD(tD({}, rD), DD),
          FD = (0, kD.useRef)(),
          dD = pD((0, kD.useState)(-1), 2),
          zD = dD[0],
          jD = dD[1];
        (0, kD.useEffect)((function() {
          if (FD.current && FD.current.getTotalLength) try {
            var DD = FD.current.getTotalLength();
            DD && jD(DD)
          } catch (JD) {}
        }), []);
        var eD = JD.x,
          hD = JD.y,
          GD = JD.width,
          BD = JD.height,
          LD = JD.radius,
          SD = JD.className,
          fD = JD.animationEasing,
          nD = JD.animationDuration,
          qD = JD.animationBegin,
          ID = JD.isAnimationActive,
          cD = JD.isUpdateAnimationActive;
        if (eD !== +eD || hD !== +hD || GD !== +GD || BD !== +BD || 0 === GD || 0 === BD) return null;
        var CD = (0, sD.b)("recharts-rectangle", SD);
        return cD ? kD.createElement(UD.d, {
          canBegin: zD > 0,
          from: {
            width: GD,
            height: BD,
            x: eD,
            y: hD
          },
          to: {
            width: GD,
            height: BD,
            x: eD,
            y: hD
          },
          duration: nD,
          animationEasing: fD,
          isActive: cD
        }, (function(DD) {
          var sD = DD.width,
            dD = DD.height,
            pD = DD.x,
            jD = DD.y;
          return kD.createElement(UD.d, {
            canBegin: zD > 0,
            from: "0px ".concat(-1 === zD ? 1 : zD, "px"),
            to: "".concat(zD, "px 0px"),
            attributeName: "strokeDasharray",
            Zj: qD,
            duration: nD,
            isActive: ID,
            easing: fD
          }, kD.createElement("path", uD({}, (0, xD.e)(JD, !0), {
            className: CD,
            d: yD(pD, jD, sD, dD, LD),
            ref: FD
          })))
        })) : kD.createElement("path", uD({}, (0, xD.e)(JD, !0), {
          className: CD,
          d: yD(eD, hD, GD, BD, LD)
        }))
      }
  },
  9071: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => rD
    });
    var kD = FD(66),
      sD = FD(7824),
      UD = FD(8195),
      xD = FD(8964),
      dD = FD(7928);

    function uD(DD) {
      return uD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, uD(DD)
    }

    function pD() {
      return pD = Object.assign ? Object.assign.bind() : function(DD) {
        for (var JD = 1; JD < arguments.length; JD++) {
          var FD = arguments[JD];
          for (var kD in FD) Object.prototype.hasOwnProperty.call(FD, kD) && (DD[kD] = FD[kD])
        }
        return DD
      }, pD.apply(this, arguments)
    }

    function zD(DD, JD) {
      var FD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var kD = Object.getOwnPropertySymbols(DD);
        JD && (kD = kD.filter((function(JD) {
          return Object.getOwnPropertyDescriptor(DD, JD).enumerable
        }))), FD.push.apply(FD, kD)
      }
      return FD
    }

    function jD(DD) {
      for (var JD = 1; JD < arguments.length; JD++) {
        var FD = null != arguments[JD] ? arguments[JD] : {};
        JD % 2 ? zD(Object(FD), !0).forEach((function(JD) {
          tD(DD, JD, FD[JD])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(FD)) : zD(Object(FD)).forEach((function(JD) {
          Object.defineProperty(DD, JD, Object.getOwnPropertyDescriptor(FD, JD))
        }))
      }
      return DD
    }

    function tD(DD, JD, FD) {
      return (JD = function(DD) {
        var JD = function(DD, JD) {
          if ("object" != uD(DD) || !DD) return DD;
          var FD = DD[Symbol.toPrimitive];
          if (void 0 !== FD) {
            var kD = FD.call(DD, JD || "default");
            if ("object" != uD(kD)) return kD;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === JD ? String : Number)(DD)
        }(DD, "string");
        return "symbol" == uD(JD) ? JD : JD + ""
      }(JD)) in DD ? Object.defineProperty(DD, JD, {
        value: FD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[JD] = FD, DD
    }
    var eD = function(DD) {
        var JD = DD.cx,
          FD = DD.cy,
          kD = DD.radius,
          sD = DD.angle,
          UD = DD.sign,
          dD = DD.isExternal,
          uD = DD.cornerRadius,
          pD = DD.cornerIsExternal,
          zD = uD * (dD ? 1 : -1) + kD,
          jD = Math.asin(uD / zD) / xD.b,
          tD = pD ? sD : sD + UD * jD,
          eD = pD ? sD - UD * jD : sD;
        return {
          center: (0, xD.d)(JD, FD, zD, tD),
          circleTangency: (0, xD.d)(JD, FD, kD, tD),
          lineTangency: (0, xD.d)(JD, FD, zD * Math.cos(jD * xD.b), eD),
          hj: jD
        }
      },
      yD = function(DD) {
        var JD = DD.cx,
          FD = DD.cy,
          kD = DD.innerRadius,
          sD = DD.outerRadius,
          UD = DD.startAngle,
          uD = function(DD, JD) {
            return (0, dD.F)(JD - DD) * Math.min(Math.abs(JD - DD), 359.999)
          }(UD, DD.endAngle),
          pD = UD + uD,
          zD = (0, xD.d)(JD, FD, sD, UD),
          jD = (0, xD.d)(JD, FD, sD, pD),
          tD = "M ".concat(zD.x, ",").concat(zD.y, "\n    A ").concat(sD, ",").concat(sD, ",0,\n    ").concat(+(Math.abs(uD) > 180), ",").concat(+(UD > pD), ",\n    ").concat(jD.x, ",").concat(jD.y, "\n  ");
        if (kD > 0) {
          var eD = (0, xD.d)(JD, FD, kD, UD),
            yD = (0, xD.d)(JD, FD, kD, pD);
          tD += "L ".concat(yD.x, ",").concat(yD.y, "\n            A ").concat(kD, ",").concat(kD, ",0,\n            ").concat(+(Math.abs(uD) > 180), ",").concat(+(UD <= pD), ",\n            ").concat(eD.x, ",").concat(eD.y, " Z")
        } else tD += "L ".concat(JD, ",").concat(FD, " Z");
        return tD
      },
      hD = {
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
      rD = function(DD) {
        var JD = jD(jD({}, hD), DD),
          FD = JD.cx,
          xD = JD.cy,
          uD = JD.innerRadius,
          zD = JD.outerRadius,
          tD = JD.cornerRadius,
          rD = JD.forceCornerRadius,
          GD = JD.cornerIsExternal,
          BD = JD.startAngle,
          LD = JD.endAngle,
          SD = JD.className;
        if (zD < uD || BD === LD) return null;
        var fD, nD = (0, sD.b)("recharts-sector", SD),
          qD = zD - uD,
          ID = (0, dD.o)(tD, qD, 0, !0);
        return fD = ID > 0 && Math.abs(BD - LD) < 360 ? function(DD) {
          var JD = DD.cx,
            FD = DD.cy,
            kD = DD.innerRadius,
            sD = DD.outerRadius,
            UD = DD.cornerRadius,
            xD = DD.forceCornerRadius,
            uD = DD.cornerIsExternal,
            pD = DD.startAngle,
            zD = DD.endAngle,
            jD = (0, dD.F)(zD - pD),
            tD = eD({
              cx: JD,
              cy: FD,
              radius: sD,
              angle: pD,
              sign: jD,
              cornerRadius: UD,
              cornerIsExternal: uD
            }),
            hD = tD.circleTangency,
            rD = tD.lineTangency,
            GD = tD.hj,
            BD = eD({
              cx: JD,
              cy: FD,
              radius: sD,
              angle: zD,
              sign: -jD,
              cornerRadius: UD,
              cornerIsExternal: uD
            }),
            LD = BD.circleTangency,
            SD = BD.lineTangency,
            fD = BD.hj,
            nD = uD ? Math.abs(pD - zD) : Math.abs(pD - zD) - GD - fD;
          if (nD < 0) return xD ? "M ".concat(rD.x, ",").concat(rD.y, "\n        a").concat(UD, ",").concat(UD, ",0,0,1,").concat(2 * UD, ",0\n        a").concat(UD, ",").concat(UD, ",0,0,1,").concat(2 * -UD, ",0\n      ") : yD({
            cx: JD,
            cy: FD,
            innerRadius: kD,
            outerRadius: sD,
            startAngle: pD,
            endAngle: zD
          });
          var qD = "M ".concat(rD.x, ",").concat(rD.y, "\n    A").concat(UD, ",").concat(UD, ",0,0,").concat(+(jD < 0), ",").concat(hD.x, ",").concat(hD.y, "\n    A").concat(sD, ",").concat(sD, ",0,").concat(+(nD > 180), ",").concat(+(jD < 0), ",").concat(LD.x, ",").concat(LD.y, "\n    A").concat(UD, ",").concat(UD, ",0,0,").concat(+(jD < 0), ",").concat(SD.x, ",").concat(SD.y, "\n  ");
          if (kD > 0) {
            var ID = eD({
                cx: JD,
                cy: FD,
                radius: kD,
                angle: pD,
                sign: jD,
                isExternal: !0,
                cornerRadius: UD,
                cornerIsExternal: uD
              }),
              cD = ID.circleTangency,
              CD = ID.lineTangency,
              ZD = ID.hj,
              VD = eD({
                cx: JD,
                cy: FD,
                radius: kD,
                angle: zD,
                sign: -jD,
                isExternal: !0,
                cornerRadius: UD,
                cornerIsExternal: uD
              }),
              bD = VD.circleTangency,
              TD = VD.lineTangency,
              iD = VD.hj,
              mD = uD ? Math.abs(pD - zD) : Math.abs(pD - zD) - ZD - iD;
            if (mD < 0 && 0 === UD) return "".concat(qD, "L").concat(JD, ",").concat(FD, "Z");
            qD += "L".concat(TD.x, ",").concat(TD.y, "\n      A").concat(UD, ",").concat(UD, ",0,0,").concat(+(jD < 0), ",").concat(bD.x, ",").concat(bD.y, "\n      A").concat(kD, ",").concat(kD, ",0,").concat(+(mD > 180), ",").concat(+(jD > 0), ",").concat(cD.x, ",").concat(cD.y, "\n      A").concat(UD, ",").concat(UD, ",0,0,").concat(+(jD < 0), ",").concat(CD.x, ",").concat(CD.y, "Z")
          } else qD += "L".concat(JD, ",").concat(FD, "Z");
          return qD
        }({
          cx: FD,
          cy: xD,
          innerRadius: uD,
          outerRadius: zD,
          cornerRadius: Math.min(ID, qD / 2),
          forceCornerRadius: rD,
          cornerIsExternal: GD,
          startAngle: BD,
          endAngle: LD
        }) : yD({
          cx: FD,
          cy: xD,
          innerRadius: uD,
          outerRadius: zD,
          startAngle: BD,
          endAngle: LD
        }), kD.createElement("path", pD({}, (0, UD.e)(JD, !0), {
          className: nD,
          d: fD,
          role: "img"
        }))
      }
  },
  8777: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => oD
    });
    var kD = FD(66),
      sD = FD(8786),
      UD = FD.n(sD);
    Math.abs, Math.atan2;
    const xD = Math.cos,
      dD = (Math.max, Math.min, Math.sin),
      uD = Math.sqrt,
      pD = Math.PI,
      zD = 2 * pD;
    const jD = {
        draw(DD, JD) {
          const FD = uD(JD / pD);
          DD.moveTo(FD, 0), DD.arc(0, 0, FD, 0, zD)
        }
      },
      tD = {
        draw(DD, JD) {
          const FD = uD(JD / 5) / 2;
          DD.moveTo(-3 * FD, -FD), DD.lineTo(-FD, -FD), DD.lineTo(-FD, -3 * FD), DD.lineTo(FD, -3 * FD), DD.lineTo(FD, -FD), DD.lineTo(3 * FD, -FD), DD.lineTo(3 * FD, FD), DD.lineTo(FD, FD), DD.lineTo(FD, 3 * FD), DD.lineTo(-FD, 3 * FD), DD.lineTo(-FD, FD), DD.lineTo(-3 * FD, FD), DD.closePath()
        }
      },
      eD = uD(1 / 3),
      yD = 2 * eD,
      hD = {
        draw(DD, JD) {
          const FD = uD(JD / yD),
            kD = FD * eD;
          DD.moveTo(0, -FD), DD.lineTo(kD, 0), DD.lineTo(0, FD), DD.lineTo(-kD, 0), DD.closePath()
        }
      },
      rD = {
        draw(DD, JD) {
          const FD = uD(JD),
            kD = -FD / 2;
          DD.rect(kD, kD, FD, FD)
        }
      },
      GD = dD(pD / 10) / dD(7 * pD / 10),
      BD = dD(zD / 10) * GD,
      LD = -xD(zD / 10) * GD,
      SD = {
        draw(DD, JD) {
          const FD = uD(.8908130915292852 * JD),
            kD = BD * FD,
            sD = LD * FD;
          DD.moveTo(0, -FD), DD.lineTo(kD, sD);
          for (let UD = 1; UD < 5; ++UD) {
            const JD = zD * UD / 5,
              uD = xD(JD),
              pD = dD(JD);
            DD.lineTo(pD * FD, -uD * FD), DD.lineTo(uD * kD - pD * sD, pD * kD + uD * sD)
          }
          DD.closePath()
        }
      },
      fD = uD(3),
      nD = {
        draw(DD, JD) {
          const FD = -uD(JD / (3 * fD));
          DD.moveTo(0, 2 * FD), DD.lineTo(-fD * FD, -FD), DD.lineTo(fD * FD, -FD), DD.closePath()
        }
      },
      qD = -.5,
      ID = uD(3) / 2,
      cD = 1 / uD(12),
      CD = 3 * (cD / 2 + 1),
      ZD = {
        draw(DD, JD) {
          const FD = uD(JD / CD),
            kD = FD / 2,
            sD = FD * cD,
            UD = kD,
            xD = FD * cD + FD,
            dD = -UD,
            pD = xD;
          DD.moveTo(kD, sD), DD.lineTo(UD, xD), DD.lineTo(dD, pD), DD.lineTo(qD * kD - ID * sD, ID * kD + qD * sD), DD.lineTo(qD * UD - ID * xD, ID * UD + qD * xD), DD.lineTo(qD * dD - ID * pD, ID * dD + qD * pD), DD.lineTo(qD * kD + ID * sD, qD * sD - ID * kD), DD.lineTo(qD * UD + ID * xD, qD * xD - ID * UD), DD.lineTo(qD * dD + ID * pD, qD * pD - ID * dD), DD.closePath()
        }
      };
    var VD = FD(8822),
      bD = FD(8831);
    uD(3), uD(3);
    var TD = FD(7824),
      iD = FD(8195);

    function mD(DD) {
      return mD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, mD(DD)
    }
    var KD = ["type", "size", "sizeType"];

    function ED() {
      return ED = Object.assign ? Object.assign.bind() : function(DD) {
        for (var JD = 1; JD < arguments.length; JD++) {
          var FD = arguments[JD];
          for (var kD in FD) Object.prototype.hasOwnProperty.call(FD, kD) && (DD[kD] = FD[kD])
        }
        return DD
      }, ED.apply(this, arguments)
    }

    function YD(DD, JD) {
      var FD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var kD = Object.getOwnPropertySymbols(DD);
        JD && (kD = kD.filter((function(JD) {
          return Object.getOwnPropertyDescriptor(DD, JD).enumerable
        }))), FD.push.apply(FD, kD)
      }
      return FD
    }

    function MD(DD) {
      for (var JD = 1; JD < arguments.length; JD++) {
        var FD = null != arguments[JD] ? arguments[JD] : {};
        JD % 2 ? YD(Object(FD), !0).forEach((function(JD) {
          ND(DD, JD, FD[JD])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(FD)) : YD(Object(FD)).forEach((function(JD) {
          Object.defineProperty(DD, JD, Object.getOwnPropertyDescriptor(FD, JD))
        }))
      }
      return DD
    }

    function ND(DD, JD, FD) {
      return (JD = function(DD) {
        var JD = function(DD, JD) {
          if ("object" != mD(DD) || !DD) return DD;
          var FD = DD[Symbol.toPrimitive];
          if (void 0 !== FD) {
            var kD = FD.call(DD, JD || "default");
            if ("object" != mD(kD)) return kD;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === JD ? String : Number)(DD)
        }(DD, "string");
        return "symbol" == mD(JD) ? JD : JD + ""
      }(JD)) in DD ? Object.defineProperty(DD, JD, {
        value: FD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[JD] = FD, DD
    }

    function aD(DD, JD) {
      if (null == DD) return {};
      var FD, kD, sD = function(DD, JD) {
        if (null == DD) return {};
        var FD = {};
        for (var kD in DD)
          if (Object.prototype.hasOwnProperty.call(DD, kD)) {
            if (JD.indexOf(kD) >= 0) continue;
            FD[kD] = DD[kD]
          } return FD
      }(DD, JD);
      if (Object.getOwnPropertySymbols) {
        var UD = Object.getOwnPropertySymbols(DD);
        for (kD = 0; kD < UD.length; kD++) FD = UD[kD], JD.indexOf(FD) >= 0 || Object.prototype.propertyIsEnumerable.call(DD, FD) && (sD[FD] = DD[FD])
      }
      return sD
    }
    var RD = {
        symbolCircle: jD,
        symbolCross: tD,
        symbolDiamond: hD,
        symbolSquare: rD,
        symbolStar: SD,
        symbolTriangle: nD,
        symbolWye: ZD
      },
      HD = Math.PI / 180,
      oD = function(DD) {
        var JD = DD.type,
          FD = void 0 === JD ? "circle" : JD,
          sD = DD.size,
          xD = void 0 === sD ? 64 : sD,
          dD = DD.sizeType,
          uD = void 0 === dD ? "area" : dD,
          pD = MD(MD({}, aD(DD, KD)), {}, {
            type: FD,
            size: xD,
            sizeType: uD
          }),
          zD = pD.className,
          tD = pD.cx,
          eD = pD.cy,
          yD = (0, iD.e)(pD, !0);
        return tD === +tD && eD === +eD && xD === +xD ? kD.createElement("path", ED({}, yD, {
          className: (0, TD.b)("recharts-symbols", zD),
          transform: "translate(".concat(tD, ", ").concat(eD, ")"),
          d: function() {
            var DD = function(DD) {
                var JD = "symbol".concat(UD()(DD));
                return RD[JD] || jD
              }(FD),
              JD = function(DD, JD) {
                let FD = null,
                  kD = (0, bD.c)(sD);

                function sD() {
                  let sD;
                  if (FD || (FD = sD = kD()), DD.apply(this, arguments).draw(FD, +JD.apply(this, arguments)), sD) return FD = null, sD + "" || null
                }
                return DD = "function" === typeof DD ? DD : (0, VD.b)(DD || jD), JD = "function" === typeof JD ? JD : (0, VD.b)(void 0 === JD ? 64 : +JD), sD.type = function(JD) {
                  return arguments.length ? (DD = "function" === typeof JD ? JD : (0, VD.b)(JD), sD) : DD
                }, sD.size = function(DD) {
                  return arguments.length ? (JD = "function" === typeof DD ? DD : (0, VD.b)(+DD), sD) : JD
                }, sD.context = function(DD) {
                  return arguments.length ? (FD = null == DD ? null : DD, sD) : FD
                }, sD
              }().type(DD).size(function(DD, JD, FD) {
                if ("area" === JD) return DD;
                switch (FD) {
                  case "cross":
                    return 5 * DD * DD / 9;
                  case "diamond":
                    return .5 * DD * DD / Math.sqrt(3);
                  case "square":
                    return DD * DD;
                  case "star":
                    var kD = 18 * HD;
                    return 1.25 * DD * DD * (Math.tan(kD) - Math.tan(2 * kD) * Math.pow(Math.tan(kD), 2));
                  case "triangle":
                    return Math.sqrt(3) * DD * DD / 4;
                  case "wye":
                    return (21 - 10 * Math.sqrt(3)) * DD * DD / 8;
                  default:
                    return Math.PI * DD * DD / 4
                }
              }(xD, uD, FD));
            return JD()
          }()
        })) : null
      };
    oD.registerSymbol = function(DD, JD) {
      RD["symbol".concat(UD()(DD))] = JD
    }
  },
  9048: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => ND,
      e: () => PD,
      i: () => aD,
      j: () => RD,
      n: () => HD
    });
    var kD = FD(66),
      sD = FD(8038),
      UD = FD.n(sD),
      xD = FD(9052),
      dD = FD.n(xD),
      uD = FD(9062),
      pD = FD.n(uD),
      zD = FD(8937),
      jD = FD.n(zD),
      tD = FD(8838),
      eD = FD(7824),
      yD = FD(8840),
      hD = FD(8195);

    function rD(DD) {
      return rD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, rD(DD)
    }

    function GD() {
      return GD = Object.assign ? Object.assign.bind() : function(DD) {
        for (var JD = 1; JD < arguments.length; JD++) {
          var FD = arguments[JD];
          for (var kD in FD) Object.prototype.hasOwnProperty.call(FD, kD) && (DD[kD] = FD[kD])
        }
        return DD
      }, GD.apply(this, arguments)
    }

    function BD(DD, JD) {
      return function(DD) {
        if (Array.isArray(DD)) return DD
      }(DD) || function(DD, JD) {
        var FD = null == DD ? null : "undefined" != typeof Symbol && DD[Symbol.iterator] || DD["@@iterator"];
        if (null != FD) {
          var kD, sD, UD, xD, dD = [],
            uD = !0,
            pD = !1;
          try {
            if (UD = (FD = FD.call(DD)).next, 0 === JD) {
              if (Object(FD) !== FD) return;
              uD = !1
            } else
              for (; !(uD = (kD = UD.call(FD)).done) && (dD.push(kD.value), dD.length !== JD); uD = !0);
          } catch (DD) {
            pD = !0, sD = DD
          } finally {
            try {
              if (!uD && null != FD.return && (xD = FD.return(), Object(xD) !== xD)) return
            } finally {
              if (pD) throw sD
            }
          }
          return dD
        }
      }(DD, JD) || function(DD, JD) {
        if (!DD) return;
        if ("string" === typeof DD) return LD(DD, JD);
        var FD = Object.prototype.toString.call(DD).slice(8, -1);
        "Object" === FD && DD.constructor && (FD = DD.constructor.name);
        if ("Map" === FD || "Set" === FD) return Array.from(DD);
        if ("Arguments" === FD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FD)) return LD(DD, JD)
      }(DD, JD) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function LD(DD, JD) {
      (null == JD || JD > DD.length) && (JD = DD.length);
      for (var FD = 0, kD = new Array(JD); FD < JD; FD++) kD[FD] = DD[FD];
      return kD
    }

    function SD(DD, JD) {
      var FD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var kD = Object.getOwnPropertySymbols(DD);
        JD && (kD = kD.filter((function(JD) {
          return Object.getOwnPropertyDescriptor(DD, JD).enumerable
        }))), FD.push.apply(FD, kD)
      }
      return FD
    }

    function fD(DD) {
      for (var JD = 1; JD < arguments.length; JD++) {
        var FD = null != arguments[JD] ? arguments[JD] : {};
        JD % 2 ? SD(Object(FD), !0).forEach((function(JD) {
          nD(DD, JD, FD[JD])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(FD)) : SD(Object(FD)).forEach((function(JD) {
          Object.defineProperty(DD, JD, Object.getOwnPropertyDescriptor(FD, JD))
        }))
      }
      return DD
    }

    function nD(DD, JD, FD) {
      return (JD = function(DD) {
        var JD = function(DD, JD) {
          if ("object" != rD(DD) || !DD) return DD;
          var FD = DD[Symbol.toPrimitive];
          if (void 0 !== FD) {
            var kD = FD.call(DD, JD || "default");
            if ("object" != rD(kD)) return kD;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === JD ? String : Number)(DD)
        }(DD, "string");
        return "symbol" == rD(JD) ? JD : JD + ""
      }(JD)) in DD ? Object.defineProperty(DD, JD, {
        value: FD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[JD] = FD, DD
    }
    var qD = function(DD, JD, FD, kD, sD) {
        var UD, xD = FD - kD;
        return UD = "M ".concat(DD, ",").concat(JD), UD += "L ".concat(DD + FD, ",").concat(JD), UD += "L ".concat(DD + FD - xD / 2, ",").concat(JD + sD), UD += "L ".concat(DD + FD - xD / 2 - kD, ",").concat(JD + sD), UD += "L ".concat(DD, ",").concat(JD, " Z")
      },
      ID = {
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
      cD = function(DD) {
        var JD = fD(fD({}, ID), DD),
          FD = (0, kD.useRef)(),
          sD = BD((0, kD.useState)(-1), 2),
          UD = sD[0],
          xD = sD[1];
        (0, kD.useEffect)((function() {
          if (FD.current && FD.current.getTotalLength) try {
            var DD = FD.current.getTotalLength();
            DD && xD(DD)
          } catch (JD) {}
        }), []);
        var dD = JD.x,
          uD = JD.y,
          pD = JD.upperWidth,
          zD = JD.lowerWidth,
          jD = JD.height,
          tD = JD.className,
          rD = JD.animationEasing,
          LD = JD.animationDuration,
          SD = JD.animationBegin,
          nD = JD.isUpdateAnimationActive;
        if (dD !== +dD || uD !== +uD || pD !== +pD || zD !== +zD || jD !== +jD || 0 === pD && 0 === zD || 0 === jD) return null;
        var cD = (0, eD.b)("recharts-trapezoid", tD);
        return nD ? kD.createElement(yD.d, {
          canBegin: UD > 0,
          from: {
            upperWidth: 0,
            lowerWidth: 0,
            height: jD,
            x: dD,
            y: uD
          },
          to: {
            upperWidth: pD,
            lowerWidth: zD,
            height: jD,
            x: dD,
            y: uD
          },
          duration: LD,
          animationEasing: rD,
          isActive: nD
        }, (function(DD) {
          var sD = DD.upperWidth,
            xD = DD.lowerWidth,
            dD = DD.height,
            uD = DD.x,
            pD = DD.y;
          return kD.createElement(yD.d, {
            canBegin: UD > 0,
            from: "0px ".concat(-1 === UD ? 1 : UD, "px"),
            to: "".concat(UD, "px 0px"),
            attributeName: "strokeDasharray",
            Zj: SD,
            duration: LD,
            easing: rD
          }, kD.createElement("path", GD({}, (0, hD.e)(JD, !0), {
            className: cD,
            d: qD(uD, pD, sD, xD, dD),
            ref: FD
          })))
        })) : kD.createElement("g", null, kD.createElement("path", GD({}, (0, hD.e)(JD, !0), {
          className: cD,
          d: qD(dD, uD, pD, zD, jD)
        })))
      },
      CD = FD(9071),
      ZD = FD(8700),
      VD = FD(8777),
      bD = ["option", "shapeType", "propTransformer", "activeClassName", "isActive"];

    function TD(DD) {
      return TD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, TD(DD)
    }

    function iD(DD, JD) {
      if (null == DD) return {};
      var FD, kD, sD = function(DD, JD) {
        if (null == DD) return {};
        var FD = {};
        for (var kD in DD)
          if (Object.prototype.hasOwnProperty.call(DD, kD)) {
            if (JD.indexOf(kD) >= 0) continue;
            FD[kD] = DD[kD]
          } return FD
      }(DD, JD);
      if (Object.getOwnPropertySymbols) {
        var UD = Object.getOwnPropertySymbols(DD);
        for (kD = 0; kD < UD.length; kD++) FD = UD[kD], JD.indexOf(FD) >= 0 || Object.prototype.propertyIsEnumerable.call(DD, FD) && (sD[FD] = DD[FD])
      }
      return sD
    }

    function mD(DD, JD) {
      var FD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var kD = Object.getOwnPropertySymbols(DD);
        JD && (kD = kD.filter((function(JD) {
          return Object.getOwnPropertyDescriptor(DD, JD).enumerable
        }))), FD.push.apply(FD, kD)
      }
      return FD
    }

    function KD(DD) {
      for (var JD = 1; JD < arguments.length; JD++) {
        var FD = null != arguments[JD] ? arguments[JD] : {};
        JD % 2 ? mD(Object(FD), !0).forEach((function(JD) {
          ED(DD, JD, FD[JD])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(FD)) : mD(Object(FD)).forEach((function(JD) {
          Object.defineProperty(DD, JD, Object.getOwnPropertyDescriptor(FD, JD))
        }))
      }
      return DD
    }

    function ED(DD, JD, FD) {
      return (JD = function(DD) {
        var JD = function(DD, JD) {
          if ("object" != TD(DD) || !DD) return DD;
          var FD = DD[Symbol.toPrimitive];
          if (void 0 !== FD) {
            var kD = FD.call(DD, JD || "default");
            if ("object" != TD(kD)) return kD;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === JD ? String : Number)(DD)
        }(DD, "string");
        return "symbol" == TD(JD) ? JD : JD + ""
      }(JD)) in DD ? Object.defineProperty(DD, JD, {
        value: FD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[JD] = FD, DD
    }

    function YD(DD, JD) {
      return KD(KD({}, JD), DD)
    }

    function MD(DD) {
      var JD = DD.shapeType,
        FD = DD.elementProps;
      switch (JD) {
        case "rectangle":
          return kD.createElement(tD.d, FD);
        case "trapezoid":
          return kD.createElement(cD, FD);
        case "sector":
          return kD.createElement(CD.c, FD);
        case "symbols":
          if (function(DD) {
              return "symbols" === DD
            }(JD)) return kD.createElement(VD.c, FD);
          break;
        default:
          return null
      }
    }

    function ND(DD) {
      var JD, FD = DD.option,
        sD = DD.shapeType,
        xD = DD.propTransformer,
        uD = void 0 === xD ? YD : xD,
        zD = DD.activeClassName,
        jD = void 0 === zD ? "recharts-active-shape" : zD,
        tD = DD.isActive,
        eD = iD(DD, bD);
      if ((0, kD.isValidElement)(FD)) JD = (0, kD.cloneElement)(FD, KD(KD({}, eD), function(DD) {
        return (0, kD.isValidElement)(DD) ? DD.props : DD
      }(FD)));
      else if (UD()(FD)) JD = FD(eD);
      else if (dD()(FD) && !pD()(FD)) {
        var yD = uD(FD, eD);
        JD = kD.createElement(MD, {
          shapeType: sD,
          elementProps: yD
        })
      } else {
        var hD = eD;
        JD = kD.createElement(MD, {
          shapeType: sD,
          elementProps: hD
        })
      }
      return tD ? kD.createElement(ZD.e, {
        className: jD
      }, JD) : JD
    }

    function aD(DD, JD) {
      return null != JD && "trapezoids" in DD.props
    }

    function RD(DD, JD) {
      return null != JD && "sectors" in DD.props
    }

    function HD(DD, JD) {
      return null != JD && "points" in DD.props
    }

    function oD(DD, JD) {
      var FD, kD, sD = DD.x === (null === JD || void 0 === JD || null === (FD = JD.labelViewBox) || void 0 === FD ? void 0 : FD.x) || DD.x === JD.x,
        UD = DD.y === (null === JD || void 0 === JD || null === (kD = JD.labelViewBox) || void 0 === kD ? void 0 : kD.y) || DD.y === JD.y;
      return sD && UD
    }

    function gD(DD, JD) {
      var FD = DD.endAngle === JD.endAngle,
        kD = DD.startAngle === JD.startAngle;
      return FD && kD
    }

    function vD(DD, JD) {
      var FD = DD.x === JD.x,
        kD = DD.y === JD.y,
        sD = DD.z === JD.z;
      return FD && kD && sD
    }

    function PD(DD) {
      var JD = DD.activeTooltipItem,
        FD = DD.graphicalItem,
        kD = DD.itemData,
        sD = function(DD, JD) {
          var FD;
          return aD(DD, JD) ? FD = "trapezoids" : RD(DD, JD) ? FD = "sectors" : HD(DD, JD) && (FD = "points"), FD
        }(FD, JD),
        UD = function(DD, JD) {
          var FD, kD;
          return aD(DD, JD) ? null === (FD = JD.tooltipPayload) || void 0 === FD || null === (FD = FD[0]) || void 0 === FD || null === (FD = FD.payload) || void 0 === FD ? void 0 : FD.payload : RD(DD, JD) ? null === (kD = JD.tooltipPayload) || void 0 === kD || null === (kD = kD[0]) || void 0 === kD || null === (kD = kD.payload) || void 0 === kD ? void 0 : kD.payload : HD(DD, JD) ? JD.payload : {}
        }(FD, JD),
        xD = kD.filter((function(DD, kD) {
          var xD = jD()(UD, DD),
            dD = FD.props[sD].filter((function(DD) {
              var kD = function(DD, JD) {
                var FD;
                return aD(DD, JD) ? FD = oD : RD(DD, JD) ? FD = gD : HD(DD, JD) && (FD = vD), FD
              }(FD, JD);
              return kD(DD, JD)
            })),
            uD = FD.props[sD].indexOf(dD[dD.length - 1]);
          return xD && kD === uD
        }));
      return kD.indexOf(xD[xD.length - 1])
    }
  },
  8979: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => fD,
      f: () => GD,
      j: () => nD,
      m: () => LD,
      o: () => BD
    });
    var kD = FD(8982),
      sD = FD.n(kD),
      UD = FD(8998),
      xD = FD.n(UD),
      dD = FD(8861),
      uD = FD(8195),
      pD = FD(7928),
      zD = FD(9024);

    function jD(DD) {
      return jD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, jD(DD)
    }

    function tD(DD, JD) {
      for (var FD = 0; FD < JD.length; FD++) {
        var kD = JD[FD];
        kD.enumerable = kD.enumerable || !1, kD.configurable = !0, "value" in kD && (kD.writable = !0), Object.defineProperty(DD, rD(kD.key), kD)
      }
    }

    function eD(DD, JD) {
      var FD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var kD = Object.getOwnPropertySymbols(DD);
        JD && (kD = kD.filter((function(JD) {
          return Object.getOwnPropertyDescriptor(DD, JD).enumerable
        }))), FD.push.apply(FD, kD)
      }
      return FD
    }

    function yD(DD) {
      for (var JD = 1; JD < arguments.length; JD++) {
        var FD = null != arguments[JD] ? arguments[JD] : {};
        JD % 2 ? eD(Object(FD), !0).forEach((function(JD) {
          hD(DD, JD, FD[JD])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(FD)) : eD(Object(FD)).forEach((function(JD) {
          Object.defineProperty(DD, JD, Object.getOwnPropertyDescriptor(FD, JD))
        }))
      }
      return DD
    }

    function hD(DD, JD, FD) {
      return (JD = rD(JD)) in DD ? Object.defineProperty(DD, JD, {
        value: FD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[JD] = FD, DD
    }

    function rD(DD) {
      var JD = function(DD, JD) {
        if ("object" != jD(DD) || !DD) return DD;
        var FD = DD[Symbol.toPrimitive];
        if (void 0 !== FD) {
          var kD = FD.call(DD, JD || "default");
          if ("object" != jD(kD)) return kD;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === JD ? String : Number)(DD)
      }(DD, "string");
      return "symbol" == jD(JD) ? JD : JD + ""
    }
    var GD = function(DD, JD, FD, kD, sD) {
        var UD = DD.width,
          xD = DD.height,
          jD = DD.layout,
          tD = DD.children,
          eD = Object.keys(JD),
          rD = {
            left: FD.left,
            leftMirror: FD.left,
            right: UD - FD.right,
            rightMirror: UD - FD.right,
            top: FD.top,
            topMirror: FD.top,
            bottom: xD - FD.bottom,
            bottomMirror: xD - FD.bottom
          },
          GD = !!(0, uD.j)(tD, zD.c);
        return eD.reduce((function(UD, xD) {
          var uD, zD, tD, eD, BD, LD = JD[xD],
            SD = LD.orientation,
            fD = LD.domain,
            nD = LD.padding,
            qD = void 0 === nD ? {} : nD,
            ID = LD.mirror,
            cD = LD.reversed,
            CD = "".concat(SD).concat(ID ? "Mirror" : "");
          if ("number" === LD.type && ("gap" === LD.padding || "no-gap" === LD.padding)) {
            var ZD = fD[1] - fD[0],
              VD = 1 / 0,
              bD = LD.categoricalDomain.sort(pD.d);
            if (bD.forEach((function(DD, JD) {
                JD > 0 && (VD = Math.min((DD || 0) - (bD[JD - 1] || 0), VD))
              })), Number.isFinite(VD)) {
              var TD = VD / ZD,
                iD = "vertical" === LD.layout ? FD.height : FD.width;
              if ("gap" === LD.padding && (uD = TD * iD / 2), "no-gap" === LD.padding) {
                var mD = (0, pD.o)(DD.barCategoryGap, TD * iD),
                  KD = TD * iD / 2;
                uD = KD - mD - (KD - mD) / iD * mD
              }
            }
          }
          zD = "xAxis" === kD ? [FD.left + (qD.left || 0) + (uD || 0), FD.left + FD.width - (qD.right || 0) - (uD || 0)] : "yAxis" === kD ? "horizontal" === jD ? [FD.top + FD.height - (qD.bottom || 0), FD.top + (qD.top || 0)] : [FD.top + (qD.top || 0) + (uD || 0), FD.top + FD.height - (qD.bottom || 0) - (uD || 0)] : LD.range, cD && (zD = [zD[1], zD[0]]);
          var ED = (0, dD.rb)(LD, sD, GD),
            YD = ED.scale,
            MD = ED.realScaleType;
          YD.domain(fD).range(zD), (0, dD.k)(YD);
          var ND = (0, dD.$)(YD, yD(yD({}, LD), {}, {
            realScaleType: MD
          }));
          "xAxis" === kD ? (BD = "top" === SD && !ID || "bottom" === SD && ID, tD = FD.left, eD = rD[CD] - BD * LD.height) : "yAxis" === kD && (BD = "left" === SD && !ID || "right" === SD && ID, tD = rD[CD] - BD * LD.width, eD = FD.top);
          var aD = yD(yD(yD({}, LD), ND), {}, {
            realScaleType: MD,
            x: tD,
            y: eD,
            scale: YD,
            width: "xAxis" === kD ? FD.width : LD.width,
            height: "yAxis" === kD ? FD.height : LD.height
          });
          return aD.bandSize = (0, dD.t)(aD, ND), LD.hide || "xAxis" !== kD ? LD.hide || (rD[CD] += (BD ? -1 : 1) * aD.width) : rD[CD] += (BD ? -1 : 1) * aD.height, yD(yD({}, UD), {}, hD({}, xD, aD))
        }), {})
      },
      BD = function(DD, JD) {
        var FD = DD.x,
          kD = DD.y,
          sD = JD.x,
          UD = JD.y;
        return {
          x: Math.min(FD, sD),
          y: Math.min(kD, UD),
          width: Math.abs(sD - FD),
          height: Math.abs(UD - kD)
        }
      },
      LD = function(DD) {
        var JD = DD.x1,
          FD = DD.y1,
          kD = DD.x2,
          sD = DD.y2;
        return BD({
          x: JD,
          y: FD
        }, {
          x: kD,
          y: sD
        })
      },
      SD = function() {
        function DD(JD) {
          ! function(DD, JD) {
            if (!(DD instanceof JD)) throw new TypeError("Cannot call a class as a function")
          }(this, DD), this.scale = JD
        }
        return JD = DD, FD = [{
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
          value: function(DD) {
            var JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              FD = JD.bandAware,
              kD = JD.position;
            if (void 0 !== DD) {
              if (kD) switch (kD) {
                case "start":
                default:
                  return this.scale(DD);
                case "middle":
                  var sD = this.bandwidth ? this.bandwidth() / 2 : 0;
                  return this.scale(DD) + sD;
                case "end":
                  var UD = this.bandwidth ? this.bandwidth() : 0;
                  return this.scale(DD) + UD
              }
              if (FD) {
                var xD = this.bandwidth ? this.bandwidth() / 2 : 0;
                return this.scale(DD) + xD
              }
              return this.scale(DD)
            }
          }
        }, {
          key: "isInRange",
          value: function(DD) {
            var JD = this.range(),
              FD = JD[0],
              kD = JD[JD.length - 1];
            return FD <= kD ? DD >= FD && DD <= kD : DD >= kD && DD <= FD
          }
        }], kD = [{
          key: "create",
          value: function(JD) {
            return new DD(JD)
          }
        }], FD && tD(JD.prototype, FD), kD && tD(JD, kD), Object.defineProperty(JD, "prototype", {
          writable: !1
        }), JD;
        var JD, FD, kD
      }();
    hD(SD, "EPS", 1e-4);
    var fD = function(DD) {
      var JD = Object.keys(DD).reduce((function(JD, FD) {
        return yD(yD({}, JD), {}, hD({}, FD, SD.create(DD[FD])))
      }), {});
      return yD(yD({}, JD), {}, {
        apply: function(DD) {
          var FD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            kD = FD.bandAware,
            UD = FD.position;
          return sD()(DD, (function(DD, FD) {
            return JD[FD].apply(DD, {
              bandAware: kD,
              position: UD
            })
          }))
        },
        isInRange: function(DD) {
          return xD()(DD, (function(DD, FD) {
            return JD[FD].isInRange(DD)
          }))
        }
      })
    };
    var nD = function(DD) {
      var JD = DD.width,
        FD = DD.height,
        kD = function(DD) {
          return (DD % 180 + 180) % 180
        }(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0),
        sD = kD * Math.PI / 180,
        UD = Math.atan(FD / JD),
        xD = sD > UD && sD < Math.PI - UD ? FD / Math.sin(sD) : JD / Math.cos(sD);
      return Math.abs(xD)
    }
  },
  8861: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => Ex,
      h: () => Tx,
      k: () => lx,
      l: () => gx,
      p: () => Ox,
      t: () => ud,
      u: () => Kx,
      w: () => mx,
      A: () => Fd,
      B: () => Jd,
      F: () => Dd,
      I: () => Rx,
      J: () => bx,
      M: () => Nx,
      O: () => sd,
      P: () => ix,
      T: () => Wx,
      V: () => kd,
      X: () => Hx,
      $: () => Ax,
      cb: () => zd,
      fb: () => Vx,
      jb: () => ax,
      nb: () => pd,
      pb: () => Mx,
      rb: () => vx,
      ub: () => dd,
      wb: () => Qx
    });
    var kD = {};
    FD.r(kD), FD.d(kD, {
      scaleBand: () => sD.b,
      scaleDiverging: () => jU,
      scaleDivergingLog: () => tU,
      scaleDivergingPow: () => yU,
      scaleDivergingSqrt: () => hU,
      scaleDivergingSymlog: () => eU,
      scaleIdentity: () => QJ,
      scaleImplicit: () => pF.f,
      scaleLinear: () => OJ,
      scaleLog: () => sF,
      scaleOrdinal: () => pF.b,
      scalePoint: () => sD.c,
      scalePow: () => yF,
      scaleQuantile: () => CF,
      scaleQuantize: () => ZF,
      scaleRadial: () => GF,
      scaleSequential: () => sU,
      scaleSequentialLog: () => UU,
      scaleSequentialPow: () => dU,
      scaleSequentialQuantile: () => pU,
      scaleSequentialSqrt: () => uU,
      scaleSequentialSymlog: () => xU,
      scaleSqrt: () => hF,
      scaleSymlog: () => uF,
      scaleThreshold: () => VF,
      scaleTime: () => DU,
      scaleUtc: () => JU,
      tickFormat: () => PJ
    });
    var sD = FD(8864);
    const UD = Math.sqrt(50),
      xD = Math.sqrt(10),
      dD = Math.sqrt(2);

    function uD(DD, JD, FD) {
      const kD = (JD - DD) / Math.max(0, FD),
        sD = Math.floor(Math.log10(kD)),
        pD = kD / Math.pow(10, sD),
        zD = pD >= UD ? 10 : pD >= xD ? 5 : pD >= dD ? 2 : 1;
      let jD, tD, eD;
      return sD < 0 ? (eD = Math.pow(10, -sD) / zD, jD = Math.round(DD * eD), tD = Math.round(JD * eD), jD / eD < DD && ++jD, tD / eD > JD && --tD, eD = -eD) : (eD = Math.pow(10, sD) * zD, jD = Math.round(DD / eD), tD = Math.round(JD / eD), jD * eD < DD && ++jD, tD * eD > JD && --tD), tD < jD && .5 <= FD && FD < 2 ? uD(DD, JD, 2 * FD) : [jD, tD, eD]
    }

    function pD(DD, JD, FD) {
      if (!((FD = +FD) > 0)) return [];
      if ((DD = +DD) === (JD = +JD)) return [DD];
      const kD = JD < DD,
        [sD, UD, xD] = kD ? uD(JD, DD, FD) : uD(DD, JD, FD);
      if (!(UD >= sD)) return [];
      const dD = UD - sD + 1,
        pD = new Array(dD);
      if (kD)
        if (xD < 0)
          for (let uD = 0; uD < dD; ++uD) pD[uD] = (UD - uD) / -xD;
        else
          for (let uD = 0; uD < dD; ++uD) pD[uD] = (UD - uD) * xD;
      else if (xD < 0)
        for (let uD = 0; uD < dD; ++uD) pD[uD] = (sD + uD) / -xD;
      else
        for (let uD = 0; uD < dD; ++uD) pD[uD] = (sD + uD) * xD;
      return pD
    }

    function zD(DD, JD, FD) {
      return uD(DD = +DD, JD = +JD, FD = +FD)[2]
    }

    function jD(DD, JD, FD) {
      FD = +FD;
      const kD = (JD = +JD) < (DD = +DD),
        sD = kD ? zD(JD, DD, FD) : zD(DD, JD, FD);
      return (kD ? -1 : 1) * (sD < 0 ? 1 / -sD : sD)
    }

    function tD(DD, JD) {
      return null == DD || null == JD ? NaN : DD < JD ? -1 : DD > JD ? 1 : DD >= JD ? 0 : NaN
    }

    function eD(DD, JD) {
      return null == DD || null == JD ? NaN : JD < DD ? -1 : JD > DD ? 1 : JD >= DD ? 0 : NaN
    }

    function yD(DD) {
      let JD, FD, kD;

      function sD(DD, kD) {
        let sD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          UD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : DD.length;
        if (sD < UD) {
          if (0 !== JD(kD, kD)) return UD;
          do {
            const JD = sD + UD >>> 1;
            FD(DD[JD], kD) < 0 ? sD = JD + 1 : UD = JD
          } while (sD < UD)
        }
        return sD
      }
      return 2 !== DD.length ? (JD = tD, FD = (JD, FD) => tD(DD(JD), FD), kD = (JD, FD) => DD(JD) - FD) : (JD = DD === tD || DD === eD ? DD : hD, FD = DD, kD = DD), {
        left: sD,
        center: function(DD, JD) {
          let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
          const UD = sD(DD, JD, FD, (arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : DD.length) - 1);
          return UD > FD && kD(DD[UD - 1], JD) > -kD(DD[UD], JD) ? UD - 1 : UD
        },
        right: function(DD, kD) {
          let sD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            UD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : DD.length;
          if (sD < UD) {
            if (0 !== JD(kD, kD)) return UD;
            do {
              const JD = sD + UD >>> 1;
              FD(DD[JD], kD) <= 0 ? sD = JD + 1 : UD = JD
            } while (sD < UD)
          }
          return sD
        }
      }
    }

    function hD() {
      return 0
    }

    function rD(DD) {
      return null === DD ? NaN : +DD
    }
    const GD = yD(tD),
      BD = GD.right,
      LD = (GD.left, yD(rD).center, BD);

    function SD(DD, JD, FD) {
      DD.prototype = JD.prototype = FD, FD.constructor = DD
    }

    function fD(DD, JD) {
      var FD = Object.create(DD.prototype);
      for (var kD in JD) FD[kD] = JD[kD];
      return FD
    }

    function nD() {}
    var qD = .7,
      ID = 1 / qD,
      cD = "\\s*([+-]?\\d+)\\s*",
      CD = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",
      ZD = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",
      VD = /^#([0-9a-f]{3,8})$/,
      bD = new RegExp(`^rgb\\(${cD},${cD},${cD}\\)$`),
      TD = new RegExp(`^rgb\\(${ZD},${ZD},${ZD}\\)$`),
      iD = new RegExp(`^rgba\\(${cD},${cD},${cD},${CD}\\)$`),
      mD = new RegExp(`^rgba\\(${ZD},${ZD},${ZD},${CD}\\)$`),
      KD = new RegExp(`^hsl\\(${CD},${ZD},${ZD}\\)$`),
      ED = new RegExp(`^hsla\\(${CD},${ZD},${ZD},${CD}\\)$`),
      YD = {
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

    function MD() {
      return this.rgb().formatHex()
    }

    function ND() {
      return this.rgb().formatRgb()
    }

    function aD(DD) {
      var JD, FD;
      return DD = (DD + "").trim().toLowerCase(), (JD = VD.exec(DD)) ? (FD = JD[1].length, JD = parseInt(JD[1], 16), 6 === FD ? RD(JD) : 3 === FD ? new gD(JD >> 8 & 15 | JD >> 4 & 240, JD >> 4 & 15 | 240 & JD, (15 & JD) << 4 | 15 & JD, 1) : 8 === FD ? HD(JD >> 24 & 255, JD >> 16 & 255, JD >> 8 & 255, (255 & JD) / 255) : 4 === FD ? HD(JD >> 12 & 15 | JD >> 8 & 240, JD >> 8 & 15 | JD >> 4 & 240, JD >> 4 & 15 | 240 & JD, ((15 & JD) << 4 | 15 & JD) / 255) : null) : (JD = bD.exec(DD)) ? new gD(JD[1], JD[2], JD[3], 1) : (JD = TD.exec(DD)) ? new gD(255 * JD[1] / 100, 255 * JD[2] / 100, 255 * JD[3] / 100, 1) : (JD = iD.exec(DD)) ? HD(JD[1], JD[2], JD[3], JD[4]) : (JD = mD.exec(DD)) ? HD(255 * JD[1] / 100, 255 * JD[2] / 100, 255 * JD[3] / 100, JD[4]) : (JD = KD.exec(DD)) ? XD(JD[1], JD[2] / 100, JD[3] / 100, 1) : (JD = ED.exec(DD)) ? XD(JD[1], JD[2] / 100, JD[3] / 100, JD[4]) : YD.hasOwnProperty(DD) ? RD(YD[DD]) : "transparent" === DD ? new gD(NaN, NaN, NaN, 0) : null
    }

    function RD(DD) {
      return new gD(DD >> 16 & 255, DD >> 8 & 255, 255 & DD, 1)
    }

    function HD(DD, JD, FD, kD) {
      return kD <= 0 && (DD = JD = FD = NaN), new gD(DD, JD, FD, kD)
    }

    function oD(DD, JD, FD, kD) {
      return 1 === arguments.length ? ((sD = DD) instanceof nD || (sD = aD(sD)), sD ? new gD((sD = sD.rgb()).r, sD.g, sD.b, sD.opacity) : new gD) : new gD(DD, JD, FD, null == kD ? 1 : kD);
      var sD
    }

    function gD(DD, JD, FD, kD) {
      this.r = +DD, this.g = +JD, this.b = +FD, this.opacity = +kD
    }

    function vD() {
      return `#${QD(this.r)}${QD(this.g)}${QD(this.b)}`
    }

    function PD() {
      const DD = lD(this.opacity);
      return `${1===DD?"rgb(":"rgba("}${OD(this.r)}, ${OD(this.g)}, ${OD(this.b)}${1===DD?")":`, ${DD})`}`
    }

    function lD(DD) {
      return isNaN(DD) ? 1 : Math.max(0, Math.min(1, DD))
    }

    function OD(DD) {
      return Math.max(0, Math.min(255, Math.round(DD) || 0))
    }

    function QD(DD) {
      return ((DD = OD(DD)) < 16 ? "0" : "") + DD.toString(16)
    }

    function XD(DD, JD, FD, kD) {
      return kD <= 0 ? DD = JD = FD = NaN : FD <= 0 || FD >= 1 ? DD = JD = NaN : JD <= 0 && (DD = NaN), new WD(DD, JD, FD, kD)
    }

    function wD(DD) {
      if (DD instanceof WD) return new WD(DD.h, DD.s, DD.l, DD.opacity);
      if (DD instanceof nD || (DD = aD(DD)), !DD) return new WD;
      if (DD instanceof WD) return DD;
      var JD = (DD = DD.rgb()).r / 255,
        FD = DD.g / 255,
        kD = DD.b / 255,
        sD = Math.min(JD, FD, kD),
        UD = Math.max(JD, FD, kD),
        xD = NaN,
        dD = UD - sD,
        uD = (UD + sD) / 2;
      return dD ? (xD = JD === UD ? (FD - kD) / dD + 6 * (FD < kD) : FD === UD ? (kD - JD) / dD + 2 : (JD - FD) / dD + 4, dD /= uD < .5 ? UD + sD : 2 - UD - sD, xD *= 60) : dD = uD > 0 && uD < 1 ? 0 : xD, new WD(xD, dD, uD, DD.opacity)
    }

    function WD(DD, JD, FD, kD) {
      this.h = +DD, this.s = +JD, this.l = +FD, this.opacity = +kD
    }

    function AD(DD) {
      return (DD = (DD || 0) % 360) < 0 ? DD + 360 : DD
    }

    function DJ(DD) {
      return Math.max(0, Math.min(1, DD || 0))
    }

    function JJ(DD, JD, FD) {
      return 255 * (DD < 60 ? JD + (FD - JD) * DD / 60 : DD < 180 ? FD : DD < 240 ? JD + (FD - JD) * (240 - DD) / 60 : JD)
    }

    function FJ(DD, JD, FD, kD, sD) {
      var UD = DD * DD,
        xD = UD * DD;
      return ((1 - 3 * DD + 3 * UD - xD) * JD + (4 - 6 * UD + 3 * xD) * FD + (1 + 3 * DD + 3 * UD - 3 * xD) * kD + xD * sD) / 6
    }
    SD(nD, aD, {
      copy(DD) {
        return Object.assign(new this.constructor, this, DD)
      },
      displayable() {
        return this.rgb().displayable()
      },
      hex: MD,
      formatHex: MD,
      formatHex8: function() {
        return this.rgb().formatHex8()
      },
      formatHsl: function() {
        return wD(this).formatHsl()
      },
      formatRgb: ND,
      toString: ND
    }), SD(gD, oD, fD(nD, {
      brighter(DD) {
        return DD = null == DD ? ID : Math.pow(ID, DD), new gD(this.r * DD, this.g * DD, this.b * DD, this.opacity)
      },
      darker(DD) {
        return DD = null == DD ? qD : Math.pow(qD, DD), new gD(this.r * DD, this.g * DD, this.b * DD, this.opacity)
      },
      rgb() {
        return this
      },
      clamp() {
        return new gD(OD(this.r), OD(this.g), OD(this.b), lD(this.opacity))
      },
      displayable() {
        return -.5 <= this.r && this.r < 255.5 && -.5 <= this.g && this.g < 255.5 && -.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1
      },
      hex: vD,
      formatHex: vD,
      formatHex8: function() {
        return `#${QD(this.r)}${QD(this.g)}${QD(this.b)}${QD(255*(isNaN(this.opacity)?1:this.opacity))}`
      },
      formatRgb: PD,
      toString: PD
    })), SD(WD, (function(DD, JD, FD, kD) {
      return 1 === arguments.length ? wD(DD) : new WD(DD, JD, FD, null == kD ? 1 : kD)
    }), fD(nD, {
      brighter(DD) {
        return DD = null == DD ? ID : Math.pow(ID, DD), new WD(this.h, this.s, this.l * DD, this.opacity)
      },
      darker(DD) {
        return DD = null == DD ? qD : Math.pow(qD, DD), new WD(this.h, this.s, this.l * DD, this.opacity)
      },
      rgb() {
        var DD = this.h % 360 + 360 * (this.h < 0),
          JD = isNaN(DD) || isNaN(this.s) ? 0 : this.s,
          FD = this.l,
          kD = FD + (FD < .5 ? FD : 1 - FD) * JD,
          sD = 2 * FD - kD;
        return new gD(JJ(DD >= 240 ? DD - 240 : DD + 120, sD, kD), JJ(DD, sD, kD), JJ(DD < 120 ? DD + 240 : DD - 120, sD, kD), this.opacity)
      },
      clamp() {
        return new WD(AD(this.h), DJ(this.s), DJ(this.l), lD(this.opacity))
      },
      displayable() {
        return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1
      },
      formatHsl() {
        const DD = lD(this.opacity);
        return `${1===DD?"hsl(":"hsla("}${AD(this.h)}, ${100*DJ(this.s)}%, ${100*DJ(this.l)}%${1===DD?")":`, ${DD})`}`
      }
    }));
    const kJ = DD => () => DD;

    function sJ(DD, JD) {
      return function(FD) {
        return DD + FD * JD
      }
    }

    function UJ(DD) {
      return 1 === (DD = +DD) ? xJ : function(JD, FD) {
        return FD - JD ? function(DD, JD, FD) {
          return DD = Math.pow(DD, FD), JD = Math.pow(JD, FD) - DD, FD = 1 / FD,
            function(kD) {
              return Math.pow(DD + kD * JD, FD)
            }
        }(JD, FD, DD) : kJ(isNaN(JD) ? FD : JD)
      }
    }

    function xJ(DD, JD) {
      var FD = JD - DD;
      return FD ? sJ(DD, FD) : kJ(isNaN(DD) ? JD : DD)
    }
    const dJ = function DD(JD) {
      var FD = UJ(JD);

      function kD(DD, JD) {
        var kD = FD((DD = oD(DD)).r, (JD = oD(JD)).r),
          sD = FD(DD.g, JD.g),
          UD = FD(DD.b, JD.b),
          xD = xJ(DD.opacity, JD.opacity);
        return function(JD) {
          return DD.r = kD(JD), DD.g = sD(JD), DD.b = UD(JD), DD.opacity = xD(JD), DD + ""
        }
      }
      return kD.gamma = DD, kD
    }(1);

    function uJ(DD) {
      return function(JD) {
        var FD, kD, sD = JD.length,
          UD = new Array(sD),
          xD = new Array(sD),
          dD = new Array(sD);
        for (FD = 0; FD < sD; ++FD) kD = oD(JD[FD]), UD[FD] = kD.r || 0, xD[FD] = kD.g || 0, dD[FD] = kD.b || 0;
        return UD = DD(UD), xD = DD(xD), dD = DD(dD), kD.opacity = 1,
          function(DD) {
            return kD.r = UD(DD), kD.g = xD(DD), kD.b = dD(DD), kD + ""
          }
      }
    }
    uJ((function(DD) {
      var JD = DD.length - 1;
      return function(FD) {
        var kD = FD <= 0 ? FD = 0 : FD >= 1 ? (FD = 1, JD - 1) : Math.floor(FD * JD),
          sD = DD[kD],
          UD = DD[kD + 1],
          xD = kD > 0 ? DD[kD - 1] : 2 * sD - UD,
          dD = kD < JD - 1 ? DD[kD + 2] : 2 * UD - sD;
        return FJ((FD - kD / JD) * JD, xD, sD, UD, dD)
      }
    })), uJ((function(DD) {
      var JD = DD.length;
      return function(FD) {
        var kD = Math.floor(((FD %= 1) < 0 ? ++FD : FD) * JD),
          sD = DD[(kD + JD - 1) % JD],
          UD = DD[kD % JD],
          xD = DD[(kD + 1) % JD],
          dD = DD[(kD + 2) % JD];
        return FJ((FD - kD / JD) * JD, sD, UD, xD, dD)
      }
    }));

    function pJ(DD, JD) {
      var FD, kD = JD ? JD.length : 0,
        sD = DD ? Math.min(kD, DD.length) : 0,
        UD = new Array(sD),
        xD = new Array(kD);
      for (FD = 0; FD < sD; ++FD) UD[FD] = GJ(DD[FD], JD[FD]);
      for (; FD < kD; ++FD) xD[FD] = JD[FD];
      return function(DD) {
        for (FD = 0; FD < sD; ++FD) xD[FD] = UD[FD](DD);
        return xD
      }
    }

    function zJ(DD, JD) {
      var FD = new Date;
      return DD = +DD, JD = +JD,
        function(kD) {
          return FD.setTime(DD * (1 - kD) + JD * kD), FD
        }
    }

    function jJ(DD, JD) {
      return DD = +DD, JD = +JD,
        function(FD) {
          return DD * (1 - FD) + JD * FD
        }
    }

    function tJ(DD, JD) {
      var FD, kD = {},
        sD = {};
      for (FD in null !== DD && "object" === typeof DD || (DD = {}), null !== JD && "object" === typeof JD || (JD = {}), JD) FD in DD ? kD[FD] = GJ(DD[FD], JD[FD]) : sD[FD] = JD[FD];
      return function(DD) {
        for (FD in kD) sD[FD] = kD[FD](DD);
        return sD
      }
    }
    var eJ = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,
      yJ = new RegExp(eJ.source, "g");

    function hJ(DD, JD) {
      var FD, kD, sD, UD = eJ.lastIndex = yJ.lastIndex = 0,
        xD = -1,
        dD = [],
        uD = [];
      for (DD += "", JD += "";
        (FD = eJ.exec(DD)) && (kD = yJ.exec(JD));)(sD = kD.index) > UD && (sD = JD.slice(UD, sD), dD[xD] ? dD[xD] += sD : dD[++xD] = sD), (FD = FD[0]) === (kD = kD[0]) ? dD[xD] ? dD[xD] += kD : dD[++xD] = kD : (dD[++xD] = null, uD.push({
        i: xD,
        x: jJ(FD, kD)
      })), UD = yJ.lastIndex;
      return UD < JD.length && (sD = JD.slice(UD), dD[xD] ? dD[xD] += sD : dD[++xD] = sD), dD.length < 2 ? uD[0] ? function(DD) {
        return function(JD) {
          return DD(JD) + ""
        }
      }(uD[0].x) : function(DD) {
        return function() {
          return DD
        }
      }(JD) : (JD = uD.length, function(DD) {
        for (var FD, kD = 0; kD < JD; ++kD) dD[(FD = uD[kD]).i] = FD.x(DD);
        return dD.join("")
      })
    }

    function rJ(DD, JD) {
      JD || (JD = []);
      var FD, kD = DD ? Math.min(JD.length, DD.length) : 0,
        sD = JD.slice();
      return function(UD) {
        for (FD = 0; FD < kD; ++FD) sD[FD] = DD[FD] * (1 - UD) + JD[FD] * UD;
        return sD
      }
    }

    function GJ(DD, JD) {
      var FD, kD, sD = typeof JD;
      return null == JD || "boolean" === sD ? kJ(JD) : ("number" === sD ? jJ : "string" === sD ? (FD = aD(JD)) ? (JD = FD, dJ) : hJ : JD instanceof aD ? dJ : JD instanceof Date ? zJ : (kD = JD, !ArrayBuffer.isView(kD) || kD instanceof DataView ? Array.isArray(JD) ? pJ : "function" !== typeof JD.valueOf && "function" !== typeof JD.toString || isNaN(JD) ? tJ : jJ : rJ))(DD, JD)
    }

    function BJ(DD, JD) {
      return DD = +DD, JD = +JD,
        function(FD) {
          return Math.round(DD * (1 - FD) + JD * FD)
        }
    }

    function LJ(DD) {
      return +DD
    }
    var SJ = [0, 1];

    function fJ(DD) {
      return DD
    }

    function nJ(DD, JD) {
      return (JD -= DD = +DD) ? function(FD) {
        return (FD - DD) / JD
      } : (FD = isNaN(JD) ? NaN : .5, function() {
        return FD
      });
      var FD
    }

    function qJ(DD, JD, FD) {
      var kD = DD[0],
        sD = DD[1],
        UD = JD[0],
        xD = JD[1];
      return sD < kD ? (kD = nJ(sD, kD), UD = FD(xD, UD)) : (kD = nJ(kD, sD), UD = FD(UD, xD)),
        function(DD) {
          return UD(kD(DD))
        }
    }

    function IJ(DD, JD, FD) {
      var kD = Math.min(DD.length, JD.length) - 1,
        sD = new Array(kD),
        UD = new Array(kD),
        xD = -1;
      for (DD[kD] < DD[0] && (DD = DD.slice().reverse(), JD = JD.slice().reverse()); ++xD < kD;) sD[xD] = nJ(DD[xD], DD[xD + 1]), UD[xD] = FD(JD[xD], JD[xD + 1]);
      return function(JD) {
        var FD = LD(DD, JD, 1, kD) - 1;
        return UD[FD](sD[FD](JD))
      }
    }

    function cJ(DD, JD) {
      return JD.domain(DD.domain()).range(DD.range()).interpolate(DD.interpolate()).clamp(DD.clamp()).unknown(DD.unknown())
    }

    function CJ() {
      var DD, JD, FD, kD, sD, UD, xD = SJ,
        dD = SJ,
        uD = GJ,
        pD = fJ;

      function zD() {
        var DD = Math.min(xD.length, dD.length);
        return pD !== fJ && (pD = function(DD, JD) {
          var FD;
          return DD > JD && (FD = DD, DD = JD, JD = FD),
            function(FD) {
              return Math.max(DD, Math.min(JD, FD))
            }
        }(xD[0], xD[DD - 1])), kD = DD > 2 ? IJ : qJ, sD = UD = null, jD
      }

      function jD(JD) {
        return null == JD || isNaN(JD = +JD) ? FD : (sD || (sD = kD(xD.map(DD), dD, uD)))(DD(pD(JD)))
      }
      return jD.invert = function(FD) {
          return pD(JD((UD || (UD = kD(dD, xD.map(DD), jJ)))(FD)))
        }, jD.domain = function(DD) {
          return arguments.length ? (xD = Array.from(DD, LJ), zD()) : xD.slice()
        }, jD.range = function(DD) {
          return arguments.length ? (dD = Array.from(DD), zD()) : dD.slice()
        }, jD.rangeRound = function(DD) {
          return dD = Array.from(DD), uD = BJ, zD()
        }, jD.clamp = function(DD) {
          return arguments.length ? (pD = !!DD || fJ, zD()) : pD !== fJ
        }, jD.interpolate = function(DD) {
          return arguments.length ? (uD = DD, zD()) : uD
        }, jD.unknown = function(DD) {
          return arguments.length ? (FD = DD, jD) : FD
        },
        function(FD, kD) {
          return DD = FD, JD = kD, zD()
        }
    }

    function ZJ() {
      return CJ()(fJ, fJ)
    }
    var VJ, bJ = FD(8873),
      TJ = /^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;

    function iJ(DD) {
      if (!(JD = TJ.exec(DD))) throw new Error("invalid format: " + DD);
      var JD;
      return new mJ({
        fill: JD[1],
        align: JD[2],
        sign: JD[3],
        symbol: JD[4],
        zero: JD[5],
        width: JD[6],
        comma: JD[7],
        precision: JD[8] && JD[8].slice(1),
        trim: JD[9],
        type: JD[10]
      })
    }

    function mJ(DD) {
      this.fill = void 0 === DD.fill ? " " : DD.fill + "", this.align = void 0 === DD.align ? ">" : DD.align + "", this.sign = void 0 === DD.sign ? "-" : DD.sign + "", this.symbol = void 0 === DD.symbol ? "" : DD.symbol + "", this.zero = !!DD.zero, this.width = void 0 === DD.width ? void 0 : +DD.width, this.comma = !!DD.comma, this.precision = void 0 === DD.precision ? void 0 : +DD.precision, this.trim = !!DD.trim, this.type = void 0 === DD.type ? "" : DD.type + ""
    }

    function KJ(DD, JD) {
      if (!isFinite(DD) || 0 === DD) return null;
      var FD = (DD = JD ? DD.toExponential(JD - 1) : DD.toExponential()).indexOf("e"),
        kD = DD.slice(0, FD);
      return [kD.length > 1 ? kD[0] + kD.slice(2) : kD, +DD.slice(FD + 1)]
    }

    function EJ(DD) {
      return (DD = KJ(Math.abs(DD))) ? DD[1] : NaN
    }

    function YJ(DD, JD) {
      var FD = KJ(DD, JD);
      if (!FD) return DD + "";
      var kD = FD[0],
        sD = FD[1];
      return sD < 0 ? "0." + new Array(-sD).join("0") + kD : kD.length > sD + 1 ? kD.slice(0, sD + 1) + "." + kD.slice(sD + 1) : kD + new Array(sD - kD.length + 2).join("0")
    }
    iJ.prototype = mJ.prototype, mJ.prototype.toString = function() {
      return this.fill + this.align + this.sign + this.symbol + (this.zero ? "0" : "") + (void 0 === this.width ? "" : Math.max(1, 0 | this.width)) + (this.comma ? "," : "") + (void 0 === this.precision ? "" : "." + Math.max(0, 0 | this.precision)) + (this.trim ? "~" : "") + this.type
    };
    const MJ = {
      "%": (DD, JD) => (100 * DD).toFixed(JD),
      b: DD => Math.round(DD).toString(2),
      c: DD => DD + "",
      d: function(DD) {
        return Math.abs(DD = Math.round(DD)) >= 1e21 ? DD.toLocaleString("en").replace(/,/g, "") : DD.toString(10)
      },
      e: (DD, JD) => DD.toExponential(JD),
      f: (DD, JD) => DD.toFixed(JD),
      g: (DD, JD) => DD.toPrecision(JD),
      o: DD => Math.round(DD).toString(8),
      p: (DD, JD) => YJ(100 * DD, JD),
      r: YJ,
      s: function(DD, JD) {
        var FD = KJ(DD, JD);
        if (!FD) return VJ = void 0, DD.toPrecision(JD);
        var kD = FD[0],
          sD = FD[1],
          UD = sD - (VJ = 3 * Math.max(-8, Math.min(8, Math.floor(sD / 3)))) + 1,
          xD = kD.length;
        return UD === xD ? kD : UD > xD ? kD + new Array(UD - xD + 1).join("0") : UD > 0 ? kD.slice(0, UD) + "." + kD.slice(UD) : "0." + new Array(1 - UD).join("0") + KJ(DD, Math.max(0, JD + UD - 1))[0]
      },
      X: DD => Math.round(DD).toString(16).toUpperCase(),
      x: DD => Math.round(DD).toString(16)
    };

    function NJ(DD) {
      return DD
    }
    var aJ, RJ, HJ, oJ = Array.prototype.map,
      gJ = ["y", "z", "a", "f", "p", "n", "\xb5", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"];

    function vJ(DD) {
      var JD, FD, kD = void 0 === DD.grouping || void 0 === DD.thousands ? NJ : (JD = oJ.call(DD.grouping, Number), FD = DD.thousands + "", function(DD, kD) {
          for (var sD = DD.length, UD = [], xD = 0, dD = JD[0], uD = 0; sD > 0 && dD > 0 && (uD + dD + 1 > kD && (dD = Math.max(1, kD - uD)), UD.push(DD.substring(sD -= dD, sD + dD)), !((uD += dD + 1) > kD));) dD = JD[xD = (xD + 1) % JD.length];
          return UD.reverse().join(FD)
        }),
        sD = void 0 === DD.currency ? "" : DD.currency[0] + "",
        UD = void 0 === DD.currency ? "" : DD.currency[1] + "",
        xD = void 0 === DD.decimal ? "." : DD.decimal + "",
        dD = void 0 === DD.numerals ? NJ : function(DD) {
          return function(JD) {
            return JD.replace(/[0-9]/g, (function(JD) {
              return DD[+JD]
            }))
          }
        }(oJ.call(DD.numerals, String)),
        uD = void 0 === DD.percent ? "%" : DD.percent + "",
        pD = void 0 === DD.minus ? "\u2212" : DD.minus + "",
        zD = void 0 === DD.nan ? "NaN" : DD.nan + "";

      function jD(DD, JD) {
        var FD = (DD = iJ(DD)).fill,
          jD = DD.align,
          tD = DD.sign,
          eD = DD.symbol,
          yD = DD.zero,
          hD = DD.width,
          rD = DD.comma,
          GD = DD.precision,
          BD = DD.trim,
          LD = DD.type;
        "n" === LD ? (rD = !0, LD = "g") : MJ[LD] || (void 0 === GD && (GD = 12), BD = !0, LD = "g"), (yD || "0" === FD && "=" === jD) && (yD = !0, FD = "0", jD = "=");
        var SD = (JD && void 0 !== JD.prefix ? JD.prefix : "") + ("$" === eD ? sD : "#" === eD && /[boxX]/.test(LD) ? "0" + LD.toLowerCase() : ""),
          fD = ("$" === eD ? UD : /[%p]/.test(LD) ? uD : "") + (JD && void 0 !== JD.suffix ? JD.suffix : ""),
          nD = MJ[LD],
          qD = /[defgprs%]/.test(LD);

        function ID(DD) {
          var JD, sD, UD, uD = SD,
            eD = fD;
          if ("c" === LD) eD = nD(DD) + eD, DD = "";
          else {
            var ID = (DD = +DD) < 0 || 1 / DD < 0;
            if (DD = isNaN(DD) ? zD : nD(Math.abs(DD), GD), BD && (DD = function(DD) {
                DD: for (var JD, FD = DD.length, kD = 1, sD = -1; kD < FD; ++kD) switch (DD[kD]) {
                  case ".":
                    sD = JD = kD;
                    break;
                  case "0":
                    0 === sD && (sD = kD), JD = kD;
                    break;
                  default:
                    if (!+DD[kD]) break DD;
                    sD > 0 && (sD = 0)
                }
                return sD > 0 ? DD.slice(0, sD) + DD.slice(JD + 1) : DD
              }(DD)), ID && 0 === +DD && "+" !== tD && (ID = !1), uD = (ID ? "(" === tD ? tD : pD : "-" === tD || "(" === tD ? "" : tD) + uD, eD = ("s" !== LD || isNaN(DD) || void 0 === VJ ? "" : gJ[8 + VJ / 3]) + eD + (ID && "(" === tD ? ")" : ""), qD)
              for (JD = -1, sD = DD.length; ++JD < sD;)
                if (48 > (UD = DD.charCodeAt(JD)) || UD > 57) {
                  eD = (46 === UD ? xD + DD.slice(JD + 1) : DD.slice(JD)) + eD, DD = DD.slice(0, JD);
                  break
                }
          }
          rD && !yD && (DD = kD(DD, 1 / 0));
          var cD = uD.length + DD.length + eD.length,
            CD = cD < hD ? new Array(hD - cD + 1).join(FD) : "";
          switch (rD && yD && (DD = kD(CD + DD, CD.length ? hD - eD.length : 1 / 0), CD = ""), jD) {
            case "<":
              DD = uD + DD + eD + CD;
              break;
            case "=":
              DD = uD + CD + DD + eD;
              break;
            case "^":
              DD = CD.slice(0, cD = CD.length >> 1) + uD + DD + eD + CD.slice(cD);
              break;
            default:
              DD = CD + uD + DD + eD
          }
          return dD(DD)
        }
        return GD = void 0 === GD ? 6 : /[gprs]/.test(LD) ? Math.max(1, Math.min(21, GD)) : Math.max(0, Math.min(20, GD)), ID.toString = function() {
          return DD + ""
        }, ID
      }
      return {
        format: jD,
        formatPrefix: function(DD, JD) {
          var FD = 3 * Math.max(-8, Math.min(8, Math.floor(EJ(JD) / 3))),
            kD = Math.pow(10, -FD),
            sD = jD(((DD = iJ(DD)).type = "f", DD), {
              suffix: gJ[8 + FD / 3]
            });
          return function(DD) {
            return sD(kD * DD)
          }
        }
      }
    }

    function PJ(DD, JD, FD, kD) {
      var sD, UD = jD(DD, JD, FD);
      switch ((kD = iJ(null == kD ? ",f" : kD)).type) {
        case "s":
          var xD = Math.max(Math.abs(DD), Math.abs(JD));
          return null != kD.precision || isNaN(sD = function(DD, JD) {
            return Math.max(0, 3 * Math.max(-8, Math.min(8, Math.floor(EJ(JD) / 3))) - EJ(Math.abs(DD)))
          }(UD, xD)) || (kD.precision = sD), HJ(kD, xD);
        case "":
        case "e":
        case "g":
        case "p":
        case "r":
          null != kD.precision || isNaN(sD = function(DD, JD) {
            return DD = Math.abs(DD), JD = Math.abs(JD) - DD, Math.max(0, EJ(JD) - EJ(DD)) + 1
          }(UD, Math.max(Math.abs(DD), Math.abs(JD)))) || (kD.precision = sD - ("e" === kD.type));
          break;
        case "f":
        case "%":
          null != kD.precision || isNaN(sD = function(DD) {
            return Math.max(0, -EJ(Math.abs(DD)))
          }(UD)) || (kD.precision = sD - 2 * ("%" === kD.type))
      }
      return RJ(kD)
    }

    function lJ(DD) {
      var JD = DD.domain;
      return DD.ticks = function(DD) {
        var FD = JD();
        return pD(FD[0], FD[FD.length - 1], null == DD ? 10 : DD)
      }, DD.tickFormat = function(DD, FD) {
        var kD = JD();
        return PJ(kD[0], kD[kD.length - 1], null == DD ? 10 : DD, FD)
      }, DD.nice = function(FD) {
        null == FD && (FD = 10);
        var kD, sD, UD = JD(),
          xD = 0,
          dD = UD.length - 1,
          uD = UD[xD],
          pD = UD[dD],
          jD = 10;
        for (pD < uD && (sD = uD, uD = pD, pD = sD, sD = xD, xD = dD, dD = sD); jD-- > 0;) {
          if ((sD = zD(uD, pD, FD)) === kD) return UD[xD] = uD, UD[dD] = pD, JD(UD);
          if (sD > 0) uD = Math.floor(uD / sD) * sD, pD = Math.ceil(pD / sD) * sD;
          else {
            if (!(sD < 0)) break;
            uD = Math.ceil(uD * sD) / sD, pD = Math.floor(pD * sD) / sD
          }
          kD = sD
        }
        return DD
      }, DD
    }

    function OJ() {
      var DD = ZJ();
      return DD.copy = function() {
        return cJ(DD, OJ())
      }, bJ.h.apply(DD, arguments), lJ(DD)
    }

    function QJ(DD) {
      var JD;

      function FD(DD) {
        return null == DD || isNaN(DD = +DD) ? JD : DD
      }
      return FD.invert = FD, FD.domain = FD.range = function(JD) {
        return arguments.length ? (DD = Array.from(JD, LJ), FD) : DD.slice()
      }, FD.unknown = function(DD) {
        return arguments.length ? (JD = DD, FD) : JD
      }, FD.copy = function() {
        return QJ(DD).unknown(JD)
      }, DD = arguments.length ? Array.from(DD, LJ) : [0, 1], lJ(FD)
    }

    function XJ(DD, JD) {
      var FD, kD = 0,
        sD = (DD = DD.slice()).length - 1,
        UD = DD[kD],
        xD = DD[sD];
      return xD < UD && (FD = kD, kD = sD, sD = FD, FD = UD, UD = xD, xD = FD), DD[kD] = JD.floor(UD), DD[sD] = JD.ceil(xD), DD
    }

    function wJ(DD) {
      return Math.log(DD)
    }

    function WJ(DD) {
      return Math.exp(DD)
    }

    function AJ(DD) {
      return -Math.log(-DD)
    }

    function DF(DD) {
      return -Math.exp(-DD)
    }

    function JF(DD) {
      return isFinite(DD) ? +("1e" + DD) : DD < 0 ? 0 : DD
    }

    function FF(DD) {
      return (JD, FD) => -DD(-JD, FD)
    }

    function kF(DD) {
      const JD = DD(wJ, WJ),
        FD = JD.domain;
      let kD, sD, UD = 10;

      function xD() {
        return kD = function(DD) {
          return DD === Math.E ? Math.log : 10 === DD && Math.log10 || 2 === DD && Math.log2 || (DD = Math.log(DD), JD => Math.log(JD) / DD)
        }(UD), sD = function(DD) {
          return 10 === DD ? JF : DD === Math.E ? Math.exp : JD => Math.pow(DD, JD)
        }(UD), FD()[0] < 0 ? (kD = FF(kD), sD = FF(sD), DD(AJ, DF)) : DD(wJ, WJ), JD
      }
      return JD.base = function(DD) {
        return arguments.length ? (UD = +DD, xD()) : UD
      }, JD.domain = function(DD) {
        return arguments.length ? (FD(DD), xD()) : FD()
      }, JD.ticks = DD => {
        const JD = FD();
        let xD = JD[0],
          dD = JD[JD.length - 1];
        const uD = dD < xD;
        uD && ([xD, dD] = [dD, xD]);
        let zD, jD, tD = kD(xD),
          eD = kD(dD);
        const yD = null == DD ? 10 : +DD;
        let hD = [];
        if (!(UD % 1) && eD - tD < yD) {
          if (tD = Math.floor(tD), eD = Math.ceil(eD), xD > 0) {
            for (; tD <= eD; ++tD)
              for (zD = 1; zD < UD; ++zD)
                if (jD = tD < 0 ? zD / sD(-tD) : zD * sD(tD), !(jD < xD)) {
                  if (jD > dD) break;
                  hD.push(jD)
                }
          } else
            for (; tD <= eD; ++tD)
              for (zD = UD - 1; zD >= 1; --zD)
                if (jD = tD > 0 ? zD / sD(-tD) : zD * sD(tD), !(jD < xD)) {
                  if (jD > dD) break;
                  hD.push(jD)
                } 2 * hD.length < yD && (hD = pD(xD, dD, yD))
        } else hD = pD(tD, eD, Math.min(eD - tD, yD)).map(sD);
        return uD ? hD.reverse() : hD
      }, JD.tickFormat = (DD, FD) => {
        if (null == DD && (DD = 10), null == FD && (FD = 10 === UD ? "s" : ","), "function" !== typeof FD && (UD % 1 || null != (FD = iJ(FD)).precision || (FD.trim = !0), FD = RJ(FD)), DD === 1 / 0) return FD;
        const xD = Math.max(1, UD * DD / JD.ticks().length);
        return DD => {
          let JD = DD / sD(Math.round(kD(DD)));
          return JD * UD < UD - .5 && (JD *= UD), JD <= xD ? FD(DD) : ""
        }
      }, JD.nice = () => FD(XJ(FD(), {
        floor: DD => sD(Math.floor(kD(DD))),
        ceil: DD => sD(Math.ceil(kD(DD)))
      })), JD
    }

    function sF() {
      const DD = kF(CJ()).domain([1, 10]);
      return DD.copy = () => cJ(DD, sF()).base(DD.base()), bJ.h.apply(DD, arguments), DD
    }

    function UF(DD) {
      return function(JD) {
        return Math.sign(JD) * Math.log1p(Math.abs(JD / DD))
      }
    }

    function xF(DD) {
      return function(JD) {
        return Math.sign(JD) * Math.expm1(Math.abs(JD)) * DD
      }
    }

    function dF(DD) {
      var JD = 1,
        FD = DD(UF(JD), xF(JD));
      return FD.constant = function(FD) {
        return arguments.length ? DD(UF(JD = +FD), xF(JD)) : JD
      }, lJ(FD)
    }

    function uF() {
      var DD = dF(CJ());
      return DD.copy = function() {
        return cJ(DD, uF()).constant(DD.constant())
      }, bJ.h.apply(DD, arguments)
    }
    aJ = vJ({
      thousands: ",",
      grouping: [3],
      currency: ["$", ""]
    }), RJ = aJ.format, HJ = aJ.formatPrefix;
    var pF = FD(8882);

    function zF(DD) {
      return function(JD) {
        return JD < 0 ? -Math.pow(-JD, DD) : Math.pow(JD, DD)
      }
    }

    function jF(DD) {
      return DD < 0 ? -Math.sqrt(-DD) : Math.sqrt(DD)
    }

    function tF(DD) {
      return DD < 0 ? -DD * DD : DD * DD
    }

    function eF(DD) {
      var JD = DD(fJ, fJ),
        FD = 1;
      return JD.exponent = function(JD) {
        return arguments.length ? 1 === (FD = +JD) ? DD(fJ, fJ) : .5 === FD ? DD(jF, tF) : DD(zF(FD), zF(1 / FD)) : FD
      }, lJ(JD)
    }

    function yF() {
      var DD = eF(CJ());
      return DD.copy = function() {
        return cJ(DD, yF()).exponent(DD.exponent())
      }, bJ.h.apply(DD, arguments), DD
    }

    function hF() {
      return yF.apply(null, arguments).exponent(.5)
    }

    function rF(DD) {
      return Math.sign(DD) * DD * DD
    }

    function GF() {
      var DD, JD = ZJ(),
        FD = [0, 1],
        kD = !1;

      function sD(FD) {
        var sD = function(DD) {
          return Math.sign(DD) * Math.sqrt(Math.abs(DD))
        }(JD(FD));
        return isNaN(sD) ? DD : kD ? Math.round(sD) : sD
      }
      return sD.invert = function(DD) {
        return JD.invert(rF(DD))
      }, sD.domain = function(DD) {
        return arguments.length ? (JD.domain(DD), sD) : JD.domain()
      }, sD.range = function(DD) {
        return arguments.length ? (JD.range((FD = Array.from(DD, LJ)).map(rF)), sD) : FD.slice()
      }, sD.rangeRound = function(DD) {
        return sD.range(DD).round(!0)
      }, sD.round = function(DD) {
        return arguments.length ? (kD = !!DD, sD) : kD
      }, sD.clamp = function(DD) {
        return arguments.length ? (JD.clamp(DD), sD) : JD.clamp()
      }, sD.unknown = function(JD) {
        return arguments.length ? (DD = JD, sD) : DD
      }, sD.copy = function() {
        return GF(JD.domain(), FD).round(kD).clamp(JD.clamp()).unknown(DD)
      }, bJ.h.apply(sD, arguments), lJ(sD)
    }

    function BF(DD, JD) {
      let FD;
      if (void 0 === JD)
        for (const kD of DD) null != kD && (FD < kD || void 0 === FD && kD >= kD) && (FD = kD);
      else {
        let kD = -1;
        for (let sD of DD) null != (sD = JD(sD, ++kD, DD)) && (FD < sD || void 0 === FD && sD >= sD) && (FD = sD)
      }
      return FD
    }

    function LF(DD, JD) {
      let FD;
      if (void 0 === JD)
        for (const kD of DD) null != kD && (FD > kD || void 0 === FD && kD >= kD) && (FD = kD);
      else {
        let kD = -1;
        for (let sD of DD) null != (sD = JD(sD, ++kD, DD)) && (FD > sD || void 0 === FD && sD >= sD) && (FD = sD)
      }
      return FD
    }

    function SF() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : tD;
      if (DD === tD) return fF;
      if ("function" !== typeof DD) throw new TypeError("compare is not a function");
      return (JD, FD) => {
        const kD = DD(JD, FD);
        return kD || 0 === kD ? kD : (0 === DD(FD, FD)) - (0 === DD(JD, JD))
      }
    }

    function fF(DD, JD) {
      return (null == DD || !(DD >= DD)) - (null == JD || !(JD >= JD)) || (DD < JD ? -1 : DD > JD ? 1 : 0)
    }

    function nF(DD, JD) {
      let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1 / 0,
        sD = arguments.length > 4 ? arguments[4] : void 0;
      if (JD = Math.floor(JD), FD = Math.floor(Math.max(0, FD)), kD = Math.floor(Math.min(DD.length - 1, kD)), !(FD <= JD && JD <= kD)) return DD;
      for (sD = void 0 === sD ? fF : SF(sD); kD > FD;) {
        if (kD - FD > 600) {
          const UD = kD - FD + 1,
            xD = JD - FD + 1,
            dD = Math.log(UD),
            uD = .5 * Math.exp(2 * dD / 3),
            pD = .5 * Math.sqrt(dD * uD * (UD - uD) / UD) * (xD - UD / 2 < 0 ? -1 : 1);
          nF(DD, JD, Math.max(FD, Math.floor(JD - xD * uD / UD + pD)), Math.min(kD, Math.floor(JD + (UD - xD) * uD / UD + pD)), sD)
        }
        const UD = DD[JD];
        let xD = FD,
          dD = kD;
        for (qF(DD, FD, JD), sD(DD[kD], UD) > 0 && qF(DD, FD, kD); xD < dD;) {
          for (qF(DD, xD, dD), ++xD, --dD; sD(DD[xD], UD) < 0;) ++xD;
          for (; sD(DD[dD], UD) > 0;) --dD
        }
        0 === sD(DD[FD], UD) ? qF(DD, FD, dD) : (++dD, qF(DD, dD, kD)), dD <= JD && (FD = dD + 1), JD <= dD && (kD = dD - 1)
      }
      return DD
    }

    function qF(DD, JD, FD) {
      const kD = DD[JD];
      DD[JD] = DD[FD], DD[FD] = kD
    }

    function IF(DD, JD, FD) {
      if (DD = Float64Array.from(function*(DD, JD) {
          if (void 0 === JD)
            for (let FD of DD) null != FD && (FD = +FD) >= FD && (yield FD);
          else {
            let FD = -1;
            for (let kD of DD) null != (kD = JD(kD, ++FD, DD)) && (kD = +kD) >= kD && (yield kD)
          }
        }(DD, FD)), (kD = DD.length) && !isNaN(JD = +JD)) {
        if (JD <= 0 || kD < 2) return LF(DD);
        if (JD >= 1) return BF(DD);
        var kD, sD = (kD - 1) * JD,
          UD = Math.floor(sD),
          xD = BF(nF(DD, UD).subarray(0, UD + 1));
        return xD + (LF(DD.subarray(UD + 1)) - xD) * (sD - UD)
      }
    }

    function cF(DD, JD) {
      let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : rD;
      if ((kD = DD.length) && !isNaN(JD = +JD)) {
        if (JD <= 0 || kD < 2) return +FD(DD[0], 0, DD);
        if (JD >= 1) return +FD(DD[kD - 1], kD - 1, DD);
        var kD, sD = (kD - 1) * JD,
          UD = Math.floor(sD),
          xD = +FD(DD[UD], UD, DD);
        return xD + (+FD(DD[UD + 1], UD + 1, DD) - xD) * (sD - UD)
      }
    }

    function CF() {
      var DD, JD = [],
        FD = [],
        kD = [];

      function sD() {
        var DD = 0,
          sD = Math.max(1, FD.length);
        for (kD = new Array(sD - 1); ++DD < sD;) kD[DD - 1] = cF(JD, DD / sD);
        return UD
      }

      function UD(JD) {
        return null == JD || isNaN(JD = +JD) ? DD : FD[LD(kD, JD)]
      }
      return UD.invertExtent = function(DD) {
        var sD = FD.indexOf(DD);
        return sD < 0 ? [NaN, NaN] : [sD > 0 ? kD[sD - 1] : JD[0], sD < kD.length ? kD[sD] : JD[JD.length - 1]]
      }, UD.domain = function(DD) {
        if (!arguments.length) return JD.slice();
        JD = [];
        for (let FD of DD) null == FD || isNaN(FD = +FD) || JD.push(FD);
        return JD.sort(tD), sD()
      }, UD.range = function(DD) {
        return arguments.length ? (FD = Array.from(DD), sD()) : FD.slice()
      }, UD.unknown = function(JD) {
        return arguments.length ? (DD = JD, UD) : DD
      }, UD.quantiles = function() {
        return kD.slice()
      }, UD.copy = function() {
        return CF().domain(JD).range(FD).unknown(DD)
      }, bJ.h.apply(UD, arguments)
    }

    function ZF() {
      var DD, JD = 0,
        FD = 1,
        kD = 1,
        sD = [.5],
        UD = [0, 1];

      function xD(JD) {
        return null != JD && JD <= JD ? UD[LD(sD, JD, 0, kD)] : DD
      }

      function dD() {
        var DD = -1;
        for (sD = new Array(kD); ++DD < kD;) sD[DD] = ((DD + 1) * FD - (DD - kD) * JD) / (kD + 1);
        return xD
      }
      return xD.domain = function(DD) {
        return arguments.length ? ([JD, FD] = DD, JD = +JD, FD = +FD, dD()) : [JD, FD]
      }, xD.range = function(DD) {
        return arguments.length ? (kD = (UD = Array.from(DD)).length - 1, dD()) : UD.slice()
      }, xD.invertExtent = function(DD) {
        var xD = UD.indexOf(DD);
        return xD < 0 ? [NaN, NaN] : xD < 1 ? [JD, sD[0]] : xD >= kD ? [sD[kD - 1], FD] : [sD[xD - 1], sD[xD]]
      }, xD.unknown = function(JD) {
        return arguments.length ? (DD = JD, xD) : xD
      }, xD.thresholds = function() {
        return sD.slice()
      }, xD.copy = function() {
        return ZF().domain([JD, FD]).range(UD).unknown(DD)
      }, bJ.h.apply(lJ(xD), arguments)
    }

    function VF() {
      var DD, JD = [.5],
        FD = [0, 1],
        kD = 1;

      function sD(sD) {
        return null != sD && sD <= sD ? FD[LD(JD, sD, 0, kD)] : DD
      }
      return sD.domain = function(DD) {
        return arguments.length ? (JD = Array.from(DD), kD = Math.min(JD.length, FD.length - 1), sD) : JD.slice()
      }, sD.range = function(DD) {
        return arguments.length ? (FD = Array.from(DD), kD = Math.min(JD.length, FD.length - 1), sD) : FD.slice()
      }, sD.invertExtent = function(DD) {
        var kD = FD.indexOf(DD);
        return [JD[kD - 1], JD[kD]]
      }, sD.unknown = function(JD) {
        return arguments.length ? (DD = JD, sD) : DD
      }, sD.copy = function() {
        return VF().domain(JD).range(FD).unknown(DD)
      }, bJ.h.apply(sD, arguments)
    }
    const bF = 1e3,
      TF = 6e4,
      iF = 36e5,
      mF = 864e5,
      KF = 6048e5,
      EF = 2592e6,
      YF = 31536e6,
      MF = new Date,
      NF = new Date;

    function aF(DD, JD, FD, kD) {
      function sD(JD) {
        return DD(JD = 0 === arguments.length ? new Date : new Date(+JD)), JD
      }
      return sD.floor = JD => (DD(JD = new Date(+JD)), JD), sD.ceil = FD => (DD(FD = new Date(FD - 1)), JD(FD, 1), DD(FD), FD), sD.round = DD => {
        const JD = sD(DD),
          FD = sD.ceil(DD);
        return DD - JD < FD - DD ? JD : FD
      }, sD.offset = (DD, FD) => (JD(DD = new Date(+DD), null == FD ? 1 : Math.floor(FD)), DD), sD.range = (FD, kD, UD) => {
        const xD = [];
        if (FD = sD.ceil(FD), UD = null == UD ? 1 : Math.floor(UD), !(FD < kD) || !(UD > 0)) return xD;
        let dD;
        do {
          xD.push(dD = new Date(+FD)), JD(FD, UD), DD(FD)
        } while (dD < FD && FD < kD);
        return xD
      }, sD.filter = FD => aF((JD => {
        if (JD >= JD)
          for (; DD(JD), !FD(JD);) JD.setTime(JD - 1)
      }), ((DD, kD) => {
        if (DD >= DD)
          if (kD < 0)
            for (; ++kD <= 0;)
              for (; JD(DD, -1), !FD(DD););
          else
            for (; --kD >= 0;)
              for (; JD(DD, 1), !FD(DD););
      })), FD && (sD.count = (JD, kD) => (MF.setTime(+JD), NF.setTime(+kD), DD(MF), DD(NF), Math.floor(FD(MF, NF))), sD.every = DD => (DD = Math.floor(DD), isFinite(DD) && DD > 0 ? DD > 1 ? sD.filter(kD ? JD => kD(JD) % DD === 0 : JD => sD.count(0, JD) % DD === 0) : sD : null)), sD
    }
    const RF = aF((() => {}), ((DD, JD) => {
      DD.setTime(+DD + JD)
    }), ((DD, JD) => JD - DD));
    RF.every = DD => (DD = Math.floor(DD), isFinite(DD) && DD > 0 ? DD > 1 ? aF((JD => {
      JD.setTime(Math.floor(JD / DD) * DD)
    }), ((JD, FD) => {
      JD.setTime(+JD + FD * DD)
    }), ((JD, FD) => (FD - JD) / DD)) : RF : null);
    RF.range;
    const HF = aF((DD => {
        DD.setTime(DD - DD.getMilliseconds())
      }), ((DD, JD) => {
        DD.setTime(+DD + JD * bF)
      }), ((DD, JD) => (JD - DD) / bF), (DD => DD.getUTCSeconds())),
      oF = (HF.range, aF((DD => {
        DD.setTime(DD - DD.getMilliseconds() - DD.getSeconds() * bF)
      }), ((DD, JD) => {
        DD.setTime(+DD + JD * TF)
      }), ((DD, JD) => (JD - DD) / TF), (DD => DD.getMinutes()))),
      gF = (oF.range, aF((DD => {
        DD.setUTCSeconds(0, 0)
      }), ((DD, JD) => {
        DD.setTime(+DD + JD * TF)
      }), ((DD, JD) => (JD - DD) / TF), (DD => DD.getUTCMinutes()))),
      vF = (gF.range, aF((DD => {
        DD.setTime(DD - DD.getMilliseconds() - DD.getSeconds() * bF - DD.getMinutes() * TF)
      }), ((DD, JD) => {
        DD.setTime(+DD + JD * iF)
      }), ((DD, JD) => (JD - DD) / iF), (DD => DD.getHours()))),
      PF = (vF.range, aF((DD => {
        DD.setUTCMinutes(0, 0, 0)
      }), ((DD, JD) => {
        DD.setTime(+DD + JD * iF)
      }), ((DD, JD) => (JD - DD) / iF), (DD => DD.getUTCHours()))),
      lF = (PF.range, aF((DD => DD.setHours(0, 0, 0, 0)), ((DD, JD) => DD.setDate(DD.getDate() + JD)), ((DD, JD) => (JD - DD - (JD.getTimezoneOffset() - DD.getTimezoneOffset()) * TF) / mF), (DD => DD.getDate() - 1))),
      OF = (lF.range, aF((DD => {
        DD.setUTCHours(0, 0, 0, 0)
      }), ((DD, JD) => {
        DD.setUTCDate(DD.getUTCDate() + JD)
      }), ((DD, JD) => (JD - DD) / mF), (DD => DD.getUTCDate() - 1))),
      QF = (OF.range, aF((DD => {
        DD.setUTCHours(0, 0, 0, 0)
      }), ((DD, JD) => {
        DD.setUTCDate(DD.getUTCDate() + JD)
      }), ((DD, JD) => (JD - DD) / mF), (DD => Math.floor(DD / mF))));
    QF.range;

    function XF(DD) {
      return aF((JD => {
        JD.setDate(JD.getDate() - (JD.getDay() + 7 - DD) % 7), JD.setHours(0, 0, 0, 0)
      }), ((DD, JD) => {
        DD.setDate(DD.getDate() + 7 * JD)
      }), ((DD, JD) => (JD - DD - (JD.getTimezoneOffset() - DD.getTimezoneOffset()) * TF) / KF))
    }
    const wF = XF(0),
      WF = XF(1),
      AF = XF(2),
      Dk = XF(3),
      Jk = XF(4),
      Fk = XF(5),
      kk = XF(6);
    wF.range, WF.range, AF.range, Dk.range, Jk.range, Fk.range, kk.range;

    function sk(DD) {
      return aF((JD => {
        JD.setUTCDate(JD.getUTCDate() - (JD.getUTCDay() + 7 - DD) % 7), JD.setUTCHours(0, 0, 0, 0)
      }), ((DD, JD) => {
        DD.setUTCDate(DD.getUTCDate() + 7 * JD)
      }), ((DD, JD) => (JD - DD) / KF))
    }
    const Uk = sk(0),
      xk = sk(1),
      dk = sk(2),
      uk = sk(3),
      pk = sk(4),
      zk = sk(5),
      jk = sk(6),
      tk = (Uk.range, xk.range, dk.range, uk.range, pk.range, zk.range, jk.range, aF((DD => {
        DD.setDate(1), DD.setHours(0, 0, 0, 0)
      }), ((DD, JD) => {
        DD.setMonth(DD.getMonth() + JD)
      }), ((DD, JD) => JD.getMonth() - DD.getMonth() + 12 * (JD.getFullYear() - DD.getFullYear())), (DD => DD.getMonth()))),
      ek = (tk.range, aF((DD => {
        DD.setUTCDate(1), DD.setUTCHours(0, 0, 0, 0)
      }), ((DD, JD) => {
        DD.setUTCMonth(DD.getUTCMonth() + JD)
      }), ((DD, JD) => JD.getUTCMonth() - DD.getUTCMonth() + 12 * (JD.getUTCFullYear() - DD.getUTCFullYear())), (DD => DD.getUTCMonth()))),
      yk = (ek.range, aF((DD => {
        DD.setMonth(0, 1), DD.setHours(0, 0, 0, 0)
      }), ((DD, JD) => {
        DD.setFullYear(DD.getFullYear() + JD)
      }), ((DD, JD) => JD.getFullYear() - DD.getFullYear()), (DD => DD.getFullYear())));
    yk.every = DD => isFinite(DD = Math.floor(DD)) && DD > 0 ? aF((JD => {
      JD.setFullYear(Math.floor(JD.getFullYear() / DD) * DD), JD.setMonth(0, 1), JD.setHours(0, 0, 0, 0)
    }), ((JD, FD) => {
      JD.setFullYear(JD.getFullYear() + FD * DD)
    })) : null;
    yk.range;
    const hk = aF((DD => {
      DD.setUTCMonth(0, 1), DD.setUTCHours(0, 0, 0, 0)
    }), ((DD, JD) => {
      DD.setUTCFullYear(DD.getUTCFullYear() + JD)
    }), ((DD, JD) => JD.getUTCFullYear() - DD.getUTCFullYear()), (DD => DD.getUTCFullYear()));
    hk.every = DD => isFinite(DD = Math.floor(DD)) && DD > 0 ? aF((JD => {
      JD.setUTCFullYear(Math.floor(JD.getUTCFullYear() / DD) * DD), JD.setUTCMonth(0, 1), JD.setUTCHours(0, 0, 0, 0)
    }), ((JD, FD) => {
      JD.setUTCFullYear(JD.getUTCFullYear() + FD * DD)
    })) : null;
    hk.range;

    function rk(DD, JD, FD, kD, sD, UD) {
      const xD = [
        [HF, 1, bF],
        [HF, 5, 5e3],
        [HF, 15, 15e3],
        [HF, 30, 3e4],
        [UD, 1, TF],
        [UD, 5, 3e5],
        [UD, 15, 9e5],
        [UD, 30, 18e5],
        [sD, 1, iF],
        [sD, 3, 108e5],
        [sD, 6, 216e5],
        [sD, 12, 432e5],
        [kD, 1, mF],
        [kD, 2, 1728e5],
        [FD, 1, KF],
        [JD, 1, EF],
        [JD, 3, 7776e6],
        [DD, 1, YF]
      ];

      function dD(JD, FD, kD) {
        const sD = Math.abs(FD - JD) / kD,
          UD = yD((DD => {
            let [, , JD] = DD;
            return JD
          })).right(xD, sD);
        if (UD === xD.length) return DD.every(jD(JD / YF, FD / YF, kD));
        if (0 === UD) return RF.every(Math.max(jD(JD, FD, kD), 1));
        const [dD, uD] = xD[sD / xD[UD - 1][2] < xD[UD][2] / sD ? UD - 1 : UD];
        return dD.every(uD)
      }
      return [function(DD, JD, FD) {
        const kD = JD < DD;
        kD && ([DD, JD] = [JD, DD]);
        const sD = FD && "function" === typeof FD.range ? FD : dD(DD, JD, FD),
          UD = sD ? sD.range(DD, +JD + 1) : [];
        return kD ? UD.reverse() : UD
      }, dD]
    }
    const [Gk, Bk] = rk(hk, ek, Uk, QF, PF, gF), [Lk, Sk] = rk(yk, tk, wF, lF, vF, oF);

    function fk(DD) {
      if (0 <= DD.y && DD.y < 100) {
        var JD = new Date(-1, DD.m, DD.d, DD.H, DD.M, DD.S, DD.L);
        return JD.setFullYear(DD.y), JD
      }
      return new Date(DD.y, DD.m, DD.d, DD.H, DD.M, DD.S, DD.L)
    }

    function nk(DD) {
      if (0 <= DD.y && DD.y < 100) {
        var JD = new Date(Date.UTC(-1, DD.m, DD.d, DD.H, DD.M, DD.S, DD.L));
        return JD.setUTCFullYear(DD.y), JD
      }
      return new Date(Date.UTC(DD.y, DD.m, DD.d, DD.H, DD.M, DD.S, DD.L))
    }

    function qk(DD, JD, FD) {
      return {
        y: DD,
        m: JD,
        d: FD,
        H: 0,
        M: 0,
        S: 0,
        L: 0
      }
    }
    var Ik, ck, Ck, Zk = {
        "-": "",
        _: " ",
        0: "0"
      },
      Vk = /^\s*\d+/,
      bk = /^%/,
      Tk = /[\\^$*+?|[\]().{}]/g;

    function ik(DD, JD, FD) {
      var kD = DD < 0 ? "-" : "",
        sD = (kD ? -DD : DD) + "",
        UD = sD.length;
      return kD + (UD < FD ? new Array(FD - UD + 1).join(JD) + sD : sD)
    }

    function mk(DD) {
      return DD.replace(Tk, "\\$&")
    }

    function Kk(DD) {
      return new RegExp("^(?:" + DD.map(mk).join("|") + ")", "i")
    }

    function Ek(DD) {
      return new Map(DD.map(((DD, JD) => [DD.toLowerCase(), JD])))
    }

    function Yk(DD, JD, FD) {
      var kD = Vk.exec(JD.slice(FD, FD + 1));
      return kD ? (DD.w = +kD[0], FD + kD[0].length) : -1
    }

    function Mk(DD, JD, FD) {
      var kD = Vk.exec(JD.slice(FD, FD + 1));
      return kD ? (DD.u = +kD[0], FD + kD[0].length) : -1
    }

    function Nk(DD, JD, FD) {
      var kD = Vk.exec(JD.slice(FD, FD + 2));
      return kD ? (DD.U = +kD[0], FD + kD[0].length) : -1
    }

    function ak(DD, JD, FD) {
      var kD = Vk.exec(JD.slice(FD, FD + 2));
      return kD ? (DD.V = +kD[0], FD + kD[0].length) : -1
    }

    function Rk(DD, JD, FD) {
      var kD = Vk.exec(JD.slice(FD, FD + 2));
      return kD ? (DD.W = +kD[0], FD + kD[0].length) : -1
    }

    function Hk(DD, JD, FD) {
      var kD = Vk.exec(JD.slice(FD, FD + 4));
      return kD ? (DD.y = +kD[0], FD + kD[0].length) : -1
    }

    function gk(DD, JD, FD) {
      var kD = Vk.exec(JD.slice(FD, FD + 2));
      return kD ? (DD.y = +kD[0] + (+kD[0] > 68 ? 1900 : 2e3), FD + kD[0].length) : -1
    }

    function vk(DD, JD, FD) {
      var kD = /^(Z)|([+-]\d\d)(?::?(\d\d))?/.exec(JD.slice(FD, FD + 6));
      return kD ? (DD.Z = kD[1] ? 0 : -(kD[2] + (kD[3] || "00")), FD + kD[0].length) : -1
    }

    function Pk(DD, JD, FD) {
      var kD = Vk.exec(JD.slice(FD, FD + 1));
      return kD ? (DD.q = 3 * kD[0] - 3, FD + kD[0].length) : -1
    }

    function lk(DD, JD, FD) {
      var kD = Vk.exec(JD.slice(FD, FD + 2));
      return kD ? (DD.m = kD[0] - 1, FD + kD[0].length) : -1
    }

    function Ok(DD, JD, FD) {
      var kD = Vk.exec(JD.slice(FD, FD + 2));
      return kD ? (DD.d = +kD[0], FD + kD[0].length) : -1
    }

    function Qk(DD, JD, FD) {
      var kD = Vk.exec(JD.slice(FD, FD + 3));
      return kD ? (DD.m = 0, DD.d = +kD[0], FD + kD[0].length) : -1
    }

    function Xk(DD, JD, FD) {
      var kD = Vk.exec(JD.slice(FD, FD + 2));
      return kD ? (DD.H = +kD[0], FD + kD[0].length) : -1
    }

    function wk(DD, JD, FD) {
      var kD = Vk.exec(JD.slice(FD, FD + 2));
      return kD ? (DD.M = +kD[0], FD + kD[0].length) : -1
    }

    function Wk(DD, JD, FD) {
      var kD = Vk.exec(JD.slice(FD, FD + 2));
      return kD ? (DD.S = +kD[0], FD + kD[0].length) : -1
    }

    function Ak(DD, JD, FD) {
      var kD = Vk.exec(JD.slice(FD, FD + 3));
      return kD ? (DD.L = +kD[0], FD + kD[0].length) : -1
    }

    function Ds(DD, JD, FD) {
      var kD = Vk.exec(JD.slice(FD, FD + 6));
      return kD ? (DD.L = Math.floor(kD[0] / 1e3), FD + kD[0].length) : -1
    }

    function Fs(DD, JD, FD) {
      var kD = bk.exec(JD.slice(FD, FD + 1));
      return kD ? FD + kD[0].length : -1
    }

    function ks(DD, JD, FD) {
      var kD = Vk.exec(JD.slice(FD));
      return kD ? (DD.Q = +kD[0], FD + kD[0].length) : -1
    }

    function ss(DD, JD, FD) {
      var kD = Vk.exec(JD.slice(FD));
      return kD ? (DD.s = +kD[0], FD + kD[0].length) : -1
    }

    function Us(DD, JD) {
      return ik(DD.getDate(), JD, 2)
    }

    function xs(DD, JD) {
      return ik(DD.getHours(), JD, 2)
    }

    function ds(DD, JD) {
      return ik(DD.getHours() % 12 || 12, JD, 2)
    }

    function us(DD, JD) {
      return ik(1 + lF.count(yk(DD), DD), JD, 3)
    }

    function ps(DD, JD) {
      return ik(DD.getMilliseconds(), JD, 3)
    }

    function zs(DD, JD) {
      return ps(DD, JD) + "000"
    }

    function ts(DD, JD) {
      return ik(DD.getMonth() + 1, JD, 2)
    }

    function es(DD, JD) {
      return ik(DD.getMinutes(), JD, 2)
    }

    function ys(DD, JD) {
      return ik(DD.getSeconds(), JD, 2)
    }

    function hs(DD) {
      var JD = DD.getDay();
      return 0 === JD ? 7 : JD
    }

    function rs(DD, JD) {
      return ik(wF.count(yk(DD) - 1, DD), JD, 2)
    }

    function Gs(DD) {
      var JD = DD.getDay();
      return JD >= 4 || 0 === JD ? Jk(DD) : Jk.ceil(DD)
    }

    function Bs(DD, JD) {
      return DD = Gs(DD), ik(Jk.count(yk(DD), DD) + (4 === yk(DD).getDay()), JD, 2)
    }

    function Ls(DD) {
      return DD.getDay()
    }

    function Ss(DD, JD) {
      return ik(WF.count(yk(DD) - 1, DD), JD, 2)
    }

    function fs(DD, JD) {
      return ik(DD.getFullYear() % 100, JD, 2)
    }

    function ns(DD, JD) {
      return ik((DD = Gs(DD)).getFullYear() % 100, JD, 2)
    }

    function qs(DD, JD) {
      return ik(DD.getFullYear() % 1e4, JD, 4)
    }

    function Is(DD, JD) {
      var FD = DD.getDay();
      return ik((DD = FD >= 4 || 0 === FD ? Jk(DD) : Jk.ceil(DD)).getFullYear() % 1e4, JD, 4)
    }

    function cs(DD) {
      var JD = DD.getTimezoneOffset();
      return (JD > 0 ? "-" : (JD *= -1, "+")) + ik(JD / 60 | 0, "0", 2) + ik(JD % 60, "0", 2)
    }

    function Cs(DD, JD) {
      return ik(DD.getUTCDate(), JD, 2)
    }

    function Zs(DD, JD) {
      return ik(DD.getUTCHours(), JD, 2)
    }

    function Vs(DD, JD) {
      return ik(DD.getUTCHours() % 12 || 12, JD, 2)
    }

    function bs(DD, JD) {
      return ik(1 + OF.count(hk(DD), DD), JD, 3)
    }

    function Ts(DD, JD) {
      return ik(DD.getUTCMilliseconds(), JD, 3)
    }

    function is(DD, JD) {
      return Ts(DD, JD) + "000"
    }

    function ms(DD, JD) {
      return ik(DD.getUTCMonth() + 1, JD, 2)
    }

    function Ks(DD, JD) {
      return ik(DD.getUTCMinutes(), JD, 2)
    }

    function Es(DD, JD) {
      return ik(DD.getUTCSeconds(), JD, 2)
    }

    function Ys(DD) {
      var JD = DD.getUTCDay();
      return 0 === JD ? 7 : JD
    }

    function Ms(DD, JD) {
      return ik(Uk.count(hk(DD) - 1, DD), JD, 2)
    }

    function Ns(DD) {
      var JD = DD.getUTCDay();
      return JD >= 4 || 0 === JD ? pk(DD) : pk.ceil(DD)
    }

    function as(DD, JD) {
      return DD = Ns(DD), ik(pk.count(hk(DD), DD) + (4 === hk(DD).getUTCDay()), JD, 2)
    }

    function Rs(DD) {
      return DD.getUTCDay()
    }

    function Hs(DD, JD) {
      return ik(xk.count(hk(DD) - 1, DD), JD, 2)
    }

    function os(DD, JD) {
      return ik(DD.getUTCFullYear() % 100, JD, 2)
    }

    function gs(DD, JD) {
      return ik((DD = Ns(DD)).getUTCFullYear() % 100, JD, 2)
    }

    function vs(DD, JD) {
      return ik(DD.getUTCFullYear() % 1e4, JD, 4)
    }

    function Ps(DD, JD) {
      var FD = DD.getUTCDay();
      return ik((DD = FD >= 4 || 0 === FD ? pk(DD) : pk.ceil(DD)).getUTCFullYear() % 1e4, JD, 4)
    }

    function ls() {
      return "+0000"
    }

    function Os() {
      return "%"
    }

    function Qs(DD) {
      return +DD
    }

    function Xs(DD) {
      return Math.floor(+DD / 1e3)
    }

    function ws(DD) {
      return new Date(DD)
    }

    function Ws(DD) {
      return DD instanceof Date ? +DD : +new Date(+DD)
    }

    function As(DD, JD, FD, kD, sD, UD, xD, dD, uD, pD) {
      var zD = ZJ(),
        jD = zD.invert,
        tD = zD.domain,
        eD = pD(".%L"),
        yD = pD(":%S"),
        hD = pD("%I:%M"),
        rD = pD("%I %p"),
        GD = pD("%a %d"),
        BD = pD("%b %d"),
        LD = pD("%B"),
        SD = pD("%Y");

      function fD(DD) {
        return (uD(DD) < DD ? eD : dD(DD) < DD ? yD : xD(DD) < DD ? hD : UD(DD) < DD ? rD : kD(DD) < DD ? sD(DD) < DD ? GD : BD : FD(DD) < DD ? LD : SD)(DD)
      }
      return zD.invert = function(DD) {
        return new Date(jD(DD))
      }, zD.domain = function(DD) {
        return arguments.length ? tD(Array.from(DD, Ws)) : tD().map(ws)
      }, zD.ticks = function(JD) {
        var FD = tD();
        return DD(FD[0], FD[FD.length - 1], null == JD ? 10 : JD)
      }, zD.tickFormat = function(DD, JD) {
        return null == JD ? fD : pD(JD)
      }, zD.nice = function(DD) {
        var FD = tD();
        return DD && "function" === typeof DD.range || (DD = JD(FD[0], FD[FD.length - 1], null == DD ? 10 : DD)), DD ? tD(XJ(FD, DD)) : zD
      }, zD.copy = function() {
        return cJ(zD, As(DD, JD, FD, kD, sD, UD, xD, dD, uD, pD))
      }, zD
    }

    function DU() {
      return bJ.h.apply(As(Lk, Sk, yk, tk, wF, lF, vF, oF, HF, ck).domain([new Date(2e3, 0, 1), new Date(2e3, 0, 2)]), arguments)
    }

    function JU() {
      return bJ.h.apply(As(Gk, Bk, hk, ek, Uk, OF, PF, gF, HF, Ck).domain([Date.UTC(2e3, 0, 1), Date.UTC(2e3, 0, 2)]), arguments)
    }

    function FU() {
      var DD, JD, FD, kD, sD, UD = 0,
        xD = 1,
        dD = fJ,
        uD = !1;

      function pD(JD) {
        return null == JD || isNaN(JD = +JD) ? sD : dD(0 === FD ? .5 : (JD = (kD(JD) - DD) * FD, uD ? Math.max(0, Math.min(1, JD)) : JD))
      }

      function zD(DD) {
        return function(JD) {
          var FD, kD;
          return arguments.length ? ([FD, kD] = JD, dD = DD(FD, kD), pD) : [dD(0), dD(1)]
        }
      }
      return pD.domain = function(sD) {
          return arguments.length ? ([UD, xD] = sD, DD = kD(UD = +UD), JD = kD(xD = +xD), FD = DD === JD ? 0 : 1 / (JD - DD), pD) : [UD, xD]
        }, pD.clamp = function(DD) {
          return arguments.length ? (uD = !!DD, pD) : uD
        }, pD.interpolator = function(DD) {
          return arguments.length ? (dD = DD, pD) : dD
        }, pD.range = zD(GJ), pD.rangeRound = zD(BJ), pD.unknown = function(DD) {
          return arguments.length ? (sD = DD, pD) : sD
        },
        function(sD) {
          return kD = sD, DD = sD(UD), JD = sD(xD), FD = DD === JD ? 0 : 1 / (JD - DD), pD
        }
    }

    function kU(DD, JD) {
      return JD.domain(DD.domain()).interpolator(DD.interpolator()).clamp(DD.clamp()).unknown(DD.unknown())
    }

    function sU() {
      var DD = lJ(FU()(fJ));
      return DD.copy = function() {
        return kU(DD, sU())
      }, bJ.d.apply(DD, arguments)
    }

    function UU() {
      var DD = kF(FU()).domain([1, 10]);
      return DD.copy = function() {
        return kU(DD, UU()).base(DD.base())
      }, bJ.d.apply(DD, arguments)
    }

    function xU() {
      var DD = dF(FU());
      return DD.copy = function() {
        return kU(DD, xU()).constant(DD.constant())
      }, bJ.d.apply(DD, arguments)
    }

    function dU() {
      var DD = eF(FU());
      return DD.copy = function() {
        return kU(DD, dU()).exponent(DD.exponent())
      }, bJ.d.apply(DD, arguments)
    }

    function uU() {
      return dU.apply(null, arguments).exponent(.5)
    }

    function pU() {
      var DD = [],
        JD = fJ;

      function FD(FD) {
        if (null != FD && !isNaN(FD = +FD)) return JD((LD(DD, FD, 1) - 1) / (DD.length - 1))
      }
      return FD.domain = function(JD) {
        if (!arguments.length) return DD.slice();
        DD = [];
        for (let FD of JD) null == FD || isNaN(FD = +FD) || DD.push(FD);
        return DD.sort(tD), FD
      }, FD.interpolator = function(DD) {
        return arguments.length ? (JD = DD, FD) : JD
      }, FD.range = function() {
        return DD.map(((FD, kD) => JD(kD / (DD.length - 1))))
      }, FD.quantiles = function(JD) {
        return Array.from({
          length: JD + 1
        }, ((FD, kD) => IF(DD, kD / JD)))
      }, FD.copy = function() {
        return pU(JD).domain(DD)
      }, bJ.d.apply(FD, arguments)
    }

    function zU() {
      var DD, JD, FD, kD, sD, UD, xD, dD = 0,
        uD = .5,
        pD = 1,
        zD = 1,
        jD = fJ,
        tD = !1;

      function eD(DD) {
        return isNaN(DD = +DD) ? xD : (DD = .5 + ((DD = +UD(DD)) - JD) * (zD * DD < zD * JD ? kD : sD), jD(tD ? Math.max(0, Math.min(1, DD)) : DD))
      }

      function yD(DD) {
        return function(JD) {
          var FD, kD, sD;
          return arguments.length ? ([FD, kD, sD] = JD, jD = function(DD, JD) {
            void 0 === JD && (JD = DD, DD = GJ);
            for (var FD = 0, kD = JD.length - 1, sD = JD[0], UD = new Array(kD < 0 ? 0 : kD); FD < kD;) UD[FD] = DD(sD, sD = JD[++FD]);
            return function(DD) {
              var JD = Math.max(0, Math.min(kD - 1, Math.floor(DD *= kD)));
              return UD[JD](DD - JD)
            }
          }(DD, [FD, kD, sD]), eD) : [jD(0), jD(.5), jD(1)]
        }
      }
      return eD.domain = function(xD) {
          return arguments.length ? ([dD, uD, pD] = xD, DD = UD(dD = +dD), JD = UD(uD = +uD), FD = UD(pD = +pD), kD = DD === JD ? 0 : .5 / (JD - DD), sD = JD === FD ? 0 : .5 / (FD - JD), zD = JD < DD ? -1 : 1, eD) : [dD, uD, pD]
        }, eD.clamp = function(DD) {
          return arguments.length ? (tD = !!DD, eD) : tD
        }, eD.interpolator = function(DD) {
          return arguments.length ? (jD = DD, eD) : jD
        }, eD.range = yD(GJ), eD.rangeRound = yD(BJ), eD.unknown = function(DD) {
          return arguments.length ? (xD = DD, eD) : xD
        },
        function(xD) {
          return UD = xD, DD = xD(dD), JD = xD(uD), FD = xD(pD), kD = DD === JD ? 0 : .5 / (JD - DD), sD = JD === FD ? 0 : .5 / (FD - JD), zD = JD < DD ? -1 : 1, eD
        }
    }

    function jU() {
      var DD = lJ(zU()(fJ));
      return DD.copy = function() {
        return kU(DD, jU())
      }, bJ.d.apply(DD, arguments)
    }

    function tU() {
      var DD = kF(zU()).domain([.1, 1, 10]);
      return DD.copy = function() {
        return kU(DD, tU()).base(DD.base())
      }, bJ.d.apply(DD, arguments)
    }

    function eU() {
      var DD = dF(zU());
      return DD.copy = function() {
        return kU(DD, eU()).constant(DD.constant())
      }, bJ.d.apply(DD, arguments)
    }

    function yU() {
      var DD = eF(zU());
      return DD.copy = function() {
        return kU(DD, yU()).exponent(DD.exponent())
      }, bJ.d.apply(DD, arguments)
    }

    function hU() {
      return yU.apply(null, arguments).exponent(.5)
    }

    function rU(DD, JD) {
      if ((sD = DD.length) > 1)
        for (var FD, kD, sD, UD = 1, xD = DD[JD[0]], dD = xD.length; UD < sD; ++UD)
          for (kD = xD, xD = DD[JD[UD]], FD = 0; FD < dD; ++FD) xD[FD][1] += xD[FD][0] = isNaN(kD[FD][1]) ? kD[FD][0] : kD[FD][1]
    }! function(DD) {
      Ik = function(DD) {
        var JD = DD.dateTime,
          FD = DD.date,
          kD = DD.time,
          sD = DD.periods,
          UD = DD.days,
          xD = DD.shortDays,
          dD = DD.months,
          uD = DD.shortMonths,
          pD = Kk(sD),
          zD = Ek(sD),
          jD = Kk(UD),
          tD = Ek(UD),
          eD = Kk(xD),
          yD = Ek(xD),
          hD = Kk(dD),
          rD = Ek(dD),
          GD = Kk(uD),
          BD = Ek(uD),
          LD = {
            a: function(DD) {
              return xD[DD.getDay()]
            },
            A: function(DD) {
              return UD[DD.getDay()]
            },
            b: function(DD) {
              return uD[DD.getMonth()]
            },
            B: function(DD) {
              return dD[DD.getMonth()]
            },
            c: null,
            d: Us,
            e: Us,
            f: zs,
            g: ns,
            G: Is,
            H: xs,
            I: ds,
            j: us,
            L: ps,
            m: ts,
            M: es,
            p: function(DD) {
              return sD[+(DD.getHours() >= 12)]
            },
            q: function(DD) {
              return 1 + ~~(DD.getMonth() / 3)
            },
            Q: Qs,
            s: Xs,
            S: ys,
            u: hs,
            U: rs,
            V: Bs,
            w: Ls,
            W: Ss,
            x: null,
            X: null,
            y: fs,
            Y: qs,
            Z: cs,
            "%": Os
          },
          SD = {
            a: function(DD) {
              return xD[DD.getUTCDay()]
            },
            A: function(DD) {
              return UD[DD.getUTCDay()]
            },
            b: function(DD) {
              return uD[DD.getUTCMonth()]
            },
            B: function(DD) {
              return dD[DD.getUTCMonth()]
            },
            c: null,
            d: Cs,
            e: Cs,
            f: is,
            g: gs,
            G: Ps,
            H: Zs,
            I: Vs,
            j: bs,
            L: Ts,
            m: ms,
            M: Ks,
            p: function(DD) {
              return sD[+(DD.getUTCHours() >= 12)]
            },
            q: function(DD) {
              return 1 + ~~(DD.getUTCMonth() / 3)
            },
            Q: Qs,
            s: Xs,
            S: Es,
            u: Ys,
            U: Ms,
            V: as,
            w: Rs,
            W: Hs,
            x: null,
            X: null,
            y: os,
            Y: vs,
            Z: ls,
            "%": Os
          },
          fD = {
            a: function(DD, JD, FD) {
              var kD = eD.exec(JD.slice(FD));
              return kD ? (DD.w = yD.get(kD[0].toLowerCase()), FD + kD[0].length) : -1
            },
            A: function(DD, JD, FD) {
              var kD = jD.exec(JD.slice(FD));
              return kD ? (DD.w = tD.get(kD[0].toLowerCase()), FD + kD[0].length) : -1
            },
            b: function(DD, JD, FD) {
              var kD = GD.exec(JD.slice(FD));
              return kD ? (DD.m = BD.get(kD[0].toLowerCase()), FD + kD[0].length) : -1
            },
            B: function(DD, JD, FD) {
              var kD = hD.exec(JD.slice(FD));
              return kD ? (DD.m = rD.get(kD[0].toLowerCase()), FD + kD[0].length) : -1
            },
            c: function(DD, FD, kD) {
              return ID(DD, JD, FD, kD)
            },
            d: Ok,
            e: Ok,
            f: Ds,
            g: gk,
            G: Hk,
            H: Xk,
            I: Xk,
            j: Qk,
            L: Ak,
            m: lk,
            M: wk,
            p: function(DD, JD, FD) {
              var kD = pD.exec(JD.slice(FD));
              return kD ? (DD.p = zD.get(kD[0].toLowerCase()), FD + kD[0].length) : -1
            },
            q: Pk,
            Q: ks,
            s: ss,
            S: Wk,
            u: Mk,
            U: Nk,
            V: ak,
            w: Yk,
            W: Rk,
            x: function(DD, JD, kD) {
              return ID(DD, FD, JD, kD)
            },
            X: function(DD, JD, FD) {
              return ID(DD, kD, JD, FD)
            },
            y: gk,
            Y: Hk,
            Z: vk,
            "%": Fs
          };

        function nD(DD, JD) {
          return function(FD) {
            var kD, sD, UD, xD = [],
              dD = -1,
              uD = 0,
              pD = DD.length;
            for (FD instanceof Date || (FD = new Date(+FD)); ++dD < pD;) 37 === DD.charCodeAt(dD) && (xD.push(DD.slice(uD, dD)), null != (sD = Zk[kD = DD.charAt(++dD)]) ? kD = DD.charAt(++dD) : sD = "e" === kD ? " " : "0", (UD = JD[kD]) && (kD = UD(FD, sD)), xD.push(kD), uD = dD + 1);
            return xD.push(DD.slice(uD, dD)), xD.join("")
          }
        }

        function qD(DD, JD) {
          return function(FD) {
            var kD, sD, UD = qk(1900, void 0, 1);
            if (ID(UD, DD, FD += "", 0) != FD.length) return null;
            if ("Q" in UD) return new Date(UD.Q);
            if ("s" in UD) return new Date(1e3 * UD.s + ("L" in UD ? UD.L : 0));
            if (JD && !("Z" in UD) && (UD.Z = 0), "p" in UD && (UD.H = UD.H % 12 + 12 * UD.p), void 0 === UD.m && (UD.m = "q" in UD ? UD.q : 0), "V" in UD) {
              if (UD.V < 1 || UD.V > 53) return null;
              "w" in UD || (UD.w = 1), "Z" in UD ? (sD = (kD = nk(qk(UD.y, 0, 1))).getUTCDay(), kD = sD > 4 || 0 === sD ? xk.ceil(kD) : xk(kD), kD = OF.offset(kD, 7 * (UD.V - 1)), UD.y = kD.getUTCFullYear(), UD.m = kD.getUTCMonth(), UD.d = kD.getUTCDate() + (UD.w + 6) % 7) : (sD = (kD = fk(qk(UD.y, 0, 1))).getDay(), kD = sD > 4 || 0 === sD ? WF.ceil(kD) : WF(kD), kD = lF.offset(kD, 7 * (UD.V - 1)), UD.y = kD.getFullYear(), UD.m = kD.getMonth(), UD.d = kD.getDate() + (UD.w + 6) % 7)
            } else("W" in UD || "U" in UD) && ("w" in UD || (UD.w = "u" in UD ? UD.u % 7 : "W" in UD ? 1 : 0), sD = "Z" in UD ? nk(qk(UD.y, 0, 1)).getUTCDay() : fk(qk(UD.y, 0, 1)).getDay(), UD.m = 0, UD.d = "W" in UD ? (UD.w + 6) % 7 + 7 * UD.W - (sD + 5) % 7 : UD.w + 7 * UD.U - (sD + 6) % 7);
            return "Z" in UD ? (UD.H += UD.Z / 100 | 0, UD.M += UD.Z % 100, nk(UD)) : fk(UD)
          }
        }

        function ID(DD, JD, FD, kD) {
          for (var sD, UD, xD = 0, dD = JD.length, uD = FD.length; xD < dD;) {
            if (kD >= uD) return -1;
            if (37 === (sD = JD.charCodeAt(xD++))) {
              if (sD = JD.charAt(xD++), !(UD = fD[sD in Zk ? JD.charAt(xD++) : sD]) || (kD = UD(DD, FD, kD)) < 0) return -1
            } else if (sD != FD.charCodeAt(kD++)) return -1
          }
          return kD
        }
        return LD.x = nD(FD, LD), LD.X = nD(kD, LD), LD.c = nD(JD, LD), SD.x = nD(FD, SD), SD.X = nD(kD, SD), SD.c = nD(JD, SD), {
          format: function(DD) {
            var JD = nD(DD += "", LD);
            return JD.toString = function() {
              return DD
            }, JD
          },
          parse: function(DD) {
            var JD = qD(DD += "", !1);
            return JD.toString = function() {
              return DD
            }, JD
          },
          utcFormat: function(DD) {
            var JD = nD(DD += "", SD);
            return JD.toString = function() {
              return DD
            }, JD
          },
          utcParse: function(DD) {
            var JD = qD(DD += "", !0);
            return JD.toString = function() {
              return DD
            }, JD
          }
        }
      }(DD), ck = Ik.format, Ik.parse, Ck = Ik.utcFormat, Ik.utcParse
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
    var GU = FD(8957),
      BU = FD(8822);

    function LU(DD) {
      for (var JD = DD.length, FD = new Array(JD); --JD >= 0;) FD[JD] = JD;
      return FD
    }

    function SU(DD, JD) {
      return DD[JD]
    }

    function fU(DD) {
      const JD = [];
      return JD.key = DD, JD
    }
    var nU = FD(8891),
      qU = FD.n(nU),
      IU = FD(8906),
      cU = FD.n(IU),
      CU = FD(8183),
      ZU = FD.n(CU),
      VU = FD(8038),
      bU = FD.n(VU),
      TU = FD(7935),
      iU = FD.n(TU),
      mU = FD(7959),
      KU = FD.n(mU),
      EU = FD(8924),
      YU = FD.n(EU),
      MU = FD(7946),
      NU = FD.n(MU),
      aU = FD(8786),
      RU = FD.n(aU),
      HU = FD(8937),
      oU = FD.n(HU),
      gU = FD(8263),
      vU = FD.n(gU),
      PU = FD(8942),
      lU = FD.n(PU);

    function OU(DD) {
      return function(DD) {
        if (Array.isArray(DD)) return QU(DD)
      }(DD) || function(DD) {
        if ("undefined" !== typeof Symbol && Symbol.iterator in Object(DD)) return Array.from(DD)
      }(DD) || function(DD, JD) {
        if (!DD) return;
        if ("string" === typeof DD) return QU(DD, JD);
        var FD = Object.prototype.toString.call(DD).slice(8, -1);
        "Object" === FD && DD.constructor && (FD = DD.constructor.name);
        if ("Map" === FD || "Set" === FD) return Array.from(DD);
        if ("Arguments" === FD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FD)) return QU(DD, JD)
      }(DD) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function QU(DD, JD) {
      (null == JD || JD > DD.length) && (JD = DD.length);
      for (var FD = 0, kD = new Array(JD); FD < JD; FD++) kD[FD] = DD[FD];
      return kD
    }
    var XU = function(DD) {
        return DD
      },
      wU = {
        "@@functional/placeholder": !0
      },
      WU = function(DD) {
        return DD === wU
      },
      AU = function(DD) {
        return function JD() {
          return 0 === arguments.length || 1 === arguments.length && WU(arguments.length <= 0 ? void 0 : arguments[0]) ? JD : DD.apply(void 0, arguments)
        }
      },
      Dx = function DD(JD, FD) {
        return 1 === JD ? FD : AU((function() {
          for (var kD = arguments.length, sD = new Array(kD), UD = 0; UD < kD; UD++) sD[UD] = arguments[UD];
          var xD = sD.filter((function(DD) {
            return DD !== wU
          })).length;
          return xD >= JD ? FD.apply(void 0, sD) : DD(JD - xD, AU((function() {
            for (var DD = arguments.length, JD = new Array(DD), kD = 0; kD < DD; kD++) JD[kD] = arguments[kD];
            var UD = sD.map((function(DD) {
              return WU(DD) ? JD.shift() : DD
            }));
            return FD.apply(void 0, OU(UD).concat(JD))
          })))
        }))
      },
      Jx = function(DD) {
        return Dx(DD.length, DD)
      },
      Fx = function(DD, JD) {
        for (var FD = [], kD = DD; kD < JD; ++kD) FD[kD - DD] = kD;
        return FD
      },
      kx = Jx((function(DD, JD) {
        return Array.isArray(JD) ? JD.map(DD) : Object.keys(JD).map((function(DD) {
          return JD[DD]
        })).map(DD)
      })),
      sx = function() {
        for (var DD = arguments.length, JD = new Array(DD), FD = 0; FD < DD; FD++) JD[FD] = arguments[FD];
        if (!JD.length) return XU;
        var kD = JD.reverse(),
          sD = kD[0],
          UD = kD.slice(1);
        return function() {
          return UD.reduce((function(DD, JD) {
            return JD(DD)
          }), sD.apply(void 0, arguments))
        }
      },
      Ux = function(DD) {
        return Array.isArray(DD) ? DD.reverse() : DD.split("").reverse.join("")
      },
      xx = function(DD) {
        var JD = null,
          FD = null;
        return function() {
          for (var kD = arguments.length, sD = new Array(kD), UD = 0; UD < kD; UD++) sD[UD] = arguments[UD];
          return JD && sD.every((function(DD, FD) {
            return DD === JD[FD]
          })) ? FD : (JD = sD, FD = DD.apply(void 0, sD))
        }
      };
    const dx = {
      rangeStep: function(DD, JD, FD) {
        for (var kD = new(lU())(DD), sD = 0, UD = []; kD.lt(JD) && sD < 1e5;) UD.push(kD.toNumber()), kD = kD.add(FD), sD++;
        return UD
      },
      getDigitCount: function(DD) {
        return 0 === DD ? 1 : Math.floor(new(lU())(DD).abs().log(10).toNumber()) + 1
      },
      interpolateNumber: Jx((function(DD, JD, FD) {
        var kD = +DD;
        return kD + FD * (+JD - kD)
      })),
      uninterpolateNumber: Jx((function(DD, JD, FD) {
        var kD = JD - +DD;
        return (FD - DD) / (kD = kD || 1 / 0)
      })),
      uninterpolateTruncation: Jx((function(DD, JD, FD) {
        var kD = JD - +DD;
        return kD = kD || 1 / 0, Math.max(0, Math.min(1, (FD - DD) / kD))
      }))
    };

    function ux(DD) {
      return function(DD) {
        if (Array.isArray(DD)) return jx(DD)
      }(DD) || function(DD) {
        if ("undefined" !== typeof Symbol && Symbol.iterator in Object(DD)) return Array.from(DD)
      }(DD) || zx(DD) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function px(DD, JD) {
      return function(DD) {
        if (Array.isArray(DD)) return DD
      }(DD) || function(DD, JD) {
        if ("undefined" === typeof Symbol || !(Symbol.iterator in Object(DD))) return;
        var FD = [],
          kD = !0,
          sD = !1,
          UD = void 0;
        try {
          for (var xD, dD = DD[Symbol.iterator](); !(kD = (xD = dD.next()).done) && (FD.push(xD.value), !JD || FD.length !== JD); kD = !0);
        } catch (uD) {
          sD = !0, UD = uD
        } finally {
          try {
            kD || null == dD.return || dD.return()
          } finally {
            if (sD) throw UD
          }
        }
        return FD
      }(DD, JD) || zx(DD, JD) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function zx(DD, JD) {
      if (DD) {
        if ("string" === typeof DD) return jx(DD, JD);
        var FD = Object.prototype.toString.call(DD).slice(8, -1);
        return "Object" === FD && DD.constructor && (FD = DD.constructor.name), "Map" === FD || "Set" === FD ? Array.from(DD) : "Arguments" === FD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FD) ? jx(DD, JD) : void 0
      }
    }

    function jx(DD, JD) {
      (null == JD || JD > DD.length) && (JD = DD.length);
      for (var FD = 0, kD = new Array(JD); FD < JD; FD++) kD[FD] = DD[FD];
      return kD
    }

    function tx(DD) {
      var JD = px(DD, 2),
        FD = JD[0],
        kD = JD[1],
        sD = FD,
        UD = kD;
      return FD > kD && (sD = kD, UD = FD), [sD, UD]
    }

    function ex(DD, JD, FD) {
      if (DD.lte(0)) return new(lU())(0);
      var kD = dx.getDigitCount(DD.toNumber()),
        sD = new(lU())(10).pow(kD),
        UD = DD.div(sD),
        xD = 1 !== kD ? .05 : .1,
        dD = new(lU())(Math.ceil(UD.div(xD).toNumber())).add(FD).mul(xD).mul(sD);
      return JD ? dD : new(lU())(Math.ceil(dD))
    }

    function yx(DD, JD, FD) {
      var kD = 1,
        sD = new(lU())(DD);
      if (!sD.isint() && FD) {
        var UD = Math.abs(DD);
        UD < 1 ? (kD = new(lU())(10).pow(dx.getDigitCount(DD) - 1), sD = new(lU())(Math.floor(sD.div(kD).toNumber())).mul(kD)) : UD > 1 && (sD = new(lU())(Math.floor(DD)))
      } else 0 === DD ? sD = new(lU())(Math.floor((JD - 1) / 2)) : FD || (sD = new(lU())(Math.floor(DD)));
      var xD = Math.floor((JD - 1) / 2);
      return sx(kx((function(DD) {
        return sD.add(new(lU())(DD - xD).mul(kD)).toNumber()
      })), Fx)(0, JD)
    }

    function hx(DD, JD, FD, kD) {
      var sD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      if (!Number.isFinite((JD - DD) / (FD - 1))) return {
        step: new(lU())(0),
        tickMin: new(lU())(0),
        tickMax: new(lU())(0)
      };
      var UD, xD = ex(new(lU())(JD).sub(DD).div(FD - 1), kD, sD);
      UD = DD <= 0 && JD >= 0 ? new(lU())(0) : (UD = new(lU())(DD).add(JD).div(2)).sub(new(lU())(UD).mod(xD));
      var dD = Math.ceil(UD.sub(DD).div(xD).toNumber()),
        uD = Math.ceil(new(lU())(JD).sub(UD).div(xD).toNumber()),
        pD = dD + uD + 1;
      return pD > FD ? hx(DD, JD, FD, kD, sD + 1) : (pD < FD && (uD = JD > 0 ? uD + (FD - pD) : uD, dD = JD > 0 ? dD : dD + (FD - pD)), {
        step: xD,
        tickMin: UD.sub(new(lU())(dD).mul(xD)),
        tickMax: UD.add(new(lU())(uD).mul(xD))
      })
    }
    var rx = xx((function(DD) {
        var JD = px(DD, 2),
          FD = JD[0],
          kD = JD[1],
          sD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6,
          UD = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          xD = Math.max(sD, 2),
          dD = px(tx([FD, kD]), 2),
          uD = dD[0],
          pD = dD[1];
        if (uD === -1 / 0 || pD === 1 / 0) {
          var zD = pD === 1 / 0 ? [uD].concat(ux(Fx(0, sD - 1).map((function() {
            return 1 / 0
          })))) : [].concat(ux(Fx(0, sD - 1).map((function() {
            return -1 / 0
          }))), [pD]);
          return FD > kD ? Ux(zD) : zD
        }
        if (uD === pD) return yx(uD, sD, UD);
        var jD = hx(uD, pD, xD, UD),
          tD = jD.step,
          eD = jD.tickMin,
          yD = jD.tickMax,
          hD = dx.rangeStep(eD, yD.add(new(lU())(.1).mul(tD)), tD);
        return FD > kD ? Ux(hD) : hD
      })),
      Gx = (xx((function(DD) {
        var JD = px(DD, 2),
          FD = JD[0],
          kD = JD[1],
          sD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6,
          UD = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          xD = Math.max(sD, 2),
          dD = px(tx([FD, kD]), 2),
          uD = dD[0],
          pD = dD[1];
        if (uD === -1 / 0 || pD === 1 / 0) return [FD, kD];
        if (uD === pD) return yx(uD, sD, UD);
        var zD = ex(new(lU())(pD).sub(uD).div(xD - 1), UD, 0),
          jD = sx(kx((function(DD) {
            return new(lU())(uD).add(new(lU())(DD).mul(zD)).toNumber()
          })), Fx)(0, xD).filter((function(DD) {
            return DD >= uD && DD <= pD
          }));
        return FD > kD ? Ux(jD) : jD
      })), xx((function(DD, JD) {
        var FD = px(DD, 2),
          kD = FD[0],
          sD = FD[1],
          UD = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          xD = px(tx([kD, sD]), 2),
          dD = xD[0],
          uD = xD[1];
        if (dD === -1 / 0 || uD === 1 / 0) return [kD, sD];
        if (dD === uD) return [dD];
        var pD = Math.max(JD, 2),
          zD = ex(new(lU())(uD).sub(dD).div(pD - 1), UD, 0),
          jD = [].concat(ux(dx.rangeStep(new(lU())(dD), new(lU())(uD).sub(new(lU())(.99).mul(zD)), zD)), [uD]);
        return kD > sD ? Ux(jD) : jD
      }))),
      Bx = FD(8947),
      Lx = FD(7928),
      Sx = FD(8195),
      fx = FD(8950);

    function nx(DD) {
      return nx = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, nx(DD)
    }

    function qx(DD) {
      return function(DD) {
        if (Array.isArray(DD)) return Ix(DD)
      }(DD) || function(DD) {
        if ("undefined" !== typeof Symbol && null != DD[Symbol.iterator] || null != DD["@@iterator"]) return Array.from(DD)
      }(DD) || function(DD, JD) {
        if (!DD) return;
        if ("string" === typeof DD) return Ix(DD, JD);
        var FD = Object.prototype.toString.call(DD).slice(8, -1);
        "Object" === FD && DD.constructor && (FD = DD.constructor.name);
        if ("Map" === FD || "Set" === FD) return Array.from(DD);
        if ("Arguments" === FD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FD)) return Ix(DD, JD)
      }(DD) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Ix(DD, JD) {
      (null == JD || JD > DD.length) && (JD = DD.length);
      for (var FD = 0, kD = new Array(JD); FD < JD; FD++) kD[FD] = DD[FD];
      return kD
    }

    function cx(DD, JD) {
      var FD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var kD = Object.getOwnPropertySymbols(DD);
        JD && (kD = kD.filter((function(JD) {
          return Object.getOwnPropertyDescriptor(DD, JD).enumerable
        }))), FD.push.apply(FD, kD)
      }
      return FD
    }

    function Cx(DD) {
      for (var JD = 1; JD < arguments.length; JD++) {
        var FD = null != arguments[JD] ? arguments[JD] : {};
        JD % 2 ? cx(Object(FD), !0).forEach((function(JD) {
          Zx(DD, JD, FD[JD])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(FD)) : cx(Object(FD)).forEach((function(JD) {
          Object.defineProperty(DD, JD, Object.getOwnPropertyDescriptor(FD, JD))
        }))
      }
      return DD
    }

    function Zx(DD, JD, FD) {
      return (JD = function(DD) {
        var JD = function(DD, JD) {
          if ("object" != nx(DD) || !DD) return DD;
          var FD = DD[Symbol.toPrimitive];
          if (void 0 !== FD) {
            var kD = FD.call(DD, JD || "default");
            if ("object" != nx(kD)) return kD;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === JD ? String : Number)(DD)
        }(DD, "string");
        return "symbol" == nx(JD) ? JD : JD + ""
      }(JD)) in DD ? Object.defineProperty(DD, JD, {
        value: FD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[JD] = FD, DD
    }

    function Vx(DD, JD, FD) {
      return ZU()(DD) || ZU()(JD) ? FD : (0, Lx.y)(JD) ? KU()(DD, JD, FD) : bU()(JD) ? JD(DD) : FD
    }

    function bx(DD, JD, FD, kD) {
      var sD = YU()(DD, (function(DD) {
        return Vx(DD, JD)
      }));
      if ("number" === FD) {
        var UD = sD.filter((function(DD) {
          return (0, Lx.A)(DD) || parseFloat(DD)
        }));
        return UD.length ? [cU()(UD), qU()(UD)] : [1 / 0, -1 / 0]
      }
      return (kD ? sD.filter((function(DD) {
        return !ZU()(DD)
      })) : sD).map((function(DD) {
        return (0, Lx.y)(DD) || DD instanceof Date ? DD : ""
      }))
    }
    var Tx = function(DD) {
        var JD, FD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          kD = arguments.length > 2 ? arguments[2] : void 0,
          sD = arguments.length > 3 ? arguments[3] : void 0,
          UD = -1,
          xD = null !== (JD = null === FD || void 0 === FD ? void 0 : FD.length) && void 0 !== JD ? JD : 0;
        if (xD <= 1) return 0;
        if (sD && "angleAxis" === sD.axisType && Math.abs(Math.abs(sD.range[1] - sD.range[0]) - 360) <= 1e-6)
          for (var dD = sD.range, uD = 0; uD < xD; uD++) {
            var pD = uD > 0 ? kD[uD - 1].coordinate : kD[xD - 1].coordinate,
              zD = kD[uD].coordinate,
              jD = uD >= xD - 1 ? kD[0].coordinate : kD[uD + 1].coordinate,
              tD = void 0;
            if ((0, Lx.F)(zD - pD) !== (0, Lx.F)(jD - zD)) {
              var eD = [];
              if ((0, Lx.F)(jD - zD) === (0, Lx.F)(dD[1] - dD[0])) {
                tD = jD;
                var yD = zD + dD[1] - dD[0];
                eD[0] = Math.min(yD, (yD + pD) / 2), eD[1] = Math.max(yD, (yD + pD) / 2)
              } else {
                tD = pD;
                var hD = jD + dD[1] - dD[0];
                eD[0] = Math.min(zD, (hD + zD) / 2), eD[1] = Math.max(zD, (hD + zD) / 2)
              }
              var rD = [Math.min(zD, (tD + zD) / 2), Math.max(zD, (tD + zD) / 2)];
              if (DD > rD[0] && DD <= rD[1] || DD >= eD[0] && DD <= eD[1]) {
                UD = kD[uD].index;
                break
              }
            } else {
              var GD = Math.min(pD, jD),
                BD = Math.max(pD, jD);
              if (DD > (GD + zD) / 2 && DD <= (BD + zD) / 2) {
                UD = kD[uD].index;
                break
              }
            }
          } else
            for (var LD = 0; LD < xD; LD++)
              if (0 === LD && DD <= (FD[LD].coordinate + FD[LD + 1].coordinate) / 2 || LD > 0 && LD < xD - 1 && DD > (FD[LD].coordinate + FD[LD - 1].coordinate) / 2 && DD <= (FD[LD].coordinate + FD[LD + 1].coordinate) / 2 || LD === xD - 1 && DD > (FD[LD].coordinate + FD[LD - 1].coordinate) / 2) {
                UD = FD[LD].index;
                break
              } return UD
      },
      ix = function(DD) {
        var JD, FD, kD = DD.type.displayName,
          sD = null !== (JD = DD.type) && void 0 !== JD && JD.defaultProps ? Cx(Cx({}, DD.type.defaultProps), DD.props) : DD.props,
          UD = sD.stroke,
          xD = sD.fill;
        switch (kD) {
          case "Line":
            FD = UD;
            break;
          case "Area":
          case "Radar":
            FD = UD && "none" !== UD ? UD : xD;
            break;
          default:
            FD = xD
        }
        return FD
      },
      mx = function(DD) {
        var JD = DD.barSize,
          FD = DD.totalSize,
          kD = DD.stackGroups,
          sD = void 0 === kD ? {} : kD;
        if (!sD) return {};
        for (var UD = {}, xD = Object.keys(sD), dD = 0, uD = xD.length; dD < uD; dD++)
          for (var pD = sD[xD[dD]].stackGroups, zD = Object.keys(pD), jD = 0, tD = zD.length; jD < tD; jD++) {
            var eD = pD[zD[jD]],
              yD = eD.items,
              hD = eD.cateAxisId,
              rD = yD.filter((function(DD) {
                return (0, Sx.m)(DD.type).indexOf("Bar") >= 0
              }));
            if (rD && rD.length) {
              var GD = rD[0].type.defaultProps,
                BD = void 0 !== GD ? Cx(Cx({}, GD), rD[0].props) : rD[0].props,
                LD = BD.barSize,
                SD = BD[hD];
              UD[SD] || (UD[SD] = []);
              var fD = ZU()(LD) ? JD : LD;
              UD[SD].push({
                item: rD[0],
                stackList: rD.slice(1),
                barSize: ZU()(fD) ? void 0 : (0, Lx.o)(fD, FD, 0)
              })
            }
          }
        return UD
      },
      Kx = function(DD) {
        var JD = DD.barGap,
          FD = DD.barCategoryGap,
          kD = DD.bandSize,
          sD = DD.sizeList,
          UD = void 0 === sD ? [] : sD,
          xD = DD.maxBarSize,
          dD = UD.length;
        if (dD < 1) return null;
        var uD, pD = (0, Lx.o)(JD, kD, 0, !0),
          zD = [];
        if (UD[0].barSize === +UD[0].barSize) {
          var jD = !1,
            tD = kD / dD,
            eD = UD.reduce((function(DD, JD) {
              return DD + JD.barSize || 0
            }), 0);
          (eD += (dD - 1) * pD) >= kD && (eD -= (dD - 1) * pD, pD = 0), eD >= kD && tD > 0 && (jD = !0, eD = dD * (tD *= .9));
          var yD = {
            offset: ((kD - eD) / 2 | 0) - pD,
            size: 0
          };
          uD = UD.reduce((function(DD, JD) {
            var FD = {
                item: JD.item,
                position: {
                  offset: yD.offset + yD.size + pD,
                  size: jD ? tD : JD.barSize
                }
              },
              kD = [].concat(qx(DD), [FD]);
            return yD = kD[kD.length - 1].position, JD.stackList && JD.stackList.length && JD.stackList.forEach((function(DD) {
              kD.push({
                item: DD,
                position: yD
              })
            })), kD
          }), zD)
        } else {
          var hD = (0, Lx.o)(FD, kD, 0, !0);
          kD - 2 * hD - (dD - 1) * pD <= 0 && (pD = 0);
          var rD = (kD - 2 * hD - (dD - 1) * pD) / dD;
          rD > 1 && (rD >>= 0);
          var GD = xD === +xD ? Math.min(rD, xD) : rD;
          uD = UD.reduce((function(DD, JD, FD) {
            var kD = [].concat(qx(DD), [{
              item: JD.item,
              position: {
                offset: hD + (rD + pD) * FD + (rD - GD) / 2,
                size: GD
              }
            }]);
            return JD.stackList && JD.stackList.length && JD.stackList.forEach((function(DD) {
              kD.push({
                item: DD,
                position: kD[kD.length - 1].position
              })
            })), kD
          }), zD)
        }
        return uD
      },
      Ex = function(DD, JD, FD, kD) {
        var sD = FD.children,
          UD = FD.width,
          xD = FD.margin,
          dD = UD - (xD.left || 0) - (xD.right || 0),
          uD = (0, fx.d)({
            children: sD,
            legendWidth: dD
          });
        if (uD) {
          var pD = kD || {},
            zD = pD.width,
            jD = pD.height,
            tD = uD.align,
            eD = uD.verticalAlign,
            yD = uD.layout;
          if (("vertical" === yD || "horizontal" === yD && "middle" === eD) && "center" !== tD && (0, Lx.A)(DD[tD])) return Cx(Cx({}, DD), {}, Zx({}, tD, DD[tD] + (zD || 0)));
          if (("horizontal" === yD || "vertical" === yD && "center" === tD) && "middle" !== eD && (0, Lx.A)(DD[eD])) return Cx(Cx({}, DD), {}, Zx({}, eD, DD[eD] + (jD || 0)))
        }
        return DD
      },
      Yx = function(DD, JD, FD, kD, sD) {
        var UD = JD.props.children,
          xD = (0, Sx.h)(UD, Bx.d).filter((function(DD) {
            return function(DD, JD, FD) {
              return !!ZU()(JD) || ("horizontal" === DD ? "yAxis" === JD : "vertical" === DD || "x" === FD ? "xAxis" === JD : "y" !== FD || "yAxis" === JD)
            }(kD, sD, DD.props.direction)
          }));
        if (xD && xD.length) {
          var dD = xD.map((function(DD) {
            return DD.props.dataKey
          }));
          return DD.reduce((function(DD, JD) {
            var kD = Vx(JD, FD);
            if (ZU()(kD)) return DD;
            var sD = Array.isArray(kD) ? [cU()(kD), qU()(kD)] : [kD, kD],
              UD = dD.reduce((function(DD, FD) {
                var kD = Vx(JD, FD, 0),
                  UD = sD[0] - Math.abs(Array.isArray(kD) ? kD[0] : kD),
                  xD = sD[1] + Math.abs(Array.isArray(kD) ? kD[1] : kD);
                return [Math.min(UD, DD[0]), Math.max(xD, DD[1])]
              }), [1 / 0, -1 / 0]);
            return [Math.min(UD[0], DD[0]), Math.max(UD[1], DD[1])]
          }), [1 / 0, -1 / 0])
        }
        return null
      },
      Mx = function(DD, JD, FD, kD, sD) {
        var UD = JD.map((function(JD) {
          return Yx(DD, JD, FD, sD, kD)
        })).filter((function(DD) {
          return !ZU()(DD)
        }));
        return UD && UD.length ? UD.reduce((function(DD, JD) {
          return [Math.min(DD[0], JD[0]), Math.max(DD[1], JD[1])]
        }), [1 / 0, -1 / 0]) : null
      },
      Nx = function(DD, JD, FD, kD, sD) {
        var UD = JD.map((function(JD) {
          var UD = JD.props.dataKey;
          return "number" === FD && UD && Yx(DD, JD, UD, kD) || bx(DD, UD, FD, sD)
        }));
        if ("number" === FD) return UD.reduce((function(DD, JD) {
          return [Math.min(DD[0], JD[0]), Math.max(DD[1], JD[1])]
        }), [1 / 0, -1 / 0]);
        var xD = {};
        return UD.reduce((function(DD, JD) {
          for (var FD = 0, kD = JD.length; FD < kD; FD++) xD[JD[FD]] || (xD[JD[FD]] = !0, DD.push(JD[FD]));
          return DD
        }), [])
      },
      ax = function(DD, JD) {
        return "horizontal" === DD && "xAxis" === JD || "vertical" === DD && "yAxis" === JD || "centric" === DD && "angleAxis" === JD || "radial" === DD && "radiusAxis" === JD
      },
      Rx = function(DD, JD, FD, kD) {
        if (kD) return DD.map((function(DD) {
          return DD.coordinate
        }));
        var sD, UD, xD = DD.map((function(DD) {
          return DD.coordinate === JD && (sD = !0), DD.coordinate === FD && (UD = !0), DD.coordinate
        }));
        return sD || xD.push(JD), UD || xD.push(FD), xD
      },
      Hx = function(DD, JD, FD) {
        if (!DD) return null;
        var kD = DD.scale,
          sD = DD.duplicateDomain,
          UD = DD.type,
          xD = DD.range,
          dD = "scaleBand" === DD.realScaleType ? kD.bandwidth() / 2 : 2,
          uD = (JD || FD) && "category" === UD && kD.bandwidth ? kD.bandwidth() / dD : 0;
        return uD = "angleAxis" === DD.axisType && (null === xD || void 0 === xD ? void 0 : xD.length) >= 2 ? 2 * (0, Lx.F)(xD[0] - xD[1]) * uD : uD, JD && (DD.ticks || DD.niceTicks) ? (DD.ticks || DD.niceTicks).map((function(DD) {
          var JD = sD ? sD.indexOf(DD) : DD;
          return {
            coordinate: kD(JD) + uD,
            value: DD,
            offset: uD
          }
        })).filter((function(DD) {
          return !NU()(DD.coordinate)
        })) : DD.isCategorical && DD.categoricalDomain ? DD.categoricalDomain.map((function(DD, JD) {
          return {
            coordinate: kD(DD) + uD,
            value: DD,
            index: JD,
            offset: uD
          }
        })) : kD.ticks && !FD ? kD.ticks(DD.tickCount).map((function(DD) {
          return {
            coordinate: kD(DD) + uD,
            value: DD,
            offset: uD
          }
        })) : kD.domain().map((function(DD, JD) {
          return {
            coordinate: kD(DD) + uD,
            value: sD ? sD[DD] : DD,
            index: JD,
            offset: uD
          }
        }))
      },
      ox = new WeakMap,
      gx = function(DD, JD) {
        if ("function" !== typeof JD) return DD;
        ox.has(DD) || ox.set(DD, new WeakMap);
        var FD = ox.get(DD);
        if (FD.has(JD)) return FD.get(JD);
        var kD = function() {
          DD.apply(void 0, arguments), JD.apply(void 0, arguments)
        };
        return FD.set(JD, kD), kD
      },
      vx = function(DD, JD, FD) {
        var UD = DD.scale,
          xD = DD.type,
          dD = DD.layout,
          uD = DD.axisType;
        if ("auto" === UD) return "radial" === dD && "radiusAxis" === uD ? {
          scale: sD.b(),
          realScaleType: "band"
        } : "radial" === dD && "angleAxis" === uD ? {
          scale: OJ(),
          realScaleType: "linear"
        } : "category" === xD && JD && (JD.indexOf("LineChart") >= 0 || JD.indexOf("AreaChart") >= 0 || JD.indexOf("ComposedChart") >= 0 && !FD) ? {
          scale: sD.c(),
          realScaleType: "point"
        } : "category" === xD ? {
          scale: sD.b(),
          realScaleType: "band"
        } : {
          scale: OJ(),
          realScaleType: "linear"
        };
        if (iU()(UD)) {
          var pD = "scale".concat(RU()(UD));
          return {
            scale: (kD[pD] || sD.c)(),
            realScaleType: kD[pD] ? pD : "point"
          }
        }
        return bU()(UD) ? {
          scale: UD
        } : {
          scale: sD.c(),
          realScaleType: "point"
        }
      },
      Px = 1e-4,
      lx = function(DD) {
        var JD = DD.domain();
        if (JD && !(JD.length <= 2)) {
          var FD = JD.length,
            kD = DD.range(),
            sD = Math.min(kD[0], kD[1]) - Px,
            UD = Math.max(kD[0], kD[1]) + Px,
            xD = DD(JD[0]),
            dD = DD(JD[FD - 1]);
          (xD < sD || xD > UD || dD < sD || dD > UD) && DD.domain([JD[0], JD[FD - 1]])
        }
      },
      Ox = function(DD, JD) {
        if (!DD) return null;
        for (var FD = 0, kD = DD.length; FD < kD; FD++)
          if (DD[FD].item === JD) return DD[FD].position;
        return null
      },
      Qx = function(DD, JD) {
        if (!JD || 2 !== JD.length || !(0, Lx.A)(JD[0]) || !(0, Lx.A)(JD[1])) return DD;
        var FD = Math.min(JD[0], JD[1]),
          kD = Math.max(JD[0], JD[1]),
          sD = [DD[0], DD[1]];
        return (!(0, Lx.A)(DD[0]) || DD[0] < FD) && (sD[0] = FD), (!(0, Lx.A)(DD[1]) || DD[1] > kD) && (sD[1] = kD), sD[0] > kD && (sD[0] = kD), sD[1] < FD && (sD[1] = FD), sD
      },
      Xx = {
        sign: function(DD) {
          var JD = DD.length;
          if (!(JD <= 0))
            for (var FD = 0, kD = DD[0].length; FD < kD; ++FD)
              for (var sD = 0, UD = 0, xD = 0; xD < JD; ++xD) {
                var dD = NU()(DD[xD][FD][1]) ? DD[xD][FD][0] : DD[xD][FD][1];
                dD >= 0 ? (DD[xD][FD][0] = sD, DD[xD][FD][1] = sD + dD, sD = DD[xD][FD][1]) : (DD[xD][FD][0] = UD, DD[xD][FD][1] = UD + dD, UD = DD[xD][FD][1])
              }
        },
        expand: function(DD, JD) {
          if ((kD = DD.length) > 0) {
            for (var FD, kD, sD, UD = 0, xD = DD[0].length; UD < xD; ++UD) {
              for (sD = FD = 0; FD < kD; ++FD) sD += DD[FD][UD][1] || 0;
              if (sD)
                for (FD = 0; FD < kD; ++FD) DD[FD][UD][1] /= sD
            }
            rU(DD, JD)
          }
        },
        none: rU,
        silhouette: function(DD, JD) {
          if ((FD = DD.length) > 0) {
            for (var FD, kD = 0, sD = DD[JD[0]], UD = sD.length; kD < UD; ++kD) {
              for (var xD = 0, dD = 0; xD < FD; ++xD) dD += DD[xD][kD][1] || 0;
              sD[kD][1] += sD[kD][0] = -dD / 2
            }
            rU(DD, JD)
          }
        },
        wiggle: function(DD, JD) {
          if ((sD = DD.length) > 0 && (kD = (FD = DD[JD[0]]).length) > 0) {
            for (var FD, kD, sD, UD = 0, xD = 1; xD < kD; ++xD) {
              for (var dD = 0, uD = 0, pD = 0; dD < sD; ++dD) {
                for (var zD = DD[JD[dD]], jD = zD[xD][1] || 0, tD = (jD - (zD[xD - 1][1] || 0)) / 2, eD = 0; eD < dD; ++eD) {
                  var yD = DD[JD[eD]];
                  tD += (yD[xD][1] || 0) - (yD[xD - 1][1] || 0)
                }
                uD += jD, pD += tD * jD
              }
              FD[xD - 1][1] += FD[xD - 1][0] = UD, uD && (UD -= pD / uD)
            }
            FD[xD - 1][1] += FD[xD - 1][0] = UD, rU(DD, JD)
          }
        },
        positive: function(DD) {
          var JD = DD.length;
          if (!(JD <= 0))
            for (var FD = 0, kD = DD[0].length; FD < kD; ++FD)
              for (var sD = 0, UD = 0; UD < JD; ++UD) {
                var xD = NU()(DD[UD][FD][1]) ? DD[UD][FD][0] : DD[UD][FD][1];
                xD >= 0 ? (DD[UD][FD][0] = sD, DD[UD][FD][1] = sD + xD, sD = DD[UD][FD][1]) : (DD[UD][FD][0] = 0, DD[UD][FD][1] = 0)
              }
        }
      },
      wx = function(DD, JD, FD) {
        var kD = JD.map((function(DD) {
            return DD.props.dataKey
          })),
          sD = Xx[FD],
          UD = function() {
            var DD = (0, BU.b)([]),
              JD = LU,
              FD = rU,
              kD = SU;

            function sD(sD) {
              var UD, xD, dD = Array.from(DD.apply(this, arguments), fU),
                uD = dD.length,
                pD = -1;
              for (const DD of sD)
                for (UD = 0, ++pD; UD < uD; ++UD)(dD[UD][pD] = [0, +kD(DD, dD[UD].key, pD, sD)]).data = DD;
              for (UD = 0, xD = (0, GU.b)(JD(dD)); UD < uD; ++UD) dD[xD[UD]].index = UD;
              return FD(dD, xD), dD
            }
            return sD.keys = function(JD) {
              return arguments.length ? (DD = "function" === typeof JD ? JD : (0, BU.b)(Array.from(JD)), sD) : DD
            }, sD.value = function(DD) {
              return arguments.length ? (kD = "function" === typeof DD ? DD : (0, BU.b)(+DD), sD) : kD
            }, sD.order = function(DD) {
              return arguments.length ? (JD = null == DD ? LU : "function" === typeof DD ? DD : (0, BU.b)(Array.from(DD)), sD) : JD
            }, sD.offset = function(DD) {
              return arguments.length ? (FD = null == DD ? rU : DD, sD) : FD
            }, sD
          }().keys(kD).value((function(DD, JD) {
            return +Vx(DD, JD, 0)
          })).order(LU).offset(sD);
        return UD(DD)
      },
      Wx = function(DD, JD, FD, kD, sD, UD) {
        if (!DD) return null;
        var xD = (UD ? JD.reverse() : JD).reduce((function(DD, JD) {
          var sD, UD = null !== (sD = JD.type) && void 0 !== sD && sD.defaultProps ? Cx(Cx({}, JD.type.defaultProps), JD.props) : JD.props,
            xD = UD.stackId;
          if (UD.hide) return DD;
          var dD = UD[FD],
            uD = DD[dD] || {
              hasStack: !1,
              stackGroups: {}
            };
          if ((0, Lx.y)(xD)) {
            var pD = uD.stackGroups[xD] || {
              numericAxisId: FD,
              cateAxisId: kD,
              items: []
            };
            pD.items.push(JD), uD.hasStack = !0, uD.stackGroups[xD] = pD
          } else uD.stackGroups[(0, Lx.J)("_stackId_")] = {
            numericAxisId: FD,
            cateAxisId: kD,
            items: [JD]
          };
          return Cx(Cx({}, DD), {}, Zx({}, dD, uD))
        }), {});
        return Object.keys(xD).reduce((function(JD, UD) {
          var dD = xD[UD];
          if (dD.hasStack) {
            dD.stackGroups = Object.keys(dD.stackGroups).reduce((function(JD, UD) {
              var xD = dD.stackGroups[UD];
              return Cx(Cx({}, JD), {}, Zx({}, UD, {
                numericAxisId: FD,
                cateAxisId: kD,
                items: xD.items,
                stackedData: wx(DD, xD.items, sD)
              }))
            }), {})
          }
          return Cx(Cx({}, JD), {}, Zx({}, UD, dD))
        }), {})
      },
      Ax = function(DD, JD) {
        var FD = JD.realScaleType,
          kD = JD.type,
          sD = JD.tickCount,
          UD = JD.originalDomain,
          xD = JD.allowDecimals,
          dD = FD || JD.scale;
        if ("auto" !== dD && "linear" !== dD) return null;
        if (sD && "number" === kD && UD && ("auto" === UD[0] || "auto" === UD[1])) {
          var uD = DD.domain();
          if (!uD.length) return null;
          var pD = rx(uD, sD, xD);
          return DD.domain([cU()(pD), qU()(pD)]), {
            niceTicks: pD
          }
        }
        if (sD && "number" === kD) {
          var zD = DD.domain();
          return {
            niceTicks: Gx(zD, sD, xD)
          }
        }
        return null
      };

    function Dd(DD) {
      var JD = DD.axis,
        FD = DD.ticks,
        kD = DD.bandSize,
        sD = DD.entry,
        UD = DD.index,
        xD = DD.dataKey;
      if ("category" === JD.type) {
        if (!JD.allowDuplicatedCategory && JD.dataKey && !ZU()(sD[JD.dataKey])) {
          var dD = (0, Lx.h)(FD, "value", sD[JD.dataKey]);
          if (dD) return dD.coordinate + kD / 2
        }
        return FD[UD] ? FD[UD].coordinate + kD / 2 : null
      }
      var uD = Vx(sD, ZU()(xD) ? JD.dataKey : xD);
      return ZU()(uD) ? null : JD.scale(uD)
    }
    var Jd = function(DD) {
        var JD = DD.axis,
          FD = DD.ticks,
          kD = DD.offset,
          sD = DD.bandSize,
          UD = DD.entry,
          xD = DD.index;
        if ("category" === JD.type) return FD[xD] ? FD[xD].coordinate + kD : null;
        var dD = Vx(UD, JD.dataKey, JD.domain[xD]);
        return ZU()(dD) ? null : JD.scale(dD) - sD / 2 + kD
      },
      Fd = function(DD) {
        var JD = DD.numericAxis,
          FD = JD.scale.domain();
        if ("number" === JD.type) {
          var kD = Math.min(FD[0], FD[1]),
            sD = Math.max(FD[0], FD[1]);
          return kD <= 0 && sD >= 0 ? 0 : sD < 0 ? sD : kD
        }
        return FD[0]
      },
      kd = function(DD, JD) {
        var FD, kD = (null !== (FD = DD.type) && void 0 !== FD && FD.defaultProps ? Cx(Cx({}, DD.type.defaultProps), DD.props) : DD.props).stackId;
        if ((0, Lx.y)(kD)) {
          var sD = JD[kD];
          if (sD) {
            var UD = sD.items.indexOf(DD);
            return UD >= 0 ? sD.stackedData[UD] : null
          }
        }
        return null
      },
      sd = function(DD, JD, FD) {
        return Object.keys(DD).reduce((function(kD, sD) {
          var UD = DD[sD].stackedData.reduce((function(DD, kD) {
            var sD = kD.slice(JD, FD + 1).reduce((function(DD, JD) {
              return [cU()(JD.concat([DD[0]]).filter(Lx.A)), qU()(JD.concat([DD[1]]).filter(Lx.A))]
            }), [1 / 0, -1 / 0]);
            return [Math.min(DD[0], sD[0]), Math.max(DD[1], sD[1])]
          }), [1 / 0, -1 / 0]);
          return [Math.min(UD[0], kD[0]), Math.max(UD[1], kD[1])]
        }), [1 / 0, -1 / 0]).map((function(DD) {
          return DD === 1 / 0 || DD === -1 / 0 ? 0 : DD
        }))
      },
      Ud = /^dataMin[\s]*-[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,
      xd = /^dataMax[\s]*\+[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,
      dd = function(DD, JD, FD) {
        if (bU()(DD)) return DD(JD, FD);
        if (!Array.isArray(DD)) return JD;
        var kD = [];
        if ((0, Lx.A)(DD[0])) kD[0] = FD ? DD[0] : Math.min(DD[0], JD[0]);
        else if (Ud.test(DD[0])) {
          var sD = +Ud.exec(DD[0])[1];
          kD[0] = JD[0] - sD
        } else bU()(DD[0]) ? kD[0] = DD[0](JD[0]) : kD[0] = JD[0];
        if ((0, Lx.A)(DD[1])) kD[1] = FD ? DD[1] : Math.max(DD[1], JD[1]);
        else if (xd.test(DD[1])) {
          var UD = +xd.exec(DD[1])[1];
          kD[1] = JD[1] + UD
        } else bU()(DD[1]) ? kD[1] = DD[1](JD[1]) : kD[1] = JD[1];
        return kD
      },
      ud = function(DD, JD, FD) {
        if (DD && DD.scale && DD.scale.bandwidth) {
          var kD = DD.scale.bandwidth();
          if (!FD || kD > 0) return kD
        }
        if (DD && JD && JD.length >= 2) {
          for (var sD = vU()(JD, (function(DD) {
              return DD.coordinate
            })), UD = 1 / 0, xD = 1, dD = sD.length; xD < dD; xD++) {
            var uD = sD[xD],
              pD = sD[xD - 1];
            UD = Math.min((uD.coordinate || 0) - (pD.coordinate || 0), UD)
          }
          return UD === 1 / 0 ? 0 : UD
        }
        return FD ? void 0 : 0
      },
      pd = function(DD, JD, FD) {
        return DD && DD.length ? oU()(DD, KU()(FD, "type.defaultProps.domain")) ? JD : DD : JD
      },
      zd = function(DD, JD) {
        var FD = DD.type.defaultProps ? Cx(Cx({}, DD.type.defaultProps), DD.props) : DD.props,
          kD = FD.dataKey,
          sD = FD.name,
          UD = FD.unit,
          xD = FD.formatter,
          dD = FD.tooltipType,
          uD = FD.chartType,
          pD = FD.hide;
        return Cx(Cx({}, (0, Sx.e)(DD, !1)), {}, {
          dataKey: kD,
          unit: UD,
          formatter: xD,
          name: sD || kD,
          color: ix(DD),
          value: Vx(JD, kD),
          type: dD,
          payload: JD,
          chartType: uD,
          hide: pD
        })
      }
  },
  8855: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => tD,
      h: () => jD
    });
    var kD = FD(8711);

    function sD(DD) {
      return sD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, sD(DD)
    }

    function UD(DD, JD) {
      var FD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var kD = Object.getOwnPropertySymbols(DD);
        JD && (kD = kD.filter((function(JD) {
          return Object.getOwnPropertyDescriptor(DD, JD).enumerable
        }))), FD.push.apply(FD, kD)
      }
      return FD
    }

    function xD(DD) {
      for (var JD = 1; JD < arguments.length; JD++) {
        var FD = null != arguments[JD] ? arguments[JD] : {};
        JD % 2 ? UD(Object(FD), !0).forEach((function(JD) {
          dD(DD, JD, FD[JD])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(FD)) : UD(Object(FD)).forEach((function(JD) {
          Object.defineProperty(DD, JD, Object.getOwnPropertyDescriptor(FD, JD))
        }))
      }
      return DD
    }

    function dD(DD, JD, FD) {
      return (JD = function(DD) {
        var JD = function(DD, JD) {
          if ("object" != sD(DD) || !DD) return DD;
          var FD = DD[Symbol.toPrimitive];
          if (void 0 !== FD) {
            var kD = FD.call(DD, JD || "default");
            if ("object" != sD(kD)) return kD;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === JD ? String : Number)(DD)
        }(DD, "string");
        return "symbol" == sD(JD) ? JD : JD + ""
      }(JD)) in DD ? Object.defineProperty(DD, JD, {
        value: FD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[JD] = FD, DD
    }
    var uD = {
        widthCache: {},
        cacheCount: 0
      },
      pD = {
        position: "absolute",
        top: "-20000px",
        left: 0,
        padding: 0,
        margin: 0,
        border: "none",
        whiteSpace: "pre"
      },
      zD = "recharts_measurement_span";
    var jD = function(DD) {
        var JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (void 0 === DD || null === DD || kD.c.isSsr) return {
          width: 0,
          height: 0
        };
        var FD = function(DD) {
            var JD = xD({}, DD);
            return Object.keys(JD).forEach((function(DD) {
              JD[DD] || delete JD[DD]
            })), JD
          }(JD),
          sD = JSON.stringify({
            text: DD,
            copyStyle: FD
          });
        if (uD.widthCache[sD]) return uD.widthCache[sD];
        try {
          var UD = document.getElementById(zD);
          UD || ((UD = document.createElement("span")).setAttribute("id", zD), UD.setAttribute("aria-hidden", "true"), document.body.appendChild(UD));
          var dD = xD(xD({}, pD), FD);
          Object.assign(UD.style, dD), UD.textContent = "".concat(DD);
          var jD = UD.getBoundingClientRect(),
            tD = {
              width: jD.width,
              height: jD.height
            };
          return uD.widthCache[sD] = tD, ++uD.cacheCount > 2e3 && (uD.cacheCount = 0, uD.widthCache = {}), tD
        } catch (eD) {
          return {
            width: 0,
            height: 0
          }
        }
      },
      tD = function(DD) {
        return {
          top: DD.top + window.scrollY - document.documentElement.clientTop,
          left: DD.left + window.scrollX - document.documentElement.clientLeft
        }
      }
  },
  7928: (DD, JD, FD) => {
    FD.d(JD, {
      A: () => hD,
      B: () => yD,
      F: () => eD,
      J: () => LD,
      d: () => CD,
      h: () => ID,
      i: () => fD,
      m: () => cD,
      o: () => SD,
      r: () => nD,
      s: () => qD,
      w: () => rD,
      y: () => GD
    });
    var kD = FD(7935),
      sD = FD.n(kD),
      UD = FD(7946),
      xD = FD.n(UD),
      dD = FD(7959),
      uD = FD.n(dD),
      pD = FD(7953),
      zD = FD.n(pD),
      jD = FD(8183),
      tD = FD.n(jD),
      eD = function(DD) {
        return 0 === DD ? 0 : DD > 0 ? 1 : -1
      },
      yD = function(DD) {
        return sD()(DD) && DD.indexOf("%") === DD.length - 1
      },
      hD = function(DD) {
        return zD()(DD) && !xD()(DD)
      },
      rD = function(DD) {
        return tD()(DD)
      },
      GD = function(DD) {
        return hD(DD) || sD()(DD)
      },
      BD = 0,
      LD = function(DD) {
        var JD = ++BD;
        return "".concat(DD || "").concat(JD)
      },
      SD = function(DD, JD) {
        var FD, kD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          UD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (!hD(DD) && !sD()(DD)) return kD;
        if (yD(DD)) {
          var dD = DD.indexOf("%");
          FD = JD * parseFloat(DD.slice(0, dD)) / 100
        } else FD = +DD;
        return xD()(FD) && (FD = kD), UD && FD > JD && (FD = JD), FD
      },
      fD = function(DD) {
        if (!DD) return null;
        var JD = Object.keys(DD);
        return JD && JD.length ? DD[JD[0]] : null
      },
      nD = function(DD) {
        if (!Array.isArray(DD)) return !1;
        for (var JD = DD.length, FD = {}, kD = 0; kD < JD; kD++) {
          if (FD[DD[kD]]) return !0;
          FD[DD[kD]] = !0
        }
        return !1
      },
      qD = function(DD, JD) {
        return hD(DD) && hD(JD) ? function(FD) {
          return DD + FD * (JD - DD)
        } : function() {
          return JD
        }
      };

    function ID(DD, JD, FD) {
      return DD && DD.length ? DD.find((function(DD) {
        return DD && ("function" === typeof JD ? JD(DD) : uD()(DD, JD)) === FD
      })) : null
    }
    var cD = function(DD) {
        if (!DD || !DD.length) return null;
        for (var JD = DD.length, FD = 0, kD = 0, sD = 0, UD = 0, xD = 1 / 0, dD = -1 / 0, uD = 0, pD = 0, zD = 0; zD < JD; zD++) FD += uD = DD[zD].cx || 0, kD += pD = DD[zD].cy || 0, sD += uD * pD, UD += uD * uD, xD = Math.min(xD, uD), dD = Math.max(dD, uD);
        var jD = JD * UD !== FD * FD ? (JD * sD - FD * kD) / (JD * UD - FD * FD) : 0;
        return {
          xmin: xD,
          xmax: dD,
          a: jD,
          b: (kD - jD * FD) / JD
        }
      },
      CD = function(DD, JD) {
        return hD(DD) && hD(JD) ? DD - JD : sD()(DD) && sD()(JD) ? DD.localeCompare(JD) : DD instanceof Date && JD instanceof Date ? DD.getTime() - JD.getTime() : String(DD).localeCompare(String(JD))
      }
  },
  8711: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => kD
    });
    var kD = {
      isSsr: !("undefined" !== typeof window && window.document && window.document.createElement && window.setTimeout),
      get: function(DD) {
        return kD[DD]
      },
      set: function(DD, JD) {
        if ("string" === typeof DD) kD[DD] = JD;
        else {
          var FD = Object.keys(DD);
          FD && FD.length && FD.forEach((function(JD) {
            kD[JD] = DD[JD]
          }))
        }
      }
    }
  },
  8973: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => kD
    });
    var kD = function(DD, JD) {
      var FD = DD.alwaysShow,
        kD = DD.ifOverflow;
      return FD && (kD = "extendDomain"), kD === JD
    }
  },
  8189: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => kD
    });
    var kD = function(DD, JD) {
      for (var FD = arguments.length, kD = new Array(FD > 2 ? FD - 2 : 0), sD = 2; sD < FD; sD++) kD[sD - 2] = arguments[sD]
    }
  },
  8964: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => dD,
      c: () => tD,
      d: () => pD
    });
    FD(8183), FD(66), FD(8038);

    function kD(DD) {
      return kD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, kD(DD)
    }

    function sD(DD, JD) {
      var FD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var kD = Object.getOwnPropertySymbols(DD);
        JD && (kD = kD.filter((function(JD) {
          return Object.getOwnPropertyDescriptor(DD, JD).enumerable
        }))), FD.push.apply(FD, kD)
      }
      return FD
    }

    function UD(DD) {
      for (var JD = 1; JD < arguments.length; JD++) {
        var FD = null != arguments[JD] ? arguments[JD] : {};
        JD % 2 ? sD(Object(FD), !0).forEach((function(JD) {
          xD(DD, JD, FD[JD])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(FD)) : sD(Object(FD)).forEach((function(JD) {
          Object.defineProperty(DD, JD, Object.getOwnPropertyDescriptor(FD, JD))
        }))
      }
      return DD
    }

    function xD(DD, JD, FD) {
      return (JD = function(DD) {
        var JD = function(DD, JD) {
          if ("object" != kD(DD) || !DD) return DD;
          var FD = DD[Symbol.toPrimitive];
          if (void 0 !== FD) {
            var sD = FD.call(DD, JD || "default");
            if ("object" != kD(sD)) return sD;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === JD ? String : Number)(DD)
        }(DD, "string");
        return "symbol" == kD(JD) ? JD : JD + ""
      }(JD)) in DD ? Object.defineProperty(DD, JD, {
        value: FD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[JD] = FD, DD
    }
    var dD = Math.PI / 180,
      uD = function(DD) {
        return 180 * DD / Math.PI
      },
      pD = function(DD, JD, FD, kD) {
        return {
          x: DD + Math.cos(-dD * kD) * FD,
          y: JD + Math.sin(-dD * kD) * FD
        }
      },
      zD = function(DD, JD) {
        var FD = DD.x,
          kD = DD.y,
          sD = JD.cx,
          UD = JD.cy,
          xD = function(DD, JD) {
            var FD = DD.x,
              kD = DD.y,
              sD = JD.x,
              UD = JD.y;
            return Math.sqrt(Math.pow(FD - sD, 2) + Math.pow(kD - UD, 2))
          }({
            x: FD,
            y: kD
          }, {
            x: sD,
            y: UD
          });
        if (xD <= 0) return {
          radius: xD
        };
        var dD = (FD - sD) / xD,
          pD = Math.acos(dD);
        return kD > UD && (pD = 2 * Math.PI - pD), {
          radius: xD,
          angle: uD(pD),
          angleInRadian: pD
        }
      },
      jD = function(DD, JD) {
        var FD = JD.startAngle,
          kD = JD.endAngle,
          sD = Math.floor(FD / 360),
          UD = Math.floor(kD / 360);
        return DD + 360 * Math.min(sD, UD)
      },
      tD = function(DD, JD) {
        var FD = DD.x,
          kD = DD.y,
          sD = zD({
            x: FD,
            y: kD
          }, JD),
          xD = sD.radius,
          dD = sD.angle,
          uD = JD.innerRadius,
          pD = JD.outerRadius;
        if (xD < uD || xD > pD) return !1;
        if (0 === xD) return !0;
        var tD, eD = function(DD) {
            var JD = DD.startAngle,
              FD = DD.endAngle,
              kD = Math.floor(JD / 360),
              sD = Math.floor(FD / 360),
              UD = Math.min(kD, sD);
            return {
              startAngle: JD - 360 * UD,
              endAngle: FD - 360 * UD
            }
          }(JD),
          yD = eD.startAngle,
          hD = eD.endAngle,
          rD = dD;
        if (yD <= hD) {
          for (; rD > hD;) rD -= 360;
          for (; rD < yD;) rD += 360;
          tD = rD >= yD && rD <= hD
        } else {
          for (; rD > yD;) rD -= 360;
          for (; rD < hD;) rD += 360;
          tD = rD >= hD && rD <= yD
        }
        return tD ? UD(UD({}, JD), {}, {
          radius: xD,
          angle: jD(rD, JD)
        }) : null
      }
  },
  8195: (DD, JD, FD) => {
    FD.d(JD, {
      C: () => bD,
      e: () => KD,
      h: () => ZD,
      j: () => VD,
      m: () => qD,
      n: () => ND,
      r: () => mD,
      s: () => ED,
      u: () => aD,
      y: () => MD
    });
    var kD = FD(7959),
      sD = FD.n(kD),
      UD = FD(8183),
      xD = FD.n(UD),
      dD = FD(7935),
      uD = FD.n(dD),
      pD = FD(8038),
      zD = FD.n(pD),
      jD = FD(7847),
      tD = FD.n(jD),
      eD = FD(66),
      yD = FD(8201),
      hD = FD(7928),
      rD = FD(8208),
      GD = FD(8214),
      BD = ["children"],
      LD = ["children"];

    function SD(DD, JD) {
      if (null == DD) return {};
      var FD, kD, sD = function(DD, JD) {
        if (null == DD) return {};
        var FD = {};
        for (var kD in DD)
          if (Object.prototype.hasOwnProperty.call(DD, kD)) {
            if (JD.indexOf(kD) >= 0) continue;
            FD[kD] = DD[kD]
          } return FD
      }(DD, JD);
      if (Object.getOwnPropertySymbols) {
        var UD = Object.getOwnPropertySymbols(DD);
        for (kD = 0; kD < UD.length; kD++) FD = UD[kD], JD.indexOf(FD) >= 0 || Object.prototype.propertyIsEnumerable.call(DD, FD) && (sD[FD] = DD[FD])
      }
      return sD
    }

    function fD(DD) {
      return fD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, fD(DD)
    }
    var nD = {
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
      qD = function(DD) {
        return "string" === typeof DD ? DD : DD ? DD.displayName || DD.name || "Component" : ""
      },
      ID = null,
      cD = null,
      CD = function DD(JD) {
        if (JD === ID && Array.isArray(cD)) return cD;
        var FD = [];
        return eD.Children.forEach(JD, (function(JD) {
          xD()(JD) || ((0, yD.isFragment)(JD) ? FD = FD.concat(DD(JD.props.children)) : FD.push(JD))
        })), cD = FD, ID = JD, FD
      };

    function ZD(DD, JD) {
      var FD = [],
        kD = [];
      return kD = Array.isArray(JD) ? JD.map((function(DD) {
        return qD(DD)
      })) : [qD(JD)], CD(DD).forEach((function(DD) {
        var JD = sD()(DD, "type.displayName") || sD()(DD, "type.name"); - 1 !== kD.indexOf(JD) && FD.push(DD)
      })), FD
    }

    function VD(DD, JD) {
      var FD = ZD(DD, JD);
      return FD && FD[0]
    }
    var bD = function(DD) {
        if (!DD || !DD.props) return !1;
        var JD = DD.props,
          FD = JD.width,
          kD = JD.height;
        return !(!(0, hD.A)(FD) || FD <= 0 || !(0, hD.A)(kD) || kD <= 0)
      },
      TD = ["a", "altGlyph", "altGlyphDef", "altGlyphItem", "animate", "animateColor", "animateMotion", "animateTransform", "circle", "clipPath", "color-profile", "cursor", "defs", "desc", "ellipse", "feBlend", "feColormatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence", "filter", "font", "font-face", "font-face-format", "font-face-name", "font-face-url", "foreignObject", "g", "glyph", "glyphRef", "hkern", "image", "line", "lineGradient", "marker", "mask", "metadata", "missing-glyph", "mpath", "path", "pattern", "polygon", "polyline", "radialGradient", "rect", "script", "set", "stop", "style", "svg", "switch", "symbol", "text", "textPath", "title", "tref", "tspan", "use", "view", "vkern"],
      iD = function(DD) {
        return DD && DD.type && uD()(DD.type) && TD.indexOf(DD.type) >= 0
      },
      mD = function(DD) {
        return DD && "object" === fD(DD) && "clipDot" in DD
      },
      KD = function(DD, JD, FD) {
        if (!DD || "function" === typeof DD || "boolean" === typeof DD) return null;
        var kD = DD;
        if ((0, eD.isValidElement)(DD) && (kD = DD.props), !tD()(kD)) return null;
        var sD = {};
        return Object.keys(kD).forEach((function(DD) {
          var UD;
          (function(DD, JD, FD, kD) {
            var sD, UD = null !== (sD = null === GD.h || void 0 === GD.h ? void 0 : GD.h[kD]) && void 0 !== sD ? sD : [];
            return JD.startsWith("data-") || !zD()(DD) && (kD && UD.includes(JD) || GD.j.includes(JD)) || FD && GD.e.includes(JD)
          })(null === (UD = kD) || void 0 === UD ? void 0 : UD[DD], DD, JD, FD) && (sD[DD] = kD[DD])
        })), sD
      },
      ED = function DD(JD, FD) {
        if (JD === FD) return !0;
        var kD = eD.Children.count(JD);
        if (kD !== eD.Children.count(FD)) return !1;
        if (0 === kD) return !0;
        if (1 === kD) return YD(Array.isArray(JD) ? JD[0] : JD, Array.isArray(FD) ? FD[0] : FD);
        for (var sD = 0; sD < kD; sD++) {
          var UD = JD[sD],
            xD = FD[sD];
          if (Array.isArray(UD) || Array.isArray(xD)) {
            if (!DD(UD, xD)) return !1
          } else if (!YD(UD, xD)) return !1
        }
        return !0
      },
      YD = function(DD, JD) {
        if (xD()(DD) && xD()(JD)) return !0;
        if (!xD()(DD) && !xD()(JD)) {
          var FD = DD.props || {},
            kD = FD.children,
            sD = SD(FD, BD),
            UD = JD.props || {},
            dD = UD.children,
            uD = SD(UD, LD);
          return kD && dD ? (0, rD.e)(sD, uD) && ED(kD, dD) : !kD && !dD && (0, rD.e)(sD, uD)
        }
        return !1
      },
      MD = function(DD, JD) {
        var FD = [],
          kD = {};
        return CD(DD).forEach((function(DD, sD) {
          if (iD(DD)) FD.push(DD);
          else if (DD) {
            var UD = qD(DD.type),
              xD = JD[UD] || {},
              dD = xD.handler,
              uD = xD.once;
            if (dD && (!uD || !kD[UD])) {
              var pD = dD(DD, UD, sD);
              FD.push(pD), kD[UD] = !0
            }
          }
        })), FD
      },
      ND = function(DD) {
        var JD = DD && DD.type;
        return JD && nD[JD] ? nD[JD] : null
      },
      aD = function(DD, JD) {
        return CD(JD).indexOf(DD)
      }
  },
  8208: (DD, JD, FD) => {
    function kD(DD, JD) {
      for (var FD in DD)
        if ({}.hasOwnProperty.call(DD, FD) && (!{}.hasOwnProperty.call(JD, FD) || DD[FD] !== JD[FD])) return !1;
      for (var kD in JD)
        if ({}.hasOwnProperty.call(JD, kD) && !{}.hasOwnProperty.call(DD, kD)) return !1;
      return !0
    }
    FD.d(JD, {
      e: () => kD
    })
  },
  8950: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => zD
    });
    var kD = FD(8773),
      sD = FD(8861),
      UD = FD(8195);

    function xD(DD) {
      return xD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, xD(DD)
    }

    function dD(DD, JD) {
      var FD = Object.keys(DD);
      if (Object.getOwnPropertySymbols) {
        var kD = Object.getOwnPropertySymbols(DD);
        JD && (kD = kD.filter((function(JD) {
          return Object.getOwnPropertyDescriptor(DD, JD).enumerable
        }))), FD.push.apply(FD, kD)
      }
      return FD
    }

    function uD(DD) {
      for (var JD = 1; JD < arguments.length; JD++) {
        var FD = null != arguments[JD] ? arguments[JD] : {};
        JD % 2 ? dD(Object(FD), !0).forEach((function(JD) {
          pD(DD, JD, FD[JD])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(FD)) : dD(Object(FD)).forEach((function(JD) {
          Object.defineProperty(DD, JD, Object.getOwnPropertyDescriptor(FD, JD))
        }))
      }
      return DD
    }

    function pD(DD, JD, FD) {
      return (JD = function(DD) {
        var JD = function(DD, JD) {
          if ("object" != xD(DD) || !DD) return DD;
          var FD = DD[Symbol.toPrimitive];
          if (void 0 !== FD) {
            var kD = FD.call(DD, JD || "default");
            if ("object" != xD(kD)) return kD;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === JD ? String : Number)(DD)
        }(DD, "string");
        return "symbol" == xD(JD) ? JD : JD + ""
      }(JD)) in DD ? Object.defineProperty(DD, JD, {
        value: FD,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : DD[JD] = FD, DD
    }
    var zD = function(DD) {
      var JD = DD.children,
        FD = DD.formattedGraphicalItems,
        xD = DD.legendWidth,
        dD = DD.legendContent,
        pD = (0, UD.j)(JD, kD.b);
      if (!pD) return null;
      var zD, jD = kD.b.defaultProps,
        tD = void 0 !== jD ? uD(uD({}, jD), pD.props) : {};
      return zD = pD.props && pD.props.payload ? pD.props && pD.props.payload : "children" === dD ? (FD || []).reduce((function(DD, JD) {
        var FD = JD.item,
          kD = JD.props,
          sD = kD.sectors || kD.data || [];
        return DD.concat(sD.map((function(DD) {
          return {
            type: pD.props.iconType || FD.props.legendType,
            value: DD.name,
            color: DD.fill,
            payload: DD
          }
        })))
      }), []) : (FD || []).map((function(DD) {
        var JD = DD.item,
          FD = JD.type.defaultProps,
          kD = void 0 !== FD ? uD(uD({}, FD), JD.props) : {},
          UD = kD.dataKey,
          xD = kD.name,
          dD = kD.legendType;
        return {
          inactive: kD.hide,
          dataKey: UD,
          type: tD.iconType || dD || "square",
          color: (0, sD.P)(JD),
          value: xD || UD,
          payload: kD
        }
      })), uD(uD(uD({}, tD), kD.b.getWithHeight(pD, xD)), {}, {
        payload: zD,
        item: pD
      })
    }
  },
  8713: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => dD
    });
    var kD = FD(8717),
      sD = FD.n(kD),
      UD = FD(8038),
      xD = FD.n(UD);

    function dD(DD, JD, FD) {
      return !0 === JD ? sD()(DD, FD) : xD()(JD) ? sD()(DD, JD) : DD
    }
  },
  8214: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => zD,
      h: () => pD,
      j: () => dD,
      l: () => jD,
      n: () => tD
    });
    var kD = FD(66),
      sD = FD(7847),
      UD = FD.n(sD);

    function xD(DD) {
      return xD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
        return typeof DD
      } : function(DD) {
        return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
      }, xD(DD)
    }
    var dD = ["aria-activedescendant", "aria-atomic", "aria-autocomplete", "aria-busy", "aria-checked", "aria-colcount", "aria-colindex", "aria-colspan", "aria-controls", "aria-current", "aria-describedby", "aria-details", "aria-disabled", "aria-errormessage", "aria-expanded", "aria-flowto", "aria-haspopup", "aria-hidden", "aria-invalid", "aria-keyshortcuts", "aria-label", "aria-labelledby", "aria-level", "aria-live", "aria-modal", "aria-multiline", "aria-multiselectable", "aria-orientation", "aria-owns", "aria-placeholder", "aria-posinset", "aria-pressed", "aria-readonly", "aria-relevant", "aria-required", "aria-roledescription", "aria-rowcount", "aria-rowindex", "aria-rowspan", "aria-selected", "aria-setsize", "aria-sort", "aria-valuemax", "aria-valuemin", "aria-valuenow", "aria-valuetext", "className", "color", "height", "id", "lang", "max", "media", "method", "min", "name", "style", "target", "width", "role", "tabIndex", "accentHeight", "accumulate", "additive", "alignmentBaseline", "allowReorder", "alphabetic", "amplitude", "arabicForm", "ascent", "attributeName", "attributeType", "autoReverse", "azimuth", "baseFrequency", "baselineShift", "baseProfile", "bbox", "Zj", "bias", "by", "calcMode", "capHeight", "clip", "clipPath", "clipPathUnits", "clipRule", "colorInterpolation", "colorInterpolationFilters", "colorProfile", "colorRendering", "contentScriptType", "contentStyleType", "cursor", "cx", "cy", "d", "decelerate", "descent", "diffuseConstant", "direction", "display", "divisor", "dominantBaseline", "dur", "dx", "dy", "edgeMode", "elevation", "enableBackground", "end", "exponent", "externalResourcesRequired", "fill", "fillOpacity", "fillRule", "filter", "filterRes", "filterUnits", "floodColor", "floodOpacity", "focusable", "fontFamily", "fontSize", "fontSizeAdjust", "fontStretch", "fontStyle", "fontVariant", "fontWeight", "format", "from", "fx", "fy", "g1", "g2", "glyphName", "glyphOrientationHorizontal", "glyphOrientationVertical", "glyphRef", "gradientTransform", "gradientUnits", "hanging", "horizAdvX", "horizOriginX", "href", "ideographic", "imageRendering", "in2", "in", "intercept", "k1", "k2", "k3", "k4", "k", "kernelMatrix", "kernelUnitLength", "kerning", "keyPoints", "keySplines", "keyTimes", "lengthAdjust", "letterSpacing", "lightingColor", "limitingConeAngle", "local", "markerEnd", "markerHeight", "markerMid", "markerStart", "markerUnits", "markerWidth", "mask", "maskContentUnits", "maskUnits", "mathematical", "mode", "numOctaves", "offset", "opacity", "operator", "order", "orient", "orientation", "origin", "overflow", "overlinePosition", "overlineThickness", "paintOrder", "panose1", "pathLength", "patternContentUnits", "patternTransform", "patternUnits", "pointerEvents", "pointsAtX", "pointsAtY", "pointsAtZ", "preserveAlpha", "preserveAspectRatio", "primitiveUnits", "r", "radius", "refX", "refY", "renderingIntent", "repeatCount", "repeatDur", "requiredExtensions", "requiredFeatures", "restart", "result", "rotate", "rx", "ry", "seed", "shapeRendering", "slope", "spacing", "specularConstant", "specularExponent", "speed", "spreadMethod", "startOffset", "stdDeviation", "stemh", "stemv", "stitchTiles", "stopColor", "stopOpacity", "strikethroughPosition", "strikethroughThickness", "string", "stroke", "strokeDasharray", "strokeDashoffset", "strokeLinecap", "strokeLinejoin", "strokeMiterlimit", "strokeOpacity", "strokeWidth", "surfaceScale", "systemLanguage", "tableValues", "targetX", "targetY", "textAnchor", "textDecoration", "textLength", "textRendering", "to", "transform", "u1", "u2", "underlinePosition", "underlineThickness", "unicode", "unicodeBidi", "unicodeRange", "unitsPerEm", "vAlphabetic", "values", "vectorEffect", "version", "vertAdvY", "vertOriginX", "vertOriginY", "vHanging", "vIdeographic", "viewTarget", "visibility", "vMathematical", "widths", "wordSpacing", "writingMode", "x1", "x2", "x", "xChannelSelector", "xHeight", "xlinkActuate", "xlinkArcrole", "xlinkHref", "xlinkRole", "xlinkShow", "xlinkTitle", "xlinkType", "xmlBase", "xmlLang", "xmlns", "xmlnsXlink", "xmlSpace", "y1", "y2", "y", "yChannelSelector", "z", "zoomAndPan", "ref", "key", "angle"],
      uD = ["points", "pathLength"],
      pD = {
        svg: ["viewBox", "children"],
        polygon: uD,
        polyline: uD
      },
      zD = ["dangerouslySetInnerHTML", "onCopy", "onCopyCapture", "onCut", "onCutCapture", "onPaste", "onPasteCapture", "onCompositionEnd", "onCompositionEndCapture", "onCompositionStart", "onCompositionStartCapture", "onCompositionUpdate", "onCompositionUpdateCapture", "onFocus", "onFocusCapture", "onBlur", "onBlurCapture", "onChange", "onChangeCapture", "onBeforeInput", "onBeforeInputCapture", "onInput", "onInputCapture", "onReset", "onResetCapture", "onSubmit", "onSubmitCapture", "onInvalid", "onInvalidCapture", "onLoad", "onLoadCapture", "onError", "onErrorCapture", "onKeyDown", "onKeyDownCapture", "onKeyPress", "onKeyPressCapture", "onKeyUp", "onKeyUpCapture", "onAbort", "onAbortCapture", "onCanPlay", "onCanPlayCapture", "onCanPlayThrough", "onCanPlayThroughCapture", "onDurationChange", "onDurationChangeCapture", "onEmptied", "onEmptiedCapture", "onEncrypted", "onEncryptedCapture", "onEnded", "onEndedCapture", "onLoadedData", "onLoadedDataCapture", "onLoadedMetadata", "onLoadedMetadataCapture", "onLoadStart", "onLoadStartCapture", "onPause", "onPauseCapture", "onPlay", "onPlayCapture", "onPlaying", "onPlayingCapture", "onProgress", "onProgressCapture", "onRateChange", "onRateChangeCapture", "onSeeked", "onSeekedCapture", "onSeeking", "onSeekingCapture", "onStalled", "onStalledCapture", "onSuspend", "onSuspendCapture", "onTimeUpdate", "onTimeUpdateCapture", "onVolumeChange", "onVolumeChangeCapture", "onWaiting", "onWaitingCapture", "onAuxClick", "onAuxClickCapture", "onClick", "onClickCapture", "onContextMenu", "onContextMenuCapture", "onDoubleClick", "onDoubleClickCapture", "onDrag", "onDragCapture", "onDragEnd", "onDragEndCapture", "onDragEnter", "onDragEnterCapture", "onDragExit", "onDragExitCapture", "onDragLeave", "onDragLeaveCapture", "onDragOver", "onDragOverCapture", "onDragStart", "onDragStartCapture", "onDrop", "onDropCapture", "onMouseDown", "onMouseDownCapture", "onMouseEnter", "onMouseLeave", "onMouseMove", "onMouseMoveCapture", "onMouseOut", "onMouseOutCapture", "onMouseOver", "onMouseOverCapture", "onMouseUp", "onMouseUpCapture", "onSelect", "onSelectCapture", "onTouchCancel", "onTouchCancelCapture", "onTouchEnd", "onTouchEndCapture", "onTouchMove", "onTouchMoveCapture", "onTouchStart", "onTouchStartCapture", "onPointerDown", "onPointerDownCapture", "onPointerMove", "onPointerMoveCapture", "onPointerUp", "onPointerUpCapture", "onPointerCancel", "onPointerCancelCapture", "onPointerEnter", "onPointerEnterCapture", "onPointerLeave", "onPointerLeaveCapture", "onPointerOver", "onPointerOverCapture", "onPointerOut", "onPointerOutCapture", "onGotPointerCapture", "onGotPointerCaptureCapture", "onLostPointerCapture", "onLostPointerCaptureCapture", "onScroll", "onScrollCapture", "onWheel", "onWheelCapture", "onAnimationStart", "onAnimationStartCapture", "onAnimationEnd", "onAnimationEndCapture", "onAnimationIteration", "onAnimationIterationCapture", "onTransitionEnd", "onTransitionEndCapture"],
      jD = function(DD, JD) {
        if (!DD || "function" === typeof DD || "boolean" === typeof DD) return null;
        var FD = DD;
        if ((0, kD.isValidElement)(DD) && (FD = DD.props), !UD()(FD)) return null;
        var sD = {};
        return Object.keys(FD).forEach((function(DD) {
          zD.includes(DD) && (sD[DD] = JD || function(JD) {
            return FD[DD](FD, JD)
          })
        })), sD
      },
      tD = function(DD, JD, FD) {
        if (!UD()(DD) || "object" !== xD(DD)) return null;
        var kD = null;
        return Object.keys(DD).forEach((function(sD) {
          var UD = DD[sD];
          zD.includes(sD) && "function" === typeof UD && (kD || (kD = {}), kD[sD] = function(DD, JD, FD) {
            return function(kD) {
              return DD(JD, FD, kD), null
            }
          }(UD, JD, FD))
        })), kD
      }
  },
  8204: (DD, JD) => {
    var FD, kD = Symbol.for("react.element"),
      sD = Symbol.for("react.portal"),
      UD = Symbol.for("react.fragment"),
      xD = Symbol.for("react.strict_mode"),
      dD = Symbol.for("react.profiler"),
      uD = Symbol.for("react.provider"),
      pD = Symbol.for("react.context"),
      zD = Symbol.for("react.server_context"),
      jD = Symbol.for("react.forward_ref"),
      tD = Symbol.for("react.suspense"),
      eD = Symbol.for("react.suspense_list"),
      yD = Symbol.for("react.memo"),
      hD = Symbol.for("react.lazy"),
      rD = Symbol.for("react.offscreen");

    function GD(DD) {
      if ("object" === typeof DD && null !== DD) {
        var JD = DD.$$typeof;
        switch (JD) {
          case kD:
            switch (DD = DD.type) {
              case UD:
              case dD:
              case xD:
              case tD:
              case eD:
                return DD;
              default:
                switch (DD = DD && DD.$$typeof) {
                  case zD:
                  case pD:
                  case jD:
                  case hD:
                  case yD:
                  case uD:
                    return DD;
                  default:
                    return JD
                }
            }
          case sD:
            return JD
        }
      }
    }
    FD = Symbol.for("react.module.reference"), JD.isFragment = function(DD) {
      return GD(DD) === UD
    }
  },
  8201: (DD, JD, FD) => {
    DD.exports = FD(8204)
  },
  7824: (DD, JD, FD) => {
    function kD(DD) {
      var JD, FD, sD = "";
      if ("string" == typeof DD || "number" == typeof DD) sD += DD;
      else if ("object" == typeof DD)
        if (Array.isArray(DD)) {
          var UD = DD.length;
          for (JD = 0; JD < UD; JD++) DD[JD] && (FD = kD(DD[JD])) && (sD && (sD += " "), sD += FD)
        } else
          for (FD in DD) DD[FD] && (sD && (sD += " "), sD += FD);
      return sD
    }
    FD.d(JD, {
      b: () => sD
    });
    const sD = function() {
      for (var DD, JD, FD = 0, sD = "", UD = arguments.length; FD < UD; FD++)(DD = arguments[FD]) && (JD = kD(DD)) && (sD && (sD += " "), sD += JD);
      return sD
    }
  },
  8864: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => UD,
      c: () => dD
    });
    var kD = FD(8873),
      sD = FD(8882);

    function UD() {
      var DD, JD, FD = (0, sD.b)().unknown(void 0),
        xD = FD.domain,
        dD = FD.range,
        uD = 0,
        pD = 1,
        zD = !1,
        jD = 0,
        tD = 0,
        eD = .5;

      function yD() {
        var FD = xD().length,
          kD = pD < uD,
          sD = kD ? pD : uD,
          UD = kD ? uD : pD;
        DD = (UD - sD) / Math.max(1, FD - jD + 2 * tD), zD && (DD = Math.floor(DD)), sD += (UD - sD - DD * (FD - jD)) * eD, JD = DD * (1 - jD), zD && (sD = Math.round(sD), JD = Math.round(JD));
        var yD = function(DD, JD, FD) {
          DD = +DD, JD = +JD, FD = (sD = arguments.length) < 2 ? (JD = DD, DD = 0, 1) : sD < 3 ? 1 : +FD;
          for (var kD = -1, sD = 0 | Math.max(0, Math.ceil((JD - DD) / FD)), UD = new Array(sD); ++kD < sD;) UD[kD] = DD + kD * FD;
          return UD
        }(FD).map((function(JD) {
          return sD + DD * JD
        }));
        return dD(kD ? yD.reverse() : yD)
      }
      return delete FD.unknown, FD.domain = function(DD) {
        return arguments.length ? (xD(DD), yD()) : xD()
      }, FD.range = function(DD) {
        return arguments.length ? ([uD, pD] = DD, uD = +uD, pD = +pD, yD()) : [uD, pD]
      }, FD.rangeRound = function(DD) {
        return [uD, pD] = DD, uD = +uD, pD = +pD, zD = !0, yD()
      }, FD.bandwidth = function() {
        return JD
      }, FD.step = function() {
        return DD
      }, FD.round = function(DD) {
        return arguments.length ? (zD = !!DD, yD()) : zD
      }, FD.padding = function(DD) {
        return arguments.length ? (jD = Math.min(1, tD = +DD), yD()) : jD
      }, FD.paddingInner = function(DD) {
        return arguments.length ? (jD = Math.min(1, DD), yD()) : jD
      }, FD.paddingOuter = function(DD) {
        return arguments.length ? (tD = +DD, yD()) : tD
      }, FD.align = function(DD) {
        return arguments.length ? (eD = Math.max(0, Math.min(1, DD)), yD()) : eD
      }, FD.copy = function() {
        return UD(xD(), [uD, pD]).round(zD).paddingInner(jD).paddingOuter(tD).align(eD)
      }, kD.h.apply(yD(), arguments)
    }

    function xD(DD) {
      var JD = DD.copy;
      return DD.padding = DD.paddingOuter, delete DD.paddingInner, delete DD.paddingOuter, DD.copy = function() {
        return xD(JD())
      }, DD
    }

    function dD() {
      return xD(UD.apply(null, arguments).paddingInner(1))
    }
  },
  8873: (DD, JD, FD) => {
    function kD(DD, JD) {
      switch (arguments.length) {
        case 0:
          break;
        case 1:
          this.range(DD);
          break;
        default:
          this.range(JD).domain(DD)
      }
      return this
    }

    function sD(DD, JD) {
      switch (arguments.length) {
        case 0:
          break;
        case 1:
          "function" === typeof DD ? this.interpolator(DD) : this.range(DD);
          break;
        default:
          this.domain(DD), "function" === typeof JD ? this.interpolator(JD) : this.range(JD)
      }
      return this
    }
    FD.d(JD, {
      d: () => sD,
      h: () => kD
    })
  },
  8882: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => zD,
      f: () => pD
    });
    class kD extends Map {
      constructor(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dD;
        if (super(), Object.defineProperties(this, {
            _intern: {
              value: new Map
            },
            _key: {
              value: JD
            }
          }), null != DD)
          for (const [FD, kD] of DD) this.set(FD, kD)
      }
      get(DD) {
        return super.get(sD(this, DD))
      }
      has(DD) {
        return super.has(sD(this, DD))
      }
      set(DD, JD) {
        return super.set(UD(this, DD), JD)
      }
      delete(DD) {
        return super.delete(xD(this, DD))
      }
    }
    Set;

    function sD(DD, JD) {
      let {
        _intern: FD,
        _key: kD
      } = DD;
      const sD = kD(JD);
      return FD.has(sD) ? FD.get(sD) : JD
    }

    function UD(DD, JD) {
      let {
        _intern: FD,
        _key: kD
      } = DD;
      const sD = kD(JD);
      return FD.has(sD) ? FD.get(sD) : (FD.set(sD, JD), JD)
    }

    function xD(DD, JD) {
      let {
        _intern: FD,
        _key: kD
      } = DD;
      const sD = kD(JD);
      return FD.has(sD) && (JD = FD.get(sD), FD.delete(sD)), JD
    }

    function dD(DD) {
      return null !== DD && "object" === typeof DD ? DD.valueOf() : DD
    }
    var uD = FD(8873);
    const pD = Symbol("implicit");

    function zD() {
      var DD = new kD,
        JD = [],
        FD = [],
        sD = pD;

      function UD(kD) {
        let UD = DD.get(kD);
        if (void 0 === UD) {
          if (sD !== pD) return sD;
          DD.set(kD, UD = JD.push(kD) - 1)
        }
        return FD[UD % FD.length]
      }
      return UD.domain = function(FD) {
        if (!arguments.length) return JD.slice();
        JD = [], DD = new kD;
        for (const kD of FD) DD.has(kD) || DD.set(kD, JD.push(kD) - 1);
        return UD
      }, UD.range = function(DD) {
        return arguments.length ? (FD = Array.from(DD), UD) : FD.slice()
      }, UD.unknown = function(DD) {
        return arguments.length ? (sD = DD, UD) : sD
      }, UD.copy = function() {
        return zD(JD, FD).unknown(sD)
      }, uD.h.apply(UD, arguments), UD
    }
  },
  8957: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => kD
    });
    Array.prototype.slice;

    function kD(DD) {
      return "object" === typeof DD && "length" in DD ? DD : Array.from(DD)
    }
  },
  8822: (DD, JD, FD) => {
    function kD(DD) {
      return function() {
        return DD
      }
    }
    FD.d(JD, {
      b: () => kD
    })
  },
  8831: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => pD
    });
    const kD = Math.PI,
      sD = 2 * kD,
      UD = 1e-6,
      xD = sD - UD;

    function dD(DD) {
      this._ += DD[0];
      for (let JD = 1, FD = DD.length; JD < FD; ++JD) this._ += arguments[JD] + DD[JD]
    }
    class uD {
      constructor(DD) {
        this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == DD ? dD : function(DD) {
          let JD = Math.floor(DD);
          if (!(JD >= 0)) throw new Error(`invalid digits: ${DD}`);
          if (JD > 15) return dD;
          const FD = 10 ** JD;
          return function(DD) {
            this._ += DD[0];
            for (let JD = 1, kD = DD.length; JD < kD; ++JD) this._ += Math.round(arguments[JD] * FD) / FD + DD[JD]
          }
        }(DD)
      }
      moveTo(DD, JD) {
        this._append`M${this._x0=this._x1=+DD},${this._y0=this._y1=+JD}`
      }
      closePath() {
        null !== this._x1 && (this._x1 = this._x0, this._y1 = this._y0, this._append`Z`)
      }
      lineTo(DD, JD) {
        this._append`L${this._x1=+DD},${this._y1=+JD}`
      }
      quadraticCurveTo(DD, JD, FD, kD) {
        this._append`Q${+DD},${+JD},${this._x1=+FD},${this._y1=+kD}`
      }
      bezierCurveTo(DD, JD, FD, kD, sD, UD) {
        this._append`C${+DD},${+JD},${+FD},${+kD},${this._x1=+sD},${this._y1=+UD}`
      }
      arcTo(DD, JD, FD, sD, xD) {
        if (DD = +DD, JD = +JD, FD = +FD, sD = +sD, (xD = +xD) < 0) throw new Error(`negative radius: ${xD}`);
        let dD = this._x1,
          uD = this._y1,
          pD = FD - DD,
          zD = sD - JD,
          jD = dD - DD,
          tD = uD - JD,
          eD = jD * jD + tD * tD;
        if (null === this._x1) this._append`M${this._x1=DD},${this._y1=JD}`;
        else if (eD > UD)
          if (Math.abs(tD * pD - zD * jD) > UD && xD) {
            let yD = FD - dD,
              hD = sD - uD,
              rD = pD * pD + zD * zD,
              GD = yD * yD + hD * hD,
              BD = Math.sqrt(rD),
              LD = Math.sqrt(eD),
              SD = xD * Math.tan((kD - Math.acos((rD + eD - GD) / (2 * BD * LD))) / 2),
              fD = SD / LD,
              nD = SD / BD;
            Math.abs(fD - 1) > UD && this._append`L${DD+fD*jD},${JD+fD*tD}`, this._append`A${xD},${xD},0,0,${+(tD*yD>jD*hD)},${this._x1=DD+nD*pD},${this._y1=JD+nD*zD}`
          } else this._append`L${this._x1=DD},${this._y1=JD}`;
        else;
      }
      arc(DD, JD, FD, dD, uD, pD) {
        if (DD = +DD, JD = +JD, pD = !!pD, (FD = +FD) < 0) throw new Error(`negative radius: ${FD}`);
        let zD = FD * Math.cos(dD),
          jD = FD * Math.sin(dD),
          tD = DD + zD,
          eD = JD + jD,
          yD = 1 ^ pD,
          hD = pD ? dD - uD : uD - dD;
        null === this._x1 ? this._append`M${tD},${eD}` : (Math.abs(this._x1 - tD) > UD || Math.abs(this._y1 - eD) > UD) && this._append`L${tD},${eD}`, FD && (hD < 0 && (hD = hD % sD + sD), hD > xD ? this._append`A${FD},${FD},0,1,${yD},${DD-zD},${JD-jD}A${FD},${FD},0,1,${yD},${this._x1=tD},${this._y1=eD}` : hD > UD && this._append`A${FD},${FD},0,${+(hD>=kD)},${yD},${this._x1=DD+FD*Math.cos(uD)},${this._y1=JD+FD*Math.sin(uD)}`)
      }
      rect(DD, JD, FD, kD) {
        this._append`M${this._x0=this._x1=+DD},${this._y0=this._y1=+JD}h${FD=+FD}v${+kD}h${-FD}Z`
      }
      toString() {
        return this._
      }
    }

    function pD(DD) {
      let JD = 3;
      return DD.digits = function(FD) {
        if (!arguments.length) return JD;
        if (null == FD) JD = null;
        else {
          const DD = Math.floor(FD);
          if (!(DD >= 0)) throw new RangeError(`invalid digits: ${FD}`);
          JD = DD
        }
        return DD
      }, () => new uD(JD)
    }
    uD.prototype
  },
  8685: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => UD
    });
    var kD = !0,
      sD = "Invariant failed";

    function UD(DD, JD) {
      if (!DD) {
        if (kD) throw new Error(sD);
        var FD = "function" === typeof JD ? JD() : JD,
          UD = FD ? "".concat(sD, ": ").concat(FD) : sD;
        throw new Error(UD)
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);