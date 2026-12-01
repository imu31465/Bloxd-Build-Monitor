/*! For license information please see pvr3rl.134.30ca945b.chunk.js.LICENSE.txt */
export const id = 134;
export const ids = [134];
export const modules = {
  7473: function(FF, jF, pF) {
    var HF;
    ! function() {
      var oF, vF = 1e9,
        WF = {
          precision: 20,
          rounding: 4,
          toExpNeg: -7,
          toExpPos: 21,
          LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
        },
        tF = !0,
        KF = "[DecimalError] ",
        zF = KF + "Invalid argument: ",
        CF = KF + "Exponent out of range: ",
        qF = Math.floor,
        gF = Math.pow,
        iF = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
        lF = 1e7,
        sF = 9007199254740991,
        ZF = qF(1286742750677284.5),
        yF = {};

      function JF(FF, jF) {
        var pF, HF, oF, vF, WF, KF, zF, CF, qF = FF.constructor,
          gF = qF.precision;
        if (!FF.s || !jF.s) return jF.s || (jF = new qF(FF)), tF ? IF(jF, gF) : jF;
        if (zF = FF.d, CF = jF.d, WF = FF.e, oF = jF.e, zF = zF.slice(), vF = WF - oF) {
          for (vF < 0 ? (HF = zF, vF = -vF, KF = CF.length) : (HF = CF, oF = WF, KF = zF.length), vF > (KF = (WF = Math.ceil(gF / 7)) > KF ? WF + 1 : KF + 1) && (vF = KF, HF.length = 1), HF.reverse(); vF--;) HF.push(0);
          HF.reverse()
        }
        for ((KF = zF.length) - (vF = CF.length) < 0 && (vF = KF, HF = CF, CF = zF, zF = HF), pF = 0; vF;) pF = (zF[--vF] = zF[vF] + CF[vF] + pF) / lF | 0, zF[vF] %= lF;
        for (pF && (zF.unshift(pF), ++oF), KF = zF.length; 0 == zF[--KF];) zF.pop();
        return jF.d = zF, jF.e = oF, tF ? IF(jF, gF) : jF
      }

      function RF(FF, jF, pF) {
        if (FF !== ~~FF || FF < jF || FF > pF) throw Error(zF + FF)
      }

      function DF(FF) {
        var jF, pF, HF, oF = FF.length - 1,
          vF = "",
          WF = FF[0];
        if (oF > 0) {
          for (vF += WF, jF = 1; jF < oF; jF++)(pF = 7 - (HF = FF[jF] + "").length) && (vF += XF(pF)), vF += HF;
          (pF = 7 - (HF = (WF = FF[jF]) + "").length) && (vF += XF(pF))
        } else if (0 === WF) return "0";
        for (; WF % 10 === 0;) WF /= 10;
        return vF + WF
      }
      yF.absoluteValue = yF.abs = function() {
        var FF = new this.constructor(this);
        return FF.s && (FF.s = 1), FF
      }, yF.comparedTo = yF.cmp = function(FF) {
        var jF, pF, HF, oF, vF = this;
        if (FF = new vF.constructor(FF), vF.s !== FF.s) return vF.s || -FF.s;
        if (vF.e !== FF.e) return vF.e > FF.e ^ vF.s < 0 ? 1 : -1;
        for (jF = 0, pF = (HF = vF.d.length) < (oF = FF.d.length) ? HF : oF; jF < pF; ++jF)
          if (vF.d[jF] !== FF.d[jF]) return vF.d[jF] > FF.d[jF] ^ vF.s < 0 ? 1 : -1;
        return HF === oF ? 0 : HF > oF ^ vF.s < 0 ? 1 : -1
      }, yF.decimalPlaces = yF.dp = function() {
        var FF = this,
          jF = FF.d.length - 1,
          pF = 7 * (jF - FF.e);
        if (jF = FF.d[jF])
          for (; jF % 10 == 0; jF /= 10) pF--;
        return pF < 0 ? 0 : pF
      }, yF.dividedBy = yF.div = function(FF) {
        return hF(this, new this.constructor(FF))
      }, yF.dividedToIntegerBy = yF.idiv = function(FF) {
        var jF = this.constructor;
        return IF(hF(this, new jF(FF), 0, 1), jF.precision)
      }, yF.equals = yF.eq = function(FF) {
        return !this.cmp(FF)
      }, yF.exponent = function() {
        return OF(this)
      }, yF.greaterThan = yF.gt = function(FF) {
        return this.cmp(FF) > 0
      }, yF.greaterThanOrEqualTo = yF.gte = function(FF) {
        return this.cmp(FF) >= 0
      }, yF.isInteger = yF.isint = function() {
        return this.e > this.d.length - 2
      }, yF.isNegative = yF.isneg = function() {
        return this.s < 0
      }, yF.isPositive = yF.ispos = function() {
        return this.s > 0
      }, yF.isZero = function() {
        return 0 === this.s
      }, yF.lessThan = yF.lt = function(FF) {
        return this.cmp(FF) < 0
      }, yF.lessThanOrEqualTo = yF.lte = function(FF) {
        return this.cmp(FF) < 1
      }, yF.logarithm = yF.log = function(FF) {
        var jF, pF = this,
          HF = pF.constructor,
          vF = HF.precision,
          WF = vF + 5;
        if (void 0 === FF) FF = new HF(10);
        else if ((FF = new HF(FF)).s < 1 || FF.eq(oF)) throw Error(KF + "NaN");
        if (pF.s < 1) throw Error(KF + (pF.s ? "NaN" : "-Infinity"));
        return pF.eq(oF) ? new HF(0) : (tF = !1, jF = hF(QF(pF, WF), QF(FF, WF), WF), tF = !0, IF(jF, vF))
      }, yF.minus = yF.sub = function(FF) {
        var jF = this;
        return FF = new jF.constructor(FF), jF.s == FF.s ? MF(jF, FF) : JF(jF, (FF.s = -FF.s, FF))
      }, yF.modulo = yF.mod = function(FF) {
        var jF, pF = this,
          HF = pF.constructor,
          oF = HF.precision;
        if (!(FF = new HF(FF)).s) throw Error(KF + "NaN");
        return pF.s ? (tF = !1, jF = hF(pF, FF, 0, 1).times(FF), tF = !0, pF.minus(jF)) : IF(new HF(pF), oF)
      }, yF.naturalExponential = yF.exp = function() {
        return bF(this)
      }, yF.naturalLogarithm = yF.ln = function() {
        return QF(this)
      }, yF.negated = yF.neg = function() {
        var FF = new this.constructor(this);
        return FF.s = -FF.s || 0, FF
      }, yF.plus = yF.add = function(FF) {
        var jF = this;
        return FF = new jF.constructor(FF), jF.s == FF.s ? JF(jF, FF) : MF(jF, (FF.s = -FF.s, FF))
      }, yF.precision = yF.sd = function(FF) {
        var jF, pF, HF, oF = this;
        if (void 0 !== FF && FF !== !!FF && 1 !== FF && 0 !== FF) throw Error(zF + FF);
        if (jF = OF(oF) + 1, pF = 7 * (HF = oF.d.length - 1) + 1, HF = oF.d[HF]) {
          for (; HF % 10 == 0; HF /= 10) pF--;
          for (HF = oF.d[0]; HF >= 10; HF /= 10) pF++
        }
        return FF && jF > pF ? jF : pF
      }, yF.squareRoot = yF.sqrt = function() {
        var FF, jF, pF, HF, oF, vF, WF, zF = this,
          CF = zF.constructor;
        if (zF.s < 1) {
          if (!zF.s) return new CF(0);
          throw Error(KF + "NaN")
        }
        for (FF = OF(zF), tF = !1, 0 == (oF = Math.sqrt(+zF)) || oF == 1 / 0 ? (((jF = DF(zF.d)).length + FF) % 2 == 0 && (jF += "0"), oF = Math.sqrt(jF), FF = qF((FF + 1) / 2) - (FF < 0 || FF % 2), HF = new CF(jF = oF == 1 / 0 ? "1e" + FF : (jF = oF.toExponential()).slice(0, jF.indexOf("e") + 1) + FF)) : HF = new CF(oF.toString()), oF = WF = (pF = CF.precision) + 3;;)
          if (HF = (vF = HF).plus(hF(zF, vF, WF + 2)).times(.5), DF(vF.d).slice(0, WF) === (jF = DF(HF.d)).slice(0, WF)) {
            if (jF = jF.slice(WF - 3, WF + 1), oF == WF && "4999" == jF) {
              if (IF(vF, pF + 1, 0), vF.times(vF).eq(zF)) {
                HF = vF;
                break
              }
            } else if ("9999" != jF) break;
            WF += 4
          } return tF = !0, IF(HF, pF)
      }, yF.times = yF.mul = function(FF) {
        var jF, pF, HF, oF, vF, WF, KF, zF, CF, qF = this,
          gF = qF.constructor,
          iF = qF.d,
          sF = (FF = new gF(FF)).d;
        if (!qF.s || !FF.s) return new gF(0);
        for (FF.s *= qF.s, pF = qF.e + FF.e, (zF = iF.length) < (CF = sF.length) && (vF = iF, iF = sF, sF = vF, WF = zF, zF = CF, CF = WF), vF = [], HF = WF = zF + CF; HF--;) vF.push(0);
        for (HF = CF; --HF >= 0;) {
          for (jF = 0, oF = zF + HF; oF > HF;) KF = vF[oF] + sF[HF] * iF[oF - HF - 1] + jF, vF[oF--] = KF % lF | 0, jF = KF / lF | 0;
          vF[oF] = (vF[oF] + jF) % lF | 0
        }
        for (; !vF[--WF];) vF.pop();
        return jF ? ++pF : vF.shift(), FF.d = vF, FF.e = pF, tF ? IF(FF, gF.precision) : FF
      }, yF.toDecimalPlaces = yF.todp = function(FF, jF) {
        var pF = this,
          HF = pF.constructor;
        return pF = new HF(pF), void 0 === FF ? pF : (RF(FF, 0, vF), void 0 === jF ? jF = HF.rounding : RF(jF, 0, 8), IF(pF, FF + OF(pF) + 1, jF))
      }, yF.toExponential = function(FF, jF) {
        var pF, HF = this,
          oF = HF.constructor;
        return void 0 === FF ? pF = TF(HF, !0) : (RF(FF, 0, vF), void 0 === jF ? jF = oF.rounding : RF(jF, 0, 8), pF = TF(HF = IF(new oF(HF), FF + 1, jF), !0, FF + 1)), pF
      }, yF.toFixed = function(FF, jF) {
        var pF, HF, oF = this,
          WF = oF.constructor;
        return void 0 === FF ? TF(oF) : (RF(FF, 0, vF), void 0 === jF ? jF = WF.rounding : RF(jF, 0, 8), pF = TF((HF = IF(new WF(oF), FF + OF(oF) + 1, jF)).abs(), !1, FF + OF(HF) + 1), oF.isneg() && !oF.isZero() ? "-" + pF : pF)
      }, yF.toInteger = yF.toint = function() {
        var FF = this,
          jF = FF.constructor;
        return IF(new jF(FF), OF(FF) + 1, jF.rounding)
      }, yF.toNumber = function() {
        return +this
      }, yF.toPower = yF.pow = function(FF) {
        var jF, pF, HF, vF, WF, zF, CF = this,
          gF = CF.constructor,
          iF = +(FF = new gF(FF));
        if (!FF.s) return new gF(oF);
        if (!(CF = new gF(CF)).s) {
          if (FF.s < 1) throw Error(KF + "Infinity");
          return CF
        }
        if (CF.eq(oF)) return CF;
        if (HF = gF.precision, FF.eq(oF)) return IF(CF, HF);
        if (zF = (jF = FF.e) >= (pF = FF.d.length - 1), WF = CF.s, zF) {
          if ((pF = iF < 0 ? -iF : iF) <= sF) {
            for (vF = new gF(oF), jF = Math.ceil(HF / 7 + 4), tF = !1; pF % 2 && LF((vF = vF.times(CF)).d, jF), 0 !== (pF = qF(pF / 2));) LF((CF = CF.times(CF)).d, jF);
            return tF = !0, FF.s < 0 ? new gF(oF).div(vF) : IF(vF, HF)
          }
        } else if (WF < 0) throw Error(KF + "NaN");
        return WF = WF < 0 && 1 & FF.d[Math.max(jF, pF)] ? -1 : 1, CF.s = 1, tF = !1, vF = FF.times(QF(CF, HF + 12)), tF = !0, (vF = bF(vF)).s = WF, vF
      }, yF.toPrecision = function(FF, jF) {
        var pF, HF, oF = this,
          WF = oF.constructor;
        return void 0 === FF ? HF = TF(oF, (pF = OF(oF)) <= WF.toExpNeg || pF >= WF.toExpPos) : (RF(FF, 1, vF), void 0 === jF ? jF = WF.rounding : RF(jF, 0, 8), HF = TF(oF = IF(new WF(oF), FF, jF), FF <= (pF = OF(oF)) || pF <= WF.toExpNeg, FF)), HF
      }, yF.toSignificantDigits = yF.tosd = function(FF, jF) {
        var pF = this.constructor;
        return void 0 === FF ? (FF = pF.precision, jF = pF.rounding) : (RF(FF, 1, vF), void 0 === jF ? jF = pF.rounding : RF(jF, 0, 8)), IF(new pF(this), FF, jF)
      }, yF.toString = yF.valueOf = yF.val = yF.toJSON = function() {
        var FF = this,
          jF = OF(FF),
          pF = FF.constructor;
        return TF(FF, jF <= pF.toExpNeg || jF >= pF.toExpPos)
      };
      var hF = function() {
        function FF(FF, jF) {
          var pF, HF = 0,
            oF = FF.length;
          for (FF = FF.slice(); oF--;) pF = FF[oF] * jF + HF, FF[oF] = pF % lF | 0, HF = pF / lF | 0;
          return HF && FF.unshift(HF), FF
        }

        function jF(FF, jF, pF, HF) {
          var oF, vF;
          if (pF != HF) vF = pF > HF ? 1 : -1;
          else
            for (oF = vF = 0; oF < pF; oF++)
              if (FF[oF] != jF[oF]) {
                vF = FF[oF] > jF[oF] ? 1 : -1;
                break
              } return vF
        }

        function pF(FF, jF, pF) {
          for (var HF = 0; pF--;) FF[pF] -= HF, HF = FF[pF] < jF[pF] ? 1 : 0, FF[pF] = HF * lF + FF[pF] - jF[pF];
          for (; !FF[0] && FF.length > 1;) FF.shift()
        }
        return function(HF, oF, vF, WF) {
          var tF, zF, CF, qF, gF, iF, sF, ZF, yF, JF, RF, DF, hF, bF, YF, XF, QF, mF, MF = HF.constructor,
            TF = HF.s == oF.s ? 1 : -1,
            LF = HF.d,
            xF = oF.d;
          if (!HF.s) return new MF(HF);
          if (!oF.s) throw Error(KF + "Division by zero");
          for (zF = HF.e - oF.e, QF = xF.length, YF = LF.length, ZF = (sF = new MF(TF)).d = [], CF = 0; xF[CF] == (LF[CF] || 0);) ++CF;
          if (xF[CF] > (LF[CF] || 0) && --zF, (DF = null == vF ? vF = MF.precision : WF ? vF + (OF(HF) - OF(oF)) + 1 : vF) < 0) return new MF(0);
          if (DF = DF / 7 + 2 | 0, CF = 0, 1 == QF)
            for (qF = 0, xF = xF[0], DF++;
              (CF < YF || qF) && DF--; CF++) hF = qF * lF + (LF[CF] || 0), ZF[CF] = hF / xF | 0, qF = hF % xF | 0;
          else {
            for ((qF = lF / (xF[0] + 1) | 0) > 1 && (xF = FF(xF, qF), LF = FF(LF, qF), QF = xF.length, YF = LF.length), bF = QF, JF = (yF = LF.slice(0, QF)).length; JF < QF;) yF[JF++] = 0;
            (mF = xF.slice()).unshift(0), XF = xF[0], xF[1] >= lF / 2 && ++XF;
            do {
              qF = 0, (tF = jF(xF, yF, QF, JF)) < 0 ? (RF = yF[0], QF != JF && (RF = RF * lF + (yF[1] || 0)), (qF = RF / XF | 0) > 1 ? (qF >= lF && (qF = lF - 1), 1 == (tF = jF(gF = FF(xF, qF), yF, iF = gF.length, JF = yF.length)) && (qF--, pF(gF, QF < iF ? mF : xF, iF))) : (0 == qF && (tF = qF = 1), gF = xF.slice()), (iF = gF.length) < JF && gF.unshift(0), pF(yF, gF, JF), -1 == tF && (tF = jF(xF, yF, QF, JF = yF.length)) < 1 && (qF++, pF(yF, QF < JF ? mF : xF, JF)), JF = yF.length) : 0 === tF && (qF++, yF = [0]), ZF[CF++] = qF, tF && yF[0] ? yF[JF++] = LF[bF] || 0 : (yF = [LF[bF]], JF = 1)
            } while ((bF++ < YF || void 0 !== yF[0]) && DF--)
          }
          return ZF[0] || ZF.shift(), sF.e = zF, IF(sF, WF ? vF + OF(sF) + 1 : vF)
        }
      }();

      function bF(FF, jF) {
        var pF, HF, vF, WF, KF, zF = 0,
          qF = 0,
          iF = FF.constructor,
          lF = iF.precision;
        if (OF(FF) > 16) throw Error(CF + OF(FF));
        if (!FF.s) return new iF(oF);
        for (null == jF ? (tF = !1, KF = lF) : KF = jF, WF = new iF(.03125); FF.abs().gte(.1);) FF = FF.times(WF), qF += 5;
        for (KF += Math.log(gF(2, qF)) / Math.LN10 * 2 + 5 | 0, pF = HF = vF = new iF(oF), iF.precision = KF;;) {
          if (HF = IF(HF.times(FF), KF), pF = pF.times(++zF), DF((WF = vF.plus(hF(HF, pF, KF))).d).slice(0, KF) === DF(vF.d).slice(0, KF)) {
            for (; qF--;) vF = IF(vF.times(vF), KF);
            return iF.precision = lF, null == jF ? (tF = !0, IF(vF, lF)) : vF
          }
          vF = WF
        }
      }

      function OF(FF) {
        for (var jF = 7 * FF.e, pF = FF.d[0]; pF >= 10; pF /= 10) jF++;
        return jF
      }

      function YF(FF, jF, pF) {
        if (jF > FF.LN10.sd()) throw tF = !0, pF && (FF.precision = pF), Error(KF + "LN10 precision limit exceeded");
        return IF(new FF(FF.LN10), jF)
      }

      function XF(FF) {
        for (var jF = ""; FF--;) jF += "0";
        return jF
      }

      function QF(FF, jF) {
        var pF, HF, vF, WF, zF, CF, qF, gF, iF, lF = 1,
          sF = FF,
          ZF = sF.d,
          yF = sF.constructor,
          JF = yF.precision;
        if (sF.s < 1) throw Error(KF + (sF.s ? "NaN" : "-Infinity"));
        if (sF.eq(oF)) return new yF(0);
        if (null == jF ? (tF = !1, gF = JF) : gF = jF, sF.eq(10)) return null == jF && (tF = !0), YF(yF, gF);
        if (gF += 10, yF.precision = gF, HF = (pF = DF(ZF)).charAt(0), WF = OF(sF), !(Math.abs(WF) < 15e14)) return qF = YF(yF, gF + 2, JF).times(WF + ""), sF = QF(new yF(HF + "." + pF.slice(1)), gF - 10).plus(qF), yF.precision = JF, null == jF ? (tF = !0, IF(sF, JF)) : sF;
        for (; HF < 7 && 1 != HF || 1 == HF && pF.charAt(1) > 3;) HF = (pF = DF((sF = sF.times(FF)).d)).charAt(0), lF++;
        for (WF = OF(sF), HF > 1 ? (sF = new yF("0." + pF), WF++) : sF = new yF(HF + "." + pF.slice(1)), CF = zF = sF = hF(sF.minus(oF), sF.plus(oF), gF), iF = IF(sF.times(sF), gF), vF = 3;;) {
          if (zF = IF(zF.times(iF), gF), DF((qF = CF.plus(hF(zF, new yF(vF), gF))).d).slice(0, gF) === DF(CF.d).slice(0, gF)) return CF = CF.times(2), 0 !== WF && (CF = CF.plus(YF(yF, gF + 2, JF).times(WF + ""))), CF = hF(CF, new yF(lF), gF), yF.precision = JF, null == jF ? (tF = !0, IF(CF, JF)) : CF;
          CF = qF, vF += 2
        }
      }

      function mF(FF, jF) {
        var pF, HF, oF;
        for ((pF = jF.indexOf(".")) > -1 && (jF = jF.replace(".", "")), (HF = jF.search(/e/i)) > 0 ? (pF < 0 && (pF = HF), pF += +jF.slice(HF + 1), jF = jF.substring(0, HF)) : pF < 0 && (pF = jF.length), HF = 0; 48 === jF.charCodeAt(HF);) ++HF;
        for (oF = jF.length; 48 === jF.charCodeAt(oF - 1);) --oF;
        if (jF = jF.slice(HF, oF)) {
          if (oF -= HF, pF = pF - HF - 1, FF.e = qF(pF / 7), FF.d = [], HF = (pF + 1) % 7, pF < 0 && (HF += 7), HF < oF) {
            for (HF && FF.d.push(+jF.slice(0, HF)), oF -= 7; HF < oF;) FF.d.push(+jF.slice(HF, HF += 7));
            HF = 7 - (jF = jF.slice(HF)).length
          } else HF -= oF;
          for (; HF--;) jF += "0";
          if (FF.d.push(+jF), tF && (FF.e > ZF || FF.e < -ZF)) throw Error(CF + pF)
        } else FF.s = 0, FF.e = 0, FF.d = [0];
        return FF
      }

      function IF(FF, jF, pF) {
        var HF, oF, vF, WF, KF, zF, iF, sF, yF = FF.d;
        for (WF = 1, vF = yF[0]; vF >= 10; vF /= 10) WF++;
        if ((HF = jF - WF) < 0) HF += 7, oF = jF, iF = yF[sF = 0];
        else {
          if ((sF = Math.ceil((HF + 1) / 7)) >= (vF = yF.length)) return FF;
          for (iF = vF = yF[sF], WF = 1; vF >= 10; vF /= 10) WF++;
          oF = (HF %= 7) - 7 + WF
        }
        if (void 0 !== pF && (KF = iF / (vF = gF(10, WF - oF - 1)) % 10 | 0, zF = jF < 0 || void 0 !== yF[sF + 1] || iF % vF, zF = pF < 4 ? (KF || zF) && (0 == pF || pF == (FF.s < 0 ? 3 : 2)) : KF > 5 || 5 == KF && (4 == pF || zF || 6 == pF && (HF > 0 ? oF > 0 ? iF / gF(10, WF - oF) : 0 : yF[sF - 1]) % 10 & 1 || pF == (FF.s < 0 ? 8 : 7))), jF < 1 || !yF[0]) return zF ? (vF = OF(FF), yF.length = 1, jF = jF - vF - 1, yF[0] = gF(10, (7 - jF % 7) % 7), FF.e = qF(-jF / 7) || 0) : (yF.length = 1, yF[0] = FF.e = FF.s = 0), FF;
        if (0 == HF ? (yF.length = sF, vF = 1, sF--) : (yF.length = sF + 1, vF = gF(10, 7 - HF), yF[sF] = oF > 0 ? (iF / gF(10, WF - oF) % gF(10, oF) | 0) * vF : 0), zF)
          for (;;) {
            if (0 == sF) {
              (yF[0] += vF) == lF && (yF[0] = 1, ++FF.e);
              break
            }
            if (yF[sF] += vF, yF[sF] != lF) break;
            yF[sF--] = 0, vF = 1
          }
        for (HF = yF.length; 0 === yF[--HF];) yF.pop();
        if (tF && (FF.e > ZF || FF.e < -ZF)) throw Error(CF + OF(FF));
        return FF
      }

      function MF(FF, jF) {
        var pF, HF, oF, vF, WF, KF, zF, CF, qF, gF, iF = FF.constructor,
          sF = iF.precision;
        if (!FF.s || !jF.s) return jF.s ? jF.s = -jF.s : jF = new iF(FF), tF ? IF(jF, sF) : jF;
        if (zF = FF.d, gF = jF.d, HF = jF.e, CF = FF.e, zF = zF.slice(), WF = CF - HF) {
          for ((qF = WF < 0) ? (pF = zF, WF = -WF, KF = gF.length) : (pF = gF, HF = CF, KF = zF.length), WF > (oF = Math.max(Math.ceil(sF / 7), KF) + 2) && (WF = oF, pF.length = 1), pF.reverse(), oF = WF; oF--;) pF.push(0);
          pF.reverse()
        } else {
          for ((qF = (oF = zF.length) < (KF = gF.length)) && (KF = oF), oF = 0; oF < KF; oF++)
            if (zF[oF] != gF[oF]) {
              qF = zF[oF] < gF[oF];
              break
            } WF = 0
        }
        for (qF && (pF = zF, zF = gF, gF = pF, jF.s = -jF.s), KF = zF.length, oF = gF.length - KF; oF > 0; --oF) zF[KF++] = 0;
        for (oF = gF.length; oF > WF;) {
          if (zF[--oF] < gF[oF]) {
            for (vF = oF; vF && 0 === zF[--vF];) zF[vF] = lF - 1;
            --zF[vF], zF[oF] += lF
          }
          zF[oF] -= gF[oF]
        }
        for (; 0 === zF[--KF];) zF.pop();
        for (; 0 === zF[0]; zF.shift()) --HF;
        return zF[0] ? (jF.d = zF, jF.e = HF, tF ? IF(jF, sF) : jF) : new iF(0)
      }

      function TF(FF, jF, pF) {
        var HF, oF = OF(FF),
          vF = DF(FF.d),
          WF = vF.length;
        return jF ? (pF && (HF = pF - WF) > 0 ? vF = vF.charAt(0) + "." + vF.slice(1) + XF(HF) : WF > 1 && (vF = vF.charAt(0) + "." + vF.slice(1)), vF = vF + (oF < 0 ? "e" : "e+") + oF) : oF < 0 ? (vF = "0." + XF(-oF - 1) + vF, pF && (HF = pF - WF) > 0 && (vF += XF(HF))) : oF >= WF ? (vF += XF(oF + 1 - WF), pF && (HF = pF - oF - 1) > 0 && (vF = vF + "." + XF(HF))) : ((HF = oF + 1) < WF && (vF = vF.slice(0, HF) + "." + vF.slice(HF)), pF && (HF = pF - WF) > 0 && (oF + 1 === WF && (vF += "."), vF += XF(HF))), FF.s < 0 ? "-" + vF : vF
      }

      function LF(FF, jF) {
        if (FF.length > jF) return FF.length = jF, !0
      }

      function xF(FF) {
        if (!FF || "object" !== typeof FF) throw Error(KF + "Object expected");
        var jF, pF, HF, oF = ["precision", 1, vF, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
        for (jF = 0; jF < oF.length; jF += 3)
          if (void 0 !== (HF = FF[pF = oF[jF]])) {
            if (!(qF(HF) === HF && HF >= oF[jF + 1] && HF <= oF[jF + 2])) throw Error(zF + pF + ": " + HF);
            this[pF] = HF
          } if (void 0 !== (HF = FF[pF = "LN10"])) {
          if (HF != Math.LN10) throw Error(zF + pF + ": " + HF);
          this[pF] = new this(HF)
        }
        return this
      }
      WF = function FF(jF) {
        var pF, HF, oF;

        function vF(FF) {
          var jF = this;
          if (!(jF instanceof vF)) return new vF(FF);
          if (jF.constructor = vF, FF instanceof vF) return jF.s = FF.s, jF.e = FF.e, void(jF.d = (FF = FF.d) ? FF.slice() : FF);
          if ("number" === typeof FF) {
            if (0 * FF !== 0) throw Error(zF + FF);
            if (FF > 0) jF.s = 1;
            else {
              if (!(FF < 0)) return jF.s = 0, jF.e = 0, void(jF.d = [0]);
              FF = -FF, jF.s = -1
            }
            return FF === ~~FF && FF < 1e7 ? (jF.e = 0, void(jF.d = [FF])) : mF(jF, FF.toString())
          }
          if ("string" !== typeof FF) throw Error(zF + FF);
          if (45 === FF.charCodeAt(0) ? (FF = FF.slice(1), jF.s = -1) : jF.s = 1, !iF.test(FF)) throw Error(zF + FF);
          mF(jF, FF)
        }
        if (vF.prototype = yF, vF.ROUND_UP = 0, vF.ROUND_DOWN = 1, vF.ROUND_CEIL = 2, vF.ROUND_FLOOR = 3, vF.ROUND_HALF_UP = 4, vF.ROUND_HALF_DOWN = 5, vF.ROUND_HALF_EVEN = 6, vF.ROUND_HALF_CEIL = 7, vF.ROUND_HALF_FLOOR = 8, vF.clone = FF, vF.config = vF.set = xF, void 0 === jF && (jF = {}), jF)
          for (oF = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], pF = 0; pF < oF.length;) jF.hasOwnProperty(HF = oF[pF++]) || (jF[HF] = this[HF]);
        return vF.config(jF), vF
      }(WF), WF.default = WF.Decimal = WF, oF = new WF(1), void 0 === (HF = function() {
        return WF
      }.call(jF, pF, jF, FF)) || (FF.exports = HF)
    }()
  },
  7069: (FF, jF, pF) => {
    var HF = pF(6524)(pF(6388), "DataView");
    FF.exports = HF
  },
  6504: (FF, jF, pF) => {
    var HF = pF(6507),
      oF = pF(6573),
      vF = pF(6576),
      WF = pF(6584),
      tF = pF(6586);

    function KF(FF) {
      var jF = -1,
        pF = null == FF ? 0 : FF.length;
      for (this.clear(); ++jF < pF;) {
        var HF = FF[jF];
        this.set(HF[0], HF[1])
      }
    }
    KF.prototype.clear = HF, KF.prototype.delete = oF, KF.prototype.get = vF, KF.prototype.has = WF, KF.prototype.set = tF, FF.exports = KF
  },
  6595: (FF, jF, pF) => {
    var HF = pF(6600),
      oF = pF(6608),
      vF = pF(6618),
      WF = pF(6627),
      tF = pF(6634);

    function KF(FF) {
      var jF = -1,
        pF = null == FF ? 0 : FF.length;
      for (this.clear(); ++jF < pF;) {
        var HF = FF[jF];
        this.set(HF[0], HF[1])
      }
    }
    KF.prototype.clear = HF, KF.prototype.delete = oF, KF.prototype.get = vF, KF.prototype.has = WF, KF.prototype.set = tF, FF.exports = KF
  },
  6642: (FF, jF, pF) => {
    var HF = pF(6524)(pF(6388), "Map");
    FF.exports = HF
  },
  6492: (FF, jF, pF) => {
    var HF = pF(6500),
      oF = pF(6646),
      vF = pF(6662),
      WF = pF(6670),
      tF = pF(6678);

    function KF(FF) {
      var jF = -1,
        pF = null == FF ? 0 : FF.length;
      for (this.clear(); ++jF < pF;) {
        var HF = FF[jF];
        this.set(HF[0], HF[1])
      }
    }
    KF.prototype.clear = HF, KF.prototype.delete = oF, KF.prototype.get = vF, KF.prototype.has = WF, KF.prototype.set = tF, FF.exports = KF
  },
  7075: (FF, jF, pF) => {
    var HF = pF(6524)(pF(6388), "Promise");
    FF.exports = HF
  },
  7083: (FF, jF, pF) => {
    var HF = pF(6524)(pF(6388), "Set");
    FF.exports = HF
  },
  6921: (FF, jF, pF) => {
    var HF = pF(6492),
      oF = pF(6924),
      vF = pF(6933);

    function WF(FF) {
      var jF = -1,
        pF = null == FF ? 0 : FF.length;
      for (this.__data__ = new HF; ++jF < pF;) this.add(FF[jF])
    }
    WF.prototype.add = WF.prototype.push = oF, WF.prototype.has = vF, FF.exports = WF
  },
  6862: (FF, jF, pF) => {
    var HF = pF(6595),
      oF = pF(6864),
      vF = pF(6867),
      WF = pF(6876),
      tF = pF(6885),
      KF = pF(6892);

    function zF(FF) {
      var jF = this.__data__ = new HF(FF);
      this.size = jF.size
    }
    zF.prototype.clear = oF, zF.prototype.delete = vF, zF.prototype.get = WF, zF.prototype.has = tF, zF.prototype.set = KF, FF.exports = zF
  },
  6424: (FF, jF, pF) => {
    var HF = pF(6388).Symbol;
    FF.exports = HF
  },
  6951: (FF, jF, pF) => {
    var HF = pF(6388).Uint8Array;
    FF.exports = HF
  },
  7086: (FF, jF, pF) => {
    var HF = pF(6524)(pF(6388), "WeakMap");
    FF.exports = HF
  },
  7211: FF => {
    FF.exports = function(FF, jF, pF) {
      switch (pF.length) {
        case 0:
          return FF.call(jF);
        case 1:
          return FF.call(jF, pF[0]);
        case 2:
          return FF.call(jF, pF[0], pF[1]);
        case 3:
          return FF.call(jF, pF[0], pF[1], pF[2])
      }
      return FF.apply(jF, pF)
    }
  },
  7538: FF => {
    FF.exports = function(FF, jF) {
      for (var pF = -1, HF = null == FF ? 0 : FF.length; ++pF < HF;)
        if (!jF(FF[pF], pF, FF)) return !1;
      return !0
    }
  },
  6993: FF => {
    FF.exports = function(FF, jF) {
      for (var pF = -1, HF = null == FF ? 0 : FF.length, oF = 0, vF = []; ++pF < HF;) {
        var WF = FF[pF];
        jF(WF, pF, FF) && (vF[oF++] = WF)
      }
      return vF
    }
  },
  7287: (FF, jF, pF) => {
    var HF = pF(7289);
    FF.exports = function(FF, jF) {
      return !!(null == FF ? 0 : FF.length) && HF(FF, jF, 0) > -1
    }
  },
  7313: FF => {
    FF.exports = function(FF, jF, pF) {
      for (var HF = -1, oF = null == FF ? 0 : FF.length; ++HF < oF;)
        if (pF(jF, FF[HF])) return !0;
      return !1
    }
  },
  7009: (FF, jF, pF) => {
    var HF = pF(7013),
      oF = pF(6837),
      vF = pF(6443),
      WF = pF(7015),
      tF = pF(6797),
      KF = pF(7029),
      zF = Object.prototype.hasOwnProperty;
    FF.exports = function(FF, jF) {
      var pF = vF(FF),
        CF = !pF && oF(FF),
        qF = !pF && !CF && WF(FF),
        gF = !pF && !CF && !qF && KF(FF),
        iF = pF || CF || qF || gF,
        lF = iF ? HF(FF.length, String) : [],
        sF = lF.length;
      for (var ZF in FF) !jF && !zF.call(FF, ZF) || iF && ("length" == ZF || qF && ("offset" == ZF || "parent" == ZF) || gF && ("buffer" == ZF || "byteLength" == ZF || "byteOffset" == ZF) || tF(ZF, sF)) || lF.push(ZF);
      return lF
    }
  },
  6703: FF => {
    FF.exports = function(FF, jF) {
      for (var pF = -1, HF = null == FF ? 0 : FF.length, oF = Array(HF); ++pF < HF;) oF[pF] = jF(FF[pF], pF, FF);
      return oF
    }
  },
  6826: FF => {
    FF.exports = function(FF, jF) {
      for (var pF = -1, HF = jF.length, oF = FF.length; ++pF < HF;) FF[oF + pF] = jF[pF];
      return FF
    }
  },
  6938: FF => {
    FF.exports = function(FF, jF) {
      for (var pF = -1, HF = null == FF ? 0 : FF.length; ++pF < HF;)
        if (jF(FF[pF], pF, FF)) return !0;
      return !1
    }
  },
  7372: FF => {
    FF.exports = function(FF) {
      return FF.split("")
    }
  },
  6612: (FF, jF, pF) => {
    var HF = pF(6614);
    FF.exports = function(FF, jF) {
      for (var pF = FF.length; pF--;)
        if (HF(FF[pF][0], jF)) return pF;
      return -1
    }
  },
  7528: (FF, jF, pF) => {
    var HF = pF(7235);
    FF.exports = function(FF, jF, pF) {
      "__proto__" == jF && HF ? HF(FF, jF, {
        configurable: !0,
        enumerable: !0,
        value: pF,
        writable: !0
      }) : FF[jF] = pF
    }
  },
  7161: (FF, jF, pF) => {
    var HF = pF(7163),
      oF = pF(7180)(HF);
    FF.exports = oF
  },
  7546: (FF, jF, pF) => {
    var HF = pF(7161);
    FF.exports = function(FF, jF) {
      var pF = !0;
      return HF(FF, (function(FF, HF, oF) {
        return pF = !!jF(FF, HF, oF)
      })), pF
    }
  },
  7441: (FF, jF, pF) => {
    var HF = pF(6411);
    FF.exports = function(FF, jF, pF) {
      for (var oF = -1, vF = FF.length; ++oF < vF;) {
        var WF = FF[oF],
          tF = jF(WF);
        if (null != tF && (void 0 === KF ? tF === tF && !HF(tF) : pF(tF, KF))) var KF = tF,
          zF = WF
      }
      return zF
    }
  },
  7297: FF => {
    FF.exports = function(FF, jF, pF, HF) {
      for (var oF = FF.length, vF = pF + (HF ? 1 : -1); HF ? vF-- : ++vF < oF;)
        if (jF(FF[vF], vF, FF)) return vF;
      return -1
    }
  },
  6821: (FF, jF, pF) => {
    var HF = pF(6826),
      oF = pF(6828);
    FF.exports = function FF(jF, pF, vF, WF, tF) {
      var KF = -1,
        zF = jF.length;
      for (vF || (vF = oF), tF || (tF = []); ++KF < zF;) {
        var CF = jF[KF];
        pF > 0 && vF(CF) ? pF > 1 ? FF(CF, pF - 1, vF, WF, tF) : HF(tF, CF) : WF || (tF[tF.length] = CF)
      }
      return tF
    }
  },
  7172: (FF, jF, pF) => {
    var HF = pF(7178)();
    FF.exports = HF
  },
  7163: (FF, jF, pF) => {
    var HF = pF(7172),
      oF = pF(7e3);
    FF.exports = function(FF, jF) {
      return FF && HF(FF, jF, oF)
    }
  },
  6459: (FF, jF, pF) => {
    var HF = pF(6465),
      oF = pF(6706);
    FF.exports = function(FF, jF) {
      for (var pF = 0, vF = (jF = HF(jF, FF)).length; null != FF && pF < vF;) FF = FF[oF(jF[pF++])];
      return pF && pF == vF ? FF : void 0
    }
  },
  6978: (FF, jF, pF) => {
    var HF = pF(6826),
      oF = pF(6443);
    FF.exports = function(FF, jF, pF) {
      var vF = jF(FF);
      return oF(FF) ? vF : HF(vF, pF(FF))
    }
  },
  6420: (FF, jF, pF) => {
    var HF = pF(6424),
      oF = pF(6426),
      vF = pF(6428),
      WF = HF ? HF.toStringTag : void 0;
    FF.exports = function(FF) {
      return null == FF ? void 0 === FF ? "[object Undefined]" : "[object Null]" : WF && WF in Object(FF) ? oF(FF) : vF(FF)
    }
  },
  7443: FF => {
    FF.exports = function(FF, jF) {
      return FF > jF
    }
  },
  7125: FF => {
    FF.exports = function(FF, jF) {
      return null != FF && jF in Object(FF)
    }
  },
  7289: (FF, jF, pF) => {
    var HF = pF(7297),
      oF = pF(7301),
      vF = pF(7307);
    FF.exports = function(FF, jF, pF) {
      return jF === jF ? vF(FF, jF, pF) : HF(FF, oF, pF)
    }
  },
  6843: (FF, jF, pF) => {
    var HF = pF(6420),
      oF = pF(6433);
    FF.exports = function(FF) {
      return oF(FF) && "[object Arguments]" == HF(FF)
    }
  },
  6899: (FF, jF, pF) => {
    var HF = pF(6908),
      oF = pF(6433);
    FF.exports = function FF(jF, pF, vF, WF, tF) {
      return jF === pF || (null == jF || null == pF || !oF(jF) && !oF(pF) ? jF !== jF && pF !== pF : HF(jF, pF, vF, WF, FF, tF))
    }
  },
  6908: (FF, jF, pF) => {
    var HF = pF(6862),
      oF = pF(6916),
      vF = pF(6948),
      WF = pF(6967),
      tF = pF(7062),
      KF = pF(6443),
      zF = pF(7015),
      CF = pF(7029),
      qF = "[object Arguments]",
      gF = "[object Array]",
      iF = "[object Object]",
      lF = Object.prototype.hasOwnProperty;
    FF.exports = function(FF, jF, pF, sF, ZF, yF) {
      var JF = KF(FF),
        RF = KF(jF),
        DF = JF ? gF : tF(FF),
        hF = RF ? gF : tF(jF),
        bF = (DF = DF == qF ? iF : DF) == iF,
        OF = (hF = hF == qF ? iF : hF) == iF,
        YF = DF == hF;
      if (YF && zF(FF)) {
        if (!zF(jF)) return !1;
        JF = !0, bF = !1
      }
      if (YF && !bF) return yF || (yF = new HF), JF || CF(FF) ? oF(FF, jF, pF, sF, ZF, yF) : vF(FF, jF, DF, pF, sF, ZF, yF);
      if (!(1 & pF)) {
        var XF = bF && lF.call(FF, "__wrapped__"),
          QF = OF && lF.call(jF, "__wrapped__");
        if (XF || QF) {
          var mF = XF ? FF.value() : FF,
            IF = QF ? jF.value() : jF;
          return yF || (yF = new HF), ZF(mF, IF, pF, sF, yF)
        }
      }
      return !!YF && (yF || (yF = new HF), WF(FF, jF, pF, sF, ZF, yF))
    }
  },
  6860: (FF, jF, pF) => {
    var HF = pF(6862),
      oF = pF(6899);
    FF.exports = function(FF, jF, pF, vF) {
      var WF = pF.length,
        tF = WF,
        KF = !vF;
      if (null == FF) return !tF;
      for (FF = Object(FF); WF--;) {
        var zF = pF[WF];
        if (KF && zF[2] ? zF[1] !== FF[zF[0]] : !(zF[0] in FF)) return !1
      }
      for (; ++WF < tF;) {
        var CF = (zF = pF[WF])[0],
          qF = FF[CF],
          gF = zF[1];
        if (KF && zF[2]) {
          if (void 0 === qF && !(CF in FF)) return !1
        } else {
          var iF = new HF;
          if (vF) var lF = vF(qF, gF, CF, FF, jF, iF);
          if (!(void 0 === lF ? oF(gF, qF, 3, vF, iF) : lF)) return !1
        }
      }
      return !0
    }
  },
  7301: FF => {
    FF.exports = function(FF) {
      return FF !== FF
    }
  },
  6532: (FF, jF, pF) => {
    var HF = pF(6535),
      oF = pF(6541),
      vF = pF(6375),
      WF = pF(6558),
      tF = /^\[object .+?Constructor\]$/,
      KF = Function.prototype,
      zF = Object.prototype,
      CF = KF.toString,
      qF = zF.hasOwnProperty,
      gF = RegExp("^" + CF.call(qF).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
    FF.exports = function(FF) {
      return !(!vF(FF) || oF(FF)) && (HF(FF) ? gF : tF).test(WF(FF))
    }
  },
  7032: (FF, jF, pF) => {
    var HF = pF(6420),
      oF = pF(6790),
      vF = pF(6433),
      WF = {};
    WF["[object Float32Array]"] = WF["[object Float64Array]"] = WF["[object Int8Array]"] = WF["[object Int16Array]"] = WF["[object Int32Array]"] = WF["[object Uint8Array]"] = WF["[object Uint8ClampedArray]"] = WF["[object Uint16Array]"] = WF["[object Uint32Array]"] = !0, WF["[object Arguments]"] = WF["[object Array]"] = WF["[object ArrayBuffer]"] = WF["[object Boolean]"] = WF["[object DataView]"] = WF["[object Date]"] = WF["[object Error]"] = WF["[object Function]"] = WF["[object Map]"] = WF["[object Number]"] = WF["[object Object]"] = WF["[object RegExp]"] = WF["[object Set]"] = WF["[object String]"] = WF["[object WeakMap]"] = !1, FF.exports = function(FF) {
      return vF(FF) && oF(FF.length) && !!WF[HF(FF)]
    }
  },
  6848: (FF, jF, pF) => {
    var HF = pF(6851),
      oF = pF(7114),
      vF = pF(7137),
      WF = pF(6443),
      tF = pF(7140);
    FF.exports = function(FF) {
      return "function" == typeof FF ? FF : null == FF ? vF : "object" == typeof FF ? WF(FF) ? oF(FF[0], FF[1]) : HF(FF) : tF(FF)
    }
  },
  7043: (FF, jF, pF) => {
    var HF = pF(7052),
      oF = pF(7054),
      vF = Object.prototype.hasOwnProperty;
    FF.exports = function(FF) {
      if (!HF(FF)) return oF(FF);
      var jF = [];
      for (var pF in Object(FF)) vF.call(FF, pF) && "constructor" != pF && jF.push(pF);
      return jF
    }
  },
  7453: FF => {
    FF.exports = function(FF, jF) {
      return FF < jF
    }
  },
  7157: (FF, jF, pF) => {
    var HF = pF(7161),
      oF = pF(6781);
    FF.exports = function(FF, jF) {
      var pF = -1,
        vF = oF(FF) ? Array(FF.length) : [];
      return HF(FF, (function(FF, HF, oF) {
        vF[++pF] = jF(FF, HF, oF)
      })), vF
    }
  },
  6851: (FF, jF, pF) => {
    var HF = pF(6860),
      oF = pF(7095),
      vF = pF(7109);
    FF.exports = function(FF) {
      var jF = oF(FF);
      return 1 == jF.length && jF[0][2] ? vF(jF[0][0], jF[0][1]) : function(pF) {
        return pF === FF || HF(pF, FF, jF)
      }
    }
  },
  7114: (FF, jF, pF) => {
    var HF = pF(6899),
      oF = pF(6456),
      vF = pF(7116),
      WF = pF(6473),
      tF = pF(7103),
      KF = pF(7109),
      zF = pF(6706);
    FF.exports = function(FF, jF) {
      return WF(FF) && tF(jF) ? KF(zF(FF), jF) : function(pF) {
        var WF = oF(pF, FF);
        return void 0 === WF && WF === jF ? vF(pF, FF) : HF(jF, WF, 3)
      }
    }
  },
  6846: (FF, jF, pF) => {
    var HF = pF(6703),
      oF = pF(6459),
      vF = pF(6848),
      WF = pF(7157),
      tF = pF(7184),
      KF = pF(7037),
      zF = pF(7192),
      CF = pF(7137),
      qF = pF(6443);
    FF.exports = function(FF, jF, pF) {
      jF = jF.length ? HF(jF, (function(FF) {
        return qF(FF) ? function(jF) {
          return oF(jF, 1 === FF.length ? FF[0] : FF)
        } : FF
      })) : [CF];
      var gF = -1;
      jF = HF(jF, KF(vF));
      var iF = WF(FF, (function(FF, pF, oF) {
        return {
          criteria: HF(jF, (function(jF) {
            return jF(FF)
          })),
          index: ++gF,
          value: FF
        }
      }));
      return tF(iF, (function(FF, jF) {
        return zF(FF, jF, pF)
      }))
    }
  },
  7145: FF => {
    FF.exports = function(FF) {
      return function(jF) {
        return null == jF ? void 0 : jF[FF]
      }
    }
  },
  7150: (FF, jF, pF) => {
    var HF = pF(6459);
    FF.exports = function(FF) {
      return function(jF) {
        return HF(jF, FF)
      }
    }
  },
  6770: FF => {
    var jF = Math.ceil,
      pF = Math.max;
    FF.exports = function(FF, HF, oF, vF) {
      for (var WF = -1, tF = pF(jF((HF - FF) / (oF || 1)), 0), KF = Array(tF); tF--;) KF[vF ? tF : ++WF] = FF, FF += oF;
      return KF
    }
  },
  7202: (FF, jF, pF) => {
    var HF = pF(7137),
      oF = pF(7205),
      vF = pF(7216);
    FF.exports = function(FF, jF) {
      return vF(oF(FF, jF, HF), FF + "")
    }
  },
  7225: (FF, jF, pF) => {
    var HF = pF(7231),
      oF = pF(7235),
      vF = pF(7137),
      WF = oF ? function(FF, jF) {
        return oF(FF, "toString", {
          configurable: !0,
          enumerable: !1,
          value: HF(jF),
          writable: !0
        })
      } : vF;
    FF.exports = WF
  },
  7356: FF => {
    FF.exports = function(FF, jF, pF) {
      var HF = -1,
        oF = FF.length;
      jF < 0 && (jF = -jF > oF ? 0 : oF + jF), (pF = pF > oF ? oF : pF) < 0 && (pF += oF), oF = jF > pF ? 0 : pF - jF >>> 0, jF >>>= 0;
      for (var vF = Array(oF); ++HF < oF;) vF[HF] = FF[HF + jF];
      return vF
    }
  },
  7606: (FF, jF, pF) => {
    var HF = pF(7161);
    FF.exports = function(FF, jF) {
      var pF;
      return HF(FF, (function(FF, HF, oF) {
        return !(pF = jF(FF, HF, oF))
      })), !!pF
    }
  },
  7184: FF => {
    FF.exports = function(FF, jF) {
      var pF = FF.length;
      for (FF.sort(jF); pF--;) FF[pF] = FF[pF].value;
      return FF
    }
  },
  7013: FF => {
    FF.exports = function(FF, jF) {
      for (var pF = -1, HF = Array(FF); ++pF < FF;) HF[pF] = jF(pF);
      return HF
    }
  },
  6695: (FF, jF, pF) => {
    var HF = pF(6424),
      oF = pF(6703),
      vF = pF(6443),
      WF = pF(6411),
      tF = HF ? HF.prototype : void 0,
      KF = tF ? tF.toString : void 0;
    FF.exports = function FF(jF) {
      if ("string" == typeof jF) return jF;
      if (vF(jF)) return oF(jF, FF) + "";
      if (WF(jF)) return KF ? KF.call(jF) : "";
      var pF = jF + "";
      return "0" == pF && 1 / jF == -1 / 0 ? "-0" : pF
    }
  },
  6407: (FF, jF, pF) => {
    var HF = pF(6409),
      oF = /^\s+/;
    FF.exports = function(FF) {
      return FF ? FF.slice(0, HF(FF) + 1).replace(oF, "") : FF
    }
  },
  7037: FF => {
    FF.exports = function(FF) {
      return function(jF) {
        return FF(jF)
      }
    }
  },
  7285: (FF, jF, pF) => {
    var HF = pF(6921),
      oF = pF(7287),
      vF = pF(7313),
      WF = pF(6940),
      tF = pF(7317),
      KF = pF(6960);
    FF.exports = function(FF, jF, pF) {
      var zF = -1,
        CF = oF,
        qF = FF.length,
        gF = !0,
        iF = [],
        lF = iF;
      if (pF) gF = !1, CF = vF;
      else if (qF >= 200) {
        var sF = jF ? null : tF(FF);
        if (sF) return KF(sF);
        gF = !1, CF = WF, lF = new HF
      } else lF = jF ? [] : iF;
      FF: for (; ++zF < qF;) {
        var ZF = FF[zF],
          yF = jF ? jF(ZF) : ZF;
        if (ZF = pF || 0 !== ZF ? ZF : 0, gF && yF === yF) {
          for (var JF = lF.length; JF--;)
            if (lF[JF] === yF) continue FF;
          jF && lF.push(yF), iF.push(ZF)
        } else CF(lF, yF, pF) || (lF !== iF && lF.push(yF), iF.push(ZF))
      }
      return iF
    }
  },
  6940: FF => {
    FF.exports = function(FF, jF) {
      return FF.has(jF)
    }
  },
  6465: (FF, jF, pF) => {
    var HF = pF(6443),
      oF = pF(6473),
      vF = pF(6478),
      WF = pF(6686);
    FF.exports = function(FF, jF) {
      return HF(FF) ? FF : oF(FF, jF) ? [FF] : vF(WF(FF))
    }
  },
  7348: (FF, jF, pF) => {
    var HF = pF(7356);
    FF.exports = function(FF, jF, pF) {
      var oF = FF.length;
      return pF = void 0 === pF ? oF : pF, !jF && pF >= oF ? FF : HF(FF, jF, pF)
    }
  },
  7195: (FF, jF, pF) => {
    var HF = pF(6411);
    FF.exports = function(FF, jF) {
      if (FF !== jF) {
        var pF = void 0 !== FF,
          oF = null === FF,
          vF = FF === FF,
          WF = HF(FF),
          tF = void 0 !== jF,
          KF = null === jF,
          zF = jF === jF,
          CF = HF(jF);
        if (!KF && !CF && !WF && FF > jF || WF && tF && zF && !KF && !CF || oF && tF && zF || !pF && zF || !vF) return 1;
        if (!oF && !WF && !CF && FF < jF || CF && pF && vF && !oF && !WF || KF && pF && vF || !tF && vF || !zF) return -1
      }
      return 0
    }
  },
  7192: (FF, jF, pF) => {
    var HF = pF(7195);
    FF.exports = function(FF, jF, pF) {
      for (var oF = -1, vF = FF.criteria, WF = jF.criteria, tF = vF.length, KF = pF.length; ++oF < tF;) {
        var zF = HF(vF[oF], WF[oF]);
        if (zF) return oF >= KF ? zF : zF * ("desc" == pF[oF] ? -1 : 1)
      }
      return FF.index - jF.index
    }
  },
  6549: (FF, jF, pF) => {
    var HF = pF(6388)["__core-js_shared__"];
    FF.exports = HF
  },
  7180: (FF, jF, pF) => {
    var HF = pF(6781);
    FF.exports = function(FF, jF) {
      return function(pF, oF) {
        if (null == pF) return pF;
        if (!HF(pF)) return FF(pF, oF);
        for (var vF = pF.length, WF = jF ? vF : -1, tF = Object(pF);
          (jF ? WF-- : ++WF < vF) && !1 !== oF(tF[WF], WF, tF););
        return pF
      }
    }
  },
  7178: FF => {
    FF.exports = function(FF) {
      return function(jF, pF, HF) {
        for (var oF = -1, vF = Object(jF), WF = HF(jF), tF = WF.length; tF--;) {
          var KF = WF[FF ? tF : ++oF];
          if (!1 === pF(vF[KF], KF, vF)) break
        }
        return jF
      }
    }
  },
  7339: (FF, jF, pF) => {
    var HF = pF(7348),
      oF = pF(7363),
      vF = pF(7366),
      WF = pF(6686);
    FF.exports = function(FF) {
      return function(jF) {
        jF = WF(jF);
        var pF = oF(jF) ? vF(jF) : void 0,
          tF = pF ? pF[0] : jF.charAt(0),
          KF = pF ? HF(pF, 1).join("") : jF.slice(1);
        return tF[FF]() + KF
      }
    }
  },
  7626: (FF, jF, pF) => {
    var HF = pF(6848),
      oF = pF(6781),
      vF = pF(7e3);
    FF.exports = function(FF) {
      return function(jF, pF, WF) {
        var tF = Object(jF);
        if (!oF(jF)) {
          var KF = HF(pF, 3);
          jF = vF(jF), pF = function(FF) {
            return KF(tF[FF], FF, tF)
          }
        }
        var zF = FF(jF, pF, WF);
        return zF > -1 ? tF[KF ? jF[zF] : zF] : void 0
      }
    }
  },
  6766: (FF, jF, pF) => {
    var HF = pF(6770),
      oF = pF(6775),
      vF = pF(6804);
    FF.exports = function(FF) {
      return function(jF, pF, WF) {
        return WF && "number" != typeof WF && oF(jF, pF, WF) && (pF = WF = void 0), jF = vF(jF), void 0 === pF ? (pF = jF, jF = 0) : pF = vF(pF), WF = void 0 === WF ? jF < pF ? 1 : -1 : vF(WF), HF(jF, pF, WF, FF)
      }
    }
  },
  7317: (FF, jF, pF) => {
    var HF = pF(7083),
      oF = pF(7320),
      vF = pF(6960),
      WF = HF && 1 / vF(new HF([, -0]))[1] == 1 / 0 ? function(FF) {
        return new HF(FF)
      } : oF;
    FF.exports = WF
  },
  7235: (FF, jF, pF) => {
    var HF = pF(6524),
      oF = function() {
        try {
          var FF = HF(Object, "defineProperty");
          return FF({}, "", {}), FF
        } catch (jF) {}
      }();
    FF.exports = oF
  },
  6916: (FF, jF, pF) => {
    var HF = pF(6921),
      oF = pF(6938),
      vF = pF(6940);
    FF.exports = function(FF, jF, pF, WF, tF, KF) {
      var zF = 1 & pF,
        CF = FF.length,
        qF = jF.length;
      if (CF != qF && !(zF && qF > CF)) return !1;
      var gF = KF.get(FF),
        iF = KF.get(jF);
      if (gF && iF) return gF == jF && iF == FF;
      var lF = -1,
        sF = !0,
        ZF = 2 & pF ? new HF : void 0;
      for (KF.set(FF, jF), KF.set(jF, FF); ++lF < CF;) {
        var yF = FF[lF],
          JF = jF[lF];
        if (WF) var RF = zF ? WF(JF, yF, lF, jF, FF, KF) : WF(yF, JF, lF, FF, jF, KF);
        if (void 0 !== RF) {
          if (RF) continue;
          sF = !1;
          break
        }
        if (ZF) {
          if (!oF(jF, (function(FF, jF) {
              if (!vF(ZF, jF) && (yF === FF || tF(yF, FF, pF, WF, KF))) return ZF.push(jF)
            }))) {
            sF = !1;
            break
          }
        } else if (yF !== JF && !tF(yF, JF, pF, WF, KF)) {
          sF = !1;
          break
        }
      }
      return KF.delete(FF), KF.delete(jF), sF
    }
  },
  6948: (FF, jF, pF) => {
    var HF = pF(6424),
      oF = pF(6951),
      vF = pF(6614),
      WF = pF(6916),
      tF = pF(6955),
      KF = pF(6960),
      zF = HF ? HF.prototype : void 0,
      CF = zF ? zF.valueOf : void 0;
    FF.exports = function(FF, jF, pF, HF, zF, qF, gF) {
      switch (pF) {
        case "[object DataView]":
          if (FF.byteLength != jF.byteLength || FF.byteOffset != jF.byteOffset) return !1;
          FF = FF.buffer, jF = jF.buffer;
        case "[object ArrayBuffer]":
          return !(FF.byteLength != jF.byteLength || !qF(new oF(FF), new oF(jF)));
        case "[object Boolean]":
        case "[object Date]":
        case "[object Number]":
          return vF(+FF, +jF);
        case "[object Error]":
          return FF.name == jF.name && FF.message == jF.message;
        case "[object RegExp]":
        case "[object String]":
          return FF == jF + "";
        case "[object Map]":
          var iF = tF;
        case "[object Set]":
          var lF = 1 & HF;
          if (iF || (iF = KF), FF.size != jF.size && !lF) return !1;
          var sF = gF.get(FF);
          if (sF) return sF == jF;
          HF |= 2, gF.set(FF, jF);
          var ZF = WF(iF(FF), iF(jF), HF, zF, qF, gF);
          return gF.delete(FF), ZF;
        case "[object Symbol]":
          if (CF) return CF.call(FF) == CF.call(jF)
      }
      return !1
    }
  },
  6967: (FF, jF, pF) => {
    var HF = pF(6971),
      oF = Object.prototype.hasOwnProperty;
    FF.exports = function(FF, jF, pF, vF, WF, tF) {
      var KF = 1 & pF,
        zF = HF(FF),
        CF = zF.length;
      if (CF != HF(jF).length && !KF) return !1;
      for (var qF = CF; qF--;) {
        var gF = zF[qF];
        if (!(KF ? gF in jF : oF.call(jF, gF))) return !1
      }
      var iF = tF.get(FF),
        lF = tF.get(jF);
      if (iF && lF) return iF == jF && lF == FF;
      var sF = !0;
      tF.set(FF, jF), tF.set(jF, FF);
      for (var ZF = KF; ++qF < CF;) {
        var yF = FF[gF = zF[qF]],
          JF = jF[gF];
        if (vF) var RF = KF ? vF(JF, yF, gF, jF, FF, tF) : vF(yF, JF, gF, FF, jF, tF);
        if (!(void 0 === RF ? yF === JF || WF(yF, JF, pF, vF, tF) : RF)) {
          sF = !1;
          break
        }
        ZF || (ZF = "constructor" == gF)
      }
      if (sF && !ZF) {
        var DF = FF.constructor,
          hF = jF.constructor;
        DF == hF || !("constructor" in FF) || !("constructor" in jF) || "function" == typeof DF && DF instanceof DF && "function" == typeof hF && hF instanceof hF || (sF = !1)
      }
      return tF.delete(FF), tF.delete(jF), sF
    }
  },
  6394: (FF, jF, pF) => {
    var HF = "object" == typeof pF.g && pF.g && pF.g.Object === Object && pF.g;
    FF.exports = HF
  },
  6971: (FF, jF, pF) => {
    var HF = pF(6978),
      oF = pF(6986),
      vF = pF(7e3);
    FF.exports = function(FF) {
      return HF(FF, vF, oF)
    }
  },
  6655: (FF, jF, pF) => {
    var HF = pF(6657);
    FF.exports = function(FF, jF) {
      var pF = FF.__data__;
      return HF(jF) ? pF["string" == typeof jF ? "string" : "hash"] : pF.map
    }
  },
  7095: (FF, jF, pF) => {
    var HF = pF(7103),
      oF = pF(7e3);
    FF.exports = function(FF) {
      for (var jF = oF(FF), pF = jF.length; pF--;) {
        var vF = jF[pF],
          WF = FF[vF];
        jF[pF] = [vF, WF, HF(WF)]
      }
      return jF
    }
  },
  6524: (FF, jF, pF) => {
    var HF = pF(6532),
      oF = pF(6565);
    FF.exports = function(FF, jF) {
      var pF = oF(FF, jF);
      return HF(pF) ? pF : void 0
    }
  },
  7580: (FF, jF, pF) => {
    var HF = pF(7057)(Object.getPrototypeOf, Object);
    FF.exports = HF
  },
  6426: (FF, jF, pF) => {
    var HF = pF(6424),
      oF = Object.prototype,
      vF = oF.hasOwnProperty,
      WF = oF.toString,
      tF = HF ? HF.toStringTag : void 0;
    FF.exports = function(FF) {
      var jF = vF.call(FF, tF),
        pF = FF[tF];
      try {
        FF[tF] = void 0;
        var HF = !0
      } catch (KF) {}
      var oF = WF.call(FF);
      return HF && (jF ? FF[tF] = pF : delete FF[tF]), oF
    }
  },
  6986: (FF, jF, pF) => {
    var HF = pF(6993),
      oF = pF(6996),
      vF = Object.prototype.propertyIsEnumerable,
      WF = Object.getOwnPropertySymbols,
      tF = WF ? function(FF) {
        return null == FF ? [] : (FF = Object(FF), HF(WF(FF), (function(jF) {
          return vF.call(FF, jF)
        })))
      } : oF;
    FF.exports = tF
  },
  7062: (FF, jF, pF) => {
    var HF = pF(7069),
      oF = pF(6642),
      vF = pF(7075),
      WF = pF(7083),
      tF = pF(7086),
      KF = pF(6420),
      zF = pF(6558),
      CF = "[object Map]",
      qF = "[object Promise]",
      gF = "[object Set]",
      iF = "[object WeakMap]",
      lF = "[object DataView]",
      sF = zF(HF),
      ZF = zF(oF),
      yF = zF(vF),
      JF = zF(WF),
      RF = zF(tF),
      DF = KF;
    (HF && DF(new HF(new ArrayBuffer(1))) != lF || oF && DF(new oF) != CF || vF && DF(vF.resolve()) != qF || WF && DF(new WF) != gF || tF && DF(new tF) != iF) && (DF = function(FF) {
      var jF = KF(FF),
        pF = "[object Object]" == jF ? FF.constructor : void 0,
        HF = pF ? zF(pF) : "";
      if (HF) switch (HF) {
        case sF:
          return lF;
        case ZF:
          return CF;
        case yF:
          return qF;
        case JF:
          return gF;
        case RF:
          return iF
      }
      return jF
    }), FF.exports = DF
  },
  6565: FF => {
    FF.exports = function(FF, jF) {
      return null == FF ? void 0 : FF[jF]
    }
  },
  7132: (FF, jF, pF) => {
    var HF = pF(6465),
      oF = pF(6837),
      vF = pF(6443),
      WF = pF(6797),
      tF = pF(6790),
      KF = pF(6706);
    FF.exports = function(FF, jF, pF) {
      for (var zF = -1, CF = (jF = HF(jF, FF)).length, qF = !1; ++zF < CF;) {
        var gF = KF(jF[zF]);
        if (!(qF = null != FF && pF(FF, gF))) break;
        FF = FF[gF]
      }
      return qF || ++zF != CF ? qF : !!(CF = null == FF ? 0 : FF.length) && tF(CF) && WF(gF, CF) && (vF(FF) || oF(FF))
    }
  },
  7363: FF => {
    var jF = RegExp("[\\u200d\\ud800-\\udfff\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff\\ufe0e\\ufe0f]");
    FF.exports = function(FF) {
      return jF.test(FF)
    }
  },
  6507: (FF, jF, pF) => {
    var HF = pF(6516);
    FF.exports = function() {
      this.__data__ = HF ? HF(null) : {}, this.size = 0
    }
  },
  6573: FF => {
    FF.exports = function(FF) {
      var jF = this.has(FF) && delete this.__data__[FF];
      return this.size -= jF ? 1 : 0, jF
    }
  },
  6576: (FF, jF, pF) => {
    var HF = pF(6516),
      oF = Object.prototype.hasOwnProperty;
    FF.exports = function(FF) {
      var jF = this.__data__;
      if (HF) {
        var pF = jF[FF];
        return "__lodash_hash_undefined__" === pF ? void 0 : pF
      }
      return oF.call(jF, FF) ? jF[FF] : void 0
    }
  },
  6584: (FF, jF, pF) => {
    var HF = pF(6516),
      oF = Object.prototype.hasOwnProperty;
    FF.exports = function(FF) {
      var jF = this.__data__;
      return HF ? void 0 !== jF[FF] : oF.call(jF, FF)
    }
  },
  6586: (FF, jF, pF) => {
    var HF = pF(6516);
    FF.exports = function(FF, jF) {
      var pF = this.__data__;
      return this.size += this.has(FF) ? 0 : 1, pF[FF] = HF && void 0 === jF ? "__lodash_hash_undefined__" : jF, this
    }
  },
  6828: (FF, jF, pF) => {
    var HF = pF(6424),
      oF = pF(6837),
      vF = pF(6443),
      WF = HF ? HF.isConcatSpreadable : void 0;
    FF.exports = function(FF) {
      return vF(FF) || oF(FF) || !!(WF && FF && FF[WF])
    }
  },
  6797: FF => {
    var jF = /^(?:0|[1-9]\d*)$/;
    FF.exports = function(FF, pF) {
      var HF = typeof FF;
      return !!(pF = null == pF ? 9007199254740991 : pF) && ("number" == HF || "symbol" != HF && jF.test(FF)) && FF > -1 && FF % 1 == 0 && FF < pF
    }
  },
  6775: (FF, jF, pF) => {
    var HF = pF(6614),
      oF = pF(6781),
      vF = pF(6797),
      WF = pF(6375);
    FF.exports = function(FF, jF, pF) {
      if (!WF(pF)) return !1;
      var tF = typeof jF;
      return !!("number" == tF ? oF(pF) && vF(jF, pF.length) : "string" == tF && jF in pF) && HF(pF[jF], FF)
    }
  },
  6473: (FF, jF, pF) => {
    var HF = pF(6443),
      oF = pF(6411),
      vF = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
      WF = /^\w*$/;
    FF.exports = function(FF, jF) {
      if (HF(FF)) return !1;
      var pF = typeof FF;
      return !("number" != pF && "symbol" != pF && "boolean" != pF && null != FF && !oF(FF)) || (WF.test(FF) || !vF.test(FF) || null != jF && FF in Object(jF))
    }
  },
  6657: FF => {
    FF.exports = function(FF) {
      var jF = typeof FF;
      return "string" == jF || "number" == jF || "symbol" == jF || "boolean" == jF ? "__proto__" !== FF : null === FF
    }
  },
  6541: (FF, jF, pF) => {
    var HF = pF(6549),
      oF = function() {
        var FF = /[^.]+$/.exec(HF && HF.keys && HF.keys.IE_PROTO || "");
        return FF ? "Symbol(src)_1." + FF : ""
      }();
    FF.exports = function(FF) {
      return !!oF && oF in FF
    }
  },
  7052: FF => {
    var jF = Object.prototype;
    FF.exports = function(FF) {
      var pF = FF && FF.constructor;
      return FF === ("function" == typeof pF && pF.prototype || jF)
    }
  },
  7103: (FF, jF, pF) => {
    var HF = pF(6375);
    FF.exports = function(FF) {
      return FF === FF && !HF(FF)
    }
  },
  6600: FF => {
    FF.exports = function() {
      this.__data__ = [], this.size = 0
    }
  },
  6608: (FF, jF, pF) => {
    var HF = pF(6612),
      oF = Array.prototype.splice;
    FF.exports = function(FF) {
      var jF = this.__data__,
        pF = HF(jF, FF);
      return !(pF < 0) && (pF == jF.length - 1 ? jF.pop() : oF.call(jF, pF, 1), --this.size, !0)
    }
  },
  6618: (FF, jF, pF) => {
    var HF = pF(6612);
    FF.exports = function(FF) {
      var jF = this.__data__,
        pF = HF(jF, FF);
      return pF < 0 ? void 0 : jF[pF][1]
    }
  },
  6627: (FF, jF, pF) => {
    var HF = pF(6612);
    FF.exports = function(FF) {
      return HF(this.__data__, FF) > -1
    }
  },
  6634: (FF, jF, pF) => {
    var HF = pF(6612);
    FF.exports = function(FF, jF) {
      var pF = this.__data__,
        oF = HF(pF, FF);
      return oF < 0 ? (++this.size, pF.push([FF, jF])) : pF[oF][1] = jF, this
    }
  },
  6500: (FF, jF, pF) => {
    var HF = pF(6504),
      oF = pF(6595),
      vF = pF(6642);
    FF.exports = function() {
      this.size = 0, this.__data__ = {
        hash: new HF,
        map: new(vF || oF),
        string: new HF
      }
    }
  },
  6646: (FF, jF, pF) => {
    var HF = pF(6655);
    FF.exports = function(FF) {
      var jF = HF(this, FF).delete(FF);
      return this.size -= jF ? 1 : 0, jF
    }
  },
  6662: (FF, jF, pF) => {
    var HF = pF(6655);
    FF.exports = function(FF) {
      return HF(this, FF).get(FF)
    }
  },
  6670: (FF, jF, pF) => {
    var HF = pF(6655);
    FF.exports = function(FF) {
      return HF(this, FF).has(FF)
    }
  },
  6678: (FF, jF, pF) => {
    var HF = pF(6655);
    FF.exports = function(FF, jF) {
      var pF = HF(this, FF),
        oF = pF.size;
      return pF.set(FF, jF), this.size += pF.size == oF ? 0 : 1, this
    }
  },
  6955: FF => {
    FF.exports = function(FF) {
      var jF = -1,
        pF = Array(FF.size);
      return FF.forEach((function(FF, HF) {
        pF[++jF] = [HF, FF]
      })), pF
    }
  },
  7109: FF => {
    FF.exports = function(FF, jF) {
      return function(pF) {
        return null != pF && (pF[FF] === jF && (void 0 !== jF || FF in Object(pF)))
      }
    }
  },
  6482: (FF, jF, pF) => {
    var HF = pF(6485);
    FF.exports = function(FF) {
      var jF = HF(FF, (function(FF) {
          return 500 === pF.size && pF.clear(), FF
        })),
        pF = jF.cache;
      return jF
    }
  },
  6516: (FF, jF, pF) => {
    var HF = pF(6524)(Object, "create");
    FF.exports = HF
  },
  7054: (FF, jF, pF) => {
    var HF = pF(7057)(Object.keys, Object);
    FF.exports = HF
  },
  7039: (FF, jF, pF) => {
    FF = pF.nmd(FF);
    var HF = pF(6394),
      oF = jF && !jF.nodeType && jF,
      vF = oF && FF && !FF.nodeType && FF,
      WF = vF && vF.exports === oF && HF.process,
      tF = function() {
        try {
          var FF = vF && vF.require && vF.require("util").types;
          return FF || WF && WF.binding && WF.binding("util")
        } catch (jF) {}
      }();
    FF.exports = tF
  },
  6428: FF => {
    var jF = Object.prototype.toString;
    FF.exports = function(FF) {
      return jF.call(FF)
    }
  },
  7057: FF => {
    FF.exports = function(FF, jF) {
      return function(pF) {
        return FF(jF(pF))
      }
    }
  },
  7205: (FF, jF, pF) => {
    var HF = pF(7211),
      oF = Math.max;
    FF.exports = function(FF, jF, pF) {
      return jF = oF(void 0 === jF ? FF.length - 1 : jF, 0),
        function() {
          for (var vF = arguments, WF = -1, tF = oF(vF.length - jF, 0), KF = Array(tF); ++WF < tF;) KF[WF] = vF[jF + WF];
          WF = -1;
          for (var zF = Array(jF + 1); ++WF < jF;) zF[WF] = vF[WF];
          return zF[jF] = pF(KF), HF(FF, this, zF)
        }
    }
  },
  6388: (FF, jF, pF) => {
    var HF = pF(6394),
      oF = "object" == typeof self && self && self.Object === Object && self,
      vF = HF || oF || Function("return this")();
    FF.exports = vF
  },
  6924: FF => {
    FF.exports = function(FF) {
      return this.__data__.set(FF, "__lodash_hash_undefined__"), this
    }
  },
  6933: FF => {
    FF.exports = function(FF) {
      return this.__data__.has(FF)
    }
  },
  6960: FF => {
    FF.exports = function(FF) {
      var jF = -1,
        pF = Array(FF.size);
      return FF.forEach((function(FF) {
        pF[++jF] = FF
      })), pF
    }
  },
  7216: (FF, jF, pF) => {
    var HF = pF(7225),
      oF = pF(7238)(HF);
    FF.exports = oF
  },
  7238: FF => {
    var jF = Date.now;
    FF.exports = function(FF) {
      var pF = 0,
        HF = 0;
      return function() {
        var oF = jF(),
          vF = 16 - (oF - HF);
        if (HF = oF, vF > 0) {
          if (++pF >= 800) return arguments[0]
        } else pF = 0;
        return FF.apply(void 0, arguments)
      }
    }
  },
  6864: (FF, jF, pF) => {
    var HF = pF(6595);
    FF.exports = function() {
      this.__data__ = new HF, this.size = 0
    }
  },
  6867: FF => {
    FF.exports = function(FF) {
      var jF = this.__data__,
        pF = jF.delete(FF);
      return this.size = jF.size, pF
    }
  },
  6876: FF => {
    FF.exports = function(FF) {
      return this.__data__.get(FF)
    }
  },
  6885: FF => {
    FF.exports = function(FF) {
      return this.__data__.has(FF)
    }
  },
  6892: (FF, jF, pF) => {
    var HF = pF(6595),
      oF = pF(6642),
      vF = pF(6492);
    FF.exports = function(FF, jF) {
      var pF = this.__data__;
      if (pF instanceof HF) {
        var WF = pF.__data__;
        if (!oF || WF.length < 199) return WF.push([FF, jF]), this.size = ++pF.size, this;
        pF = this.__data__ = new vF(WF)
      }
      return pF.set(FF, jF), this.size = pF.size, this
    }
  },
  7307: FF => {
    FF.exports = function(FF, jF, pF) {
      for (var HF = pF - 1, oF = FF.length; ++HF < oF;)
        if (FF[HF] === jF) return HF;
      return -1
    }
  },
  7366: (FF, jF, pF) => {
    var HF = pF(7372),
      oF = pF(7363),
      vF = pF(7377);
    FF.exports = function(FF) {
      return oF(FF) ? vF(FF) : HF(FF)
    }
  },
  6478: (FF, jF, pF) => {
    var HF = pF(6482),
      oF = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
      vF = /\\(\\)?/g,
      WF = HF((function(FF) {
        var jF = [];
        return 46 === FF.charCodeAt(0) && jF.push(""), FF.replace(oF, (function(FF, pF, HF, oF) {
          jF.push(HF ? oF.replace(vF, "$1") : pF || FF)
        })), jF
      }));
    FF.exports = WF
  },
  6706: (FF, jF, pF) => {
    var HF = pF(6411);
    FF.exports = function(FF) {
      if ("string" == typeof FF || HF(FF)) return FF;
      var jF = FF + "";
      return "0" == jF && 1 / FF == -1 / 0 ? "-0" : jF
    }
  },
  6558: FF => {
    var jF = Function.prototype.toString;
    FF.exports = function(FF) {
      if (null != FF) {
        try {
          return jF.call(FF)
        } catch (pF) {}
        try {
          return FF + ""
        } catch (pF) {}
      }
      return ""
    }
  },
  6409: FF => {
    var jF = /\s/;
    FF.exports = function(FF) {
      for (var pF = FF.length; pF-- && jF.test(FF.charAt(pF)););
      return pF
    }
  },
  7377: FF => {
    var jF = "\\ud800-\\udfff",
      pF = "[" + jF + "]",
      HF = "[\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff]",
      oF = "\\ud83c[\\udffb-\\udfff]",
      vF = "[^" + jF + "]",
      WF = "(?:\\ud83c[\\udde6-\\uddff]){2}",
      tF = "[\\ud800-\\udbff][\\udc00-\\udfff]",
      KF = "(?:" + HF + "|" + oF + ")" + "?",
      zF = "[\\ufe0e\\ufe0f]?",
      CF = zF + KF + ("(?:\\u200d(?:" + [vF, WF, tF].join("|") + ")" + zF + KF + ")*"),
      qF = "(?:" + [vF + HF + "?", HF, WF, tF, pF].join("|") + ")",
      gF = RegExp(oF + "(?=" + oF + ")|" + qF + CF, "g");
    FF.exports = function(FF) {
      return FF.match(gF) || []
    }
  },
  7231: FF => {
    FF.exports = function(FF) {
      return function() {
        return FF
      }
    }
  },
  6373: (FF, jF, pF) => {
    var HF = pF(6375),
      oF = pF(6379),
      vF = pF(6400),
      WF = Math.max,
      tF = Math.min;
    FF.exports = function(FF, jF, pF) {
      var KF, zF, CF, qF, gF, iF, lF = 0,
        sF = !1,
        ZF = !1,
        yF = !0;
      if ("function" != typeof FF) throw new TypeError("Expected a function");

      function JF(jF) {
        var pF = KF,
          HF = zF;
        return KF = zF = void 0, lF = jF, qF = FF.apply(HF, pF)
      }

      function RF(FF) {
        var pF = FF - iF;
        return void 0 === iF || pF >= jF || pF < 0 || ZF && FF - lF >= CF
      }

      function DF() {
        var FF = oF();
        if (RF(FF)) return hF(FF);
        gF = setTimeout(DF, function(FF) {
          var pF = jF - (FF - iF);
          return ZF ? tF(pF, CF - (FF - lF)) : pF
        }(FF))
      }

      function hF(FF) {
        return gF = void 0, yF && KF ? JF(FF) : (KF = zF = void 0, qF)
      }

      function bF() {
        var FF = oF(),
          pF = RF(FF);
        if (KF = arguments, zF = this, iF = FF, pF) {
          if (void 0 === gF) return function(FF) {
            return lF = FF, gF = setTimeout(DF, jF), sF ? JF(FF) : qF
          }(iF);
          if (ZF) return clearTimeout(gF), gF = setTimeout(DF, jF), JF(iF)
        }
        return void 0 === gF && (gF = setTimeout(DF, jF)), qF
      }
      return jF = vF(jF) || 0, HF(pF) && (sF = !!pF.leading, CF = (ZF = "maxWait" in pF) ? WF(vF(pF.maxWait) || 0, jF) : CF, yF = "trailing" in pF ? !!pF.trailing : yF), bF.cancel = function() {
        void 0 !== gF && clearTimeout(gF), lF = 0, KF = iF = zF = gF = void 0
      }, bF.flush = function() {
        return void 0 === gF ? qF : hF(oF())
      }, bF
    }
  },
  6614: FF => {
    FF.exports = function(FF, jF) {
      return FF === jF || FF !== FF && jF !== jF
    }
  },
  7535: (FF, jF, pF) => {
    var HF = pF(7538),
      oF = pF(7546),
      vF = pF(6848),
      WF = pF(6443),
      tF = pF(6775);
    FF.exports = function(FF, jF, pF) {
      var KF = WF(FF) ? HF : oF;
      return pF && tF(FF, jF, pF) && (jF = void 0), KF(FF, vF(jF, 3))
    }
  },
  7617: (FF, jF, pF) => {
    var HF = pF(7626)(pF(7631));
    FF.exports = HF
  },
  7631: (FF, jF, pF) => {
    var HF = pF(7297),
      oF = pF(6848),
      vF = pF(7633),
      WF = Math.max;
    FF.exports = function(FF, jF, pF) {
      var tF = null == FF ? 0 : FF.length;
      if (!tF) return -1;
      var KF = null == pF ? 0 : vF(pF);
      return KF < 0 && (KF = WF(tF + KF, 0)), HF(FF, oF(jF, 3), KF)
    }
  },
  7460: (FF, jF, pF) => {
    var HF = pF(6821),
      oF = pF(7465);
    FF.exports = function(FF, jF) {
      return HF(oF(FF, jF), 1)
    }
  },
  6456: (FF, jF, pF) => {
    var HF = pF(6459);
    FF.exports = function(FF, jF, pF) {
      var oF = null == FF ? void 0 : HF(FF, jF);
      return void 0 === oF ? pF : oF
    }
  },
  7116: (FF, jF, pF) => {
    var HF = pF(7125),
      oF = pF(7132);
    FF.exports = function(FF, jF) {
      return null != FF && oF(FF, jF, HF)
    }
  },
  7137: FF => {
    FF.exports = function(FF) {
      return FF
    }
  },
  6837: (FF, jF, pF) => {
    var HF = pF(6843),
      oF = pF(6433),
      vF = Object.prototype,
      WF = vF.hasOwnProperty,
      tF = vF.propertyIsEnumerable,
      KF = HF(function() {
        return arguments
      }()) ? HF : function(FF) {
        return oF(FF) && WF.call(FF, "callee") && !tF.call(FF, "callee")
      };
    FF.exports = KF
  },
  6443: FF => {
    var jF = Array.isArray;
    FF.exports = jF
  },
  6781: (FF, jF, pF) => {
    var HF = pF(6535),
      oF = pF(6790);
    FF.exports = function(FF) {
      return null != FF && oF(FF.length) && !HF(FF)
    }
  },
  7586: (FF, jF, pF) => {
    var HF = pF(6420),
      oF = pF(6433);
    FF.exports = function(FF) {
      return !0 === FF || !1 === FF || oF(FF) && "[object Boolean]" == HF(FF)
    }
  },
  7015: (FF, jF, pF) => {
    FF = pF.nmd(FF);
    var HF = pF(6388),
      oF = pF(7022),
      vF = jF && !jF.nodeType && jF,
      WF = vF && FF && !FF.nodeType && FF,
      tF = WF && WF.exports === vF ? HF.oq : void 0,
      KF = (tF ? tF.isBuffer : void 0) || oF;
    FF.exports = KF
  },
  7468: (FF, jF, pF) => {
    var HF = pF(6899);
    FF.exports = function(FF, jF) {
      return HF(FF, jF)
    }
  },
  6535: (FF, jF, pF) => {
    var HF = pF(6420),
      oF = pF(6375);
    FF.exports = function(FF) {
      if (!oF(FF)) return !1;
      var jF = HF(FF);
      return "[object Function]" == jF || "[object GeneratorFunction]" == jF || "[object AsyncFunction]" == jF || "[object Proxy]" == jF
    }
  },
  6790: FF => {
    FF.exports = function(FF) {
      return "number" == typeof FF && FF > -1 && FF % 1 == 0 && FF <= 9007199254740991
    }
  },
  6449: (FF, jF, pF) => {
    var HF = pF(6454);
    FF.exports = function(FF) {
      return HF(FF) && FF != +FF
    }
  },
  6710: FF => {
    FF.exports = function(FF) {
      return null == FF
    }
  },
  6454: (FF, jF, pF) => {
    var HF = pF(6420),
      oF = pF(6433);
    FF.exports = function(FF) {
      return "number" == typeof FF || oF(FF) && "[object Number]" == HF(FF)
    }
  },
  6375: FF => {
    FF.exports = function(FF) {
      var jF = typeof FF;
      return null != FF && ("object" == jF || "function" == jF)
    }
  },
  6433: FF => {
    FF.exports = function(FF) {
      return null != FF && "object" == typeof FF
    }
  },
  7577: (FF, jF, pF) => {
    var HF = pF(6420),
      oF = pF(7580),
      vF = pF(6433),
      WF = Function.prototype,
      tF = Object.prototype,
      KF = WF.toString,
      zF = tF.hasOwnProperty,
      CF = KF.call(Object);
    FF.exports = function(FF) {
      if (!vF(FF) || "[object Object]" != HF(FF)) return !1;
      var jF = oF(FF);
      if (null === jF) return !0;
      var pF = zF.call(jF, "constructor") && jF.constructor;
      return "function" == typeof pF && pF instanceof pF && KF.call(pF) == CF
    }
  },
  6439: (FF, jF, pF) => {
    var HF = pF(6420),
      oF = pF(6443),
      vF = pF(6433);
    FF.exports = function(FF) {
      return "string" == typeof FF || !oF(FF) && vF(FF) && "[object String]" == HF(FF)
    }
  },
  6411: (FF, jF, pF) => {
    var HF = pF(6420),
      oF = pF(6433);
    FF.exports = function(FF) {
      return "symbol" == typeof FF || oF(FF) && "[object Symbol]" == HF(FF)
    }
  },
  7029: (FF, jF, pF) => {
    var HF = pF(7032),
      oF = pF(7037),
      vF = pF(7039),
      WF = vF && vF.isTypedArray,
      tF = WF ? oF(WF) : HF;
    FF.exports = tF
  },
  7e3: (FF, jF, pF) => {
    var HF = pF(7009),
      oF = pF(7043),
      vF = pF(6781);
    FF.exports = function(FF) {
      return vF(FF) ? HF(FF) : oF(FF)
    }
  },
  7566: FF => {
    FF.exports = function(FF) {
      var jF = null == FF ? 0 : FF.length;
      return jF ? FF[jF - 1] : void 0
    }
  },
  7465: (FF, jF, pF) => {
    var HF = pF(6703),
      oF = pF(6848),
      vF = pF(7157),
      WF = pF(6443);
    FF.exports = function(FF, jF) {
      return (WF(FF) ? HF : vF)(FF, oF(jF, 3))
    }
  },
  7519: (FF, jF, pF) => {
    var HF = pF(7528),
      oF = pF(7163),
      vF = pF(6848);
    FF.exports = function(FF, jF) {
      var pF = {};
      return jF = vF(jF, 3), oF(FF, (function(FF, oF, vF) {
        HF(pF, oF, jF(FF, oF, vF))
      })), pF
    }
  },
  7434: (FF, jF, pF) => {
    var HF = pF(7441),
      oF = pF(7443),
      vF = pF(7137);
    FF.exports = function(FF) {
      return FF && FF.length ? HF(FF, vF, oF) : void 0
    }
  },
  6485: (FF, jF, pF) => {
    var HF = pF(6492);

    function oF(FF, jF) {
      if ("function" != typeof FF || null != jF && "function" != typeof jF) throw new TypeError("Expected a function");
      var pF = function() {
        var HF = arguments,
          oF = jF ? jF.apply(this, HF) : HF[0],
          vF = pF.cache;
        if (vF.has(oF)) return vF.get(oF);
        var WF = FF.apply(this, HF);
        return pF.cache = vF.set(oF, WF) || vF, WF
      };
      return pF.cache = new(oF.Cache || HF), pF
    }
    oF.Cache = HF, FF.exports = oF
  },
  7445: (FF, jF, pF) => {
    var HF = pF(7441),
      oF = pF(7453),
      vF = pF(7137);
    FF.exports = function(FF) {
      return FF && FF.length ? HF(FF, vF, oF) : void 0
    }
  },
  7320: FF => {
    FF.exports = function() {}
  },
  6379: (FF, jF, pF) => {
    var HF = pF(6388);
    FF.exports = function() {
      return HF.Date.now()
    }
  },
  7140: (FF, jF, pF) => {
    var HF = pF(7145),
      oF = pF(7150),
      vF = pF(6473),
      WF = pF(6706);
    FF.exports = function(FF) {
      return vF(FF) ? HF(WF(FF)) : oF(FF)
    }
  },
  6763: (FF, jF, pF) => {
    var HF = pF(6766)();
    FF.exports = HF
  },
  7598: (FF, jF, pF) => {
    var HF = pF(6938),
      oF = pF(6848),
      vF = pF(7606),
      WF = pF(6443),
      tF = pF(6775);
    FF.exports = function(FF, jF, pF) {
      var KF = WF(FF) ? HF : vF;
      return pF && tF(FF, jF, pF) && (jF = void 0), KF(FF, oF(jF, 3))
    }
  },
  6812: (FF, jF, pF) => {
    var HF = pF(6821),
      oF = pF(6846),
      vF = pF(7202),
      WF = pF(6775),
      tF = vF((function(FF, jF) {
        if (null == FF) return [];
        var pF = jF.length;
        return pF > 1 && WF(FF, jF[0], jF[1]) ? jF = [] : pF > 2 && WF(jF[0], jF[1], jF[2]) && (jF = [jF[0]]), oF(FF, HF(jF, 1), [])
      }));
    FF.exports = tF
  },
  6996: FF => {
    FF.exports = function() {
      return []
    }
  },
  7022: FF => {
    FF.exports = function() {
      return !1
    }
  },
  6365: (FF, jF, pF) => {
    var HF = pF(6373),
      oF = pF(6375);
    FF.exports = function(FF, jF, pF) {
      var vF = !0,
        WF = !0;
      if ("function" != typeof FF) throw new TypeError("Expected a function");
      return oF(pF) && (vF = "leading" in pF ? !!pF.leading : vF, WF = "trailing" in pF ? !!pF.trailing : WF), HF(FF, jF, {
        leading: vF,
        maxWait: jF,
        trailing: WF
      })
    }
  },
  6804: (FF, jF, pF) => {
    var HF = pF(6400),
      oF = 1 / 0;
    FF.exports = function(FF) {
      return FF ? (FF = HF(FF)) === oF || FF === -1 / 0 ? 17976931348623157e292 * (FF < 0 ? -1 : 1) : FF === FF ? FF : 0 : 0 === FF ? FF : 0
    }
  },
  7633: (FF, jF, pF) => {
    var HF = pF(6804);
    FF.exports = function(FF) {
      var jF = HF(FF),
        pF = jF % 1;
      return jF === jF ? pF ? jF - pF : jF : 0
    }
  },
  6400: (FF, jF, pF) => {
    var HF = pF(6407),
      oF = pF(6375),
      vF = pF(6411),
      WF = /^[-+]0x[0-9a-f]+$/i,
      tF = /^0b[01]+$/i,
      KF = /^0o[0-7]+$/i,
      zF = parseInt;
    FF.exports = function(FF) {
      if ("number" == typeof FF) return FF;
      if (vF(FF)) return NaN;
      if (oF(FF)) {
        var jF = "function" == typeof FF.valueOf ? FF.valueOf() : FF;
        FF = oF(jF) ? jF + "" : jF
      }
      if ("string" != typeof FF) return 0 === FF ? FF : +FF;
      FF = HF(FF);
      var pF = tF.test(FF);
      return pF || KF.test(FF) ? zF(FF.slice(2), pF ? 2 : 8) : WF.test(FF) ? NaN : +FF
    }
  },
  6686: (FF, jF, pF) => {
    var HF = pF(6695);
    FF.exports = function(FF) {
      return null == FF ? "" : HF(FF)
    }
  },
  7279: (FF, jF, pF) => {
    var HF = pF(6848),
      oF = pF(7285);
    FF.exports = function(FF, jF) {
      return FF && FF.length ? oF(FF, HF(jF, 2)) : []
    }
  },
  7330: (FF, jF, pF) => {
    var HF = pF(7339)("toUpperCase");
    FF.exports = HF
  },
  7400: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => Vj
    });
    var HF = pF(51),
      oF = pF(6242),
      vF = pF.n(oF);
    const {
      getOwnPropertyNames: WF,
      getOwnPropertySymbols: tF
    } = Object, {
      hasOwnProperty: KF
    } = Object.prototype;

    function zF(FF, jF) {
      return function(pF, HF, oF) {
        return FF(pF, HF, oF) && jF(pF, HF, oF)
      }
    }

    function CF(FF) {
      return function(jF, pF, HF) {
        if (!jF || !pF || "object" !== typeof jF || "object" !== typeof pF) return FF(jF, pF, HF);
        const {
          cache: oF
        } = HF, vF = oF.get(jF), WF = oF.get(pF);
        if (vF && WF) return vF === pF && WF === jF;
        oF.set(jF, pF), oF.set(pF, jF);
        const tF = FF(jF, pF, HF);
        return oF.delete(jF), oF.delete(pF), tF
      }
    }

    function qF(FF) {
      return WF(FF).concat(tF(FF))
    }
    const gF = Object.hasOwn || ((FF, jF) => KF.call(FF, jF));

    function iF(FF, jF) {
      return FF === jF || !FF && !jF && FF !== FF && jF !== jF
    }
    const {
      getOwnPropertyDescriptor: lF,
      keys: sF
    } = Object;

    function ZF(FF, jF) {
      return FF.byteLength === jF.byteLength && MF(new Uint8Array(FF), new Uint8Array(jF))
    }

    function yF(FF, jF, pF) {
      let HF = FF.length;
      if (jF.length !== HF) return !1;
      for (; HF-- > 0;)
        if (!pF.equals(FF[HF], jF[HF], HF, HF, FF, jF, pF)) return !1;
      return !0
    }

    function JF(FF, jF) {
      return FF.byteLength === jF.byteLength && MF(new Uint8Array(FF.buffer, FF.byteOffset, FF.byteLength), new Uint8Array(jF.buffer, jF.byteOffset, jF.byteLength))
    }

    function RF(FF, jF) {
      return iF(FF.getTime(), jF.getTime())
    }

    function DF(FF, jF) {
      return FF.name === jF.name && FF.message === jF.message && FF.cause === jF.cause && FF.stack === jF.stack
    }

    function hF(FF, jF) {
      return FF === jF
    }

    function bF(FF, jF, pF) {
      const HF = FF.size;
      if (HF !== jF.size) return !1;
      if (!HF) return !0;
      const oF = new Array(HF),
        vF = FF.entries();
      let WF, tF, KF = 0;
      for (;
        (WF = vF.next()) && !WF.done;) {
        const HF = jF.entries();
        let vF = !1,
          zF = 0;
        for (;
          (tF = HF.next()) && !tF.done;) {
          if (oF[zF]) {
            zF++;
            continue
          }
          const HF = WF.value,
            CF = tF.value;
          if (pF.equals(HF[0], CF[0], KF, zF, FF, jF, pF) && pF.equals(HF[1], CF[1], HF[0], CF[0], FF, jF, pF)) {
            vF = oF[zF] = !0;
            break
          }
          zF++
        }
        if (!vF) return !1;
        KF++
      }
      return !0
    }
    const OF = iF;

    function YF(FF, jF, pF) {
      const HF = sF(FF);
      let oF = HF.length;
      if (sF(jF).length !== oF) return !1;
      for (; oF-- > 0;)
        if (!LF(FF, jF, pF, HF[oF])) return !1;
      return !0
    }

    function XF(FF, jF, pF) {
      const HF = qF(FF);
      let oF, vF, WF, tF = HF.length;
      if (qF(jF).length !== tF) return !1;
      for (; tF-- > 0;) {
        if (oF = HF[tF], !LF(FF, jF, pF, oF)) return !1;
        if (vF = lF(FF, oF), WF = lF(jF, oF), (vF || WF) && (!vF || !WF || vF.configurable !== WF.configurable || vF.enumerable !== WF.enumerable || vF.writable !== WF.writable)) return !1
      }
      return !0
    }

    function QF(FF, jF) {
      return iF(FF.valueOf(), jF.valueOf())
    }

    function mF(FF, jF) {
      return FF.source === jF.source && FF.flags === jF.flags
    }

    function IF(FF, jF, pF) {
      const HF = FF.size;
      if (HF !== jF.size) return !1;
      if (!HF) return !0;
      const oF = new Array(HF),
        vF = FF.values();
      let WF, tF;
      for (;
        (WF = vF.next()) && !WF.done;) {
        const HF = jF.values();
        let vF = !1,
          KF = 0;
        for (;
          (tF = HF.next()) && !tF.done;) {
          if (!oF[KF] && pF.equals(WF.value, tF.value, WF.value, tF.value, FF, jF, pF)) {
            vF = oF[KF] = !0;
            break
          }
          KF++
        }
        if (!vF) return !1
      }
      return !0
    }

    function MF(FF, jF) {
      let pF = FF.byteLength;
      if (jF.byteLength !== pF || FF.byteOffset !== jF.byteOffset) return !1;
      for (; pF-- > 0;)
        if (FF[pF] !== jF[pF]) return !1;
      return !0
    }

    function TF(FF, jF) {
      return FF.hostname === jF.hostname && FF.pathname === jF.pathname && FF.protocol === jF.protocol && FF.port === jF.port && FF.hash === jF.hash && FF.username === jF.username && FF.password === jF.password
    }

    function LF(FF, jF, pF, HF) {
      return !("_owner" !== HF && "__o" !== HF && "__v" !== HF || !FF.$$typeof && !jF.$$typeof) || gF(jF, HF) && pF.equals(FF[HF], jF[HF], HF, HF, FF, jF, pF)
    }
    const xF = {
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
      fF = Object.prototype.toString;

    function aF(FF) {
      let {
        areArrayBuffersEqual: jF,
        areArraysEqual: pF,
        areDataViewsEqual: HF,
        areDatesEqual: oF,
        areErrorsEqual: vF,
        areFunctionsEqual: WF,
        areMapsEqual: tF,
        areNumbersEqual: KF,
        areObjectsEqual: zF,
        arePrimitiveWrappersEqual: CF,
        areRegExpsEqual: qF,
        areSetsEqual: gF,
        areTypedArraysEqual: iF,
        areUrlsEqual: lF,
        unknownTagComparators: sF
      } = FF;
      return function(FF, ZF, yF) {
        if (FF === ZF) return !0;
        if (null == FF || null == ZF) return !1;
        const JF = typeof FF;
        if (JF !== typeof ZF) return !1;
        if ("object" !== JF) return "number" === JF ? KF(FF, ZF, yF) : "function" === JF && WF(FF, ZF, yF);
        const RF = FF.constructor;
        if (RF !== ZF.constructor) return !1;
        if (RF === Object) return zF(FF, ZF, yF);
        if (Array.isArray(FF)) return pF(FF, ZF, yF);
        if (RF === Date) return oF(FF, ZF, yF);
        if (RF === RegExp) return qF(FF, ZF, yF);
        if (RF === Map) return tF(FF, ZF, yF);
        if (RF === Set) return gF(FF, ZF, yF);
        const DF = fF.call(FF);
        if ("[object Date]" === DF) return oF(FF, ZF, yF);
        if ("[object RegExp]" === DF) return qF(FF, ZF, yF);
        if ("[object Map]" === DF) return tF(FF, ZF, yF);
        if ("[object Set]" === DF) return gF(FF, ZF, yF);
        if ("[object Object]" === DF) return "function" !== typeof FF.then && "function" !== typeof ZF.then && zF(FF, ZF, yF);
        if ("[object URL]" === DF) return lF(FF, ZF, yF);
        if ("[object Error]" === DF) return vF(FF, ZF, yF);
        if ("[object Arguments]" === DF) return zF(FF, ZF, yF);
        if (xF[DF]) return iF(FF, ZF, yF);
        if ("[object ArrayBuffer]" === DF) return jF(FF, ZF, yF);
        if ("[object DataView]" === DF) return HF(FF, ZF, yF);
        if ("[object Boolean]" === DF || "[object Number]" === DF || "[object String]" === DF) return CF(FF, ZF, yF);
        if (sF) {
          let jF = sF[DF];
          if (!jF) {
            const pF = null != (hF = FF) ? hF[Symbol.toStringTag] : void 0;
            pF && (jF = sF[pF])
          }
          if (jF) return jF(FF, ZF, yF)
        }
        var hF;
        return !1
      }
    }
    const VF = EF();
    EF({
      strict: !0
    }), EF({
      circular: !0
    }), EF({
      circular: !0,
      strict: !0
    }), EF({
      createInternalComparator: () => iF
    }), EF({
      strict: !0,
      createInternalComparator: () => iF
    }), EF({
      circular: !0,
      createInternalComparator: () => iF
    }), EF({
      circular: !0,
      createInternalComparator: () => iF,
      strict: !0
    });

    function EF() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        circular: jF = !1,
        createInternalComparator: pF,
        createState: HF,
        strict: oF = !1
      } = FF, vF = function(FF) {
        let {
          circular: jF,
          createCustomConfig: pF,
          strict: HF
        } = FF, oF = {
          areArrayBuffersEqual: ZF,
          areArraysEqual: HF ? XF : yF,
          areDataViewsEqual: JF,
          areDatesEqual: RF,
          areErrorsEqual: DF,
          areFunctionsEqual: hF,
          areMapsEqual: HF ? zF(bF, XF) : bF,
          areNumbersEqual: OF,
          areObjectsEqual: HF ? XF : YF,
          arePrimitiveWrappersEqual: QF,
          areRegExpsEqual: mF,
          areSetsEqual: HF ? zF(IF, XF) : IF,
          areTypedArraysEqual: HF ? zF(MF, XF) : MF,
          areUrlsEqual: TF,
          unknownTagComparators: void 0
        };
        if (pF && (oF = Object.assign({}, oF, pF(oF))), jF) {
          const FF = CF(oF.areArraysEqual),
            jF = CF(oF.areMapsEqual),
            pF = CF(oF.areObjectsEqual),
            HF = CF(oF.areSetsEqual);
          oF = Object.assign({}, oF, {
            areArraysEqual: FF,
            areMapsEqual: jF,
            areObjectsEqual: pF,
            areSetsEqual: HF
          })
        }
        return oF
      }(FF), WF = aF(vF);
      var tF;
      return function(FF) {
        let {
          circular: jF,
          comparator: pF,
          createState: HF,
          equals: oF,
          strict: vF
        } = FF;
        if (HF) return function(FF, WF) {
          const {
            cache: tF = (jF ? new WeakMap : void 0),
            meta: KF
          } = HF();
          return pF(FF, WF, {
            cache: tF,
            equals: oF,
            meta: KF,
            strict: vF
          })
        };
        if (jF) return function(FF, jF) {
          return pF(FF, jF, {
            cache: new WeakMap,
            equals: oF,
            meta: void 0,
            strict: vF
          })
        };
        const WF = {
          cache: void 0,
          equals: oF,
          meta: void 0,
          strict: vF
        };
        return function(FF, jF) {
          return pF(FF, jF, WF)
        }
      }({
        circular: jF,
        comparator: WF,
        createState: HF,
        equals: pF ? pF(WF) : (tF = WF, function(FF, jF, pF, HF, oF, vF, WF) {
          return tF(FF, jF, WF)
        }),
        strict: oF
      })
    }

    function dF(FF) {
      var jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        pF = -1;
      requestAnimationFrame((function HF(oF) {
        pF < 0 && (pF = oF), oF - pF > jF ? (FF(oF), pF = -1) : function(FF) {
          "undefined" !== typeof requestAnimationFrame && requestAnimationFrame(FF)
        }(HF)
      }))
    }

    function nF(FF) {
      return nF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, nF(FF)
    }

    function BF(FF) {
      return function(FF) {
        if (Array.isArray(FF)) return FF
      }(FF) || function(FF) {
        if ("undefined" !== typeof Symbol && null != FF[Symbol.iterator] || null != FF["@@iterator"]) return Array.from(FF)
      }(FF) || function(FF, jF) {
        if (!FF) return;
        if ("string" === typeof FF) return AF(FF, jF);
        var pF = Object.prototype.toString.call(FF).slice(8, -1);
        "Object" === pF && FF.constructor && (pF = FF.constructor.name);
        if ("Map" === pF || "Set" === pF) return Array.from(FF);
        if ("Arguments" === pF || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(pF)) return AF(FF, jF)
      }(FF) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function AF(FF, jF) {
      (null == jF || jF > FF.length) && (jF = FF.length);
      for (var pF = 0, HF = new Array(jF); pF < jF; pF++) HF[pF] = FF[pF];
      return HF
    }

    function UF() {
      var FF = function() {
          return null
        },
        jF = !1,
        pF = function pF(HF) {
          if (!jF) {
            if (Array.isArray(HF)) {
              if (!HF.length) return;
              var oF = BF(HF),
                vF = oF[0],
                WF = oF.slice(1);
              return "number" === typeof vF ? void dF(pF.bind(null, WF), vF) : (pF(vF), void dF(pF.bind(null, WF)))
            }
            "object" === nF(HF) && FF(HF), "function" === typeof HF && HF()
          }
        };
      return {
        stop: function() {
          jF = !0
        },
        start: function(FF) {
          jF = !1, pF(FF)
        },
        subscribe: function(jF) {
          return FF = jF,
            function() {
              FF = function() {
                return null
              }
            }
        }
      }
    }

    function eF(FF) {
      return eF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, eF(FF)
    }

    function GF(FF, jF) {
      var pF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var HF = Object.getOwnPropertySymbols(FF);
        jF && (HF = HF.filter((function(jF) {
          return Object.getOwnPropertyDescriptor(FF, jF).enumerable
        }))), pF.push.apply(pF, HF)
      }
      return pF
    }

    function SF(FF) {
      for (var jF = 1; jF < arguments.length; jF++) {
        var pF = null != arguments[jF] ? arguments[jF] : {};
        jF % 2 ? GF(Object(pF), !0).forEach((function(jF) {
          wF(FF, jF, pF[jF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(pF)) : GF(Object(pF)).forEach((function(jF) {
          Object.defineProperty(FF, jF, Object.getOwnPropertyDescriptor(pF, jF))
        }))
      }
      return FF
    }

    function wF(FF, jF, pF) {
      return (jF = function(FF) {
        var jF = function(FF, jF) {
          if ("object" !== eF(FF) || null === FF) return FF;
          var pF = FF[Symbol.toPrimitive];
          if (void 0 !== pF) {
            var HF = pF.call(FF, jF || "default");
            if ("object" !== eF(HF)) return HF;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === jF ? String : Number)(FF)
        }(FF, "string");
        return "symbol" === eF(jF) ? jF : String(jF)
      }(jF)) in FF ? Object.defineProperty(FF, jF, {
        value: pF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[jF] = pF, FF
    }
    var cF = function(FF) {
        return FF
      },
      uF = function(FF, jF) {
        return Object.keys(jF).reduce((function(pF, HF) {
          return SF(SF({}, pF), {}, wF({}, HF, FF(HF, jF[HF])))
        }), {})
      },
      rF = function(FF, jF, pF) {
        return FF.map((function(FF) {
          return "".concat((HF = FF, HF.replace(/([A-Z])/g, (function(FF) {
            return "-".concat(FF.toLowerCase())
          }))), " ").concat(jF, "ms ").concat(pF);
          var HF
        })).join(",")
      };

    function kF(FF, jF) {
      return function(FF) {
        if (Array.isArray(FF)) return FF
      }(FF) || function(FF, jF) {
        var pF = null == FF ? null : "undefined" != typeof Symbol && FF[Symbol.iterator] || FF["@@iterator"];
        if (null != pF) {
          var HF, oF, vF, WF, tF = [],
            KF = !0,
            zF = !1;
          try {
            if (vF = (pF = pF.call(FF)).next, 0 === jF) {
              if (Object(pF) !== pF) return;
              KF = !1
            } else
              for (; !(KF = (HF = vF.call(pF)).done) && (tF.push(HF.value), tF.length !== jF); KF = !0);
          } catch (FF) {
            zF = !0, oF = FF
          } finally {
            try {
              if (!KF && null != pF.return && (WF = pF.return(), Object(WF) !== WF)) return
            } finally {
              if (zF) throw oF
            }
          }
          return tF
        }
      }(FF, jF) || NF(FF, jF) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function PF(FF) {
      return function(FF) {
        if (Array.isArray(FF)) return Fj(FF)
      }(FF) || function(FF) {
        if ("undefined" !== typeof Symbol && null != FF[Symbol.iterator] || null != FF["@@iterator"]) return Array.from(FF)
      }(FF) || NF(FF) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function NF(FF, jF) {
      if (FF) {
        if ("string" === typeof FF) return Fj(FF, jF);
        var pF = Object.prototype.toString.call(FF).slice(8, -1);
        return "Object" === pF && FF.constructor && (pF = FF.constructor.name), "Map" === pF || "Set" === pF ? Array.from(FF) : "Arguments" === pF || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(pF) ? Fj(FF, jF) : void 0
      }
    }

    function Fj(FF, jF) {
      (null == jF || jF > FF.length) && (jF = FF.length);
      for (var pF = 0, HF = new Array(jF); pF < jF; pF++) HF[pF] = FF[pF];
      return HF
    }
    var jj = 1e-4,
      pj = function(FF, jF) {
        return [0, 3 * FF, 3 * jF - 6 * FF, 3 * FF - 3 * jF + 1]
      },
      Hj = function(FF, jF) {
        return FF.map((function(FF, pF) {
          return FF * Math.pow(jF, pF)
        })).reduce((function(FF, jF) {
          return FF + jF
        }))
      },
      oj = function(FF, jF) {
        return function(pF) {
          var HF = pj(FF, jF);
          return Hj(HF, pF)
        }
      },
      vj = function() {
        for (var FF = arguments.length, jF = new Array(FF), pF = 0; pF < FF; pF++) jF[pF] = arguments[pF];
        var HF = jF[0],
          oF = jF[1],
          vF = jF[2],
          WF = jF[3];
        if (1 === jF.length) switch (jF[0]) {
          case "linear":
            HF = 0, oF = 0, vF = 1, WF = 1;
            break;
          case "ease":
            HF = .25, oF = .1, vF = .25, WF = 1;
            break;
          case "ease-in":
            HF = .42, oF = 0, vF = 1, WF = 1;
            break;
          case "ease-out":
            HF = .42, oF = 0, vF = .58, WF = 1;
            break;
          case "ease-in-out":
            HF = 0, oF = 0, vF = .58, WF = 1;
            break;
          default:
            var tF = jF[0].split("(");
            if ("cubic-bezier" === tF[0] && 4 === tF[1].split(")")[0].split(",").length) {
              var KF = kF(tF[1].split(")")[0].split(",").map((function(FF) {
                return parseFloat(FF)
              })), 4);
              HF = KF[0], oF = KF[1], vF = KF[2], WF = KF[3]
            }
        } [HF, vF, oF, WF].every((function(FF) {
          return "number" === typeof FF && FF >= 0 && FF <= 1
        }));
        var zF, CF, qF = oj(HF, vF),
          gF = oj(oF, WF),
          iF = (zF = HF, CF = vF, function(FF) {
            var jF = pj(zF, CF),
              pF = [].concat(PF(jF.map((function(FF, jF) {
                return FF * jF
              })).slice(1)), [0]);
            return Hj(pF, FF)
          }),
          lF = function(FF) {
            for (var jF, pF = FF > 1 ? 1 : FF, HF = pF, oF = 0; oF < 8; ++oF) {
              var vF = qF(HF) - pF,
                WF = iF(HF);
              if (Math.abs(vF - pF) < jj || WF < jj) return gF(HF);
              HF = (jF = HF - vF / WF) > 1 ? 1 : jF < 0 ? 0 : jF
            }
            return gF(HF)
          };
        return lF.isStepper = !1, lF
      },
      Wj = function() {
        for (var FF = arguments.length, jF = new Array(FF), pF = 0; pF < FF; pF++) jF[pF] = arguments[pF];
        var HF = jF[0];
        if ("string" === typeof HF) switch (HF) {
          case "ease":
          case "ease-in-out":
          case "ease-out":
          case "ease-in":
          case "linear":
            return vj(HF);
          case "spring":
            return function() {
              var FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                jF = FF.stiff,
                pF = void 0 === jF ? 100 : jF,
                HF = FF.damping,
                oF = void 0 === HF ? 8 : HF,
                vF = FF.dt,
                WF = void 0 === vF ? 17 : vF,
                tF = function(FF, jF, HF) {
                  var vF = HF + (-(FF - jF) * pF - HF * oF) * WF / 1e3,
                    tF = HF * WF / 1e3 + FF;
                  return Math.abs(tF - jF) < jj && Math.abs(vF) < jj ? [jF, 0] : [tF, vF]
                };
              return tF.isStepper = !0, tF.dt = WF, tF
            }();
          default:
            if ("cubic-bezier" === HF.split("(")[0]) return vj(HF)
        }
        return "function" === typeof HF ? HF : null
      };

    function tj(FF) {
      return tj = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, tj(FF)
    }

    function Kj(FF) {
      return function(FF) {
        if (Array.isArray(FF)) return lj(FF)
      }(FF) || function(FF) {
        if ("undefined" !== typeof Symbol && null != FF[Symbol.iterator] || null != FF["@@iterator"]) return Array.from(FF)
      }(FF) || ij(FF) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function zj(FF, jF) {
      var pF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var HF = Object.getOwnPropertySymbols(FF);
        jF && (HF = HF.filter((function(jF) {
          return Object.getOwnPropertyDescriptor(FF, jF).enumerable
        }))), pF.push.apply(pF, HF)
      }
      return pF
    }

    function Cj(FF) {
      for (var jF = 1; jF < arguments.length; jF++) {
        var pF = null != arguments[jF] ? arguments[jF] : {};
        jF % 2 ? zj(Object(pF), !0).forEach((function(jF) {
          qj(FF, jF, pF[jF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(pF)) : zj(Object(pF)).forEach((function(jF) {
          Object.defineProperty(FF, jF, Object.getOwnPropertyDescriptor(pF, jF))
        }))
      }
      return FF
    }

    function qj(FF, jF, pF) {
      return (jF = function(FF) {
        var jF = function(FF, jF) {
          if ("object" !== tj(FF) || null === FF) return FF;
          var pF = FF[Symbol.toPrimitive];
          if (void 0 !== pF) {
            var HF = pF.call(FF, jF || "default");
            if ("object" !== tj(HF)) return HF;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === jF ? String : Number)(FF)
        }(FF, "string");
        return "symbol" === tj(jF) ? jF : String(jF)
      }(jF)) in FF ? Object.defineProperty(FF, jF, {
        value: pF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[jF] = pF, FF
    }

    function gj(FF, jF) {
      return function(FF) {
        if (Array.isArray(FF)) return FF
      }(FF) || function(FF, jF) {
        var pF = null == FF ? null : "undefined" != typeof Symbol && FF[Symbol.iterator] || FF["@@iterator"];
        if (null != pF) {
          var HF, oF, vF, WF, tF = [],
            KF = !0,
            zF = !1;
          try {
            if (vF = (pF = pF.call(FF)).next, 0 === jF) {
              if (Object(pF) !== pF) return;
              KF = !1
            } else
              for (; !(KF = (HF = vF.call(pF)).done) && (tF.push(HF.value), tF.length !== jF); KF = !0);
          } catch (FF) {
            zF = !0, oF = FF
          } finally {
            try {
              if (!KF && null != pF.return && (WF = pF.return(), Object(WF) !== WF)) return
            } finally {
              if (zF) throw oF
            }
          }
          return tF
        }
      }(FF, jF) || ij(FF, jF) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function ij(FF, jF) {
      if (FF) {
        if ("string" === typeof FF) return lj(FF, jF);
        var pF = Object.prototype.toString.call(FF).slice(8, -1);
        return "Object" === pF && FF.constructor && (pF = FF.constructor.name), "Map" === pF || "Set" === pF ? Array.from(FF) : "Arguments" === pF || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(pF) ? lj(FF, jF) : void 0
      }
    }

    function lj(FF, jF) {
      (null == jF || jF > FF.length) && (jF = FF.length);
      for (var pF = 0, HF = new Array(jF); pF < jF; pF++) HF[pF] = FF[pF];
      return HF
    }
    var sj = function(FF, jF, pF) {
        return FF + (jF - FF) * pF
      },
      Zj = function(FF) {
        return FF.from !== FF.to
      },
      yj = function FF(jF, pF, HF) {
        var oF = uF((function(FF, pF) {
          if (Zj(pF)) {
            var HF = gj(jF(pF.from, pF.to, pF.aZ), 2),
              oF = HF[0],
              vF = HF[1];
            return Cj(Cj({}, pF), {}, {
              from: oF,
              aZ: vF
            })
          }
          return pF
        }), pF);
        return HF < 1 ? uF((function(FF, jF) {
          return Zj(jF) ? Cj(Cj({}, jF), {}, {
            aZ: sj(jF.aZ, oF[FF].aZ, HF),
            from: sj(jF.from, oF[FF].from, HF)
          }) : jF
        }), pF) : FF(jF, oF, HF - 1)
      };
    const Jj = function(FF, jF, pF, HF, oF) {
      var vF, WF, tF, KF, zF = (vF = FF, WF = jF, [Object.keys(vF), Object.keys(WF)].reduce((function(FF, jF) {
          return FF.filter((function(FF) {
            return jF.includes(FF)
          }))
        }))),
        CF = zF.reduce((function(pF, HF) {
          return Cj(Cj({}, pF), {}, qj({}, HF, [FF[HF], jF[HF]]))
        }), {}),
        qF = zF.reduce((function(pF, HF) {
          return Cj(Cj({}, pF), {}, qj({}, HF, {
            from: FF[HF],
            aZ: 0,
            to: jF[HF]
          }))
        }), {}),
        gF = -1,
        iF = function() {
          return null
        };
      return iF = pF.isStepper ? function(HF) {
          tF || (tF = HF);
          var vF = (HF - tF) / pF.dt;
          qF = yj(pF, qF, vF), oF(Cj(Cj(Cj({}, FF), jF), uF((function(FF, jF) {
            return jF.from
          }), qF))), tF = HF, Object.values(qF).filter(Zj).length && (gF = requestAnimationFrame(iF))
        } : function(vF) {
          KF || (KF = vF);
          var WF = (vF - KF) / HF,
            tF = uF((function(FF, jF) {
              return sj.apply(void 0, Kj(jF).concat([pF(WF)]))
            }), CF);
          if (oF(Cj(Cj(Cj({}, FF), jF), tF)), WF < 1) gF = requestAnimationFrame(iF);
          else {
            var zF = uF((function(FF, jF) {
              return sj.apply(void 0, Kj(jF).concat([pF(1)]))
            }), CF);
            oF(Cj(Cj(Cj({}, FF), jF), zF))
          }
        },
        function() {
          return requestAnimationFrame(iF),
            function() {
              cancelAnimationFrame(gF)
            }
        }
    };

    function Rj(FF) {
      return Rj = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, Rj(FF)
    }
    var Dj = ["children", "Dq", "duration", "attributeName", "easing", "isActive", "steps", "from", "to", "canBegin", "onAnimationEnd", "shouldReAnimate", "onAnimationReStart"];

    function hj(FF, jF) {
      if (null == FF) return {};
      var pF, HF, oF = function(FF, jF) {
        if (null == FF) return {};
        var pF, HF, oF = {},
          vF = Object.keys(FF);
        for (HF = 0; HF < vF.length; HF++) pF = vF[HF], jF.indexOf(pF) >= 0 || (oF[pF] = FF[pF]);
        return oF
      }(FF, jF);
      if (Object.getOwnPropertySymbols) {
        var vF = Object.getOwnPropertySymbols(FF);
        for (HF = 0; HF < vF.length; HF++) pF = vF[HF], jF.indexOf(pF) >= 0 || Object.prototype.propertyIsEnumerable.call(FF, pF) && (oF[pF] = FF[pF])
      }
      return oF
    }

    function bj(FF) {
      return function(FF) {
        if (Array.isArray(FF)) return Oj(FF)
      }(FF) || function(FF) {
        if ("undefined" !== typeof Symbol && null != FF[Symbol.iterator] || null != FF["@@iterator"]) return Array.from(FF)
      }(FF) || function(FF, jF) {
        if (!FF) return;
        if ("string" === typeof FF) return Oj(FF, jF);
        var pF = Object.prototype.toString.call(FF).slice(8, -1);
        "Object" === pF && FF.constructor && (pF = FF.constructor.name);
        if ("Map" === pF || "Set" === pF) return Array.from(FF);
        if ("Arguments" === pF || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(pF)) return Oj(FF, jF)
      }(FF) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Oj(FF, jF) {
      (null == jF || jF > FF.length) && (jF = FF.length);
      for (var pF = 0, HF = new Array(jF); pF < jF; pF++) HF[pF] = FF[pF];
      return HF
    }

    function Yj(FF, jF) {
      var pF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var HF = Object.getOwnPropertySymbols(FF);
        jF && (HF = HF.filter((function(jF) {
          return Object.getOwnPropertyDescriptor(FF, jF).enumerable
        }))), pF.push.apply(pF, HF)
      }
      return pF
    }

    function Xj(FF) {
      for (var jF = 1; jF < arguments.length; jF++) {
        var pF = null != arguments[jF] ? arguments[jF] : {};
        jF % 2 ? Yj(Object(pF), !0).forEach((function(jF) {
          Qj(FF, jF, pF[jF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(pF)) : Yj(Object(pF)).forEach((function(jF) {
          Object.defineProperty(FF, jF, Object.getOwnPropertyDescriptor(pF, jF))
        }))
      }
      return FF
    }

    function Qj(FF, jF, pF) {
      return (jF = Ij(jF)) in FF ? Object.defineProperty(FF, jF, {
        value: pF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[jF] = pF, FF
    }

    function mj(FF, jF) {
      for (var pF = 0; pF < jF.length; pF++) {
        var HF = jF[pF];
        HF.enumerable = HF.enumerable || !1, HF.configurable = !0, "value" in HF && (HF.writable = !0), Object.defineProperty(FF, Ij(HF.key), HF)
      }
    }

    function Ij(FF) {
      var jF = function(FF, jF) {
        if ("object" !== Rj(FF) || null === FF) return FF;
        var pF = FF[Symbol.toPrimitive];
        if (void 0 !== pF) {
          var HF = pF.call(FF, jF || "default");
          if ("object" !== Rj(HF)) return HF;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === jF ? String : Number)(FF)
      }(FF, "string");
      return "symbol" === Rj(jF) ? jF : String(jF)
    }

    function Mj(FF, jF) {
      return Mj = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(FF, jF) {
        return FF.__proto__ = jF, FF
      }, Mj(FF, jF)
    }

    function Tj(FF) {
      var jF = function() {
        if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" === typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
        } catch (FF) {
          return !1
        }
      }();
      return function() {
        var pF, HF = fj(FF);
        if (jF) {
          var oF = fj(this).constructor;
          pF = Reflect.construct(HF, arguments, oF)
        } else pF = HF.apply(this, arguments);
        return Lj(this, pF)
      }
    }

    function Lj(FF, jF) {
      if (jF && ("object" === Rj(jF) || "function" === typeof jF)) return jF;
      if (void 0 !== jF) throw new TypeError("Derived constructors may only return object or undefined");
      return xj(FF)
    }

    function xj(FF) {
      if (void 0 === FF) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return FF
    }

    function fj(FF) {
      return fj = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(FF) {
        return FF.__proto__ || Object.getPrototypeOf(FF)
      }, fj(FF)
    }
    var aj = function(FF) {
      ! function(FF, jF) {
        if ("function" !== typeof jF && null !== jF) throw new TypeError("Super expression must either be null or a function");
        FF.prototype = Object.create(jF && jF.prototype, {
          constructor: {
            value: FF,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(FF, "prototype", {
          writable: !1
        }), jF && Mj(FF, jF)
      }(WF, FF);
      var jF, pF, oF, vF = Tj(WF);

      function WF(FF, jF) {
        var pF;
        ! function(FF, jF) {
          if (!(FF instanceof jF)) throw new TypeError("Cannot call a class as a function")
        }(this, WF);
        var HF = (pF = vF.call(this, FF, jF)).props,
          oF = HF.isActive,
          tF = HF.attributeName,
          KF = HF.from,
          zF = HF.to,
          CF = HF.steps,
          qF = HF.children,
          gF = HF.duration;
        if (pF.handleStyleChange = pF.handleStyleChange.bind(xj(pF)), pF.changeStyle = pF.changeStyle.bind(xj(pF)), !oF || gF <= 0) return pF.state = {
          style: {}
        }, "function" === typeof qF && (pF.state = {
          style: zF
        }), Lj(pF);
        if (CF && CF.length) pF.state = {
          style: CF[0].style
        };
        else if (KF) {
          if ("function" === typeof qF) return pF.state = {
            style: KF
          }, Lj(pF);
          pF.state = {
            style: tF ? Qj({}, tF, KF) : KF
          }
        } else pF.state = {
          style: {}
        };
        return pF
      }
      return jF = WF, (pF = [{
        key: "componentDidMount",
        value: function() {
          var FF = this.props,
            jF = FF.isActive,
            pF = FF.canBegin;
          this.mounted = !0, jF && pF && this.runAnimation(this.props)
        }
      }, {
        key: "componentDidUpdate",
        value: function(FF) {
          var jF = this.props,
            pF = jF.isActive,
            HF = jF.canBegin,
            oF = jF.attributeName,
            vF = jF.shouldReAnimate,
            WF = jF.to,
            tF = jF.from,
            KF = this.state.style;
          if (HF)
            if (pF) {
              if (!(VF(FF.to, WF) && FF.canBegin && FF.isActive)) {
                var zF = !FF.canBegin || !FF.isActive;
                this.manager && this.manager.stop(), this.stopJSAnimation && this.stopJSAnimation();
                var CF = zF || vF ? tF : FF.to;
                if (this.state && KF) {
                  var qF = {
                    style: oF ? Qj({}, oF, CF) : CF
                  };
                  (oF && KF[oF] !== CF || !oF && KF !== CF) && this.setState(qF)
                }
                this.runAnimation(Xj(Xj({}, this.props), {}, {
                  from: CF,
                  Dq: 0
                }))
              }
            } else {
              var gF = {
                style: oF ? Qj({}, oF, WF) : WF
              };
              this.state && KF && (oF && KF[oF] !== WF || !oF && KF !== WF) && this.setState(gF)
            }
        }
      }, {
        key: "componentWillUnmount",
        value: function() {
          this.mounted = !1;
          var FF = this.props.onAnimationEnd;
          this.unSubscribe && this.unSubscribe(), this.manager && (this.manager.stop(), this.manager = null), this.stopJSAnimation && this.stopJSAnimation(), FF && FF()
        }
      }, {
        key: "handleStyleChange",
        value: function(FF) {
          this.changeStyle(FF)
        }
      }, {
        key: "changeStyle",
        value: function(FF) {
          this.mounted && this.setState({
            style: FF
          })
        }
      }, {
        key: "runJSAnimation",
        value: function(FF) {
          var jF = this,
            pF = FF.from,
            HF = FF.to,
            oF = FF.duration,
            vF = FF.easing,
            WF = FF.Dq,
            tF = FF.onAnimationEnd,
            KF = FF.onAnimationStart,
            zF = Jj(pF, HF, Wj(vF), oF, this.changeStyle);
          this.manager.start([KF, WF, function() {
            jF.stopJSAnimation = zF()
          }, oF, tF])
        }
      }, {
        key: "runStepAnimation",
        value: function(FF) {
          var jF = this,
            pF = FF.steps,
            HF = FF.Dq,
            oF = FF.onAnimationStart,
            vF = pF[0],
            WF = vF.style,
            tF = vF.duration,
            KF = void 0 === tF ? 0 : tF;
          return this.manager.start([oF].concat(bj(pF.reduce((function(FF, HF, oF) {
            if (0 === oF) return FF;
            var vF = HF.duration,
              WF = HF.easing,
              tF = void 0 === WF ? "ease" : WF,
              KF = HF.style,
              zF = HF.properties,
              CF = HF.onAnimationEnd,
              qF = oF > 0 ? pF[oF - 1] : HF,
              gF = zF || Object.keys(KF);
            if ("function" === typeof tF || "spring" === tF) return [].concat(bj(FF), [jF.runJSAnimation.bind(jF, {
              from: qF.style,
              to: KF,
              duration: vF,
              easing: tF
            }), vF]);
            var iF = rF(gF, vF, tF),
              lF = Xj(Xj(Xj({}, qF.style), KF), {}, {
                transition: iF
              });
            return [].concat(bj(FF), [lF, vF, CF]).filter(cF)
          }), [WF, Math.max(KF, HF)])), [FF.onAnimationEnd]))
        }
      }, {
        key: "runAnimation",
        value: function(FF) {
          this.manager || (this.manager = UF());
          var jF = FF.Dq,
            pF = FF.duration,
            HF = FF.attributeName,
            oF = FF.to,
            vF = FF.easing,
            WF = FF.onAnimationStart,
            tF = FF.onAnimationEnd,
            KF = FF.steps,
            zF = FF.children,
            CF = this.manager;
          if (this.unSubscribe = CF.subscribe(this.handleStyleChange), "function" !== typeof vF && "function" !== typeof zF && "spring" !== vF)
            if (KF.length > 1) this.runStepAnimation(FF);
            else {
              var qF = HF ? Qj({}, HF, oF) : oF,
                gF = rF(Object.keys(qF), pF, vF);
              CF.start([WF, jF, Xj(Xj({}, qF), {}, {
                transition: gF
              }), pF, tF])
            }
          else this.runJSAnimation(FF)
        }
      }, {
        key: "render",
        value: function() {
          var FF = this.props,
            jF = FF.children,
            pF = (FF.Dq, FF.duration),
            oF = (FF.attributeName, FF.easing, FF.isActive),
            vF = (FF.steps, FF.from, FF.to, FF.canBegin, FF.onAnimationEnd, FF.shouldReAnimate, FF.onAnimationReStart, hj(FF, Dj)),
            WF = HF.Children.count(jF),
            tF = this.state.style;
          if ("function" === typeof jF) return jF(tF);
          if (!oF || 0 === WF || pF <= 0) return jF;
          var KF = function(FF) {
            var jF = FF.props,
              pF = jF.style,
              oF = void 0 === pF ? {} : pF,
              WF = jF.className;
            return (0, HF.cloneElement)(FF, Xj(Xj({}, vF), {}, {
              style: Xj(Xj({}, oF), tF),
              className: WF
            }))
          };
          return 1 === WF ? KF(HF.Children.only(jF)) : HF.createElement("div", null, HF.Children.map(jF, (function(FF) {
            return KF(FF)
          })))
        }
      }]) && mj(jF.prototype, pF), oF && mj(jF, oF), Object.defineProperty(jF, "prototype", {
        writable: !1
      }), WF
    }(HF.PureComponent);
    aj.displayName = "Animate", aj.defaultProps = {
      Dq: 0,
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
    }, aj.propTypes = {
      from: vF().oneOfType([vF().object, vF().string]),
      to: vF().oneOfType([vF().object, vF().string]),
      attributeName: vF().string,
      duration: vF().number,
      Dq: vF().number,
      easing: vF().oneOfType([vF().string, vF().func]),
      steps: vF().arrayOf(vF().shape({
        duration: vF().number.isRequired,
        style: vF().object.isRequired,
        easing: vF().oneOfType([vF().oneOf(["ease", "ease-in", "ease-out", "ease-in-out", "linear"]), vF().func]),
        properties: vF().arrayOf("string"),
        onAnimationEnd: vF().func
      })),
      children: vF().oneOfType([vF().node, vF().func]),
      isActive: vF().bool,
      canBegin: vF().bool,
      onAnimationEnd: vF().func,
      shouldReAnimate: vF().bool,
      onAnimationStart: vF().func,
      onAnimationReStart: vF().func
    };
    const Vj = aj
  },
  7644: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => BF
    });
    var HF, oF = pF(51),
      vF = pF(6358),
      WF = pF(7400),
      tF = pF(6535),
      KF = pF.n(tF),
      zF = pF(7434),
      CF = pF.n(zF),
      qF = pF(6710),
      gF = pF.n(qF),
      iF = pF(6449),
      lF = pF.n(iF),
      sF = pF(7468),
      ZF = pF.n(sF),
      yF = pF(7638),
      JF = pF(7393),
      RF = pF(7253),
      DF = pF(7560),
      hF = pF(7269),
      bF = pF(6436),
      OF = pF(7416),
      YF = pF(6723),
      XF = ["layout", "type", "stroke", "connectNulls", "isRange", "ref"],
      QF = ["key"];

    function mF(FF) {
      return mF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, mF(FF)
    }

    function IF(FF, jF) {
      if (null == FF) return {};
      var pF, HF, oF = function(FF, jF) {
        if (null == FF) return {};
        var pF = {};
        for (var HF in FF)
          if (Object.prototype.hasOwnProperty.call(FF, HF)) {
            if (jF.indexOf(HF) >= 0) continue;
            pF[HF] = FF[HF]
          } return pF
      }(FF, jF);
      if (Object.getOwnPropertySymbols) {
        var vF = Object.getOwnPropertySymbols(FF);
        for (HF = 0; HF < vF.length; HF++) pF = vF[HF], jF.indexOf(pF) >= 0 || Object.prototype.propertyIsEnumerable.call(FF, pF) && (oF[pF] = FF[pF])
      }
      return oF
    }

    function MF() {
      return MF = Object.assign ? Object.assign.bind() : function(FF) {
        for (var jF = 1; jF < arguments.length; jF++) {
          var pF = arguments[jF];
          for (var HF in pF) Object.prototype.hasOwnProperty.call(pF, HF) && (FF[HF] = pF[HF])
        }
        return FF
      }, MF.apply(this, arguments)
    }

    function TF(FF, jF) {
      var pF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var HF = Object.getOwnPropertySymbols(FF);
        jF && (HF = HF.filter((function(jF) {
          return Object.getOwnPropertyDescriptor(FF, jF).enumerable
        }))), pF.push.apply(pF, HF)
      }
      return pF
    }

    function LF(FF) {
      for (var jF = 1; jF < arguments.length; jF++) {
        var pF = null != arguments[jF] ? arguments[jF] : {};
        jF % 2 ? TF(Object(pF), !0).forEach((function(jF) {
          dF(FF, jF, pF[jF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(pF)) : TF(Object(pF)).forEach((function(jF) {
          Object.defineProperty(FF, jF, Object.getOwnPropertyDescriptor(pF, jF))
        }))
      }
      return FF
    }

    function xF(FF, jF) {
      for (var pF = 0; pF < jF.length; pF++) {
        var HF = jF[pF];
        HF.enumerable = HF.enumerable || !1, HF.configurable = !0, "value" in HF && (HF.writable = !0), Object.defineProperty(FF, nF(HF.key), HF)
      }
    }

    function fF(FF, jF, pF) {
      return jF = VF(jF),
        function(FF, jF) {
          if (jF && ("object" === mF(jF) || "function" === typeof jF)) return jF;
          if (void 0 !== jF) throw new TypeError("Derived constructors may only return object or undefined");
          return function(FF) {
            if (void 0 === FF) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return FF
          }(FF)
        }(FF, aF() ? Reflect.construct(jF, pF || [], VF(FF).constructor) : jF.apply(FF, pF))
    }

    function aF() {
      try {
        var FF = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (FF) {}
      return (aF = function() {
        return !!FF
      })()
    }

    function VF(FF) {
      return VF = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(FF) {
        return FF.__proto__ || Object.getPrototypeOf(FF)
      }, VF(FF)
    }

    function EF(FF, jF) {
      return EF = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(FF, jF) {
        return FF.__proto__ = jF, FF
      }, EF(FF, jF)
    }

    function dF(FF, jF, pF) {
      return (jF = nF(jF)) in FF ? Object.defineProperty(FF, jF, {
        value: pF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[jF] = pF, FF
    }

    function nF(FF) {
      var jF = function(FF, jF) {
        if ("object" != mF(FF) || !FF) return FF;
        var pF = FF[Symbol.toPrimitive];
        if (void 0 !== pF) {
          var HF = pF.call(FF, jF || "default");
          if ("object" != mF(HF)) return HF;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === jF ? String : Number)(FF)
      }(FF, "string");
      return "symbol" == mF(jF) ? jF : jF + ""
    }
    var BF = function(FF) {
      function jF() {
        var FF;
        ! function(FF, jF) {
          if (!(FF instanceof jF)) throw new TypeError("Cannot call a class as a function")
        }(this, jF);
        for (var pF = arguments.length, HF = new Array(pF), oF = 0; oF < pF; oF++) HF[oF] = arguments[oF];
        return dF(FF = fF(this, jF, [].concat(HF)), "state", {
          isAnimationFinished: !0
        }), dF(FF, "id", (0, bF.J)("recharts-area-")), dF(FF, "handleAnimationEnd", (function() {
          var jF = FF.props.onAnimationEnd;
          FF.setState({
            isAnimationFinished: !0
          }), KF()(jF) && jF()
        })), dF(FF, "handleAnimationStart", (function() {
          var jF = FF.props.onAnimationStart;
          FF.setState({
            isAnimationFinished: !1
          }), KF()(jF) && jF()
        })), FF
      }
      return function(FF, jF) {
        if ("function" !== typeof jF && null !== jF) throw new TypeError("Super expression must either be null or a function");
        FF.prototype = Object.create(jF && jF.prototype, {
          constructor: {
            value: FF,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(FF, "prototype", {
          writable: !1
        }), jF && EF(FF, jF)
      }(jF, FF), pF = jF, HF = [{
        key: "renderDots",
        value: function(FF, pF, HF) {
          var vF = this.props.isAnimationActive,
            WF = this.state.isAnimationFinished;
          if (vF && !WF) return null;
          var tF = this.props,
            KF = tF.dot,
            zF = tF.points,
            CF = tF.dataKey,
            qF = (0, YF.b)(this.props, !1),
            gF = (0, YF.b)(KF, !0),
            iF = zF.map((function(FF, pF) {
              var HF = LF(LF(LF({
                key: "dot-".concat(pF),
                r: 3
              }, qF), gF), {}, {
                index: pF,
                cx: FF.x,
                cy: FF.y,
                dataKey: CF,
                value: FF.value,
                payload: FF.payload,
                points: zF
              });
              return jF.renderDotItem(KF, HF)
            })),
            lF = {
              clipPath: FF ? "url(#clipPath-".concat(pF ? "" : "dots-").concat(HF, ")") : null
            };
          return oF.createElement(RF.b, MF({
            className: "recharts-area-dots"
          }, lF), iF)
        }
      }, {
        key: "renderHorizontalRect",
        value: function(FF) {
          var jF = this.props,
            pF = jF.baseLine,
            HF = jF.points,
            vF = jF.strokeWidth,
            WF = HF[0].x,
            tF = HF[HF.length - 1].x,
            KF = FF * Math.abs(WF - tF),
            zF = CF()(HF.map((function(FF) {
              return FF.y || 0
            })));
          return (0, bF.A)(pF) && "number" === typeof pF ? zF = Math.max(pF, zF) : pF && Array.isArray(pF) && pF.length && (zF = Math.max(CF()(pF.map((function(FF) {
            return FF.y || 0
          }))), zF)), (0, bF.A)(zF) ? oF.createElement("rect", {
            x: WF < tF ? WF : WF - KF,
            y: 0,
            width: KF,
            height: Math.floor(zF + (vF ? parseInt("".concat(vF), 10) : 1))
          }) : null
        }
      }, {
        key: "renderVerticalRect",
        value: function(FF) {
          var jF = this.props,
            pF = jF.baseLine,
            HF = jF.points,
            vF = jF.strokeWidth,
            WF = HF[0].y,
            tF = HF[HF.length - 1].y,
            KF = FF * Math.abs(WF - tF),
            zF = CF()(HF.map((function(FF) {
              return FF.x || 0
            })));
          return (0, bF.A)(pF) && "number" === typeof pF ? zF = Math.max(pF, zF) : pF && Array.isArray(pF) && pF.length && (zF = Math.max(CF()(pF.map((function(FF) {
            return FF.x || 0
          }))), zF)), (0, bF.A)(zF) ? oF.createElement("rect", {
            x: 0,
            y: WF < tF ? WF : WF - KF,
            width: zF + (vF ? parseInt("".concat(vF), 10) : 1),
            height: Math.floor(KF)
          }) : null
        }
      }, {
        key: "renderClipRect",
        value: function(FF) {
          return "vertical" === this.props.layout ? this.renderVerticalRect(FF) : this.renderHorizontalRect(FF)
        }
      }, {
        key: "renderAreaStatically",
        value: function(FF, jF, pF, HF) {
          var vF = this.props,
            WF = vF.layout,
            tF = vF.type,
            KF = vF.stroke,
            zF = vF.connectNulls,
            CF = vF.isRange,
            qF = (vF.ref, IF(vF, XF));
          return oF.createElement(RF.b, {
            clipPath: pF ? "url(#clipPath-".concat(HF, ")") : null
          }, oF.createElement(yF.c, MF({}, (0, YF.b)(qF, !0), {
            points: FF,
            connectNulls: zF,
            type: tF,
            baseLine: jF,
            layout: WF,
            stroke: "none",
            className: "recharts-area-area"
          })), "none" !== KF && oF.createElement(yF.c, MF({}, (0, YF.b)(this.props, !1), {
            className: "recharts-area-curve",
            layout: WF,
            type: tF,
            connectNulls: zF,
            fill: "none",
            points: FF
          })), "none" !== KF && CF && oF.createElement(yF.c, MF({}, (0, YF.b)(this.props, !1), {
            className: "recharts-area-curve",
            layout: WF,
            type: tF,
            connectNulls: zF,
            fill: "none",
            points: jF
          })))
        }
      }, {
        key: "renderAreaWithAnimation",
        value: function(FF, jF) {
          var pF = this,
            HF = this.props,
            vF = HF.points,
            tF = HF.baseLine,
            KF = HF.isAnimationActive,
            zF = HF.animationBegin,
            CF = HF.animationDuration,
            qF = HF.animationEasing,
            iF = HF.animationId,
            sF = this.state,
            ZF = sF.prevPoints,
            yF = sF.prevBaseLine;
          return oF.createElement(WF.e, {
            Dq: zF,
            duration: CF,
            isActive: KF,
            easing: qF,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "area-".concat(iF),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(HF) {
            var WF = HF.t;
            if (ZF) {
              var KF, zF = ZF.length / vF.length,
                CF = vF.map((function(FF, jF) {
                  var pF = Math.floor(jF * zF);
                  if (ZF[pF]) {
                    var HF = ZF[pF],
                      oF = (0, bF.u)(HF.x, FF.x),
                      vF = (0, bF.u)(HF.y, FF.y);
                    return LF(LF({}, FF), {}, {
                      x: oF(WF),
                      y: vF(WF)
                    })
                  }
                  return FF
                }));
              return KF = (0, bF.A)(tF) && "number" === typeof tF ? (0, bF.u)(yF, tF)(WF) : gF()(tF) || lF()(tF) ? (0, bF.u)(yF, 0)(WF) : tF.map((function(FF, jF) {
                var pF = Math.floor(jF * zF);
                if (yF[pF]) {
                  var HF = yF[pF],
                    oF = (0, bF.u)(HF.x, FF.x),
                    vF = (0, bF.u)(HF.y, FF.y);
                  return LF(LF({}, FF), {}, {
                    x: oF(WF),
                    y: vF(WF)
                  })
                }
                return FF
              })), pF.renderAreaStatically(CF, KF, FF, jF)
            }
            return oF.createElement(RF.b, null, oF.createElement("defs", null, oF.createElement("clipPath", {
              id: "animationClipPath-".concat(jF)
            }, pF.renderClipRect(WF))), oF.createElement(RF.b, {
              clipPath: "url(#animationClipPath-".concat(jF, ")")
            }, pF.renderAreaStatically(vF, tF, FF, jF)))
          }))
        }
      }, {
        key: "renderArea",
        value: function(FF, jF) {
          var pF = this.props,
            HF = pF.points,
            oF = pF.baseLine,
            vF = pF.isAnimationActive,
            WF = this.state,
            tF = WF.prevPoints,
            KF = WF.prevBaseLine,
            zF = WF.totalLength;
          return vF && HF && HF.length && (!tF && zF > 0 || !ZF()(tF, HF) || !ZF()(KF, oF)) ? this.renderAreaWithAnimation(FF, jF) : this.renderAreaStatically(HF, oF, FF, jF)
        }
      }, {
        key: "render",
        value: function() {
          var FF, jF = this.props,
            pF = jF.hide,
            HF = jF.dot,
            WF = jF.points,
            tF = jF.className,
            KF = jF.top,
            zF = jF.left,
            CF = jF.xAxis,
            qF = jF.yAxis,
            iF = jF.width,
            lF = jF.height,
            sF = jF.isAnimationActive,
            ZF = jF.id;
          if (pF || !WF || !WF.length) return null;
          var yF = this.state.isAnimationFinished,
            JF = 1 === WF.length,
            hF = (0, vF.e)("recharts-area", tF),
            bF = CF && CF.allowDataOverflow,
            OF = qF && qF.allowDataOverflow,
            XF = bF || OF,
            QF = gF()(ZF) ? this.id : ZF,
            mF = null !== (FF = (0, YF.b)(HF, !1)) && void 0 !== FF ? FF : {
              r: 3,
              strokeWidth: 2
            },
            IF = mF.r,
            MF = void 0 === IF ? 3 : IF,
            TF = mF.strokeWidth,
            LF = void 0 === TF ? 2 : TF,
            xF = ((0, YF.o)(HF) ? HF : {}).clipDot,
            fF = void 0 === xF || xF,
            aF = 2 * MF + LF;
          return oF.createElement(RF.b, {
            className: hF
          }, bF || OF ? oF.createElement("defs", null, oF.createElement("clipPath", {
            id: "clipPath-".concat(QF)
          }, oF.createElement("rect", {
            x: bF ? zF : zF - iF / 2,
            y: OF ? KF : KF - lF / 2,
            width: bF ? iF : 2 * iF,
            height: OF ? lF : 2 * lF
          })), !fF && oF.createElement("clipPath", {
            id: "clipPath-dots-".concat(QF)
          }, oF.createElement("rect", {
            x: zF - aF / 2,
            y: KF - aF / 2,
            width: iF + aF,
            height: lF + aF
          }))) : null, JF ? null : this.renderArea(XF, QF), (HF || JF) && this.renderDots(XF, fF, QF), (!sF || yF) && DF.b.renderCallByParent(this.props, WF))
        }
      }], tF = [{
        key: "getDerivedStateFromProps",
        value: function(FF, jF) {
          return FF.animationId !== jF.prevAnimationId ? {
            prevAnimationId: FF.animationId,
            curPoints: FF.points,
            curBaseLine: FF.baseLine,
            prevPoints: jF.curPoints,
            prevBaseLine: jF.curBaseLine
          } : FF.points !== jF.curPoints || FF.baseLine !== jF.curBaseLine ? {
            curPoints: FF.points,
            curBaseLine: FF.baseLine
          } : null
        }
      }], HF && xF(pF.prototype, HF), tF && xF(pF, tF), Object.defineProperty(pF, "prototype", {
        writable: !1
      }), pF;
      var pF, HF, tF
    }(oF.PureComponent);
    HF = BF, dF(BF, "displayName", "Area"), dF(BF, "defaultProps", {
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
      isAnimationActive: !hF.e.isSsr,
      animationBegin: 0,
      animationDuration: 1500,
      animationEasing: "ease"
    }), dF(BF, "getBaseValue", (function(FF, jF, pF, HF) {
      var oF = FF.layout,
        vF = FF.baseValue,
        WF = jF.props.baseValue,
        tF = null !== WF && void 0 !== WF ? WF : vF;
      if ((0, bF.A)(tF) && "number" === typeof tF) return tF;
      var KF = "horizontal" === oF ? HF : pF,
        zF = KF.scale.domain();
      if ("number" === KF.type) {
        var CF = Math.max(zF[0], zF[1]),
          qF = Math.min(zF[0], zF[1]);
        return "dataMin" === tF ? qF : "dataMax" === tF || CF < 0 ? CF : Math.max(Math.min(zF[0], zF[1]), 0)
      }
      return "dataMin" === tF ? zF[0] : "dataMax" === tF ? zF[1] : zF[0]
    })), dF(BF, "getComposedData", (function(FF) {
      var jF, pF = FF.props,
        oF = FF.item,
        vF = FF.xAxis,
        WF = FF.yAxis,
        tF = FF.xAxisTicks,
        KF = FF.yAxisTicks,
        zF = FF.bandSize,
        CF = FF.dataKey,
        qF = FF.stackedData,
        gF = FF.dataStartIndex,
        iF = FF.displayedData,
        lF = FF.offset,
        sF = pF.layout,
        ZF = qF && qF.length,
        yF = HF.getBaseValue(pF, oF, vF, WF),
        JF = "horizontal" === sF,
        RF = !1,
        DF = iF.map((function(FF, jF) {
          var pF;
          ZF ? pF = qF[gF + jF] : (pF = (0, OF.Z)(FF, CF), Array.isArray(pF) ? RF = !0 : pF = [yF, pF]);
          var HF = null == pF[1] || ZF && null == (0, OF.Z)(FF, CF);
          return JF ? {
            x: (0, OF.z)({
              axis: vF,
              ticks: tF,
              bandSize: zF,
              entry: FF,
              index: jF
            }),
            y: HF ? null : WF.scale(pF[1]),
            value: pF,
            payload: FF
          } : {
            x: HF ? null : vF.scale(pF[1]),
            y: (0, OF.z)({
              axis: WF,
              ticks: KF,
              bandSize: zF,
              entry: FF,
              index: jF
            }),
            value: pF,
            payload: FF
          }
        }));
      return jF = ZF || RF ? DF.map((function(FF) {
        var jF = Array.isArray(FF.value) ? FF.value[0] : null;
        return JF ? {
          x: FF.x,
          y: null != jF && null != FF.y ? WF.scale(jF) : null
        } : {
          x: null != jF ? vF.scale(jF) : null,
          y: FF.y
        }
      })) : JF ? WF.scale(yF) : vF.scale(yF), LF({
        points: DF,
        baseLine: jF,
        layout: sF,
        isRange: RF
      }, lF)
    })), dF(BF, "renderDotItem", (function(FF, jF) {
      var pF;
      if (oF.isValidElement(FF)) pF = oF.cloneElement(FF, jF);
      else if (KF()(FF)) pF = FF(jF);
      else {
        var HF = (0, vF.e)("recharts-area-dot", "boolean" !== typeof FF ? FF.className : ""),
          WF = jF.key,
          tF = IF(jF, QF);
        pF = oF.createElement(JF.e, MF({}, tF, {
          key: WF,
          className: HF
        }))
      }
      return pF
    }))
  },
  7548: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => SF
    });
    var HF = pF(51),
      oF = pF(6358),
      vF = pF(7400),
      WF = pF(7468),
      tF = pF.n(WF),
      KF = pF(6710),
      zF = pF.n(KF),
      CF = pF(7253),
      qF = pF(7476),
      gF = pF(7555),
      iF = pF(7560),
      lF = pF(6436),
      sF = pF(6723),
      ZF = pF(7269),
      yF = pF(7416),
      JF = pF(6752),
      RF = pF(7241),
      DF = pF(7568),
      hF = ["x", "y"];

    function bF(FF) {
      return bF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, bF(FF)
    }

    function OF() {
      return OF = Object.assign ? Object.assign.bind() : function(FF) {
        for (var jF = 1; jF < arguments.length; jF++) {
          var pF = arguments[jF];
          for (var HF in pF) Object.prototype.hasOwnProperty.call(pF, HF) && (FF[HF] = pF[HF])
        }
        return FF
      }, OF.apply(this, arguments)
    }

    function YF(FF, jF) {
      var pF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var HF = Object.getOwnPropertySymbols(FF);
        jF && (HF = HF.filter((function(jF) {
          return Object.getOwnPropertyDescriptor(FF, jF).enumerable
        }))), pF.push.apply(pF, HF)
      }
      return pF
    }

    function XF(FF) {
      for (var jF = 1; jF < arguments.length; jF++) {
        var pF = null != arguments[jF] ? arguments[jF] : {};
        jF % 2 ? YF(Object(pF), !0).forEach((function(jF) {
          QF(FF, jF, pF[jF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(pF)) : YF(Object(pF)).forEach((function(jF) {
          Object.defineProperty(FF, jF, Object.getOwnPropertyDescriptor(pF, jF))
        }))
      }
      return FF
    }

    function QF(FF, jF, pF) {
      return (jF = function(FF) {
        var jF = function(FF, jF) {
          if ("object" != bF(FF) || !FF) return FF;
          var pF = FF[Symbol.toPrimitive];
          if (void 0 !== pF) {
            var HF = pF.call(FF, jF || "default");
            if ("object" != bF(HF)) return HF;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === jF ? String : Number)(FF)
        }(FF, "string");
        return "symbol" == bF(jF) ? jF : jF + ""
      }(jF)) in FF ? Object.defineProperty(FF, jF, {
        value: pF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[jF] = pF, FF
    }

    function mF(FF, jF) {
      if (null == FF) return {};
      var pF, HF, oF = function(FF, jF) {
        if (null == FF) return {};
        var pF = {};
        for (var HF in FF)
          if (Object.prototype.hasOwnProperty.call(FF, HF)) {
            if (jF.indexOf(HF) >= 0) continue;
            pF[HF] = FF[HF]
          } return pF
      }(FF, jF);
      if (Object.getOwnPropertySymbols) {
        var vF = Object.getOwnPropertySymbols(FF);
        for (HF = 0; HF < vF.length; HF++) pF = vF[HF], jF.indexOf(pF) >= 0 || Object.prototype.propertyIsEnumerable.call(FF, pF) && (oF[pF] = FF[pF])
      }
      return oF
    }

    function IF(FF, jF) {
      var pF = FF.x,
        HF = FF.y,
        oF = mF(FF, hF),
        vF = "".concat(pF),
        WF = parseInt(vF, 10),
        tF = "".concat(HF),
        KF = parseInt(tF, 10),
        zF = "".concat(jF.height || oF.height),
        CF = parseInt(zF, 10),
        qF = "".concat(jF.width || oF.width),
        gF = parseInt(qF, 10);
      return XF(XF(XF(XF(XF({}, jF), oF), WF ? {
        x: WF
      } : {}), KF ? {
        y: KF
      } : {}), {}, {
        height: CF,
        width: gF,
        name: jF.name,
        radius: jF.radius
      })
    }

    function MF(FF) {
      return HF.createElement(DF.e, OF({
        shapeType: "rectangle",
        propTransformer: IF,
        activeClassName: "recharts-active-bar"
      }, FF))
    }
    var TF, LF = ["value", "background"];

    function xF(FF) {
      return xF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, xF(FF)
    }

    function fF(FF, jF) {
      if (null == FF) return {};
      var pF, HF, oF = function(FF, jF) {
        if (null == FF) return {};
        var pF = {};
        for (var HF in FF)
          if (Object.prototype.hasOwnProperty.call(FF, HF)) {
            if (jF.indexOf(HF) >= 0) continue;
            pF[HF] = FF[HF]
          } return pF
      }(FF, jF);
      if (Object.getOwnPropertySymbols) {
        var vF = Object.getOwnPropertySymbols(FF);
        for (HF = 0; HF < vF.length; HF++) pF = vF[HF], jF.indexOf(pF) >= 0 || Object.prototype.propertyIsEnumerable.call(FF, pF) && (oF[pF] = FF[pF])
      }
      return oF
    }

    function aF() {
      return aF = Object.assign ? Object.assign.bind() : function(FF) {
        for (var jF = 1; jF < arguments.length; jF++) {
          var pF = arguments[jF];
          for (var HF in pF) Object.prototype.hasOwnProperty.call(pF, HF) && (FF[HF] = pF[HF])
        }
        return FF
      }, aF.apply(this, arguments)
    }

    function VF(FF, jF) {
      var pF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var HF = Object.getOwnPropertySymbols(FF);
        jF && (HF = HF.filter((function(jF) {
          return Object.getOwnPropertyDescriptor(FF, jF).enumerable
        }))), pF.push.apply(pF, HF)
      }
      return pF
    }

    function EF(FF) {
      for (var jF = 1; jF < arguments.length; jF++) {
        var pF = null != arguments[jF] ? arguments[jF] : {};
        jF % 2 ? VF(Object(pF), !0).forEach((function(jF) {
          eF(FF, jF, pF[jF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(pF)) : VF(Object(pF)).forEach((function(jF) {
          Object.defineProperty(FF, jF, Object.getOwnPropertyDescriptor(pF, jF))
        }))
      }
      return FF
    }

    function dF(FF, jF) {
      for (var pF = 0; pF < jF.length; pF++) {
        var HF = jF[pF];
        HF.enumerable = HF.enumerable || !1, HF.configurable = !0, "value" in HF && (HF.writable = !0), Object.defineProperty(FF, GF(HF.key), HF)
      }
    }

    function nF(FF, jF, pF) {
      return jF = AF(jF),
        function(FF, jF) {
          if (jF && ("object" === xF(jF) || "function" === typeof jF)) return jF;
          if (void 0 !== jF) throw new TypeError("Derived constructors may only return object or undefined");
          return function(FF) {
            if (void 0 === FF) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return FF
          }(FF)
        }(FF, BF() ? Reflect.construct(jF, pF || [], AF(FF).constructor) : jF.apply(FF, pF))
    }

    function BF() {
      try {
        var FF = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (FF) {}
      return (BF = function() {
        return !!FF
      })()
    }

    function AF(FF) {
      return AF = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(FF) {
        return FF.__proto__ || Object.getPrototypeOf(FF)
      }, AF(FF)
    }

    function UF(FF, jF) {
      return UF = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(FF, jF) {
        return FF.__proto__ = jF, FF
      }, UF(FF, jF)
    }

    function eF(FF, jF, pF) {
      return (jF = GF(jF)) in FF ? Object.defineProperty(FF, jF, {
        value: pF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[jF] = pF, FF
    }

    function GF(FF) {
      var jF = function(FF, jF) {
        if ("object" != xF(FF) || !FF) return FF;
        var pF = FF[Symbol.toPrimitive];
        if (void 0 !== pF) {
          var HF = pF.call(FF, jF || "default");
          if ("object" != xF(HF)) return HF;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === jF ? String : Number)(FF)
      }(FF, "string");
      return "symbol" == xF(jF) ? jF : jF + ""
    }
    var SF = function(FF) {
      function jF() {
        var FF;
        ! function(FF, jF) {
          if (!(FF instanceof jF)) throw new TypeError("Cannot call a class as a function")
        }(this, jF);
        for (var pF = arguments.length, HF = new Array(pF), oF = 0; oF < pF; oF++) HF[oF] = arguments[oF];
        return eF(FF = nF(this, jF, [].concat(HF)), "state", {
          isAnimationFinished: !1
        }), eF(FF, "id", (0, lF.J)("recharts-bar-")), eF(FF, "handleAnimationEnd", (function() {
          var jF = FF.props.onAnimationEnd;
          FF.setState({
            isAnimationFinished: !0
          }), jF && jF()
        })), eF(FF, "handleAnimationStart", (function() {
          var jF = FF.props.onAnimationStart;
          FF.setState({
            isAnimationFinished: !1
          }), jF && jF()
        })), FF
      }
      return function(FF, jF) {
        if ("function" !== typeof jF && null !== jF) throw new TypeError("Super expression must either be null or a function");
        FF.prototype = Object.create(jF && jF.prototype, {
          constructor: {
            value: FF,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(FF, "prototype", {
          writable: !1
        }), jF && UF(FF, jF)
      }(jF, FF), pF = jF, WF = [{
        key: "renderRectanglesStatically",
        value: function(FF) {
          var jF = this,
            pF = this.props,
            oF = pF.shape,
            vF = pF.dataKey,
            WF = pF.activeIndex,
            tF = pF.activeBar,
            KF = (0, sF.b)(this.props, !1);
          return FF && FF.map((function(FF, pF) {
            var zF = pF === WF,
              qF = zF ? tF : oF,
              gF = EF(EF(EF({}, KF), FF), {}, {
                isActive: zF,
                option: qF,
                index: pF,
                dataKey: vF,
                onAnimationStart: jF.handleAnimationStart,
                onAnimationEnd: jF.handleAnimationEnd
              });
            return HF.createElement(CF.b, aF({
              className: "recharts-bar-rectangle"
            }, (0, JF.n)(jF.props, FF, pF), {
              key: "rectangle-".concat(null === FF || void 0 === FF ? void 0 : FF.x, "-").concat(null === FF || void 0 === FF ? void 0 : FF.y, "-").concat(null === FF || void 0 === FF ? void 0 : FF.value, "-").concat(pF)
            }), HF.createElement(MF, gF))
          }))
        }
      }, {
        key: "renderRectanglesWithAnimation",
        value: function() {
          var FF = this,
            jF = this.props,
            pF = jF.data,
            oF = jF.layout,
            WF = jF.isAnimationActive,
            tF = jF.animationBegin,
            KF = jF.animationDuration,
            zF = jF.animationEasing,
            qF = jF.animationId,
            gF = this.state.prevData;
          return HF.createElement(vF.e, {
            Dq: tF,
            duration: KF,
            isActive: WF,
            easing: zF,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "bar-".concat(qF),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(jF) {
            var vF = jF.t,
              WF = pF.map((function(FF, jF) {
                var pF = gF && gF[jF];
                if (pF) {
                  var HF = (0, lF.u)(pF.x, FF.x),
                    WF = (0, lF.u)(pF.y, FF.y),
                    tF = (0, lF.u)(pF.width, FF.width),
                    KF = (0, lF.u)(pF.height, FF.height);
                  return EF(EF({}, FF), {}, {
                    x: HF(vF),
                    y: WF(vF),
                    width: tF(vF),
                    height: KF(vF)
                  })
                }
                if ("horizontal" === oF) {
                  var zF = (0, lF.u)(0, FF.height)(vF);
                  return EF(EF({}, FF), {}, {
                    y: FF.y + FF.height - zF,
                    height: zF
                  })
                }
                var CF = (0, lF.u)(0, FF.width)(vF);
                return EF(EF({}, FF), {}, {
                  width: CF
                })
              }));
            return HF.createElement(CF.b, null, FF.renderRectanglesStatically(WF))
          }))
        }
      }, {
        key: "renderRectangles",
        value: function() {
          var FF = this.props,
            jF = FF.data,
            pF = FF.isAnimationActive,
            HF = this.state.prevData;
          return !(pF && jF && jF.length) || HF && tF()(HF, jF) ? this.renderRectanglesStatically(jF) : this.renderRectanglesWithAnimation()
        }
      }, {
        key: "renderBackground",
        value: function() {
          var FF = this,
            jF = this.props,
            pF = jF.data,
            oF = jF.dataKey,
            vF = jF.activeIndex,
            WF = (0, sF.b)(this.props.background, !1);
          return pF.map((function(jF, pF) {
            jF.value;
            var tF = jF.background,
              KF = fF(jF, LF);
            if (!tF) return null;
            var zF = EF(EF(EF(EF(EF({}, KF), {}, {
              fill: "#eee"
            }, tF), WF), (0, JF.n)(FF.props, jF, pF)), {}, {
              onAnimationStart: FF.handleAnimationStart,
              onAnimationEnd: FF.handleAnimationEnd,
              dataKey: oF,
              index: pF,
              className: "recharts-bar-background-rectangle"
            });
            return HF.createElement(MF, aF({
              key: "background-bar-".concat(pF),
              option: FF.props.background,
              isActive: pF === vF
            }, zF))
          }))
        }
      }, {
        key: "renderErrorBar",
        value: function(FF, jF) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var pF = this.props,
            oF = pF.data,
            vF = pF.xAxis,
            WF = pF.yAxis,
            tF = pF.layout,
            KF = pF.children,
            zF = (0, sF.f)(KF, qF.e);
          if (!zF) return null;
          var gF = "vertical" === tF ? oF[0].height / 2 : oF[0].width / 2,
            iF = function(FF, jF) {
              var pF = Array.isArray(FF.value) ? FF.value[1] : FF.value;
              return {
                x: FF.x,
                y: FF.y,
                value: pF,
                errorVal: (0, yF.Z)(FF, jF)
              }
            },
            lF = {
              clipPath: FF ? "url(#clipPath-".concat(jF, ")") : null
            };
          return HF.createElement(CF.b, lF, zF.map((function(FF) {
            return HF.cloneElement(FF, {
              key: "error-bar-".concat(jF, "-").concat(FF.props.dataKey),
              data: oF,
              xAxis: vF,
              yAxis: WF,
              layout: tF,
              offset: gF,
              dataPointFormatter: iF
            })
          })))
        }
      }, {
        key: "render",
        value: function() {
          var FF = this.props,
            jF = FF.hide,
            pF = FF.data,
            vF = FF.className,
            WF = FF.xAxis,
            tF = FF.yAxis,
            KF = FF.left,
            qF = FF.top,
            gF = FF.width,
            lF = FF.height,
            sF = FF.isAnimationActive,
            ZF = FF.background,
            yF = FF.id;
          if (jF || !pF || !pF.length) return null;
          var JF = this.state.isAnimationFinished,
            RF = (0, oF.e)("recharts-bar", vF),
            DF = WF && WF.allowDataOverflow,
            hF = tF && tF.allowDataOverflow,
            bF = DF || hF,
            OF = zF()(yF) ? this.id : yF;
          return HF.createElement(CF.b, {
            className: RF
          }, DF || hF ? HF.createElement("defs", null, HF.createElement("clipPath", {
            id: "clipPath-".concat(OF)
          }, HF.createElement("rect", {
            x: DF ? KF : KF - gF / 2,
            y: hF ? qF : qF - lF / 2,
            width: DF ? gF : 2 * gF,
            height: hF ? lF : 2 * lF
          }))) : null, HF.createElement(CF.b, {
            className: "recharts-bar-rectangles",
            clipPath: bF ? "url(#clipPath-".concat(OF, ")") : null
          }, ZF ? this.renderBackground() : null, this.renderRectangles()), this.renderErrorBar(bF, OF), (!sF || JF) && iF.b.renderCallByParent(this.props, pF))
        }
      }], KF = [{
        key: "getDerivedStateFromProps",
        value: function(FF, jF) {
          return FF.animationId !== jF.prevAnimationId ? {
            prevAnimationId: FF.animationId,
            curData: FF.data,
            prevData: jF.curData
          } : FF.data !== jF.curData ? {
            curData: FF.data
          } : null
        }
      }], WF && dF(pF.prototype, WF), KF && dF(pF, KF), Object.defineProperty(pF, "prototype", {
        writable: !1
      }), pF;
      var pF, WF, KF
    }(HF.PureComponent);
    TF = SF, eF(SF, "displayName", "Bar"), eF(SF, "defaultProps", {
      xAxisId: 0,
      yAxisId: 0,
      legendType: "rect",
      minPointSize: 0,
      hide: !1,
      data: [],
      layout: "vertical",
      activeBar: !1,
      isAnimationActive: !ZF.e.isSsr,
      animationBegin: 0,
      animationDuration: 400,
      animationEasing: "ease"
    }), eF(SF, "getComposedData", (function(FF) {
      var jF = FF.props,
        pF = FF.item,
        HF = FF.barPosition,
        oF = FF.bandSize,
        vF = FF.xAxis,
        WF = FF.yAxis,
        tF = FF.xAxisTicks,
        KF = FF.yAxisTicks,
        zF = FF.stackedData,
        CF = FF.dataStartIndex,
        qF = FF.displayedData,
        iF = FF.offset,
        ZF = (0, yF.h)(HF, pF);
      if (!ZF) return null;
      var JF = jF.layout,
        DF = pF.type.defaultProps,
        hF = void 0 !== DF ? EF(EF({}, DF), pF.props) : pF.props,
        bF = hF.dataKey,
        OF = hF.children,
        YF = hF.minPointSize,
        XF = "horizontal" === JF ? WF : vF,
        QF = zF ? XF.scale.domain() : null,
        mF = (0, yF.t)({
          numericAxis: XF
        }),
        IF = (0, sF.f)(OF, gF.b),
        MF = qF.map((function(FF, jF) {
          var HF, qF, gF, iF, sF, DF;
          zF ? HF = (0, yF.rb)(zF[CF + jF], QF) : (HF = (0, yF.Z)(FF, bF), Array.isArray(HF) || (HF = [mF, HF]));
          var hF = function(FF) {
            var jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return function(pF, HF) {
              if ("number" === typeof FF) return FF;
              var oF = (0, lF.A)(pF) || (0, lF.w)(pF);
              return oF ? FF(pF, HF) : (oF || (0, RF.e)(!1), jF)
            }
          }(YF, TF.defaultProps.minPointSize)(HF[1], jF);
          if ("horizontal" === JF) {
            var OF, XF = [WF.scale(HF[0]), WF.scale(HF[1])],
              MF = XF[0],
              LF = XF[1];
            qF = (0, yF.x)({
              axis: vF,
              ticks: tF,
              bandSize: oF,
              offset: ZF.offset,
              entry: FF,
              index: jF
            }), gF = null !== (OF = null !== LF && void 0 !== LF ? LF : MF) && void 0 !== OF ? OF : void 0, iF = ZF.size;
            var xF = MF - LF;
            if (sF = Number.isNaN(xF) ? 0 : xF, DF = {
                x: qF,
                y: WF.y,
                width: iF,
                height: WF.height
              }, Math.abs(hF) > 0 && Math.abs(sF) < Math.abs(hF)) {
              var fF = (0, lF.G)(sF || hF) * (Math.abs(hF) - Math.abs(sF));
              gF -= fF, sF += fF
            }
          } else {
            var aF = [vF.scale(HF[0]), vF.scale(HF[1])],
              VF = aF[0],
              dF = aF[1];
            if (qF = VF, gF = (0, yF.x)({
                axis: WF,
                ticks: KF,
                bandSize: oF,
                offset: ZF.offset,
                entry: FF,
                index: jF
              }), iF = dF - VF, sF = ZF.size, DF = {
                x: vF.x,
                y: gF,
                width: vF.width,
                height: sF
              }, Math.abs(hF) > 0 && Math.abs(iF) < Math.abs(hF)) iF += (0, lF.G)(iF || hF) * (Math.abs(hF) - Math.abs(iF))
          }
          return EF(EF(EF({}, FF), {}, {
            x: qF,
            y: gF,
            width: iF,
            height: sF,
            value: zF ? HF : HF[1],
            payload: FF,
            background: DF
          }, IF && IF[jF] && IF[jF].props), {}, {
            tooltipPayload: [(0, yF.X)(pF, FF)],
            tooltipPosition: {
              x: qF + iF / 2,
              y: gF + sF / 2
            }
          })
        }));
      return EF({
        data: MF,
        layout: JF
      }, iF)
    }))
  },
  7664: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => xF
    });
    var HF = pF(51),
      oF = pF(6535),
      vF = pF.n(oF),
      WF = pF(6456),
      tF = pF.n(WF),
      KF = pF(6358),
      zF = pF(6748),
      CF = pF(7253),
      qF = pF(7405),
      gF = pF(7496),
      iF = pF(6436),
      lF = pF(6752),
      sF = pF(6723),
      ZF = pF(7671),
      yF = ["viewBox"],
      JF = ["viewBox"],
      RF = ["ticks"];

    function DF(FF) {
      return DF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, DF(FF)
    }

    function hF() {
      return hF = Object.assign ? Object.assign.bind() : function(FF) {
        for (var jF = 1; jF < arguments.length; jF++) {
          var pF = arguments[jF];
          for (var HF in pF) Object.prototype.hasOwnProperty.call(pF, HF) && (FF[HF] = pF[HF])
        }
        return FF
      }, hF.apply(this, arguments)
    }

    function bF(FF, jF) {
      var pF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var HF = Object.getOwnPropertySymbols(FF);
        jF && (HF = HF.filter((function(jF) {
          return Object.getOwnPropertyDescriptor(FF, jF).enumerable
        }))), pF.push.apply(pF, HF)
      }
      return pF
    }

    function OF(FF) {
      for (var jF = 1; jF < arguments.length; jF++) {
        var pF = null != arguments[jF] ? arguments[jF] : {};
        jF % 2 ? bF(Object(pF), !0).forEach((function(jF) {
          TF(FF, jF, pF[jF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(pF)) : bF(Object(pF)).forEach((function(jF) {
          Object.defineProperty(FF, jF, Object.getOwnPropertyDescriptor(pF, jF))
        }))
      }
      return FF
    }

    function YF(FF, jF) {
      if (null == FF) return {};
      var pF, HF, oF = function(FF, jF) {
        if (null == FF) return {};
        var pF = {};
        for (var HF in FF)
          if (Object.prototype.hasOwnProperty.call(FF, HF)) {
            if (jF.indexOf(HF) >= 0) continue;
            pF[HF] = FF[HF]
          } return pF
      }(FF, jF);
      if (Object.getOwnPropertySymbols) {
        var vF = Object.getOwnPropertySymbols(FF);
        for (HF = 0; HF < vF.length; HF++) pF = vF[HF], jF.indexOf(pF) >= 0 || Object.prototype.propertyIsEnumerable.call(FF, pF) && (oF[pF] = FF[pF])
      }
      return oF
    }

    function XF(FF, jF) {
      for (var pF = 0; pF < jF.length; pF++) {
        var HF = jF[pF];
        HF.enumerable = HF.enumerable || !1, HF.configurable = !0, "value" in HF && (HF.writable = !0), Object.defineProperty(FF, LF(HF.key), HF)
      }
    }

    function QF(FF, jF, pF) {
      return jF = IF(jF),
        function(FF, jF) {
          if (jF && ("object" === DF(jF) || "function" === typeof jF)) return jF;
          if (void 0 !== jF) throw new TypeError("Derived constructors may only return object or undefined");
          return function(FF) {
            if (void 0 === FF) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return FF
          }(FF)
        }(FF, mF() ? Reflect.construct(jF, pF || [], IF(FF).constructor) : jF.apply(FF, pF))
    }

    function mF() {
      try {
        var FF = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (FF) {}
      return (mF = function() {
        return !!FF
      })()
    }

    function IF(FF) {
      return IF = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(FF) {
        return FF.__proto__ || Object.getPrototypeOf(FF)
      }, IF(FF)
    }

    function MF(FF, jF) {
      return MF = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(FF, jF) {
        return FF.__proto__ = jF, FF
      }, MF(FF, jF)
    }

    function TF(FF, jF, pF) {
      return (jF = LF(jF)) in FF ? Object.defineProperty(FF, jF, {
        value: pF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[jF] = pF, FF
    }

    function LF(FF) {
      var jF = function(FF, jF) {
        if ("object" != DF(FF) || !FF) return FF;
        var pF = FF[Symbol.toPrimitive];
        if (void 0 !== pF) {
          var HF = pF.call(FF, jF || "default");
          if ("object" != DF(HF)) return HF;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === jF ? String : Number)(FF)
      }(FF, "string");
      return "symbol" == DF(jF) ? jF : jF + ""
    }
    var xF = function(FF) {
      function jF(FF) {
        var pF;
        return function(FF, jF) {
          if (!(FF instanceof jF)) throw new TypeError("Cannot call a class as a function")
        }(this, jF), (pF = QF(this, jF, [FF])).state = {
          fontSize: "",
          letterSpacing: ""
        }, pF
      }
      return function(FF, jF) {
        if ("function" !== typeof jF && null !== jF) throw new TypeError("Super expression must either be null or a function");
        FF.prototype = Object.create(jF && jF.prototype, {
          constructor: {
            value: FF,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(FF, "prototype", {
          writable: !1
        }), jF && MF(FF, jF)
      }(jF, FF), pF = jF, WF = [{
        key: "renderTickItem",
        value: function(FF, jF, pF) {
          var oF = (0, KF.e)(jF.className, "recharts-cartesian-axis-tick-value");
          return HF.isValidElement(FF) ? HF.cloneElement(FF, OF(OF({}, jF), {}, {
            className: oF
          })) : vF()(FF) ? FF(OF(OF({}, jF), {}, {
            className: oF
          })) : HF.createElement(qF.b, hF({}, jF, {
            className: "recharts-cartesian-axis-tick-value"
          }), pF)
        }
      }], (oF = [{
        key: "shouldComponentUpdate",
        value: function(FF, jF) {
          var pF = FF.viewBox,
            HF = YF(FF, yF),
            oF = this.props,
            vF = oF.viewBox,
            WF = YF(oF, JF);
          return !(0, zF.d)(pF, vF) || !(0, zF.d)(HF, WF) || !(0, zF.d)(jF, this.state)
        }
      }, {
        key: "componentDidMount",
        value: function() {
          var FF = this.layerReference;
          if (FF) {
            var jF = FF.getElementsByClassName("recharts-cartesian-axis-tick-value")[0];
            jF && this.setState({
              fontSize: window.getComputedStyle(jF).fontSize,
              letterSpacing: window.getComputedStyle(jF).letterSpacing
            })
          }
        }
      }, {
        key: "getTickLineCoord",
        value: function(FF) {
          var jF, pF, HF, oF, vF, WF, tF = this.props,
            KF = tF.x,
            zF = tF.y,
            CF = tF.width,
            qF = tF.height,
            gF = tF.orientation,
            lF = tF.tickSize,
            sF = tF.mirror,
            ZF = tF.tickMargin,
            yF = sF ? -1 : 1,
            JF = FF.tickSize || lF,
            RF = (0, iF.A)(FF.tickCoord) ? FF.tickCoord : FF.coordinate;
          switch (gF) {
            case "top":
              jF = pF = FF.coordinate, WF = (HF = (oF = zF + +!sF * qF) - yF * JF) - yF * ZF, vF = RF;
              break;
            case "left":
              HF = oF = FF.coordinate, vF = (jF = (pF = KF + +!sF * CF) - yF * JF) - yF * ZF, WF = RF;
              break;
            case "right":
              HF = oF = FF.coordinate, vF = (jF = (pF = KF + +sF * CF) + yF * JF) + yF * ZF, WF = RF;
              break;
            default:
              jF = pF = FF.coordinate, WF = (HF = (oF = zF + +sF * qF) + yF * JF) + yF * ZF, vF = RF
          }
          return {
            line: {
              x1: jF,
              y1: HF,
              x2: pF,
              y2: oF
            },
            Mq: {
              x: vF,
              y: WF
            }
          }
        }
      }, {
        key: "getTickTextAnchor",
        value: function() {
          var FF, jF = this.props,
            pF = jF.orientation,
            HF = jF.mirror;
          switch (pF) {
            case "left":
              FF = HF ? "start" : "end";
              break;
            case "right":
              FF = HF ? "end" : "start";
              break;
            default:
              FF = "middle"
          }
          return FF
        }
      }, {
        key: "getTickVerticalAnchor",
        value: function() {
          var FF = this.props,
            jF = FF.orientation,
            pF = FF.mirror,
            HF = "end";
          switch (jF) {
            case "left":
            case "right":
              HF = "middle";
              break;
            case "top":
              HF = pF ? "start" : "end";
              break;
            default:
              HF = pF ? "end" : "start"
          }
          return HF
        }
      }, {
        key: "renderAxisLine",
        value: function() {
          var FF = this.props,
            jF = FF.x,
            pF = FF.y,
            oF = FF.width,
            vF = FF.height,
            WF = FF.orientation,
            zF = FF.mirror,
            CF = FF.axisLine,
            qF = OF(OF(OF({}, (0, sF.b)(this.props, !1)), (0, sF.b)(CF, !1)), {}, {
              fill: "none"
            });
          if ("top" === WF || "bottom" === WF) {
            var gF = +("top" === WF && !zF || "bottom" === WF && zF);
            qF = OF(OF({}, qF), {}, {
              x1: jF,
              y1: pF + gF * vF,
              x2: jF + oF,
              y2: pF + gF * vF
            })
          } else {
            var iF = +("left" === WF && !zF || "right" === WF && zF);
            qF = OF(OF({}, qF), {}, {
              x1: jF + iF * oF,
              y1: pF,
              x2: jF + iF * oF,
              y2: pF + vF
            })
          }
          return HF.createElement("line", hF({}, qF, {
            className: (0, KF.e)("recharts-cartesian-axis-line", tF()(CF, "className"))
          }))
        }
      }, {
        key: "renderTicks",
        value: function(FF, pF, oF) {
          var WF = this,
            zF = this.props,
            qF = zF.tickLine,
            gF = zF.stroke,
            iF = zF.Mq,
            yF = zF.tickFormatter,
            JF = zF.unit,
            RF = (0, ZF.b)(OF(OF({}, this.props), {}, {
              ticks: FF
            }), pF, oF),
            DF = this.getTickTextAnchor(),
            bF = this.getTickVerticalAnchor(),
            YF = (0, sF.b)(this.props, !1),
            XF = (0, sF.b)(iF, !1),
            QF = OF(OF({}, YF), {}, {
              fill: "none"
            }, (0, sF.b)(qF, !1)),
            mF = RF.map((function(FF, pF) {
              var oF = WF.getTickLineCoord(FF),
                zF = oF.line,
                sF = oF.Mq,
                ZF = OF(OF(OF(OF({
                  textAnchor: DF,
                  verticalAnchor: bF
                }, YF), {}, {
                  stroke: "none",
                  fill: gF
                }, XF), sF), {}, {
                  index: pF,
                  payload: FF,
                  visibleTicksCount: RF.length,
                  tickFormatter: yF
                });
              return HF.createElement(CF.b, hF({
                className: "recharts-cartesian-axis-tick",
                key: "tick-".concat(FF.value, "-").concat(FF.coordinate, "-").concat(FF.tickCoord)
              }, (0, lF.n)(WF.props, FF, pF)), qF && HF.createElement("line", hF({}, QF, zF, {
                className: (0, KF.e)("recharts-cartesian-axis-tick-line", tF()(qF, "className"))
              })), iF && jF.renderTickItem(iF, ZF, "".concat(vF()(yF) ? yF(FF.value, pF) : FF.value).concat(JF || "")))
            }));
          return HF.createElement("g", {
            className: "recharts-cartesian-axis-ticks"
          }, mF)
        }
      }, {
        key: "render",
        value: function() {
          var FF = this,
            jF = this.props,
            pF = jF.axisLine,
            oF = jF.width,
            WF = jF.height,
            tF = jF.ticksGenerator,
            zF = jF.className;
          if (jF.hide) return null;
          var qF = this.props,
            iF = qF.ticks,
            lF = YF(qF, RF),
            sF = iF;
          return vF()(tF) && (sF = iF && iF.length > 0 ? tF(this.props) : tF(lF)), oF <= 0 || WF <= 0 || !sF || !sF.length ? null : HF.createElement(CF.b, {
            className: (0, KF.e)("recharts-cartesian-axis", zF),
            ref: function(jF) {
              FF.layerReference = jF
            }
          }, pF && this.renderAxisLine(), this.renderTicks(sF, this.state.fontSize, this.state.letterSpacing), gF.d.renderCallByParent(this.props))
        }
      }]) && XF(pF.prototype, oF), WF && XF(pF, WF), Object.defineProperty(pF, "prototype", {
        writable: !1
      }), pF;
      var pF, oF, WF
    }(HF.Component);
    TF(xF, "displayName", "CartesianAxis"), TF(xF, "defaultProps", {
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
      Mq: !0,
      mirror: !1,
      minTickGap: 5,
      tickSize: 6,
      tickMargin: 2,
      interval: "preserveEnd"
    })
  },
  7687: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => TF
    });
    var HF = pF(51),
      oF = pF(6535),
      vF = pF.n(oF),
      WF = pF(6718),
      tF = pF(6436),
      KF = pF(6723),
      zF = pF(7416),
      CF = pF(7671),
      qF = pF(7664),
      gF = pF(7609),
      iF = ["x1", "y1", "x2", "y2", "key"],
      lF = ["offset"];

    function sF(FF) {
      return sF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, sF(FF)
    }

    function ZF(FF, jF) {
      var pF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var HF = Object.getOwnPropertySymbols(FF);
        jF && (HF = HF.filter((function(jF) {
          return Object.getOwnPropertyDescriptor(FF, jF).enumerable
        }))), pF.push.apply(pF, HF)
      }
      return pF
    }

    function yF(FF) {
      for (var jF = 1; jF < arguments.length; jF++) {
        var pF = null != arguments[jF] ? arguments[jF] : {};
        jF % 2 ? ZF(Object(pF), !0).forEach((function(jF) {
          JF(FF, jF, pF[jF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(pF)) : ZF(Object(pF)).forEach((function(jF) {
          Object.defineProperty(FF, jF, Object.getOwnPropertyDescriptor(pF, jF))
        }))
      }
      return FF
    }

    function JF(FF, jF, pF) {
      return (jF = function(FF) {
        var jF = function(FF, jF) {
          if ("object" != sF(FF) || !FF) return FF;
          var pF = FF[Symbol.toPrimitive];
          if (void 0 !== pF) {
            var HF = pF.call(FF, jF || "default");
            if ("object" != sF(HF)) return HF;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === jF ? String : Number)(FF)
        }(FF, "string");
        return "symbol" == sF(jF) ? jF : jF + ""
      }(jF)) in FF ? Object.defineProperty(FF, jF, {
        value: pF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[jF] = pF, FF
    }

    function RF() {
      return RF = Object.assign ? Object.assign.bind() : function(FF) {
        for (var jF = 1; jF < arguments.length; jF++) {
          var pF = arguments[jF];
          for (var HF in pF) Object.prototype.hasOwnProperty.call(pF, HF) && (FF[HF] = pF[HF])
        }
        return FF
      }, RF.apply(this, arguments)
    }

    function DF(FF, jF) {
      if (null == FF) return {};
      var pF, HF, oF = function(FF, jF) {
        if (null == FF) return {};
        var pF = {};
        for (var HF in FF)
          if (Object.prototype.hasOwnProperty.call(FF, HF)) {
            if (jF.indexOf(HF) >= 0) continue;
            pF[HF] = FF[HF]
          } return pF
      }(FF, jF);
      if (Object.getOwnPropertySymbols) {
        var vF = Object.getOwnPropertySymbols(FF);
        for (HF = 0; HF < vF.length; HF++) pF = vF[HF], jF.indexOf(pF) >= 0 || Object.prototype.propertyIsEnumerable.call(FF, pF) && (oF[pF] = FF[pF])
      }
      return oF
    }
    var hF = function(FF) {
      var jF = FF.fill;
      if (!jF || "none" === jF) return null;
      var pF = FF.fillOpacity,
        oF = FF.x,
        vF = FF.y,
        WF = FF.width,
        tF = FF.height,
        KF = FF.ry;
      return HF.createElement("rect", {
        x: oF,
        y: vF,
        ry: KF,
        width: WF,
        height: tF,
        stroke: "none",
        fill: jF,
        fillOpacity: pF,
        className: "recharts-cartesian-grid-bg"
      })
    };

    function bF(FF, jF) {
      var pF;
      if (HF.isValidElement(FF)) pF = HF.cloneElement(FF, jF);
      else if (vF()(FF)) pF = FF(jF);
      else {
        var oF = jF.x1,
          WF = jF.y1,
          tF = jF.x2,
          zF = jF.y2,
          CF = jF.key,
          qF = DF(jF, iF),
          gF = (0, KF.b)(qF, !1),
          sF = (gF.offset, DF(gF, lF));
        pF = HF.createElement("line", RF({}, sF, {
          x1: oF,
          y1: WF,
          x2: tF,
          y2: zF,
          fill: "none",
          key: CF
        }))
      }
      return pF
    }

    function OF(FF) {
      var jF = FF.x,
        pF = FF.width,
        oF = FF.horizontal,
        vF = void 0 === oF || oF,
        WF = FF.horizontalPoints;
      if (!vF || !WF || !WF.length) return null;
      var tF = WF.map((function(HF, oF) {
        var WF = yF(yF({}, FF), {}, {
          x1: jF,
          y1: HF,
          x2: jF + pF,
          y2: HF,
          key: "line-".concat(oF),
          index: oF
        });
        return bF(vF, WF)
      }));
      return HF.createElement("g", {
        className: "recharts-cartesian-grid-horizontal"
      }, tF)
    }

    function YF(FF) {
      var jF = FF.y,
        pF = FF.height,
        oF = FF.vertical,
        vF = void 0 === oF || oF,
        WF = FF.verticalPoints;
      if (!vF || !WF || !WF.length) return null;
      var tF = WF.map((function(HF, oF) {
        var WF = yF(yF({}, FF), {}, {
          x1: HF,
          y1: jF,
          x2: HF,
          y2: jF + pF,
          key: "line-".concat(oF),
          index: oF
        });
        return bF(vF, WF)
      }));
      return HF.createElement("g", {
        className: "recharts-cartesian-grid-vertical"
      }, tF)
    }

    function XF(FF) {
      var jF = FF.horizontalFill,
        pF = FF.fillOpacity,
        oF = FF.x,
        vF = FF.y,
        WF = FF.width,
        tF = FF.height,
        KF = FF.horizontalPoints,
        zF = FF.horizontal;
      if (!(void 0 === zF || zF) || !jF || !jF.length) return null;
      var CF = KF.map((function(FF) {
        return Math.round(FF + vF - vF)
      })).sort((function(FF, jF) {
        return FF - jF
      }));
      vF !== CF[0] && CF.unshift(0);
      var qF = CF.map((function(FF, KF) {
        var zF = !CF[KF + 1] ? vF + tF - FF : CF[KF + 1] - FF;
        if (zF <= 0) return null;
        var qF = KF % jF.length;
        return HF.createElement("rect", {
          key: "react-".concat(KF),
          y: FF,
          x: oF,
          height: zF,
          width: WF,
          stroke: "none",
          fill: jF[qF],
          fillOpacity: pF,
          className: "recharts-cartesian-grid-bg"
        })
      }));
      return HF.createElement("g", {
        className: "recharts-cartesian-gridstripes-horizontal"
      }, qF)
    }

    function QF(FF) {
      var jF = FF.vertical,
        pF = void 0 === jF || jF,
        oF = FF.verticalFill,
        vF = FF.fillOpacity,
        WF = FF.x,
        tF = FF.y,
        KF = FF.width,
        zF = FF.height,
        CF = FF.verticalPoints;
      if (!pF || !oF || !oF.length) return null;
      var qF = CF.map((function(FF) {
        return Math.round(FF + WF - WF)
      })).sort((function(FF, jF) {
        return FF - jF
      }));
      WF !== qF[0] && qF.unshift(0);
      var gF = qF.map((function(FF, jF) {
        var pF = !qF[jF + 1] ? WF + KF - FF : qF[jF + 1] - FF;
        if (pF <= 0) return null;
        var CF = jF % oF.length;
        return HF.createElement("rect", {
          key: "react-".concat(jF),
          x: FF,
          y: tF,
          width: pF,
          height: zF,
          stroke: "none",
          fill: oF[CF],
          fillOpacity: vF,
          className: "recharts-cartesian-grid-bg"
        })
      }));
      return HF.createElement("g", {
        className: "recharts-cartesian-gridstripes-vertical"
      }, gF)
    }
    var mF = function(FF, jF) {
        var pF = FF.xAxis,
          HF = FF.width,
          oF = FF.height,
          vF = FF.offset;
        return (0, zF.C)((0, CF.b)(yF(yF(yF({}, qF.b.defaultProps), pF), {}, {
          ticks: (0, zF.U)(pF, !0),
          viewBox: {
            x: 0,
            y: 0,
            width: HF,
            height: oF
          }
        })), vF.left, vF.left + vF.width, jF)
      },
      IF = function(FF, jF) {
        var pF = FF.yAxis,
          HF = FF.width,
          oF = FF.height,
          vF = FF.offset;
        return (0, zF.C)((0, CF.b)(yF(yF(yF({}, qF.b.defaultProps), pF), {}, {
          ticks: (0, zF.U)(pF, !0),
          viewBox: {
            x: 0,
            y: 0,
            width: HF,
            height: oF
          }
        })), vF.top, vF.top + vF.height, jF)
      },
      MF = {
        horizontal: !0,
        vertical: !0,
        horizontalPoints: [],
        verticalPoints: [],
        stroke: "#ccc",
        fill: "none",
        verticalFill: [],
        horizontalFill: []
      };

    function TF(FF) {
      var jF, pF, oF, KF, zF, CF, qF = (0, gF.p)(),
        iF = (0, gF.m)(),
        lF = (0, gF.u)(),
        ZF = yF(yF({}, FF), {}, {
          stroke: null !== (jF = FF.stroke) && void 0 !== jF ? jF : MF.stroke,
          fill: null !== (pF = FF.fill) && void 0 !== pF ? pF : MF.fill,
          horizontal: null !== (oF = FF.horizontal) && void 0 !== oF ? oF : MF.horizontal,
          horizontalFill: null !== (KF = FF.horizontalFill) && void 0 !== KF ? KF : MF.horizontalFill,
          vertical: null !== (zF = FF.vertical) && void 0 !== zF ? zF : MF.vertical,
          verticalFill: null !== (CF = FF.verticalFill) && void 0 !== CF ? CF : MF.verticalFill,
          x: (0, tF.A)(FF.x) ? FF.x : lF.left,
          y: (0, tF.A)(FF.y) ? FF.y : lF.top,
          width: (0, tF.A)(FF.width) ? FF.width : lF.width,
          height: (0, tF.A)(FF.height) ? FF.height : lF.height
        }),
        JF = ZF.x,
        DF = ZF.y,
        bF = ZF.width,
        TF = ZF.height,
        LF = ZF.syncWithTicks,
        xF = ZF.horizontalValues,
        fF = ZF.verticalValues,
        aF = (0, gF.i)(),
        VF = (0, gF.D)();
      if (!(0, tF.A)(bF) || bF <= 0 || !(0, tF.A)(TF) || TF <= 0 || !(0, tF.A)(JF) || JF !== +JF || !(0, tF.A)(DF) || DF !== +DF) return null;
      var EF = ZF.verticalCoordinatesGenerator || mF,
        dF = ZF.horizontalCoordinatesGenerator || IF,
        nF = ZF.horizontalPoints,
        BF = ZF.verticalPoints;
      if ((!nF || !nF.length) && vF()(dF)) {
        var AF = xF && xF.length,
          UF = dF({
            yAxis: VF ? yF(yF({}, VF), {}, {
              ticks: AF ? xF : VF.ticks
            }) : void 0,
            width: qF,
            height: iF,
            offset: lF
          }, !!AF || LF);
        (0, WF.c)(Array.isArray(UF), "horizontalCoordinatesGenerator should return Array but instead it returned [".concat(sF(UF), "]")), Array.isArray(UF) && (nF = UF)
      }
      if ((!BF || !BF.length) && vF()(EF)) {
        var eF = fF && fF.length,
          GF = EF({
            xAxis: aF ? yF(yF({}, aF), {}, {
              ticks: eF ? fF : aF.ticks
            }) : void 0,
            width: qF,
            height: iF,
            offset: lF
          }, !!eF || LF);
        (0, WF.c)(Array.isArray(GF), "verticalCoordinatesGenerator should return Array but instead it returned [".concat(sF(GF), "]")), Array.isArray(GF) && (BF = GF)
      }
      return HF.createElement("g", {
        className: "recharts-cartesian-grid"
      }, HF.createElement(hF, {
        fill: ZF.fill,
        fillOpacity: ZF.fillOpacity,
        x: ZF.x,
        y: ZF.y,
        width: ZF.width,
        height: ZF.height,
        ry: ZF.ry
      }), HF.createElement(OF, RF({}, ZF, {
        offset: lF,
        horizontalPoints: nF,
        xAxis: aF,
        yAxis: VF
      })), HF.createElement(YF, RF({}, ZF, {
        offset: lF,
        verticalPoints: BF,
        xAxis: aF,
        yAxis: VF
      })), HF.createElement(XF, RF({}, ZF, {
        horizontalPoints: nF
      })), HF.createElement(QF, RF({}, ZF, {
        verticalPoints: BF
      })))
    }
    TF.displayName = "CartesianGrid"
  },
  7476: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => DF
    });
    var HF = pF(51),
      oF = pF(7241),
      vF = pF(7253),
      WF = pF(6723),
      tF = ["offset", "layout", "width", "dataKey", "data", "dataPointFormatter", "xAxis", "yAxis"];

    function KF(FF) {
      return KF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, KF(FF)
    }

    function zF() {
      return zF = Object.assign ? Object.assign.bind() : function(FF) {
        for (var jF = 1; jF < arguments.length; jF++) {
          var pF = arguments[jF];
          for (var HF in pF) Object.prototype.hasOwnProperty.call(pF, HF) && (FF[HF] = pF[HF])
        }
        return FF
      }, zF.apply(this, arguments)
    }

    function CF(FF, jF) {
      return function(FF) {
        if (Array.isArray(FF)) return FF
      }(FF) || function(FF, jF) {
        var pF = null == FF ? null : "undefined" != typeof Symbol && FF[Symbol.iterator] || FF["@@iterator"];
        if (null != pF) {
          var HF, oF, vF, WF, tF = [],
            KF = !0,
            zF = !1;
          try {
            if (vF = (pF = pF.call(FF)).next, 0 === jF) {
              if (Object(pF) !== pF) return;
              KF = !1
            } else
              for (; !(KF = (HF = vF.call(pF)).done) && (tF.push(HF.value), tF.length !== jF); KF = !0);
          } catch (FF) {
            zF = !0, oF = FF
          } finally {
            try {
              if (!KF && null != pF.return && (WF = pF.return(), Object(WF) !== WF)) return
            } finally {
              if (zF) throw oF
            }
          }
          return tF
        }
      }(FF, jF) || function(FF, jF) {
        if (!FF) return;
        if ("string" === typeof FF) return qF(FF, jF);
        var pF = Object.prototype.toString.call(FF).slice(8, -1);
        "Object" === pF && FF.constructor && (pF = FF.constructor.name);
        if ("Map" === pF || "Set" === pF) return Array.from(FF);
        if ("Arguments" === pF || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(pF)) return qF(FF, jF)
      }(FF, jF) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function qF(FF, jF) {
      (null == jF || jF > FF.length) && (jF = FF.length);
      for (var pF = 0, HF = new Array(jF); pF < jF; pF++) HF[pF] = FF[pF];
      return HF
    }

    function gF(FF, jF) {
      if (null == FF) return {};
      var pF, HF, oF = function(FF, jF) {
        if (null == FF) return {};
        var pF = {};
        for (var HF in FF)
          if (Object.prototype.hasOwnProperty.call(FF, HF)) {
            if (jF.indexOf(HF) >= 0) continue;
            pF[HF] = FF[HF]
          } return pF
      }(FF, jF);
      if (Object.getOwnPropertySymbols) {
        var vF = Object.getOwnPropertySymbols(FF);
        for (HF = 0; HF < vF.length; HF++) pF = vF[HF], jF.indexOf(pF) >= 0 || Object.prototype.propertyIsEnumerable.call(FF, pF) && (oF[pF] = FF[pF])
      }
      return oF
    }

    function iF(FF, jF) {
      for (var pF = 0; pF < jF.length; pF++) {
        var HF = jF[pF];
        HF.enumerable = HF.enumerable || !1, HF.configurable = !0, "value" in HF && (HF.writable = !0), Object.defineProperty(FF, RF(HF.key), HF)
      }
    }

    function lF(FF, jF, pF) {
      return jF = ZF(jF),
        function(FF, jF) {
          if (jF && ("object" === KF(jF) || "function" === typeof jF)) return jF;
          if (void 0 !== jF) throw new TypeError("Derived constructors may only return object or undefined");
          return function(FF) {
            if (void 0 === FF) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return FF
          }(FF)
        }(FF, sF() ? Reflect.construct(jF, pF || [], ZF(FF).constructor) : jF.apply(FF, pF))
    }

    function sF() {
      try {
        var FF = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (FF) {}
      return (sF = function() {
        return !!FF
      })()
    }

    function ZF(FF) {
      return ZF = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(FF) {
        return FF.__proto__ || Object.getPrototypeOf(FF)
      }, ZF(FF)
    }

    function yF(FF, jF) {
      return yF = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(FF, jF) {
        return FF.__proto__ = jF, FF
      }, yF(FF, jF)
    }

    function JF(FF, jF, pF) {
      return (jF = RF(jF)) in FF ? Object.defineProperty(FF, jF, {
        value: pF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[jF] = pF, FF
    }

    function RF(FF) {
      var jF = function(FF, jF) {
        if ("object" != KF(FF) || !FF) return FF;
        var pF = FF[Symbol.toPrimitive];
        if (void 0 !== pF) {
          var HF = pF.call(FF, jF || "default");
          if ("object" != KF(HF)) return HF;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === jF ? String : Number)(FF)
      }(FF, "string");
      return "symbol" == KF(jF) ? jF : jF + ""
    }
    var DF = function(FF) {
      function jF() {
        return function(FF, jF) {
          if (!(FF instanceof jF)) throw new TypeError("Cannot call a class as a function")
        }(this, jF), lF(this, jF, arguments)
      }
      return function(FF, jF) {
        if ("function" !== typeof jF && null !== jF) throw new TypeError("Super expression must either be null or a function");
        FF.prototype = Object.create(jF && jF.prototype, {
          constructor: {
            value: FF,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(FF, "prototype", {
          writable: !1
        }), jF && yF(FF, jF)
      }(jF, FF), pF = jF, (KF = [{
        key: "render",
        value: function() {
          var FF = this.props,
            jF = FF.offset,
            pF = FF.layout,
            KF = FF.width,
            qF = FF.dataKey,
            iF = FF.data,
            lF = FF.dataPointFormatter,
            sF = FF.xAxis,
            ZF = FF.yAxis,
            yF = gF(FF, tF),
            JF = (0, WF.b)(yF, !1);
          "x" === this.props.direction && "number" !== sF.type && (0, oF.e)(!1);
          var RF = iF.map((function(FF) {
            var oF = lF(FF, qF),
              WF = oF.x,
              tF = oF.y,
              gF = oF.value,
              iF = oF.errorVal;
            if (!iF) return null;
            var yF, RF, DF = [];
            if (Array.isArray(iF)) {
              var hF = CF(iF, 2);
              yF = hF[0], RF = hF[1]
            } else yF = RF = iF;
            if ("vertical" === pF) {
              var bF = sF.scale,
                OF = tF + jF,
                YF = OF + KF,
                XF = OF - KF,
                QF = bF(gF - yF),
                mF = bF(gF + RF);
              DF.push({
                x1: mF,
                y1: YF,
                x2: mF,
                y2: XF
              }), DF.push({
                x1: QF,
                y1: OF,
                x2: mF,
                y2: OF
              }), DF.push({
                x1: QF,
                y1: YF,
                x2: QF,
                y2: XF
              })
            } else if ("horizontal" === pF) {
              var IF = ZF.scale,
                MF = WF + jF,
                TF = MF - KF,
                LF = MF + KF,
                xF = IF(gF - yF),
                fF = IF(gF + RF);
              DF.push({
                x1: TF,
                y1: fF,
                x2: LF,
                y2: fF
              }), DF.push({
                x1: MF,
                y1: xF,
                x2: MF,
                y2: fF
              }), DF.push({
                x1: TF,
                y1: xF,
                x2: LF,
                y2: xF
              })
            }
            return HF.createElement(vF.b, zF({
              className: "recharts-errorBar",
              key: "bar-".concat(DF.map((function(FF) {
                return "".concat(FF.x1, "-").concat(FF.x2, "-").concat(FF.y1, "-").concat(FF.y2)
              })))
            }, JF), DF.map((function(FF) {
              return HF.createElement("line", zF({}, FF, {
                key: "line-".concat(FF.x1, "-").concat(FF.x2, "-").concat(FF.y1, "-").concat(FF.y2)
              }))
            })))
          }));
          return HF.createElement(vF.b, {
            className: "recharts-errorBars"
          }, RF)
        }
      }]) && iF(pF.prototype, KF), qF && iF(pF, qF), Object.defineProperty(pF, "prototype", {
        writable: !1
      }), pF;
      var pF, KF, qF
    }(HF.Component);
    JF(DF, "defaultProps", {
      stroke: "black",
      strokeWidth: 1.5,
      width: 5,
      offset: 0,
      layout: "horizontal"
    }), JF(DF, "displayName", "ErrorBar")
  },
  7651: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => dF
    });
    var HF = pF(51),
      oF = pF(7400),
      vF = pF(6535),
      WF = pF.n(vF),
      tF = pF(6710),
      KF = pF.n(tF),
      zF = pF(7468),
      CF = pF.n(zF),
      qF = pF(6358),
      gF = pF(7638),
      iF = pF(7393),
      lF = pF(7253),
      sF = pF(7560),
      ZF = pF(7476),
      yF = pF(6436),
      JF = pF(6723),
      RF = pF(7269),
      DF = pF(7416),
      hF = ["type", "layout", "connectNulls", "ref"],
      bF = ["key"];

    function OF(FF) {
      return OF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, OF(FF)
    }

    function YF(FF, jF) {
      if (null == FF) return {};
      var pF, HF, oF = function(FF, jF) {
        if (null == FF) return {};
        var pF = {};
        for (var HF in FF)
          if (Object.prototype.hasOwnProperty.call(FF, HF)) {
            if (jF.indexOf(HF) >= 0) continue;
            pF[HF] = FF[HF]
          } return pF
      }(FF, jF);
      if (Object.getOwnPropertySymbols) {
        var vF = Object.getOwnPropertySymbols(FF);
        for (HF = 0; HF < vF.length; HF++) pF = vF[HF], jF.indexOf(pF) >= 0 || Object.prototype.propertyIsEnumerable.call(FF, pF) && (oF[pF] = FF[pF])
      }
      return oF
    }

    function XF() {
      return XF = Object.assign ? Object.assign.bind() : function(FF) {
        for (var jF = 1; jF < arguments.length; jF++) {
          var pF = arguments[jF];
          for (var HF in pF) Object.prototype.hasOwnProperty.call(pF, HF) && (FF[HF] = pF[HF])
        }
        return FF
      }, XF.apply(this, arguments)
    }

    function QF(FF, jF) {
      var pF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var HF = Object.getOwnPropertySymbols(FF);
        jF && (HF = HF.filter((function(jF) {
          return Object.getOwnPropertyDescriptor(FF, jF).enumerable
        }))), pF.push.apply(pF, HF)
      }
      return pF
    }

    function mF(FF) {
      for (var jF = 1; jF < arguments.length; jF++) {
        var pF = null != arguments[jF] ? arguments[jF] : {};
        jF % 2 ? QF(Object(pF), !0).forEach((function(jF) {
          VF(FF, jF, pF[jF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(pF)) : QF(Object(pF)).forEach((function(jF) {
          Object.defineProperty(FF, jF, Object.getOwnPropertyDescriptor(pF, jF))
        }))
      }
      return FF
    }

    function IF(FF) {
      return function(FF) {
        if (Array.isArray(FF)) return MF(FF)
      }(FF) || function(FF) {
        if ("undefined" !== typeof Symbol && null != FF[Symbol.iterator] || null != FF["@@iterator"]) return Array.from(FF)
      }(FF) || function(FF, jF) {
        if (!FF) return;
        if ("string" === typeof FF) return MF(FF, jF);
        var pF = Object.prototype.toString.call(FF).slice(8, -1);
        "Object" === pF && FF.constructor && (pF = FF.constructor.name);
        if ("Map" === pF || "Set" === pF) return Array.from(FF);
        if ("Arguments" === pF || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(pF)) return MF(FF, jF)
      }(FF) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function MF(FF, jF) {
      (null == jF || jF > FF.length) && (jF = FF.length);
      for (var pF = 0, HF = new Array(jF); pF < jF; pF++) HF[pF] = FF[pF];
      return HF
    }

    function TF(FF, jF) {
      for (var pF = 0; pF < jF.length; pF++) {
        var HF = jF[pF];
        HF.enumerable = HF.enumerable || !1, HF.configurable = !0, "value" in HF && (HF.writable = !0), Object.defineProperty(FF, EF(HF.key), HF)
      }
    }

    function LF(FF, jF, pF) {
      return jF = fF(jF),
        function(FF, jF) {
          if (jF && ("object" === OF(jF) || "function" === typeof jF)) return jF;
          if (void 0 !== jF) throw new TypeError("Derived constructors may only return object or undefined");
          return function(FF) {
            if (void 0 === FF) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return FF
          }(FF)
        }(FF, xF() ? Reflect.construct(jF, pF || [], fF(FF).constructor) : jF.apply(FF, pF))
    }

    function xF() {
      try {
        var FF = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (FF) {}
      return (xF = function() {
        return !!FF
      })()
    }

    function fF(FF) {
      return fF = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(FF) {
        return FF.__proto__ || Object.getPrototypeOf(FF)
      }, fF(FF)
    }

    function aF(FF, jF) {
      return aF = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(FF, jF) {
        return FF.__proto__ = jF, FF
      }, aF(FF, jF)
    }

    function VF(FF, jF, pF) {
      return (jF = EF(jF)) in FF ? Object.defineProperty(FF, jF, {
        value: pF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[jF] = pF, FF
    }

    function EF(FF) {
      var jF = function(FF, jF) {
        if ("object" != OF(FF) || !FF) return FF;
        var pF = FF[Symbol.toPrimitive];
        if (void 0 !== pF) {
          var HF = pF.call(FF, jF || "default");
          if ("object" != OF(HF)) return HF;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === jF ? String : Number)(FF)
      }(FF, "string");
      return "symbol" == OF(jF) ? jF : jF + ""
    }
    var dF = function(FF) {
      function jF() {
        var FF;
        ! function(FF, jF) {
          if (!(FF instanceof jF)) throw new TypeError("Cannot call a class as a function")
        }(this, jF);
        for (var pF = arguments.length, HF = new Array(pF), oF = 0; oF < pF; oF++) HF[oF] = arguments[oF];
        return VF(FF = LF(this, jF, [].concat(HF)), "state", {
          isAnimationFinished: !0,
          totalLength: 0
        }), VF(FF, "generateSimpleStrokeDasharray", (function(FF, jF) {
          return "".concat(jF, "px ").concat(FF - jF, "px")
        })), VF(FF, "getStrokeDasharray", (function(pF, HF, oF) {
          var vF = oF.reduce((function(FF, jF) {
            return FF + jF
          }));
          if (!vF) return FF.generateSimpleStrokeDasharray(HF, pF);
          for (var WF = Math.floor(pF / vF), tF = pF % vF, KF = HF - pF, zF = [], CF = 0, qF = 0; CF < oF.length; qF += oF[CF], ++CF)
            if (qF + oF[CF] > tF) {
              zF = [].concat(IF(oF.slice(0, CF)), [tF - qF]);
              break
            } var gF = zF.length % 2 === 0 ? [0, KF] : [KF];
          return [].concat(IF(jF.repeat(oF, WF)), IF(zF), gF).map((function(FF) {
            return "".concat(FF, "px")
          })).join(", ")
        })), VF(FF, "id", (0, yF.J)("recharts-line-")), VF(FF, "pathRef", (function(jF) {
          FF.mainCurve = jF
        })), VF(FF, "handleAnimationEnd", (function() {
          FF.setState({
            isAnimationFinished: !0
          }), FF.props.onAnimationEnd && FF.props.onAnimationEnd()
        })), VF(FF, "handleAnimationStart", (function() {
          FF.setState({
            isAnimationFinished: !1
          }), FF.props.onAnimationStart && FF.props.onAnimationStart()
        })), FF
      }
      return function(FF, jF) {
        if ("function" !== typeof jF && null !== jF) throw new TypeError("Super expression must either be null or a function");
        FF.prototype = Object.create(jF && jF.prototype, {
          constructor: {
            value: FF,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(FF, "prototype", {
          writable: !1
        }), jF && aF(FF, jF)
      }(jF, FF), pF = jF, vF = [{
        key: "componentDidMount",
        value: function() {
          if (this.props.isAnimationActive) {
            var FF = this.getTotalLength();
            this.setState({
              totalLength: FF
            })
          }
        }
      }, {
        key: "componentDidUpdate",
        value: function() {
          if (this.props.isAnimationActive) {
            var FF = this.getTotalLength();
            FF !== this.state.totalLength && this.setState({
              totalLength: FF
            })
          }
        }
      }, {
        key: "getTotalLength",
        value: function() {
          var FF = this.mainCurve;
          try {
            return FF && FF.getTotalLength && FF.getTotalLength() || 0
          } catch (jF) {
            return 0
          }
        }
      }, {
        key: "renderErrorBar",
        value: function(FF, jF) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var pF = this.props,
            oF = pF.points,
            vF = pF.xAxis,
            WF = pF.yAxis,
            tF = pF.layout,
            KF = pF.children,
            zF = (0, JF.f)(KF, ZF.e);
          if (!zF) return null;
          var CF = function(FF, jF) {
              return {
                x: FF.x,
                y: FF.y,
                value: FF.value,
                errorVal: (0, DF.Z)(FF.payload, jF)
              }
            },
            qF = {
              clipPath: FF ? "url(#clipPath-".concat(jF, ")") : null
            };
          return HF.createElement(lF.b, qF, zF.map((function(FF) {
            return HF.cloneElement(FF, {
              key: "bar-".concat(FF.props.dataKey),
              data: oF,
              xAxis: vF,
              yAxis: WF,
              layout: tF,
              dataPointFormatter: CF
            })
          })))
        }
      }, {
        key: "renderDots",
        value: function(FF, pF, oF) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var vF = this.props,
            WF = vF.dot,
            tF = vF.points,
            KF = vF.dataKey,
            zF = (0, JF.b)(this.props, !1),
            CF = (0, JF.b)(WF, !0),
            qF = tF.map((function(FF, pF) {
              var HF = mF(mF(mF({
                key: "dot-".concat(pF),
                r: 3
              }, zF), CF), {}, {
                index: pF,
                cx: FF.x,
                cy: FF.y,
                value: FF.value,
                dataKey: KF,
                payload: FF.payload,
                points: tF
              });
              return jF.renderDotItem(WF, HF)
            })),
            gF = {
              clipPath: FF ? "url(#clipPath-".concat(pF ? "" : "dots-").concat(oF, ")") : null
            };
          return HF.createElement(lF.b, XF({
            className: "recharts-line-dots",
            key: "dots"
          }, gF), qF)
        }
      }, {
        key: "renderCurveStatically",
        value: function(FF, jF, pF, oF) {
          var vF = this.props,
            WF = vF.type,
            tF = vF.layout,
            KF = vF.connectNulls,
            zF = (vF.ref, YF(vF, hF)),
            CF = mF(mF(mF({}, (0, JF.b)(zF, !0)), {}, {
              fill: "none",
              className: "recharts-line-curve",
              clipPath: jF ? "url(#clipPath-".concat(pF, ")") : null,
              points: FF
            }, oF), {}, {
              type: WF,
              layout: tF,
              connectNulls: KF
            });
          return HF.createElement(gF.c, XF({}, CF, {
            pathRef: this.pathRef
          }))
        }
      }, {
        key: "renderCurveWithAnimation",
        value: function(FF, jF) {
          var pF = this,
            vF = this.props,
            WF = vF.points,
            tF = vF.strokeDasharray,
            KF = vF.isAnimationActive,
            zF = vF.animationBegin,
            CF = vF.animationDuration,
            qF = vF.animationEasing,
            gF = vF.animationId,
            iF = vF.animateNewValues,
            lF = vF.width,
            sF = vF.height,
            ZF = this.state,
            JF = ZF.prevPoints,
            RF = ZF.totalLength;
          return HF.createElement(oF.e, {
            Dq: zF,
            duration: CF,
            isActive: KF,
            easing: qF,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "line-".concat(gF),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(HF) {
            var oF = HF.t;
            if (JF) {
              var vF = JF.length / WF.length,
                KF = WF.map((function(FF, jF) {
                  var pF = Math.floor(jF * vF);
                  if (JF[pF]) {
                    var HF = JF[pF],
                      WF = (0, yF.u)(HF.x, FF.x),
                      tF = (0, yF.u)(HF.y, FF.y);
                    return mF(mF({}, FF), {}, {
                      x: WF(oF),
                      y: tF(oF)
                    })
                  }
                  if (iF) {
                    var KF = (0, yF.u)(2 * lF, FF.x),
                      zF = (0, yF.u)(sF / 2, FF.y);
                    return mF(mF({}, FF), {}, {
                      x: KF(oF),
                      y: zF(oF)
                    })
                  }
                  return mF(mF({}, FF), {}, {
                    x: FF.x,
                    y: FF.y
                  })
                }));
              return pF.renderCurveStatically(KF, FF, jF)
            }
            var zF, CF = (0, yF.u)(0, RF)(oF);
            if (tF) {
              var qF = "".concat(tF).split(/[,\s]+/gim).map((function(FF) {
                return parseFloat(FF)
              }));
              zF = pF.getStrokeDasharray(CF, RF, qF)
            } else zF = pF.generateSimpleStrokeDasharray(RF, CF);
            return pF.renderCurveStatically(WF, FF, jF, {
              strokeDasharray: zF
            })
          }))
        }
      }, {
        key: "renderCurve",
        value: function(FF, jF) {
          var pF = this.props,
            HF = pF.points,
            oF = pF.isAnimationActive,
            vF = this.state,
            WF = vF.prevPoints,
            tF = vF.totalLength;
          return oF && HF && HF.length && (!WF && tF > 0 || !CF()(WF, HF)) ? this.renderCurveWithAnimation(FF, jF) : this.renderCurveStatically(HF, FF, jF)
        }
      }, {
        key: "render",
        value: function() {
          var FF, jF = this.props,
            pF = jF.hide,
            oF = jF.dot,
            vF = jF.points,
            WF = jF.className,
            tF = jF.xAxis,
            zF = jF.yAxis,
            CF = jF.top,
            gF = jF.left,
            iF = jF.width,
            ZF = jF.height,
            yF = jF.isAnimationActive,
            RF = jF.id;
          if (pF || !vF || !vF.length) return null;
          var DF = this.state.isAnimationFinished,
            hF = 1 === vF.length,
            bF = (0, qF.e)("recharts-line", WF),
            OF = tF && tF.allowDataOverflow,
            YF = zF && zF.allowDataOverflow,
            XF = OF || YF,
            QF = KF()(RF) ? this.id : RF,
            mF = null !== (FF = (0, JF.b)(oF, !1)) && void 0 !== FF ? FF : {
              r: 3,
              strokeWidth: 2
            },
            IF = mF.r,
            MF = void 0 === IF ? 3 : IF,
            TF = mF.strokeWidth,
            LF = void 0 === TF ? 2 : TF,
            xF = ((0, JF.o)(oF) ? oF : {}).clipDot,
            fF = void 0 === xF || xF,
            aF = 2 * MF + LF;
          return HF.createElement(lF.b, {
            className: bF
          }, OF || YF ? HF.createElement("defs", null, HF.createElement("clipPath", {
            id: "clipPath-".concat(QF)
          }, HF.createElement("rect", {
            x: OF ? gF : gF - iF / 2,
            y: YF ? CF : CF - ZF / 2,
            width: OF ? iF : 2 * iF,
            height: YF ? ZF : 2 * ZF
          })), !fF && HF.createElement("clipPath", {
            id: "clipPath-dots-".concat(QF)
          }, HF.createElement("rect", {
            x: gF - aF / 2,
            y: CF - aF / 2,
            width: iF + aF,
            height: ZF + aF
          }))) : null, !hF && this.renderCurve(XF, QF), this.renderErrorBar(XF, QF), (hF || oF) && this.renderDots(XF, fF, QF), (!yF || DF) && sF.b.renderCallByParent(this.props, vF))
        }
      }], tF = [{
        key: "getDerivedStateFromProps",
        value: function(FF, jF) {
          return FF.animationId !== jF.prevAnimationId ? {
            prevAnimationId: FF.animationId,
            curPoints: FF.points,
            prevPoints: jF.curPoints
          } : FF.points !== jF.curPoints ? {
            curPoints: FF.points
          } : null
        }
      }, {
        key: "repeat",
        value: function(FF, jF) {
          for (var pF = FF.length % 2 !== 0 ? [].concat(IF(FF), [0]) : FF, HF = [], oF = 0; oF < jF; ++oF) HF = [].concat(IF(HF), IF(pF));
          return HF
        }
      }, {
        key: "renderDotItem",
        value: function(FF, jF) {
          var pF;
          if (HF.isValidElement(FF)) pF = HF.cloneElement(FF, jF);
          else if (WF()(FF)) pF = FF(jF);
          else {
            var oF = jF.key,
              vF = YF(jF, bF),
              tF = (0, qF.e)("recharts-line-dot", "boolean" !== typeof FF ? FF.className : "");
            pF = HF.createElement(iF.e, XF({
              key: oF
            }, vF, {
              className: tF
            }))
          }
          return pF
        }
      }], vF && TF(pF.prototype, vF), tF && TF(pF, tF), Object.defineProperty(pF, "prototype", {
        writable: !1
      }), pF;
      var pF, vF, tF
    }(HF.PureComponent);
    VF(dF, "displayName", "Line"), VF(dF, "defaultProps", {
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
      isAnimationActive: !RF.e.isSsr,
      animateNewValues: !0,
      animationBegin: 0,
      animationDuration: 1500,
      animationEasing: "ease",
      hide: !1,
      label: !1
    }), VF(dF, "getComposedData", (function(FF) {
      var jF = FF.props,
        pF = FF.xAxis,
        HF = FF.yAxis,
        oF = FF.xAxisTicks,
        vF = FF.yAxisTicks,
        WF = FF.dataKey,
        tF = FF.bandSize,
        zF = FF.displayedData,
        CF = FF.offset,
        qF = jF.layout;
      return mF({
        points: zF.map((function(FF, jF) {
          var zF = (0, DF.Z)(FF, WF);
          return "horizontal" === qF ? {
            x: (0, DF.z)({
              axis: pF,
              ticks: oF,
              bandSize: tF,
              entry: FF,
              index: jF
            }),
            y: KF()(zF) ? null : HF.scale(zF),
            value: zF,
            payload: FF
          } : {
            x: KF()(zF) ? null : pF.scale(zF),
            y: (0, DF.z)({
              axis: HF,
              ticks: vF,
              bandSize: tF,
              entry: FF,
              index: jF
            }),
            value: zF,
            payload: FF
          }
        })),
        layout: qF
      }, CF)
    }))
  },
  7596: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => LF
    });
    var HF = pF(51),
      oF = pF(6535),
      vF = pF.n(oF),
      WF = pF(7598),
      tF = pF.n(WF),
      KF = pF(6358),
      zF = pF(7253),
      CF = pF(7496),
      qF = pF(7508),
      gF = pF(6436),
      iF = pF(7513),
      lF = pF(6718),
      sF = pF(6723),
      ZF = pF(7609);

    function yF(FF) {
      return yF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, yF(FF)
    }

    function JF(FF, jF) {
      for (var pF = 0; pF < jF.length; pF++) {
        var HF = jF[pF];
        HF.enumerable = HF.enumerable || !1, HF.configurable = !0, "value" in HF && (HF.writable = !0), Object.defineProperty(FF, QF(HF.key), HF)
      }
    }

    function RF(FF, jF, pF) {
      return jF = hF(jF),
        function(FF, jF) {
          if (jF && ("object" === yF(jF) || "function" === typeof jF)) return jF;
          if (void 0 !== jF) throw new TypeError("Derived constructors may only return object or undefined");
          return function(FF) {
            if (void 0 === FF) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return FF
          }(FF)
        }(FF, DF() ? Reflect.construct(jF, pF || [], hF(FF).constructor) : jF.apply(FF, pF))
    }

    function DF() {
      try {
        var FF = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (FF) {}
      return (DF = function() {
        return !!FF
      })()
    }

    function hF(FF) {
      return hF = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(FF) {
        return FF.__proto__ || Object.getPrototypeOf(FF)
      }, hF(FF)
    }

    function bF(FF, jF) {
      return bF = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(FF, jF) {
        return FF.__proto__ = jF, FF
      }, bF(FF, jF)
    }

    function OF(FF, jF) {
      var pF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var HF = Object.getOwnPropertySymbols(FF);
        jF && (HF = HF.filter((function(jF) {
          return Object.getOwnPropertyDescriptor(FF, jF).enumerable
        }))), pF.push.apply(pF, HF)
      }
      return pF
    }

    function YF(FF) {
      for (var jF = 1; jF < arguments.length; jF++) {
        var pF = null != arguments[jF] ? arguments[jF] : {};
        jF % 2 ? OF(Object(pF), !0).forEach((function(jF) {
          XF(FF, jF, pF[jF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(pF)) : OF(Object(pF)).forEach((function(jF) {
          Object.defineProperty(FF, jF, Object.getOwnPropertyDescriptor(pF, jF))
        }))
      }
      return FF
    }

    function XF(FF, jF, pF) {
      return (jF = QF(jF)) in FF ? Object.defineProperty(FF, jF, {
        value: pF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[jF] = pF, FF
    }

    function QF(FF) {
      var jF = function(FF, jF) {
        if ("object" != yF(FF) || !FF) return FF;
        var pF = FF[Symbol.toPrimitive];
        if (void 0 !== pF) {
          var HF = pF.call(FF, jF || "default");
          if ("object" != yF(HF)) return HF;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === jF ? String : Number)(FF)
      }(FF, "string");
      return "symbol" == yF(jF) ? jF : jF + ""
    }

    function mF(FF, jF) {
      return function(FF) {
        if (Array.isArray(FF)) return FF
      }(FF) || function(FF, jF) {
        var pF = null == FF ? null : "undefined" != typeof Symbol && FF[Symbol.iterator] || FF["@@iterator"];
        if (null != pF) {
          var HF, oF, vF, WF, tF = [],
            KF = !0,
            zF = !1;
          try {
            if (vF = (pF = pF.call(FF)).next, 0 === jF) {
              if (Object(pF) !== pF) return;
              KF = !1
            } else
              for (; !(KF = (HF = vF.call(pF)).done) && (tF.push(HF.value), tF.length !== jF); KF = !0);
          } catch (FF) {
            zF = !0, oF = FF
          } finally {
            try {
              if (!KF && null != pF.return && (WF = pF.return(), Object(WF) !== WF)) return
            } finally {
              if (zF) throw oF
            }
          }
          return tF
        }
      }(FF, jF) || function(FF, jF) {
        if (!FF) return;
        if ("string" === typeof FF) return IF(FF, jF);
        var pF = Object.prototype.toString.call(FF).slice(8, -1);
        "Object" === pF && FF.constructor && (pF = FF.constructor.name);
        if ("Map" === pF || "Set" === pF) return Array.from(FF);
        if ("Arguments" === pF || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(pF)) return IF(FF, jF)
      }(FF, jF) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function IF(FF, jF) {
      (null == jF || jF > FF.length) && (jF = FF.length);
      for (var pF = 0, HF = new Array(jF); pF < jF; pF++) HF[pF] = FF[pF];
      return HF
    }

    function MF() {
      return MF = Object.assign ? Object.assign.bind() : function(FF) {
        for (var jF = 1; jF < arguments.length; jF++) {
          var pF = arguments[jF];
          for (var HF in pF) Object.prototype.hasOwnProperty.call(pF, HF) && (FF[HF] = pF[HF])
        }
        return FF
      }, MF.apply(this, arguments)
    }

    function TF(FF) {
      var jF = FF.x,
        pF = FF.y,
        oF = FF.segment,
        WF = FF.xAxisId,
        yF = FF.yAxisId,
        JF = FF.shape,
        RF = FF.className,
        DF = FF.alwaysShow,
        hF = (0, ZF.r)(),
        bF = (0, ZF.y)(WF),
        OF = (0, ZF.B)(yF),
        XF = (0, ZF.v)();
      if (!hF || !XF) return null;
      (0, lF.c)(void 0 === DF, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.');
      var QF = function(FF, jF, pF, HF, oF, vF, WF, KF, zF) {
        var CF = oF.x,
          gF = oF.y,
          iF = oF.width,
          lF = oF.height;
        if (pF) {
          var sF = zF.y,
            ZF = FF.y.apply(sF, {
              position: vF
            });
          if ((0, qF.c)(zF, "discard") && !FF.y.isInRange(ZF)) return null;
          var yF = [{
            x: CF + iF,
            y: ZF
          }, {
            x: CF,
            y: ZF
          }];
          return "left" === KF ? yF.reverse() : yF
        }
        if (jF) {
          var JF = zF.x,
            RF = FF.x.apply(JF, {
              position: vF
            });
          if ((0, qF.c)(zF, "discard") && !FF.x.isInRange(RF)) return null;
          var DF = [{
            x: RF,
            y: gF + lF
          }, {
            x: RF,
            y: gF
          }];
          return "top" === WF ? DF.reverse() : DF
        }
        if (HF) {
          var hF = zF.segment.map((function(jF) {
            return FF.apply(jF, {
              position: vF
            })
          }));
          return (0, qF.c)(zF, "discard") && tF()(hF, (function(jF) {
            return !FF.isInRange(jF)
          })) ? null : hF
        }
        return null
      }((0, iF.c)({
        x: bF.scale,
        y: OF.scale
      }), (0, gF.z)(jF), (0, gF.z)(pF), oF && 2 === oF.length, XF, FF.position, bF.orientation, OF.orientation, FF);
      if (!QF) return null;
      var IF = mF(QF, 2),
        TF = IF[0],
        LF = TF.x,
        xF = TF.y,
        fF = IF[1],
        aF = fF.x,
        VF = fF.y,
        EF = YF(YF({
          clipPath: (0, qF.c)(FF, "hidden") ? "url(#".concat(hF, ")") : void 0
        }, (0, sF.b)(FF, !0)), {}, {
          x1: LF,
          y1: xF,
          x2: aF,
          y2: VF
        });
      return HF.createElement(zF.b, {
        className: (0, KF.e)("recharts-reference-line", RF)
      }, function(FF, jF) {
        return HF.isValidElement(FF) ? HF.cloneElement(FF, jF) : vF()(FF) ? FF(jF) : HF.createElement("line", MF({}, jF, {
          className: "recharts-reference-line-line"
        }))
      }(JF, EF), CF.d.renderCallByParent(FF, (0, iF.j)({
        x1: LF,
        y1: xF,
        x2: aF,
        y2: VF
      })))
    }
    var LF = function(FF) {
      function jF() {
        return function(FF, jF) {
          if (!(FF instanceof jF)) throw new TypeError("Cannot call a class as a function")
        }(this, jF), RF(this, jF, arguments)
      }
      return function(FF, jF) {
        if ("function" !== typeof jF && null !== jF) throw new TypeError("Super expression must either be null or a function");
        FF.prototype = Object.create(jF && jF.prototype, {
          constructor: {
            value: FF,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(FF, "prototype", {
          writable: !1
        }), jF && bF(FF, jF)
      }(jF, FF), pF = jF, (oF = [{
        key: "render",
        value: function() {
          return HF.createElement(TF, this.props)
        }
      }]) && JF(pF.prototype, oF), vF && JF(pF, vF), Object.defineProperty(pF, "prototype", {
        writable: !1
      }), pF;
      var pF, oF, vF
    }(HF.Component);
    XF(LF, "displayName", "ReferenceLine"), XF(LF, "defaultProps", {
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
  7657: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => JF
    });
    var HF = pF(51),
      oF = pF(6358),
      vF = pF(7609),
      WF = pF(7664),
      tF = pF(7416);

    function KF(FF) {
      return KF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, KF(FF)
    }

    function zF(FF, jF) {
      for (var pF = 0; pF < jF.length; pF++) {
        var HF = jF[pF];
        HF.enumerable = HF.enumerable || !1, HF.configurable = !0, "value" in HF && (HF.writable = !0), Object.defineProperty(FF, sF(HF.key), HF)
      }
    }

    function CF(FF, jF, pF) {
      return jF = gF(jF),
        function(FF, jF) {
          if (jF && ("object" === KF(jF) || "function" === typeof jF)) return jF;
          if (void 0 !== jF) throw new TypeError("Derived constructors may only return object or undefined");
          return function(FF) {
            if (void 0 === FF) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return FF
          }(FF)
        }(FF, qF() ? Reflect.construct(jF, pF || [], gF(FF).constructor) : jF.apply(FF, pF))
    }

    function qF() {
      try {
        var FF = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (FF) {}
      return (qF = function() {
        return !!FF
      })()
    }

    function gF(FF) {
      return gF = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(FF) {
        return FF.__proto__ || Object.getPrototypeOf(FF)
      }, gF(FF)
    }

    function iF(FF, jF) {
      return iF = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(FF, jF) {
        return FF.__proto__ = jF, FF
      }, iF(FF, jF)
    }

    function lF(FF, jF, pF) {
      return (jF = sF(jF)) in FF ? Object.defineProperty(FF, jF, {
        value: pF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[jF] = pF, FF
    }

    function sF(FF) {
      var jF = function(FF, jF) {
        if ("object" != KF(FF) || !FF) return FF;
        var pF = FF[Symbol.toPrimitive];
        if (void 0 !== pF) {
          var HF = pF.call(FF, jF || "default");
          if ("object" != KF(HF)) return HF;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === jF ? String : Number)(FF)
      }(FF, "string");
      return "symbol" == KF(jF) ? jF : jF + ""
    }

    function ZF() {
      return ZF = Object.assign ? Object.assign.bind() : function(FF) {
        for (var jF = 1; jF < arguments.length; jF++) {
          var pF = arguments[jF];
          for (var HF in pF) Object.prototype.hasOwnProperty.call(pF, HF) && (FF[HF] = pF[HF])
        }
        return FF
      }, ZF.apply(this, arguments)
    }

    function yF(FF) {
      var jF = FF.xAxisId,
        pF = (0, vF.p)(),
        KF = (0, vF.m)(),
        zF = (0, vF.y)(jF);
      return null == zF ? null : HF.createElement(WF.b, ZF({}, zF, {
        className: (0, oF.e)("recharts-".concat(zF.axisType, " ").concat(zF.axisType), zF.className),
        viewBox: {
          x: 0,
          y: 0,
          width: pF,
          height: KF
        },
        ticksGenerator: function(FF) {
          return (0, tF.U)(FF, !0)
        }
      }))
    }
    var JF = function(FF) {
      function jF() {
        return function(FF, jF) {
          if (!(FF instanceof jF)) throw new TypeError("Cannot call a class as a function")
        }(this, jF), CF(this, jF, arguments)
      }
      return function(FF, jF) {
        if ("function" !== typeof jF && null !== jF) throw new TypeError("Super expression must either be null or a function");
        FF.prototype = Object.create(jF && jF.prototype, {
          constructor: {
            value: FF,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(FF, "prototype", {
          writable: !1
        }), jF && iF(FF, jF)
      }(jF, FF), pF = jF, (oF = [{
        key: "render",
        value: function() {
          return HF.createElement(yF, this.props)
        }
      }]) && zF(pF.prototype, oF), vF && zF(pF, vF), Object.defineProperty(pF, "prototype", {
        writable: !1
      }), pF;
      var pF, oF, vF
    }(HF.Component);
    lF(JF, "displayName", "XAxis"), lF(JF, "defaultProps", {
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
  7678: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => JF
    });
    var HF = pF(51),
      oF = pF(6358),
      vF = pF(7609),
      WF = pF(7664),
      tF = pF(7416);

    function KF(FF) {
      return KF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, KF(FF)
    }

    function zF(FF, jF) {
      for (var pF = 0; pF < jF.length; pF++) {
        var HF = jF[pF];
        HF.enumerable = HF.enumerable || !1, HF.configurable = !0, "value" in HF && (HF.writable = !0), Object.defineProperty(FF, sF(HF.key), HF)
      }
    }

    function CF(FF, jF, pF) {
      return jF = gF(jF),
        function(FF, jF) {
          if (jF && ("object" === KF(jF) || "function" === typeof jF)) return jF;
          if (void 0 !== jF) throw new TypeError("Derived constructors may only return object or undefined");
          return function(FF) {
            if (void 0 === FF) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return FF
          }(FF)
        }(FF, qF() ? Reflect.construct(jF, pF || [], gF(FF).constructor) : jF.apply(FF, pF))
    }

    function qF() {
      try {
        var FF = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (FF) {}
      return (qF = function() {
        return !!FF
      })()
    }

    function gF(FF) {
      return gF = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(FF) {
        return FF.__proto__ || Object.getPrototypeOf(FF)
      }, gF(FF)
    }

    function iF(FF, jF) {
      return iF = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(FF, jF) {
        return FF.__proto__ = jF, FF
      }, iF(FF, jF)
    }

    function lF(FF, jF, pF) {
      return (jF = sF(jF)) in FF ? Object.defineProperty(FF, jF, {
        value: pF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[jF] = pF, FF
    }

    function sF(FF) {
      var jF = function(FF, jF) {
        if ("object" != KF(FF) || !FF) return FF;
        var pF = FF[Symbol.toPrimitive];
        if (void 0 !== pF) {
          var HF = pF.call(FF, jF || "default");
          if ("object" != KF(HF)) return HF;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === jF ? String : Number)(FF)
      }(FF, "string");
      return "symbol" == KF(jF) ? jF : jF + ""
    }

    function ZF() {
      return ZF = Object.assign ? Object.assign.bind() : function(FF) {
        for (var jF = 1; jF < arguments.length; jF++) {
          var pF = arguments[jF];
          for (var HF in pF) Object.prototype.hasOwnProperty.call(pF, HF) && (FF[HF] = pF[HF])
        }
        return FF
      }, ZF.apply(this, arguments)
    }
    var yF = function(FF) {
        var jF = FF.yAxisId,
          pF = (0, vF.p)(),
          KF = (0, vF.m)(),
          zF = (0, vF.B)(jF);
        return null == zF ? null : HF.createElement(WF.b, ZF({}, zF, {
          className: (0, oF.e)("recharts-".concat(zF.axisType, " ").concat(zF.axisType), zF.className),
          viewBox: {
            x: 0,
            y: 0,
            width: pF,
            height: KF
          },
          ticksGenerator: function(FF) {
            return (0, tF.U)(FF, !0)
          }
        }))
      },
      JF = function(FF) {
        function jF() {
          return function(FF, jF) {
            if (!(FF instanceof jF)) throw new TypeError("Cannot call a class as a function")
          }(this, jF), CF(this, jF, arguments)
        }
        return function(FF, jF) {
          if ("function" !== typeof jF && null !== jF) throw new TypeError("Super expression must either be null or a function");
          FF.prototype = Object.create(jF && jF.prototype, {
            constructor: {
              value: FF,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(FF, "prototype", {
            writable: !1
          }), jF && iF(FF, jF)
        }(jF, FF), pF = jF, (oF = [{
          key: "render",
          value: function() {
            return HF.createElement(yF, this.props)
          }
        }]) && zF(pF.prototype, oF), vF && zF(pF, vF), Object.defineProperty(pF, "prototype", {
          writable: !1
        }), pF;
        var pF, oF, vF
      }(HF.Component);
    lF(JF, "displayName", "YAxis"), lF(JF, "defaultProps", {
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
  7671: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => sF
    });
    var HF = pF(6535),
      oF = pF.n(HF),
      vF = pF(6436),
      WF = pF(7407),
      tF = pF(7269),
      KF = pF(7513);

    function zF(FF, jF, pF) {
      if (jF < 1) return [];
      if (1 === jF && void 0 === pF) return FF;
      for (var HF = [], oF = 0; oF < FF.length; oF += jF) {
        if (void 0 !== pF && !0 !== pF(FF[oF])) return;
        HF.push(FF[oF])
      }
      return HF
    }

    function CF(FF, jF, pF, HF, oF) {
      if (FF * jF < FF * HF || FF * jF > FF * oF) return !1;
      var vF = pF();
      return FF * (jF - FF * vF / 2 - HF) >= 0 && FF * (jF + FF * vF / 2 - oF) <= 0
    }

    function qF(FF) {
      return qF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, qF(FF)
    }

    function gF(FF, jF) {
      var pF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var HF = Object.getOwnPropertySymbols(FF);
        jF && (HF = HF.filter((function(jF) {
          return Object.getOwnPropertyDescriptor(FF, jF).enumerable
        }))), pF.push.apply(pF, HF)
      }
      return pF
    }

    function iF(FF) {
      for (var jF = 1; jF < arguments.length; jF++) {
        var pF = null != arguments[jF] ? arguments[jF] : {};
        jF % 2 ? gF(Object(pF), !0).forEach((function(jF) {
          lF(FF, jF, pF[jF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(pF)) : gF(Object(pF)).forEach((function(jF) {
          Object.defineProperty(FF, jF, Object.getOwnPropertyDescriptor(pF, jF))
        }))
      }
      return FF
    }

    function lF(FF, jF, pF) {
      return (jF = function(FF) {
        var jF = function(FF, jF) {
          if ("object" != qF(FF) || !FF) return FF;
          var pF = FF[Symbol.toPrimitive];
          if (void 0 !== pF) {
            var HF = pF.call(FF, jF || "default");
            if ("object" != qF(HF)) return HF;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === jF ? String : Number)(FF)
        }(FF, "string");
        return "symbol" == qF(jF) ? jF : jF + ""
      }(jF)) in FF ? Object.defineProperty(FF, jF, {
        value: pF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[jF] = pF, FF
    }

    function sF(FF, jF, pF) {
      var HF = FF.Mq,
        qF = FF.ticks,
        gF = FF.viewBox,
        lF = FF.minTickGap,
        sF = FF.orientation,
        ZF = FF.interval,
        yF = FF.tickFormatter,
        JF = FF.unit,
        RF = FF.angle;
      if (!qF || !qF.length || !HF) return [];
      if ((0, vF.A)(ZF) || tF.e.isSsr) return function(FF, jF) {
        return zF(FF, jF + 1)
      }(qF, "number" === typeof ZF && (0, vF.A)(ZF) ? ZF : 0);
      var DF = [],
        hF = "top" === sF || "bottom" === sF ? "width" : "height",
        bF = JF && "width" === hF ? (0, WF.e)(JF, {
          fontSize: jF,
          letterSpacing: pF
        }) : {
          width: 0,
          height: 0
        },
        OF = function(FF, HF) {
          var vF = oF()(yF) ? yF(FF.value, HF) : FF.value;
          return "width" === hF ? function(FF, jF, pF) {
            var HF = {
              width: FF.width + jF.width,
              height: FF.height + jF.height
            };
            return (0, KF.g)(HF, pF)
          }((0, WF.e)(vF, {
            fontSize: jF,
            letterSpacing: pF
          }), bF, RF) : (0, WF.e)(vF, {
            fontSize: jF,
            letterSpacing: pF
          })[hF]
        },
        YF = qF.length >= 2 ? (0, vF.G)(qF[1].coordinate - qF[0].coordinate) : 1,
        XF = function(FF, jF, pF) {
          var HF = "width" === pF,
            oF = FF.x,
            vF = FF.y,
            WF = FF.width,
            tF = FF.height;
          return 1 === jF ? {
            start: HF ? oF : vF,
            end: HF ? oF + WF : vF + tF
          } : {
            start: HF ? oF + WF : vF + tF,
            end: HF ? oF : vF
          }
        }(gF, YF, hF);
      return "equidistantPreserveStart" === ZF ? function(FF, jF, pF, HF, oF) {
        for (var vF, WF = (HF || []).slice(), tF = jF.start, KF = jF.end, qF = 0, gF = 1, iF = tF, lF = function() {
            var jF = null === HF || void 0 === HF ? void 0 : HF[qF];
            if (void 0 === jF) return {
              v: zF(HF, gF)
            };
            var vF, WF = qF,
              lF = function() {
                return void 0 === vF && (vF = pF(jF, WF)), vF
              },
              sF = jF.coordinate,
              ZF = 0 === qF || CF(FF, sF, lF, iF, KF);
            ZF || (qF = 0, iF = tF, gF += 1), ZF && (iF = sF + FF * (lF() / 2 + oF), qF += gF)
          }; gF <= WF.length;)
          if (vF = lF()) return vF.v;
        return []
      }(YF, XF, OF, qF, lF) : (DF = "preserveStart" === ZF || "preserveStartEnd" === ZF ? function(FF, jF, pF, HF, oF, vF) {
        var WF = (HF || []).slice(),
          tF = WF.length,
          KF = jF.start,
          zF = jF.end;
        if (vF) {
          var qF = HF[tF - 1],
            gF = pF(qF, tF - 1),
            lF = FF * (qF.coordinate + FF * gF / 2 - zF);
          WF[tF - 1] = qF = iF(iF({}, qF), {}, {
            tickCoord: lF > 0 ? qF.coordinate - lF * FF : qF.coordinate
          }), CF(FF, qF.tickCoord, (function() {
            return gF
          }), KF, zF) && (zF = qF.tickCoord - FF * (gF / 2 + oF), WF[tF - 1] = iF(iF({}, qF), {}, {
            isShow: !0
          }))
        }
        for (var sF = vF ? tF - 1 : tF, ZF = function(jF) {
            var HF, vF = WF[jF],
              tF = function() {
                return void 0 === HF && (HF = pF(vF, jF)), HF
              };
            if (0 === jF) {
              var qF = FF * (vF.coordinate - FF * tF() / 2 - KF);
              WF[jF] = vF = iF(iF({}, vF), {}, {
                tickCoord: qF < 0 ? vF.coordinate - qF * FF : vF.coordinate
              })
            } else WF[jF] = vF = iF(iF({}, vF), {}, {
              tickCoord: vF.coordinate
            });
            CF(FF, vF.tickCoord, tF, KF, zF) && (KF = vF.tickCoord + FF * (tF() / 2 + oF), WF[jF] = iF(iF({}, vF), {}, {
              isShow: !0
            }))
          }, yF = 0; yF < sF; yF++) ZF(yF);
        return WF
      }(YF, XF, OF, qF, lF, "preserveStartEnd" === ZF) : function(FF, jF, pF, HF, oF) {
        for (var vF = (HF || []).slice(), WF = vF.length, tF = jF.start, KF = jF.end, zF = function(jF) {
            var HF, zF = vF[jF],
              qF = function() {
                return void 0 === HF && (HF = pF(zF, jF)), HF
              };
            if (jF === WF - 1) {
              var gF = FF * (zF.coordinate + FF * qF() / 2 - KF);
              vF[jF] = zF = iF(iF({}, zF), {}, {
                tickCoord: gF > 0 ? zF.coordinate - gF * FF : zF.coordinate
              })
            } else vF[jF] = zF = iF(iF({}, zF), {}, {
              tickCoord: zF.coordinate
            });
            CF(FF, zF.tickCoord, qF, tF, KF) && (KF = zF.tickCoord - FF * (qF() / 2 + oF), vF[jF] = iF(iF({}, zF), {}, {
              isShow: !0
            }))
          }, qF = WF - 1; qF >= 0; qF--) zF(qF);
        return vF
      }(YF, XF, OF, qF, lF), DF.filter((function(FF) {
        return FF.isShow
      })))
    }
  },
  7692: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => KF
    });
    var HF = pF(6761),
      oF = pF(7548),
      vF = pF(7657),
      WF = pF(7678),
      tF = pF(7513),
      KF = (0, HF.d)({
        chartName: "BarChart",
        GraphicalChild: oF.d,
        defaultTooltipEventType: "axis",
        validateTooltipEventTypes: ["axis", "item"],
        axisComponents: [{
          axisType: "xAxis",
          AxisComp: vF.e
        }, {
          axisType: "yAxis",
          AxisComp: WF.c
        }],
        formatAxisMap: tF.f
      })
  },
  6755: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => oj
    });
    var HF = pF(6761),
      oF = pF(7644),
      vF = pF(7548),
      WF = pF(7651),
      tF = pF(51),
      KF = pF(7400),
      zF = pF(6710),
      CF = pF.n(zF),
      qF = pF(7468),
      gF = pF.n(qF),
      iF = pF(6535),
      lF = pF.n(iF),
      sF = pF(6358),
      ZF = pF(7253),
      yF = pF(7560),
      JF = pF(6723),
      RF = pF(7269);

    function DF(FF) {
      return DF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, DF(FF)
    }

    function hF(FF, jF) {
      for (var pF = 0; pF < jF.length; pF++) {
        var HF = jF[pF];
        HF.enumerable = HF.enumerable || !1, HF.configurable = !0, "value" in HF && (HF.writable = !0), Object.defineProperty(FF, mF(HF.key), HF)
      }
    }

    function bF(FF, jF, pF) {
      return jF = YF(jF),
        function(FF, jF) {
          if (jF && ("object" === DF(jF) || "function" === typeof jF)) return jF;
          if (void 0 !== jF) throw new TypeError("Derived constructors may only return object or undefined");
          return function(FF) {
            if (void 0 === FF) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return FF
          }(FF)
        }(FF, OF() ? Reflect.construct(jF, pF || [], YF(FF).constructor) : jF.apply(FF, pF))
    }

    function OF() {
      try {
        var FF = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (FF) {}
      return (OF = function() {
        return !!FF
      })()
    }

    function YF(FF) {
      return YF = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(FF) {
        return FF.__proto__ || Object.getPrototypeOf(FF)
      }, YF(FF)
    }

    function XF(FF, jF) {
      return XF = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(FF, jF) {
        return FF.__proto__ = jF, FF
      }, XF(FF, jF)
    }

    function QF(FF, jF, pF) {
      return (jF = mF(jF)) in FF ? Object.defineProperty(FF, jF, {
        value: pF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[jF] = pF, FF
    }

    function mF(FF) {
      var jF = function(FF, jF) {
        if ("object" != DF(FF) || !FF) return FF;
        var pF = FF[Symbol.toPrimitive];
        if (void 0 !== pF) {
          var HF = pF.call(FF, jF || "default");
          if ("object" != DF(HF)) return HF;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === jF ? String : Number)(FF)
      }(FF, "string");
      return "symbol" == DF(jF) ? jF : jF + ""
    }
    var IF = function(FF) {
      function jF() {
        return function(FF, jF) {
          if (!(FF instanceof jF)) throw new TypeError("Cannot call a class as a function")
        }(this, jF), bF(this, jF, arguments)
      }
      return function(FF, jF) {
        if ("function" !== typeof jF && null !== jF) throw new TypeError("Super expression must either be null or a function");
        FF.prototype = Object.create(jF && jF.prototype, {
          constructor: {
            value: FF,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(FF, "prototype", {
          writable: !1
        }), jF && XF(FF, jF)
      }(jF, FF), pF = jF, (HF = [{
        key: "render",
        value: function() {
          return null
        }
      }]) && hF(pF.prototype, HF), oF && hF(pF, oF), Object.defineProperty(pF, "prototype", {
        writable: !1
      }), pF;
      var pF, HF, oF
    }(tF.Component);
    QF(IF, "displayName", "ZAxis"), QF(IF, "defaultProps", {
      zAxisId: 0,
      range: [64, 64],
      scale: "auto",
      type: "number"
    });
    var MF = pF(7638),
      TF = pF(7476),
      LF = pF(7555),
      xF = pF(6436),
      fF = pF(7416),
      aF = pF(6752),
      VF = pF(7325),
      EF = pF(7568),
      dF = ["option", "isActive"];

    function nF() {
      return nF = Object.assign ? Object.assign.bind() : function(FF) {
        for (var jF = 1; jF < arguments.length; jF++) {
          var pF = arguments[jF];
          for (var HF in pF) Object.prototype.hasOwnProperty.call(pF, HF) && (FF[HF] = pF[HF])
        }
        return FF
      }, nF.apply(this, arguments)
    }

    function BF(FF, jF) {
      if (null == FF) return {};
      var pF, HF, oF = function(FF, jF) {
        if (null == FF) return {};
        var pF = {};
        for (var HF in FF)
          if (Object.prototype.hasOwnProperty.call(FF, HF)) {
            if (jF.indexOf(HF) >= 0) continue;
            pF[HF] = FF[HF]
          } return pF
      }(FF, jF);
      if (Object.getOwnPropertySymbols) {
        var vF = Object.getOwnPropertySymbols(FF);
        for (HF = 0; HF < vF.length; HF++) pF = vF[HF], jF.indexOf(pF) >= 0 || Object.prototype.propertyIsEnumerable.call(FF, pF) && (oF[pF] = FF[pF])
      }
      return oF
    }

    function AF(FF) {
      var jF = FF.option,
        pF = FF.isActive,
        HF = BF(FF, dF);
      return "string" === typeof jF ? tF.createElement(EF.e, nF({
        option: tF.createElement(VF.b, nF({
          type: jF
        }, HF)),
        isActive: pF,
        shapeType: "symbols"
      }, HF)) : tF.createElement(EF.e, nF({
        option: jF,
        isActive: pF,
        shapeType: "symbols"
      }, HF))
    }

    function UF(FF) {
      return UF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, UF(FF)
    }

    function eF() {
      return eF = Object.assign ? Object.assign.bind() : function(FF) {
        for (var jF = 1; jF < arguments.length; jF++) {
          var pF = arguments[jF];
          for (var HF in pF) Object.prototype.hasOwnProperty.call(pF, HF) && (FF[HF] = pF[HF])
        }
        return FF
      }, eF.apply(this, arguments)
    }

    function GF(FF, jF) {
      var pF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var HF = Object.getOwnPropertySymbols(FF);
        jF && (HF = HF.filter((function(jF) {
          return Object.getOwnPropertyDescriptor(FF, jF).enumerable
        }))), pF.push.apply(pF, HF)
      }
      return pF
    }

    function SF(FF) {
      for (var jF = 1; jF < arguments.length; jF++) {
        var pF = null != arguments[jF] ? arguments[jF] : {};
        jF % 2 ? GF(Object(pF), !0).forEach((function(jF) {
          PF(FF, jF, pF[jF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(pF)) : GF(Object(pF)).forEach((function(jF) {
          Object.defineProperty(FF, jF, Object.getOwnPropertyDescriptor(pF, jF))
        }))
      }
      return FF
    }

    function wF(FF, jF) {
      for (var pF = 0; pF < jF.length; pF++) {
        var HF = jF[pF];
        HF.enumerable = HF.enumerable || !1, HF.configurable = !0, "value" in HF && (HF.writable = !0), Object.defineProperty(FF, NF(HF.key), HF)
      }
    }

    function cF(FF, jF, pF) {
      return jF = rF(jF),
        function(FF, jF) {
          if (jF && ("object" === UF(jF) || "function" === typeof jF)) return jF;
          if (void 0 !== jF) throw new TypeError("Derived constructors may only return object or undefined");
          return function(FF) {
            if (void 0 === FF) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return FF
          }(FF)
        }(FF, uF() ? Reflect.construct(jF, pF || [], rF(FF).constructor) : jF.apply(FF, pF))
    }

    function uF() {
      try {
        var FF = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (FF) {}
      return (uF = function() {
        return !!FF
      })()
    }

    function rF(FF) {
      return rF = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(FF) {
        return FF.__proto__ || Object.getPrototypeOf(FF)
      }, rF(FF)
    }

    function kF(FF, jF) {
      return kF = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(FF, jF) {
        return FF.__proto__ = jF, FF
      }, kF(FF, jF)
    }

    function PF(FF, jF, pF) {
      return (jF = NF(jF)) in FF ? Object.defineProperty(FF, jF, {
        value: pF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[jF] = pF, FF
    }

    function NF(FF) {
      var jF = function(FF, jF) {
        if ("object" != UF(FF) || !FF) return FF;
        var pF = FF[Symbol.toPrimitive];
        if (void 0 !== pF) {
          var HF = pF.call(FF, jF || "default");
          if ("object" != UF(HF)) return HF;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === jF ? String : Number)(FF)
      }(FF, "string");
      return "symbol" == UF(jF) ? jF : jF + ""
    }
    var Fj = function(FF) {
      function jF() {
        var FF;
        ! function(FF, jF) {
          if (!(FF instanceof jF)) throw new TypeError("Cannot call a class as a function")
        }(this, jF);
        for (var pF = arguments.length, HF = new Array(pF), oF = 0; oF < pF; oF++) HF[oF] = arguments[oF];
        return PF(FF = cF(this, jF, [].concat(HF)), "state", {
          isAnimationFinished: !1
        }), PF(FF, "handleAnimationEnd", (function() {
          FF.setState({
            isAnimationFinished: !0
          })
        })), PF(FF, "handleAnimationStart", (function() {
          FF.setState({
            isAnimationFinished: !1
          })
        })), PF(FF, "id", (0, xF.J)("recharts-scatter-")), FF
      }
      return function(FF, jF) {
        if ("function" !== typeof jF && null !== jF) throw new TypeError("Super expression must either be null or a function");
        FF.prototype = Object.create(jF && jF.prototype, {
          constructor: {
            value: FF,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(FF, "prototype", {
          writable: !1
        }), jF && kF(FF, jF)
      }(jF, FF), pF = jF, HF = [{
        key: "renderSymbolsStatically",
        value: function(FF) {
          var jF = this,
            pF = this.props,
            HF = pF.shape,
            oF = pF.activeShape,
            vF = pF.activeIndex,
            WF = (0, JF.b)(this.props, !1);
          return FF.map((function(FF, pF) {
            var KF = vF === pF,
              zF = KF ? oF : HF,
              CF = SF(SF({}, WF), FF);
            return tF.createElement(ZF.b, eF({
              className: "recharts-scatter-symbol",
              key: "symbol-".concat(null === FF || void 0 === FF ? void 0 : FF.cx, "-").concat(null === FF || void 0 === FF ? void 0 : FF.cy, "-").concat(null === FF || void 0 === FF ? void 0 : FF.size, "-").concat(pF)
            }, (0, aF.n)(jF.props, FF, pF), {
              role: "img"
            }), tF.createElement(AF, eF({
              option: zF,
              isActive: KF,
              key: "symbol-".concat(pF)
            }, CF)))
          }))
        }
      }, {
        key: "renderSymbolsWithAnimation",
        value: function() {
          var FF = this,
            jF = this.props,
            pF = jF.points,
            HF = jF.isAnimationActive,
            oF = jF.animationBegin,
            vF = jF.animationDuration,
            WF = jF.animationEasing,
            zF = jF.animationId,
            CF = this.state.prevPoints;
          return tF.createElement(KF.e, {
            Dq: oF,
            duration: vF,
            isActive: HF,
            easing: WF,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "pie-".concat(zF),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(jF) {
            var HF = jF.t,
              oF = pF.map((function(FF, jF) {
                var pF = CF && CF[jF];
                if (pF) {
                  var oF = (0, xF.u)(pF.cx, FF.cx),
                    vF = (0, xF.u)(pF.cy, FF.cy),
                    WF = (0, xF.u)(pF.size, FF.size);
                  return SF(SF({}, FF), {}, {
                    cx: oF(HF),
                    cy: vF(HF),
                    size: WF(HF)
                  })
                }
                var tF = (0, xF.u)(0, FF.size);
                return SF(SF({}, FF), {}, {
                  size: tF(HF)
                })
              }));
            return tF.createElement(ZF.b, null, FF.renderSymbolsStatically(oF))
          }))
        }
      }, {
        key: "renderSymbols",
        value: function() {
          var FF = this.props,
            jF = FF.points,
            pF = FF.isAnimationActive,
            HF = this.state.prevPoints;
          return !(pF && jF && jF.length) || HF && gF()(HF, jF) ? this.renderSymbolsStatically(jF) : this.renderSymbolsWithAnimation()
        }
      }, {
        key: "renderErrorBar",
        value: function() {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var FF = this.props,
            jF = FF.points,
            pF = FF.xAxis,
            HF = FF.yAxis,
            oF = FF.children,
            vF = (0, JF.f)(oF, TF.e);
          return vF ? vF.map((function(FF, oF) {
            var vF = FF.props,
              WF = vF.direction,
              KF = vF.dataKey;
            return tF.cloneElement(FF, {
              key: "".concat(WF, "-").concat(KF, "-").concat(jF[oF]),
              data: jF,
              xAxis: pF,
              yAxis: HF,
              layout: "x" === WF ? "vertical" : "horizontal",
              dataPointFormatter: function(FF, jF) {
                return {
                  x: FF.cx,
                  y: FF.cy,
                  value: "x" === WF ? +FF.node.x : +FF.node.y,
                  errorVal: (0, fF.Z)(FF, jF)
                }
              }
            })
          })) : null
        }
      }, {
        key: "renderLine",
        value: function() {
          var FF, jF, pF = this.props,
            HF = pF.points,
            oF = pF.line,
            vF = pF.lineType,
            WF = pF.lineJointType,
            KF = (0, JF.b)(this.props, !1),
            zF = (0, JF.b)(oF, !1);
          if ("joint" === vF) FF = HF.map((function(FF) {
            return {
              x: FF.cx,
              y: FF.cy
            }
          }));
          else if ("fitting" === vF) {
            var CF = (0, xF.o)(HF),
              qF = CF.xmin,
              gF = CF.xmax,
              iF = CF.a,
              sF = CF.b,
              yF = function(FF) {
                return iF * FF + sF
              };
            FF = [{
              x: qF,
              y: yF(qF)
            }, {
              x: gF,
              y: yF(gF)
            }]
          }
          var RF = SF(SF(SF({}, KF), {}, {
            fill: "none",
            stroke: KF && KF.fill
          }, zF), {}, {
            points: FF
          });
          return jF = tF.isValidElement(oF) ? tF.cloneElement(oF, RF) : lF()(oF) ? oF(RF) : tF.createElement(MF.c, eF({}, RF, {
            type: WF
          })), tF.createElement(ZF.b, {
            className: "recharts-scatter-line",
            key: "recharts-scatter-line"
          }, jF)
        }
      }, {
        key: "render",
        value: function() {
          var FF = this.props,
            jF = FF.hide,
            pF = FF.points,
            HF = FF.line,
            oF = FF.className,
            vF = FF.xAxis,
            WF = FF.yAxis,
            KF = FF.left,
            zF = FF.top,
            qF = FF.width,
            gF = FF.height,
            iF = FF.id,
            lF = FF.isAnimationActive;
          if (jF || !pF || !pF.length) return null;
          var JF = this.state.isAnimationFinished,
            RF = (0, sF.e)("recharts-scatter", oF),
            DF = vF && vF.allowDataOverflow,
            hF = WF && WF.allowDataOverflow,
            bF = DF || hF,
            OF = CF()(iF) ? this.id : iF;
          return tF.createElement(ZF.b, {
            className: RF,
            clipPath: bF ? "url(#clipPath-".concat(OF, ")") : null
          }, DF || hF ? tF.createElement("defs", null, tF.createElement("clipPath", {
            id: "clipPath-".concat(OF)
          }, tF.createElement("rect", {
            x: DF ? KF : KF - qF / 2,
            y: hF ? zF : zF - gF / 2,
            width: DF ? qF : 2 * qF,
            height: hF ? gF : 2 * gF
          }))) : null, HF && this.renderLine(), this.renderErrorBar(), tF.createElement(ZF.b, {
            key: "recharts-scatter-symbols"
          }, this.renderSymbols()), (!lF || JF) && yF.b.renderCallByParent(this.props, pF))
        }
      }], oF = [{
        key: "getDerivedStateFromProps",
        value: function(FF, jF) {
          return FF.animationId !== jF.prevAnimationId ? {
            prevAnimationId: FF.animationId,
            curPoints: FF.points,
            prevPoints: jF.curPoints
          } : FF.points !== jF.curPoints ? {
            curPoints: FF.points
          } : null
        }
      }], HF && wF(pF.prototype, HF), oF && wF(pF, oF), Object.defineProperty(pF, "prototype", {
        writable: !1
      }), pF;
      var pF, HF, oF
    }(tF.PureComponent);
    PF(Fj, "displayName", "Scatter"), PF(Fj, "defaultProps", {
      xAxisId: 0,
      yAxisId: 0,
      zAxisId: 0,
      legendType: "circle",
      lineType: "joint",
      lineJointType: "linear",
      data: [],
      shape: "circle",
      hide: !1,
      isAnimationActive: !RF.e.isSsr,
      animationBegin: 0,
      animationDuration: 400,
      animationEasing: "linear"
    }), PF(Fj, "getComposedData", (function(FF) {
      var jF = FF.xAxis,
        pF = FF.yAxis,
        HF = FF.zAxis,
        oF = FF.item,
        vF = FF.displayedData,
        WF = FF.xAxisTicks,
        tF = FF.yAxisTicks,
        KF = FF.offset,
        zF = oF.props.tooltipType,
        qF = (0, JF.f)(oF.props.children, LF.b),
        gF = CF()(jF.dataKey) ? oF.props.dataKey : jF.dataKey,
        iF = CF()(pF.dataKey) ? oF.props.dataKey : pF.dataKey,
        lF = HF && HF.dataKey,
        sF = HF ? HF.range : IF.defaultProps.range,
        ZF = sF && sF[0],
        yF = jF.scale.bandwidth ? jF.scale.bandwidth() : 0,
        RF = pF.scale.bandwidth ? pF.scale.bandwidth() : 0,
        DF = vF.map((function(FF, vF) {
          var KF = (0, fF.Z)(FF, gF),
            sF = (0, fF.Z)(FF, iF),
            JF = !CF()(lF) && (0, fF.Z)(FF, lF) || "-",
            DF = [{
              name: CF()(jF.dataKey) ? oF.props.name : jF.name || jF.dataKey,
              unit: jF.unit || "",
              value: KF,
              payload: FF,
              dataKey: gF,
              type: zF
            }, {
              name: CF()(pF.dataKey) ? oF.props.name : pF.name || pF.dataKey,
              unit: pF.unit || "",
              value: sF,
              payload: FF,
              dataKey: iF,
              type: zF
            }];
          "-" !== JF && DF.push({
            name: HF.name || HF.dataKey,
            unit: HF.unit || "",
            value: JF,
            payload: FF,
            dataKey: lF,
            type: zF
          });
          var hF = (0, fF.z)({
              axis: jF,
              ticks: WF,
              bandSize: yF,
              entry: FF,
              index: vF,
              dataKey: gF
            }),
            bF = (0, fF.z)({
              axis: pF,
              ticks: tF,
              bandSize: RF,
              entry: FF,
              index: vF,
              dataKey: iF
            }),
            OF = "-" !== JF ? HF.scale(JF) : ZF,
            YF = Math.sqrt(Math.max(OF, 0) / Math.PI);
          return SF(SF({}, FF), {}, {
            cx: hF,
            cy: bF,
            x: hF - YF,
            y: bF - YF,
            xAxis: jF,
            yAxis: pF,
            zAxis: HF,
            width: 2 * YF,
            height: 2 * YF,
            size: OF,
            node: {
              x: KF,
              y: sF,
              z: JF
            },
            tooltipPayload: DF,
            tooltipPosition: {
              x: hF,
              y: bF
            },
            payload: FF
          }, qF && qF[vF] && qF[vF].props)
        }));
      return SF({
        points: DF
      }, KF)
    }));
    var jj = pF(7657),
      pj = pF(7678),
      Hj = pF(7513),
      oj = (0, HF.d)({
        chartName: "ComposedChart",
        GraphicalChild: [WF.c, oF.d, vF.d, Fj],
        axisComponents: [{
          axisType: "xAxis",
          AxisComp: jj.e
        }, {
          axisType: "yAxis",
          AxisComp: pj.c
        }, {
          axisType: "zAxis",
          AxisComp: IF
        }],
        formatAxisMap: Hj.f
      })
  },
  6761: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => np
    });
    var HF = pF(51),
      oF = pF(6710),
      vF = pF.n(oF),
      WF = pF(6535),
      tF = pF.n(WF),
      KF = pF(6763),
      zF = pF.n(KF),
      CF = pF(6456),
      qF = pF.n(CF),
      gF = pF(6812),
      iF = pF.n(gF),
      lF = pF(6365),
      sF = pF.n(lF),
      ZF = pF(6358),
      yF = pF(7241),
      JF = pF(7245),
      RF = pF(7253),
      DF = pF(7262),
      hF = pF(7322),
      bF = pF(7393),
      OF = pF(7396),
      YF = pF(6723),
      XF = pF(7424),
      QF = pF(7405),
      mF = pF(7416),
      IF = pF(6436);

    function MF(FF) {
      return MF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, MF(FF)
    }

    function TF(FF, jF) {
      var pF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var HF = Object.getOwnPropertySymbols(FF);
        jF && (HF = HF.filter((function(jF) {
          return Object.getOwnPropertyDescriptor(FF, jF).enumerable
        }))), pF.push.apply(pF, HF)
      }
      return pF
    }

    function LF(FF) {
      for (var jF = 1; jF < arguments.length; jF++) {
        var pF = null != arguments[jF] ? arguments[jF] : {};
        jF % 2 ? TF(Object(pF), !0).forEach((function(jF) {
          xF(FF, jF, pF[jF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(pF)) : TF(Object(pF)).forEach((function(jF) {
          Object.defineProperty(FF, jF, Object.getOwnPropertyDescriptor(pF, jF))
        }))
      }
      return FF
    }

    function xF(FF, jF, pF) {
      return (jF = function(FF) {
        var jF = function(FF, jF) {
          if ("object" != MF(FF) || !FF) return FF;
          var pF = FF[Symbol.toPrimitive];
          if (void 0 !== pF) {
            var HF = pF.call(FF, jF || "default");
            if ("object" != MF(HF)) return HF;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === jF ? String : Number)(FF)
        }(FF, "string");
        return "symbol" == MF(jF) ? jF : jF + ""
      }(jF)) in FF ? Object.defineProperty(FF, jF, {
        value: pF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[jF] = pF, FF
    }
    var fF = ["Webkit", "Moz", "O", "ms"];

    function aF(FF) {
      return aF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, aF(FF)
    }

    function VF() {
      return VF = Object.assign ? Object.assign.bind() : function(FF) {
        for (var jF = 1; jF < arguments.length; jF++) {
          var pF = arguments[jF];
          for (var HF in pF) Object.prototype.hasOwnProperty.call(pF, HF) && (FF[HF] = pF[HF])
        }
        return FF
      }, VF.apply(this, arguments)
    }

    function EF(FF, jF) {
      var pF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var HF = Object.getOwnPropertySymbols(FF);
        jF && (HF = HF.filter((function(jF) {
          return Object.getOwnPropertyDescriptor(FF, jF).enumerable
        }))), pF.push.apply(pF, HF)
      }
      return pF
    }

    function dF(FF) {
      for (var jF = 1; jF < arguments.length; jF++) {
        var pF = null != arguments[jF] ? arguments[jF] : {};
        jF % 2 ? EF(Object(pF), !0).forEach((function(jF) {
          GF(FF, jF, pF[jF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(pF)) : EF(Object(pF)).forEach((function(jF) {
          Object.defineProperty(FF, jF, Object.getOwnPropertyDescriptor(pF, jF))
        }))
      }
      return FF
    }

    function nF(FF, jF) {
      for (var pF = 0; pF < jF.length; pF++) {
        var HF = jF[pF];
        HF.enumerable = HF.enumerable || !1, HF.configurable = !0, "value" in HF && (HF.writable = !0), Object.defineProperty(FF, SF(HF.key), HF)
      }
    }

    function BF(FF, jF, pF) {
      return jF = UF(jF),
        function(FF, jF) {
          if (jF && ("object" === aF(jF) || "function" === typeof jF)) return jF;
          if (void 0 !== jF) throw new TypeError("Derived constructors may only return object or undefined");
          return function(FF) {
            if (void 0 === FF) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return FF
          }(FF)
        }(FF, AF() ? Reflect.construct(jF, pF || [], UF(FF).constructor) : jF.apply(FF, pF))
    }

    function AF() {
      try {
        var FF = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (FF) {}
      return (AF = function() {
        return !!FF
      })()
    }

    function UF(FF) {
      return UF = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(FF) {
        return FF.__proto__ || Object.getPrototypeOf(FF)
      }, UF(FF)
    }

    function eF(FF, jF) {
      return eF = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(FF, jF) {
        return FF.__proto__ = jF, FF
      }, eF(FF, jF)
    }

    function GF(FF, jF, pF) {
      return (jF = SF(jF)) in FF ? Object.defineProperty(FF, jF, {
        value: pF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[jF] = pF, FF
    }

    function SF(FF) {
      var jF = function(FF, jF) {
        if ("object" != aF(FF) || !FF) return FF;
        var pF = FF[Symbol.toPrimitive];
        if (void 0 !== pF) {
          var HF = pF.call(FF, jF || "default");
          if ("object" != aF(HF)) return HF;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === jF ? String : Number)(FF)
      }(FF, "string");
      return "symbol" == aF(jF) ? jF : jF + ""
    }
    var wF = function(FF) {
        return FF.changedTouches && !!FF.changedTouches.length
      },
      cF = function(FF) {
        function jF(FF) {
          var pF;
          return function(FF, jF) {
            if (!(FF instanceof jF)) throw new TypeError("Cannot call a class as a function")
          }(this, jF), GF(pF = BF(this, jF, [FF]), "handleDrag", (function(FF) {
            pF.leaveTimer && (clearTimeout(pF.leaveTimer), pF.leaveTimer = null), pF.state.isTravellerMoving ? pF.handleTravellerMove(FF) : pF.state.isSlideMoving && pF.handleSlideDrag(FF)
          })), GF(pF, "handleTouchMove", (function(FF) {
            null != FF.changedTouches && FF.changedTouches.length > 0 && pF.handleDrag(FF.changedTouches[0])
          })), GF(pF, "handleDragEnd", (function() {
            pF.setState({
              isTravellerMoving: !1,
              isSlideMoving: !1
            }, (function() {
              var FF = pF.props,
                jF = FF.endIndex,
                HF = FF.onDragEnd,
                oF = FF.startIndex;
              null === HF || void 0 === HF || HF({
                endIndex: jF,
                startIndex: oF
              })
            })), pF.detachDragEndListener()
          })), GF(pF, "handleLeaveWrapper", (function() {
            (pF.state.isTravellerMoving || pF.state.isSlideMoving) && (pF.leaveTimer = window.setTimeout(pF.handleDragEnd, pF.props.leaveTimeOut))
          })), GF(pF, "handleEnterSlideOrTraveller", (function() {
            pF.setState({
              isTextActive: !0
            })
          })), GF(pF, "handleLeaveSlideOrTraveller", (function() {
            pF.setState({
              isTextActive: !1
            })
          })), GF(pF, "handleSlideDragStart", (function(FF) {
            var jF = wF(FF) ? FF.changedTouches[0] : FF;
            pF.setState({
              isTravellerMoving: !1,
              isSlideMoving: !0,
              slideMoveStartX: jF.pageX
            }), pF.attachDragEndListener()
          })), pF.travellerDragStartHandlers = {
            startX: pF.handleTravellerDragStart.bind(pF, "startX"),
            endX: pF.handleTravellerDragStart.bind(pF, "endX")
          }, pF.state = {}, pF
        }
        return function(FF, jF) {
          if ("function" !== typeof jF && null !== jF) throw new TypeError("Super expression must either be null or a function");
          FF.prototype = Object.create(jF && jF.prototype, {
            constructor: {
              value: FF,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(FF, "prototype", {
            writable: !1
          }), jF && eF(FF, jF)
        }(jF, FF), pF = jF, oF = [{
          key: "componentWillUnmount",
          value: function() {
            this.leaveTimer && (clearTimeout(this.leaveTimer), this.leaveTimer = null), this.detachDragEndListener()
          }
        }, {
          key: "getIndex",
          value: function(FF) {
            var pF = FF.startX,
              HF = FF.endX,
              oF = this.state.scaleValues,
              vF = this.props,
              WF = vF.gap,
              tF = vF.data.length - 1,
              KF = Math.min(pF, HF),
              zF = Math.max(pF, HF),
              CF = jF.getIndexInRange(oF, KF),
              qF = jF.getIndexInRange(oF, zF);
            return {
              startIndex: CF - CF % WF,
              endIndex: qF === tF ? tF : qF - qF % WF
            }
          }
        }, {
          key: "getTextOfTick",
          value: function(FF) {
            var jF = this.props,
              pF = jF.data,
              HF = jF.tickFormatter,
              oF = jF.dataKey,
              vF = (0, mF.Z)(pF[FF], oF, FF);
            return tF()(HF) ? HF(vF, FF) : vF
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
          value: function(FF) {
            var jF = this.state,
              pF = jF.slideMoveStartX,
              HF = jF.startX,
              oF = jF.endX,
              vF = this.props,
              WF = vF.x,
              tF = vF.width,
              KF = vF.travellerWidth,
              zF = vF.startIndex,
              CF = vF.endIndex,
              qF = vF.onChange,
              gF = FF.pageX - pF;
            gF > 0 ? gF = Math.min(gF, WF + tF - KF - oF, WF + tF - KF - HF) : gF < 0 && (gF = Math.max(gF, WF - HF, WF - oF));
            var iF = this.getIndex({
              startX: HF + gF,
              endX: oF + gF
            });
            iF.startIndex === zF && iF.endIndex === CF || !qF || qF(iF), this.setState({
              startX: HF + gF,
              endX: oF + gF,
              slideMoveStartX: FF.pageX
            })
          }
        }, {
          key: "handleTravellerDragStart",
          value: function(FF, jF) {
            var pF = wF(jF) ? jF.changedTouches[0] : jF;
            this.setState({
              isSlideMoving: !1,
              isTravellerMoving: !0,
              movingTravellerId: FF,
              brushMoveStartX: pF.pageX
            }), this.attachDragEndListener()
          }
        }, {
          key: "handleTravellerMove",
          value: function(FF) {
            var jF = this.state,
              pF = jF.brushMoveStartX,
              HF = jF.movingTravellerId,
              oF = jF.endX,
              vF = jF.startX,
              WF = this.state[HF],
              tF = this.props,
              KF = tF.x,
              zF = tF.width,
              CF = tF.travellerWidth,
              qF = tF.onChange,
              gF = tF.gap,
              iF = tF.data,
              lF = {
                startX: this.state.startX,
                endX: this.state.endX
              },
              sF = FF.pageX - pF;
            sF > 0 ? sF = Math.min(sF, KF + zF - CF - WF) : sF < 0 && (sF = Math.max(sF, KF - WF)), lF[HF] = WF + sF;
            var ZF = this.getIndex(lF),
              yF = ZF.startIndex,
              JF = ZF.endIndex;
            this.setState(GF(GF({}, HF, WF + sF), "brushMoveStartX", FF.pageX), (function() {
              qF && function() {
                var FF = iF.length - 1;
                return "startX" === HF && (oF > vF ? yF % gF === 0 : JF % gF === 0) || oF < vF && JF === FF || "endX" === HF && (oF > vF ? JF % gF === 0 : yF % gF === 0) || oF > vF && JF === FF
              }() && qF(ZF)
            }))
          }
        }, {
          key: "handleTravellerMoveKeyboard",
          value: function(FF, jF) {
            var pF = this,
              HF = this.state,
              oF = HF.scaleValues,
              vF = HF.startX,
              WF = HF.endX,
              tF = this.state[jF],
              KF = oF.indexOf(tF);
            if (-1 !== KF) {
              var zF = KF + FF;
              if (!(-1 === zF || zF >= oF.length)) {
                var CF = oF[zF];
                "startX" === jF && CF >= WF || "endX" === jF && CF <= vF || this.setState(GF({}, jF, CF), (function() {
                  pF.props.onChange(pF.getIndex({
                    startX: pF.state.startX,
                    endX: pF.state.endX
                  }))
                }))
              }
            }
          }
        }, {
          key: "renderBackground",
          value: function() {
            var FF = this.props,
              jF = FF.x,
              pF = FF.y,
              oF = FF.width,
              vF = FF.height,
              WF = FF.fill,
              tF = FF.stroke;
            return HF.createElement("rect", {
              stroke: tF,
              fill: WF,
              x: jF,
              y: pF,
              width: oF,
              height: vF
            })
          }
        }, {
          key: "renderPanorama",
          value: function() {
            var FF = this.props,
              jF = FF.x,
              pF = FF.y,
              oF = FF.width,
              vF = FF.height,
              WF = FF.data,
              tF = FF.children,
              KF = FF.padding,
              zF = HF.Children.only(tF);
            return zF ? HF.cloneElement(zF, {
              x: jF,
              y: pF,
              width: oF,
              height: vF,
              margin: KF,
              compact: !0,
              data: WF
            }) : null
          }
        }, {
          key: "renderTravellerLayer",
          value: function(FF, pF) {
            var oF, vF, WF = this,
              tF = this.props,
              KF = tF.y,
              zF = tF.travellerWidth,
              CF = tF.height,
              qF = tF.traveller,
              gF = tF.ariaLabel,
              iF = tF.data,
              lF = tF.startIndex,
              sF = tF.endIndex,
              ZF = Math.max(FF, this.props.x),
              yF = dF(dF({}, (0, YF.b)(this.props, !1)), {}, {
                x: ZF,
                y: KF,
                width: zF,
                height: CF
              }),
              JF = gF || "Min value: ".concat(null === (oF = iF[lF]) || void 0 === oF ? void 0 : oF.name, ", Max value: ").concat(null === (vF = iF[sF]) || void 0 === vF ? void 0 : vF.name);
            return HF.createElement(RF.b, {
              tabIndex: 0,
              role: "slider",
              "aria-label": JF,
              "aria-valuenow": FF,
              className: "recharts-brush-traveller",
              onMouseEnter: this.handleEnterSlideOrTraveller,
              onMouseLeave: this.handleLeaveSlideOrTraveller,
              onMouseDown: this.travellerDragStartHandlers[pF],
              onTouchStart: this.travellerDragStartHandlers[pF],
              onKeyDown: function(FF) {
                ["ArrowLeft", "ArrowRight"].includes(FF.key) && (FF.preventDefault(), FF.stopPropagation(), WF.handleTravellerMoveKeyboard("ArrowRight" === FF.key ? 1 : -1, pF))
              },
              onFocus: function() {
                WF.setState({
                  isTravellerFocused: !0
                })
              },
              onBlur: function() {
                WF.setState({
                  isTravellerFocused: !1
                })
              },
              style: {
                cursor: "col-resize"
              }
            }, jF.renderTraveller(qF, yF))
          }
        }, {
          key: "renderSlide",
          value: function(FF, jF) {
            var pF = this.props,
              oF = pF.y,
              vF = pF.height,
              WF = pF.stroke,
              tF = pF.travellerWidth,
              KF = Math.min(FF, jF) + tF,
              zF = Math.max(Math.abs(jF - FF) - tF, 0);
            return HF.createElement("rect", {
              className: "recharts-brush-slide",
              onMouseEnter: this.handleEnterSlideOrTraveller,
              onMouseLeave: this.handleLeaveSlideOrTraveller,
              onMouseDown: this.handleSlideDragStart,
              onTouchStart: this.handleSlideDragStart,
              style: {
                cursor: "move"
              },
              stroke: "none",
              fill: WF,
              fillOpacity: .2,
              x: KF,
              y: oF,
              width: zF,
              height: vF
            })
          }
        }, {
          key: "renderText",
          value: function() {
            var FF = this.props,
              jF = FF.startIndex,
              pF = FF.endIndex,
              oF = FF.y,
              vF = FF.height,
              WF = FF.travellerWidth,
              tF = FF.stroke,
              KF = this.state,
              zF = KF.startX,
              CF = KF.endX,
              qF = {
                pointerEvents: "none",
                fill: tF
              };
            return HF.createElement(RF.b, {
              className: "recharts-brush-texts"
            }, HF.createElement(QF.b, VF({
              textAnchor: "end",
              verticalAnchor: "middle",
              x: Math.min(zF, CF) - 5,
              y: oF + vF / 2
            }, qF), this.getTextOfTick(jF)), HF.createElement(QF.b, VF({
              textAnchor: "start",
              verticalAnchor: "middle",
              x: Math.max(zF, CF) + WF + 5,
              y: oF + vF / 2
            }, qF), this.getTextOfTick(pF)))
          }
        }, {
          key: "render",
          value: function() {
            var FF = this.props,
              jF = FF.data,
              pF = FF.className,
              oF = FF.children,
              vF = FF.x,
              WF = FF.y,
              tF = FF.width,
              KF = FF.height,
              zF = FF.alwaysShowText,
              CF = this.state,
              qF = CF.startX,
              gF = CF.endX,
              iF = CF.isTextActive,
              lF = CF.isSlideMoving,
              sF = CF.isTravellerMoving,
              yF = CF.isTravellerFocused;
            if (!jF || !jF.length || !(0, IF.A)(vF) || !(0, IF.A)(WF) || !(0, IF.A)(tF) || !(0, IF.A)(KF) || tF <= 0 || KF <= 0) return null;
            var JF = (0, ZF.e)("recharts-brush", pF),
              DF = 1 === HF.Children.count(oF),
              hF = function(FF, jF) {
                if (!FF) return null;
                var pF = FF.replace(/(\w)/, (function(FF) {
                    return FF.toUpperCase()
                  })),
                  HF = fF.reduce((function(FF, HF) {
                    return LF(LF({}, FF), {}, xF({}, HF + pF, jF))
                  }), {});
                return HF[FF] = jF, HF
              }("userSelect", "none");
            return HF.createElement(RF.b, {
              className: JF,
              onMouseLeave: this.handleLeaveWrapper,
              onTouchMove: this.handleTouchMove,
              style: hF
            }, this.renderBackground(), DF && this.renderPanorama(), this.renderSlide(qF, gF), this.renderTravellerLayer(qF, "startX"), this.renderTravellerLayer(gF, "endX"), (iF || lF || sF || yF || zF) && this.renderText())
          }
        }], vF = [{
          key: "renderDefaultTraveller",
          value: function(FF) {
            var jF = FF.x,
              pF = FF.y,
              oF = FF.width,
              vF = FF.height,
              WF = FF.stroke,
              tF = Math.floor(pF + vF / 2) - 1;
            return HF.createElement(HF.Fragment, null, HF.createElement("rect", {
              x: jF,
              y: pF,
              width: oF,
              height: vF,
              fill: WF,
              stroke: "none"
            }), HF.createElement("line", {
              x1: jF + 1,
              y1: tF,
              x2: jF + oF - 1,
              y2: tF,
              fill: "none",
              stroke: "#fff"
            }), HF.createElement("line", {
              x1: jF + 1,
              y1: tF + 2,
              x2: jF + oF - 1,
              y2: tF + 2,
              fill: "none",
              stroke: "#fff"
            }))
          }
        }, {
          key: "renderTraveller",
          value: function(FF, pF) {
            return HF.isValidElement(FF) ? HF.cloneElement(FF, pF) : tF()(FF) ? FF(pF) : jF.renderDefaultTraveller(pF)
          }
        }, {
          key: "getDerivedStateFromProps",
          value: function(FF, jF) {
            var pF = FF.data,
              HF = FF.width,
              oF = FF.x,
              vF = FF.travellerWidth,
              WF = FF.updateId,
              tF = FF.startIndex,
              KF = FF.endIndex;
            if (pF !== jF.prevData || WF !== jF.prevUpdateId) return dF({
              prevData: pF,
              prevTravellerWidth: vF,
              prevUpdateId: WF,
              prevX: oF,
              prevWidth: HF
            }, pF && pF.length ? function(FF) {
              var jF = FF.data,
                pF = FF.startIndex,
                HF = FF.endIndex,
                oF = FF.x,
                vF = FF.width,
                WF = FF.travellerWidth;
              if (!jF || !jF.length) return {};
              var tF = jF.length,
                KF = (0, XF.g)().domain(zF()(0, tF)).range([oF, oF + vF - WF]),
                CF = KF.domain().map((function(FF) {
                  return KF(FF)
                }));
              return {
                isTextActive: !1,
                isSlideMoving: !1,
                isTravellerMoving: !1,
                isTravellerFocused: !1,
                startX: KF(pF),
                endX: KF(HF),
                scale: KF,
                scaleValues: CF
              }
            }({
              data: pF,
              width: HF,
              x: oF,
              travellerWidth: vF,
              startIndex: tF,
              endIndex: KF
            }) : {
              scale: null,
              scaleValues: null
            });
            if (jF.scale && (HF !== jF.prevWidth || oF !== jF.prevX || vF !== jF.prevTravellerWidth)) {
              jF.scale.range([oF, oF + HF - vF]);
              var CF = jF.scale.domain().map((function(FF) {
                return jF.scale(FF)
              }));
              return {
                prevData: pF,
                prevTravellerWidth: vF,
                prevUpdateId: WF,
                prevX: oF,
                prevWidth: HF,
                startX: jF.scale(FF.startIndex),
                endX: jF.scale(FF.endIndex),
                scaleValues: CF
              }
            }
            return null
          }
        }, {
          key: "getIndexInRange",
          value: function(FF, jF) {
            for (var pF = 0, HF = FF.length - 1; HF - pF > 1;) {
              var oF = Math.floor((pF + HF) / 2);
              FF[oF] > jF ? HF = oF : pF = oF
            }
            return jF >= FF[HF] ? HF : pF
          }
        }], oF && nF(pF.prototype, oF), vF && nF(pF, vF), Object.defineProperty(pF, "prototype", {
          writable: !1
        }), pF;
        var pF, oF, vF
      }(HF.PureComponent);
    GF(cF, "displayName", "Brush"), GF(cF, "defaultProps", {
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
    var uF = pF(7407),
      rF = pF(7479),
      kF = pF(7496),
      PF = pF(7508),
      NF = pF(7513),
      Fj = pF(6718);

    function jj() {
      return jj = Object.assign ? Object.assign.bind() : function(FF) {
        for (var jF = 1; jF < arguments.length; jF++) {
          var pF = arguments[jF];
          for (var HF in pF) Object.prototype.hasOwnProperty.call(pF, HF) && (FF[HF] = pF[HF])
        }
        return FF
      }, jj.apply(this, arguments)
    }

    function pj(FF) {
      return pj = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, pj(FF)
    }

    function Hj(FF, jF) {
      var pF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var HF = Object.getOwnPropertySymbols(FF);
        jF && (HF = HF.filter((function(jF) {
          return Object.getOwnPropertyDescriptor(FF, jF).enumerable
        }))), pF.push.apply(pF, HF)
      }
      return pF
    }

    function oj(FF) {
      for (var jF = 1; jF < arguments.length; jF++) {
        var pF = null != arguments[jF] ? arguments[jF] : {};
        jF % 2 ? Hj(Object(pF), !0).forEach((function(jF) {
          Cj(FF, jF, pF[jF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(pF)) : Hj(Object(pF)).forEach((function(jF) {
          Object.defineProperty(FF, jF, Object.getOwnPropertyDescriptor(pF, jF))
        }))
      }
      return FF
    }

    function vj(FF, jF) {
      for (var pF = 0; pF < jF.length; pF++) {
        var HF = jF[pF];
        HF.enumerable = HF.enumerable || !1, HF.configurable = !0, "value" in HF && (HF.writable = !0), Object.defineProperty(FF, qj(HF.key), HF)
      }
    }

    function Wj(FF, jF, pF) {
      return jF = Kj(jF),
        function(FF, jF) {
          if (jF && ("object" === pj(jF) || "function" === typeof jF)) return jF;
          if (void 0 !== jF) throw new TypeError("Derived constructors may only return object or undefined");
          return function(FF) {
            if (void 0 === FF) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return FF
          }(FF)
        }(FF, tj() ? Reflect.construct(jF, pF || [], Kj(FF).constructor) : jF.apply(FF, pF))
    }

    function tj() {
      try {
        var FF = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (FF) {}
      return (tj = function() {
        return !!FF
      })()
    }

    function Kj(FF) {
      return Kj = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(FF) {
        return FF.__proto__ || Object.getPrototypeOf(FF)
      }, Kj(FF)
    }

    function zj(FF, jF) {
      return zj = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(FF, jF) {
        return FF.__proto__ = jF, FF
      }, zj(FF, jF)
    }

    function Cj(FF, jF, pF) {
      return (jF = qj(jF)) in FF ? Object.defineProperty(FF, jF, {
        value: pF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[jF] = pF, FF
    }

    function qj(FF) {
      var jF = function(FF, jF) {
        if ("object" != pj(FF) || !FF) return FF;
        var pF = FF[Symbol.toPrimitive];
        if (void 0 !== pF) {
          var HF = pF.call(FF, jF || "default");
          if ("object" != pj(HF)) return HF;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === jF ? String : Number)(FF)
      }(FF, "string");
      return "symbol" == pj(jF) ? jF : jF + ""
    }
    var gj = function(FF) {
      function jF() {
        return function(FF, jF) {
          if (!(FF instanceof jF)) throw new TypeError("Cannot call a class as a function")
        }(this, jF), Wj(this, jF, arguments)
      }
      return function(FF, jF) {
        if ("function" !== typeof jF && null !== jF) throw new TypeError("Super expression must either be null or a function");
        FF.prototype = Object.create(jF && jF.prototype, {
          constructor: {
            value: FF,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(FF, "prototype", {
          writable: !1
        }), jF && zj(FF, jF)
      }(jF, FF), pF = jF, (oF = [{
        key: "render",
        value: function() {
          var FF = this.props,
            pF = FF.x,
            oF = FF.y,
            vF = FF.r,
            WF = FF.alwaysShow,
            tF = FF.clipPathId,
            KF = (0, IF.z)(pF),
            zF = (0, IF.z)(oF);
          if ((0, Fj.c)(void 0 === WF, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.'), !KF || !zF) return null;
          var CF = function(FF) {
            var jF = FF.x,
              pF = FF.y,
              HF = FF.xAxis,
              oF = FF.yAxis,
              vF = (0, NF.c)({
                x: HF.scale,
                y: oF.scale
              }),
              WF = vF.apply({
                x: jF,
                y: pF
              }, {
                bandAware: !0
              });
            return (0, PF.c)(FF, "discard") && !vF.isInRange(WF) ? null : WF
          }(this.props);
          if (!CF) return null;
          var qF = CF.x,
            gF = CF.y,
            iF = this.props,
            lF = iF.shape,
            sF = iF.className,
            yF = oj(oj({
              clipPath: (0, PF.c)(this.props, "hidden") ? "url(#".concat(tF, ")") : void 0
            }, (0, YF.b)(this.props, !0)), {}, {
              cx: qF,
              cy: gF
            });
          return HF.createElement(RF.b, {
            className: (0, ZF.e)("recharts-reference-dot", sF)
          }, jF.renderDot(lF, yF), kF.d.renderCallByParent(this.props, {
            x: qF - vF,
            y: gF - vF,
            width: 2 * vF,
            height: 2 * vF
          }))
        }
      }]) && vj(pF.prototype, oF), vF && vj(pF, vF), Object.defineProperty(pF, "prototype", {
        writable: !1
      }), pF;
      var pF, oF, vF
    }(HF.Component);
    Cj(gj, "displayName", "ReferenceDot"), Cj(gj, "defaultProps", {
      isFront: !1,
      ifOverflow: "discard",
      xAxisId: 0,
      yAxisId: 0,
      r: 10,
      fill: "#fff",
      stroke: "#ccc",
      fillOpacity: 1,
      strokeWidth: 1
    }), Cj(gj, "renderDot", (function(FF, jF) {
      return HF.isValidElement(FF) ? HF.cloneElement(FF, jF) : tF()(FF) ? FF(jF) : HF.createElement(bF.e, jj({}, jF, {
        cx: jF.cx,
        cy: jF.cy,
        className: "recharts-reference-dot-dot"
      }))
    }));
    var ij = pF(7596);

    function lj() {
      return lj = Object.assign ? Object.assign.bind() : function(FF) {
        for (var jF = 1; jF < arguments.length; jF++) {
          var pF = arguments[jF];
          for (var HF in pF) Object.prototype.hasOwnProperty.call(pF, HF) && (FF[HF] = pF[HF])
        }
        return FF
      }, lj.apply(this, arguments)
    }

    function sj(FF) {
      return sj = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, sj(FF)
    }

    function Zj(FF, jF) {
      var pF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var HF = Object.getOwnPropertySymbols(FF);
        jF && (HF = HF.filter((function(jF) {
          return Object.getOwnPropertyDescriptor(FF, jF).enumerable
        }))), pF.push.apply(pF, HF)
      }
      return pF
    }

    function yj(FF) {
      for (var jF = 1; jF < arguments.length; jF++) {
        var pF = null != arguments[jF] ? arguments[jF] : {};
        jF % 2 ? Zj(Object(pF), !0).forEach((function(jF) {
          Oj(FF, jF, pF[jF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(pF)) : Zj(Object(pF)).forEach((function(jF) {
          Object.defineProperty(FF, jF, Object.getOwnPropertyDescriptor(pF, jF))
        }))
      }
      return FF
    }

    function Jj(FF, jF) {
      for (var pF = 0; pF < jF.length; pF++) {
        var HF = jF[pF];
        HF.enumerable = HF.enumerable || !1, HF.configurable = !0, "value" in HF && (HF.writable = !0), Object.defineProperty(FF, Yj(HF.key), HF)
      }
    }

    function Rj(FF, jF, pF) {
      return jF = hj(jF),
        function(FF, jF) {
          if (jF && ("object" === sj(jF) || "function" === typeof jF)) return jF;
          if (void 0 !== jF) throw new TypeError("Derived constructors may only return object or undefined");
          return function(FF) {
            if (void 0 === FF) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return FF
          }(FF)
        }(FF, Dj() ? Reflect.construct(jF, pF || [], hj(FF).constructor) : jF.apply(FF, pF))
    }

    function Dj() {
      try {
        var FF = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (FF) {}
      return (Dj = function() {
        return !!FF
      })()
    }

    function hj(FF) {
      return hj = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(FF) {
        return FF.__proto__ || Object.getPrototypeOf(FF)
      }, hj(FF)
    }

    function bj(FF, jF) {
      return bj = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(FF, jF) {
        return FF.__proto__ = jF, FF
      }, bj(FF, jF)
    }

    function Oj(FF, jF, pF) {
      return (jF = Yj(jF)) in FF ? Object.defineProperty(FF, jF, {
        value: pF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[jF] = pF, FF
    }

    function Yj(FF) {
      var jF = function(FF, jF) {
        if ("object" != sj(FF) || !FF) return FF;
        var pF = FF[Symbol.toPrimitive];
        if (void 0 !== pF) {
          var HF = pF.call(FF, jF || "default");
          if ("object" != sj(HF)) return HF;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === jF ? String : Number)(FF)
      }(FF, "string");
      return "symbol" == sj(jF) ? jF : jF + ""
    }
    var Xj = function(FF) {
      function jF() {
        return function(FF, jF) {
          if (!(FF instanceof jF)) throw new TypeError("Cannot call a class as a function")
        }(this, jF), Rj(this, jF, arguments)
      }
      return function(FF, jF) {
        if ("function" !== typeof jF && null !== jF) throw new TypeError("Super expression must either be null or a function");
        FF.prototype = Object.create(jF && jF.prototype, {
          constructor: {
            value: FF,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(FF, "prototype", {
          writable: !1
        }), jF && bj(FF, jF)
      }(jF, FF), pF = jF, (oF = [{
        key: "render",
        value: function() {
          var FF = this.props,
            pF = FF.x1,
            oF = FF.x2,
            vF = FF.y1,
            WF = FF.y2,
            tF = FF.className,
            KF = FF.alwaysShow,
            zF = FF.clipPathId;
          (0, Fj.c)(void 0 === KF, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.');
          var CF = (0, IF.z)(pF),
            qF = (0, IF.z)(oF),
            gF = (0, IF.z)(vF),
            iF = (0, IF.z)(WF),
            lF = this.props.shape;
          if (!CF && !qF && !gF && !iF && !lF) return null;
          var sF = function(FF, jF, pF, HF, oF) {
            var vF = oF.x1,
              WF = oF.x2,
              tF = oF.y1,
              KF = oF.y2,
              zF = oF.xAxis,
              CF = oF.yAxis;
            if (!zF || !CF) return null;
            var qF = (0, NF.c)({
                x: zF.scale,
                y: CF.scale
              }),
              gF = {
                x: FF ? qF.x.apply(vF, {
                  position: "start"
                }) : qF.x.rangeMin,
                y: pF ? qF.y.apply(tF, {
                  position: "start"
                }) : qF.y.rangeMin
              },
              iF = {
                x: jF ? qF.x.apply(WF, {
                  position: "end"
                }) : qF.x.rangeMax,
                y: HF ? qF.y.apply(KF, {
                  position: "end"
                }) : qF.y.rangeMax
              };
            return !(0, PF.c)(oF, "discard") || qF.isInRange(gF) && qF.isInRange(iF) ? (0, NF.k)(gF, iF) : null
          }(CF, qF, gF, iF, this.props);
          if (!sF && !lF) return null;
          var yF = (0, PF.c)(this.props, "hidden") ? "url(#".concat(zF, ")") : void 0;
          return HF.createElement(RF.b, {
            className: (0, ZF.e)("recharts-reference-area", tF)
          }, jF.renderRect(lF, yj(yj({
            clipPath: yF
          }, (0, YF.b)(this.props, !0)), sF)), kF.d.renderCallByParent(this.props, sF))
        }
      }]) && Jj(pF.prototype, oF), vF && Jj(pF, vF), Object.defineProperty(pF, "prototype", {
        writable: !1
      }), pF;
      var pF, oF, vF
    }(HF.Component);

    function Qj(FF) {
      return function(FF) {
        if (Array.isArray(FF)) return mj(FF)
      }(FF) || function(FF) {
        if ("undefined" !== typeof Symbol && null != FF[Symbol.iterator] || null != FF["@@iterator"]) return Array.from(FF)
      }(FF) || function(FF, jF) {
        if (!FF) return;
        if ("string" === typeof FF) return mj(FF, jF);
        var pF = Object.prototype.toString.call(FF).slice(8, -1);
        "Object" === pF && FF.constructor && (pF = FF.constructor.name);
        if ("Map" === pF || "Set" === pF) return Array.from(FF);
        if ("Arguments" === pF || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(pF)) return mj(FF, jF)
      }(FF) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function mj(FF, jF) {
      (null == jF || jF > FF.length) && (jF = FF.length);
      for (var pF = 0, HF = new Array(jF); pF < jF; pF++) HF[pF] = FF[pF];
      return HF
    }
    Oj(Xj, "displayName", "ReferenceArea"), Oj(Xj, "defaultProps", {
      isFront: !1,
      ifOverflow: "discard",
      xAxisId: 0,
      yAxisId: 0,
      r: 10,
      fill: "#ccc",
      fillOpacity: .5,
      stroke: "none",
      strokeWidth: 1
    }), Oj(Xj, "renderRect", (function(FF, jF) {
      return HF.isValidElement(FF) ? HF.cloneElement(FF, jF) : tF()(FF) ? FF(jF) : HF.createElement(OF.e, lj({}, jF, {
        className: "recharts-reference-area-rect"
      }))
    }));
    var Ij = function(FF, jF, pF, HF, oF) {
        var vF = (0, YF.f)(FF, ij.c),
          WF = (0, YF.f)(FF, gj),
          tF = [].concat(Qj(vF), Qj(WF)),
          KF = (0, YF.f)(FF, Xj),
          zF = "".concat(HF, "Id"),
          CF = HF[0],
          qF = jF;
        if (tF.length && (qF = tF.reduce((function(FF, jF) {
            if (jF.props[zF] === pF && (0, PF.c)(jF.props, "extendDomain") && (0, IF.A)(jF.props[CF])) {
              var HF = jF.props[CF];
              return [Math.min(FF[0], HF), Math.max(FF[1], HF)]
            }
            return FF
          }), qF)), KF.length) {
          var gF = "".concat(CF, "1"),
            iF = "".concat(CF, "2");
          qF = KF.reduce((function(FF, jF) {
            if (jF.props[zF] === pF && (0, PF.c)(jF.props, "extendDomain") && (0, IF.A)(jF.props[gF]) && (0, IF.A)(jF.props[iF])) {
              var HF = jF.props[gF],
                oF = jF.props[iF];
              return [Math.min(FF[0], HF, oF), Math.max(FF[1], HF, oF)]
            }
            return FF
          }), qF)
        }
        return oF && oF.length && (qF = oF.reduce((function(FF, jF) {
          return (0, IF.A)(jF) ? [Math.min(FF[0], jF), Math.max(FF[1], jF)] : FF
        }), qF)), qF
      },
      Mj = pF(7499),
      Tj = pF(6748),
      Lj = pF(25),
      xj = new(pF.n(Lj)()),
      fj = "recharts.syncMouseEvents",
      aj = pF(6752);

    function Vj(FF) {
      return Vj = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, Vj(FF)
    }

    function Ej(FF, jF) {
      for (var pF = 0; pF < jF.length; pF++) {
        var HF = jF[pF];
        HF.enumerable = HF.enumerable || !1, HF.configurable = !0, "value" in HF && (HF.writable = !0), Object.defineProperty(FF, nj(HF.key), HF)
      }
    }

    function dj(FF, jF, pF) {
      return (jF = nj(jF)) in FF ? Object.defineProperty(FF, jF, {
        value: pF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[jF] = pF, FF
    }

    function nj(FF) {
      var jF = function(FF, jF) {
        if ("object" != Vj(FF) || !FF) return FF;
        var pF = FF[Symbol.toPrimitive];
        if (void 0 !== pF) {
          var HF = pF.call(FF, jF || "default");
          if ("object" != Vj(HF)) return HF;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === jF ? String : Number)(FF)
      }(FF, "string");
      return "symbol" == Vj(jF) ? jF : jF + ""
    }
    var Bj = function() {
      return FF = function FF() {
        ! function(FF, jF) {
          if (!(FF instanceof jF)) throw new TypeError("Cannot call a class as a function")
        }(this, FF), dj(this, "activeIndex", 0), dj(this, "coordinateList", []), dj(this, "layout", "horizontal")
      }, (jF = [{
        key: "setDetails",
        value: function(FF) {
          var jF, pF = FF.coordinateList,
            HF = void 0 === pF ? null : pF,
            oF = FF.container,
            vF = void 0 === oF ? null : oF,
            WF = FF.layout,
            tF = void 0 === WF ? null : WF,
            KF = FF.offset,
            zF = void 0 === KF ? null : KF,
            CF = FF.mouseHandlerCallback,
            qF = void 0 === CF ? null : CF;
          this.coordinateList = null !== (jF = null !== HF && void 0 !== HF ? HF : this.coordinateList) && void 0 !== jF ? jF : [], this.container = null !== vF && void 0 !== vF ? vF : this.container, this.layout = null !== tF && void 0 !== tF ? tF : this.layout, this.offset = null !== zF && void 0 !== zF ? zF : this.offset, this.mouseHandlerCallback = null !== qF && void 0 !== qF ? qF : this.mouseHandlerCallback, this.activeIndex = Math.min(Math.max(this.activeIndex, 0), this.coordinateList.length - 1)
        }
      }, {
        key: "focus",
        value: function() {
          this.spoofMouse()
        }
      }, {
        key: "keyboardEvent",
        value: function(FF) {
          if (0 !== this.coordinateList.length) switch (FF.key) {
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
        value: function(FF) {
          this.activeIndex = FF
        }
      }, {
        key: "spoofMouse",
        value: function() {
          var FF, jF;
          if ("horizontal" === this.layout && 0 !== this.coordinateList.length) {
            var pF = this.container.getBoundingClientRect(),
              HF = pF.x,
              oF = pF.y,
              vF = pF.height,
              WF = this.coordinateList[this.activeIndex].coordinate,
              tF = (null === (FF = window) || void 0 === FF ? void 0 : FF.scrollX) || 0,
              KF = (null === (jF = window) || void 0 === jF ? void 0 : jF.scrollY) || 0,
              zF = HF + WF + tF,
              CF = oF + this.offset.top + vF / 2 + KF;
            this.mouseHandlerCallback({
              pageX: zF,
              pageY: CF
            })
          }
        }
      }]) && Ej(FF.prototype, jF), pF && Ej(FF, pF), Object.defineProperty(FF, "prototype", {
        writable: !1
      }), FF;
      var FF, jF, pF
    }();
    var Aj = pF(7568),
      Uj = pF(7638);

    function ej(FF) {
      return ej = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, ej(FF)
    }
    var Gj = ["x", "y", "top", "left", "width", "height", "className"];

    function Sj() {
      return Sj = Object.assign ? Object.assign.bind() : function(FF) {
        for (var jF = 1; jF < arguments.length; jF++) {
          var pF = arguments[jF];
          for (var HF in pF) Object.prototype.hasOwnProperty.call(pF, HF) && (FF[HF] = pF[HF])
        }
        return FF
      }, Sj.apply(this, arguments)
    }

    function wj(FF, jF) {
      var pF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var HF = Object.getOwnPropertySymbols(FF);
        jF && (HF = HF.filter((function(jF) {
          return Object.getOwnPropertyDescriptor(FF, jF).enumerable
        }))), pF.push.apply(pF, HF)
      }
      return pF
    }

    function cj(FF, jF, pF) {
      return (jF = function(FF) {
        var jF = function(FF, jF) {
          if ("object" != ej(FF) || !FF) return FF;
          var pF = FF[Symbol.toPrimitive];
          if (void 0 !== pF) {
            var HF = pF.call(FF, jF || "default");
            if ("object" != ej(HF)) return HF;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === jF ? String : Number)(FF)
        }(FF, "string");
        return "symbol" == ej(jF) ? jF : jF + ""
      }(jF)) in FF ? Object.defineProperty(FF, jF, {
        value: pF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[jF] = pF, FF
    }

    function uj(FF, jF) {
      if (null == FF) return {};
      var pF, HF, oF = function(FF, jF) {
        if (null == FF) return {};
        var pF = {};
        for (var HF in FF)
          if (Object.prototype.hasOwnProperty.call(FF, HF)) {
            if (jF.indexOf(HF) >= 0) continue;
            pF[HF] = FF[HF]
          } return pF
      }(FF, jF);
      if (Object.getOwnPropertySymbols) {
        var vF = Object.getOwnPropertySymbols(FF);
        for (HF = 0; HF < vF.length; HF++) pF = vF[HF], jF.indexOf(pF) >= 0 || Object.prototype.propertyIsEnumerable.call(FF, pF) && (oF[pF] = FF[pF])
      }
      return oF
    }
    var rj = function(FF, jF, pF, HF, oF, vF) {
        return "M".concat(FF, ",").concat(oF, "v").concat(HF, "M").concat(vF, ",").concat(jF, "h").concat(pF)
      },
      kj = function(FF) {
        var jF = FF.x,
          pF = void 0 === jF ? 0 : jF,
          oF = FF.y,
          vF = void 0 === oF ? 0 : oF,
          WF = FF.top,
          tF = void 0 === WF ? 0 : WF,
          KF = FF.left,
          zF = void 0 === KF ? 0 : KF,
          CF = FF.width,
          qF = void 0 === CF ? 0 : CF,
          gF = FF.height,
          iF = void 0 === gF ? 0 : gF,
          lF = FF.className,
          sF = function(FF) {
            for (var jF = 1; jF < arguments.length; jF++) {
              var pF = null != arguments[jF] ? arguments[jF] : {};
              jF % 2 ? wj(Object(pF), !0).forEach((function(jF) {
                cj(FF, jF, pF[jF])
              })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(pF)) : wj(Object(pF)).forEach((function(jF) {
                Object.defineProperty(FF, jF, Object.getOwnPropertyDescriptor(pF, jF))
              }))
            }
            return FF
          }({
            x: pF,
            y: vF,
            top: tF,
            left: zF,
            width: qF,
            height: iF
          }, uj(FF, Gj));
        return (0, IF.A)(pF) && (0, IF.A)(vF) && (0, IF.A)(qF) && (0, IF.A)(iF) && (0, IF.A)(tF) && (0, IF.A)(zF) ? HF.createElement("path", Sj({}, (0, YF.b)(sF, !0), {
          className: (0, ZF.e)("recharts-cross", lF),
          d: rj(pF, vF, qF, iF, tF, zF)
        })) : null
      };

    function Pj(FF) {
      var jF = FF.cx,
        pF = FF.cy,
        HF = FF.radius,
        oF = FF.startAngle,
        vF = FF.endAngle;
      return {
        points: [(0, Mj.h)(jF, pF, HF, oF), (0, Mj.h)(jF, pF, HF, vF)],
        cx: jF,
        cy: pF,
        radius: HF,
        startAngle: oF,
        endAngle: vF
      }
    }
    var Nj = pF(7588);

    function Fp(FF, jF, pF) {
      var HF, oF, vF, WF;
      if ("horizontal" === FF) vF = HF = jF.x, oF = pF.top, WF = pF.top + pF.height;
      else if ("vertical" === FF) WF = oF = jF.y, HF = pF.left, vF = pF.left + pF.width;
      else if (null != jF.cx && null != jF.cy) {
        if ("centric" !== FF) return Pj(jF);
        var tF = jF.cx,
          KF = jF.cy,
          zF = jF.innerRadius,
          CF = jF.outerRadius,
          qF = jF.angle,
          gF = (0, Mj.h)(tF, KF, zF, qF),
          iF = (0, Mj.h)(tF, KF, CF, qF);
        HF = gF.x, oF = gF.y, vF = iF.x, WF = iF.y
      }
      return [{
        x: HF,
        y: oF
      }, {
        x: vF,
        y: WF
      }]
    }

    function jp(FF) {
      return jp = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, jp(FF)
    }

    function pp(FF, jF) {
      var pF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var HF = Object.getOwnPropertySymbols(FF);
        jF && (HF = HF.filter((function(jF) {
          return Object.getOwnPropertyDescriptor(FF, jF).enumerable
        }))), pF.push.apply(pF, HF)
      }
      return pF
    }

    function Hp(FF) {
      for (var jF = 1; jF < arguments.length; jF++) {
        var pF = null != arguments[jF] ? arguments[jF] : {};
        jF % 2 ? pp(Object(pF), !0).forEach((function(jF) {
          op(FF, jF, pF[jF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(pF)) : pp(Object(pF)).forEach((function(jF) {
          Object.defineProperty(FF, jF, Object.getOwnPropertyDescriptor(pF, jF))
        }))
      }
      return FF
    }

    function op(FF, jF, pF) {
      return (jF = function(FF) {
        var jF = function(FF, jF) {
          if ("object" != jp(FF) || !FF) return FF;
          var pF = FF[Symbol.toPrimitive];
          if (void 0 !== pF) {
            var HF = pF.call(FF, jF || "default");
            if ("object" != jp(HF)) return HF;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === jF ? String : Number)(FF)
        }(FF, "string");
        return "symbol" == jp(jF) ? jF : jF + ""
      }(jF)) in FF ? Object.defineProperty(FF, jF, {
        value: pF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[jF] = pF, FF
    }

    function vp(FF) {
      var jF, pF, oF, vF = FF.element,
        WF = FF.tooltipEventType,
        tF = FF.isActive,
        KF = FF.activeCoordinate,
        zF = FF.activePayload,
        CF = FF.offset,
        qF = FF.activeTooltipIndex,
        gF = FF.tooltipAxisBandSize,
        iF = FF.layout,
        lF = FF.chartName,
        sF = null !== (jF = vF.props.cursor) && void 0 !== jF ? jF : null === (pF = vF.type.defaultProps) || void 0 === pF ? void 0 : pF.cursor;
      if (!vF || !sF || !tF || !KF || "ScatterChart" !== lF && "axis" !== WF) return null;
      var yF = Uj.c;
      if ("ScatterChart" === lF) oF = KF, yF = kj;
      else if ("BarChart" === lF) oF = function(FF, jF, pF, HF) {
        var oF = HF / 2;
        return {
          stroke: "none",
          fill: "#ccc",
          x: "horizontal" === FF ? jF.x - oF : pF.left + .5,
          y: "horizontal" === FF ? pF.top + .5 : jF.y - oF,
          width: "horizontal" === FF ? HF : pF.width - 1,
          height: "horizontal" === FF ? pF.height - 1 : HF
        }
      }(iF, KF, CF, gF), yF = OF.e;
      else if ("radial" === iF) {
        var JF = Pj(KF),
          RF = JF.cx,
          DF = JF.cy,
          hF = JF.radius;
        oF = {
          cx: RF,
          cy: DF,
          startAngle: JF.startAngle,
          endAngle: JF.endAngle,
          innerRadius: hF,
          outerRadius: hF
        }, yF = Nj.b
      } else oF = {
        points: Fp(iF, KF, CF)
      }, yF = Uj.c;
      var bF = Hp(Hp(Hp(Hp({
        stroke: "#ccc",
        pointerEvents: "none"
      }, CF), oF), (0, YF.b)(sF, !1)), {}, {
        payload: zF,
        payloadIndex: qF,
        className: (0, ZF.e)("recharts-tooltip-cursor", sF.className)
      });
      return (0, HF.isValidElement)(sF) ? (0, HF.cloneElement)(sF, bF) : (0, HF.createElement)(yF, bF)
    }
    var Wp = pF(7609),
      tp = ["item"],
      Kp = ["children", "className", "width", "height", "style", "compact", "title", "desc"];

    function zp(FF) {
      return zp = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, zp(FF)
    }

    function Cp() {
      return Cp = Object.assign ? Object.assign.bind() : function(FF) {
        for (var jF = 1; jF < arguments.length; jF++) {
          var pF = arguments[jF];
          for (var HF in pF) Object.prototype.hasOwnProperty.call(pF, HF) && (FF[HF] = pF[HF])
        }
        return FF
      }, Cp.apply(this, arguments)
    }

    function qp(FF, jF) {
      return function(FF) {
        if (Array.isArray(FF)) return FF
      }(FF) || function(FF, jF) {
        var pF = null == FF ? null : "undefined" != typeof Symbol && FF[Symbol.iterator] || FF["@@iterator"];
        if (null != pF) {
          var HF, oF, vF, WF, tF = [],
            KF = !0,
            zF = !1;
          try {
            if (vF = (pF = pF.call(FF)).next, 0 === jF) {
              if (Object(pF) !== pF) return;
              KF = !1
            } else
              for (; !(KF = (HF = vF.call(pF)).done) && (tF.push(HF.value), tF.length !== jF); KF = !0);
          } catch (FF) {
            zF = !0, oF = FF
          } finally {
            try {
              if (!KF && null != pF.return && (WF = pF.return(), Object(WF) !== WF)) return
            } finally {
              if (zF) throw oF
            }
          }
          return tF
        }
      }(FF, jF) || Rp(FF, jF) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function gp(FF, jF) {
      if (null == FF) return {};
      var pF, HF, oF = function(FF, jF) {
        if (null == FF) return {};
        var pF = {};
        for (var HF in FF)
          if (Object.prototype.hasOwnProperty.call(FF, HF)) {
            if (jF.indexOf(HF) >= 0) continue;
            pF[HF] = FF[HF]
          } return pF
      }(FF, jF);
      if (Object.getOwnPropertySymbols) {
        var vF = Object.getOwnPropertySymbols(FF);
        for (HF = 0; HF < vF.length; HF++) pF = vF[HF], jF.indexOf(pF) >= 0 || Object.prototype.propertyIsEnumerable.call(FF, pF) && (oF[pF] = FF[pF])
      }
      return oF
    }

    function ip(FF, jF) {
      for (var pF = 0; pF < jF.length; pF++) {
        var HF = jF[pF];
        HF.enumerable = HF.enumerable || !1, HF.configurable = !0, "value" in HF && (HF.writable = !0), Object.defineProperty(FF, Yp(HF.key), HF)
      }
    }

    function lp(FF, jF, pF) {
      return jF = Zp(jF),
        function(FF, jF) {
          if (jF && ("object" === zp(jF) || "function" === typeof jF)) return jF;
          if (void 0 !== jF) throw new TypeError("Derived constructors may only return object or undefined");
          return function(FF) {
            if (void 0 === FF) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return FF
          }(FF)
        }(FF, sp() ? Reflect.construct(jF, pF || [], Zp(FF).constructor) : jF.apply(FF, pF))
    }

    function sp() {
      try {
        var FF = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (FF) {}
      return (sp = function() {
        return !!FF
      })()
    }

    function Zp(FF) {
      return Zp = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(FF) {
        return FF.__proto__ || Object.getPrototypeOf(FF)
      }, Zp(FF)
    }

    function yp(FF, jF) {
      return yp = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(FF, jF) {
        return FF.__proto__ = jF, FF
      }, yp(FF, jF)
    }

    function Jp(FF) {
      return function(FF) {
        if (Array.isArray(FF)) return Dp(FF)
      }(FF) || function(FF) {
        if ("undefined" !== typeof Symbol && null != FF[Symbol.iterator] || null != FF["@@iterator"]) return Array.from(FF)
      }(FF) || Rp(FF) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Rp(FF, jF) {
      if (FF) {
        if ("string" === typeof FF) return Dp(FF, jF);
        var pF = Object.prototype.toString.call(FF).slice(8, -1);
        return "Object" === pF && FF.constructor && (pF = FF.constructor.name), "Map" === pF || "Set" === pF ? Array.from(FF) : "Arguments" === pF || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(pF) ? Dp(FF, jF) : void 0
      }
    }

    function Dp(FF, jF) {
      (null == jF || jF > FF.length) && (jF = FF.length);
      for (var pF = 0, HF = new Array(jF); pF < jF; pF++) HF[pF] = FF[pF];
      return HF
    }

    function hp(FF, jF) {
      var pF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var HF = Object.getOwnPropertySymbols(FF);
        jF && (HF = HF.filter((function(jF) {
          return Object.getOwnPropertyDescriptor(FF, jF).enumerable
        }))), pF.push.apply(pF, HF)
      }
      return pF
    }

    function bp(FF) {
      for (var jF = 1; jF < arguments.length; jF++) {
        var pF = null != arguments[jF] ? arguments[jF] : {};
        jF % 2 ? hp(Object(pF), !0).forEach((function(jF) {
          Op(FF, jF, pF[jF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(pF)) : hp(Object(pF)).forEach((function(jF) {
          Object.defineProperty(FF, jF, Object.getOwnPropertyDescriptor(pF, jF))
        }))
      }
      return FF
    }

    function Op(FF, jF, pF) {
      return (jF = Yp(jF)) in FF ? Object.defineProperty(FF, jF, {
        value: pF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[jF] = pF, FF
    }

    function Yp(FF) {
      var jF = function(FF, jF) {
        if ("object" != zp(FF) || !FF) return FF;
        var pF = FF[Symbol.toPrimitive];
        if (void 0 !== pF) {
          var HF = pF.call(FF, jF || "default");
          if ("object" != zp(HF)) return HF;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === jF ? String : Number)(FF)
      }(FF, "string");
      return "symbol" == zp(jF) ? jF : jF + ""
    }
    var Xp = {
        xAxis: ["bottom", "top"],
        yAxis: ["left", "right"]
      },
      Qp = {
        width: "100%",
        height: "100%"
      },
      mp = {
        x: 0,
        y: 0
      };

    function Ip(FF) {
      return FF
    }
    var Mp = function(FF, jF) {
      var pF = jF.graphicalItems,
        HF = jF.dataStartIndex,
        oF = jF.dataEndIndex,
        vF = (null !== pF && void 0 !== pF ? pF : []).reduce((function(FF, jF) {
          var pF = jF.props.data;
          return pF && pF.length ? [].concat(Jp(FF), Jp(pF)) : FF
        }), []);
      return vF.length > 0 ? vF : FF && FF.length && (0, IF.A)(HF) && (0, IF.A)(oF) ? FF.slice(HF, oF + 1) : []
    };

    function Tp(FF) {
      return "number" === FF ? [0, "auto"] : void 0
    }
    var Lp = function(FF, jF, pF, HF) {
        var oF = FF.graphicalItems,
          vF = FF.tooltipAxis,
          WF = Mp(jF, FF);
        return pF < 0 || !oF || !oF.length || pF >= WF.length ? null : oF.reduce((function(oF, tF) {
          var KF, zF, CF = null !== (KF = tF.props.data) && void 0 !== KF ? KF : jF;
          if (CF && FF.dataStartIndex + FF.dataEndIndex !== 0 && FF.dataEndIndex - FF.dataStartIndex >= pF && (CF = CF.slice(FF.dataStartIndex, FF.dataEndIndex + 1)), vF.dataKey && !vF.allowDuplicatedCategory) {
            var qF = void 0 === CF ? WF : CF;
            zF = (0, IF.h)(qF, vF.dataKey, HF)
          } else zF = CF && CF[pF] || WF[pF];
          return zF ? [].concat(Jp(oF), [(0, mF.X)(tF, zF)]) : oF
        }), [])
      },
      xp = function(FF, jF, pF, HF) {
        var oF = HF || {
            x: FF.chartX,
            y: FF.chartY
          },
          vF = function(FF, jF) {
            return "horizontal" === jF ? FF.x : "vertical" === jF ? FF.y : "centric" === jF ? FF.angle : FF.radius
          }(oF, pF),
          WF = FF.orderedTooltipTicks,
          tF = FF.tooltipAxis,
          KF = FF.tooltipTicks,
          zF = (0, mF.e)(vF, WF, KF, tF);
        if (zF >= 0 && KF) {
          var CF = KF[zF] && KF[zF].value,
            qF = Lp(FF, jF, zF, CF),
            gF = function(FF, jF, pF, HF) {
              var oF = jF.find((function(FF) {
                return FF && FF.index === pF
              }));
              if (oF) {
                if ("horizontal" === FF) return {
                  x: oF.coordinate,
                  y: HF.y
                };
                if ("vertical" === FF) return {
                  x: HF.x,
                  y: oF.coordinate
                };
                if ("centric" === FF) {
                  var vF = oF.coordinate,
                    WF = HF.radius;
                  return bp(bp(bp({}, HF), (0, Mj.h)(HF.cx, HF.cy, WF, vF)), {}, {
                    angle: vF,
                    radius: WF
                  })
                }
                var tF = oF.coordinate,
                  KF = HF.angle;
                return bp(bp(bp({}, HF), (0, Mj.h)(HF.cx, HF.cy, tF, KF)), {}, {
                  angle: KF,
                  radius: tF
                })
              }
              return mp
            }(pF, WF, zF, oF);
          return {
            activeTooltipIndex: zF,
            activeLabel: CF,
            activePayload: qF,
            activeCoordinate: gF
          }
        }
        return null
      },
      fp = function(FF, jF) {
        var pF = jF.axes,
          HF = jF.graphicalItems,
          oF = jF.axisType,
          WF = jF.axisIdKey,
          tF = jF.stackGroups,
          KF = jF.dataStartIndex,
          CF = jF.dataEndIndex,
          qF = FF.layout,
          gF = FF.children,
          iF = FF.stackOffset,
          lF = (0, mF.$)(qF, oF);
        return pF.reduce((function(jF, pF) {
          var sF, ZF = void 0 !== pF.type.defaultProps ? bp(bp({}, pF.type.defaultProps), pF.props) : pF.props,
            yF = ZF.type,
            JF = ZF.dataKey,
            RF = ZF.allowDataOverflow,
            DF = ZF.allowDuplicatedCategory,
            hF = ZF.scale,
            bF = ZF.ticks,
            OF = ZF.includeHidden,
            YF = ZF[WF];
          if (jF[YF]) return jF;
          var XF, QF, MF, TF = Mp(FF.data, {
              graphicalItems: HF.filter((function(FF) {
                var jF;
                return (WF in FF.props ? FF.props[WF] : null === (jF = FF.type.defaultProps) || void 0 === jF ? void 0 : jF[WF]) === YF
              })),
              dataStartIndex: KF,
              dataEndIndex: CF
            }),
            LF = TF.length;
          (function(FF, jF, pF) {
            if ("number" === pF && !0 === jF && Array.isArray(FF)) {
              var HF = null === FF || void 0 === FF ? void 0 : FF[0],
                oF = null === FF || void 0 === FF ? void 0 : FF[1];
              if (HF && oF && (0, IF.A)(HF) && (0, IF.A)(oF)) return !0
            }
            return !1
          })(ZF.domain, RF, yF) && (XF = (0, mF.nb)(ZF.domain, null, RF), !lF || "number" !== yF && "auto" === hF || (MF = (0, mF.F)(TF, JF, "category")));
          var xF = Tp(yF);
          if (!XF || 0 === XF.length) {
            var fF, aF = null !== (fF = ZF.domain) && void 0 !== fF ? fF : xF;
            if (JF) {
              if (XF = (0, mF.F)(TF, JF, yF), "category" === yF && lF) {
                var VF = (0, IF.s)(XF);
                DF && VF ? (QF = XF, XF = zF()(0, LF)) : DF || (XF = (0, mF.cb)(aF, XF, pF).reduce((function(FF, jF) {
                  return FF.indexOf(jF) >= 0 ? FF : [].concat(Jp(FF), [jF])
                }), []))
              } else if ("category" === yF) XF = DF ? XF.filter((function(FF) {
                return "" !== FF && !vF()(FF)
              })) : (0, mF.cb)(aF, XF, pF).reduce((function(FF, jF) {
                return FF.indexOf(jF) >= 0 || "" === jF || vF()(jF) ? FF : [].concat(Jp(FF), [jF])
              }), []);
              else if ("number" === yF) {
                var EF = (0, mF.gb)(TF, HF.filter((function(FF) {
                  var jF, pF, HF = WF in FF.props ? FF.props[WF] : null === (jF = FF.type.defaultProps) || void 0 === jF ? void 0 : jF[WF],
                    oF = "hide" in FF.props ? FF.props.hide : null === (pF = FF.type.defaultProps) || void 0 === pF ? void 0 : pF.hide;
                  return HF === YF && (OF || !oF)
                })), JF, oF, qF);
                EF && (XF = EF)
              }!lF || "number" !== yF && "auto" === hF || (MF = (0, mF.F)(TF, JF, "category"))
            } else XF = lF ? zF()(0, LF) : tF && tF[YF] && tF[YF].hasStack && "number" === yF ? "expand" === iF ? [0, 1] : (0, mF.N)(tF[YF].stackGroups, KF, CF) : (0, mF.J)(TF, HF.filter((function(FF) {
              var jF = WF in FF.props ? FF.props[WF] : FF.type.defaultProps[WF],
                pF = "hide" in FF.props ? FF.props.hide : FF.type.defaultProps.hide;
              return jF === YF && (OF || !pF)
            })), yF, qF, !0);
            if ("number" === yF) XF = Ij(gF, XF, YF, oF, bF), aF && (XF = (0, mF.nb)(aF, XF, RF));
            else if ("category" === yF && aF) {
              var dF = aF;
              XF.every((function(FF) {
                return dF.indexOf(FF) >= 0
              })) && (XF = dF)
            }
          }
          return bp(bp({}, jF), {}, Op({}, YF, bp(bp({}, ZF), {}, {
            axisType: oF,
            domain: XF,
            categoricalDomain: MF,
            duplicateDomain: QF,
            originalDomain: null !== (sF = ZF.domain) && void 0 !== sF ? sF : xF,
            isCategorical: lF,
            layout: qF
          })))
        }), {})
      },
      ap = function(FF, jF) {
        var pF = jF.axisType,
          HF = void 0 === pF ? "xAxis" : pF,
          oF = jF.AxisComp,
          vF = jF.graphicalItems,
          WF = jF.stackGroups,
          tF = jF.dataStartIndex,
          KF = jF.dataEndIndex,
          CF = FF.children,
          gF = "".concat(HF, "Id"),
          iF = (0, YF.f)(CF, oF),
          lF = {};
        return iF && iF.length ? lF = fp(FF, {
          axes: iF,
          graphicalItems: vF,
          axisType: HF,
          axisIdKey: gF,
          stackGroups: WF,
          dataStartIndex: tF,
          dataEndIndex: KF
        }) : vF && vF.length && (lF = function(FF, jF) {
          var pF = jF.graphicalItems,
            HF = jF.Axis,
            oF = jF.axisType,
            vF = jF.axisIdKey,
            WF = jF.stackGroups,
            tF = jF.dataStartIndex,
            KF = jF.dataEndIndex,
            CF = FF.layout,
            gF = FF.children,
            iF = Mp(FF.data, {
              graphicalItems: pF,
              dataStartIndex: tF,
              dataEndIndex: KF
            }),
            lF = iF.length,
            sF = (0, mF.$)(CF, oF),
            ZF = -1;
          return pF.reduce((function(FF, jF) {
            var yF, JF = (void 0 !== jF.type.defaultProps ? bp(bp({}, jF.type.defaultProps), jF.props) : jF.props)[vF],
              RF = Tp("number");
            return FF[JF] ? FF : (ZF++, sF ? yF = zF()(0, lF) : WF && WF[JF] && WF[JF].hasStack ? (yF = (0, mF.N)(WF[JF].stackGroups, tF, KF), yF = Ij(gF, yF, JF, oF)) : (yF = (0, mF.nb)(RF, (0, mF.J)(iF, pF.filter((function(FF) {
              var jF, pF, HF = vF in FF.props ? FF.props[vF] : null === (jF = FF.type.defaultProps) || void 0 === jF ? void 0 : jF[vF],
                oF = "hide" in FF.props ? FF.props.hide : null === (pF = FF.type.defaultProps) || void 0 === pF ? void 0 : pF.hide;
              return HF === JF && !oF
            })), "number", CF), HF.defaultProps.allowDataOverflow), yF = Ij(gF, yF, JF, oF)), bp(bp({}, FF), {}, Op({}, JF, bp(bp({
              axisType: oF
            }, HF.defaultProps), {}, {
              hide: !0,
              orientation: qF()(Xp, "".concat(oF, ".").concat(ZF % 2), null),
              domain: yF,
              originalDomain: RF,
              isCategorical: sF,
              layout: CF
            }))))
          }), {})
        }(FF, {
          Axis: oF,
          graphicalItems: vF,
          axisType: HF,
          axisIdKey: gF,
          stackGroups: WF,
          dataStartIndex: tF,
          dataEndIndex: KF
        })), lF
      },
      Vp = function(FF) {
        var jF = FF.children,
          pF = FF.defaultShowTooltip,
          HF = (0, YF.h)(jF, cF),
          oF = 0,
          vF = 0;
        return FF.data && 0 !== FF.data.length && (vF = FF.data.length - 1), HF && HF.props && (HF.props.startIndex >= 0 && (oF = HF.props.startIndex), HF.props.endIndex >= 0 && (vF = HF.props.endIndex)), {
          chartX: 0,
          chartY: 0,
          dataStartIndex: oF,
          dataEndIndex: vF,
          activeTooltipIndex: -1,
          isTooltipActive: Boolean(pF)
        }
      },
      Ep = function(FF) {
        return "horizontal" === FF ? {
          numericAxisName: "yAxis",
          cateAxisName: "xAxis"
        } : "vertical" === FF ? {
          numericAxisName: "xAxis",
          cateAxisName: "yAxis"
        } : "centric" === FF ? {
          numericAxisName: "radiusAxis",
          cateAxisName: "angleAxis"
        } : {
          numericAxisName: "angleAxis",
          cateAxisName: "radiusAxis"
        }
      },
      dp = function(FF, jF) {
        return "xAxis" === jF ? FF[jF].width : "yAxis" === jF ? FF[jF].height : void 0
      },
      np = function(FF) {
        var jF = FF.chartName,
          pF = FF.GraphicalChild,
          oF = FF.defaultTooltipEventType,
          WF = void 0 === oF ? "axis" : oF,
          KF = FF.validateTooltipEventTypes,
          zF = void 0 === KF ? ["axis"] : KF,
          CF = FF.axisComponents,
          gF = FF.legendContent,
          lF = FF.formatAxisMap,
          XF = FF.defaultProps,
          QF = function(FF, jF) {
            var pF = jF.graphicalItems,
              HF = jF.stackGroups,
              oF = jF.offset,
              WF = jF.updateId,
              tF = jF.dataStartIndex,
              KF = jF.dataEndIndex,
              zF = FF.barSize,
              qF = FF.layout,
              gF = FF.barGap,
              iF = FF.barCategoryGap,
              lF = FF.maxBarSize,
              sF = Ep(qF),
              ZF = sF.numericAxisName,
              JF = sF.cateAxisName,
              RF = function(FF) {
                return !(!FF || !FF.length) && FF.some((function(FF) {
                  var jF = (0, YF.l)(FF && FF.type);
                  return jF && jF.indexOf("Bar") >= 0
                }))
              }(pF),
              DF = [];
            return pF.forEach((function(pF, sF) {
              var hF = Mp(FF.data, {
                  graphicalItems: [pF],
                  dataStartIndex: tF,
                  dataEndIndex: KF
                }),
                bF = void 0 !== pF.type.defaultProps ? bp(bp({}, pF.type.defaultProps), pF.props) : pF.props,
                OF = bF.dataKey,
                XF = bF.maxBarSize,
                QF = bF["".concat(ZF, "Id")],
                IF = bF["".concat(JF, "Id")],
                MF = CF.reduce((function(FF, pF) {
                  var HF = jF["".concat(pF.axisType, "Map")],
                    oF = bF["".concat(pF.axisType, "Id")];
                  HF && HF[oF] || "zAxis" === pF.axisType || (0, yF.e)(!1);
                  var vF = HF[oF];
                  return bp(bp({}, FF), {}, Op(Op({}, pF.axisType, vF), "".concat(pF.axisType, "Ticks"), (0, mF.U)(vF)))
                }), {}),
                TF = MF[JF],
                LF = MF["".concat(JF, "Ticks")],
                xF = HF && HF[QF] && HF[QF].hasStack && (0, mF.T)(pF, HF[QF].stackGroups),
                fF = (0, YF.l)(pF.type).indexOf("Bar") >= 0,
                aF = (0, mF.l)(TF, LF),
                VF = [],
                EF = RF && (0, mF.r)({
                  barSize: zF,
                  stackGroups: HF,
                  totalSize: dp(MF, JF)
                });
              if (fF) {
                var dF, nF, BF = vF()(XF) ? lF : XF,
                  AF = null !== (dF = null !== (nF = (0, mF.l)(TF, LF, !0)) && void 0 !== nF ? nF : BF) && void 0 !== dF ? dF : 0;
                VF = (0, mF.p)({
                  barGap: gF,
                  barCategoryGap: iF,
                  bandSize: AF !== aF ? AF : aF,
                  sizeList: EF[IF],
                  maxBarSize: BF
                }), AF !== aF && (VF = VF.map((function(FF) {
                  return bp(bp({}, FF), {}, {
                    position: bp(bp({}, FF.position), {}, {
                      offset: FF.position.offset - AF / 2
                    })
                  })
                })))
              }
              var UF = pF && pF.type && pF.type.getComposedData;
              UF && DF.push({
                props: bp(bp({}, UF(bp(bp({}, MF), {}, {
                  displayedData: hF,
                  props: FF,
                  dataKey: OF,
                  item: pF,
                  bandSize: aF,
                  barPosition: VF,
                  offset: oF,
                  stackedData: xF,
                  layout: qF,
                  dataStartIndex: tF,
                  dataEndIndex: KF
                }))), {}, Op(Op(Op({
                  key: pF.key || "item-".concat(sF)
                }, ZF, MF[ZF]), JF, MF[JF]), "animationId", WF)),
                childIndex: (0, YF.r)(pF, FF.children),
                item: pF
              })
            })), DF
          },
          MF = function(FF, HF) {
            var oF = FF.props,
              vF = FF.dataStartIndex,
              WF = FF.dataEndIndex,
              tF = FF.updateId;
            if (!(0, YF.w)({
                props: oF
              })) return null;
            var KF = oF.children,
              zF = oF.layout,
              gF = oF.stackOffset,
              sF = oF.data,
              ZF = oF.reverseStackOrder,
              yF = Ep(zF),
              JF = yF.numericAxisName,
              RF = yF.cateAxisName,
              DF = (0, YF.f)(KF, pF),
              bF = (0, mF.S)(sF, DF, "".concat(JF, "Id"), "".concat(RF, "Id"), gF, ZF),
              OF = CF.reduce((function(FF, jF) {
                var pF = "".concat(jF.axisType, "Map");
                return bp(bp({}, FF), {}, Op({}, pF, ap(oF, bp(bp({}, jF), {}, {
                  graphicalItems: DF,
                  stackGroups: jF.axisType === JF && bF,
                  dataStartIndex: vF,
                  dataEndIndex: WF
                }))))
              }), {}),
              XF = function(FF, jF) {
                var pF = FF.props,
                  HF = FF.graphicalItems,
                  oF = FF.xAxisMap,
                  vF = void 0 === oF ? {} : oF,
                  WF = FF.yAxisMap,
                  tF = void 0 === WF ? {} : WF,
                  KF = pF.width,
                  zF = pF.height,
                  CF = pF.children,
                  gF = pF.margin || {},
                  iF = (0, YF.h)(CF, cF),
                  lF = (0, YF.h)(CF, hF.c),
                  sF = Object.keys(tF).reduce((function(FF, jF) {
                    var pF = tF[jF],
                      HF = pF.orientation;
                    return pF.mirror || pF.hide ? FF : bp(bp({}, FF), {}, Op({}, HF, FF[HF] + pF.width))
                  }), {
                    left: gF.left || 0,
                    right: gF.right || 0
                  }),
                  ZF = Object.keys(vF).reduce((function(FF, jF) {
                    var pF = vF[jF],
                      HF = pF.orientation;
                    return pF.mirror || pF.hide ? FF : bp(bp({}, FF), {}, Op({}, HF, qF()(FF, "".concat(HF)) + pF.height))
                  }), {
                    top: gF.top || 0,
                    bottom: gF.bottom || 0
                  }),
                  yF = bp(bp({}, ZF), sF),
                  JF = yF.bottom;
                iF && (yF.bottom += iF.props.height || cF.defaultProps.height), lF && jF && (yF = (0, mF.c)(yF, HF, pF, jF));
                var RF = KF - yF.left - yF.right,
                  DF = zF - yF.top - yF.bottom;
                return bp(bp({
                  brushBottom: JF
                }, yF), {}, {
                  width: Math.max(RF, 0),
                  height: Math.max(DF, 0)
                })
              }(bp(bp({}, OF), {}, {
                props: oF,
                graphicalItems: DF
              }), null === HF || void 0 === HF ? void 0 : HF.legendBBox);
            Object.keys(OF).forEach((function(FF) {
              OF[FF] = lF(oF, OF[FF], XF, FF.replace("Map", ""), jF)
            }));
            var MF = function(FF) {
                var jF = (0, IF.l)(FF),
                  pF = (0, mF.U)(jF, !1, !0);
                return {
                  tooltipTicks: pF,
                  orderedTooltipTicks: iF()(pF, (function(FF) {
                    return FF.coordinate
                  })),
                  tooltipAxis: jF,
                  tooltipAxisBandSize: (0, mF.l)(jF, pF)
                }
              }(OF["".concat(RF, "Map")]),
              TF = QF(oF, bp(bp({}, OF), {}, {
                dataStartIndex: vF,
                dataEndIndex: WF,
                updateId: tF,
                graphicalItems: DF,
                stackGroups: bF,
                offset: XF
              }));
            return bp(bp({
              formattedGraphicalItems: TF,
              graphicalItems: DF,
              offset: XF,
              stackGroups: bF
            }, MF), OF)
          },
          TF = function(FF) {
            function pF(FF) {
              var oF, WF, KF;
              return function(FF, jF) {
                if (!(FF instanceof jF)) throw new TypeError("Cannot call a class as a function")
              }(this, pF), Op(KF = lp(this, pF, [FF]), "eventEmitterSymbol", Symbol("rechartsEventEmitter")), Op(KF, "accessibilityManager", new Bj), Op(KF, "handleLegendBBoxUpdate", (function(FF) {
                if (FF) {
                  var jF = KF.state,
                    pF = jF.dataStartIndex,
                    HF = jF.dataEndIndex,
                    oF = jF.updateId;
                  KF.setState(bp({
                    legendBBox: FF
                  }, MF({
                    props: KF.props,
                    dataStartIndex: pF,
                    dataEndIndex: HF,
                    updateId: oF
                  }, bp(bp({}, KF.state), {}, {
                    legendBBox: FF
                  }))))
                }
              })), Op(KF, "handleReceiveSyncEvent", (function(FF, jF, pF) {
                if (KF.props.syncId === FF) {
                  if (pF === KF.eventEmitterSymbol && "function" !== typeof KF.props.syncMethod) return;
                  KF.applySyncEvent(jF)
                }
              })), Op(KF, "handleBrushChange", (function(FF) {
                var jF = FF.startIndex,
                  pF = FF.endIndex;
                if (jF !== KF.state.dataStartIndex || pF !== KF.state.dataEndIndex) {
                  var HF = KF.state.updateId;
                  KF.setState((function() {
                    return bp({
                      dataStartIndex: jF,
                      dataEndIndex: pF
                    }, MF({
                      props: KF.props,
                      dataStartIndex: jF,
                      dataEndIndex: pF,
                      updateId: HF
                    }, KF.state))
                  })), KF.triggerSyncEvent({
                    dataStartIndex: jF,
                    dataEndIndex: pF
                  })
                }
              })), Op(KF, "handleMouseEnter", (function(FF) {
                var jF = KF.getMouseInfo(FF);
                if (jF) {
                  var pF = bp(bp({}, jF), {}, {
                    isTooltipActive: !0
                  });
                  KF.setState(pF), KF.triggerSyncEvent(pF);
                  var HF = KF.props.onMouseEnter;
                  tF()(HF) && HF(pF, FF)
                }
              })), Op(KF, "triggeredAfterMouseMove", (function(FF) {
                var jF = KF.getMouseInfo(FF),
                  pF = jF ? bp(bp({}, jF), {}, {
                    isTooltipActive: !0
                  }) : {
                    isTooltipActive: !1
                  };
                KF.setState(pF), KF.triggerSyncEvent(pF);
                var HF = KF.props.onMouseMove;
                tF()(HF) && HF(pF, FF)
              })), Op(KF, "handleItemMouseEnter", (function(FF) {
                KF.setState((function() {
                  return {
                    isTooltipActive: !0,
                    activeItem: FF,
                    activePayload: FF.tooltipPayload,
                    activeCoordinate: FF.tooltipPosition || {
                      x: FF.cx,
                      y: FF.cy
                    }
                  }
                }))
              })), Op(KF, "handleItemMouseLeave", (function() {
                KF.setState((function() {
                  return {
                    isTooltipActive: !1
                  }
                }))
              })), Op(KF, "handleMouseMove", (function(FF) {
                FF.persist(), KF.throttleTriggeredAfterMouseMove(FF)
              })), Op(KF, "handleMouseLeave", (function(FF) {
                KF.throttleTriggeredAfterMouseMove.cancel();
                var jF = {
                  isTooltipActive: !1
                };
                KF.setState(jF), KF.triggerSyncEvent(jF);
                var pF = KF.props.onMouseLeave;
                tF()(pF) && pF(jF, FF)
              })), Op(KF, "handleOuterEvent", (function(FF) {
                var jF, pF = (0, YF.n)(FF),
                  HF = qF()(KF.props, "".concat(pF));
                pF && tF()(HF) && HF(null !== (jF = /.*touch.*/i.test(pF) ? KF.getMouseInfo(FF.changedTouches[0]) : KF.getMouseInfo(FF)) && void 0 !== jF ? jF : {}, FF)
              })), Op(KF, "handleClick", (function(FF) {
                var jF = KF.getMouseInfo(FF);
                if (jF) {
                  var pF = bp(bp({}, jF), {}, {
                    isTooltipActive: !0
                  });
                  KF.setState(pF), KF.triggerSyncEvent(pF);
                  var HF = KF.props.onClick;
                  tF()(HF) && HF(pF, FF)
                }
              })), Op(KF, "handleMouseDown", (function(FF) {
                var jF = KF.props.onMouseDown;
                tF()(jF) && jF(KF.getMouseInfo(FF), FF)
              })), Op(KF, "handleMouseUp", (function(FF) {
                var jF = KF.props.onMouseUp;
                tF()(jF) && jF(KF.getMouseInfo(FF), FF)
              })), Op(KF, "handleTouchMove", (function(FF) {
                null != FF.changedTouches && FF.changedTouches.length > 0 && KF.throttleTriggeredAfterMouseMove(FF.changedTouches[0])
              })), Op(KF, "handleTouchStart", (function(FF) {
                null != FF.changedTouches && FF.changedTouches.length > 0 && KF.handleMouseDown(FF.changedTouches[0])
              })), Op(KF, "handleTouchEnd", (function(FF) {
                null != FF.changedTouches && FF.changedTouches.length > 0 && KF.handleMouseUp(FF.changedTouches[0])
              })), Op(KF, "handleDoubleClick", (function(FF) {
                var jF = KF.props.onDoubleClick;
                tF()(jF) && jF(KF.getMouseInfo(FF), FF)
              })), Op(KF, "handleContextMenu", (function(FF) {
                var jF = KF.props.onContextMenu;
                tF()(jF) && jF(KF.getMouseInfo(FF), FF)
              })), Op(KF, "triggerSyncEvent", (function(FF) {
                void 0 !== KF.props.syncId && xj.emit(fj, KF.props.syncId, FF, KF.eventEmitterSymbol)
              })), Op(KF, "applySyncEvent", (function(FF) {
                var jF = KF.props,
                  pF = jF.layout,
                  HF = jF.syncMethod,
                  oF = KF.state.updateId,
                  vF = FF.dataStartIndex,
                  WF = FF.dataEndIndex;
                if (void 0 !== FF.dataStartIndex || void 0 !== FF.dataEndIndex) KF.setState(bp({
                  dataStartIndex: vF,
                  dataEndIndex: WF
                }, MF({
                  props: KF.props,
                  dataStartIndex: vF,
                  dataEndIndex: WF,
                  updateId: oF
                }, KF.state)));
                else if (void 0 !== FF.activeTooltipIndex) {
                  var tF = FF.chartX,
                    zF = FF.chartY,
                    CF = FF.activeTooltipIndex,
                    qF = KF.state,
                    gF = qF.offset,
                    iF = qF.tooltipTicks;
                  if (!gF) return;
                  if ("function" === typeof HF) CF = HF(iF, FF);
                  else if ("value" === HF) {
                    CF = -1;
                    for (var lF = 0; lF < iF.length; lF++)
                      if (iF[lF].value === FF.activeLabel) {
                        CF = lF;
                        break
                      }
                  }
                  var sF = bp(bp({}, gF), {}, {
                      x: gF.left,
                      y: gF.top
                    }),
                    ZF = Math.min(tF, sF.x + sF.width),
                    yF = Math.min(zF, sF.y + sF.height),
                    JF = iF[CF] && iF[CF].value,
                    RF = Lp(KF.state, KF.props.data, CF),
                    DF = iF[CF] ? {
                      x: "horizontal" === pF ? iF[CF].coordinate : ZF,
                      y: "horizontal" === pF ? yF : iF[CF].coordinate
                    } : mp;
                  KF.setState(bp(bp({}, FF), {}, {
                    activeLabel: JF,
                    activeCoordinate: DF,
                    activePayload: RF,
                    activeTooltipIndex: CF
                  }))
                } else KF.setState(FF)
              })), Op(KF, "renderCursor", (function(FF) {
                var pF, oF = KF.state,
                  vF = oF.isTooltipActive,
                  WF = oF.activeCoordinate,
                  tF = oF.activePayload,
                  zF = oF.offset,
                  CF = oF.activeTooltipIndex,
                  qF = oF.tooltipAxisBandSize,
                  gF = KF.getTooltipEventType(),
                  iF = null !== (pF = FF.props.active) && void 0 !== pF ? pF : vF,
                  lF = KF.props.layout,
                  sF = FF.key || "_recharts-cursor";
                return HF.createElement(vp, {
                  key: sF,
                  activeCoordinate: WF,
                  activePayload: tF,
                  activeTooltipIndex: CF,
                  chartName: jF,
                  element: FF,
                  isActive: iF,
                  layout: lF,
                  offset: zF,
                  tooltipAxisBandSize: qF,
                  tooltipEventType: gF
                })
              })), Op(KF, "renderPolarAxis", (function(FF, jF, pF) {
                var oF = qF()(FF, "type.axisType"),
                  vF = qF()(KF.state, "".concat(oF, "Map")),
                  WF = FF.type.defaultProps,
                  tF = void 0 !== WF ? bp(bp({}, WF), FF.props) : FF.props,
                  zF = vF && vF[tF["".concat(oF, "Id")]];
                return (0, HF.cloneElement)(FF, bp(bp({}, zF), {}, {
                  className: (0, ZF.e)(oF, zF.className),
                  key: FF.key || "".concat(jF, "-").concat(pF),
                  ticks: (0, mF.U)(zF, !0)
                }))
              })), Op(KF, "renderPolarGrid", (function(FF) {
                var jF = FF.props,
                  pF = jF.radialLines,
                  oF = jF.polarAngles,
                  vF = jF.polarRadius,
                  WF = KF.state,
                  tF = WF.radiusAxisMap,
                  zF = WF.angleAxisMap,
                  CF = (0, IF.l)(tF),
                  qF = (0, IF.l)(zF),
                  gF = qF.cx,
                  iF = qF.cy,
                  lF = qF.innerRadius,
                  sF = qF.outerRadius;
                return (0, HF.cloneElement)(FF, {
                  polarAngles: Array.isArray(oF) ? oF : (0, mF.U)(qF, !0).map((function(FF) {
                    return FF.coordinate
                  })),
                  polarRadius: Array.isArray(vF) ? vF : (0, mF.U)(CF, !0).map((function(FF) {
                    return FF.coordinate
                  })),
                  cx: gF,
                  cy: iF,
                  innerRadius: lF,
                  outerRadius: sF,
                  key: FF.key || "polar-grid",
                  radialLines: pF
                })
              })), Op(KF, "renderLegend", (function() {
                var FF = KF.state.formattedGraphicalItems,
                  jF = KF.props,
                  pF = jF.children,
                  oF = jF.width,
                  vF = jF.height,
                  WF = KF.props.margin || {},
                  tF = oF - (WF.left || 0) - (WF.right || 0),
                  zF = (0, rF.c)({
                    children: pF,
                    formattedGraphicalItems: FF,
                    legendWidth: tF,
                    legendContent: gF
                  });
                if (!zF) return null;
                var CF = zF.item,
                  qF = gp(zF, tp);
                return (0, HF.cloneElement)(CF, bp(bp({}, qF), {}, {
                  chartWidth: oF,
                  chartHeight: vF,
                  margin: WF,
                  onBBoxUpdate: KF.handleLegendBBoxUpdate
                }))
              })), Op(KF, "renderTooltip", (function() {
                var FF, jF = KF.props,
                  pF = jF.children,
                  oF = jF.accessibilityLayer,
                  vF = (0, YF.h)(pF, DF.b);
                if (!vF) return null;
                var WF = KF.state,
                  tF = WF.isTooltipActive,
                  zF = WF.activeCoordinate,
                  CF = WF.activePayload,
                  qF = WF.activeLabel,
                  gF = WF.offset,
                  iF = null !== (FF = vF.props.active) && void 0 !== FF ? FF : tF;
                return (0, HF.cloneElement)(vF, {
                  viewBox: bp(bp({}, gF), {}, {
                    x: gF.left,
                    y: gF.top
                  }),
                  active: iF,
                  label: qF,
                  payload: iF ? CF : [],
                  coordinate: zF,
                  accessibilityLayer: oF
                })
              })), Op(KF, "renderBrush", (function(FF) {
                var jF = KF.props,
                  pF = jF.margin,
                  oF = jF.data,
                  vF = KF.state,
                  WF = vF.offset,
                  tF = vF.dataStartIndex,
                  zF = vF.dataEndIndex,
                  CF = vF.updateId;
                return (0, HF.cloneElement)(FF, {
                  key: FF.key || "_recharts-brush",
                  onChange: (0, mF.g)(KF.handleBrushChange, FF.props.onChange),
                  data: oF,
                  x: (0, IF.A)(FF.props.x) ? FF.props.x : WF.left,
                  y: (0, IF.A)(FF.props.y) ? FF.props.y : WF.top + WF.height + WF.brushBottom - (pF.bottom || 0),
                  width: (0, IF.A)(FF.props.width) ? FF.props.width : WF.width,
                  startIndex: tF,
                  endIndex: zF,
                  updateId: "brush-".concat(CF)
                })
              })), Op(KF, "renderReferenceElement", (function(FF, jF, pF) {
                if (!FF) return null;
                var oF = KF.clipPathId,
                  vF = KF.state,
                  WF = vF.xAxisMap,
                  tF = vF.yAxisMap,
                  zF = vF.offset,
                  CF = FF.type.defaultProps || {},
                  qF = FF.props,
                  gF = qF.xAxisId,
                  iF = void 0 === gF ? CF.xAxisId : gF,
                  lF = qF.yAxisId,
                  sF = void 0 === lF ? CF.yAxisId : lF;
                return (0, HF.cloneElement)(FF, {
                  key: FF.key || "".concat(jF, "-").concat(pF),
                  xAxis: WF[iF],
                  yAxis: tF[sF],
                  viewBox: {
                    x: zF.left,
                    y: zF.top,
                    width: zF.width,
                    height: zF.height
                  },
                  clipPathId: oF
                })
              })), Op(KF, "renderActivePoints", (function(FF) {
                var jF = FF.item,
                  HF = FF.activePoint,
                  oF = FF.basePoint,
                  vF = FF.childIndex,
                  WF = FF.isRange,
                  tF = [],
                  KF = jF.props.key,
                  zF = void 0 !== jF.item.type.defaultProps ? bp(bp({}, jF.item.type.defaultProps), jF.item.props) : jF.item.props,
                  CF = zF.activeDot,
                  qF = bp(bp({
                    index: vF,
                    dataKey: zF.dataKey,
                    cx: HF.x,
                    cy: HF.y,
                    r: 4,
                    fill: (0, mF.P)(jF.item),
                    strokeWidth: 2,
                    stroke: "#fff",
                    payload: HF.payload,
                    value: HF.value
                  }, (0, YF.b)(CF, !1)), (0, aj.j)(CF));
                return tF.push(pF.renderActiveDot(CF, qF, "".concat(KF, "-activePoint-").concat(vF))), oF ? tF.push(pF.renderActiveDot(CF, bp(bp({}, qF), {}, {
                  cx: oF.x,
                  cy: oF.y
                }), "".concat(KF, "-basePoint-").concat(vF))) : WF && tF.push(null), tF
              })), Op(KF, "renderGraphicChild", (function(FF, jF, pF) {
                var oF = KF.filterFormatItem(FF, jF, pF);
                if (!oF) return null;
                var WF = KF.getTooltipEventType(),
                  tF = KF.state,
                  zF = tF.isTooltipActive,
                  CF = tF.tooltipAxis,
                  qF = tF.activeTooltipIndex,
                  gF = tF.activeLabel,
                  iF = KF.props.children,
                  lF = (0, YF.h)(iF, DF.b),
                  sF = oF.props,
                  ZF = sF.points,
                  yF = sF.isRange,
                  JF = sF.baseLine,
                  RF = void 0 !== oF.item.type.defaultProps ? bp(bp({}, oF.item.type.defaultProps), oF.item.props) : oF.item.props,
                  hF = RF.activeDot,
                  bF = RF.hide,
                  OF = RF.activeBar,
                  XF = RF.activeShape,
                  QF = Boolean(!bF && zF && lF && (hF || OF || XF)),
                  MF = {};
                "axis" !== WF && lF && "click" === lF.props.trigger ? MF = {
                  onClick: (0, mF.g)(KF.handleItemMouseEnter, FF.props.onClick)
                } : "axis" !== WF && (MF = {
                  onMouseLeave: (0, mF.g)(KF.handleItemMouseLeave, FF.props.onMouseLeave),
                  onMouseEnter: (0, mF.g)(KF.handleItemMouseEnter, FF.props.onMouseEnter)
                });
                var TF = (0, HF.cloneElement)(FF, bp(bp({}, oF.props), MF));
                if (QF) {
                  if (!(qF >= 0)) {
                    var LF, xF = (null !== (LF = KF.getItemByXY(KF.state.activeCoordinate)) && void 0 !== LF ? LF : {
                        graphicalItem: TF
                      }).graphicalItem,
                      fF = xF.item,
                      aF = void 0 === fF ? FF : fF,
                      VF = xF.childIndex,
                      EF = bp(bp(bp({}, oF.props), MF), {}, {
                        activeIndex: VF
                      });
                    return [(0, HF.cloneElement)(aF, EF), null, null]
                  }
                  var dF, nF;
                  if (CF.dataKey && !CF.allowDuplicatedCategory) {
                    var BF = "function" === typeof CF.dataKey ? function(FF) {
                      return "function" === typeof CF.dataKey ? CF.dataKey(FF.payload) : null
                    } : "payload.".concat(CF.dataKey.toString());
                    dF = (0, IF.h)(ZF, BF, gF), nF = yF && JF && (0, IF.h)(JF, BF, gF)
                  } else dF = null === ZF || void 0 === ZF ? void 0 : ZF[qF], nF = yF && JF && JF[qF];
                  if (XF || OF) {
                    var AF = void 0 !== FF.props.activeIndex ? FF.props.activeIndex : qF;
                    return [(0, HF.cloneElement)(FF, bp(bp(bp({}, oF.props), MF), {}, {
                      activeIndex: AF
                    })), null, null]
                  }
                  if (!vF()(dF)) return [TF].concat(Jp(KF.renderActivePoints({
                    item: oF,
                    activePoint: dF,
                    basePoint: nF,
                    childIndex: qF,
                    isRange: yF
                  })))
                }
                return yF ? [TF, null, null] : [TF, null]
              })), Op(KF, "renderCustomized", (function(FF, jF, pF) {
                return (0, HF.cloneElement)(FF, bp(bp({
                  key: "recharts-customized-".concat(pF)
                }, KF.props), KF.state))
              })), Op(KF, "renderMap", {
                CartesianGrid: {
                  handler: Ip,
                  once: !0
                },
                ReferenceArea: {
                  handler: KF.renderReferenceElement
                },
                ReferenceLine: {
                  handler: Ip
                },
                ReferenceDot: {
                  handler: KF.renderReferenceElement
                },
                XAxis: {
                  handler: Ip
                },
                YAxis: {
                  handler: Ip
                },
                Brush: {
                  handler: KF.renderBrush,
                  once: !0
                },
                Bar: {
                  handler: KF.renderGraphicChild
                },
                Line: {
                  handler: KF.renderGraphicChild
                },
                Area: {
                  handler: KF.renderGraphicChild
                },
                Radar: {
                  handler: KF.renderGraphicChild
                },
                RadialBar: {
                  handler: KF.renderGraphicChild
                },
                Scatter: {
                  handler: KF.renderGraphicChild
                },
                Pie: {
                  handler: KF.renderGraphicChild
                },
                Funnel: {
                  handler: KF.renderGraphicChild
                },
                Tooltip: {
                  handler: KF.renderCursor,
                  once: !0
                },
                PolarGrid: {
                  handler: KF.renderPolarGrid,
                  once: !0
                },
                PolarAngleAxis: {
                  handler: KF.renderPolarAxis
                },
                PolarRadiusAxis: {
                  handler: KF.renderPolarAxis
                },
                Customized: {
                  handler: KF.renderCustomized
                }
              }), KF.clipPathId = "".concat(null !== (oF = FF.id) && void 0 !== oF ? oF : (0, IF.J)("recharts"), "-clip"), KF.throttleTriggeredAfterMouseMove = sF()(KF.triggeredAfterMouseMove, null !== (WF = FF.throttleDelay) && void 0 !== WF ? WF : 1e3 / 60), KF.state = {}, KF
            }
            return function(FF, jF) {
              if ("function" !== typeof jF && null !== jF) throw new TypeError("Super expression must either be null or a function");
              FF.prototype = Object.create(jF && jF.prototype, {
                constructor: {
                  value: FF,
                  writable: !0,
                  configurable: !0
                }
              }), Object.defineProperty(FF, "prototype", {
                writable: !1
              }), jF && yp(FF, jF)
            }(pF, FF), oF = pF, KF = [{
              key: "componentDidMount",
              value: function() {
                var FF, jF;
                this.addListener(), this.accessibilityManager.setDetails({
                  container: this.container,
                  offset: {
                    left: null !== (FF = this.props.margin.left) && void 0 !== FF ? FF : 0,
                    top: null !== (jF = this.props.margin.top) && void 0 !== jF ? jF : 0
                  },
                  coordinateList: this.state.tooltipTicks,
                  mouseHandlerCallback: this.triggeredAfterMouseMove,
                  layout: this.props.layout
                }), this.displayDefaultTooltip()
              }
            }, {
              key: "displayDefaultTooltip",
              value: function() {
                var FF = this.props,
                  jF = FF.children,
                  pF = FF.data,
                  HF = FF.height,
                  oF = FF.layout,
                  vF = (0, YF.h)(jF, DF.b);
                if (vF) {
                  var WF = vF.props.defaultIndex;
                  if (!("number" !== typeof WF || WF < 0 || WF > this.state.tooltipTicks.length - 1)) {
                    var tF = this.state.tooltipTicks[WF] && this.state.tooltipTicks[WF].value,
                      KF = Lp(this.state, pF, WF, tF),
                      zF = this.state.tooltipTicks[WF].coordinate,
                      CF = (this.state.offset.top + HF) / 2,
                      qF = "horizontal" === oF ? {
                        x: zF,
                        y: CF
                      } : {
                        y: zF,
                        x: CF
                      },
                      gF = this.state.formattedGraphicalItems.find((function(FF) {
                        return "Scatter" === FF.item.type.name
                      }));
                    gF && (qF = bp(bp({}, qF), gF.props.points[WF].tooltipPosition), KF = gF.props.points[WF].tooltipPayload);
                    var iF = {
                      activeTooltipIndex: WF,
                      isTooltipActive: !0,
                      activeLabel: tF,
                      activePayload: KF,
                      activeCoordinate: qF
                    };
                    this.setState(iF), this.renderCursor(vF), this.accessibilityManager.setIndex(WF)
                  }
                }
              }
            }, {
              key: "getSnapshotBeforeUpdate",
              value: function(FF, jF) {
                return this.props.accessibilityLayer ? (this.state.tooltipTicks !== jF.tooltipTicks && this.accessibilityManager.setDetails({
                  coordinateList: this.state.tooltipTicks
                }), this.props.layout !== FF.layout && this.accessibilityManager.setDetails({
                  layout: this.props.layout
                }), this.props.margin !== FF.margin && this.accessibilityManager.setDetails({
                  offset: {
                    left: null !== (pF = this.props.margin.left) && void 0 !== pF ? pF : 0,
                    top: null !== (HF = this.props.margin.top) && void 0 !== HF ? HF : 0
                  }
                }), null) : null;
                var pF, HF
              }
            }, {
              key: "componentDidUpdate",
              value: function(FF) {
                (0, YF.p)([(0, YF.h)(FF.children, DF.b)], [(0, YF.h)(this.props.children, DF.b)]) || this.displayDefaultTooltip()
              }
            }, {
              key: "componentWillUnmount",
              value: function() {
                this.removeListener(), this.throttleTriggeredAfterMouseMove.cancel()
              }
            }, {
              key: "getTooltipEventType",
              value: function() {
                var FF = (0, YF.h)(this.props.children, DF.b);
                if (FF && "boolean" === typeof FF.props.shared) {
                  var jF = FF.props.shared ? "axis" : "item";
                  return zF.indexOf(jF) >= 0 ? jF : WF
                }
                return WF
              }
            }, {
              key: "getMouseInfo",
              value: function(FF) {
                if (!this.container) return null;
                var jF = this.container,
                  pF = jF.getBoundingClientRect(),
                  HF = (0, uF.b)(pF),
                  oF = {
                    chartX: Math.round(FF.pageX - HF.left),
                    chartY: Math.round(FF.pageY - HF.top)
                  },
                  vF = pF.width / jF.offsetWidth || 1,
                  WF = this.inRange(oF.chartX, oF.chartY, vF);
                if (!WF) return null;
                var tF = this.state,
                  KF = tF.xAxisMap,
                  zF = tF.yAxisMap,
                  CF = this.getTooltipEventType(),
                  qF = xp(this.state, this.props.data, this.props.layout, WF);
                if ("axis" !== CF && KF && zF) {
                  var gF = (0, IF.l)(KF).scale,
                    iF = (0, IF.l)(zF).scale,
                    lF = gF && gF.invert ? gF.invert(oF.chartX) : null,
                    sF = iF && iF.invert ? iF.invert(oF.chartY) : null;
                  return bp(bp({}, oF), {}, {
                    xValue: lF,
                    yValue: sF
                  }, qF)
                }
                return qF ? bp(bp({}, oF), qF) : null
              }
            }, {
              key: "inRange",
              value: function(FF, jF) {
                var pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
                  HF = this.props.layout,
                  oF = FF / pF,
                  vF = jF / pF;
                if ("horizontal" === HF || "vertical" === HF) {
                  var WF = this.state.offset;
                  return oF >= WF.left && oF <= WF.left + WF.width && vF >= WF.top && vF <= WF.top + WF.height ? {
                    x: oF,
                    y: vF
                  } : null
                }
                var tF = this.state,
                  KF = tF.angleAxisMap,
                  zF = tF.radiusAxisMap;
                if (KF && zF) {
                  var CF = (0, IF.l)(KF);
                  return (0, Mj.e)({
                    x: oF,
                    y: vF
                  }, CF)
                }
                return null
              }
            }, {
              key: "parseEventsOfWrapper",
              value: function() {
                var FF = this.props.children,
                  jF = this.getTooltipEventType(),
                  pF = (0, YF.h)(FF, DF.b),
                  HF = {};
                return pF && "axis" === jF && (HF = "click" === pF.props.trigger ? {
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
                }), bp(bp({}, (0, aj.j)(this.props, this.handleOuterEvent)), HF)
              }
            }, {
              key: "addListener",
              value: function() {
                xj.on(fj, this.handleReceiveSyncEvent)
              }
            }, {
              key: "removeListener",
              value: function() {
                xj.removeListener(fj, this.handleReceiveSyncEvent)
              }
            }, {
              key: "filterFormatItem",
              value: function(FF, jF, pF) {
                for (var HF = this.state.formattedGraphicalItems, oF = 0, vF = HF.length; oF < vF; oF++) {
                  var WF = HF[oF];
                  if (WF.item === FF || WF.props.key === FF.key || jF === (0, YF.l)(WF.item.type) && pF === WF.childIndex) return WF
                }
                return null
              }
            }, {
              key: "renderClipPath",
              value: function() {
                var FF = this.clipPathId,
                  jF = this.state.offset,
                  pF = jF.left,
                  oF = jF.top,
                  vF = jF.height,
                  WF = jF.width;
                return HF.createElement("defs", null, HF.createElement("clipPath", {
                  id: FF
                }, HF.createElement("rect", {
                  x: pF,
                  y: oF,
                  height: vF,
                  width: WF
                })))
              }
            }, {
              key: "getXScales",
              value: function() {
                var FF = this.state.xAxisMap;
                return FF ? Object.entries(FF).reduce((function(FF, jF) {
                  var pF = qp(jF, 2),
                    HF = pF[0],
                    oF = pF[1];
                  return bp(bp({}, FF), {}, Op({}, HF, oF.scale))
                }), {}) : null
              }
            }, {
              key: "getYScales",
              value: function() {
                var FF = this.state.yAxisMap;
                return FF ? Object.entries(FF).reduce((function(FF, jF) {
                  var pF = qp(jF, 2),
                    HF = pF[0],
                    oF = pF[1];
                  return bp(bp({}, FF), {}, Op({}, HF, oF.scale))
                }), {}) : null
              }
            }, {
              key: "getXScaleByAxisId",
              value: function(FF) {
                var jF;
                return null === (jF = this.state.xAxisMap) || void 0 === jF || null === (jF = jF[FF]) || void 0 === jF ? void 0 : jF.scale
              }
            }, {
              key: "getYScaleByAxisId",
              value: function(FF) {
                var jF;
                return null === (jF = this.state.yAxisMap) || void 0 === jF || null === (jF = jF[FF]) || void 0 === jF ? void 0 : jF.scale
              }
            }, {
              key: "getItemByXY",
              value: function(FF) {
                var jF = this.state,
                  pF = jF.formattedGraphicalItems,
                  HF = jF.activeItem;
                if (pF && pF.length)
                  for (var oF = 0, vF = pF.length; oF < vF; oF++) {
                    var WF = pF[oF],
                      tF = WF.props,
                      KF = WF.item,
                      zF = void 0 !== KF.type.defaultProps ? bp(bp({}, KF.type.defaultProps), KF.props) : KF.props,
                      CF = (0, YF.l)(KF.type);
                    if ("Bar" === CF) {
                      var qF = (tF.data || []).find((function(jF) {
                        return (0, OF.f)(FF, jF)
                      }));
                      if (qF) return {
                        graphicalItem: WF,
                        payload: qF
                      }
                    } else if ("RadialBar" === CF) {
                      var gF = (tF.data || []).find((function(jF) {
                        return (0, Mj.e)(FF, jF)
                      }));
                      if (gF) return {
                        graphicalItem: WF,
                        payload: gF
                      }
                    } else if ((0, Aj.k)(WF, HF) || (0, Aj.o)(WF, HF) || (0, Aj.r)(WF, HF)) {
                      var iF = (0, Aj.i)({
                          graphicalItem: WF,
                          activeTooltipItem: HF,
                          itemData: zF.data
                        }),
                        lF = void 0 === zF.activeIndex ? iF : zF.activeIndex;
                      return {
                        graphicalItem: bp(bp({}, WF), {}, {
                          childIndex: lF
                        }),
                        payload: (0, Aj.r)(WF, HF) ? zF.data[iF] : WF.props.data[iF]
                      }
                    }
                  }
                return null
              }
            }, {
              key: "render",
              value: function() {
                var FF = this;
                if (!(0, YF.w)(this)) return null;
                var jF, pF, oF = this.props,
                  vF = oF.children,
                  WF = oF.className,
                  tF = oF.width,
                  KF = oF.height,
                  zF = oF.style,
                  CF = oF.compact,
                  qF = oF.title,
                  gF = oF.desc,
                  iF = gp(oF, Kp),
                  lF = (0, YF.b)(iF, !1);
                if (CF) return HF.createElement(Wp.e, {
                  state: this.state,
                  width: this.props.width,
                  height: this.props.height,
                  clipPathId: this.clipPathId
                }, HF.createElement(JF.c, Cp({}, lF, {
                  width: tF,
                  height: KF,
                  title: qF,
                  desc: gF
                }), this.renderClipPath(), (0, YF.u)(vF, this.renderMap)));
                this.props.accessibilityLayer && (lF.tabIndex = null !== (jF = this.props.tabIndex) && void 0 !== jF ? jF : 0, lF.role = null !== (pF = this.props.role) && void 0 !== pF ? pF : "application", lF.onKeyDown = function(jF) {
                  FF.accessibilityManager.keyboardEvent(jF)
                }, lF.onFocus = function() {
                  FF.accessibilityManager.focus()
                });
                var sF = this.parseEventsOfWrapper();
                return HF.createElement(Wp.e, {
                  state: this.state,
                  width: this.props.width,
                  height: this.props.height,
                  clipPathId: this.clipPathId
                }, HF.createElement("div", Cp({
                  className: (0, ZF.e)("recharts-wrapper", WF),
                  style: bp({
                    position: "relative",
                    cursor: "default",
                    width: tF,
                    height: KF
                  }, zF)
                }, sF, {
                  ref: function(jF) {
                    FF.container = jF
                  }
                }), HF.createElement(JF.c, Cp({}, lF, {
                  width: tF,
                  height: KF,
                  title: qF,
                  desc: gF,
                  style: Qp
                }), this.renderClipPath(), (0, YF.u)(vF, this.renderMap)), this.renderLegend(), this.renderTooltip()))
              }
            }], KF && ip(oF.prototype, KF), CF && ip(oF, CF), Object.defineProperty(oF, "prototype", {
              writable: !1
            }), oF;
            var oF, KF, CF
          }(HF.Component);
        Op(TF, "displayName", jF), Op(TF, "defaultProps", bp({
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
        }, XF)), Op(TF, "getDerivedStateFromProps", (function(FF, jF) {
          var pF = FF.dataKey,
            HF = FF.data,
            oF = FF.children,
            WF = FF.width,
            tF = FF.height,
            KF = FF.layout,
            zF = FF.stackOffset,
            CF = FF.margin,
            qF = jF.dataStartIndex,
            gF = jF.dataEndIndex;
          if (void 0 === jF.updateId) {
            var iF = Vp(FF);
            return bp(bp(bp({}, iF), {}, {
              updateId: 0
            }, MF(bp(bp({
              props: FF
            }, iF), {}, {
              updateId: 0
            }), jF)), {}, {
              prevDataKey: pF,
              prevData: HF,
              prevWidth: WF,
              prevHeight: tF,
              prevLayout: KF,
              prevStackOffset: zF,
              prevMargin: CF,
              prevChildren: oF
            })
          }
          if (pF !== jF.prevDataKey || HF !== jF.prevData || WF !== jF.prevWidth || tF !== jF.prevHeight || KF !== jF.prevLayout || zF !== jF.prevStackOffset || !(0, Tj.d)(CF, jF.prevMargin)) {
            var lF = Vp(FF),
              sF = {
                chartX: jF.chartX,
                chartY: jF.chartY,
                isTooltipActive: jF.isTooltipActive
              },
              ZF = bp(bp({}, xp(jF, HF, KF)), {}, {
                updateId: jF.updateId + 1
              }),
              yF = bp(bp(bp({}, lF), sF), ZF);
            return bp(bp(bp({}, yF), MF(bp({
              props: FF
            }, yF), jF)), {}, {
              prevDataKey: pF,
              prevData: HF,
              prevWidth: WF,
              prevHeight: tF,
              prevLayout: KF,
              prevStackOffset: zF,
              prevMargin: CF,
              prevChildren: oF
            })
          }
          if (!(0, YF.p)(oF, jF.prevChildren)) {
            var JF, RF, DF, hF, bF = (0, YF.h)(oF, cF),
              OF = bF && null !== (JF = null === (RF = bF.props) || void 0 === RF ? void 0 : RF.startIndex) && void 0 !== JF ? JF : qF,
              XF = bF && null !== (DF = null === (hF = bF.props) || void 0 === hF ? void 0 : hF.endIndex) && void 0 !== DF ? DF : gF,
              QF = OF !== qF || XF !== gF,
              mF = !vF()(HF) && !QF ? jF.updateId : jF.updateId + 1;
            return bp(bp({
              updateId: mF
            }, MF(bp(bp({
              props: FF
            }, jF), {}, {
              updateId: mF,
              dataStartIndex: OF,
              dataEndIndex: XF
            }), jF)), {}, {
              prevChildren: oF,
              dataStartIndex: OF,
              dataEndIndex: XF
            })
          }
          return null
        })), Op(TF, "renderActiveDot", (function(FF, jF, pF) {
          var oF;
          return oF = (0, HF.isValidElement)(FF) ? (0, HF.cloneElement)(FF, jF) : tF()(FF) ? FF(jF) : HF.createElement(bF.e, jF), HF.createElement(RF.b, {
            className: "recharts-active-dot",
            key: pF
          }, oF)
        }));
        var LF = (0, HF.forwardRef)((function(FF, jF) {
          return HF.createElement(TF, Cp({}, FF, {
            ref: jF
          }))
        }));
        return LF.displayName = TF.displayName, LF
      }
  },
  7555: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => HF
    });
    var HF = function(FF) {
      return null
    };
    HF.displayName = "Cell"
  },
  7496: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => MF
    });
    var HF = pF(51),
      oF = pF(6710),
      vF = pF.n(oF),
      WF = pF(6535),
      tF = pF.n(WF),
      KF = pF(6375),
      zF = pF.n(KF),
      CF = pF(6358),
      qF = pF(7405),
      gF = pF(6723),
      iF = pF(6436),
      lF = pF(7499);

    function sF(FF) {
      return sF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, sF(FF)
    }
    var ZF = ["offset"];

    function yF(FF) {
      return function(FF) {
        if (Array.isArray(FF)) return JF(FF)
      }(FF) || function(FF) {
        if ("undefined" !== typeof Symbol && null != FF[Symbol.iterator] || null != FF["@@iterator"]) return Array.from(FF)
      }(FF) || function(FF, jF) {
        if (!FF) return;
        if ("string" === typeof FF) return JF(FF, jF);
        var pF = Object.prototype.toString.call(FF).slice(8, -1);
        "Object" === pF && FF.constructor && (pF = FF.constructor.name);
        if ("Map" === pF || "Set" === pF) return Array.from(FF);
        if ("Arguments" === pF || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(pF)) return JF(FF, jF)
      }(FF) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function JF(FF, jF) {
      (null == jF || jF > FF.length) && (jF = FF.length);
      for (var pF = 0, HF = new Array(jF); pF < jF; pF++) HF[pF] = FF[pF];
      return HF
    }

    function RF(FF, jF) {
      if (null == FF) return {};
      var pF, HF, oF = function(FF, jF) {
        if (null == FF) return {};
        var pF = {};
        for (var HF in FF)
          if (Object.prototype.hasOwnProperty.call(FF, HF)) {
            if (jF.indexOf(HF) >= 0) continue;
            pF[HF] = FF[HF]
          } return pF
      }(FF, jF);
      if (Object.getOwnPropertySymbols) {
        var vF = Object.getOwnPropertySymbols(FF);
        for (HF = 0; HF < vF.length; HF++) pF = vF[HF], jF.indexOf(pF) >= 0 || Object.prototype.propertyIsEnumerable.call(FF, pF) && (oF[pF] = FF[pF])
      }
      return oF
    }

    function DF(FF, jF) {
      var pF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var HF = Object.getOwnPropertySymbols(FF);
        jF && (HF = HF.filter((function(jF) {
          return Object.getOwnPropertyDescriptor(FF, jF).enumerable
        }))), pF.push.apply(pF, HF)
      }
      return pF
    }

    function hF(FF) {
      for (var jF = 1; jF < arguments.length; jF++) {
        var pF = null != arguments[jF] ? arguments[jF] : {};
        jF % 2 ? DF(Object(pF), !0).forEach((function(jF) {
          bF(FF, jF, pF[jF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(pF)) : DF(Object(pF)).forEach((function(jF) {
          Object.defineProperty(FF, jF, Object.getOwnPropertyDescriptor(pF, jF))
        }))
      }
      return FF
    }

    function bF(FF, jF, pF) {
      return (jF = function(FF) {
        var jF = function(FF, jF) {
          if ("object" != sF(FF) || !FF) return FF;
          var pF = FF[Symbol.toPrimitive];
          if (void 0 !== pF) {
            var HF = pF.call(FF, jF || "default");
            if ("object" != sF(HF)) return HF;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === jF ? String : Number)(FF)
        }(FF, "string");
        return "symbol" == sF(jF) ? jF : jF + ""
      }(jF)) in FF ? Object.defineProperty(FF, jF, {
        value: pF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[jF] = pF, FF
    }

    function OF() {
      return OF = Object.assign ? Object.assign.bind() : function(FF) {
        for (var jF = 1; jF < arguments.length; jF++) {
          var pF = arguments[jF];
          for (var HF in pF) Object.prototype.hasOwnProperty.call(pF, HF) && (FF[HF] = pF[HF])
        }
        return FF
      }, OF.apply(this, arguments)
    }
    var YF = function(FF) {
        var jF = FF.value,
          pF = FF.formatter,
          HF = vF()(FF.children) ? jF : FF.children;
        return tF()(pF) ? pF(HF) : HF
      },
      XF = function(FF, jF, pF) {
        var oF, WF, tF = FF.position,
          KF = FF.viewBox,
          zF = FF.offset,
          qF = FF.className,
          gF = KF,
          sF = gF.cx,
          ZF = gF.cy,
          yF = gF.innerRadius,
          JF = gF.outerRadius,
          RF = gF.startAngle,
          DF = gF.endAngle,
          hF = gF.clockWise,
          bF = (yF + JF) / 2,
          YF = function(FF, jF) {
            return (0, iF.G)(jF - FF) * Math.min(Math.abs(jF - FF), 360)
          }(RF, DF),
          XF = YF >= 0 ? 1 : -1;
        "insideStart" === tF ? (oF = RF + XF * zF, WF = hF) : "insideEnd" === tF ? (oF = DF - XF * zF, WF = !hF) : "end" === tF && (oF = DF + XF * zF, WF = hF), WF = YF <= 0 ? WF : !WF;
        var QF = (0, lF.h)(sF, ZF, bF, oF),
          mF = (0, lF.h)(sF, ZF, bF, oF + 359 * (WF ? 1 : -1)),
          IF = "M".concat(QF.x, ",").concat(QF.y, "\n    A").concat(bF, ",").concat(bF, ",0,1,").concat(WF ? 0 : 1, ",\n    ").concat(mF.x, ",").concat(mF.y),
          MF = vF()(FF.id) ? (0, iF.J)("recharts-radial-line-") : FF.id;
        return HF.createElement("text", OF({}, pF, {
          dominantBaseline: "central",
          className: (0, CF.e)("recharts-radial-bar-label", qF)
        }), HF.createElement("defs", null, HF.createElement("path", {
          id: MF,
          d: IF
        })), HF.createElement("textPath", {
          xlinkHref: "#".concat(MF)
        }, jF))
      },
      QF = function(FF) {
        var jF = FF.viewBox,
          pF = FF.offset,
          HF = FF.position,
          oF = jF,
          vF = oF.cx,
          WF = oF.cy,
          tF = oF.innerRadius,
          KF = oF.outerRadius,
          zF = (oF.startAngle + oF.endAngle) / 2;
        if ("outside" === HF) {
          var CF = (0, lF.h)(vF, WF, KF + pF, zF),
            qF = CF.x;
          return {
            x: qF,
            y: CF.y,
            textAnchor: qF >= vF ? "start" : "end",
            verticalAnchor: "middle"
          }
        }
        if ("center" === HF) return {
          x: vF,
          y: WF,
          textAnchor: "middle",
          verticalAnchor: "middle"
        };
        if ("centerTop" === HF) return {
          x: vF,
          y: WF,
          textAnchor: "middle",
          verticalAnchor: "start"
        };
        if ("centerBottom" === HF) return {
          x: vF,
          y: WF,
          textAnchor: "middle",
          verticalAnchor: "end"
        };
        var gF = (tF + KF) / 2,
          iF = (0, lF.h)(vF, WF, gF, zF);
        return {
          x: iF.x,
          y: iF.y,
          textAnchor: "middle",
          verticalAnchor: "middle"
        }
      },
      mF = function(FF) {
        var jF = FF.viewBox,
          pF = FF.parentViewBox,
          HF = FF.offset,
          oF = FF.position,
          vF = jF,
          WF = vF.x,
          tF = vF.y,
          KF = vF.width,
          CF = vF.height,
          qF = CF >= 0 ? 1 : -1,
          gF = qF * HF,
          lF = qF > 0 ? "end" : "start",
          sF = qF > 0 ? "start" : "end",
          ZF = KF >= 0 ? 1 : -1,
          yF = ZF * HF,
          JF = ZF > 0 ? "end" : "start",
          RF = ZF > 0 ? "start" : "end";
        if ("top" === oF) return hF(hF({}, {
          x: WF + KF / 2,
          y: tF - qF * HF,
          textAnchor: "middle",
          verticalAnchor: lF
        }), pF ? {
          height: Math.max(tF - pF.y, 0),
          width: KF
        } : {});
        if ("bottom" === oF) return hF(hF({}, {
          x: WF + KF / 2,
          y: tF + CF + gF,
          textAnchor: "middle",
          verticalAnchor: sF
        }), pF ? {
          height: Math.max(pF.y + pF.height - (tF + CF), 0),
          width: KF
        } : {});
        if ("left" === oF) {
          var DF = {
            x: WF - yF,
            y: tF + CF / 2,
            textAnchor: JF,
            verticalAnchor: "middle"
          };
          return hF(hF({}, DF), pF ? {
            width: Math.max(DF.x - pF.x, 0),
            height: CF
          } : {})
        }
        if ("right" === oF) {
          var bF = {
            x: WF + KF + yF,
            y: tF + CF / 2,
            textAnchor: RF,
            verticalAnchor: "middle"
          };
          return hF(hF({}, bF), pF ? {
            width: Math.max(pF.x + pF.width - bF.x, 0),
            height: CF
          } : {})
        }
        var OF = pF ? {
          width: KF,
          height: CF
        } : {};
        return "insideLeft" === oF ? hF({
          x: WF + yF,
          y: tF + CF / 2,
          textAnchor: RF,
          verticalAnchor: "middle"
        }, OF) : "insideRight" === oF ? hF({
          x: WF + KF - yF,
          y: tF + CF / 2,
          textAnchor: JF,
          verticalAnchor: "middle"
        }, OF) : "insideTop" === oF ? hF({
          x: WF + KF / 2,
          y: tF + gF,
          textAnchor: "middle",
          verticalAnchor: sF
        }, OF) : "insideBottom" === oF ? hF({
          x: WF + KF / 2,
          y: tF + CF - gF,
          textAnchor: "middle",
          verticalAnchor: lF
        }, OF) : "insideTopLeft" === oF ? hF({
          x: WF + yF,
          y: tF + gF,
          textAnchor: RF,
          verticalAnchor: sF
        }, OF) : "insideTopRight" === oF ? hF({
          x: WF + KF - yF,
          y: tF + gF,
          textAnchor: JF,
          verticalAnchor: sF
        }, OF) : "insideBottomLeft" === oF ? hF({
          x: WF + yF,
          y: tF + CF - gF,
          textAnchor: RF,
          verticalAnchor: lF
        }, OF) : "insideBottomRight" === oF ? hF({
          x: WF + KF - yF,
          y: tF + CF - gF,
          textAnchor: JF,
          verticalAnchor: lF
        }, OF) : zF()(oF) && ((0, iF.A)(oF.x) || (0, iF.E)(oF.x)) && ((0, iF.A)(oF.y) || (0, iF.E)(oF.y)) ? hF({
          x: WF + (0, iF.r)(oF.x, KF),
          y: tF + (0, iF.r)(oF.y, CF),
          textAnchor: "end",
          verticalAnchor: "end"
        }, OF) : hF({
          x: WF + KF / 2,
          y: tF + CF / 2,
          textAnchor: "middle",
          verticalAnchor: "middle"
        }, OF)
      },
      IF = function(FF) {
        return "cx" in FF && (0, iF.A)(FF.cx)
      };

    function MF(FF) {
      var jF, pF = FF.offset,
        oF = hF({
          offset: void 0 === pF ? 5 : pF
        }, RF(FF, ZF)),
        WF = oF.viewBox,
        KF = oF.position,
        zF = oF.value,
        iF = oF.children,
        lF = oF.content,
        sF = oF.className,
        yF = void 0 === sF ? "" : sF,
        JF = oF.textBreakAll;
      if (!WF || vF()(zF) && vF()(iF) && !(0, HF.isValidElement)(lF) && !tF()(lF)) return null;
      if ((0, HF.isValidElement)(lF)) return (0, HF.cloneElement)(lF, oF);
      if (tF()(lF)) {
        if (jF = (0, HF.createElement)(lF, oF), (0, HF.isValidElement)(jF)) return jF
      } else jF = YF(oF);
      var DF = IF(WF),
        bF = (0, gF.b)(oF, !0);
      if (DF && ("insideStart" === KF || "insideEnd" === KF || "end" === KF)) return XF(oF, jF, bF);
      var MF = DF ? QF(oF) : mF(oF);
      return HF.createElement(qF.b, OF({
        className: (0, CF.e)("recharts-label", yF)
      }, bF, MF, {
        breakAll: JF
      }), jF)
    }
    MF.displayName = "Label";
    var TF = function(FF) {
      var jF = FF.cx,
        pF = FF.cy,
        HF = FF.angle,
        oF = FF.startAngle,
        vF = FF.endAngle,
        WF = FF.r,
        tF = FF.radius,
        KF = FF.innerRadius,
        zF = FF.outerRadius,
        CF = FF.x,
        qF = FF.y,
        gF = FF.top,
        lF = FF.left,
        sF = FF.width,
        ZF = FF.height,
        yF = FF.clockWise,
        JF = FF.labelViewBox;
      if (JF) return JF;
      if ((0, iF.A)(sF) && (0, iF.A)(ZF)) {
        if ((0, iF.A)(CF) && (0, iF.A)(qF)) return {
          x: CF,
          y: qF,
          width: sF,
          height: ZF
        };
        if ((0, iF.A)(gF) && (0, iF.A)(lF)) return {
          x: gF,
          y: lF,
          width: sF,
          height: ZF
        }
      }
      return (0, iF.A)(CF) && (0, iF.A)(qF) ? {
        x: CF,
        y: qF,
        width: 0,
        height: 0
      } : (0, iF.A)(jF) && (0, iF.A)(pF) ? {
        cx: jF,
        cy: pF,
        startAngle: oF || HF || 0,
        endAngle: vF || HF || 0,
        innerRadius: KF || 0,
        outerRadius: zF || tF || WF || 0,
        clockWise: yF
      } : FF.viewBox ? FF.viewBox : {}
    };
    MF.parseViewBox = TF, MF.renderCallByParent = function(FF, jF) {
      var pF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!FF || !FF.children && pF && !FF.label) return null;
      var oF = FF.children,
        vF = TF(FF),
        WF = (0, gF.f)(oF, MF).map((function(FF, pF) {
          return (0, HF.cloneElement)(FF, {
            viewBox: jF || vF,
            key: "label-".concat(pF)
          })
        }));
      if (!pF) return WF;
      var KF = function(FF, jF) {
        return FF ? !0 === FF ? HF.createElement(MF, {
          key: "label-implicit",
          viewBox: jF
        }) : (0, iF.z)(FF) ? HF.createElement(MF, {
          key: "label-implicit",
          viewBox: jF,
          value: FF
        }) : (0, HF.isValidElement)(FF) ? FF.type === MF ? (0, HF.cloneElement)(FF, {
          key: "label-implicit",
          viewBox: jF
        }) : HF.createElement(MF, {
          key: "label-implicit",
          content: FF,
          viewBox: jF
        }) : tF()(FF) ? HF.createElement(MF, {
          key: "label-implicit",
          content: FF,
          viewBox: jF
        }) : zF()(FF) ? HF.createElement(MF, OF({
          viewBox: jF
        }, FF, {
          key: "label-implicit"
        })) : null : null
      }(FF.label, jF || vF);
      return [KF].concat(yF(WF))
    }
  },
  7560: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => mF
    });
    var HF = pF(51),
      oF = pF(6710),
      vF = pF.n(oF),
      WF = pF(6375),
      tF = pF.n(WF),
      KF = pF(6535),
      zF = pF.n(KF),
      CF = pF(7566),
      qF = pF.n(CF),
      gF = pF(7496),
      iF = pF(7253),
      lF = pF(6723),
      sF = pF(7416);

    function ZF(FF) {
      return ZF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, ZF(FF)
    }
    var yF = ["valueAccessor"],
      JF = ["data", "dataKey", "clockWise", "id", "textBreakAll"];

    function RF(FF) {
      return function(FF) {
        if (Array.isArray(FF)) return DF(FF)
      }(FF) || function(FF) {
        if ("undefined" !== typeof Symbol && null != FF[Symbol.iterator] || null != FF["@@iterator"]) return Array.from(FF)
      }(FF) || function(FF, jF) {
        if (!FF) return;
        if ("string" === typeof FF) return DF(FF, jF);
        var pF = Object.prototype.toString.call(FF).slice(8, -1);
        "Object" === pF && FF.constructor && (pF = FF.constructor.name);
        if ("Map" === pF || "Set" === pF) return Array.from(FF);
        if ("Arguments" === pF || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(pF)) return DF(FF, jF)
      }(FF) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function DF(FF, jF) {
      (null == jF || jF > FF.length) && (jF = FF.length);
      for (var pF = 0, HF = new Array(jF); pF < jF; pF++) HF[pF] = FF[pF];
      return HF
    }

    function hF() {
      return hF = Object.assign ? Object.assign.bind() : function(FF) {
        for (var jF = 1; jF < arguments.length; jF++) {
          var pF = arguments[jF];
          for (var HF in pF) Object.prototype.hasOwnProperty.call(pF, HF) && (FF[HF] = pF[HF])
        }
        return FF
      }, hF.apply(this, arguments)
    }

    function bF(FF, jF) {
      var pF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var HF = Object.getOwnPropertySymbols(FF);
        jF && (HF = HF.filter((function(jF) {
          return Object.getOwnPropertyDescriptor(FF, jF).enumerable
        }))), pF.push.apply(pF, HF)
      }
      return pF
    }

    function OF(FF) {
      for (var jF = 1; jF < arguments.length; jF++) {
        var pF = null != arguments[jF] ? arguments[jF] : {};
        jF % 2 ? bF(Object(pF), !0).forEach((function(jF) {
          YF(FF, jF, pF[jF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(pF)) : bF(Object(pF)).forEach((function(jF) {
          Object.defineProperty(FF, jF, Object.getOwnPropertyDescriptor(pF, jF))
        }))
      }
      return FF
    }

    function YF(FF, jF, pF) {
      return (jF = function(FF) {
        var jF = function(FF, jF) {
          if ("object" != ZF(FF) || !FF) return FF;
          var pF = FF[Symbol.toPrimitive];
          if (void 0 !== pF) {
            var HF = pF.call(FF, jF || "default");
            if ("object" != ZF(HF)) return HF;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === jF ? String : Number)(FF)
        }(FF, "string");
        return "symbol" == ZF(jF) ? jF : jF + ""
      }(jF)) in FF ? Object.defineProperty(FF, jF, {
        value: pF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[jF] = pF, FF
    }

    function XF(FF, jF) {
      if (null == FF) return {};
      var pF, HF, oF = function(FF, jF) {
        if (null == FF) return {};
        var pF = {};
        for (var HF in FF)
          if (Object.prototype.hasOwnProperty.call(FF, HF)) {
            if (jF.indexOf(HF) >= 0) continue;
            pF[HF] = FF[HF]
          } return pF
      }(FF, jF);
      if (Object.getOwnPropertySymbols) {
        var vF = Object.getOwnPropertySymbols(FF);
        for (HF = 0; HF < vF.length; HF++) pF = vF[HF], jF.indexOf(pF) >= 0 || Object.prototype.propertyIsEnumerable.call(FF, pF) && (oF[pF] = FF[pF])
      }
      return oF
    }
    var QF = function(FF) {
      return Array.isArray(FF.value) ? qF()(FF.value) : FF.value
    };

    function mF(FF) {
      var jF = FF.valueAccessor,
        pF = void 0 === jF ? QF : jF,
        oF = XF(FF, yF),
        WF = oF.data,
        tF = oF.dataKey,
        KF = oF.clockWise,
        zF = oF.id,
        CF = oF.textBreakAll,
        qF = XF(oF, JF);
      return WF && WF.length ? HF.createElement(iF.b, {
        className: "recharts-label-list"
      }, WF.map((function(FF, jF) {
        var oF = vF()(tF) ? pF(FF, jF) : (0, sF.Z)(FF && FF.payload, tF),
          WF = vF()(zF) ? {} : {
            id: "".concat(zF, "-").concat(jF)
          };
        return HF.createElement(gF.d, hF({}, (0, lF.b)(FF, !0), qF, WF, {
          parentViewBox: FF.parentViewBox,
          value: oF,
          textBreakAll: CF,
          viewBox: gF.d.parseViewBox(vF()(KF) ? FF : OF(OF({}, FF), {}, {
            clockWise: KF
          })),
          key: "label-".concat(jF),
          index: jF
        }))
      }))) : null
    }
    mF.displayName = "LabelList", mF.renderCallByParent = function(FF, jF) {
      var pF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!FF || !FF.children && pF && !FF.label) return null;
      var oF = FF.children,
        vF = (0, lF.f)(oF, mF).map((function(FF, pF) {
          return (0, HF.cloneElement)(FF, {
            data: jF,
            key: "labelList-".concat(pF)
          })
        }));
      return pF ? [function(FF, jF) {
        return FF ? !0 === FF ? HF.createElement(mF, {
          key: "labelList-implicit",
          data: jF
        }) : HF.isValidElement(FF) || zF()(FF) ? HF.createElement(mF, {
          key: "labelList-implicit",
          data: jF,
          content: FF
        }) : tF()(FF) ? HF.createElement(mF, hF({
          data: jF
        }, FF, {
          key: "labelList-implicit"
        })) : null : null
      }(FF.label, jF)].concat(RF(vF)) : vF
    }
  },
  7322: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => nF
    });
    var HF = pF(51),
      oF = pF(6535),
      vF = pF.n(oF),
      WF = pF(6358),
      tF = pF(6718),
      KF = pF(7245),
      zF = pF(7325),
      CF = pF(6752);

    function qF(FF) {
      return qF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, qF(FF)
    }

    function gF() {
      return gF = Object.assign ? Object.assign.bind() : function(FF) {
        for (var jF = 1; jF < arguments.length; jF++) {
          var pF = arguments[jF];
          for (var HF in pF) Object.prototype.hasOwnProperty.call(pF, HF) && (FF[HF] = pF[HF])
        }
        return FF
      }, gF.apply(this, arguments)
    }

    function iF(FF, jF) {
      var pF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var HF = Object.getOwnPropertySymbols(FF);
        jF && (HF = HF.filter((function(jF) {
          return Object.getOwnPropertyDescriptor(FF, jF).enumerable
        }))), pF.push.apply(pF, HF)
      }
      return pF
    }

    function lF(FF, jF) {
      for (var pF = 0; pF < jF.length; pF++) {
        var HF = jF[pF];
        HF.enumerable = HF.enumerable || !1, HF.configurable = !0, "value" in HF && (HF.writable = !0), Object.defineProperty(FF, DF(HF.key), HF)
      }
    }

    function sF(FF, jF, pF) {
      return jF = yF(jF),
        function(FF, jF) {
          if (jF && ("object" === qF(jF) || "function" === typeof jF)) return jF;
          if (void 0 !== jF) throw new TypeError("Derived constructors may only return object or undefined");
          return function(FF) {
            if (void 0 === FF) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return FF
          }(FF)
        }(FF, ZF() ? Reflect.construct(jF, pF || [], yF(FF).constructor) : jF.apply(FF, pF))
    }

    function ZF() {
      try {
        var FF = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (FF) {}
      return (ZF = function() {
        return !!FF
      })()
    }

    function yF(FF) {
      return yF = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(FF) {
        return FF.__proto__ || Object.getPrototypeOf(FF)
      }, yF(FF)
    }

    function JF(FF, jF) {
      return JF = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(FF, jF) {
        return FF.__proto__ = jF, FF
      }, JF(FF, jF)
    }

    function RF(FF, jF, pF) {
      return (jF = DF(jF)) in FF ? Object.defineProperty(FF, jF, {
        value: pF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[jF] = pF, FF
    }

    function DF(FF) {
      var jF = function(FF, jF) {
        if ("object" != qF(FF) || !FF) return FF;
        var pF = FF[Symbol.toPrimitive];
        if (void 0 !== pF) {
          var HF = pF.call(FF, jF || "default");
          if ("object" != qF(HF)) return HF;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === jF ? String : Number)(FF)
      }(FF, "string");
      return "symbol" == qF(jF) ? jF : jF + ""
    }
    var hF = 32,
      bF = function(FF) {
        function jF() {
          return function(FF, jF) {
            if (!(FF instanceof jF)) throw new TypeError("Cannot call a class as a function")
          }(this, jF), sF(this, jF, arguments)
        }
        return function(FF, jF) {
          if ("function" !== typeof jF && null !== jF) throw new TypeError("Super expression must either be null or a function");
          FF.prototype = Object.create(jF && jF.prototype, {
            constructor: {
              value: FF,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(FF, "prototype", {
            writable: !1
          }), jF && JF(FF, jF)
        }(jF, FF), pF = jF, oF = [{
          key: "renderIcon",
          value: function(FF) {
            var jF = this.props.inactiveColor,
              pF = 16,
              oF = hF / 6,
              vF = hF / 3,
              WF = FF.inactive ? jF : FF.color;
            if ("plainline" === FF.type) return HF.createElement("line", {
              strokeWidth: 4,
              fill: "none",
              stroke: WF,
              strokeDasharray: FF.payload.strokeDasharray,
              x1: 0,
              y1: pF,
              x2: hF,
              y2: pF,
              className: "recharts-legend-icon"
            });
            if ("line" === FF.type) return HF.createElement("path", {
              strokeWidth: 4,
              fill: "none",
              stroke: WF,
              d: "M0,".concat(pF, "h").concat(vF, "\n            A").concat(oF, ",").concat(oF, ",0,1,1,").concat(2 * vF, ",").concat(pF, "\n            H").concat(hF, "M").concat(2 * vF, ",").concat(pF, "\n            A").concat(oF, ",").concat(oF, ",0,1,1,").concat(vF, ",").concat(pF),
              className: "recharts-legend-icon"
            });
            if ("rect" === FF.type) return HF.createElement("path", {
              stroke: "none",
              fill: WF,
              d: "M0,".concat(4, "h").concat(hF, "v").concat(24, "h").concat(-32, "z"),
              className: "recharts-legend-icon"
            });
            if (HF.isValidElement(FF.legendIcon)) {
              var tF = function(FF) {
                for (var jF = 1; jF < arguments.length; jF++) {
                  var pF = null != arguments[jF] ? arguments[jF] : {};
                  jF % 2 ? iF(Object(pF), !0).forEach((function(jF) {
                    RF(FF, jF, pF[jF])
                  })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(pF)) : iF(Object(pF)).forEach((function(jF) {
                    Object.defineProperty(FF, jF, Object.getOwnPropertyDescriptor(pF, jF))
                  }))
                }
                return FF
              }({}, FF);
              return delete tF.legendIcon, HF.cloneElement(FF.legendIcon, tF)
            }
            return HF.createElement(zF.b, {
              fill: WF,
              cx: pF,
              cy: pF,
              size: hF,
              sizeType: "diameter",
              type: FF.type
            })
          }
        }, {
          key: "renderItems",
          value: function() {
            var FF = this,
              jF = this.props,
              pF = jF.payload,
              oF = jF.iconSize,
              zF = jF.layout,
              qF = jF.formatter,
              iF = jF.inactiveColor,
              lF = {
                x: 0,
                y: 0,
                width: hF,
                height: hF
              },
              sF = {
                display: "horizontal" === zF ? "inline-block" : "block",
                marginRight: 10
              },
              ZF = {
                display: "inline-block",
                verticalAlign: "middle",
                marginRight: 4
              };
            return pF.map((function(jF, pF) {
              var zF = jF.formatter || qF,
                yF = (0, WF.e)(RF(RF({
                  "recharts-legend-item": !0
                }, "legend-item-".concat(pF), !0), "inactive", jF.inactive));
              if ("none" === jF.type) return null;
              var JF = vF()(jF.value) ? null : jF.value;
              (0, tF.c)(!vF()(jF.value), 'The name property is also required when using a function for the dataKey of a chart\'s cartesian components. Ex: <Bar name="Name of my Data"/>');
              var DF = jF.inactive ? iF : jF.color;
              return HF.createElement("li", gF({
                className: yF,
                style: sF,
                key: "legend-item-".concat(pF)
              }, (0, CF.n)(FF.props, jF, pF)), HF.createElement(KF.c, {
                width: oF,
                height: oF,
                viewBox: lF,
                style: ZF
              }, FF.renderIcon(jF)), HF.createElement("span", {
                className: "recharts-legend-item-text",
                style: {
                  color: DF
                }
              }, zF ? zF(JF, jF, pF) : JF))
            }))
          }
        }, {
          key: "render",
          value: function() {
            var FF = this.props,
              jF = FF.payload,
              pF = FF.layout,
              oF = FF.align;
            if (!jF || !jF.length) return null;
            var vF = {
              padding: 0,
              margin: 0,
              textAlign: "horizontal" === pF ? oF : "left"
            };
            return HF.createElement("ul", {
              className: "recharts-default-legend",
              style: vF
            }, this.renderItems())
          }
        }], oF && lF(pF.prototype, oF), qF && lF(pF, qF), Object.defineProperty(pF, "prototype", {
          writable: !1
        }), pF;
        var pF, oF, qF
      }(HF.PureComponent);
    RF(bF, "displayName", "Legend"), RF(bF, "defaultProps", {
      iconSize: 14,
      layout: "horizontal",
      align: "center",
      verticalAlign: "middle",
      inactiveColor: "#ccc"
    });
    var OF = pF(6436),
      YF = pF(7274);

    function XF(FF) {
      return XF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, XF(FF)
    }
    var QF = ["ref"];

    function mF(FF, jF) {
      var pF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var HF = Object.getOwnPropertySymbols(FF);
        jF && (HF = HF.filter((function(jF) {
          return Object.getOwnPropertyDescriptor(FF, jF).enumerable
        }))), pF.push.apply(pF, HF)
      }
      return pF
    }

    function IF(FF) {
      for (var jF = 1; jF < arguments.length; jF++) {
        var pF = null != arguments[jF] ? arguments[jF] : {};
        jF % 2 ? mF(Object(pF), !0).forEach((function(jF) {
          aF(FF, jF, pF[jF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(pF)) : mF(Object(pF)).forEach((function(jF) {
          Object.defineProperty(FF, jF, Object.getOwnPropertyDescriptor(pF, jF))
        }))
      }
      return FF
    }

    function MF(FF, jF) {
      for (var pF = 0; pF < jF.length; pF++) {
        var HF = jF[pF];
        HF.enumerable = HF.enumerable || !1, HF.configurable = !0, "value" in HF && (HF.writable = !0), Object.defineProperty(FF, VF(HF.key), HF)
      }
    }

    function TF(FF, jF, pF) {
      return jF = xF(jF),
        function(FF, jF) {
          if (jF && ("object" === XF(jF) || "function" === typeof jF)) return jF;
          if (void 0 !== jF) throw new TypeError("Derived constructors may only return object or undefined");
          return function(FF) {
            if (void 0 === FF) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return FF
          }(FF)
        }(FF, LF() ? Reflect.construct(jF, pF || [], xF(FF).constructor) : jF.apply(FF, pF))
    }

    function LF() {
      try {
        var FF = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (FF) {}
      return (LF = function() {
        return !!FF
      })()
    }

    function xF(FF) {
      return xF = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(FF) {
        return FF.__proto__ || Object.getPrototypeOf(FF)
      }, xF(FF)
    }

    function fF(FF, jF) {
      return fF = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(FF, jF) {
        return FF.__proto__ = jF, FF
      }, fF(FF, jF)
    }

    function aF(FF, jF, pF) {
      return (jF = VF(jF)) in FF ? Object.defineProperty(FF, jF, {
        value: pF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[jF] = pF, FF
    }

    function VF(FF) {
      var jF = function(FF, jF) {
        if ("object" != XF(FF) || !FF) return FF;
        var pF = FF[Symbol.toPrimitive];
        if (void 0 !== pF) {
          var HF = pF.call(FF, jF || "default");
          if ("object" != XF(HF)) return HF;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === jF ? String : Number)(FF)
      }(FF, "string");
      return "symbol" == XF(jF) ? jF : jF + ""
    }

    function EF(FF, jF) {
      if (null == FF) return {};
      var pF, HF, oF = function(FF, jF) {
        if (null == FF) return {};
        var pF = {};
        for (var HF in FF)
          if (Object.prototype.hasOwnProperty.call(FF, HF)) {
            if (jF.indexOf(HF) >= 0) continue;
            pF[HF] = FF[HF]
          } return pF
      }(FF, jF);
      if (Object.getOwnPropertySymbols) {
        var vF = Object.getOwnPropertySymbols(FF);
        for (HF = 0; HF < vF.length; HF++) pF = vF[HF], jF.indexOf(pF) >= 0 || Object.prototype.propertyIsEnumerable.call(FF, pF) && (oF[pF] = FF[pF])
      }
      return oF
    }

    function dF(FF) {
      return FF.value
    }
    var nF = function(FF) {
      function jF() {
        var FF;
        ! function(FF, jF) {
          if (!(FF instanceof jF)) throw new TypeError("Cannot call a class as a function")
        }(this, jF);
        for (var pF = arguments.length, HF = new Array(pF), oF = 0; oF < pF; oF++) HF[oF] = arguments[oF];
        return aF(FF = TF(this, jF, [].concat(HF)), "lastBoundingBox", {
          width: -1,
          height: -1
        }), FF
      }
      return function(FF, jF) {
        if ("function" !== typeof jF && null !== jF) throw new TypeError("Super expression must either be null or a function");
        FF.prototype = Object.create(jF && jF.prototype, {
          constructor: {
            value: FF,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(FF, "prototype", {
          writable: !1
        }), jF && fF(FF, jF)
      }(jF, FF), pF = jF, vF = [{
        key: "getWithHeight",
        value: function(FF, jF) {
          var pF = IF(IF({}, this.defaultProps), FF.props).layout;
          return "vertical" === pF && (0, OF.A)(FF.props.height) ? {
            height: FF.props.height
          } : "horizontal" === pF ? {
            width: FF.props.width || jF
          } : null
        }
      }], (oF = [{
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
            var FF = this.wrapperNode.getBoundingClientRect();
            return FF.height = this.wrapperNode.offsetHeight, FF.width = this.wrapperNode.offsetWidth, FF
          }
          return null
        }
      }, {
        key: "updateBBox",
        value: function() {
          var FF = this.props.onBBoxUpdate,
            jF = this.getBBox();
          jF ? (Math.abs(jF.width - this.lastBoundingBox.width) > 1 || Math.abs(jF.height - this.lastBoundingBox.height) > 1) && (this.lastBoundingBox.width = jF.width, this.lastBoundingBox.height = jF.height, FF && FF(jF)) : -1 === this.lastBoundingBox.width && -1 === this.lastBoundingBox.height || (this.lastBoundingBox.width = -1, this.lastBoundingBox.height = -1, FF && FF(null))
        }
      }, {
        key: "getBBoxSnapshot",
        value: function() {
          return this.lastBoundingBox.width >= 0 && this.lastBoundingBox.height >= 0 ? IF({}, this.lastBoundingBox) : {
            width: 0,
            height: 0
          }
        }
      }, {
        key: "getDefaultPosition",
        value: function(FF) {
          var jF, pF, HF = this.props,
            oF = HF.layout,
            vF = HF.align,
            WF = HF.verticalAlign,
            tF = HF.margin,
            KF = HF.chartWidth,
            zF = HF.chartHeight;
          return FF && (void 0 !== FF.left && null !== FF.left || void 0 !== FF.right && null !== FF.right) || (jF = "center" === vF && "vertical" === oF ? {
            left: ((KF || 0) - this.getBBoxSnapshot().width) / 2
          } : "right" === vF ? {
            right: tF && tF.right || 0
          } : {
            left: tF && tF.left || 0
          }), FF && (void 0 !== FF.top && null !== FF.top || void 0 !== FF.bottom && null !== FF.bottom) || (pF = "middle" === WF ? {
            top: ((zF || 0) - this.getBBoxSnapshot().height) / 2
          } : "bottom" === WF ? {
            bottom: tF && tF.bottom || 0
          } : {
            top: tF && tF.top || 0
          }), IF(IF({}, jF), pF)
        }
      }, {
        key: "render",
        value: function() {
          var FF = this,
            jF = this.props,
            pF = jF.content,
            oF = jF.width,
            vF = jF.height,
            WF = jF.wrapperStyle,
            tF = jF.payloadUniqBy,
            KF = jF.payload,
            zF = IF(IF({
              position: "absolute",
              width: oF || "auto",
              height: vF || "auto"
            }, this.getDefaultPosition(WF)), WF);
          return HF.createElement("div", {
            className: "recharts-legend-wrapper",
            style: zF,
            ref: function(jF) {
              FF.wrapperNode = jF
            }
          }, function(FF, jF) {
            if (HF.isValidElement(FF)) return HF.cloneElement(FF, jF);
            if ("function" === typeof FF) return HF.createElement(FF, jF);
            jF.ref;
            var pF = EF(jF, QF);
            return HF.createElement(bF, pF)
          }(pF, IF(IF({}, this.props), {}, {
            payload: (0, YF.d)(KF, tF, dF)
          })))
        }
      }]) && MF(pF.prototype, oF), vF && MF(pF, vF), Object.defineProperty(pF, "prototype", {
        writable: !1
      }), pF;
      var pF, oF, vF
    }(HF.PureComponent);
    aF(nF, "displayName", "Legend"), aF(nF, "defaultProps", {
      iconSize: 14,
      layout: "horizontal",
      align: "center",
      verticalAlign: "bottom"
    })
  },
  6355: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => ZF
    });
    var HF = pF(6358),
      oF = pF(51),
      vF = pF(6365),
      WF = pF.n(vF),
      tF = pF(6436),
      KF = pF(6718),
      zF = pF(6723);

    function CF(FF) {
      return CF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, CF(FF)
    }

    function qF(FF, jF) {
      var pF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var HF = Object.getOwnPropertySymbols(FF);
        jF && (HF = HF.filter((function(jF) {
          return Object.getOwnPropertyDescriptor(FF, jF).enumerable
        }))), pF.push.apply(pF, HF)
      }
      return pF
    }

    function gF(FF) {
      for (var jF = 1; jF < arguments.length; jF++) {
        var pF = null != arguments[jF] ? arguments[jF] : {};
        jF % 2 ? qF(Object(pF), !0).forEach((function(jF) {
          iF(FF, jF, pF[jF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(pF)) : qF(Object(pF)).forEach((function(jF) {
          Object.defineProperty(FF, jF, Object.getOwnPropertyDescriptor(pF, jF))
        }))
      }
      return FF
    }

    function iF(FF, jF, pF) {
      return (jF = function(FF) {
        var jF = function(FF, jF) {
          if ("object" != CF(FF) || !FF) return FF;
          var pF = FF[Symbol.toPrimitive];
          if (void 0 !== pF) {
            var HF = pF.call(FF, jF || "default");
            if ("object" != CF(HF)) return HF;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === jF ? String : Number)(FF)
        }(FF, "string");
        return "symbol" == CF(jF) ? jF : jF + ""
      }(jF)) in FF ? Object.defineProperty(FF, jF, {
        value: pF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[jF] = pF, FF
    }

    function lF(FF, jF) {
      return function(FF) {
        if (Array.isArray(FF)) return FF
      }(FF) || function(FF, jF) {
        var pF = null == FF ? null : "undefined" != typeof Symbol && FF[Symbol.iterator] || FF["@@iterator"];
        if (null != pF) {
          var HF, oF, vF, WF, tF = [],
            KF = !0,
            zF = !1;
          try {
            if (vF = (pF = pF.call(FF)).next, 0 === jF) {
              if (Object(pF) !== pF) return;
              KF = !1
            } else
              for (; !(KF = (HF = vF.call(pF)).done) && (tF.push(HF.value), tF.length !== jF); KF = !0);
          } catch (FF) {
            zF = !0, oF = FF
          } finally {
            try {
              if (!KF && null != pF.return && (WF = pF.return(), Object(WF) !== WF)) return
            } finally {
              if (zF) throw oF
            }
          }
          return tF
        }
      }(FF, jF) || function(FF, jF) {
        if (!FF) return;
        if ("string" === typeof FF) return sF(FF, jF);
        var pF = Object.prototype.toString.call(FF).slice(8, -1);
        "Object" === pF && FF.constructor && (pF = FF.constructor.name);
        if ("Map" === pF || "Set" === pF) return Array.from(FF);
        if ("Arguments" === pF || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(pF)) return sF(FF, jF)
      }(FF, jF) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function sF(FF, jF) {
      (null == jF || jF > FF.length) && (jF = FF.length);
      for (var pF = 0, HF = new Array(jF); pF < jF; pF++) HF[pF] = FF[pF];
      return HF
    }
    var ZF = (0, oF.forwardRef)((function(FF, jF) {
      var pF = FF.aspect,
        vF = FF.initialDimension,
        CF = void 0 === vF ? {
          width: -1,
          height: -1
        } : vF,
        qF = FF.width,
        iF = void 0 === qF ? "100%" : qF,
        sF = FF.height,
        ZF = void 0 === sF ? "100%" : sF,
        yF = FF.minWidth,
        JF = void 0 === yF ? 0 : yF,
        RF = FF.minHeight,
        DF = FF.maxHeight,
        hF = FF.children,
        bF = FF.debounce,
        OF = void 0 === bF ? 0 : bF,
        YF = FF.id,
        XF = FF.className,
        QF = FF.RJ,
        mF = FF.style,
        IF = void 0 === mF ? {} : mF,
        MF = (0, oF.useRef)(null),
        TF = (0, oF.useRef)();
      TF.current = QF, (0, oF.useImperativeHandle)(jF, (function() {
        return Object.defineProperty(MF.current, "current", {
          get: function() {
            return console.warn("The usage of ref.current.current is deprecated and will no longer be supported."), MF.current
          },
          configurable: !0
        })
      }));
      var LF = lF((0, oF.useState)({
          containerWidth: CF.width,
          containerHeight: CF.height
        }), 2),
        xF = LF[0],
        fF = LF[1],
        aF = (0, oF.useCallback)((function(FF, jF) {
          fF((function(pF) {
            var HF = Math.round(FF),
              oF = Math.round(jF);
            return pF.containerWidth === HF && pF.containerHeight === oF ? pF : {
              containerWidth: HF,
              containerHeight: oF
            }
          }))
        }), []);
      (0, oF.useEffect)((function() {
        var FF = function(FF) {
          var jF, pF = FF[0].contentRect,
            HF = pF.width,
            oF = pF.height;
          aF(HF, oF), null === (jF = TF.current) || void 0 === jF || jF.call(TF, HF, oF)
        };
        OF > 0 && (FF = WF()(FF, OF, {
          trailing: !0,
          leading: !1
        }));
        var jF = new ResizeObserver(FF),
          pF = MF.current.getBoundingClientRect(),
          HF = pF.width,
          oF = pF.height;
        return aF(HF, oF), jF.observe(MF.current),
          function() {
            jF.disconnect()
          }
      }), [aF, OF]);
      var VF = (0, oF.useMemo)((function() {
        var FF = xF.containerWidth,
          jF = xF.containerHeight;
        if (FF < 0 || jF < 0) return null;
        (0, KF.c)((0, tF.E)(iF) || (0, tF.E)(ZF), "The width(%s) and height(%s) are both fixed numbers,\n       maybe you don't need to use a ResponsiveContainer.", iF, ZF), (0, KF.c)(!pF || pF > 0, "The aspect(%s) must be greater than zero.", pF);
        var HF = (0, tF.E)(iF) ? FF : iF,
          vF = (0, tF.E)(ZF) ? jF : ZF;
        pF && pF > 0 && (HF ? vF = HF / pF : vF && (HF = vF * pF), DF && vF > DF && (vF = DF)), (0, KF.c)(HF > 0 || vF > 0, "The width(%s) and height(%s) of chart should be greater than 0,\n       please check the style of container, or the props width(%s) and height(%s),\n       or add a minWidth(%s) or minHeight(%s) or use aspect(%s) to control the\n       height and width.", HF, vF, iF, ZF, JF, RF, pF);
        var WF = !Array.isArray(hF) && (0, zF.l)(hF.type).endsWith("Chart");
        return oF.Children.map(hF, (function(FF) {
          return oF.isValidElement(FF) ? (0, oF.cloneElement)(FF, gF({
            width: HF,
            height: vF
          }, WF ? {
            style: gF({
              height: "100%",
              width: "100%",
              maxHeight: vF,
              maxWidth: HF
            }, FF.props.style)
          } : {})) : FF
        }))
      }), [pF, hF, ZF, DF, RF, JF, xF, iF]);
      return oF.createElement("div", {
        id: YF ? "".concat(YF) : void 0,
        className: (0, HF.e)("recharts-responsive-container", XF),
        style: gF(gF({}, IF), {}, {
          width: iF,
          height: ZF,
          minWidth: JF,
          minHeight: RF,
          maxHeight: DF
        }),
        ref: MF
      }, VF)
    }))
  },
  7405: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => BF
    });
    var HF = pF(51),
      oF = pF(6710),
      vF = pF.n(oF),
      WF = pF(6358),
      tF = pF(6436),
      KF = pF(7269),
      zF = pF(6723),
      CF = pF(7407);

    function qF(FF) {
      return qF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, qF(FF)
    }

    function gF(FF, jF) {
      return function(FF) {
        if (Array.isArray(FF)) return FF
      }(FF) || function(FF, jF) {
        var pF = null == FF ? null : "undefined" != typeof Symbol && FF[Symbol.iterator] || FF["@@iterator"];
        if (null != pF) {
          var HF, oF, vF, WF, tF = [],
            KF = !0,
            zF = !1;
          try {
            if (vF = (pF = pF.call(FF)).next, 0 === jF) {
              if (Object(pF) !== pF) return;
              KF = !1
            } else
              for (; !(KF = (HF = vF.call(pF)).done) && (tF.push(HF.value), tF.length !== jF); KF = !0);
          } catch (FF) {
            zF = !0, oF = FF
          } finally {
            try {
              if (!KF && null != pF.return && (WF = pF.return(), Object(WF) !== WF)) return
            } finally {
              if (zF) throw oF
            }
          }
          return tF
        }
      }(FF, jF) || function(FF, jF) {
        if (!FF) return;
        if ("string" === typeof FF) return iF(FF, jF);
        var pF = Object.prototype.toString.call(FF).slice(8, -1);
        "Object" === pF && FF.constructor && (pF = FF.constructor.name);
        if ("Map" === pF || "Set" === pF) return Array.from(FF);
        if ("Arguments" === pF || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(pF)) return iF(FF, jF)
      }(FF, jF) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function iF(FF, jF) {
      (null == jF || jF > FF.length) && (jF = FF.length);
      for (var pF = 0, HF = new Array(jF); pF < jF; pF++) HF[pF] = FF[pF];
      return HF
    }

    function lF(FF, jF) {
      for (var pF = 0; pF < jF.length; pF++) {
        var HF = jF[pF];
        HF.enumerable = HF.enumerable || !1, HF.configurable = !0, "value" in HF && (HF.writable = !0), Object.defineProperty(FF, sF(HF.key), HF)
      }
    }

    function sF(FF) {
      var jF = function(FF, jF) {
        if ("object" != qF(FF) || !FF) return FF;
        var pF = FF[Symbol.toPrimitive];
        if (void 0 !== pF) {
          var HF = pF.call(FF, jF || "default");
          if ("object" != qF(HF)) return HF;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === jF ? String : Number)(FF)
      }(FF, "string");
      return "symbol" == qF(jF) ? jF : jF + ""
    }
    var ZF = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([*/])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,
      yF = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([+-])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,
      JF = /^px|cm|vh|vw|em|rem|%|mm|in|pt|pc|ex|ch|vmin|vmax|Q$/,
      RF = /(-?\d+(?:\.\d+)?)([a-zA-Z%]+)?/,
      DF = {
        cm: 96 / 2.54,
        mm: 96 / 25.4,
        pt: 96 / 72,
        pc: 16,
        in: 96,
        Q: 96 / 101.6,
        px: 1
      },
      hF = Object.keys(DF),
      bF = "NaN";
    var OF = function() {
      function FF(jF, pF) {
        ! function(FF, jF) {
          if (!(FF instanceof jF)) throw new TypeError("Cannot call a class as a function")
        }(this, FF), this.num = jF, this.unit = pF, this.num = jF, this.unit = pF, Number.isNaN(jF) && (this.unit = ""), "" === pF || JF.test(pF) || (this.num = NaN, this.unit = ""), hF.includes(pF) && (this.num = function(FF, jF) {
          return FF * DF[jF]
        }(jF, pF), this.unit = "px")
      }
      return jF = FF, HF = [{
        key: "parse",
        value: function(jF) {
          var pF, HF = gF(null !== (pF = RF.exec(jF)) && void 0 !== pF ? pF : [], 3),
            oF = HF[1],
            vF = HF[2];
          return new FF(parseFloat(oF), null !== vF && void 0 !== vF ? vF : "")
        }
      }], (pF = [{
        key: "add",
        value: function(jF) {
          return this.unit !== jF.unit ? new FF(NaN, "") : new FF(this.num + jF.num, this.unit)
        }
      }, {
        key: "subtract",
        value: function(jF) {
          return this.unit !== jF.unit ? new FF(NaN, "") : new FF(this.num - jF.num, this.unit)
        }
      }, {
        key: "multiply",
        value: function(jF) {
          return "" !== this.unit && "" !== jF.unit && this.unit !== jF.unit ? new FF(NaN, "") : new FF(this.num * jF.num, this.unit || jF.unit)
        }
      }, {
        key: "divide",
        value: function(jF) {
          return "" !== this.unit && "" !== jF.unit && this.unit !== jF.unit ? new FF(NaN, "") : new FF(this.num / jF.num, this.unit || jF.unit)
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
      }]) && lF(jF.prototype, pF), HF && lF(jF, HF), Object.defineProperty(jF, "prototype", {
        writable: !1
      }), jF;
      var jF, pF, HF
    }();

    function YF(FF) {
      if (FF.includes(bF)) return bF;
      for (var jF = FF; jF.includes("*") || jF.includes("/");) {
        var pF, HF = gF(null !== (pF = ZF.exec(jF)) && void 0 !== pF ? pF : [], 4),
          oF = HF[1],
          vF = HF[2],
          WF = HF[3],
          tF = OF.parse(null !== oF && void 0 !== oF ? oF : ""),
          KF = OF.parse(null !== WF && void 0 !== WF ? WF : ""),
          zF = "*" === vF ? tF.multiply(KF) : tF.divide(KF);
        if (zF.isNaN()) return bF;
        jF = jF.replace(ZF, zF.toString())
      }
      for (; jF.includes("+") || /.-\d+(?:\.\d+)?/.test(jF);) {
        var CF, qF = gF(null !== (CF = yF.exec(jF)) && void 0 !== CF ? CF : [], 4),
          iF = qF[1],
          lF = qF[2],
          sF = qF[3],
          JF = OF.parse(null !== iF && void 0 !== iF ? iF : ""),
          RF = OF.parse(null !== sF && void 0 !== sF ? sF : ""),
          DF = "+" === lF ? JF.add(RF) : JF.subtract(RF);
        if (DF.isNaN()) return bF;
        jF = jF.replace(yF, DF.toString())
      }
      return jF
    }
    var XF = /\(([^()]*)\)/;

    function QF(FF) {
      var jF = FF.replace(/\s+/g, "");
      return jF = function(FF) {
        for (var jF = FF; jF.includes("(");) {
          var pF = gF(XF.exec(jF), 2)[1];
          jF = jF.replace(XF, YF(pF))
        }
        return jF
      }(jF), jF = YF(jF)
    }

    function mF(FF) {
      var jF = function(FF) {
        try {
          return QF(FF)
        } catch (jF) {
          return bF
        }
      }(FF.slice(5, -1));
      return jF === bF ? "" : jF
    }
    var IF = ["x", "y", "lineHeight", "capHeight", "scaleToFit", "textAnchor", "verticalAnchor", "fill"],
      MF = ["dx", "dy", "angle", "className", "breakAll"];

    function TF() {
      return TF = Object.assign ? Object.assign.bind() : function(FF) {
        for (var jF = 1; jF < arguments.length; jF++) {
          var pF = arguments[jF];
          for (var HF in pF) Object.prototype.hasOwnProperty.call(pF, HF) && (FF[HF] = pF[HF])
        }
        return FF
      }, TF.apply(this, arguments)
    }

    function LF(FF, jF) {
      if (null == FF) return {};
      var pF, HF, oF = function(FF, jF) {
        if (null == FF) return {};
        var pF = {};
        for (var HF in FF)
          if (Object.prototype.hasOwnProperty.call(FF, HF)) {
            if (jF.indexOf(HF) >= 0) continue;
            pF[HF] = FF[HF]
          } return pF
      }(FF, jF);
      if (Object.getOwnPropertySymbols) {
        var vF = Object.getOwnPropertySymbols(FF);
        for (HF = 0; HF < vF.length; HF++) pF = vF[HF], jF.indexOf(pF) >= 0 || Object.prototype.propertyIsEnumerable.call(FF, pF) && (oF[pF] = FF[pF])
      }
      return oF
    }

    function xF(FF, jF) {
      return function(FF) {
        if (Array.isArray(FF)) return FF
      }(FF) || function(FF, jF) {
        var pF = null == FF ? null : "undefined" != typeof Symbol && FF[Symbol.iterator] || FF["@@iterator"];
        if (null != pF) {
          var HF, oF, vF, WF, tF = [],
            KF = !0,
            zF = !1;
          try {
            if (vF = (pF = pF.call(FF)).next, 0 === jF) {
              if (Object(pF) !== pF) return;
              KF = !1
            } else
              for (; !(KF = (HF = vF.call(pF)).done) && (tF.push(HF.value), tF.length !== jF); KF = !0);
          } catch (FF) {
            zF = !0, oF = FF
          } finally {
            try {
              if (!KF && null != pF.return && (WF = pF.return(), Object(WF) !== WF)) return
            } finally {
              if (zF) throw oF
            }
          }
          return tF
        }
      }(FF, jF) || function(FF, jF) {
        if (!FF) return;
        if ("string" === typeof FF) return fF(FF, jF);
        var pF = Object.prototype.toString.call(FF).slice(8, -1);
        "Object" === pF && FF.constructor && (pF = FF.constructor.name);
        if ("Map" === pF || "Set" === pF) return Array.from(FF);
        if ("Arguments" === pF || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(pF)) return fF(FF, jF)
      }(FF, jF) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function fF(FF, jF) {
      (null == jF || jF > FF.length) && (jF = FF.length);
      for (var pF = 0, HF = new Array(jF); pF < jF; pF++) HF[pF] = FF[pF];
      return HF
    }
    var aF = /[ \f\n\r\t\v\u2028\u2029]+/,
      VF = function(FF) {
        var jF = FF.children,
          pF = FF.breakAll,
          HF = FF.style;
        try {
          var oF = [];
          return vF()(jF) || (oF = pF ? jF.toString().split("") : jF.toString().split(aF)), {
            wordsWithComputedWidth: oF.map((function(FF) {
              return {
                word: FF,
                width: (0, CF.e)(FF, HF).width
              }
            })),
            spaceWidth: pF ? 0 : (0, CF.e)("\xa0", HF).width
          }
        } catch (WF) {
          return null
        }
      },
      EF = function(FF) {
        return [{
          words: vF()(FF) ? [] : FF.toString().split(aF)
        }]
      },
      dF = function(FF) {
        var jF = FF.width,
          pF = FF.scaleToFit,
          HF = FF.children,
          oF = FF.style,
          vF = FF.breakAll,
          WF = FF.maxLines;
        if ((jF || pF) && !KF.e.isSsr) {
          var zF = VF({
            breakAll: vF,
            children: HF,
            style: oF
          });
          return zF ? function(FF, jF, pF, HF, oF) {
            var vF = FF.maxLines,
              WF = FF.children,
              KF = FF.style,
              zF = FF.breakAll,
              CF = (0, tF.A)(vF),
              qF = WF,
              gF = function() {
                return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : []).reduce((function(FF, jF) {
                  var vF = jF.word,
                    WF = jF.width,
                    tF = FF[FF.length - 1];
                  if (tF && (null == HF || oF || tF.width + WF + pF < Number(HF))) tF.words.push(vF), tF.width += WF + pF;
                  else {
                    var KF = {
                      words: [vF],
                      width: WF
                    };
                    FF.push(KF)
                  }
                  return FF
                }), [])
              },
              iF = gF(jF);
            if (!CF) return iF;
            for (var lF, sF = function(FF) {
                var jF = qF.slice(0, FF),
                  pF = VF({
                    breakAll: zF,
                    style: KF,
                    children: jF + "\u2026"
                  }).wordsWithComputedWidth,
                  oF = gF(pF),
                  WF = oF.length > vF || function(FF) {
                    return FF.reduce((function(FF, jF) {
                      return FF.width > jF.width ? FF : jF
                    }))
                  }(oF).width > Number(HF);
                return [WF, oF]
              }, ZF = 0, yF = qF.length - 1, JF = 0; ZF <= yF && JF <= qF.length - 1;) {
              var RF = Math.floor((ZF + yF) / 2),
                DF = xF(sF(RF - 1), 2),
                hF = DF[0],
                bF = DF[1],
                OF = xF(sF(RF), 1)[0];
              if (hF || OF || (ZF = RF + 1), hF && OF && (yF = RF - 1), !hF && OF) {
                lF = bF;
                break
              }
              JF++
            }
            return lF || iF
          }({
            breakAll: vF,
            children: HF,
            maxLines: WF,
            style: oF
          }, zF.wordsWithComputedWidth, zF.spaceWidth, jF, pF) : EF(HF)
        }
        return EF(HF)
      },
      nF = "#808080",
      BF = function(FF) {
        var jF = FF.x,
          pF = void 0 === jF ? 0 : jF,
          oF = FF.y,
          vF = void 0 === oF ? 0 : oF,
          KF = FF.lineHeight,
          CF = void 0 === KF ? "1em" : KF,
          qF = FF.capHeight,
          gF = void 0 === qF ? "0.71em" : qF,
          iF = FF.scaleToFit,
          lF = void 0 !== iF && iF,
          sF = FF.textAnchor,
          ZF = void 0 === sF ? "start" : sF,
          yF = FF.verticalAnchor,
          JF = void 0 === yF ? "end" : yF,
          RF = FF.fill,
          DF = void 0 === RF ? nF : RF,
          hF = LF(FF, IF),
          bF = (0, HF.useMemo)((function() {
            return dF({
              breakAll: hF.breakAll,
              children: hF.children,
              maxLines: hF.maxLines,
              scaleToFit: lF,
              style: hF.style,
              width: hF.width
            })
          }), [hF.breakAll, hF.children, hF.maxLines, lF, hF.style, hF.width]),
          OF = hF.dx,
          YF = hF.dy,
          XF = hF.angle,
          QF = hF.className,
          xF = hF.breakAll,
          fF = LF(hF, MF);
        if (!(0, tF.z)(pF) || !(0, tF.z)(vF)) return null;
        var aF, VF = pF + ((0, tF.A)(OF) ? OF : 0),
          EF = vF + ((0, tF.A)(YF) ? YF : 0);
        switch (JF) {
          case "start":
            aF = mF("calc(".concat(gF, ")"));
            break;
          case "middle":
            aF = mF("calc(".concat((bF.length - 1) / 2, " * -").concat(CF, " + (").concat(gF, " / 2))"));
            break;
          default:
            aF = mF("calc(".concat(bF.length - 1, " * -").concat(CF, ")"))
        }
        var BF = [];
        if (lF) {
          var AF = bF[0].width,
            UF = hF.width;
          BF.push("scale(".concat(((0, tF.A)(UF) ? UF / AF : 1) / AF, ")"))
        }
        return XF && BF.push("rotate(".concat(XF, ", ").concat(VF, ", ").concat(EF, ")")), BF.length && (fF.transform = BF.join(" ")), HF.createElement("text", TF({}, (0, zF.b)(fF, !0), {
          x: VF,
          y: EF,
          className: (0, WF.e)("recharts-text", QF),
          textAnchor: ZF,
          fill: DF.includes("url") ? nF : DF
        }), bF.map((function(FF, jF) {
          var pF = FF.words.join(xF ? "" : " ");
          return HF.createElement("tspan", {
            x: VF,
            dy: 0 === jF ? aF : CF,
            key: "".concat(pF, "-").concat(jF)
          }, pF)
        })))
      }
  },
  7262: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => kF
    });
    var HF = pF(51),
      oF = pF(6812),
      vF = pF.n(oF),
      WF = pF(6710),
      tF = pF.n(WF),
      KF = pF(6358),
      zF = pF(6436);

    function CF(FF) {
      return CF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, CF(FF)
    }

    function qF() {
      return qF = Object.assign ? Object.assign.bind() : function(FF) {
        for (var jF = 1; jF < arguments.length; jF++) {
          var pF = arguments[jF];
          for (var HF in pF) Object.prototype.hasOwnProperty.call(pF, HF) && (FF[HF] = pF[HF])
        }
        return FF
      }, qF.apply(this, arguments)
    }

    function gF(FF, jF) {
      return function(FF) {
        if (Array.isArray(FF)) return FF
      }(FF) || function(FF, jF) {
        var pF = null == FF ? null : "undefined" != typeof Symbol && FF[Symbol.iterator] || FF["@@iterator"];
        if (null != pF) {
          var HF, oF, vF, WF, tF = [],
            KF = !0,
            zF = !1;
          try {
            if (vF = (pF = pF.call(FF)).next, 0 === jF) {
              if (Object(pF) !== pF) return;
              KF = !1
            } else
              for (; !(KF = (HF = vF.call(pF)).done) && (tF.push(HF.value), tF.length !== jF); KF = !0);
          } catch (FF) {
            zF = !0, oF = FF
          } finally {
            try {
              if (!KF && null != pF.return && (WF = pF.return(), Object(WF) !== WF)) return
            } finally {
              if (zF) throw oF
            }
          }
          return tF
        }
      }(FF, jF) || function(FF, jF) {
        if (!FF) return;
        if ("string" === typeof FF) return iF(FF, jF);
        var pF = Object.prototype.toString.call(FF).slice(8, -1);
        "Object" === pF && FF.constructor && (pF = FF.constructor.name);
        if ("Map" === pF || "Set" === pF) return Array.from(FF);
        if ("Arguments" === pF || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(pF)) return iF(FF, jF)
      }(FF, jF) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function iF(FF, jF) {
      (null == jF || jF > FF.length) && (jF = FF.length);
      for (var pF = 0, HF = new Array(jF); pF < jF; pF++) HF[pF] = FF[pF];
      return HF
    }

    function lF(FF, jF) {
      var pF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var HF = Object.getOwnPropertySymbols(FF);
        jF && (HF = HF.filter((function(jF) {
          return Object.getOwnPropertyDescriptor(FF, jF).enumerable
        }))), pF.push.apply(pF, HF)
      }
      return pF
    }

    function sF(FF) {
      for (var jF = 1; jF < arguments.length; jF++) {
        var pF = null != arguments[jF] ? arguments[jF] : {};
        jF % 2 ? lF(Object(pF), !0).forEach((function(jF) {
          ZF(FF, jF, pF[jF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(pF)) : lF(Object(pF)).forEach((function(jF) {
          Object.defineProperty(FF, jF, Object.getOwnPropertyDescriptor(pF, jF))
        }))
      }
      return FF
    }

    function ZF(FF, jF, pF) {
      return (jF = function(FF) {
        var jF = function(FF, jF) {
          if ("object" != CF(FF) || !FF) return FF;
          var pF = FF[Symbol.toPrimitive];
          if (void 0 !== pF) {
            var HF = pF.call(FF, jF || "default");
            if ("object" != CF(HF)) return HF;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === jF ? String : Number)(FF)
        }(FF, "string");
        return "symbol" == CF(jF) ? jF : jF + ""
      }(jF)) in FF ? Object.defineProperty(FF, jF, {
        value: pF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[jF] = pF, FF
    }

    function yF(FF) {
      return Array.isArray(FF) && (0, zF.z)(FF[0]) && (0, zF.z)(FF[1]) ? FF.join(" ~ ") : FF
    }
    var JF = function(FF) {
      var jF = FF.separator,
        pF = void 0 === jF ? " : " : jF,
        oF = FF.contentStyle,
        WF = void 0 === oF ? {} : oF,
        CF = FF.itemStyle,
        iF = void 0 === CF ? {} : CF,
        lF = FF.labelStyle,
        ZF = void 0 === lF ? {} : lF,
        JF = FF.payload,
        RF = FF.formatter,
        DF = FF.itemSorter,
        hF = FF.wrapperClassName,
        bF = FF.labelClassName,
        OF = FF.label,
        YF = FF.labelFormatter,
        XF = FF.accessibilityLayer,
        QF = void 0 !== XF && XF,
        mF = sF({
          margin: 0,
          padding: 10,
          backgroundColor: "#fff",
          border: "1px solid #ccc",
          whiteSpace: "nowrap"
        }, WF),
        IF = sF({
          margin: 0
        }, ZF),
        MF = !tF()(OF),
        TF = MF ? OF : "",
        LF = (0, KF.e)("recharts-default-tooltip", hF),
        xF = (0, KF.e)("recharts-tooltip-label", bF);
      MF && YF && void 0 !== JF && null !== JF && (TF = YF(OF, JF));
      var fF = QF ? {
        role: "status",
        "aria-live": "assertive"
      } : {};
      return HF.createElement("div", qF({
        className: LF,
        style: mF
      }, fF), HF.createElement("p", {
        className: xF,
        style: IF
      }, HF.isValidElement(TF) ? TF : "".concat(TF)), function() {
        if (JF && JF.length) {
          var FF = (DF ? vF()(JF, DF) : JF).map((function(FF, jF) {
            if ("none" === FF.type) return null;
            var oF = sF({
                display: "block",
                paddingTop: 4,
                paddingBottom: 4,
                color: FF.color || "#000"
              }, iF),
              vF = FF.formatter || RF || yF,
              WF = FF.value,
              tF = FF.name,
              KF = WF,
              CF = tF;
            if (vF && null != KF && null != CF) {
              var qF = vF(WF, tF, FF, jF, JF);
              if (Array.isArray(qF)) {
                var lF = gF(qF, 2);
                KF = lF[0], CF = lF[1]
              } else KF = qF
            }
            return HF.createElement("li", {
              className: "recharts-tooltip-item",
              key: "tooltip-item-".concat(jF),
              style: oF
            }, (0, zF.z)(CF) ? HF.createElement("span", {
              className: "recharts-tooltip-item-name"
            }, CF) : null, (0, zF.z)(CF) ? HF.createElement("span", {
              className: "recharts-tooltip-item-separator"
            }, pF) : null, HF.createElement("span", {
              className: "recharts-tooltip-item-value"
            }, KF), HF.createElement("span", {
              className: "recharts-tooltip-item-unit"
            }, FF.unit || ""))
          }));
          return HF.createElement("ul", {
            className: "recharts-tooltip-item-list",
            style: {
              padding: 0,
              margin: 0
            }
          }, FF)
        }
        return null
      }())
    };

    function RF(FF) {
      return RF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, RF(FF)
    }

    function DF(FF, jF, pF) {
      return (jF = function(FF) {
        var jF = function(FF, jF) {
          if ("object" != RF(FF) || !FF) return FF;
          var pF = FF[Symbol.toPrimitive];
          if (void 0 !== pF) {
            var HF = pF.call(FF, jF || "default");
            if ("object" != RF(HF)) return HF;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === jF ? String : Number)(FF)
        }(FF, "string");
        return "symbol" == RF(jF) ? jF : jF + ""
      }(jF)) in FF ? Object.defineProperty(FF, jF, {
        value: pF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[jF] = pF, FF
    }
    var hF = "recharts-tooltip-wrapper",
      bF = {
        visibility: "hidden"
      };

    function OF(FF) {
      var jF = FF.coordinate,
        pF = FF.translateX,
        HF = FF.translateY;
      return (0, KF.e)(hF, DF(DF(DF(DF({}, "".concat(hF, "-right"), (0, zF.A)(pF) && jF && (0, zF.A)(jF.x) && pF >= jF.x), "".concat(hF, "-left"), (0, zF.A)(pF) && jF && (0, zF.A)(jF.x) && pF < jF.x), "".concat(hF, "-bottom"), (0, zF.A)(HF) && jF && (0, zF.A)(jF.y) && HF >= jF.y), "".concat(hF, "-top"), (0, zF.A)(HF) && jF && (0, zF.A)(jF.y) && HF < jF.y))
    }

    function YF(FF) {
      var jF = FF.allowEscapeViewBox,
        pF = FF.coordinate,
        HF = FF.key,
        oF = FF.offsetTopLeft,
        vF = FF.position,
        WF = FF.reverseDirection,
        tF = FF.tooltipDimension,
        KF = FF.viewBox,
        CF = FF.viewBoxDimension;
      if (vF && (0, zF.A)(vF[HF])) return vF[HF];
      var qF = pF[HF] - tF - oF,
        gF = pF[HF] + oF;
      return jF[HF] ? WF[HF] ? qF : gF : WF[HF] ? qF < KF[HF] ? Math.max(gF, KF[HF]) : Math.max(qF, KF[HF]) : gF + tF > KF[HF] + CF ? Math.max(qF, KF[HF]) : Math.max(gF, KF[HF])
    }

    function XF(FF) {
      return XF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, XF(FF)
    }

    function QF(FF, jF) {
      var pF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var HF = Object.getOwnPropertySymbols(FF);
        jF && (HF = HF.filter((function(jF) {
          return Object.getOwnPropertyDescriptor(FF, jF).enumerable
        }))), pF.push.apply(pF, HF)
      }
      return pF
    }

    function mF(FF) {
      for (var jF = 1; jF < arguments.length; jF++) {
        var pF = null != arguments[jF] ? arguments[jF] : {};
        jF % 2 ? QF(Object(pF), !0).forEach((function(jF) {
          fF(FF, jF, pF[jF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(pF)) : QF(Object(pF)).forEach((function(jF) {
          Object.defineProperty(FF, jF, Object.getOwnPropertyDescriptor(pF, jF))
        }))
      }
      return FF
    }

    function IF(FF, jF) {
      for (var pF = 0; pF < jF.length; pF++) {
        var HF = jF[pF];
        HF.enumerable = HF.enumerable || !1, HF.configurable = !0, "value" in HF && (HF.writable = !0), Object.defineProperty(FF, aF(HF.key), HF)
      }
    }

    function MF(FF, jF, pF) {
      return jF = LF(jF),
        function(FF, jF) {
          if (jF && ("object" === XF(jF) || "function" === typeof jF)) return jF;
          if (void 0 !== jF) throw new TypeError("Derived constructors may only return object or undefined");
          return function(FF) {
            if (void 0 === FF) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return FF
          }(FF)
        }(FF, TF() ? Reflect.construct(jF, pF || [], LF(FF).constructor) : jF.apply(FF, pF))
    }

    function TF() {
      try {
        var FF = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (FF) {}
      return (TF = function() {
        return !!FF
      })()
    }

    function LF(FF) {
      return LF = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(FF) {
        return FF.__proto__ || Object.getPrototypeOf(FF)
      }, LF(FF)
    }

    function xF(FF, jF) {
      return xF = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(FF, jF) {
        return FF.__proto__ = jF, FF
      }, xF(FF, jF)
    }

    function fF(FF, jF, pF) {
      return (jF = aF(jF)) in FF ? Object.defineProperty(FF, jF, {
        value: pF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[jF] = pF, FF
    }

    function aF(FF) {
      var jF = function(FF, jF) {
        if ("object" != XF(FF) || !FF) return FF;
        var pF = FF[Symbol.toPrimitive];
        if (void 0 !== pF) {
          var HF = pF.call(FF, jF || "default");
          if ("object" != XF(HF)) return HF;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === jF ? String : Number)(FF)
      }(FF, "string");
      return "symbol" == XF(jF) ? jF : jF + ""
    }
    var VF = function(FF) {
        function jF() {
          var FF;
          ! function(FF, jF) {
            if (!(FF instanceof jF)) throw new TypeError("Cannot call a class as a function")
          }(this, jF);
          for (var pF = arguments.length, HF = new Array(pF), oF = 0; oF < pF; oF++) HF[oF] = arguments[oF];
          return fF(FF = MF(this, jF, [].concat(HF)), "state", {
            dismissed: !1,
            dismissedAtCoordinate: {
              x: 0,
              y: 0
            },
            lastBoundingBox: {
              width: -1,
              height: -1
            }
          }), fF(FF, "handleKeyDown", (function(jF) {
            var pF, HF, oF, vF;
            "Escape" === jF.key && FF.setState({
              dismissed: !0,
              dismissedAtCoordinate: {
                x: null !== (pF = null === (HF = FF.props.coordinate) || void 0 === HF ? void 0 : HF.x) && void 0 !== pF ? pF : 0,
                y: null !== (oF = null === (vF = FF.props.coordinate) || void 0 === vF ? void 0 : vF.y) && void 0 !== oF ? oF : 0
              }
            })
          })), FF
        }
        return function(FF, jF) {
          if ("function" !== typeof jF && null !== jF) throw new TypeError("Super expression must either be null or a function");
          FF.prototype = Object.create(jF && jF.prototype, {
            constructor: {
              value: FF,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(FF, "prototype", {
            writable: !1
          }), jF && xF(FF, jF)
        }(jF, FF), pF = jF, (oF = [{
          key: "updateBBox",
          value: function() {
            if (this.wrapperNode && this.wrapperNode.getBoundingClientRect) {
              var FF = this.wrapperNode.getBoundingClientRect();
              (Math.abs(FF.width - this.state.lastBoundingBox.width) > 1 || Math.abs(FF.height - this.state.lastBoundingBox.height) > 1) && this.setState({
                lastBoundingBox: {
                  width: FF.width,
                  height: FF.height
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
            var FF, jF;
            this.props.active && this.updateBBox(), this.state.dismissed && ((null === (FF = this.props.coordinate) || void 0 === FF ? void 0 : FF.x) === this.state.dismissedAtCoordinate.x && (null === (jF = this.props.coordinate) || void 0 === jF ? void 0 : jF.y) === this.state.dismissedAtCoordinate.y || (this.state.dismissed = !1))
          }
        }, {
          key: "render",
          value: function() {
            var FF = this,
              jF = this.props,
              pF = jF.active,
              oF = jF.allowEscapeViewBox,
              vF = jF.animationDuration,
              WF = jF.animationEasing,
              tF = jF.children,
              KF = jF.coordinate,
              zF = jF.hasPayload,
              CF = jF.isAnimationActive,
              qF = jF.offset,
              gF = jF.position,
              iF = jF.reverseDirection,
              lF = jF.useTranslate3d,
              sF = jF.viewBox,
              ZF = jF.wrapperStyle,
              yF = function(FF) {
                var jF, pF, HF = FF.allowEscapeViewBox,
                  oF = FF.coordinate,
                  vF = FF.offsetTopLeft,
                  WF = FF.position,
                  tF = FF.reverseDirection,
                  KF = FF.tooltipBox,
                  zF = FF.useTranslate3d,
                  CF = FF.viewBox;
                return {
                  cssProperties: KF.height > 0 && KF.width > 0 && oF ? function(FF) {
                    var jF = FF.translateX,
                      pF = FF.translateY;
                    return {
                      transform: FF.useTranslate3d ? "translate3d(".concat(jF, "px, ").concat(pF, "px, 0)") : "translate(".concat(jF, "px, ").concat(pF, "px)")
                    }
                  }({
                    translateX: jF = YF({
                      allowEscapeViewBox: HF,
                      coordinate: oF,
                      key: "x",
                      offsetTopLeft: vF,
                      position: WF,
                      reverseDirection: tF,
                      tooltipDimension: KF.width,
                      viewBox: CF,
                      viewBoxDimension: CF.width
                    }),
                    translateY: pF = YF({
                      allowEscapeViewBox: HF,
                      coordinate: oF,
                      key: "y",
                      offsetTopLeft: vF,
                      position: WF,
                      reverseDirection: tF,
                      tooltipDimension: KF.height,
                      viewBox: CF,
                      viewBoxDimension: CF.height
                    }),
                    useTranslate3d: zF
                  }) : bF,
                  cssClasses: OF({
                    translateX: jF,
                    translateY: pF,
                    coordinate: oF
                  })
                }
              }({
                allowEscapeViewBox: oF,
                coordinate: KF,
                offsetTopLeft: qF,
                position: gF,
                reverseDirection: iF,
                tooltipBox: this.state.lastBoundingBox,
                useTranslate3d: lF,
                viewBox: sF
              }),
              JF = yF.cssClasses,
              RF = yF.cssProperties,
              DF = mF(mF({
                transition: CF && pF ? "transform ".concat(vF, "ms ").concat(WF) : void 0
              }, RF), {}, {
                pointerEvents: "none",
                visibility: !this.state.dismissed && pF && zF ? "visible" : "hidden",
                position: "absolute",
                top: 0,
                left: 0
              }, ZF);
            return HF.createElement("div", {
              tabIndex: -1,
              className: JF,
              style: DF,
              ref: function(jF) {
                FF.wrapperNode = jF
              }
            }, tF)
          }
        }]) && IF(pF.prototype, oF), vF && IF(pF, vF), Object.defineProperty(pF, "prototype", {
          writable: !1
        }), pF;
        var pF, oF, vF
      }(HF.PureComponent),
      EF = pF(7269),
      dF = pF(7274);

    function nF(FF) {
      return nF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, nF(FF)
    }

    function BF(FF, jF) {
      var pF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var HF = Object.getOwnPropertySymbols(FF);
        jF && (HF = HF.filter((function(jF) {
          return Object.getOwnPropertyDescriptor(FF, jF).enumerable
        }))), pF.push.apply(pF, HF)
      }
      return pF
    }

    function AF(FF) {
      for (var jF = 1; jF < arguments.length; jF++) {
        var pF = null != arguments[jF] ? arguments[jF] : {};
        jF % 2 ? BF(Object(pF), !0).forEach((function(jF) {
          cF(FF, jF, pF[jF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(pF)) : BF(Object(pF)).forEach((function(jF) {
          Object.defineProperty(FF, jF, Object.getOwnPropertyDescriptor(pF, jF))
        }))
      }
      return FF
    }

    function UF(FF, jF) {
      for (var pF = 0; pF < jF.length; pF++) {
        var HF = jF[pF];
        HF.enumerable = HF.enumerable || !1, HF.configurable = !0, "value" in HF && (HF.writable = !0), Object.defineProperty(FF, uF(HF.key), HF)
      }
    }

    function eF(FF, jF, pF) {
      return jF = SF(jF),
        function(FF, jF) {
          if (jF && ("object" === nF(jF) || "function" === typeof jF)) return jF;
          if (void 0 !== jF) throw new TypeError("Derived constructors may only return object or undefined");
          return function(FF) {
            if (void 0 === FF) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return FF
          }(FF)
        }(FF, GF() ? Reflect.construct(jF, pF || [], SF(FF).constructor) : jF.apply(FF, pF))
    }

    function GF() {
      try {
        var FF = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (FF) {}
      return (GF = function() {
        return !!FF
      })()
    }

    function SF(FF) {
      return SF = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(FF) {
        return FF.__proto__ || Object.getPrototypeOf(FF)
      }, SF(FF)
    }

    function wF(FF, jF) {
      return wF = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(FF, jF) {
        return FF.__proto__ = jF, FF
      }, wF(FF, jF)
    }

    function cF(FF, jF, pF) {
      return (jF = uF(jF)) in FF ? Object.defineProperty(FF, jF, {
        value: pF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[jF] = pF, FF
    }

    function uF(FF) {
      var jF = function(FF, jF) {
        if ("object" != nF(FF) || !FF) return FF;
        var pF = FF[Symbol.toPrimitive];
        if (void 0 !== pF) {
          var HF = pF.call(FF, jF || "default");
          if ("object" != nF(HF)) return HF;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === jF ? String : Number)(FF)
      }(FF, "string");
      return "symbol" == nF(jF) ? jF : jF + ""
    }

    function rF(FF) {
      return FF.dataKey
    }
    var kF = function(FF) {
      function jF() {
        return function(FF, jF) {
          if (!(FF instanceof jF)) throw new TypeError("Cannot call a class as a function")
        }(this, jF), eF(this, jF, arguments)
      }
      return function(FF, jF) {
        if ("function" !== typeof jF && null !== jF) throw new TypeError("Super expression must either be null or a function");
        FF.prototype = Object.create(jF && jF.prototype, {
          constructor: {
            value: FF,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(FF, "prototype", {
          writable: !1
        }), jF && wF(FF, jF)
      }(jF, FF), pF = jF, (oF = [{
        key: "render",
        value: function() {
          var FF = this,
            jF = this.props,
            pF = jF.active,
            oF = jF.allowEscapeViewBox,
            vF = jF.animationDuration,
            WF = jF.animationEasing,
            tF = jF.content,
            KF = jF.coordinate,
            zF = jF.filterNull,
            CF = jF.isAnimationActive,
            qF = jF.offset,
            gF = jF.payload,
            iF = jF.payloadUniqBy,
            lF = jF.position,
            sF = jF.reverseDirection,
            ZF = jF.useTranslate3d,
            yF = jF.viewBox,
            RF = jF.wrapperStyle,
            DF = null !== gF && void 0 !== gF ? gF : [];
          zF && DF.length && (DF = (0, dF.d)(gF.filter((function(jF) {
            return null != jF.value && (!0 !== jF.hide || FF.props.includeHidden)
          })), iF, rF));
          var hF = DF.length > 0;
          return HF.createElement(VF, {
            allowEscapeViewBox: oF,
            animationDuration: vF,
            animationEasing: WF,
            isAnimationActive: CF,
            active: pF,
            coordinate: KF,
            hasPayload: hF,
            offset: qF,
            position: lF,
            reverseDirection: sF,
            useTranslate3d: ZF,
            viewBox: yF,
            wrapperStyle: RF
          }, function(FF, jF) {
            return HF.isValidElement(FF) ? HF.cloneElement(FF, jF) : "function" === typeof FF ? HF.createElement(FF, jF) : HF.createElement(JF, jF)
          }(tF, AF(AF({}, this.props), {}, {
            payload: DF
          })))
        }
      }]) && UF(pF.prototype, oF), vF && UF(pF, vF), Object.defineProperty(pF, "prototype", {
        writable: !1
      }), pF;
      var pF, oF, vF
    }(HF.PureComponent);
    cF(kF, "displayName", "Tooltip"), cF(kF, "defaultProps", {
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
      isAnimationActive: !EF.e.isSsr,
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
  7253: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => zF
    });
    var HF = pF(51),
      oF = pF(6358),
      vF = pF(6723),
      WF = ["children", "className"];

    function tF() {
      return tF = Object.assign ? Object.assign.bind() : function(FF) {
        for (var jF = 1; jF < arguments.length; jF++) {
          var pF = arguments[jF];
          for (var HF in pF) Object.prototype.hasOwnProperty.call(pF, HF) && (FF[HF] = pF[HF])
        }
        return FF
      }, tF.apply(this, arguments)
    }

    function KF(FF, jF) {
      if (null == FF) return {};
      var pF, HF, oF = function(FF, jF) {
        if (null == FF) return {};
        var pF = {};
        for (var HF in FF)
          if (Object.prototype.hasOwnProperty.call(FF, HF)) {
            if (jF.indexOf(HF) >= 0) continue;
            pF[HF] = FF[HF]
          } return pF
      }(FF, jF);
      if (Object.getOwnPropertySymbols) {
        var vF = Object.getOwnPropertySymbols(FF);
        for (HF = 0; HF < vF.length; HF++) pF = vF[HF], jF.indexOf(pF) >= 0 || Object.prototype.propertyIsEnumerable.call(FF, pF) && (oF[pF] = FF[pF])
      }
      return oF
    }
    var zF = HF.forwardRef((function(FF, jF) {
      var pF = FF.children,
        zF = FF.className,
        CF = KF(FF, WF),
        qF = (0, oF.e)("recharts-layer", zF);
      return HF.createElement("g", tF({
        className: qF
      }, (0, vF.b)(CF, !0), {
        ref: jF
      }), pF)
    }))
  },
  7245: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => zF
    });
    var HF = pF(51),
      oF = pF(6358),
      vF = pF(6723),
      WF = ["children", "width", "height", "viewBox", "className", "style", "title", "desc"];

    function tF() {
      return tF = Object.assign ? Object.assign.bind() : function(FF) {
        for (var jF = 1; jF < arguments.length; jF++) {
          var pF = arguments[jF];
          for (var HF in pF) Object.prototype.hasOwnProperty.call(pF, HF) && (FF[HF] = pF[HF])
        }
        return FF
      }, tF.apply(this, arguments)
    }

    function KF(FF, jF) {
      if (null == FF) return {};
      var pF, HF, oF = function(FF, jF) {
        if (null == FF) return {};
        var pF = {};
        for (var HF in FF)
          if (Object.prototype.hasOwnProperty.call(FF, HF)) {
            if (jF.indexOf(HF) >= 0) continue;
            pF[HF] = FF[HF]
          } return pF
      }(FF, jF);
      if (Object.getOwnPropertySymbols) {
        var vF = Object.getOwnPropertySymbols(FF);
        for (HF = 0; HF < vF.length; HF++) pF = vF[HF], jF.indexOf(pF) >= 0 || Object.prototype.propertyIsEnumerable.call(FF, pF) && (oF[pF] = FF[pF])
      }
      return oF
    }

    function zF(FF) {
      var jF = FF.children,
        pF = FF.width,
        zF = FF.height,
        CF = FF.viewBox,
        qF = FF.className,
        gF = FF.style,
        iF = FF.title,
        lF = FF.desc,
        sF = KF(FF, WF),
        ZF = CF || {
          width: pF,
          height: zF,
          x: 0,
          y: 0
        },
        yF = (0, oF.e)("recharts-surface", qF);
      return HF.createElement("svg", tF({}, (0, vF.b)(sF, !0, "svg"), {
        className: yF,
        width: pF,
        height: zF,
        style: gF,
        viewBox: "".concat(ZF.x, " ").concat(ZF.y, " ").concat(ZF.width, " ").concat(ZF.height)
      }), HF.createElement("title", null, iF), HF.createElement("desc", null, lF), jF)
    }
  },
  7609: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => RF,
      i: () => bF,
      m: () => IF,
      p: () => mF,
      r: () => DF,
      u: () => QF,
      v: () => XF,
      y: () => hF,
      B: () => YF,
      D: () => OF
    });
    var HF = pF(51),
      oF = pF(7241),
      vF = pF(7617),
      WF = pF.n(vF),
      tF = pF(7535),
      KF = pF.n(tF),
      zF = pF(6485),
      CF = pF.n(zF)()((function(FF) {
        return {
          x: FF.left,
          y: FF.top,
          width: FF.width,
          height: FF.height
        }
      }), (function(FF) {
        return ["l", FF.left, "t", FF.top, "w", FF.width, "h", FF.height].join("")
      })),
      qF = pF(6436);
    var gF = (0, HF.createContext)(void 0),
      iF = (0, HF.createContext)(void 0),
      lF = (0, HF.createContext)(void 0),
      sF = (0, HF.createContext)({}),
      ZF = (0, HF.createContext)(void 0),
      yF = (0, HF.createContext)(0),
      JF = (0, HF.createContext)(0),
      RF = function(FF) {
        var jF = FF.state,
          pF = jF.xAxisMap,
          oF = jF.yAxisMap,
          vF = jF.offset,
          WF = FF.clipPathId,
          tF = FF.children,
          KF = FF.width,
          zF = FF.height,
          qF = CF(vF);
        return HF.createElement(gF.Provider, {
          value: pF
        }, HF.createElement(iF.Provider, {
          value: oF
        }, HF.createElement(sF.Provider, {
          value: vF
        }, HF.createElement(lF.Provider, {
          value: qF
        }, HF.createElement(ZF.Provider, {
          value: WF
        }, HF.createElement(yF.Provider, {
          value: zF
        }, HF.createElement(JF.Provider, {
          value: KF
        }, tF)))))))
      },
      DF = function() {
        return (0, HF.useContext)(ZF)
      };
    var hF = function(FF) {
        var jF = (0, HF.useContext)(gF);
        null == jF && (0, oF.e)(!1);
        var pF = jF[FF];
        return null == pF && (0, oF.e)(!1), pF
      },
      bF = function() {
        var FF = (0, HF.useContext)(gF);
        return (0, qF.l)(FF)
      },
      OF = function() {
        var FF = (0, HF.useContext)(iF);
        return WF()(FF, (function(FF) {
          return KF()(FF.domain, Number.isFinite)
        })) || (0, qF.l)(FF)
      },
      YF = function(FF) {
        var jF = (0, HF.useContext)(iF);
        null == jF && (0, oF.e)(!1);
        var pF = jF[FF];
        return null == pF && (0, oF.e)(!1), pF
      },
      XF = function() {
        return (0, HF.useContext)(lF)
      },
      QF = function() {
        return (0, HF.useContext)(sF)
      },
      mF = function() {
        return (0, HF.useContext)(JF)
      },
      IF = function() {
        return (0, HF.useContext)(yF)
      }
  },
  7638: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => rF
    });
    var HF = pF(51);

    function oF() {}

    function vF(FF, jF, pF) {
      FF._context.bezierCurveTo((2 * FF._x0 + FF._x1) / 3, (2 * FF._y0 + FF._y1) / 3, (FF._x0 + 2 * FF._x1) / 3, (FF._y0 + 2 * FF._y1) / 3, (FF._x0 + 4 * FF._x1 + jF) / 6, (FF._y0 + 4 * FF._y1 + pF) / 6)
    }

    function WF(FF) {
      this._context = FF
    }

    function tF(FF) {
      this._context = FF
    }

    function KF(FF) {
      this._context = FF
    }
    WF.prototype = {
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
            vF(this, this._x1, this._y1);
          case 2:
            this._context.lineTo(this._x1, this._y1)
        }(this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line
      },
      point: function(FF, jF) {
        switch (FF = +FF, jF = +jF, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(FF, jF) : this._context.moveTo(FF, jF);
            break;
          case 1:
            this._point = 2;
            break;
          case 2:
            this._point = 3, this._context.lineTo((5 * this._x0 + this._x1) / 6, (5 * this._y0 + this._y1) / 6);
          default:
            vF(this, FF, jF)
        }
        this._x0 = this._x1, this._x1 = FF, this._y0 = this._y1, this._y1 = jF
      }
    }, tF.prototype = {
      areaStart: oF,
      areaEnd: oF,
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
      point: function(FF, jF) {
        switch (FF = +FF, jF = +jF, this._point) {
          case 0:
            this._point = 1, this._x2 = FF, this._y2 = jF;
            break;
          case 1:
            this._point = 2, this._x3 = FF, this._y3 = jF;
            break;
          case 2:
            this._point = 3, this._x4 = FF, this._y4 = jF, this._context.moveTo((this._x0 + 4 * this._x1 + FF) / 6, (this._y0 + 4 * this._y1 + jF) / 6);
            break;
          default:
            vF(this, FF, jF)
        }
        this._x0 = this._x1, this._x1 = FF, this._y0 = this._y1, this._y1 = jF
      }
    }, KF.prototype = {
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
      point: function(FF, jF) {
        switch (FF = +FF, jF = +jF, this._point) {
          case 0:
            this._point = 1;
            break;
          case 1:
            this._point = 2;
            break;
          case 2:
            this._point = 3;
            var pF = (this._x0 + 4 * this._x1 + FF) / 6,
              HF = (this._y0 + 4 * this._y1 + jF) / 6;
            this._line ? this._context.lineTo(pF, HF) : this._context.moveTo(pF, HF);
            break;
          case 3:
            this._point = 4;
          default:
            vF(this, FF, jF)
        }
        this._x0 = this._x1, this._x1 = FF, this._y0 = this._y1, this._y1 = jF
      }
    };
    class zF {
      constructor(FF, jF) {
        this._context = FF, this._x = jF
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
      point(FF, jF) {
        switch (FF = +FF, jF = +jF, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(FF, jF) : this._context.moveTo(FF, jF);
            break;
          case 1:
            this._point = 2;
          default:
            this._x ? this._context.bezierCurveTo(this._x0 = (this._x0 + FF) / 2, this._y0, this._x0, jF, FF, jF) : this._context.bezierCurveTo(this._x0, this._y0 = (this._y0 + jF) / 2, FF, this._y0, FF, jF)
        }
        this._x0 = FF, this._y0 = jF
      }
    }

    function CF(FF) {
      this._context = FF
    }

    function qF(FF) {
      this._context = FF
    }

    function gF(FF) {
      return new qF(FF)
    }

    function iF(FF) {
      return FF < 0 ? -1 : 1
    }

    function lF(FF, jF, pF) {
      var HF = FF._x1 - FF._x0,
        oF = jF - FF._x1,
        vF = (FF._y1 - FF._y0) / (HF || oF < 0 && -0),
        WF = (pF - FF._y1) / (oF || HF < 0 && -0),
        tF = (vF * oF + WF * HF) / (HF + oF);
      return (iF(vF) + iF(WF)) * Math.min(Math.abs(vF), Math.abs(WF), .5 * Math.abs(tF)) || 0
    }

    function sF(FF, jF) {
      var pF = FF._x1 - FF._x0;
      return pF ? (3 * (FF._y1 - FF._y0) / pF - jF) / 2 : jF
    }

    function ZF(FF, jF, pF) {
      var HF = FF._x0,
        oF = FF._y0,
        vF = FF._x1,
        WF = FF._y1,
        tF = (vF - HF) / 3;
      FF._context.bezierCurveTo(HF + tF, oF + tF * jF, vF - tF, WF - tF * pF, vF, WF)
    }

    function yF(FF) {
      this._context = FF
    }

    function JF(FF) {
      this._context = new RF(FF)
    }

    function RF(FF) {
      this._context = FF
    }

    function DF(FF) {
      this._context = FF
    }

    function hF(FF) {
      var jF, pF, HF = FF.length - 1,
        oF = new Array(HF),
        vF = new Array(HF),
        WF = new Array(HF);
      for (oF[0] = 0, vF[0] = 2, WF[0] = FF[0] + 2 * FF[1], jF = 1; jF < HF - 1; ++jF) oF[jF] = 1, vF[jF] = 4, WF[jF] = 4 * FF[jF] + 2 * FF[jF + 1];
      for (oF[HF - 1] = 2, vF[HF - 1] = 7, WF[HF - 1] = 8 * FF[HF - 1] + FF[HF], jF = 1; jF < HF; ++jF) pF = oF[jF] / vF[jF - 1], vF[jF] -= pF, WF[jF] -= pF * WF[jF - 1];
      for (oF[HF - 1] = WF[HF - 1] / vF[HF - 1], jF = HF - 2; jF >= 0; --jF) oF[jF] = (WF[jF] - oF[jF + 1]) / vF[jF];
      for (vF[HF - 1] = (FF[HF] + oF[HF - 1]) / 2, jF = 0; jF < HF - 1; ++jF) vF[jF] = 2 * FF[jF + 1] - oF[jF + 1];
      return [oF, vF]
    }

    function bF(FF, jF) {
      this._context = FF, this._t = jF
    }
    CF.prototype = {
      areaStart: oF,
      areaEnd: oF,
      lineStart: function() {
        this._point = 0
      },
      lineEnd: function() {
        this._point && this._context.closePath()
      },
      point: function(FF, jF) {
        FF = +FF, jF = +jF, this._point ? this._context.lineTo(FF, jF) : (this._point = 1, this._context.moveTo(FF, jF))
      }
    }, qF.prototype = {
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
      point: function(FF, jF) {
        switch (FF = +FF, jF = +jF, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(FF, jF) : this._context.moveTo(FF, jF);
            break;
          case 1:
            this._point = 2;
          default:
            this._context.lineTo(FF, jF)
        }
      }
    }, yF.prototype = {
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
            ZF(this, this._t0, sF(this, this._t0))
        }(this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line
      },
      point: function(FF, jF) {
        var pF = NaN;
        if (jF = +jF, (FF = +FF) !== this._x1 || jF !== this._y1) {
          switch (this._point) {
            case 0:
              this._point = 1, this._line ? this._context.lineTo(FF, jF) : this._context.moveTo(FF, jF);
              break;
            case 1:
              this._point = 2;
              break;
            case 2:
              this._point = 3, ZF(this, sF(this, pF = lF(this, FF, jF)), pF);
              break;
            default:
              ZF(this, this._t0, pF = lF(this, FF, jF))
          }
          this._x0 = this._x1, this._x1 = FF, this._y0 = this._y1, this._y1 = jF, this._t0 = pF
        }
      }
    }, (JF.prototype = Object.create(yF.prototype)).point = function(FF, jF) {
      yF.prototype.point.call(this, jF, FF)
    }, RF.prototype = {
      moveTo: function(FF, jF) {
        this._context.moveTo(jF, FF)
      },
      closePath: function() {
        this._context.closePath()
      },
      lineTo: function(FF, jF) {
        this._context.lineTo(jF, FF)
      },
      bezierCurveTo: function(FF, jF, pF, HF, oF, vF) {
        this._context.bezierCurveTo(jF, FF, HF, pF, vF, oF)
      }
    }, DF.prototype = {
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
        var FF = this._x,
          jF = this._y,
          pF = FF.length;
        if (pF)
          if (this._line ? this._context.lineTo(FF[0], jF[0]) : this._context.moveTo(FF[0], jF[0]), 2 === pF) this._context.lineTo(FF[1], jF[1]);
          else
            for (var HF = hF(FF), oF = hF(jF), vF = 0, WF = 1; WF < pF; ++vF, ++WF) this._context.bezierCurveTo(HF[0][vF], oF[0][vF], HF[1][vF], oF[1][vF], FF[WF], jF[WF]);
        (this._line || 0 !== this._line && 1 === pF) && this._context.closePath(), this._line = 1 - this._line, this._x = this._y = null
      },
      point: function(FF, jF) {
        this._x.push(+FF), this._y.push(+jF)
      }
    }, bF.prototype = {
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
      point: function(FF, jF) {
        switch (FF = +FF, jF = +jF, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(FF, jF) : this._context.moveTo(FF, jF);
            break;
          case 1:
            this._point = 2;
          default:
            if (this._t <= 0) this._context.lineTo(this._x, jF), this._context.lineTo(FF, jF);
            else {
              var pF = this._x * (1 - this._t) + FF * this._t;
              this._context.lineTo(pF, this._y), this._context.lineTo(pF, jF)
            }
        }
        this._x = FF, this._y = jF
      }
    };
    var OF = pF(7488),
      YF = pF(7380),
      XF = pF(7385);

    function QF(FF) {
      return FF[0]
    }

    function mF(FF) {
      return FF[1]
    }

    function IF(FF, jF) {
      var pF = (0, YF.d)(!0),
        HF = null,
        oF = gF,
        vF = null,
        WF = (0, XF.c)(tF);

      function tF(tF) {
        var KF, zF, CF, qF = (tF = (0, OF.b)(tF)).length,
          gF = !1;
        for (null == HF && (vF = oF(CF = WF())), KF = 0; KF <= qF; ++KF) !(KF < qF && pF(zF = tF[KF], KF, tF)) === gF && ((gF = !gF) ? vF.lineStart() : vF.lineEnd()), gF && vF.point(+FF(zF, KF, tF), +jF(zF, KF, tF));
        if (CF) return vF = null, CF + "" || null
      }
      return FF = "function" === typeof FF ? FF : void 0 === FF ? QF : (0, YF.d)(FF), jF = "function" === typeof jF ? jF : void 0 === jF ? mF : (0, YF.d)(jF), tF.x = function(jF) {
        return arguments.length ? (FF = "function" === typeof jF ? jF : (0, YF.d)(+jF), tF) : FF
      }, tF.y = function(FF) {
        return arguments.length ? (jF = "function" === typeof FF ? FF : (0, YF.d)(+FF), tF) : jF
      }, tF.defined = function(FF) {
        return arguments.length ? (pF = "function" === typeof FF ? FF : (0, YF.d)(!!FF), tF) : pF
      }, tF.curve = function(FF) {
        return arguments.length ? (oF = FF, null != HF && (vF = oF(HF)), tF) : oF
      }, tF.context = function(FF) {
        return arguments.length ? (null == FF ? HF = vF = null : vF = oF(HF = FF), tF) : HF
      }, tF
    }

    function MF(FF, jF, pF) {
      var HF = null,
        oF = (0, YF.d)(!0),
        vF = null,
        WF = gF,
        tF = null,
        KF = (0, XF.c)(zF);

      function zF(zF) {
        var CF, qF, gF, iF, lF, sF = (zF = (0, OF.b)(zF)).length,
          ZF = !1,
          yF = new Array(sF),
          JF = new Array(sF);
        for (null == vF && (tF = WF(lF = KF())), CF = 0; CF <= sF; ++CF) {
          if (!(CF < sF && oF(iF = zF[CF], CF, zF)) === ZF)
            if (ZF = !ZF) qF = CF, tF.areaStart(), tF.lineStart();
            else {
              for (tF.lineEnd(), tF.lineStart(), gF = CF - 1; gF >= qF; --gF) tF.point(yF[gF], JF[gF]);
              tF.lineEnd(), tF.areaEnd()
            } ZF && (yF[CF] = +FF(iF, CF, zF), JF[CF] = +jF(iF, CF, zF), tF.point(HF ? +HF(iF, CF, zF) : yF[CF], pF ? +pF(iF, CF, zF) : JF[CF]))
        }
        if (lF) return tF = null, lF + "" || null
      }

      function CF() {
        return IF().defined(oF).curve(WF).context(vF)
      }
      return FF = "function" === typeof FF ? FF : void 0 === FF ? QF : (0, YF.d)(+FF), jF = "function" === typeof jF ? jF : void 0 === jF ? (0, YF.d)(0) : (0, YF.d)(+jF), pF = "function" === typeof pF ? pF : void 0 === pF ? mF : (0, YF.d)(+pF), zF.x = function(jF) {
        return arguments.length ? (FF = "function" === typeof jF ? jF : (0, YF.d)(+jF), HF = null, zF) : FF
      }, zF.x0 = function(jF) {
        return arguments.length ? (FF = "function" === typeof jF ? jF : (0, YF.d)(+jF), zF) : FF
      }, zF.x1 = function(FF) {
        return arguments.length ? (HF = null == FF ? null : "function" === typeof FF ? FF : (0, YF.d)(+FF), zF) : HF
      }, zF.y = function(FF) {
        return arguments.length ? (jF = "function" === typeof FF ? FF : (0, YF.d)(+FF), pF = null, zF) : jF
      }, zF.y0 = function(FF) {
        return arguments.length ? (jF = "function" === typeof FF ? FF : (0, YF.d)(+FF), zF) : jF
      }, zF.y1 = function(FF) {
        return arguments.length ? (pF = null == FF ? null : "function" === typeof FF ? FF : (0, YF.d)(+FF), zF) : pF
      }, zF.lineX0 = zF.lineY0 = function() {
        return CF().x(FF).y(jF)
      }, zF.lineY1 = function() {
        return CF().x(FF).y(pF)
      }, zF.lineX1 = function() {
        return CF().x(HF).y(jF)
      }, zF.defined = function(FF) {
        return arguments.length ? (oF = "function" === typeof FF ? FF : (0, YF.d)(!!FF), zF) : oF
      }, zF.curve = function(FF) {
        return arguments.length ? (WF = FF, null != vF && (tF = WF(vF)), zF) : WF
      }, zF.context = function(FF) {
        return arguments.length ? (null == FF ? vF = tF = null : tF = WF(vF = FF), zF) : vF
      }, zF
    }
    var TF = pF(7330),
      LF = pF.n(TF),
      xF = pF(6535),
      fF = pF.n(xF),
      aF = pF(6358),
      VF = pF(6752),
      EF = pF(6723),
      dF = pF(6436);

    function nF(FF) {
      return nF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, nF(FF)
    }

    function BF() {
      return BF = Object.assign ? Object.assign.bind() : function(FF) {
        for (var jF = 1; jF < arguments.length; jF++) {
          var pF = arguments[jF];
          for (var HF in pF) Object.prototype.hasOwnProperty.call(pF, HF) && (FF[HF] = pF[HF])
        }
        return FF
      }, BF.apply(this, arguments)
    }

    function AF(FF, jF) {
      var pF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var HF = Object.getOwnPropertySymbols(FF);
        jF && (HF = HF.filter((function(jF) {
          return Object.getOwnPropertyDescriptor(FF, jF).enumerable
        }))), pF.push.apply(pF, HF)
      }
      return pF
    }

    function UF(FF) {
      for (var jF = 1; jF < arguments.length; jF++) {
        var pF = null != arguments[jF] ? arguments[jF] : {};
        jF % 2 ? AF(Object(pF), !0).forEach((function(jF) {
          eF(FF, jF, pF[jF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(pF)) : AF(Object(pF)).forEach((function(jF) {
          Object.defineProperty(FF, jF, Object.getOwnPropertyDescriptor(pF, jF))
        }))
      }
      return FF
    }

    function eF(FF, jF, pF) {
      return (jF = function(FF) {
        var jF = function(FF, jF) {
          if ("object" != nF(FF) || !FF) return FF;
          var pF = FF[Symbol.toPrimitive];
          if (void 0 !== pF) {
            var HF = pF.call(FF, jF || "default");
            if ("object" != nF(HF)) return HF;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === jF ? String : Number)(FF)
        }(FF, "string");
        return "symbol" == nF(jF) ? jF : jF + ""
      }(jF)) in FF ? Object.defineProperty(FF, jF, {
        value: pF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[jF] = pF, FF
    }
    var GF = {
        curveBasisClosed: function(FF) {
          return new tF(FF)
        },
        curveBasisOpen: function(FF) {
          return new KF(FF)
        },
        curveBasis: function(FF) {
          return new WF(FF)
        },
        curveBumpX: function(FF) {
          return new zF(FF, !0)
        },
        curveBumpY: function(FF) {
          return new zF(FF, !1)
        },
        curveLinearClosed: function(FF) {
          return new CF(FF)
        },
        curveLinear: gF,
        curveMonotoneX: function(FF) {
          return new yF(FF)
        },
        curveMonotoneY: function(FF) {
          return new JF(FF)
        },
        curveNatural: function(FF) {
          return new DF(FF)
        },
        curveStep: function(FF) {
          return new bF(FF, .5)
        },
        curveStepAfter: function(FF) {
          return new bF(FF, 1)
        },
        curveStepBefore: function(FF) {
          return new bF(FF, 0)
        }
      },
      SF = function(FF) {
        return FF.x === +FF.x && FF.y === +FF.y
      },
      wF = function(FF) {
        return FF.x
      },
      cF = function(FF) {
        return FF.y
      },
      uF = function(FF) {
        var jF, pF = FF.type,
          HF = void 0 === pF ? "linear" : pF,
          oF = FF.points,
          vF = void 0 === oF ? [] : oF,
          WF = FF.baseLine,
          tF = FF.layout,
          KF = FF.connectNulls,
          zF = void 0 !== KF && KF,
          CF = function(FF, jF) {
            if (fF()(FF)) return FF;
            var pF = "curve".concat(LF()(FF));
            return "curveMonotone" !== pF && "curveBump" !== pF || !jF ? GF[pF] || gF : GF["".concat(pF).concat("vertical" === jF ? "Y" : "X")]
          }(HF, tF),
          qF = zF ? vF.filter((function(FF) {
            return SF(FF)
          })) : vF;
        if (Array.isArray(WF)) {
          var iF = zF ? WF.filter((function(FF) {
              return SF(FF)
            })) : WF,
            lF = qF.map((function(FF, jF) {
              return UF(UF({}, FF), {}, {
                base: iF[jF]
              })
            }));
          return (jF = "vertical" === tF ? MF().y(cF).x1(wF).x0((function(FF) {
            return FF.base.x
          })) : MF().x(wF).y1(cF).y0((function(FF) {
            return FF.base.y
          }))).defined(SF).curve(CF), jF(lF)
        }
        return (jF = "vertical" === tF && (0, dF.A)(WF) ? MF().y(cF).x1(wF).x0(WF) : (0, dF.A)(WF) ? MF().x(wF).y1(cF).y0(WF) : IF().x(wF).y(cF)).defined(SF).curve(CF), jF(qF)
      },
      rF = function(FF) {
        var jF = FF.className,
          pF = FF.points,
          oF = FF.path,
          vF = FF.pathRef;
        if ((!pF || !pF.length) && !oF) return null;
        var WF = pF && pF.length ? uF(FF) : oF;
        return HF.createElement("path", BF({}, (0, EF.b)(FF, !1), (0, VF.j)(FF), {
          className: (0, aF.e)("recharts-curve", jF),
          d: WF,
          ref: vF
        }))
      }
  },
  7393: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => KF
    });
    var HF = pF(51),
      oF = pF(6358),
      vF = pF(6752),
      WF = pF(6723);

    function tF() {
      return tF = Object.assign ? Object.assign.bind() : function(FF) {
        for (var jF = 1; jF < arguments.length; jF++) {
          var pF = arguments[jF];
          for (var HF in pF) Object.prototype.hasOwnProperty.call(pF, HF) && (FF[HF] = pF[HF])
        }
        return FF
      }, tF.apply(this, arguments)
    }
    var KF = function(FF) {
      var jF = FF.cx,
        pF = FF.cy,
        KF = FF.r,
        zF = FF.className,
        CF = (0, oF.e)("recharts-dot", zF);
      return jF === +jF && pF === +pF && KF === +KF ? HF.createElement("circle", tF({}, (0, WF.b)(FF, !1), (0, vF.j)(FF), {
        className: CF,
        cx: jF,
        cy: pF,
        r: KF
      })) : null
    }
  },
  7396: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => yF,
      f: () => sF
    });
    var HF = pF(51),
      oF = pF(6358),
      vF = pF(7400),
      WF = pF(6723);

    function tF(FF) {
      return tF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, tF(FF)
    }

    function KF() {
      return KF = Object.assign ? Object.assign.bind() : function(FF) {
        for (var jF = 1; jF < arguments.length; jF++) {
          var pF = arguments[jF];
          for (var HF in pF) Object.prototype.hasOwnProperty.call(pF, HF) && (FF[HF] = pF[HF])
        }
        return FF
      }, KF.apply(this, arguments)
    }

    function zF(FF, jF) {
      return function(FF) {
        if (Array.isArray(FF)) return FF
      }(FF) || function(FF, jF) {
        var pF = null == FF ? null : "undefined" != typeof Symbol && FF[Symbol.iterator] || FF["@@iterator"];
        if (null != pF) {
          var HF, oF, vF, WF, tF = [],
            KF = !0,
            zF = !1;
          try {
            if (vF = (pF = pF.call(FF)).next, 0 === jF) {
              if (Object(pF) !== pF) return;
              KF = !1
            } else
              for (; !(KF = (HF = vF.call(pF)).done) && (tF.push(HF.value), tF.length !== jF); KF = !0);
          } catch (FF) {
            zF = !0, oF = FF
          } finally {
            try {
              if (!KF && null != pF.return && (WF = pF.return(), Object(WF) !== WF)) return
            } finally {
              if (zF) throw oF
            }
          }
          return tF
        }
      }(FF, jF) || function(FF, jF) {
        if (!FF) return;
        if ("string" === typeof FF) return CF(FF, jF);
        var pF = Object.prototype.toString.call(FF).slice(8, -1);
        "Object" === pF && FF.constructor && (pF = FF.constructor.name);
        if ("Map" === pF || "Set" === pF) return Array.from(FF);
        if ("Arguments" === pF || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(pF)) return CF(FF, jF)
      }(FF, jF) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function CF(FF, jF) {
      (null == jF || jF > FF.length) && (jF = FF.length);
      for (var pF = 0, HF = new Array(jF); pF < jF; pF++) HF[pF] = FF[pF];
      return HF
    }

    function qF(FF, jF) {
      var pF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var HF = Object.getOwnPropertySymbols(FF);
        jF && (HF = HF.filter((function(jF) {
          return Object.getOwnPropertyDescriptor(FF, jF).enumerable
        }))), pF.push.apply(pF, HF)
      }
      return pF
    }

    function gF(FF) {
      for (var jF = 1; jF < arguments.length; jF++) {
        var pF = null != arguments[jF] ? arguments[jF] : {};
        jF % 2 ? qF(Object(pF), !0).forEach((function(jF) {
          iF(FF, jF, pF[jF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(pF)) : qF(Object(pF)).forEach((function(jF) {
          Object.defineProperty(FF, jF, Object.getOwnPropertyDescriptor(pF, jF))
        }))
      }
      return FF
    }

    function iF(FF, jF, pF) {
      return (jF = function(FF) {
        var jF = function(FF, jF) {
          if ("object" != tF(FF) || !FF) return FF;
          var pF = FF[Symbol.toPrimitive];
          if (void 0 !== pF) {
            var HF = pF.call(FF, jF || "default");
            if ("object" != tF(HF)) return HF;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === jF ? String : Number)(FF)
        }(FF, "string");
        return "symbol" == tF(jF) ? jF : jF + ""
      }(jF)) in FF ? Object.defineProperty(FF, jF, {
        value: pF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[jF] = pF, FF
    }
    var lF = function(FF, jF, pF, HF, oF) {
        var vF, WF = Math.min(Math.abs(pF) / 2, Math.abs(HF) / 2),
          tF = HF >= 0 ? 1 : -1,
          KF = pF >= 0 ? 1 : -1,
          zF = HF >= 0 && pF >= 0 || HF < 0 && pF < 0 ? 1 : 0;
        if (WF > 0 && oF instanceof Array) {
          for (var CF = [0, 0, 0, 0], qF = 0; qF < 4; qF++) CF[qF] = oF[qF] > WF ? WF : oF[qF];
          vF = "M".concat(FF, ",").concat(jF + tF * CF[0]), CF[0] > 0 && (vF += "A ".concat(CF[0], ",").concat(CF[0], ",0,0,").concat(zF, ",").concat(FF + KF * CF[0], ",").concat(jF)), vF += "L ".concat(FF + pF - KF * CF[1], ",").concat(jF), CF[1] > 0 && (vF += "A ".concat(CF[1], ",").concat(CF[1], ",0,0,").concat(zF, ",\n        ").concat(FF + pF, ",").concat(jF + tF * CF[1])), vF += "L ".concat(FF + pF, ",").concat(jF + HF - tF * CF[2]), CF[2] > 0 && (vF += "A ".concat(CF[2], ",").concat(CF[2], ",0,0,").concat(zF, ",\n        ").concat(FF + pF - KF * CF[2], ",").concat(jF + HF)), vF += "L ".concat(FF + KF * CF[3], ",").concat(jF + HF), CF[3] > 0 && (vF += "A ".concat(CF[3], ",").concat(CF[3], ",0,0,").concat(zF, ",\n        ").concat(FF, ",").concat(jF + HF - tF * CF[3])), vF += "Z"
        } else if (WF > 0 && oF === +oF && oF > 0) {
          var gF = Math.min(WF, oF);
          vF = "M ".concat(FF, ",").concat(jF + tF * gF, "\n            A ").concat(gF, ",").concat(gF, ",0,0,").concat(zF, ",").concat(FF + KF * gF, ",").concat(jF, "\n            L ").concat(FF + pF - KF * gF, ",").concat(jF, "\n            A ").concat(gF, ",").concat(gF, ",0,0,").concat(zF, ",").concat(FF + pF, ",").concat(jF + tF * gF, "\n            L ").concat(FF + pF, ",").concat(jF + HF - tF * gF, "\n            A ").concat(gF, ",").concat(gF, ",0,0,").concat(zF, ",").concat(FF + pF - KF * gF, ",").concat(jF + HF, "\n            L ").concat(FF + KF * gF, ",").concat(jF + HF, "\n            A ").concat(gF, ",").concat(gF, ",0,0,").concat(zF, ",").concat(FF, ",").concat(jF + HF - tF * gF, " Z")
        } else vF = "M ".concat(FF, ",").concat(jF, " h ").concat(pF, " v ").concat(HF, " h ").concat(-pF, " Z");
        return vF
      },
      sF = function(FF, jF) {
        if (!FF || !jF) return !1;
        var pF = FF.x,
          HF = FF.y,
          oF = jF.x,
          vF = jF.y,
          WF = jF.width,
          tF = jF.height;
        if (Math.abs(WF) > 0 && Math.abs(tF) > 0) {
          var KF = Math.min(oF, oF + WF),
            zF = Math.max(oF, oF + WF),
            CF = Math.min(vF, vF + tF),
            qF = Math.max(vF, vF + tF);
          return pF >= KF && pF <= zF && HF >= CF && HF <= qF
        }
        return !1
      },
      ZF = {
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
      yF = function(FF) {
        var jF = gF(gF({}, ZF), FF),
          pF = (0, HF.useRef)(),
          tF = zF((0, HF.useState)(-1), 2),
          CF = tF[0],
          qF = tF[1];
        (0, HF.useEffect)((function() {
          if (pF.current && pF.current.getTotalLength) try {
            var FF = pF.current.getTotalLength();
            FF && qF(FF)
          } catch (jF) {}
        }), []);
        var iF = jF.x,
          sF = jF.y,
          yF = jF.width,
          JF = jF.height,
          RF = jF.radius,
          DF = jF.className,
          hF = jF.animationEasing,
          bF = jF.animationDuration,
          OF = jF.animationBegin,
          YF = jF.isAnimationActive,
          XF = jF.isUpdateAnimationActive;
        if (iF !== +iF || sF !== +sF || yF !== +yF || JF !== +JF || 0 === yF || 0 === JF) return null;
        var QF = (0, oF.e)("recharts-rectangle", DF);
        return XF ? HF.createElement(vF.e, {
          canBegin: CF > 0,
          from: {
            width: yF,
            height: JF,
            x: iF,
            y: sF
          },
          to: {
            width: yF,
            height: JF,
            x: iF,
            y: sF
          },
          duration: bF,
          animationEasing: hF,
          isActive: XF
        }, (function(FF) {
          var oF = FF.width,
            tF = FF.height,
            zF = FF.x,
            qF = FF.y;
          return HF.createElement(vF.e, {
            canBegin: CF > 0,
            from: "0px ".concat(-1 === CF ? 1 : CF, "px"),
            to: "".concat(CF, "px 0px"),
            attributeName: "strokeDasharray",
            Dq: OF,
            duration: bF,
            isActive: YF,
            easing: hF
          }, HF.createElement("path", KF({}, (0, WF.b)(jF, !0), {
            className: QF,
            d: lF(zF, qF, oF, tF, RF),
            ref: pF
          })))
        })) : HF.createElement("path", KF({}, (0, WF.b)(jF, !0), {
          className: QF,
          d: lF(iF, sF, yF, JF, RF)
        }))
      }
  },
  7588: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => ZF
    });
    var HF = pF(51),
      oF = pF(6358),
      vF = pF(6723),
      WF = pF(7499),
      tF = pF(6436);

    function KF(FF) {
      return KF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, KF(FF)
    }

    function zF() {
      return zF = Object.assign ? Object.assign.bind() : function(FF) {
        for (var jF = 1; jF < arguments.length; jF++) {
          var pF = arguments[jF];
          for (var HF in pF) Object.prototype.hasOwnProperty.call(pF, HF) && (FF[HF] = pF[HF])
        }
        return FF
      }, zF.apply(this, arguments)
    }

    function CF(FF, jF) {
      var pF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var HF = Object.getOwnPropertySymbols(FF);
        jF && (HF = HF.filter((function(jF) {
          return Object.getOwnPropertyDescriptor(FF, jF).enumerable
        }))), pF.push.apply(pF, HF)
      }
      return pF
    }

    function qF(FF) {
      for (var jF = 1; jF < arguments.length; jF++) {
        var pF = null != arguments[jF] ? arguments[jF] : {};
        jF % 2 ? CF(Object(pF), !0).forEach((function(jF) {
          gF(FF, jF, pF[jF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(pF)) : CF(Object(pF)).forEach((function(jF) {
          Object.defineProperty(FF, jF, Object.getOwnPropertyDescriptor(pF, jF))
        }))
      }
      return FF
    }

    function gF(FF, jF, pF) {
      return (jF = function(FF) {
        var jF = function(FF, jF) {
          if ("object" != KF(FF) || !FF) return FF;
          var pF = FF[Symbol.toPrimitive];
          if (void 0 !== pF) {
            var HF = pF.call(FF, jF || "default");
            if ("object" != KF(HF)) return HF;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === jF ? String : Number)(FF)
        }(FF, "string");
        return "symbol" == KF(jF) ? jF : jF + ""
      }(jF)) in FF ? Object.defineProperty(FF, jF, {
        value: pF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[jF] = pF, FF
    }
    var iF = function(FF) {
        var jF = FF.cx,
          pF = FF.cy,
          HF = FF.radius,
          oF = FF.angle,
          vF = FF.sign,
          tF = FF.isExternal,
          KF = FF.cornerRadius,
          zF = FF.cornerIsExternal,
          CF = KF * (tF ? 1 : -1) + HF,
          qF = Math.asin(KF / CF) / WF.c,
          gF = zF ? oF : oF + vF * qF,
          iF = zF ? oF - vF * qF : oF;
        return {
          center: (0, WF.h)(jF, pF, CF, gF),
          circleTangency: (0, WF.h)(jF, pF, HF, gF),
          lineTangency: (0, WF.h)(jF, pF, CF * Math.cos(qF * WF.c), iF),
          Kq: qF
        }
      },
      lF = function(FF) {
        var jF = FF.cx,
          pF = FF.cy,
          HF = FF.innerRadius,
          oF = FF.outerRadius,
          vF = FF.startAngle,
          KF = function(FF, jF) {
            return (0, tF.G)(jF - FF) * Math.min(Math.abs(jF - FF), 359.999)
          }(vF, FF.endAngle),
          zF = vF + KF,
          CF = (0, WF.h)(jF, pF, oF, vF),
          qF = (0, WF.h)(jF, pF, oF, zF),
          gF = "M ".concat(CF.x, ",").concat(CF.y, "\n    A ").concat(oF, ",").concat(oF, ",0,\n    ").concat(+(Math.abs(KF) > 180), ",").concat(+(vF > zF), ",\n    ").concat(qF.x, ",").concat(qF.y, "\n  ");
        if (HF > 0) {
          var iF = (0, WF.h)(jF, pF, HF, vF),
            lF = (0, WF.h)(jF, pF, HF, zF);
          gF += "L ".concat(lF.x, ",").concat(lF.y, "\n            A ").concat(HF, ",").concat(HF, ",0,\n            ").concat(+(Math.abs(KF) > 180), ",").concat(+(vF <= zF), ",\n            ").concat(iF.x, ",").concat(iF.y, " Z")
        } else gF += "L ".concat(jF, ",").concat(pF, " Z");
        return gF
      },
      sF = {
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
      ZF = function(FF) {
        var jF = qF(qF({}, sF), FF),
          pF = jF.cx,
          WF = jF.cy,
          KF = jF.innerRadius,
          CF = jF.outerRadius,
          gF = jF.cornerRadius,
          ZF = jF.forceCornerRadius,
          yF = jF.cornerIsExternal,
          JF = jF.startAngle,
          RF = jF.endAngle,
          DF = jF.className;
        if (CF < KF || JF === RF) return null;
        var hF, bF = (0, oF.e)("recharts-sector", DF),
          OF = CF - KF,
          YF = (0, tF.r)(gF, OF, 0, !0);
        return hF = YF > 0 && Math.abs(JF - RF) < 360 ? function(FF) {
          var jF = FF.cx,
            pF = FF.cy,
            HF = FF.innerRadius,
            oF = FF.outerRadius,
            vF = FF.cornerRadius,
            WF = FF.forceCornerRadius,
            KF = FF.cornerIsExternal,
            zF = FF.startAngle,
            CF = FF.endAngle,
            qF = (0, tF.G)(CF - zF),
            gF = iF({
              cx: jF,
              cy: pF,
              radius: oF,
              angle: zF,
              sign: qF,
              cornerRadius: vF,
              cornerIsExternal: KF
            }),
            sF = gF.circleTangency,
            ZF = gF.lineTangency,
            yF = gF.Kq,
            JF = iF({
              cx: jF,
              cy: pF,
              radius: oF,
              angle: CF,
              sign: -qF,
              cornerRadius: vF,
              cornerIsExternal: KF
            }),
            RF = JF.circleTangency,
            DF = JF.lineTangency,
            hF = JF.Kq,
            bF = KF ? Math.abs(zF - CF) : Math.abs(zF - CF) - yF - hF;
          if (bF < 0) return WF ? "M ".concat(ZF.x, ",").concat(ZF.y, "\n        a").concat(vF, ",").concat(vF, ",0,0,1,").concat(2 * vF, ",0\n        a").concat(vF, ",").concat(vF, ",0,0,1,").concat(2 * -vF, ",0\n      ") : lF({
            cx: jF,
            cy: pF,
            innerRadius: HF,
            outerRadius: oF,
            startAngle: zF,
            endAngle: CF
          });
          var OF = "M ".concat(ZF.x, ",").concat(ZF.y, "\n    A").concat(vF, ",").concat(vF, ",0,0,").concat(+(qF < 0), ",").concat(sF.x, ",").concat(sF.y, "\n    A").concat(oF, ",").concat(oF, ",0,").concat(+(bF > 180), ",").concat(+(qF < 0), ",").concat(RF.x, ",").concat(RF.y, "\n    A").concat(vF, ",").concat(vF, ",0,0,").concat(+(qF < 0), ",").concat(DF.x, ",").concat(DF.y, "\n  ");
          if (HF > 0) {
            var YF = iF({
                cx: jF,
                cy: pF,
                radius: HF,
                angle: zF,
                sign: qF,
                isExternal: !0,
                cornerRadius: vF,
                cornerIsExternal: KF
              }),
              XF = YF.circleTangency,
              QF = YF.lineTangency,
              mF = YF.Kq,
              IF = iF({
                cx: jF,
                cy: pF,
                radius: HF,
                angle: CF,
                sign: -qF,
                isExternal: !0,
                cornerRadius: vF,
                cornerIsExternal: KF
              }),
              MF = IF.circleTangency,
              TF = IF.lineTangency,
              LF = IF.Kq,
              xF = KF ? Math.abs(zF - CF) : Math.abs(zF - CF) - mF - LF;
            if (xF < 0 && 0 === vF) return "".concat(OF, "L").concat(jF, ",").concat(pF, "Z");
            OF += "L".concat(TF.x, ",").concat(TF.y, "\n      A").concat(vF, ",").concat(vF, ",0,0,").concat(+(qF < 0), ",").concat(MF.x, ",").concat(MF.y, "\n      A").concat(HF, ",").concat(HF, ",0,").concat(+(xF > 180), ",").concat(+(qF > 0), ",").concat(XF.x, ",").concat(XF.y, "\n      A").concat(vF, ",").concat(vF, ",0,0,").concat(+(qF < 0), ",").concat(QF.x, ",").concat(QF.y, "Z")
          } else OF += "L".concat(jF, ",").concat(pF, "Z");
          return OF
        }({
          cx: pF,
          cy: WF,
          innerRadius: KF,
          outerRadius: CF,
          cornerRadius: Math.min(YF, OF / 2),
          forceCornerRadius: ZF,
          cornerIsExternal: yF,
          startAngle: JF,
          endAngle: RF
        }) : lF({
          cx: pF,
          cy: WF,
          innerRadius: KF,
          outerRadius: CF,
          startAngle: JF,
          endAngle: RF
        }), HF.createElement("path", zF({}, (0, vF.b)(jF, !0), {
          className: bF,
          d: hF,
          role: "img"
        }))
      }
  },
  7325: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => UF
    });
    var HF = pF(51),
      oF = pF(7330),
      vF = pF.n(oF);
    Math.abs, Math.atan2;
    const WF = Math.cos,
      tF = (Math.max, Math.min, Math.sin),
      KF = Math.sqrt,
      zF = Math.PI,
      CF = 2 * zF;
    const qF = {
        draw(FF, jF) {
          const pF = KF(jF / zF);
          FF.moveTo(pF, 0), FF.arc(0, 0, pF, 0, CF)
        }
      },
      gF = {
        draw(FF, jF) {
          const pF = KF(jF / 5) / 2;
          FF.moveTo(-3 * pF, -pF), FF.lineTo(-pF, -pF), FF.lineTo(-pF, -3 * pF), FF.lineTo(pF, -3 * pF), FF.lineTo(pF, -pF), FF.lineTo(3 * pF, -pF), FF.lineTo(3 * pF, pF), FF.lineTo(pF, pF), FF.lineTo(pF, 3 * pF), FF.lineTo(-pF, 3 * pF), FF.lineTo(-pF, pF), FF.lineTo(-3 * pF, pF), FF.closePath()
        }
      },
      iF = KF(1 / 3),
      lF = 2 * iF,
      sF = {
        draw(FF, jF) {
          const pF = KF(jF / lF),
            HF = pF * iF;
          FF.moveTo(0, -pF), FF.lineTo(HF, 0), FF.lineTo(0, pF), FF.lineTo(-HF, 0), FF.closePath()
        }
      },
      ZF = {
        draw(FF, jF) {
          const pF = KF(jF),
            HF = -pF / 2;
          FF.rect(HF, HF, pF, pF)
        }
      },
      yF = tF(zF / 10) / tF(7 * zF / 10),
      JF = tF(CF / 10) * yF,
      RF = -WF(CF / 10) * yF,
      DF = {
        draw(FF, jF) {
          const pF = KF(.8908130915292852 * jF),
            HF = JF * pF,
            oF = RF * pF;
          FF.moveTo(0, -pF), FF.lineTo(HF, oF);
          for (let vF = 1; vF < 5; ++vF) {
            const jF = CF * vF / 5,
              KF = WF(jF),
              zF = tF(jF);
            FF.lineTo(zF * pF, -KF * pF), FF.lineTo(KF * HF - zF * oF, zF * HF + KF * oF)
          }
          FF.closePath()
        }
      },
      hF = KF(3),
      bF = {
        draw(FF, jF) {
          const pF = -KF(jF / (3 * hF));
          FF.moveTo(0, 2 * pF), FF.lineTo(-hF * pF, -pF), FF.lineTo(hF * pF, -pF), FF.closePath()
        }
      },
      OF = -.5,
      YF = KF(3) / 2,
      XF = 1 / KF(12),
      QF = 3 * (XF / 2 + 1),
      mF = {
        draw(FF, jF) {
          const pF = KF(jF / QF),
            HF = pF / 2,
            oF = pF * XF,
            vF = HF,
            WF = pF * XF + pF,
            tF = -vF,
            zF = WF;
          FF.moveTo(HF, oF), FF.lineTo(vF, WF), FF.lineTo(tF, zF), FF.lineTo(OF * HF - YF * oF, YF * HF + OF * oF), FF.lineTo(OF * vF - YF * WF, YF * vF + OF * WF), FF.lineTo(OF * tF - YF * zF, YF * tF + OF * zF), FF.lineTo(OF * HF + YF * oF, OF * oF - YF * HF), FF.lineTo(OF * vF + YF * WF, OF * WF - YF * vF), FF.lineTo(OF * tF + YF * zF, OF * zF - YF * tF), FF.closePath()
        }
      };
    var IF = pF(7380),
      MF = pF(7385);
    KF(3), KF(3);
    var TF = pF(6358),
      LF = pF(6723);

    function xF(FF) {
      return xF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, xF(FF)
    }
    var fF = ["type", "size", "sizeType"];

    function aF() {
      return aF = Object.assign ? Object.assign.bind() : function(FF) {
        for (var jF = 1; jF < arguments.length; jF++) {
          var pF = arguments[jF];
          for (var HF in pF) Object.prototype.hasOwnProperty.call(pF, HF) && (FF[HF] = pF[HF])
        }
        return FF
      }, aF.apply(this, arguments)
    }

    function VF(FF, jF) {
      var pF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var HF = Object.getOwnPropertySymbols(FF);
        jF && (HF = HF.filter((function(jF) {
          return Object.getOwnPropertyDescriptor(FF, jF).enumerable
        }))), pF.push.apply(pF, HF)
      }
      return pF
    }

    function EF(FF) {
      for (var jF = 1; jF < arguments.length; jF++) {
        var pF = null != arguments[jF] ? arguments[jF] : {};
        jF % 2 ? VF(Object(pF), !0).forEach((function(jF) {
          dF(FF, jF, pF[jF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(pF)) : VF(Object(pF)).forEach((function(jF) {
          Object.defineProperty(FF, jF, Object.getOwnPropertyDescriptor(pF, jF))
        }))
      }
      return FF
    }

    function dF(FF, jF, pF) {
      return (jF = function(FF) {
        var jF = function(FF, jF) {
          if ("object" != xF(FF) || !FF) return FF;
          var pF = FF[Symbol.toPrimitive];
          if (void 0 !== pF) {
            var HF = pF.call(FF, jF || "default");
            if ("object" != xF(HF)) return HF;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === jF ? String : Number)(FF)
        }(FF, "string");
        return "symbol" == xF(jF) ? jF : jF + ""
      }(jF)) in FF ? Object.defineProperty(FF, jF, {
        value: pF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[jF] = pF, FF
    }

    function nF(FF, jF) {
      if (null == FF) return {};
      var pF, HF, oF = function(FF, jF) {
        if (null == FF) return {};
        var pF = {};
        for (var HF in FF)
          if (Object.prototype.hasOwnProperty.call(FF, HF)) {
            if (jF.indexOf(HF) >= 0) continue;
            pF[HF] = FF[HF]
          } return pF
      }(FF, jF);
      if (Object.getOwnPropertySymbols) {
        var vF = Object.getOwnPropertySymbols(FF);
        for (HF = 0; HF < vF.length; HF++) pF = vF[HF], jF.indexOf(pF) >= 0 || Object.prototype.propertyIsEnumerable.call(FF, pF) && (oF[pF] = FF[pF])
      }
      return oF
    }
    var BF = {
        symbolCircle: qF,
        symbolCross: gF,
        symbolDiamond: sF,
        symbolSquare: ZF,
        symbolStar: DF,
        symbolTriangle: bF,
        symbolWye: mF
      },
      AF = Math.PI / 180,
      UF = function(FF) {
        var jF = FF.type,
          pF = void 0 === jF ? "circle" : jF,
          oF = FF.size,
          WF = void 0 === oF ? 64 : oF,
          tF = FF.sizeType,
          KF = void 0 === tF ? "area" : tF,
          zF = EF(EF({}, nF(FF, fF)), {}, {
            type: pF,
            size: WF,
            sizeType: KF
          }),
          CF = zF.className,
          gF = zF.cx,
          iF = zF.cy,
          lF = (0, LF.b)(zF, !0);
        return gF === +gF && iF === +iF && WF === +WF ? HF.createElement("path", aF({}, lF, {
          className: (0, TF.e)("recharts-symbols", CF),
          transform: "translate(".concat(gF, ", ").concat(iF, ")"),
          d: function() {
            var FF = function(FF) {
                var jF = "symbol".concat(vF()(FF));
                return BF[jF] || qF
              }(pF),
              jF = function(FF, jF) {
                let pF = null,
                  HF = (0, MF.c)(oF);

                function oF() {
                  let oF;
                  if (pF || (pF = oF = HF()), FF.apply(this, arguments).draw(pF, +jF.apply(this, arguments)), oF) return pF = null, oF + "" || null
                }
                return FF = "function" === typeof FF ? FF : (0, IF.d)(FF || qF), jF = "function" === typeof jF ? jF : (0, IF.d)(void 0 === jF ? 64 : +jF), oF.type = function(jF) {
                  return arguments.length ? (FF = "function" === typeof jF ? jF : (0, IF.d)(jF), oF) : FF
                }, oF.size = function(FF) {
                  return arguments.length ? (jF = "function" === typeof FF ? FF : (0, IF.d)(+FF), oF) : jF
                }, oF.context = function(FF) {
                  return arguments.length ? (pF = null == FF ? null : FF, oF) : pF
                }, oF
              }().type(FF).size(function(FF, jF, pF) {
                if ("area" === jF) return FF;
                switch (pF) {
                  case "cross":
                    return 5 * FF * FF / 9;
                  case "diamond":
                    return .5 * FF * FF / Math.sqrt(3);
                  case "square":
                    return FF * FF;
                  case "star":
                    var HF = 18 * AF;
                    return 1.25 * FF * FF * (Math.tan(HF) - Math.tan(2 * HF) * Math.pow(Math.tan(HF), 2));
                  case "triangle":
                    return Math.sqrt(3) * FF * FF / 4;
                  case "wye":
                    return (21 - 10 * Math.sqrt(3)) * FF * FF / 8;
                  default:
                    return Math.PI * FF * FF / 4
                }
              }(WF, KF, pF));
            return jF()
          }()
        })) : null
      };
    UF.registerSymbol = function(FF, jF) {
      BF["symbol".concat(vF()(FF))] = jF
    }
  },
  7568: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => dF,
      i: () => SF,
      k: () => nF,
      o: () => BF,
      r: () => AF
    });
    var HF = pF(51),
      oF = pF(6535),
      vF = pF.n(oF),
      WF = pF(7577),
      tF = pF.n(WF),
      KF = pF(7586),
      zF = pF.n(KF),
      CF = pF(7468),
      qF = pF.n(CF),
      gF = pF(7396),
      iF = pF(6358),
      lF = pF(7400),
      sF = pF(6723);

    function ZF(FF) {
      return ZF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, ZF(FF)
    }

    function yF() {
      return yF = Object.assign ? Object.assign.bind() : function(FF) {
        for (var jF = 1; jF < arguments.length; jF++) {
          var pF = arguments[jF];
          for (var HF in pF) Object.prototype.hasOwnProperty.call(pF, HF) && (FF[HF] = pF[HF])
        }
        return FF
      }, yF.apply(this, arguments)
    }

    function JF(FF, jF) {
      return function(FF) {
        if (Array.isArray(FF)) return FF
      }(FF) || function(FF, jF) {
        var pF = null == FF ? null : "undefined" != typeof Symbol && FF[Symbol.iterator] || FF["@@iterator"];
        if (null != pF) {
          var HF, oF, vF, WF, tF = [],
            KF = !0,
            zF = !1;
          try {
            if (vF = (pF = pF.call(FF)).next, 0 === jF) {
              if (Object(pF) !== pF) return;
              KF = !1
            } else
              for (; !(KF = (HF = vF.call(pF)).done) && (tF.push(HF.value), tF.length !== jF); KF = !0);
          } catch (FF) {
            zF = !0, oF = FF
          } finally {
            try {
              if (!KF && null != pF.return && (WF = pF.return(), Object(WF) !== WF)) return
            } finally {
              if (zF) throw oF
            }
          }
          return tF
        }
      }(FF, jF) || function(FF, jF) {
        if (!FF) return;
        if ("string" === typeof FF) return RF(FF, jF);
        var pF = Object.prototype.toString.call(FF).slice(8, -1);
        "Object" === pF && FF.constructor && (pF = FF.constructor.name);
        if ("Map" === pF || "Set" === pF) return Array.from(FF);
        if ("Arguments" === pF || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(pF)) return RF(FF, jF)
      }(FF, jF) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function RF(FF, jF) {
      (null == jF || jF > FF.length) && (jF = FF.length);
      for (var pF = 0, HF = new Array(jF); pF < jF; pF++) HF[pF] = FF[pF];
      return HF
    }

    function DF(FF, jF) {
      var pF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var HF = Object.getOwnPropertySymbols(FF);
        jF && (HF = HF.filter((function(jF) {
          return Object.getOwnPropertyDescriptor(FF, jF).enumerable
        }))), pF.push.apply(pF, HF)
      }
      return pF
    }

    function hF(FF) {
      for (var jF = 1; jF < arguments.length; jF++) {
        var pF = null != arguments[jF] ? arguments[jF] : {};
        jF % 2 ? DF(Object(pF), !0).forEach((function(jF) {
          bF(FF, jF, pF[jF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(pF)) : DF(Object(pF)).forEach((function(jF) {
          Object.defineProperty(FF, jF, Object.getOwnPropertyDescriptor(pF, jF))
        }))
      }
      return FF
    }

    function bF(FF, jF, pF) {
      return (jF = function(FF) {
        var jF = function(FF, jF) {
          if ("object" != ZF(FF) || !FF) return FF;
          var pF = FF[Symbol.toPrimitive];
          if (void 0 !== pF) {
            var HF = pF.call(FF, jF || "default");
            if ("object" != ZF(HF)) return HF;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === jF ? String : Number)(FF)
        }(FF, "string");
        return "symbol" == ZF(jF) ? jF : jF + ""
      }(jF)) in FF ? Object.defineProperty(FF, jF, {
        value: pF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[jF] = pF, FF
    }
    var OF = function(FF, jF, pF, HF, oF) {
        var vF, WF = pF - HF;
        return vF = "M ".concat(FF, ",").concat(jF), vF += "L ".concat(FF + pF, ",").concat(jF), vF += "L ".concat(FF + pF - WF / 2, ",").concat(jF + oF), vF += "L ".concat(FF + pF - WF / 2 - HF, ",").concat(jF + oF), vF += "L ".concat(FF, ",").concat(jF, " Z")
      },
      YF = {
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
      XF = function(FF) {
        var jF = hF(hF({}, YF), FF),
          pF = (0, HF.useRef)(),
          oF = JF((0, HF.useState)(-1), 2),
          vF = oF[0],
          WF = oF[1];
        (0, HF.useEffect)((function() {
          if (pF.current && pF.current.getTotalLength) try {
            var FF = pF.current.getTotalLength();
            FF && WF(FF)
          } catch (jF) {}
        }), []);
        var tF = jF.x,
          KF = jF.y,
          zF = jF.upperWidth,
          CF = jF.lowerWidth,
          qF = jF.height,
          gF = jF.className,
          ZF = jF.animationEasing,
          RF = jF.animationDuration,
          DF = jF.animationBegin,
          bF = jF.isUpdateAnimationActive;
        if (tF !== +tF || KF !== +KF || zF !== +zF || CF !== +CF || qF !== +qF || 0 === zF && 0 === CF || 0 === qF) return null;
        var XF = (0, iF.e)("recharts-trapezoid", gF);
        return bF ? HF.createElement(lF.e, {
          canBegin: vF > 0,
          from: {
            upperWidth: 0,
            lowerWidth: 0,
            height: qF,
            x: tF,
            y: KF
          },
          to: {
            upperWidth: zF,
            lowerWidth: CF,
            height: qF,
            x: tF,
            y: KF
          },
          duration: RF,
          animationEasing: ZF,
          isActive: bF
        }, (function(FF) {
          var oF = FF.upperWidth,
            WF = FF.lowerWidth,
            tF = FF.height,
            KF = FF.x,
            zF = FF.y;
          return HF.createElement(lF.e, {
            canBegin: vF > 0,
            from: "0px ".concat(-1 === vF ? 1 : vF, "px"),
            to: "".concat(vF, "px 0px"),
            attributeName: "strokeDasharray",
            Dq: DF,
            duration: RF,
            easing: ZF
          }, HF.createElement("path", yF({}, (0, sF.b)(jF, !0), {
            className: XF,
            d: OF(KF, zF, oF, WF, tF),
            ref: pF
          })))
        })) : HF.createElement("g", null, HF.createElement("path", yF({}, (0, sF.b)(jF, !0), {
          className: XF,
          d: OF(tF, KF, zF, CF, qF)
        })))
      },
      QF = pF(7588),
      mF = pF(7253),
      IF = pF(7325),
      MF = ["option", "shapeType", "propTransformer", "activeClassName", "isActive"];

    function TF(FF) {
      return TF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, TF(FF)
    }

    function LF(FF, jF) {
      if (null == FF) return {};
      var pF, HF, oF = function(FF, jF) {
        if (null == FF) return {};
        var pF = {};
        for (var HF in FF)
          if (Object.prototype.hasOwnProperty.call(FF, HF)) {
            if (jF.indexOf(HF) >= 0) continue;
            pF[HF] = FF[HF]
          } return pF
      }(FF, jF);
      if (Object.getOwnPropertySymbols) {
        var vF = Object.getOwnPropertySymbols(FF);
        for (HF = 0; HF < vF.length; HF++) pF = vF[HF], jF.indexOf(pF) >= 0 || Object.prototype.propertyIsEnumerable.call(FF, pF) && (oF[pF] = FF[pF])
      }
      return oF
    }

    function xF(FF, jF) {
      var pF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var HF = Object.getOwnPropertySymbols(FF);
        jF && (HF = HF.filter((function(jF) {
          return Object.getOwnPropertyDescriptor(FF, jF).enumerable
        }))), pF.push.apply(pF, HF)
      }
      return pF
    }

    function fF(FF) {
      for (var jF = 1; jF < arguments.length; jF++) {
        var pF = null != arguments[jF] ? arguments[jF] : {};
        jF % 2 ? xF(Object(pF), !0).forEach((function(jF) {
          aF(FF, jF, pF[jF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(pF)) : xF(Object(pF)).forEach((function(jF) {
          Object.defineProperty(FF, jF, Object.getOwnPropertyDescriptor(pF, jF))
        }))
      }
      return FF
    }

    function aF(FF, jF, pF) {
      return (jF = function(FF) {
        var jF = function(FF, jF) {
          if ("object" != TF(FF) || !FF) return FF;
          var pF = FF[Symbol.toPrimitive];
          if (void 0 !== pF) {
            var HF = pF.call(FF, jF || "default");
            if ("object" != TF(HF)) return HF;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === jF ? String : Number)(FF)
        }(FF, "string");
        return "symbol" == TF(jF) ? jF : jF + ""
      }(jF)) in FF ? Object.defineProperty(FF, jF, {
        value: pF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[jF] = pF, FF
    }

    function VF(FF, jF) {
      return fF(fF({}, jF), FF)
    }

    function EF(FF) {
      var jF = FF.shapeType,
        pF = FF.elementProps;
      switch (jF) {
        case "rectangle":
          return HF.createElement(gF.e, pF);
        case "trapezoid":
          return HF.createElement(XF, pF);
        case "sector":
          return HF.createElement(QF.b, pF);
        case "symbols":
          if (function(FF) {
              return "symbols" === FF
            }(jF)) return HF.createElement(IF.b, pF);
          break;
        default:
          return null
      }
    }

    function dF(FF) {
      var jF, pF = FF.option,
        oF = FF.shapeType,
        WF = FF.propTransformer,
        KF = void 0 === WF ? VF : WF,
        CF = FF.activeClassName,
        qF = void 0 === CF ? "recharts-active-shape" : CF,
        gF = FF.isActive,
        iF = LF(FF, MF);
      if ((0, HF.isValidElement)(pF)) jF = (0, HF.cloneElement)(pF, fF(fF({}, iF), function(FF) {
        return (0, HF.isValidElement)(FF) ? FF.props : FF
      }(pF)));
      else if (vF()(pF)) jF = pF(iF);
      else if (tF()(pF) && !zF()(pF)) {
        var lF = KF(pF, iF);
        jF = HF.createElement(EF, {
          shapeType: oF,
          elementProps: lF
        })
      } else {
        var sF = iF;
        jF = HF.createElement(EF, {
          shapeType: oF,
          elementProps: sF
        })
      }
      return gF ? HF.createElement(mF.b, {
        className: qF
      }, jF) : jF
    }

    function nF(FF, jF) {
      return null != jF && "trapezoids" in FF.props
    }

    function BF(FF, jF) {
      return null != jF && "sectors" in FF.props
    }

    function AF(FF, jF) {
      return null != jF && "points" in FF.props
    }

    function UF(FF, jF) {
      var pF, HF, oF = FF.x === (null === jF || void 0 === jF || null === (pF = jF.labelViewBox) || void 0 === pF ? void 0 : pF.x) || FF.x === jF.x,
        vF = FF.y === (null === jF || void 0 === jF || null === (HF = jF.labelViewBox) || void 0 === HF ? void 0 : HF.y) || FF.y === jF.y;
      return oF && vF
    }

    function eF(FF, jF) {
      var pF = FF.endAngle === jF.endAngle,
        HF = FF.startAngle === jF.startAngle;
      return pF && HF
    }

    function GF(FF, jF) {
      var pF = FF.x === jF.x,
        HF = FF.y === jF.y,
        oF = FF.z === jF.z;
      return pF && HF && oF
    }

    function SF(FF) {
      var jF = FF.activeTooltipItem,
        pF = FF.graphicalItem,
        HF = FF.itemData,
        oF = function(FF, jF) {
          var pF;
          return nF(FF, jF) ? pF = "trapezoids" : BF(FF, jF) ? pF = "sectors" : AF(FF, jF) && (pF = "points"), pF
        }(pF, jF),
        vF = function(FF, jF) {
          var pF, HF;
          return nF(FF, jF) ? null === (pF = jF.tooltipPayload) || void 0 === pF || null === (pF = pF[0]) || void 0 === pF || null === (pF = pF.payload) || void 0 === pF ? void 0 : pF.payload : BF(FF, jF) ? null === (HF = jF.tooltipPayload) || void 0 === HF || null === (HF = HF[0]) || void 0 === HF || null === (HF = HF.payload) || void 0 === HF ? void 0 : HF.payload : AF(FF, jF) ? jF.payload : {}
        }(pF, jF),
        WF = HF.filter((function(FF, HF) {
          var WF = qF()(vF, FF),
            tF = pF.props[oF].filter((function(FF) {
              var HF = function(FF, jF) {
                var pF;
                return nF(FF, jF) ? pF = UF : BF(FF, jF) ? pF = eF : AF(FF, jF) && (pF = GF), pF
              }(pF, jF);
              return HF(FF, jF)
            })),
            KF = pF.props[oF].indexOf(tF[tF.length - 1]);
          return WF && HF === KF
        }));
      return HF.indexOf(WF[WF.length - 1])
    }
  },
  7513: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => hF,
      f: () => yF,
      g: () => bF,
      j: () => RF,
      k: () => JF
    });
    var HF = pF(7519),
      oF = pF.n(HF),
      vF = pF(7535),
      WF = pF.n(vF),
      tF = pF(7416),
      KF = pF(6723),
      zF = pF(6436),
      CF = pF(7548);

    function qF(FF) {
      return qF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, qF(FF)
    }

    function gF(FF, jF) {
      for (var pF = 0; pF < jF.length; pF++) {
        var HF = jF[pF];
        HF.enumerable = HF.enumerable || !1, HF.configurable = !0, "value" in HF && (HF.writable = !0), Object.defineProperty(FF, ZF(HF.key), HF)
      }
    }

    function iF(FF, jF) {
      var pF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var HF = Object.getOwnPropertySymbols(FF);
        jF && (HF = HF.filter((function(jF) {
          return Object.getOwnPropertyDescriptor(FF, jF).enumerable
        }))), pF.push.apply(pF, HF)
      }
      return pF
    }

    function lF(FF) {
      for (var jF = 1; jF < arguments.length; jF++) {
        var pF = null != arguments[jF] ? arguments[jF] : {};
        jF % 2 ? iF(Object(pF), !0).forEach((function(jF) {
          sF(FF, jF, pF[jF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(pF)) : iF(Object(pF)).forEach((function(jF) {
          Object.defineProperty(FF, jF, Object.getOwnPropertyDescriptor(pF, jF))
        }))
      }
      return FF
    }

    function sF(FF, jF, pF) {
      return (jF = ZF(jF)) in FF ? Object.defineProperty(FF, jF, {
        value: pF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[jF] = pF, FF
    }

    function ZF(FF) {
      var jF = function(FF, jF) {
        if ("object" != qF(FF) || !FF) return FF;
        var pF = FF[Symbol.toPrimitive];
        if (void 0 !== pF) {
          var HF = pF.call(FF, jF || "default");
          if ("object" != qF(HF)) return HF;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === jF ? String : Number)(FF)
      }(FF, "string");
      return "symbol" == qF(jF) ? jF : jF + ""
    }
    var yF = function(FF, jF, pF, HF, oF) {
        var vF = FF.width,
          WF = FF.height,
          qF = FF.layout,
          gF = FF.children,
          iF = Object.keys(jF),
          ZF = {
            left: pF.left,
            leftMirror: pF.left,
            right: vF - pF.right,
            rightMirror: vF - pF.right,
            top: pF.top,
            topMirror: pF.top,
            bottom: WF - pF.bottom,
            bottomMirror: WF - pF.bottom
          },
          yF = !!(0, KF.h)(gF, CF.d);
        return iF.reduce((function(vF, WF) {
          var KF, CF, gF, iF, JF, RF = jF[WF],
            DF = RF.orientation,
            hF = RF.domain,
            bF = RF.padding,
            OF = void 0 === bF ? {} : bF,
            YF = RF.mirror,
            XF = RF.reversed,
            QF = "".concat(DF).concat(YF ? "Mirror" : "");
          if ("number" === RF.type && ("gap" === RF.padding || "no-gap" === RF.padding)) {
            var mF = hF[1] - hF[0],
              IF = 1 / 0,
              MF = RF.categoricalDomain.sort(zF.e);
            if (MF.forEach((function(FF, jF) {
                jF > 0 && (IF = Math.min((FF || 0) - (MF[jF - 1] || 0), IF))
              })), Number.isFinite(IF)) {
              var TF = IF / mF,
                LF = "vertical" === RF.layout ? pF.height : pF.width;
              if ("gap" === RF.padding && (KF = TF * LF / 2), "no-gap" === RF.padding) {
                var xF = (0, zF.r)(FF.barCategoryGap, TF * LF),
                  fF = TF * LF / 2;
                KF = fF - xF - (fF - xF) / LF * xF
              }
            }
          }
          CF = "xAxis" === HF ? [pF.left + (OF.left || 0) + (KF || 0), pF.left + pF.width - (OF.right || 0) - (KF || 0)] : "yAxis" === HF ? "horizontal" === qF ? [pF.top + pF.height - (OF.bottom || 0), pF.top + (OF.top || 0)] : [pF.top + (OF.top || 0) + (KF || 0), pF.top + pF.height - (OF.bottom || 0) - (KF || 0)] : RF.range, XF && (CF = [CF[1], CF[0]]);
          var aF = (0, tF.jb)(RF, oF, yF),
            VF = aF.scale,
            EF = aF.realScaleType;
          VF.domain(hF).range(CF), (0, tF.f)(VF);
          var dF = (0, tF.W)(VF, lF(lF({}, RF), {}, {
            realScaleType: EF
          }));
          "xAxis" === HF ? (JF = "top" === DF && !YF || "bottom" === DF && YF, gF = pF.left, iF = ZF[QF] - JF * RF.height) : "yAxis" === HF && (JF = "left" === DF && !YF || "right" === DF && YF, gF = ZF[QF] - JF * RF.width, iF = pF.top);
          var nF = lF(lF(lF({}, RF), dF), {}, {
            realScaleType: EF,
            x: gF,
            y: iF,
            scale: VF,
            width: "xAxis" === HF ? pF.width : RF.width,
            height: "yAxis" === HF ? pF.height : RF.height
          });
          return nF.bandSize = (0, tF.l)(nF, dF), RF.hide || "xAxis" !== HF ? RF.hide || (ZF[QF] += (JF ? -1 : 1) * nF.width) : ZF[QF] += (JF ? -1 : 1) * nF.height, lF(lF({}, vF), {}, sF({}, WF, nF))
        }), {})
      },
      JF = function(FF, jF) {
        var pF = FF.x,
          HF = FF.y,
          oF = jF.x,
          vF = jF.y;
        return {
          x: Math.min(pF, oF),
          y: Math.min(HF, vF),
          width: Math.abs(oF - pF),
          height: Math.abs(vF - HF)
        }
      },
      RF = function(FF) {
        var jF = FF.x1,
          pF = FF.y1,
          HF = FF.x2,
          oF = FF.y2;
        return JF({
          x: jF,
          y: pF
        }, {
          x: HF,
          y: oF
        })
      },
      DF = function() {
        function FF(jF) {
          ! function(FF, jF) {
            if (!(FF instanceof jF)) throw new TypeError("Cannot call a class as a function")
          }(this, FF), this.scale = jF
        }
        return jF = FF, pF = [{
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
          value: function(FF) {
            var jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              pF = jF.bandAware,
              HF = jF.position;
            if (void 0 !== FF) {
              if (HF) switch (HF) {
                case "start":
                default:
                  return this.scale(FF);
                case "middle":
                  var oF = this.bandwidth ? this.bandwidth() / 2 : 0;
                  return this.scale(FF) + oF;
                case "end":
                  var vF = this.bandwidth ? this.bandwidth() : 0;
                  return this.scale(FF) + vF
              }
              if (pF) {
                var WF = this.bandwidth ? this.bandwidth() / 2 : 0;
                return this.scale(FF) + WF
              }
              return this.scale(FF)
            }
          }
        }, {
          key: "isInRange",
          value: function(FF) {
            var jF = this.range(),
              pF = jF[0],
              HF = jF[jF.length - 1];
            return pF <= HF ? FF >= pF && FF <= HF : FF >= HF && FF <= pF
          }
        }], HF = [{
          key: "create",
          value: function(jF) {
            return new FF(jF)
          }
        }], pF && gF(jF.prototype, pF), HF && gF(jF, HF), Object.defineProperty(jF, "prototype", {
          writable: !1
        }), jF;
        var jF, pF, HF
      }();
    sF(DF, "EPS", 1e-4);
    var hF = function(FF) {
      var jF = Object.keys(FF).reduce((function(jF, pF) {
        return lF(lF({}, jF), {}, sF({}, pF, DF.create(FF[pF])))
      }), {});
      return lF(lF({}, jF), {}, {
        apply: function(FF) {
          var pF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            HF = pF.bandAware,
            vF = pF.position;
          return oF()(FF, (function(FF, pF) {
            return jF[pF].apply(FF, {
              bandAware: HF,
              position: vF
            })
          }))
        },
        isInRange: function(FF) {
          return WF()(FF, (function(FF, pF) {
            return jF[pF].isInRange(FF)
          }))
        }
      })
    };
    var bF = function(FF) {
      var jF = FF.width,
        pF = FF.height,
        HF = function(FF) {
          return (FF % 180 + 180) % 180
        }(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0),
        oF = HF * Math.PI / 180,
        vF = Math.atan(pF / jF),
        WF = oF > vF && oF < Math.PI - vF ? pF / Math.sin(oF) : jF / Math.cos(oF);
      return Math.abs(WF)
    }
  },
  7416: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => aW,
      e: () => TW,
      f: () => wW,
      g: () => eW,
      h: () => cW,
      l: () => Kt,
      p: () => fW,
      r: () => xW,
      t: () => pt,
      x: () => jt,
      z: () => Ft,
      C: () => BW,
      F: () => MW,
      J: () => dW,
      N: () => ot,
      P: () => LW,
      S: () => PW,
      T: () => Ht,
      U: () => AW,
      W: () => NW,
      X: () => Ct,
      Z: () => IW,
      $: () => nW,
      cb: () => zt,
      gb: () => EW,
      jb: () => GW,
      nb: () => tt,
      rb: () => uW
    });
    var HF = {};
    pF.r(HF), pF.d(HF, {
      scaleBand: () => oF.e,
      scaleDiverging: () => qv,
      scaleDivergingLog: () => gv,
      scaleDivergingPow: () => lv,
      scaleDivergingSqrt: () => sv,
      scaleDivergingSymlog: () => iv,
      scaleIdentity: () => uj,
      scaleImplicit: () => zp.d,
      scaleLinear: () => cj,
      scaleLog: () => op,
      scaleOrdinal: () => zp.c,
      scalePoint: () => oF.g,
      scalePow: () => lp,
      scaleQuantile: () => Qp,
      scaleQuantize: () => mp,
      scaleRadial: () => yp,
      scaleSequential: () => ov,
      scaleSequentialLog: () => vv,
      scaleSequentialPow: () => tv,
      scaleSequentialQuantile: () => zv,
      scaleSequentialSqrt: () => Kv,
      scaleSequentialSymlog: () => Wv,
      scaleSqrt: () => sp,
      scaleSymlog: () => Kp,
      scaleThreshold: () => Ip,
      scaleTime: () => Fv,
      scaleUtc: () => jv,
      tickFormat: () => Sj
    });
    var oF = pF(7424);
    const vF = Math.sqrt(50),
      WF = Math.sqrt(10),
      tF = Math.sqrt(2);

    function KF(FF, jF, pF) {
      const HF = (jF - FF) / Math.max(0, pF),
        oF = Math.floor(Math.log10(HF)),
        zF = HF / Math.pow(10, oF),
        CF = zF >= vF ? 10 : zF >= WF ? 5 : zF >= tF ? 2 : 1;
      let qF, gF, iF;
      return oF < 0 ? (iF = Math.pow(10, -oF) / CF, qF = Math.round(FF * iF), gF = Math.round(jF * iF), qF / iF < FF && ++qF, gF / iF > jF && --gF, iF = -iF) : (iF = Math.pow(10, oF) * CF, qF = Math.round(FF / iF), gF = Math.round(jF / iF), qF * iF < FF && ++qF, gF * iF > jF && --gF), gF < qF && .5 <= pF && pF < 2 ? KF(FF, jF, 2 * pF) : [qF, gF, iF]
    }

    function zF(FF, jF, pF) {
      if (!((pF = +pF) > 0)) return [];
      if ((FF = +FF) === (jF = +jF)) return [FF];
      const HF = jF < FF,
        [oF, vF, WF] = HF ? KF(jF, FF, pF) : KF(FF, jF, pF);
      if (!(vF >= oF)) return [];
      const tF = vF - oF + 1,
        zF = new Array(tF);
      if (HF)
        if (WF < 0)
          for (let KF = 0; KF < tF; ++KF) zF[KF] = (vF - KF) / -WF;
        else
          for (let KF = 0; KF < tF; ++KF) zF[KF] = (vF - KF) * WF;
      else if (WF < 0)
        for (let KF = 0; KF < tF; ++KF) zF[KF] = (oF + KF) / -WF;
      else
        for (let KF = 0; KF < tF; ++KF) zF[KF] = (oF + KF) * WF;
      return zF
    }

    function CF(FF, jF, pF) {
      return KF(FF = +FF, jF = +jF, pF = +pF)[2]
    }

    function qF(FF, jF, pF) {
      pF = +pF;
      const HF = (jF = +jF) < (FF = +FF),
        oF = HF ? CF(jF, FF, pF) : CF(FF, jF, pF);
      return (HF ? -1 : 1) * (oF < 0 ? 1 / -oF : oF)
    }

    function gF(FF, jF) {
      return null == FF || null == jF ? NaN : FF < jF ? -1 : FF > jF ? 1 : FF >= jF ? 0 : NaN
    }

    function iF(FF, jF) {
      return null == FF || null == jF ? NaN : jF < FF ? -1 : jF > FF ? 1 : jF >= FF ? 0 : NaN
    }

    function lF(FF) {
      let jF, pF, HF;

      function oF(FF, HF) {
        let oF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          vF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : FF.length;
        if (oF < vF) {
          if (0 !== jF(HF, HF)) return vF;
          do {
            const jF = oF + vF >>> 1;
            pF(FF[jF], HF) < 0 ? oF = jF + 1 : vF = jF
          } while (oF < vF)
        }
        return oF
      }
      return 2 !== FF.length ? (jF = gF, pF = (jF, pF) => gF(FF(jF), pF), HF = (jF, pF) => FF(jF) - pF) : (jF = FF === gF || FF === iF ? FF : sF, pF = FF, HF = FF), {
        left: oF,
        center: function(FF, jF) {
          let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
          const vF = oF(FF, jF, pF, (arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : FF.length) - 1);
          return vF > pF && HF(FF[vF - 1], jF) > -HF(FF[vF], jF) ? vF - 1 : vF
        },
        right: function(FF, HF) {
          let oF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            vF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : FF.length;
          if (oF < vF) {
            if (0 !== jF(HF, HF)) return vF;
            do {
              const jF = oF + vF >>> 1;
              pF(FF[jF], HF) <= 0 ? oF = jF + 1 : vF = jF
            } while (oF < vF)
          }
          return oF
        }
      }
    }

    function sF() {
      return 0
    }

    function ZF(FF) {
      return null === FF ? NaN : +FF
    }
    const yF = lF(gF),
      JF = yF.right,
      RF = (yF.left, lF(ZF).center, JF);

    function DF(FF, jF, pF) {
      FF.prototype = jF.prototype = pF, pF.constructor = FF
    }

    function hF(FF, jF) {
      var pF = Object.create(FF.prototype);
      for (var HF in jF) pF[HF] = jF[HF];
      return pF
    }

    function bF() {}
    var OF = .7,
      YF = 1 / OF,
      XF = "\\s*([+-]?\\d+)\\s*",
      QF = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",
      mF = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",
      IF = /^#([0-9a-f]{3,8})$/,
      MF = new RegExp(`^rgb\\(${XF},${XF},${XF}\\)$`),
      TF = new RegExp(`^rgb\\(${mF},${mF},${mF}\\)$`),
      LF = new RegExp(`^rgba\\(${XF},${XF},${XF},${QF}\\)$`),
      xF = new RegExp(`^rgba\\(${mF},${mF},${mF},${QF}\\)$`),
      fF = new RegExp(`^hsl\\(${QF},${mF},${mF}\\)$`),
      aF = new RegExp(`^hsla\\(${QF},${mF},${mF},${QF}\\)$`),
      VF = {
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

    function EF() {
      return this.rgb().formatHex()
    }

    function dF() {
      return this.rgb().formatRgb()
    }

    function nF(FF) {
      var jF, pF;
      return FF = (FF + "").trim().toLowerCase(), (jF = IF.exec(FF)) ? (pF = jF[1].length, jF = parseInt(jF[1], 16), 6 === pF ? BF(jF) : 3 === pF ? new eF(jF >> 8 & 15 | jF >> 4 & 240, jF >> 4 & 15 | 240 & jF, (15 & jF) << 4 | 15 & jF, 1) : 8 === pF ? AF(jF >> 24 & 255, jF >> 16 & 255, jF >> 8 & 255, (255 & jF) / 255) : 4 === pF ? AF(jF >> 12 & 15 | jF >> 8 & 240, jF >> 8 & 15 | jF >> 4 & 240, jF >> 4 & 15 | 240 & jF, ((15 & jF) << 4 | 15 & jF) / 255) : null) : (jF = MF.exec(FF)) ? new eF(jF[1], jF[2], jF[3], 1) : (jF = TF.exec(FF)) ? new eF(255 * jF[1] / 100, 255 * jF[2] / 100, 255 * jF[3] / 100, 1) : (jF = LF.exec(FF)) ? AF(jF[1], jF[2], jF[3], jF[4]) : (jF = xF.exec(FF)) ? AF(255 * jF[1] / 100, 255 * jF[2] / 100, 255 * jF[3] / 100, jF[4]) : (jF = fF.exec(FF)) ? rF(jF[1], jF[2] / 100, jF[3] / 100, 1) : (jF = aF.exec(FF)) ? rF(jF[1], jF[2] / 100, jF[3] / 100, jF[4]) : VF.hasOwnProperty(FF) ? BF(VF[FF]) : "transparent" === FF ? new eF(NaN, NaN, NaN, 0) : null
    }

    function BF(FF) {
      return new eF(FF >> 16 & 255, FF >> 8 & 255, 255 & FF, 1)
    }

    function AF(FF, jF, pF, HF) {
      return HF <= 0 && (FF = jF = pF = NaN), new eF(FF, jF, pF, HF)
    }

    function UF(FF, jF, pF, HF) {
      return 1 === arguments.length ? ((oF = FF) instanceof bF || (oF = nF(oF)), oF ? new eF((oF = oF.rgb()).r, oF.g, oF.b, oF.opacity) : new eF) : new eF(FF, jF, pF, null == HF ? 1 : HF);
      var oF
    }

    function eF(FF, jF, pF, HF) {
      this.r = +FF, this.g = +jF, this.b = +pF, this.opacity = +HF
    }

    function GF() {
      return `#${uF(this.r)}${uF(this.g)}${uF(this.b)}`
    }

    function SF() {
      const FF = wF(this.opacity);
      return `${1===FF?"rgb(":"rgba("}${cF(this.r)}, ${cF(this.g)}, ${cF(this.b)}${1===FF?")":`, ${FF})`}`
    }

    function wF(FF) {
      return isNaN(FF) ? 1 : Math.max(0, Math.min(1, FF))
    }

    function cF(FF) {
      return Math.max(0, Math.min(255, Math.round(FF) || 0))
    }

    function uF(FF) {
      return ((FF = cF(FF)) < 16 ? "0" : "") + FF.toString(16)
    }

    function rF(FF, jF, pF, HF) {
      return HF <= 0 ? FF = jF = pF = NaN : pF <= 0 || pF >= 1 ? FF = jF = NaN : jF <= 0 && (FF = NaN), new PF(FF, jF, pF, HF)
    }

    function kF(FF) {
      if (FF instanceof PF) return new PF(FF.h, FF.s, FF.l, FF.opacity);
      if (FF instanceof bF || (FF = nF(FF)), !FF) return new PF;
      if (FF instanceof PF) return FF;
      var jF = (FF = FF.rgb()).r / 255,
        pF = FF.g / 255,
        HF = FF.b / 255,
        oF = Math.min(jF, pF, HF),
        vF = Math.max(jF, pF, HF),
        WF = NaN,
        tF = vF - oF,
        KF = (vF + oF) / 2;
      return tF ? (WF = jF === vF ? (pF - HF) / tF + 6 * (pF < HF) : pF === vF ? (HF - jF) / tF + 2 : (jF - pF) / tF + 4, tF /= KF < .5 ? vF + oF : 2 - vF - oF, WF *= 60) : tF = KF > 0 && KF < 1 ? 0 : WF, new PF(WF, tF, KF, FF.opacity)
    }

    function PF(FF, jF, pF, HF) {
      this.h = +FF, this.s = +jF, this.l = +pF, this.opacity = +HF
    }

    function NF(FF) {
      return (FF = (FF || 0) % 360) < 0 ? FF + 360 : FF
    }

    function Fj(FF) {
      return Math.max(0, Math.min(1, FF || 0))
    }

    function jj(FF, jF, pF) {
      return 255 * (FF < 60 ? jF + (pF - jF) * FF / 60 : FF < 180 ? pF : FF < 240 ? jF + (pF - jF) * (240 - FF) / 60 : jF)
    }

    function pj(FF, jF, pF, HF, oF) {
      var vF = FF * FF,
        WF = vF * FF;
      return ((1 - 3 * FF + 3 * vF - WF) * jF + (4 - 6 * vF + 3 * WF) * pF + (1 + 3 * FF + 3 * vF - 3 * WF) * HF + WF * oF) / 6
    }
    DF(bF, nF, {
      copy(FF) {
        return Object.assign(new this.constructor, this, FF)
      },
      displayable() {
        return this.rgb().displayable()
      },
      hex: EF,
      formatHex: EF,
      formatHex8: function() {
        return this.rgb().formatHex8()
      },
      formatHsl: function() {
        return kF(this).formatHsl()
      },
      formatRgb: dF,
      toString: dF
    }), DF(eF, UF, hF(bF, {
      brighter(FF) {
        return FF = null == FF ? YF : Math.pow(YF, FF), new eF(this.r * FF, this.g * FF, this.b * FF, this.opacity)
      },
      darker(FF) {
        return FF = null == FF ? OF : Math.pow(OF, FF), new eF(this.r * FF, this.g * FF, this.b * FF, this.opacity)
      },
      rgb() {
        return this
      },
      clamp() {
        return new eF(cF(this.r), cF(this.g), cF(this.b), wF(this.opacity))
      },
      displayable() {
        return -.5 <= this.r && this.r < 255.5 && -.5 <= this.g && this.g < 255.5 && -.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1
      },
      hex: GF,
      formatHex: GF,
      formatHex8: function() {
        return `#${uF(this.r)}${uF(this.g)}${uF(this.b)}${uF(255*(isNaN(this.opacity)?1:this.opacity))}`
      },
      formatRgb: SF,
      toString: SF
    })), DF(PF, (function(FF, jF, pF, HF) {
      return 1 === arguments.length ? kF(FF) : new PF(FF, jF, pF, null == HF ? 1 : HF)
    }), hF(bF, {
      brighter(FF) {
        return FF = null == FF ? YF : Math.pow(YF, FF), new PF(this.h, this.s, this.l * FF, this.opacity)
      },
      darker(FF) {
        return FF = null == FF ? OF : Math.pow(OF, FF), new PF(this.h, this.s, this.l * FF, this.opacity)
      },
      rgb() {
        var FF = this.h % 360 + 360 * (this.h < 0),
          jF = isNaN(FF) || isNaN(this.s) ? 0 : this.s,
          pF = this.l,
          HF = pF + (pF < .5 ? pF : 1 - pF) * jF,
          oF = 2 * pF - HF;
        return new eF(jj(FF >= 240 ? FF - 240 : FF + 120, oF, HF), jj(FF, oF, HF), jj(FF < 120 ? FF + 240 : FF - 120, oF, HF), this.opacity)
      },
      clamp() {
        return new PF(NF(this.h), Fj(this.s), Fj(this.l), wF(this.opacity))
      },
      displayable() {
        return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1
      },
      formatHsl() {
        const FF = wF(this.opacity);
        return `${1===FF?"hsl(":"hsla("}${NF(this.h)}, ${100*Fj(this.s)}%, ${100*Fj(this.l)}%${1===FF?")":`, ${FF})`}`
      }
    }));
    const Hj = FF => () => FF;

    function oj(FF, jF) {
      return function(pF) {
        return FF + pF * jF
      }
    }

    function vj(FF) {
      return 1 === (FF = +FF) ? Wj : function(jF, pF) {
        return pF - jF ? function(FF, jF, pF) {
          return FF = Math.pow(FF, pF), jF = Math.pow(jF, pF) - FF, pF = 1 / pF,
            function(HF) {
              return Math.pow(FF + HF * jF, pF)
            }
        }(jF, pF, FF) : Hj(isNaN(jF) ? pF : jF)
      }
    }

    function Wj(FF, jF) {
      var pF = jF - FF;
      return pF ? oj(FF, pF) : Hj(isNaN(FF) ? jF : FF)
    }
    const tj = function FF(jF) {
      var pF = vj(jF);

      function HF(FF, jF) {
        var HF = pF((FF = UF(FF)).r, (jF = UF(jF)).r),
          oF = pF(FF.g, jF.g),
          vF = pF(FF.b, jF.b),
          WF = Wj(FF.opacity, jF.opacity);
        return function(jF) {
          return FF.r = HF(jF), FF.g = oF(jF), FF.b = vF(jF), FF.opacity = WF(jF), FF + ""
        }
      }
      return HF.gamma = FF, HF
    }(1);

    function Kj(FF) {
      return function(jF) {
        var pF, HF, oF = jF.length,
          vF = new Array(oF),
          WF = new Array(oF),
          tF = new Array(oF);
        for (pF = 0; pF < oF; ++pF) HF = UF(jF[pF]), vF[pF] = HF.r || 0, WF[pF] = HF.g || 0, tF[pF] = HF.b || 0;
        return vF = FF(vF), WF = FF(WF), tF = FF(tF), HF.opacity = 1,
          function(FF) {
            return HF.r = vF(FF), HF.g = WF(FF), HF.b = tF(FF), HF + ""
          }
      }
    }
    Kj((function(FF) {
      var jF = FF.length - 1;
      return function(pF) {
        var HF = pF <= 0 ? pF = 0 : pF >= 1 ? (pF = 1, jF - 1) : Math.floor(pF * jF),
          oF = FF[HF],
          vF = FF[HF + 1],
          WF = HF > 0 ? FF[HF - 1] : 2 * oF - vF,
          tF = HF < jF - 1 ? FF[HF + 2] : 2 * vF - oF;
        return pj((pF - HF / jF) * jF, WF, oF, vF, tF)
      }
    })), Kj((function(FF) {
      var jF = FF.length;
      return function(pF) {
        var HF = Math.floor(((pF %= 1) < 0 ? ++pF : pF) * jF),
          oF = FF[(HF + jF - 1) % jF],
          vF = FF[HF % jF],
          WF = FF[(HF + 1) % jF],
          tF = FF[(HF + 2) % jF];
        return pj((pF - HF / jF) * jF, oF, vF, WF, tF)
      }
    }));

    function zj(FF, jF) {
      var pF, HF = jF ? jF.length : 0,
        oF = FF ? Math.min(HF, FF.length) : 0,
        vF = new Array(oF),
        WF = new Array(HF);
      for (pF = 0; pF < oF; ++pF) vF[pF] = yj(FF[pF], jF[pF]);
      for (; pF < HF; ++pF) WF[pF] = jF[pF];
      return function(FF) {
        for (pF = 0; pF < oF; ++pF) WF[pF] = vF[pF](FF);
        return WF
      }
    }

    function Cj(FF, jF) {
      var pF = new Date;
      return FF = +FF, jF = +jF,
        function(HF) {
          return pF.setTime(FF * (1 - HF) + jF * HF), pF
        }
    }

    function qj(FF, jF) {
      return FF = +FF, jF = +jF,
        function(pF) {
          return FF * (1 - pF) + jF * pF
        }
    }

    function gj(FF, jF) {
      var pF, HF = {},
        oF = {};
      for (pF in null !== FF && "object" === typeof FF || (FF = {}), null !== jF && "object" === typeof jF || (jF = {}), jF) pF in FF ? HF[pF] = yj(FF[pF], jF[pF]) : oF[pF] = jF[pF];
      return function(FF) {
        for (pF in HF) oF[pF] = HF[pF](FF);
        return oF
      }
    }
    var ij = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,
      lj = new RegExp(ij.source, "g");

    function sj(FF, jF) {
      var pF, HF, oF, vF = ij.lastIndex = lj.lastIndex = 0,
        WF = -1,
        tF = [],
        KF = [];
      for (FF += "", jF += "";
        (pF = ij.exec(FF)) && (HF = lj.exec(jF));)(oF = HF.index) > vF && (oF = jF.slice(vF, oF), tF[WF] ? tF[WF] += oF : tF[++WF] = oF), (pF = pF[0]) === (HF = HF[0]) ? tF[WF] ? tF[WF] += HF : tF[++WF] = HF : (tF[++WF] = null, KF.push({
        i: WF,
        x: qj(pF, HF)
      })), vF = lj.lastIndex;
      return vF < jF.length && (oF = jF.slice(vF), tF[WF] ? tF[WF] += oF : tF[++WF] = oF), tF.length < 2 ? KF[0] ? function(FF) {
        return function(jF) {
          return FF(jF) + ""
        }
      }(KF[0].x) : function(FF) {
        return function() {
          return FF
        }
      }(jF) : (jF = KF.length, function(FF) {
        for (var pF, HF = 0; HF < jF; ++HF) tF[(pF = KF[HF]).i] = pF.x(FF);
        return tF.join("")
      })
    }

    function Zj(FF, jF) {
      jF || (jF = []);
      var pF, HF = FF ? Math.min(jF.length, FF.length) : 0,
        oF = jF.slice();
      return function(vF) {
        for (pF = 0; pF < HF; ++pF) oF[pF] = FF[pF] * (1 - vF) + jF[pF] * vF;
        return oF
      }
    }

    function yj(FF, jF) {
      var pF, HF, oF = typeof jF;
      return null == jF || "boolean" === oF ? Hj(jF) : ("number" === oF ? qj : "string" === oF ? (pF = nF(jF)) ? (jF = pF, tj) : sj : jF instanceof nF ? tj : jF instanceof Date ? Cj : (HF = jF, !ArrayBuffer.isView(HF) || HF instanceof DataView ? Array.isArray(jF) ? zj : "function" !== typeof jF.valueOf && "function" !== typeof jF.toString || isNaN(jF) ? gj : qj : Zj))(FF, jF)
    }

    function Jj(FF, jF) {
      return FF = +FF, jF = +jF,
        function(pF) {
          return Math.round(FF * (1 - pF) + jF * pF)
        }
    }

    function Rj(FF) {
      return +FF
    }
    var Dj = [0, 1];

    function hj(FF) {
      return FF
    }

    function bj(FF, jF) {
      return (jF -= FF = +FF) ? function(pF) {
        return (pF - FF) / jF
      } : (pF = isNaN(jF) ? NaN : .5, function() {
        return pF
      });
      var pF
    }

    function Oj(FF, jF, pF) {
      var HF = FF[0],
        oF = FF[1],
        vF = jF[0],
        WF = jF[1];
      return oF < HF ? (HF = bj(oF, HF), vF = pF(WF, vF)) : (HF = bj(HF, oF), vF = pF(vF, WF)),
        function(FF) {
          return vF(HF(FF))
        }
    }

    function Yj(FF, jF, pF) {
      var HF = Math.min(FF.length, jF.length) - 1,
        oF = new Array(HF),
        vF = new Array(HF),
        WF = -1;
      for (FF[HF] < FF[0] && (FF = FF.slice().reverse(), jF = jF.slice().reverse()); ++WF < HF;) oF[WF] = bj(FF[WF], FF[WF + 1]), vF[WF] = pF(jF[WF], jF[WF + 1]);
      return function(jF) {
        var pF = RF(FF, jF, 1, HF) - 1;
        return vF[pF](oF[pF](jF))
      }
    }

    function Xj(FF, jF) {
      return jF.domain(FF.domain()).range(FF.range()).interpolate(FF.interpolate()).clamp(FF.clamp()).unknown(FF.unknown())
    }

    function Qj() {
      var FF, jF, pF, HF, oF, vF, WF = Dj,
        tF = Dj,
        KF = yj,
        zF = hj;

      function CF() {
        var FF = Math.min(WF.length, tF.length);
        return zF !== hj && (zF = function(FF, jF) {
          var pF;
          return FF > jF && (pF = FF, FF = jF, jF = pF),
            function(pF) {
              return Math.max(FF, Math.min(jF, pF))
            }
        }(WF[0], WF[FF - 1])), HF = FF > 2 ? Yj : Oj, oF = vF = null, qF
      }

      function qF(jF) {
        return null == jF || isNaN(jF = +jF) ? pF : (oF || (oF = HF(WF.map(FF), tF, KF)))(FF(zF(jF)))
      }
      return qF.invert = function(pF) {
          return zF(jF((vF || (vF = HF(tF, WF.map(FF), qj)))(pF)))
        }, qF.domain = function(FF) {
          return arguments.length ? (WF = Array.from(FF, Rj), CF()) : WF.slice()
        }, qF.range = function(FF) {
          return arguments.length ? (tF = Array.from(FF), CF()) : tF.slice()
        }, qF.rangeRound = function(FF) {
          return tF = Array.from(FF), KF = Jj, CF()
        }, qF.clamp = function(FF) {
          return arguments.length ? (zF = !!FF || hj, CF()) : zF !== hj
        }, qF.interpolate = function(FF) {
          return arguments.length ? (KF = FF, CF()) : KF
        }, qF.unknown = function(FF) {
          return arguments.length ? (pF = FF, qF) : pF
        },
        function(pF, HF) {
          return FF = pF, jF = HF, CF()
        }
    }

    function mj() {
      return Qj()(hj, hj)
    }
    var Ij, Mj = pF(7426),
      Tj = /^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;

    function Lj(FF) {
      if (!(jF = Tj.exec(FF))) throw new Error("invalid format: " + FF);
      var jF;
      return new xj({
        fill: jF[1],
        align: jF[2],
        sign: jF[3],
        symbol: jF[4],
        zero: jF[5],
        width: jF[6],
        comma: jF[7],
        precision: jF[8] && jF[8].slice(1),
        trim: jF[9],
        type: jF[10]
      })
    }

    function xj(FF) {
      this.fill = void 0 === FF.fill ? " " : FF.fill + "", this.align = void 0 === FF.align ? ">" : FF.align + "", this.sign = void 0 === FF.sign ? "-" : FF.sign + "", this.symbol = void 0 === FF.symbol ? "" : FF.symbol + "", this.zero = !!FF.zero, this.width = void 0 === FF.width ? void 0 : +FF.width, this.comma = !!FF.comma, this.precision = void 0 === FF.precision ? void 0 : +FF.precision, this.trim = !!FF.trim, this.type = void 0 === FF.type ? "" : FF.type + ""
    }

    function fj(FF, jF) {
      if (!isFinite(FF) || 0 === FF) return null;
      var pF = (FF = jF ? FF.toExponential(jF - 1) : FF.toExponential()).indexOf("e"),
        HF = FF.slice(0, pF);
      return [HF.length > 1 ? HF[0] + HF.slice(2) : HF, +FF.slice(pF + 1)]
    }

    function aj(FF) {
      return (FF = fj(Math.abs(FF))) ? FF[1] : NaN
    }

    function Vj(FF, jF) {
      var pF = fj(FF, jF);
      if (!pF) return FF + "";
      var HF = pF[0],
        oF = pF[1];
      return oF < 0 ? "0." + new Array(-oF).join("0") + HF : HF.length > oF + 1 ? HF.slice(0, oF + 1) + "." + HF.slice(oF + 1) : HF + new Array(oF - HF.length + 2).join("0")
    }
    Lj.prototype = xj.prototype, xj.prototype.toString = function() {
      return this.fill + this.align + this.sign + this.symbol + (this.zero ? "0" : "") + (void 0 === this.width ? "" : Math.max(1, 0 | this.width)) + (this.comma ? "," : "") + (void 0 === this.precision ? "" : "." + Math.max(0, 0 | this.precision)) + (this.trim ? "~" : "") + this.type
    };
    const Ej = {
      "%": (FF, jF) => (100 * FF).toFixed(jF),
      b: FF => Math.round(FF).toString(2),
      c: FF => FF + "",
      d: function(FF) {
        return Math.abs(FF = Math.round(FF)) >= 1e21 ? FF.toLocaleString("en").replace(/,/g, "") : FF.toString(10)
      },
      e: (FF, jF) => FF.toExponential(jF),
      f: (FF, jF) => FF.toFixed(jF),
      g: (FF, jF) => FF.toPrecision(jF),
      o: FF => Math.round(FF).toString(8),
      p: (FF, jF) => Vj(100 * FF, jF),
      r: Vj,
      s: function(FF, jF) {
        var pF = fj(FF, jF);
        if (!pF) return Ij = void 0, FF.toPrecision(jF);
        var HF = pF[0],
          oF = pF[1],
          vF = oF - (Ij = 3 * Math.max(-8, Math.min(8, Math.floor(oF / 3)))) + 1,
          WF = HF.length;
        return vF === WF ? HF : vF > WF ? HF + new Array(vF - WF + 1).join("0") : vF > 0 ? HF.slice(0, vF) + "." + HF.slice(vF) : "0." + new Array(1 - vF).join("0") + fj(FF, Math.max(0, jF + vF - 1))[0]
      },
      X: FF => Math.round(FF).toString(16).toUpperCase(),
      x: FF => Math.round(FF).toString(16)
    };

    function dj(FF) {
      return FF
    }
    var nj, Bj, Aj, Uj = Array.prototype.map,
      ej = ["y", "z", "a", "f", "p", "n", "\xb5", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"];

    function Gj(FF) {
      var jF, pF, HF = void 0 === FF.grouping || void 0 === FF.thousands ? dj : (jF = Uj.call(FF.grouping, Number), pF = FF.thousands + "", function(FF, HF) {
          for (var oF = FF.length, vF = [], WF = 0, tF = jF[0], KF = 0; oF > 0 && tF > 0 && (KF + tF + 1 > HF && (tF = Math.max(1, HF - KF)), vF.push(FF.substring(oF -= tF, oF + tF)), !((KF += tF + 1) > HF));) tF = jF[WF = (WF + 1) % jF.length];
          return vF.reverse().join(pF)
        }),
        oF = void 0 === FF.currency ? "" : FF.currency[0] + "",
        vF = void 0 === FF.currency ? "" : FF.currency[1] + "",
        WF = void 0 === FF.decimal ? "." : FF.decimal + "",
        tF = void 0 === FF.numerals ? dj : function(FF) {
          return function(jF) {
            return jF.replace(/[0-9]/g, (function(jF) {
              return FF[+jF]
            }))
          }
        }(Uj.call(FF.numerals, String)),
        KF = void 0 === FF.percent ? "%" : FF.percent + "",
        zF = void 0 === FF.minus ? "\u2212" : FF.minus + "",
        CF = void 0 === FF.nan ? "NaN" : FF.nan + "";

      function qF(FF, jF) {
        var pF = (FF = Lj(FF)).fill,
          qF = FF.align,
          gF = FF.sign,
          iF = FF.symbol,
          lF = FF.zero,
          sF = FF.width,
          ZF = FF.comma,
          yF = FF.precision,
          JF = FF.trim,
          RF = FF.type;
        "n" === RF ? (ZF = !0, RF = "g") : Ej[RF] || (void 0 === yF && (yF = 12), JF = !0, RF = "g"), (lF || "0" === pF && "=" === qF) && (lF = !0, pF = "0", qF = "=");
        var DF = (jF && void 0 !== jF.prefix ? jF.prefix : "") + ("$" === iF ? oF : "#" === iF && /[boxX]/.test(RF) ? "0" + RF.toLowerCase() : ""),
          hF = ("$" === iF ? vF : /[%p]/.test(RF) ? KF : "") + (jF && void 0 !== jF.suffix ? jF.suffix : ""),
          bF = Ej[RF],
          OF = /[defgprs%]/.test(RF);

        function YF(FF) {
          var jF, oF, vF, KF = DF,
            iF = hF;
          if ("c" === RF) iF = bF(FF) + iF, FF = "";
          else {
            var YF = (FF = +FF) < 0 || 1 / FF < 0;
            if (FF = isNaN(FF) ? CF : bF(Math.abs(FF), yF), JF && (FF = function(FF) {
                FF: for (var jF, pF = FF.length, HF = 1, oF = -1; HF < pF; ++HF) switch (FF[HF]) {
                  case ".":
                    oF = jF = HF;
                    break;
                  case "0":
                    0 === oF && (oF = HF), jF = HF;
                    break;
                  default:
                    if (!+FF[HF]) break FF;
                    oF > 0 && (oF = 0)
                }
                return oF > 0 ? FF.slice(0, oF) + FF.slice(jF + 1) : FF
              }(FF)), YF && 0 === +FF && "+" !== gF && (YF = !1), KF = (YF ? "(" === gF ? gF : zF : "-" === gF || "(" === gF ? "" : gF) + KF, iF = ("s" !== RF || isNaN(FF) || void 0 === Ij ? "" : ej[8 + Ij / 3]) + iF + (YF && "(" === gF ? ")" : ""), OF)
              for (jF = -1, oF = FF.length; ++jF < oF;)
                if (48 > (vF = FF.charCodeAt(jF)) || vF > 57) {
                  iF = (46 === vF ? WF + FF.slice(jF + 1) : FF.slice(jF)) + iF, FF = FF.slice(0, jF);
                  break
                }
          }
          ZF && !lF && (FF = HF(FF, 1 / 0));
          var XF = KF.length + FF.length + iF.length,
            QF = XF < sF ? new Array(sF - XF + 1).join(pF) : "";
          switch (ZF && lF && (FF = HF(QF + FF, QF.length ? sF - iF.length : 1 / 0), QF = ""), qF) {
            case "<":
              FF = KF + FF + iF + QF;
              break;
            case "=":
              FF = KF + QF + FF + iF;
              break;
            case "^":
              FF = QF.slice(0, XF = QF.length >> 1) + KF + FF + iF + QF.slice(XF);
              break;
            default:
              FF = QF + KF + FF + iF
          }
          return tF(FF)
        }
        return yF = void 0 === yF ? 6 : /[gprs]/.test(RF) ? Math.max(1, Math.min(21, yF)) : Math.max(0, Math.min(20, yF)), YF.toString = function() {
          return FF + ""
        }, YF
      }
      return {
        format: qF,
        formatPrefix: function(FF, jF) {
          var pF = 3 * Math.max(-8, Math.min(8, Math.floor(aj(jF) / 3))),
            HF = Math.pow(10, -pF),
            oF = qF(((FF = Lj(FF)).type = "f", FF), {
              suffix: ej[8 + pF / 3]
            });
          return function(FF) {
            return oF(HF * FF)
          }
        }
      }
    }

    function Sj(FF, jF, pF, HF) {
      var oF, vF = qF(FF, jF, pF);
      switch ((HF = Lj(null == HF ? ",f" : HF)).type) {
        case "s":
          var WF = Math.max(Math.abs(FF), Math.abs(jF));
          return null != HF.precision || isNaN(oF = function(FF, jF) {
            return Math.max(0, 3 * Math.max(-8, Math.min(8, Math.floor(aj(jF) / 3))) - aj(Math.abs(FF)))
          }(vF, WF)) || (HF.precision = oF), Aj(HF, WF);
        case "":
        case "e":
        case "g":
        case "p":
        case "r":
          null != HF.precision || isNaN(oF = function(FF, jF) {
            return FF = Math.abs(FF), jF = Math.abs(jF) - FF, Math.max(0, aj(jF) - aj(FF)) + 1
          }(vF, Math.max(Math.abs(FF), Math.abs(jF)))) || (HF.precision = oF - ("e" === HF.type));
          break;
        case "f":
        case "%":
          null != HF.precision || isNaN(oF = function(FF) {
            return Math.max(0, -aj(Math.abs(FF)))
          }(vF)) || (HF.precision = oF - 2 * ("%" === HF.type))
      }
      return Bj(HF)
    }

    function wj(FF) {
      var jF = FF.domain;
      return FF.ticks = function(FF) {
        var pF = jF();
        return zF(pF[0], pF[pF.length - 1], null == FF ? 10 : FF)
      }, FF.tickFormat = function(FF, pF) {
        var HF = jF();
        return Sj(HF[0], HF[HF.length - 1], null == FF ? 10 : FF, pF)
      }, FF.nice = function(pF) {
        null == pF && (pF = 10);
        var HF, oF, vF = jF(),
          WF = 0,
          tF = vF.length - 1,
          KF = vF[WF],
          zF = vF[tF],
          qF = 10;
        for (zF < KF && (oF = KF, KF = zF, zF = oF, oF = WF, WF = tF, tF = oF); qF-- > 0;) {
          if ((oF = CF(KF, zF, pF)) === HF) return vF[WF] = KF, vF[tF] = zF, jF(vF);
          if (oF > 0) KF = Math.floor(KF / oF) * oF, zF = Math.ceil(zF / oF) * oF;
          else {
            if (!(oF < 0)) break;
            KF = Math.ceil(KF * oF) / oF, zF = Math.floor(zF * oF) / oF
          }
          HF = oF
        }
        return FF
      }, FF
    }

    function cj() {
      var FF = mj();
      return FF.copy = function() {
        return Xj(FF, cj())
      }, Mj.i.apply(FF, arguments), wj(FF)
    }

    function uj(FF) {
      var jF;

      function pF(FF) {
        return null == FF || isNaN(FF = +FF) ? jF : FF
      }
      return pF.invert = pF, pF.domain = pF.range = function(jF) {
        return arguments.length ? (FF = Array.from(jF, Rj), pF) : FF.slice()
      }, pF.unknown = function(FF) {
        return arguments.length ? (jF = FF, pF) : jF
      }, pF.copy = function() {
        return uj(FF).unknown(jF)
      }, FF = arguments.length ? Array.from(FF, Rj) : [0, 1], wj(pF)
    }

    function rj(FF, jF) {
      var pF, HF = 0,
        oF = (FF = FF.slice()).length - 1,
        vF = FF[HF],
        WF = FF[oF];
      return WF < vF && (pF = HF, HF = oF, oF = pF, pF = vF, vF = WF, WF = pF), FF[HF] = jF.floor(vF), FF[oF] = jF.ceil(WF), FF
    }

    function kj(FF) {
      return Math.log(FF)
    }

    function Pj(FF) {
      return Math.exp(FF)
    }

    function Nj(FF) {
      return -Math.log(-FF)
    }

    function Fp(FF) {
      return -Math.exp(-FF)
    }

    function jp(FF) {
      return isFinite(FF) ? +("1e" + FF) : FF < 0 ? 0 : FF
    }

    function pp(FF) {
      return (jF, pF) => -FF(-jF, pF)
    }

    function Hp(FF) {
      const jF = FF(kj, Pj),
        pF = jF.domain;
      let HF, oF, vF = 10;

      function WF() {
        return HF = function(FF) {
          return FF === Math.E ? Math.log : 10 === FF && Math.log10 || 2 === FF && Math.log2 || (FF = Math.log(FF), jF => Math.log(jF) / FF)
        }(vF), oF = function(FF) {
          return 10 === FF ? jp : FF === Math.E ? Math.exp : jF => Math.pow(FF, jF)
        }(vF), pF()[0] < 0 ? (HF = pp(HF), oF = pp(oF), FF(Nj, Fp)) : FF(kj, Pj), jF
      }
      return jF.base = function(FF) {
        return arguments.length ? (vF = +FF, WF()) : vF
      }, jF.domain = function(FF) {
        return arguments.length ? (pF(FF), WF()) : pF()
      }, jF.ticks = FF => {
        const jF = pF();
        let WF = jF[0],
          tF = jF[jF.length - 1];
        const KF = tF < WF;
        KF && ([WF, tF] = [tF, WF]);
        let CF, qF, gF = HF(WF),
          iF = HF(tF);
        const lF = null == FF ? 10 : +FF;
        let sF = [];
        if (!(vF % 1) && iF - gF < lF) {
          if (gF = Math.floor(gF), iF = Math.ceil(iF), WF > 0) {
            for (; gF <= iF; ++gF)
              for (CF = 1; CF < vF; ++CF)
                if (qF = gF < 0 ? CF / oF(-gF) : CF * oF(gF), !(qF < WF)) {
                  if (qF > tF) break;
                  sF.push(qF)
                }
          } else
            for (; gF <= iF; ++gF)
              for (CF = vF - 1; CF >= 1; --CF)
                if (qF = gF > 0 ? CF / oF(-gF) : CF * oF(gF), !(qF < WF)) {
                  if (qF > tF) break;
                  sF.push(qF)
                } 2 * sF.length < lF && (sF = zF(WF, tF, lF))
        } else sF = zF(gF, iF, Math.min(iF - gF, lF)).map(oF);
        return KF ? sF.reverse() : sF
      }, jF.tickFormat = (FF, pF) => {
        if (null == FF && (FF = 10), null == pF && (pF = 10 === vF ? "s" : ","), "function" !== typeof pF && (vF % 1 || null != (pF = Lj(pF)).precision || (pF.trim = !0), pF = Bj(pF)), FF === 1 / 0) return pF;
        const WF = Math.max(1, vF * FF / jF.ticks().length);
        return FF => {
          let jF = FF / oF(Math.round(HF(FF)));
          return jF * vF < vF - .5 && (jF *= vF), jF <= WF ? pF(FF) : ""
        }
      }, jF.nice = () => pF(rj(pF(), {
        floor: FF => oF(Math.floor(HF(FF))),
        ceil: FF => oF(Math.ceil(HF(FF)))
      })), jF
    }

    function op() {
      const FF = Hp(Qj()).domain([1, 10]);
      return FF.copy = () => Xj(FF, op()).base(FF.base()), Mj.i.apply(FF, arguments), FF
    }

    function vp(FF) {
      return function(jF) {
        return Math.sign(jF) * Math.log1p(Math.abs(jF / FF))
      }
    }

    function Wp(FF) {
      return function(jF) {
        return Math.sign(jF) * Math.expm1(Math.abs(jF)) * FF
      }
    }

    function tp(FF) {
      var jF = 1,
        pF = FF(vp(jF), Wp(jF));
      return pF.constant = function(pF) {
        return arguments.length ? FF(vp(jF = +pF), Wp(jF)) : jF
      }, wj(pF)
    }

    function Kp() {
      var FF = tp(Qj());
      return FF.copy = function() {
        return Xj(FF, Kp()).constant(FF.constant())
      }, Mj.i.apply(FF, arguments)
    }
    nj = Gj({
      thousands: ",",
      grouping: [3],
      currency: ["$", ""]
    }), Bj = nj.format, Aj = nj.formatPrefix;
    var zp = pF(7430);

    function Cp(FF) {
      return function(jF) {
        return jF < 0 ? -Math.pow(-jF, FF) : Math.pow(jF, FF)
      }
    }

    function qp(FF) {
      return FF < 0 ? -Math.sqrt(-FF) : Math.sqrt(FF)
    }

    function gp(FF) {
      return FF < 0 ? -FF * FF : FF * FF
    }

    function ip(FF) {
      var jF = FF(hj, hj),
        pF = 1;
      return jF.exponent = function(jF) {
        return arguments.length ? 1 === (pF = +jF) ? FF(hj, hj) : .5 === pF ? FF(qp, gp) : FF(Cp(pF), Cp(1 / pF)) : pF
      }, wj(jF)
    }

    function lp() {
      var FF = ip(Qj());
      return FF.copy = function() {
        return Xj(FF, lp()).exponent(FF.exponent())
      }, Mj.i.apply(FF, arguments), FF
    }

    function sp() {
      return lp.apply(null, arguments).exponent(.5)
    }

    function Zp(FF) {
      return Math.sign(FF) * FF * FF
    }

    function yp() {
      var FF, jF = mj(),
        pF = [0, 1],
        HF = !1;

      function oF(pF) {
        var oF = function(FF) {
          return Math.sign(FF) * Math.sqrt(Math.abs(FF))
        }(jF(pF));
        return isNaN(oF) ? FF : HF ? Math.round(oF) : oF
      }
      return oF.invert = function(FF) {
        return jF.invert(Zp(FF))
      }, oF.domain = function(FF) {
        return arguments.length ? (jF.domain(FF), oF) : jF.domain()
      }, oF.range = function(FF) {
        return arguments.length ? (jF.range((pF = Array.from(FF, Rj)).map(Zp)), oF) : pF.slice()
      }, oF.rangeRound = function(FF) {
        return oF.range(FF).round(!0)
      }, oF.round = function(FF) {
        return arguments.length ? (HF = !!FF, oF) : HF
      }, oF.clamp = function(FF) {
        return arguments.length ? (jF.clamp(FF), oF) : jF.clamp()
      }, oF.unknown = function(jF) {
        return arguments.length ? (FF = jF, oF) : FF
      }, oF.copy = function() {
        return yp(jF.domain(), pF).round(HF).clamp(jF.clamp()).unknown(FF)
      }, Mj.i.apply(oF, arguments), wj(oF)
    }

    function Jp(FF, jF) {
      let pF;
      if (void 0 === jF)
        for (const HF of FF) null != HF && (pF < HF || void 0 === pF && HF >= HF) && (pF = HF);
      else {
        let HF = -1;
        for (let oF of FF) null != (oF = jF(oF, ++HF, FF)) && (pF < oF || void 0 === pF && oF >= oF) && (pF = oF)
      }
      return pF
    }

    function Rp(FF, jF) {
      let pF;
      if (void 0 === jF)
        for (const HF of FF) null != HF && (pF > HF || void 0 === pF && HF >= HF) && (pF = HF);
      else {
        let HF = -1;
        for (let oF of FF) null != (oF = jF(oF, ++HF, FF)) && (pF > oF || void 0 === pF && oF >= oF) && (pF = oF)
      }
      return pF
    }

    function Dp() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : gF;
      if (FF === gF) return hp;
      if ("function" !== typeof FF) throw new TypeError("compare is not a function");
      return (jF, pF) => {
        const HF = FF(jF, pF);
        return HF || 0 === HF ? HF : (0 === FF(pF, pF)) - (0 === FF(jF, jF))
      }
    }

    function hp(FF, jF) {
      return (null == FF || !(FF >= FF)) - (null == jF || !(jF >= jF)) || (FF < jF ? -1 : FF > jF ? 1 : 0)
    }

    function bp(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1 / 0,
        oF = arguments.length > 4 ? arguments[4] : void 0;
      if (jF = Math.floor(jF), pF = Math.floor(Math.max(0, pF)), HF = Math.floor(Math.min(FF.length - 1, HF)), !(pF <= jF && jF <= HF)) return FF;
      for (oF = void 0 === oF ? hp : Dp(oF); HF > pF;) {
        if (HF - pF > 600) {
          const vF = HF - pF + 1,
            WF = jF - pF + 1,
            tF = Math.log(vF),
            KF = .5 * Math.exp(2 * tF / 3),
            zF = .5 * Math.sqrt(tF * KF * (vF - KF) / vF) * (WF - vF / 2 < 0 ? -1 : 1);
          bp(FF, jF, Math.max(pF, Math.floor(jF - WF * KF / vF + zF)), Math.min(HF, Math.floor(jF + (vF - WF) * KF / vF + zF)), oF)
        }
        const vF = FF[jF];
        let WF = pF,
          tF = HF;
        for (Op(FF, pF, jF), oF(FF[HF], vF) > 0 && Op(FF, pF, HF); WF < tF;) {
          for (Op(FF, WF, tF), ++WF, --tF; oF(FF[WF], vF) < 0;) ++WF;
          for (; oF(FF[tF], vF) > 0;) --tF
        }
        0 === oF(FF[pF], vF) ? Op(FF, pF, tF) : (++tF, Op(FF, tF, HF)), tF <= jF && (pF = tF + 1), jF <= tF && (HF = tF - 1)
      }
      return FF
    }

    function Op(FF, jF, pF) {
      const HF = FF[jF];
      FF[jF] = FF[pF], FF[pF] = HF
    }

    function Yp(FF, jF, pF) {
      if (FF = Float64Array.from(function*(FF, jF) {
          if (void 0 === jF)
            for (let pF of FF) null != pF && (pF = +pF) >= pF && (yield pF);
          else {
            let pF = -1;
            for (let HF of FF) null != (HF = jF(HF, ++pF, FF)) && (HF = +HF) >= HF && (yield HF)
          }
        }(FF, pF)), (HF = FF.length) && !isNaN(jF = +jF)) {
        if (jF <= 0 || HF < 2) return Rp(FF);
        if (jF >= 1) return Jp(FF);
        var HF, oF = (HF - 1) * jF,
          vF = Math.floor(oF),
          WF = Jp(bp(FF, vF).subarray(0, vF + 1));
        return WF + (Rp(FF.subarray(vF + 1)) - WF) * (oF - vF)
      }
    }

    function Xp(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ZF;
      if ((HF = FF.length) && !isNaN(jF = +jF)) {
        if (jF <= 0 || HF < 2) return +pF(FF[0], 0, FF);
        if (jF >= 1) return +pF(FF[HF - 1], HF - 1, FF);
        var HF, oF = (HF - 1) * jF,
          vF = Math.floor(oF),
          WF = +pF(FF[vF], vF, FF);
        return WF + (+pF(FF[vF + 1], vF + 1, FF) - WF) * (oF - vF)
      }
    }

    function Qp() {
      var FF, jF = [],
        pF = [],
        HF = [];

      function oF() {
        var FF = 0,
          oF = Math.max(1, pF.length);
        for (HF = new Array(oF - 1); ++FF < oF;) HF[FF - 1] = Xp(jF, FF / oF);
        return vF
      }

      function vF(jF) {
        return null == jF || isNaN(jF = +jF) ? FF : pF[RF(HF, jF)]
      }
      return vF.invertExtent = function(FF) {
        var oF = pF.indexOf(FF);
        return oF < 0 ? [NaN, NaN] : [oF > 0 ? HF[oF - 1] : jF[0], oF < HF.length ? HF[oF] : jF[jF.length - 1]]
      }, vF.domain = function(FF) {
        if (!arguments.length) return jF.slice();
        jF = [];
        for (let pF of FF) null == pF || isNaN(pF = +pF) || jF.push(pF);
        return jF.sort(gF), oF()
      }, vF.range = function(FF) {
        return arguments.length ? (pF = Array.from(FF), oF()) : pF.slice()
      }, vF.unknown = function(jF) {
        return arguments.length ? (FF = jF, vF) : FF
      }, vF.quantiles = function() {
        return HF.slice()
      }, vF.copy = function() {
        return Qp().domain(jF).range(pF).unknown(FF)
      }, Mj.i.apply(vF, arguments)
    }

    function mp() {
      var FF, jF = 0,
        pF = 1,
        HF = 1,
        oF = [.5],
        vF = [0, 1];

      function WF(jF) {
        return null != jF && jF <= jF ? vF[RF(oF, jF, 0, HF)] : FF
      }

      function tF() {
        var FF = -1;
        for (oF = new Array(HF); ++FF < HF;) oF[FF] = ((FF + 1) * pF - (FF - HF) * jF) / (HF + 1);
        return WF
      }
      return WF.domain = function(FF) {
        return arguments.length ? ([jF, pF] = FF, jF = +jF, pF = +pF, tF()) : [jF, pF]
      }, WF.range = function(FF) {
        return arguments.length ? (HF = (vF = Array.from(FF)).length - 1, tF()) : vF.slice()
      }, WF.invertExtent = function(FF) {
        var WF = vF.indexOf(FF);
        return WF < 0 ? [NaN, NaN] : WF < 1 ? [jF, oF[0]] : WF >= HF ? [oF[HF - 1], pF] : [oF[WF - 1], oF[WF]]
      }, WF.unknown = function(jF) {
        return arguments.length ? (FF = jF, WF) : WF
      }, WF.thresholds = function() {
        return oF.slice()
      }, WF.copy = function() {
        return mp().domain([jF, pF]).range(vF).unknown(FF)
      }, Mj.i.apply(wj(WF), arguments)
    }

    function Ip() {
      var FF, jF = [.5],
        pF = [0, 1],
        HF = 1;

      function oF(oF) {
        return null != oF && oF <= oF ? pF[RF(jF, oF, 0, HF)] : FF
      }
      return oF.domain = function(FF) {
        return arguments.length ? (jF = Array.from(FF), HF = Math.min(jF.length, pF.length - 1), oF) : jF.slice()
      }, oF.range = function(FF) {
        return arguments.length ? (pF = Array.from(FF), HF = Math.min(jF.length, pF.length - 1), oF) : pF.slice()
      }, oF.invertExtent = function(FF) {
        var HF = pF.indexOf(FF);
        return [jF[HF - 1], jF[HF]]
      }, oF.unknown = function(jF) {
        return arguments.length ? (FF = jF, oF) : FF
      }, oF.copy = function() {
        return Ip().domain(jF).range(pF).unknown(FF)
      }, Mj.i.apply(oF, arguments)
    }
    const Mp = 1e3,
      Tp = 6e4,
      Lp = 36e5,
      xp = 864e5,
      fp = 6048e5,
      ap = 2592e6,
      Vp = 31536e6,
      Ep = new Date,
      dp = new Date;

    function np(FF, jF, pF, HF) {
      function oF(jF) {
        return FF(jF = 0 === arguments.length ? new Date : new Date(+jF)), jF
      }
      return oF.floor = jF => (FF(jF = new Date(+jF)), jF), oF.ceil = pF => (FF(pF = new Date(pF - 1)), jF(pF, 1), FF(pF), pF), oF.round = FF => {
        const jF = oF(FF),
          pF = oF.ceil(FF);
        return FF - jF < pF - FF ? jF : pF
      }, oF.offset = (FF, pF) => (jF(FF = new Date(+FF), null == pF ? 1 : Math.floor(pF)), FF), oF.range = (pF, HF, vF) => {
        const WF = [];
        if (pF = oF.ceil(pF), vF = null == vF ? 1 : Math.floor(vF), !(pF < HF) || !(vF > 0)) return WF;
        let tF;
        do {
          WF.push(tF = new Date(+pF)), jF(pF, vF), FF(pF)
        } while (tF < pF && pF < HF);
        return WF
      }, oF.filter = pF => np((jF => {
        if (jF >= jF)
          for (; FF(jF), !pF(jF);) jF.setTime(jF - 1)
      }), ((FF, HF) => {
        if (FF >= FF)
          if (HF < 0)
            for (; ++HF <= 0;)
              for (; jF(FF, -1), !pF(FF););
          else
            for (; --HF >= 0;)
              for (; jF(FF, 1), !pF(FF););
      })), pF && (oF.count = (jF, HF) => (Ep.setTime(+jF), dp.setTime(+HF), FF(Ep), FF(dp), Math.floor(pF(Ep, dp))), oF.every = FF => (FF = Math.floor(FF), isFinite(FF) && FF > 0 ? FF > 1 ? oF.filter(HF ? jF => HF(jF) % FF === 0 : jF => oF.count(0, jF) % FF === 0) : oF : null)), oF
    }
    const Bp = np((() => {}), ((FF, jF) => {
      FF.setTime(+FF + jF)
    }), ((FF, jF) => jF - FF));
    Bp.every = FF => (FF = Math.floor(FF), isFinite(FF) && FF > 0 ? FF > 1 ? np((jF => {
      jF.setTime(Math.floor(jF / FF) * FF)
    }), ((jF, pF) => {
      jF.setTime(+jF + pF * FF)
    }), ((jF, pF) => (pF - jF) / FF)) : Bp : null);
    Bp.range;
    const Ap = np((FF => {
        FF.setTime(FF - FF.getMilliseconds())
      }), ((FF, jF) => {
        FF.setTime(+FF + jF * Mp)
      }), ((FF, jF) => (jF - FF) / Mp), (FF => FF.getUTCSeconds())),
      Up = (Ap.range, np((FF => {
        FF.setTime(FF - FF.getMilliseconds() - FF.getSeconds() * Mp)
      }), ((FF, jF) => {
        FF.setTime(+FF + jF * Tp)
      }), ((FF, jF) => (jF - FF) / Tp), (FF => FF.getMinutes()))),
      ep = (Up.range, np((FF => {
        FF.setUTCSeconds(0, 0)
      }), ((FF, jF) => {
        FF.setTime(+FF + jF * Tp)
      }), ((FF, jF) => (jF - FF) / Tp), (FF => FF.getUTCMinutes()))),
      Gp = (ep.range, np((FF => {
        FF.setTime(FF - FF.getMilliseconds() - FF.getSeconds() * Mp - FF.getMinutes() * Tp)
      }), ((FF, jF) => {
        FF.setTime(+FF + jF * Lp)
      }), ((FF, jF) => (jF - FF) / Lp), (FF => FF.getHours()))),
      Sp = (Gp.range, np((FF => {
        FF.setUTCMinutes(0, 0, 0)
      }), ((FF, jF) => {
        FF.setTime(+FF + jF * Lp)
      }), ((FF, jF) => (jF - FF) / Lp), (FF => FF.getUTCHours()))),
      wp = (Sp.range, np((FF => FF.setHours(0, 0, 0, 0)), ((FF, jF) => FF.setDate(FF.getDate() + jF)), ((FF, jF) => (jF - FF - (jF.getTimezoneOffset() - FF.getTimezoneOffset()) * Tp) / xp), (FF => FF.getDate() - 1))),
      cp = (wp.range, np((FF => {
        FF.setUTCHours(0, 0, 0, 0)
      }), ((FF, jF) => {
        FF.setUTCDate(FF.getUTCDate() + jF)
      }), ((FF, jF) => (jF - FF) / xp), (FF => FF.getUTCDate() - 1))),
      rp = (cp.range, np((FF => {
        FF.setUTCHours(0, 0, 0, 0)
      }), ((FF, jF) => {
        FF.setUTCDate(FF.getUTCDate() + jF)
      }), ((FF, jF) => (jF - FF) / xp), (FF => Math.floor(FF / xp))));
    rp.range;

    function kp(FF) {
      return np((jF => {
        jF.setDate(jF.getDate() - (jF.getDay() + 7 - FF) % 7), jF.setHours(0, 0, 0, 0)
      }), ((FF, jF) => {
        FF.setDate(FF.getDate() + 7 * jF)
      }), ((FF, jF) => (jF - FF - (jF.getTimezoneOffset() - FF.getTimezoneOffset()) * Tp) / fp))
    }
    const Pp = kp(0),
      Np = kp(1),
      FH = kp(2),
      jH = kp(3),
      pH = kp(4),
      HH = kp(5),
      oH = kp(6);
    Pp.range, Np.range, FH.range, jH.range, pH.range, HH.range, oH.range;

    function vH(FF) {
      return np((jF => {
        jF.setUTCDate(jF.getUTCDate() - (jF.getUTCDay() + 7 - FF) % 7), jF.setUTCHours(0, 0, 0, 0)
      }), ((FF, jF) => {
        FF.setUTCDate(FF.getUTCDate() + 7 * jF)
      }), ((FF, jF) => (jF - FF) / fp))
    }
    const WH = vH(0),
      tH = vH(1),
      KH = vH(2),
      zH = vH(3),
      CH = vH(4),
      qH = vH(5),
      gH = vH(6),
      iH = (WH.range, tH.range, KH.range, zH.range, CH.range, qH.range, gH.range, np((FF => {
        FF.setDate(1), FF.setHours(0, 0, 0, 0)
      }), ((FF, jF) => {
        FF.setMonth(FF.getMonth() + jF)
      }), ((FF, jF) => jF.getMonth() - FF.getMonth() + 12 * (jF.getFullYear() - FF.getFullYear())), (FF => FF.getMonth()))),
      lH = (iH.range, np((FF => {
        FF.setUTCDate(1), FF.setUTCHours(0, 0, 0, 0)
      }), ((FF, jF) => {
        FF.setUTCMonth(FF.getUTCMonth() + jF)
      }), ((FF, jF) => jF.getUTCMonth() - FF.getUTCMonth() + 12 * (jF.getUTCFullYear() - FF.getUTCFullYear())), (FF => FF.getUTCMonth()))),
      sH = (lH.range, np((FF => {
        FF.setMonth(0, 1), FF.setHours(0, 0, 0, 0)
      }), ((FF, jF) => {
        FF.setFullYear(FF.getFullYear() + jF)
      }), ((FF, jF) => jF.getFullYear() - FF.getFullYear()), (FF => FF.getFullYear())));
    sH.every = FF => isFinite(FF = Math.floor(FF)) && FF > 0 ? np((jF => {
      jF.setFullYear(Math.floor(jF.getFullYear() / FF) * FF), jF.setMonth(0, 1), jF.setHours(0, 0, 0, 0)
    }), ((jF, pF) => {
      jF.setFullYear(jF.getFullYear() + pF * FF)
    })) : null;
    sH.range;
    const ZH = np((FF => {
      FF.setUTCMonth(0, 1), FF.setUTCHours(0, 0, 0, 0)
    }), ((FF, jF) => {
      FF.setUTCFullYear(FF.getUTCFullYear() + jF)
    }), ((FF, jF) => jF.getUTCFullYear() - FF.getUTCFullYear()), (FF => FF.getUTCFullYear()));
    ZH.every = FF => isFinite(FF = Math.floor(FF)) && FF > 0 ? np((jF => {
      jF.setUTCFullYear(Math.floor(jF.getUTCFullYear() / FF) * FF), jF.setUTCMonth(0, 1), jF.setUTCHours(0, 0, 0, 0)
    }), ((jF, pF) => {
      jF.setUTCFullYear(jF.getUTCFullYear() + pF * FF)
    })) : null;
    ZH.range;

    function yH(FF, jF, pF, HF, oF, vF) {
      const WF = [
        [Ap, 1, Mp],
        [Ap, 5, 5e3],
        [Ap, 15, 15e3],
        [Ap, 30, 3e4],
        [vF, 1, Tp],
        [vF, 5, 3e5],
        [vF, 15, 9e5],
        [vF, 30, 18e5],
        [oF, 1, Lp],
        [oF, 3, 108e5],
        [oF, 6, 216e5],
        [oF, 12, 432e5],
        [HF, 1, xp],
        [HF, 2, 1728e5],
        [pF, 1, fp],
        [jF, 1, ap],
        [jF, 3, 7776e6],
        [FF, 1, Vp]
      ];

      function tF(jF, pF, HF) {
        const oF = Math.abs(pF - jF) / HF,
          vF = lF((FF => {
            let [, , jF] = FF;
            return jF
          })).right(WF, oF);
        if (vF === WF.length) return FF.every(qF(jF / Vp, pF / Vp, HF));
        if (0 === vF) return Bp.every(Math.max(qF(jF, pF, HF), 1));
        const [tF, KF] = WF[oF / WF[vF - 1][2] < WF[vF][2] / oF ? vF - 1 : vF];
        return tF.every(KF)
      }
      return [function(FF, jF, pF) {
        const HF = jF < FF;
        HF && ([FF, jF] = [jF, FF]);
        const oF = pF && "function" === typeof pF.range ? pF : tF(FF, jF, pF),
          vF = oF ? oF.range(FF, +jF + 1) : [];
        return HF ? vF.reverse() : vF
      }, tF]
    }
    const [JH, RH] = yH(ZH, lH, WH, rp, Sp, ep), [DH, hH] = yH(sH, iH, Pp, wp, Gp, Up);

    function bH(FF) {
      if (0 <= FF.y && FF.y < 100) {
        var jF = new Date(-1, FF.m, FF.d, FF.H, FF.M, FF.S, FF.L);
        return jF.setFullYear(FF.y), jF
      }
      return new Date(FF.y, FF.m, FF.d, FF.H, FF.M, FF.S, FF.L)
    }

    function OH(FF) {
      if (0 <= FF.y && FF.y < 100) {
        var jF = new Date(Date.UTC(-1, FF.m, FF.d, FF.H, FF.M, FF.S, FF.L));
        return jF.setUTCFullYear(FF.y), jF
      }
      return new Date(Date.UTC(FF.y, FF.m, FF.d, FF.H, FF.M, FF.S, FF.L))
    }

    function YH(FF, jF, pF) {
      return {
        y: FF,
        m: jF,
        d: pF,
        H: 0,
        M: 0,
        S: 0,
        L: 0
      }
    }
    var XH, QH, mH, IH = {
        "-": "",
        _: " ",
        0: "0"
      },
      MH = /^\s*\d+/,
      TH = /^%/,
      LH = /[\\^$*+?|[\]().{}]/g;

    function xH(FF, jF, pF) {
      var HF = FF < 0 ? "-" : "",
        oF = (HF ? -FF : FF) + "",
        vF = oF.length;
      return HF + (vF < pF ? new Array(pF - vF + 1).join(jF) + oF : oF)
    }

    function fH(FF) {
      return FF.replace(LH, "\\$&")
    }

    function aH(FF) {
      return new RegExp("^(?:" + FF.map(fH).join("|") + ")", "i")
    }

    function VH(FF) {
      return new Map(FF.map(((FF, jF) => [FF.toLowerCase(), jF])))
    }

    function EH(FF, jF, pF) {
      var HF = MH.exec(jF.slice(pF, pF + 1));
      return HF ? (FF.w = +HF[0], pF + HF[0].length) : -1
    }

    function dH(FF, jF, pF) {
      var HF = MH.exec(jF.slice(pF, pF + 1));
      return HF ? (FF.u = +HF[0], pF + HF[0].length) : -1
    }

    function nH(FF, jF, pF) {
      var HF = MH.exec(jF.slice(pF, pF + 2));
      return HF ? (FF.U = +HF[0], pF + HF[0].length) : -1
    }

    function BH(FF, jF, pF) {
      var HF = MH.exec(jF.slice(pF, pF + 2));
      return HF ? (FF.V = +HF[0], pF + HF[0].length) : -1
    }

    function AH(FF, jF, pF) {
      var HF = MH.exec(jF.slice(pF, pF + 2));
      return HF ? (FF.W = +HF[0], pF + HF[0].length) : -1
    }

    function UH(FF, jF, pF) {
      var HF = MH.exec(jF.slice(pF, pF + 4));
      return HF ? (FF.y = +HF[0], pF + HF[0].length) : -1
    }

    function eH(FF, jF, pF) {
      var HF = MH.exec(jF.slice(pF, pF + 2));
      return HF ? (FF.y = +HF[0] + (+HF[0] > 68 ? 1900 : 2e3), pF + HF[0].length) : -1
    }

    function GH(FF, jF, pF) {
      var HF = /^(Z)|([+-]\d\d)(?::?(\d\d))?/.exec(jF.slice(pF, pF + 6));
      return HF ? (FF.Z = HF[1] ? 0 : -(HF[2] + (HF[3] || "00")), pF + HF[0].length) : -1
    }

    function SH(FF, jF, pF) {
      var HF = MH.exec(jF.slice(pF, pF + 1));
      return HF ? (FF.q = 3 * HF[0] - 3, pF + HF[0].length) : -1
    }

    function wH(FF, jF, pF) {
      var HF = MH.exec(jF.slice(pF, pF + 2));
      return HF ? (FF.m = HF[0] - 1, pF + HF[0].length) : -1
    }

    function cH(FF, jF, pF) {
      var HF = MH.exec(jF.slice(pF, pF + 2));
      return HF ? (FF.d = +HF[0], pF + HF[0].length) : -1
    }

    function uH(FF, jF, pF) {
      var HF = MH.exec(jF.slice(pF, pF + 3));
      return HF ? (FF.m = 0, FF.d = +HF[0], pF + HF[0].length) : -1
    }

    function rH(FF, jF, pF) {
      var HF = MH.exec(jF.slice(pF, pF + 2));
      return HF ? (FF.H = +HF[0], pF + HF[0].length) : -1
    }

    function kH(FF, jF, pF) {
      var HF = MH.exec(jF.slice(pF, pF + 2));
      return HF ? (FF.M = +HF[0], pF + HF[0].length) : -1
    }

    function PH(FF, jF, pF) {
      var HF = MH.exec(jF.slice(pF, pF + 2));
      return HF ? (FF.S = +HF[0], pF + HF[0].length) : -1
    }

    function NH(FF, jF, pF) {
      var HF = MH.exec(jF.slice(pF, pF + 3));
      return HF ? (FF.L = +HF[0], pF + HF[0].length) : -1
    }

    function Fo(FF, jF, pF) {
      var HF = MH.exec(jF.slice(pF, pF + 6));
      return HF ? (FF.L = Math.floor(HF[0] / 1e3), pF + HF[0].length) : -1
    }

    function jo(FF, jF, pF) {
      var HF = TH.exec(jF.slice(pF, pF + 1));
      return HF ? pF + HF[0].length : -1
    }

    function po(FF, jF, pF) {
      var HF = MH.exec(jF.slice(pF));
      return HF ? (FF.Q = +HF[0], pF + HF[0].length) : -1
    }

    function Ho(FF, jF, pF) {
      var HF = MH.exec(jF.slice(pF));
      return HF ? (FF.s = +HF[0], pF + HF[0].length) : -1
    }

    function oo(FF, jF) {
      return xH(FF.getDate(), jF, 2)
    }

    function vo(FF, jF) {
      return xH(FF.getHours(), jF, 2)
    }

    function Wo(FF, jF) {
      return xH(FF.getHours() % 12 || 12, jF, 2)
    }

    function to(FF, jF) {
      return xH(1 + wp.count(sH(FF), FF), jF, 3)
    }

    function Ko(FF, jF) {
      return xH(FF.getMilliseconds(), jF, 3)
    }

    function zo(FF, jF) {
      return Ko(FF, jF) + "000"
    }

    function Co(FF, jF) {
      return xH(FF.getMonth() + 1, jF, 2)
    }

    function qo(FF, jF) {
      return xH(FF.getMinutes(), jF, 2)
    }

    function go(FF, jF) {
      return xH(FF.getSeconds(), jF, 2)
    }

    function io(FF) {
      var jF = FF.getDay();
      return 0 === jF ? 7 : jF
    }

    function so(FF, jF) {
      return xH(Pp.count(sH(FF) - 1, FF), jF, 2)
    }

    function Zo(FF) {
      var jF = FF.getDay();
      return jF >= 4 || 0 === jF ? pH(FF) : pH.ceil(FF)
    }

    function yo(FF, jF) {
      return FF = Zo(FF), xH(pH.count(sH(FF), FF) + (4 === sH(FF).getDay()), jF, 2)
    }

    function Jo(FF) {
      return FF.getDay()
    }

    function Ro(FF, jF) {
      return xH(Np.count(sH(FF) - 1, FF), jF, 2)
    }

    function Do(FF, jF) {
      return xH(FF.getFullYear() % 100, jF, 2)
    }

    function ho(FF, jF) {
      return xH((FF = Zo(FF)).getFullYear() % 100, jF, 2)
    }

    function bo(FF, jF) {
      return xH(FF.getFullYear() % 1e4, jF, 4)
    }

    function Oo(FF, jF) {
      var pF = FF.getDay();
      return xH((FF = pF >= 4 || 0 === pF ? pH(FF) : pH.ceil(FF)).getFullYear() % 1e4, jF, 4)
    }

    function Yo(FF) {
      var jF = FF.getTimezoneOffset();
      return (jF > 0 ? "-" : (jF *= -1, "+")) + xH(jF / 60 | 0, "0", 2) + xH(jF % 60, "0", 2)
    }

    function Xo(FF, jF) {
      return xH(FF.getUTCDate(), jF, 2)
    }

    function Qo(FF, jF) {
      return xH(FF.getUTCHours(), jF, 2)
    }

    function mo(FF, jF) {
      return xH(FF.getUTCHours() % 12 || 12, jF, 2)
    }

    function Io(FF, jF) {
      return xH(1 + cp.count(ZH(FF), FF), jF, 3)
    }

    function Mo(FF, jF) {
      return xH(FF.getUTCMilliseconds(), jF, 3)
    }

    function To(FF, jF) {
      return Mo(FF, jF) + "000"
    }

    function Lo(FF, jF) {
      return xH(FF.getUTCMonth() + 1, jF, 2)
    }

    function xo(FF, jF) {
      return xH(FF.getUTCMinutes(), jF, 2)
    }

    function fo(FF, jF) {
      return xH(FF.getUTCSeconds(), jF, 2)
    }

    function ao(FF) {
      var jF = FF.getUTCDay();
      return 0 === jF ? 7 : jF
    }

    function Vo(FF, jF) {
      return xH(WH.count(ZH(FF) - 1, FF), jF, 2)
    }

    function Eo(FF) {
      var jF = FF.getUTCDay();
      return jF >= 4 || 0 === jF ? CH(FF) : CH.ceil(FF)
    }

    function no(FF, jF) {
      return FF = Eo(FF), xH(CH.count(ZH(FF), FF) + (4 === ZH(FF).getUTCDay()), jF, 2)
    }

    function Bo(FF) {
      return FF.getUTCDay()
    }

    function Ao(FF, jF) {
      return xH(tH.count(ZH(FF) - 1, FF), jF, 2)
    }

    function Uo(FF, jF) {
      return xH(FF.getUTCFullYear() % 100, jF, 2)
    }

    function eo(FF, jF) {
      return xH((FF = Eo(FF)).getUTCFullYear() % 100, jF, 2)
    }

    function Go(FF, jF) {
      return xH(FF.getUTCFullYear() % 1e4, jF, 4)
    }

    function So(FF, jF) {
      var pF = FF.getUTCDay();
      return xH((FF = pF >= 4 || 0 === pF ? CH(FF) : CH.ceil(FF)).getUTCFullYear() % 1e4, jF, 4)
    }

    function wo() {
      return "+0000"
    }

    function co() {
      return "%"
    }

    function uo(FF) {
      return +FF
    }

    function ro(FF) {
      return Math.floor(+FF / 1e3)
    }

    function ko(FF) {
      return new Date(FF)
    }

    function Po(FF) {
      return FF instanceof Date ? +FF : +new Date(+FF)
    }

    function No(FF, jF, pF, HF, oF, vF, WF, tF, KF, zF) {
      var CF = mj(),
        qF = CF.invert,
        gF = CF.domain,
        iF = zF(".%L"),
        lF = zF(":%S"),
        sF = zF("%I:%M"),
        ZF = zF("%I %p"),
        yF = zF("%a %d"),
        JF = zF("%b %d"),
        RF = zF("%B"),
        DF = zF("%Y");

      function hF(FF) {
        return (KF(FF) < FF ? iF : tF(FF) < FF ? lF : WF(FF) < FF ? sF : vF(FF) < FF ? ZF : HF(FF) < FF ? oF(FF) < FF ? yF : JF : pF(FF) < FF ? RF : DF)(FF)
      }
      return CF.invert = function(FF) {
        return new Date(qF(FF))
      }, CF.domain = function(FF) {
        return arguments.length ? gF(Array.from(FF, Po)) : gF().map(ko)
      }, CF.ticks = function(jF) {
        var pF = gF();
        return FF(pF[0], pF[pF.length - 1], null == jF ? 10 : jF)
      }, CF.tickFormat = function(FF, jF) {
        return null == jF ? hF : zF(jF)
      }, CF.nice = function(FF) {
        var pF = gF();
        return FF && "function" === typeof FF.range || (FF = jF(pF[0], pF[pF.length - 1], null == FF ? 10 : FF)), FF ? gF(rj(pF, FF)) : CF
      }, CF.copy = function() {
        return Xj(CF, No(FF, jF, pF, HF, oF, vF, WF, tF, KF, zF))
      }, CF
    }

    function Fv() {
      return Mj.i.apply(No(DH, hH, sH, iH, Pp, wp, Gp, Up, Ap, QH).domain([new Date(2e3, 0, 1), new Date(2e3, 0, 2)]), arguments)
    }

    function jv() {
      return Mj.i.apply(No(JH, RH, ZH, lH, WH, cp, Sp, ep, Ap, mH).domain([Date.UTC(2e3, 0, 1), Date.UTC(2e3, 0, 2)]), arguments)
    }

    function pv() {
      var FF, jF, pF, HF, oF, vF = 0,
        WF = 1,
        tF = hj,
        KF = !1;

      function zF(jF) {
        return null == jF || isNaN(jF = +jF) ? oF : tF(0 === pF ? .5 : (jF = (HF(jF) - FF) * pF, KF ? Math.max(0, Math.min(1, jF)) : jF))
      }

      function CF(FF) {
        return function(jF) {
          var pF, HF;
          return arguments.length ? ([pF, HF] = jF, tF = FF(pF, HF), zF) : [tF(0), tF(1)]
        }
      }
      return zF.domain = function(oF) {
          return arguments.length ? ([vF, WF] = oF, FF = HF(vF = +vF), jF = HF(WF = +WF), pF = FF === jF ? 0 : 1 / (jF - FF), zF) : [vF, WF]
        }, zF.clamp = function(FF) {
          return arguments.length ? (KF = !!FF, zF) : KF
        }, zF.interpolator = function(FF) {
          return arguments.length ? (tF = FF, zF) : tF
        }, zF.range = CF(yj), zF.rangeRound = CF(Jj), zF.unknown = function(FF) {
          return arguments.length ? (oF = FF, zF) : oF
        },
        function(oF) {
          return HF = oF, FF = oF(vF), jF = oF(WF), pF = FF === jF ? 0 : 1 / (jF - FF), zF
        }
    }

    function Hv(FF, jF) {
      return jF.domain(FF.domain()).interpolator(FF.interpolator()).clamp(FF.clamp()).unknown(FF.unknown())
    }

    function ov() {
      var FF = wj(pv()(hj));
      return FF.copy = function() {
        return Hv(FF, ov())
      }, Mj.e.apply(FF, arguments)
    }

    function vv() {
      var FF = Hp(pv()).domain([1, 10]);
      return FF.copy = function() {
        return Hv(FF, vv()).base(FF.base())
      }, Mj.e.apply(FF, arguments)
    }

    function Wv() {
      var FF = tp(pv());
      return FF.copy = function() {
        return Hv(FF, Wv()).constant(FF.constant())
      }, Mj.e.apply(FF, arguments)
    }

    function tv() {
      var FF = ip(pv());
      return FF.copy = function() {
        return Hv(FF, tv()).exponent(FF.exponent())
      }, Mj.e.apply(FF, arguments)
    }

    function Kv() {
      return tv.apply(null, arguments).exponent(.5)
    }

    function zv() {
      var FF = [],
        jF = hj;

      function pF(pF) {
        if (null != pF && !isNaN(pF = +pF)) return jF((RF(FF, pF, 1) - 1) / (FF.length - 1))
      }
      return pF.domain = function(jF) {
        if (!arguments.length) return FF.slice();
        FF = [];
        for (let pF of jF) null == pF || isNaN(pF = +pF) || FF.push(pF);
        return FF.sort(gF), pF
      }, pF.interpolator = function(FF) {
        return arguments.length ? (jF = FF, pF) : jF
      }, pF.range = function() {
        return FF.map(((pF, HF) => jF(HF / (FF.length - 1))))
      }, pF.quantiles = function(jF) {
        return Array.from({
          length: jF + 1
        }, ((pF, HF) => Yp(FF, HF / jF)))
      }, pF.copy = function() {
        return zv(jF).domain(FF)
      }, Mj.e.apply(pF, arguments)
    }

    function Cv() {
      var FF, jF, pF, HF, oF, vF, WF, tF = 0,
        KF = .5,
        zF = 1,
        CF = 1,
        qF = hj,
        gF = !1;

      function iF(FF) {
        return isNaN(FF = +FF) ? WF : (FF = .5 + ((FF = +vF(FF)) - jF) * (CF * FF < CF * jF ? HF : oF), qF(gF ? Math.max(0, Math.min(1, FF)) : FF))
      }

      function lF(FF) {
        return function(jF) {
          var pF, HF, oF;
          return arguments.length ? ([pF, HF, oF] = jF, qF = function(FF, jF) {
            void 0 === jF && (jF = FF, FF = yj);
            for (var pF = 0, HF = jF.length - 1, oF = jF[0], vF = new Array(HF < 0 ? 0 : HF); pF < HF;) vF[pF] = FF(oF, oF = jF[++pF]);
            return function(FF) {
              var jF = Math.max(0, Math.min(HF - 1, Math.floor(FF *= HF)));
              return vF[jF](FF - jF)
            }
          }(FF, [pF, HF, oF]), iF) : [qF(0), qF(.5), qF(1)]
        }
      }
      return iF.domain = function(WF) {
          return arguments.length ? ([tF, KF, zF] = WF, FF = vF(tF = +tF), jF = vF(KF = +KF), pF = vF(zF = +zF), HF = FF === jF ? 0 : .5 / (jF - FF), oF = jF === pF ? 0 : .5 / (pF - jF), CF = jF < FF ? -1 : 1, iF) : [tF, KF, zF]
        }, iF.clamp = function(FF) {
          return arguments.length ? (gF = !!FF, iF) : gF
        }, iF.interpolator = function(FF) {
          return arguments.length ? (qF = FF, iF) : qF
        }, iF.range = lF(yj), iF.rangeRound = lF(Jj), iF.unknown = function(FF) {
          return arguments.length ? (WF = FF, iF) : WF
        },
        function(WF) {
          return vF = WF, FF = WF(tF), jF = WF(KF), pF = WF(zF), HF = FF === jF ? 0 : .5 / (jF - FF), oF = jF === pF ? 0 : .5 / (pF - jF), CF = jF < FF ? -1 : 1, iF
        }
    }

    function qv() {
      var FF = wj(Cv()(hj));
      return FF.copy = function() {
        return Hv(FF, qv())
      }, Mj.e.apply(FF, arguments)
    }

    function gv() {
      var FF = Hp(Cv()).domain([.1, 1, 10]);
      return FF.copy = function() {
        return Hv(FF, gv()).base(FF.base())
      }, Mj.e.apply(FF, arguments)
    }

    function iv() {
      var FF = tp(Cv());
      return FF.copy = function() {
        return Hv(FF, iv()).constant(FF.constant())
      }, Mj.e.apply(FF, arguments)
    }

    function lv() {
      var FF = ip(Cv());
      return FF.copy = function() {
        return Hv(FF, lv()).exponent(FF.exponent())
      }, Mj.e.apply(FF, arguments)
    }

    function sv() {
      return lv.apply(null, arguments).exponent(.5)
    }

    function Zv(FF, jF) {
      if ((oF = FF.length) > 1)
        for (var pF, HF, oF, vF = 1, WF = FF[jF[0]], tF = WF.length; vF < oF; ++vF)
          for (HF = WF, WF = FF[jF[vF]], pF = 0; pF < tF; ++pF) WF[pF][1] += WF[pF][0] = isNaN(HF[pF][1]) ? HF[pF][0] : HF[pF][1]
    }! function(FF) {
      XH = function(FF) {
        var jF = FF.dateTime,
          pF = FF.date,
          HF = FF.time,
          oF = FF.periods,
          vF = FF.days,
          WF = FF.shortDays,
          tF = FF.months,
          KF = FF.shortMonths,
          zF = aH(oF),
          CF = VH(oF),
          qF = aH(vF),
          gF = VH(vF),
          iF = aH(WF),
          lF = VH(WF),
          sF = aH(tF),
          ZF = VH(tF),
          yF = aH(KF),
          JF = VH(KF),
          RF = {
            a: function(FF) {
              return WF[FF.getDay()]
            },
            A: function(FF) {
              return vF[FF.getDay()]
            },
            b: function(FF) {
              return KF[FF.getMonth()]
            },
            B: function(FF) {
              return tF[FF.getMonth()]
            },
            c: null,
            d: oo,
            e: oo,
            f: zo,
            g: ho,
            G: Oo,
            H: vo,
            I: Wo,
            j: to,
            L: Ko,
            m: Co,
            M: qo,
            p: function(FF) {
              return oF[+(FF.getHours() >= 12)]
            },
            q: function(FF) {
              return 1 + ~~(FF.getMonth() / 3)
            },
            Q: uo,
            s: ro,
            S: go,
            u: io,
            U: so,
            V: yo,
            w: Jo,
            W: Ro,
            x: null,
            X: null,
            y: Do,
            Y: bo,
            Z: Yo,
            "%": co
          },
          DF = {
            a: function(FF) {
              return WF[FF.getUTCDay()]
            },
            A: function(FF) {
              return vF[FF.getUTCDay()]
            },
            b: function(FF) {
              return KF[FF.getUTCMonth()]
            },
            B: function(FF) {
              return tF[FF.getUTCMonth()]
            },
            c: null,
            d: Xo,
            e: Xo,
            f: To,
            g: eo,
            G: So,
            H: Qo,
            I: mo,
            j: Io,
            L: Mo,
            m: Lo,
            M: xo,
            p: function(FF) {
              return oF[+(FF.getUTCHours() >= 12)]
            },
            q: function(FF) {
              return 1 + ~~(FF.getUTCMonth() / 3)
            },
            Q: uo,
            s: ro,
            S: fo,
            u: ao,
            U: Vo,
            V: no,
            w: Bo,
            W: Ao,
            x: null,
            X: null,
            y: Uo,
            Y: Go,
            Z: wo,
            "%": co
          },
          hF = {
            a: function(FF, jF, pF) {
              var HF = iF.exec(jF.slice(pF));
              return HF ? (FF.w = lF.get(HF[0].toLowerCase()), pF + HF[0].length) : -1
            },
            A: function(FF, jF, pF) {
              var HF = qF.exec(jF.slice(pF));
              return HF ? (FF.w = gF.get(HF[0].toLowerCase()), pF + HF[0].length) : -1
            },
            b: function(FF, jF, pF) {
              var HF = yF.exec(jF.slice(pF));
              return HF ? (FF.m = JF.get(HF[0].toLowerCase()), pF + HF[0].length) : -1
            },
            B: function(FF, jF, pF) {
              var HF = sF.exec(jF.slice(pF));
              return HF ? (FF.m = ZF.get(HF[0].toLowerCase()), pF + HF[0].length) : -1
            },
            c: function(FF, pF, HF) {
              return YF(FF, jF, pF, HF)
            },
            d: cH,
            e: cH,
            f: Fo,
            g: eH,
            G: UH,
            H: rH,
            I: rH,
            j: uH,
            L: NH,
            m: wH,
            M: kH,
            p: function(FF, jF, pF) {
              var HF = zF.exec(jF.slice(pF));
              return HF ? (FF.p = CF.get(HF[0].toLowerCase()), pF + HF[0].length) : -1
            },
            q: SH,
            Q: po,
            s: Ho,
            S: PH,
            u: dH,
            U: nH,
            V: BH,
            w: EH,
            W: AH,
            x: function(FF, jF, HF) {
              return YF(FF, pF, jF, HF)
            },
            X: function(FF, jF, pF) {
              return YF(FF, HF, jF, pF)
            },
            y: eH,
            Y: UH,
            Z: GH,
            "%": jo
          };

        function bF(FF, jF) {
          return function(pF) {
            var HF, oF, vF, WF = [],
              tF = -1,
              KF = 0,
              zF = FF.length;
            for (pF instanceof Date || (pF = new Date(+pF)); ++tF < zF;) 37 === FF.charCodeAt(tF) && (WF.push(FF.slice(KF, tF)), null != (oF = IH[HF = FF.charAt(++tF)]) ? HF = FF.charAt(++tF) : oF = "e" === HF ? " " : "0", (vF = jF[HF]) && (HF = vF(pF, oF)), WF.push(HF), KF = tF + 1);
            return WF.push(FF.slice(KF, tF)), WF.join("")
          }
        }

        function OF(FF, jF) {
          return function(pF) {
            var HF, oF, vF = YH(1900, void 0, 1);
            if (YF(vF, FF, pF += "", 0) != pF.length) return null;
            if ("Q" in vF) return new Date(vF.Q);
            if ("s" in vF) return new Date(1e3 * vF.s + ("L" in vF ? vF.L : 0));
            if (jF && !("Z" in vF) && (vF.Z = 0), "p" in vF && (vF.H = vF.H % 12 + 12 * vF.p), void 0 === vF.m && (vF.m = "q" in vF ? vF.q : 0), "V" in vF) {
              if (vF.V < 1 || vF.V > 53) return null;
              "w" in vF || (vF.w = 1), "Z" in vF ? (oF = (HF = OH(YH(vF.y, 0, 1))).getUTCDay(), HF = oF > 4 || 0 === oF ? tH.ceil(HF) : tH(HF), HF = cp.offset(HF, 7 * (vF.V - 1)), vF.y = HF.getUTCFullYear(), vF.m = HF.getUTCMonth(), vF.d = HF.getUTCDate() + (vF.w + 6) % 7) : (oF = (HF = bH(YH(vF.y, 0, 1))).getDay(), HF = oF > 4 || 0 === oF ? Np.ceil(HF) : Np(HF), HF = wp.offset(HF, 7 * (vF.V - 1)), vF.y = HF.getFullYear(), vF.m = HF.getMonth(), vF.d = HF.getDate() + (vF.w + 6) % 7)
            } else("W" in vF || "U" in vF) && ("w" in vF || (vF.w = "u" in vF ? vF.u % 7 : "W" in vF ? 1 : 0), oF = "Z" in vF ? OH(YH(vF.y, 0, 1)).getUTCDay() : bH(YH(vF.y, 0, 1)).getDay(), vF.m = 0, vF.d = "W" in vF ? (vF.w + 6) % 7 + 7 * vF.W - (oF + 5) % 7 : vF.w + 7 * vF.U - (oF + 6) % 7);
            return "Z" in vF ? (vF.H += vF.Z / 100 | 0, vF.M += vF.Z % 100, OH(vF)) : bH(vF)
          }
        }

        function YF(FF, jF, pF, HF) {
          for (var oF, vF, WF = 0, tF = jF.length, KF = pF.length; WF < tF;) {
            if (HF >= KF) return -1;
            if (37 === (oF = jF.charCodeAt(WF++))) {
              if (oF = jF.charAt(WF++), !(vF = hF[oF in IH ? jF.charAt(WF++) : oF]) || (HF = vF(FF, pF, HF)) < 0) return -1
            } else if (oF != pF.charCodeAt(HF++)) return -1
          }
          return HF
        }
        return RF.x = bF(pF, RF), RF.X = bF(HF, RF), RF.c = bF(jF, RF), DF.x = bF(pF, DF), DF.X = bF(HF, DF), DF.c = bF(jF, DF), {
          format: function(FF) {
            var jF = bF(FF += "", RF);
            return jF.toString = function() {
              return FF
            }, jF
          },
          parse: function(FF) {
            var jF = OF(FF += "", !1);
            return jF.toString = function() {
              return FF
            }, jF
          },
          utcFormat: function(FF) {
            var jF = bF(FF += "", DF);
            return jF.toString = function() {
              return FF
            }, jF
          },
          utcParse: function(FF) {
            var jF = OF(FF += "", !0);
            return jF.toString = function() {
              return FF
            }, jF
          }
        }
      }(FF), QH = XH.format, XH.parse, mH = XH.utcFormat, XH.utcParse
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
    var yv = pF(7488),
      Jv = pF(7380);

    function Rv(FF) {
      for (var jF = FF.length, pF = new Array(jF); --jF >= 0;) pF[jF] = jF;
      return pF
    }

    function Dv(FF, jF) {
      return FF[jF]
    }

    function hv(FF) {
      const jF = [];
      return jF.key = FF, jF
    }
    var bv = pF(7434),
      Ov = pF.n(bv),
      Yv = pF(7445),
      Xv = pF.n(Yv),
      Qv = pF(6710),
      mv = pF.n(Qv),
      Iv = pF(6535),
      Mv = pF.n(Iv),
      Tv = pF(6439),
      Lv = pF.n(Tv),
      xv = pF(6456),
      fv = pF.n(xv),
      av = pF(7460),
      Vv = pF.n(av),
      Ev = pF(6449),
      dv = pF.n(Ev),
      nv = pF(7330),
      Bv = pF.n(nv),
      Av = pF(7468),
      Uv = pF.n(Av),
      ev = pF(6812),
      Gv = pF.n(ev),
      Sv = pF(7473),
      wv = pF.n(Sv);

    function cv(FF) {
      return function(FF) {
        if (Array.isArray(FF)) return uv(FF)
      }(FF) || function(FF) {
        if ("undefined" !== typeof Symbol && Symbol.iterator in Object(FF)) return Array.from(FF)
      }(FF) || function(FF, jF) {
        if (!FF) return;
        if ("string" === typeof FF) return uv(FF, jF);
        var pF = Object.prototype.toString.call(FF).slice(8, -1);
        "Object" === pF && FF.constructor && (pF = FF.constructor.name);
        if ("Map" === pF || "Set" === pF) return Array.from(FF);
        if ("Arguments" === pF || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(pF)) return uv(FF, jF)
      }(FF) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function uv(FF, jF) {
      (null == jF || jF > FF.length) && (jF = FF.length);
      for (var pF = 0, HF = new Array(jF); pF < jF; pF++) HF[pF] = FF[pF];
      return HF
    }
    var rv = function(FF) {
        return FF
      },
      kv = {
        "@@functional/placeholder": !0
      },
      Pv = function(FF) {
        return FF === kv
      },
      Nv = function(FF) {
        return function jF() {
          return 0 === arguments.length || 1 === arguments.length && Pv(arguments.length <= 0 ? void 0 : arguments[0]) ? jF : FF.apply(void 0, arguments)
        }
      },
      FW = function FF(jF, pF) {
        return 1 === jF ? pF : Nv((function() {
          for (var HF = arguments.length, oF = new Array(HF), vF = 0; vF < HF; vF++) oF[vF] = arguments[vF];
          var WF = oF.filter((function(FF) {
            return FF !== kv
          })).length;
          return WF >= jF ? pF.apply(void 0, oF) : FF(jF - WF, Nv((function() {
            for (var FF = arguments.length, jF = new Array(FF), HF = 0; HF < FF; HF++) jF[HF] = arguments[HF];
            var vF = oF.map((function(FF) {
              return Pv(FF) ? jF.shift() : FF
            }));
            return pF.apply(void 0, cv(vF).concat(jF))
          })))
        }))
      },
      jW = function(FF) {
        return FW(FF.length, FF)
      },
      pW = function(FF, jF) {
        for (var pF = [], HF = FF; HF < jF; ++HF) pF[HF - FF] = HF;
        return pF
      },
      HW = jW((function(FF, jF) {
        return Array.isArray(jF) ? jF.map(FF) : Object.keys(jF).map((function(FF) {
          return jF[FF]
        })).map(FF)
      })),
      oW = function() {
        for (var FF = arguments.length, jF = new Array(FF), pF = 0; pF < FF; pF++) jF[pF] = arguments[pF];
        if (!jF.length) return rv;
        var HF = jF.reverse(),
          oF = HF[0],
          vF = HF.slice(1);
        return function() {
          return vF.reduce((function(FF, jF) {
            return jF(FF)
          }), oF.apply(void 0, arguments))
        }
      },
      vW = function(FF) {
        return Array.isArray(FF) ? FF.reverse() : FF.split("").reverse.join("")
      },
      WW = function(FF) {
        var jF = null,
          pF = null;
        return function() {
          for (var HF = arguments.length, oF = new Array(HF), vF = 0; vF < HF; vF++) oF[vF] = arguments[vF];
          return jF && oF.every((function(FF, pF) {
            return FF === jF[pF]
          })) ? pF : (jF = oF, pF = FF.apply(void 0, oF))
        }
      };
    const tW = {
      rangeStep: function(FF, jF, pF) {
        for (var HF = new(wv())(FF), oF = 0, vF = []; HF.lt(jF) && oF < 1e5;) vF.push(HF.toNumber()), HF = HF.add(pF), oF++;
        return vF
      },
      getDigitCount: function(FF) {
        return 0 === FF ? 1 : Math.floor(new(wv())(FF).abs().log(10).toNumber()) + 1
      },
      interpolateNumber: jW((function(FF, jF, pF) {
        var HF = +FF;
        return HF + pF * (+jF - HF)
      })),
      uninterpolateNumber: jW((function(FF, jF, pF) {
        var HF = jF - +FF;
        return (pF - FF) / (HF = HF || 1 / 0)
      })),
      uninterpolateTruncation: jW((function(FF, jF, pF) {
        var HF = jF - +FF;
        return HF = HF || 1 / 0, Math.max(0, Math.min(1, (pF - FF) / HF))
      }))
    };

    function KW(FF) {
      return function(FF) {
        if (Array.isArray(FF)) return qW(FF)
      }(FF) || function(FF) {
        if ("undefined" !== typeof Symbol && Symbol.iterator in Object(FF)) return Array.from(FF)
      }(FF) || CW(FF) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function zW(FF, jF) {
      return function(FF) {
        if (Array.isArray(FF)) return FF
      }(FF) || function(FF, jF) {
        if ("undefined" === typeof Symbol || !(Symbol.iterator in Object(FF))) return;
        var pF = [],
          HF = !0,
          oF = !1,
          vF = void 0;
        try {
          for (var WF, tF = FF[Symbol.iterator](); !(HF = (WF = tF.next()).done) && (pF.push(WF.value), !jF || pF.length !== jF); HF = !0);
        } catch (KF) {
          oF = !0, vF = KF
        } finally {
          try {
            HF || null == tF.return || tF.return()
          } finally {
            if (oF) throw vF
          }
        }
        return pF
      }(FF, jF) || CW(FF, jF) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function CW(FF, jF) {
      if (FF) {
        if ("string" === typeof FF) return qW(FF, jF);
        var pF = Object.prototype.toString.call(FF).slice(8, -1);
        return "Object" === pF && FF.constructor && (pF = FF.constructor.name), "Map" === pF || "Set" === pF ? Array.from(FF) : "Arguments" === pF || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(pF) ? qW(FF, jF) : void 0
      }
    }

    function qW(FF, jF) {
      (null == jF || jF > FF.length) && (jF = FF.length);
      for (var pF = 0, HF = new Array(jF); pF < jF; pF++) HF[pF] = FF[pF];
      return HF
    }

    function gW(FF) {
      var jF = zW(FF, 2),
        pF = jF[0],
        HF = jF[1],
        oF = pF,
        vF = HF;
      return pF > HF && (oF = HF, vF = pF), [oF, vF]
    }

    function iW(FF, jF, pF) {
      if (FF.lte(0)) return new(wv())(0);
      var HF = tW.getDigitCount(FF.toNumber()),
        oF = new(wv())(10).pow(HF),
        vF = FF.div(oF),
        WF = 1 !== HF ? .05 : .1,
        tF = new(wv())(Math.ceil(vF.div(WF).toNumber())).add(pF).mul(WF).mul(oF);
      return jF ? tF : new(wv())(Math.ceil(tF))
    }

    function lW(FF, jF, pF) {
      var HF = 1,
        oF = new(wv())(FF);
      if (!oF.isint() && pF) {
        var vF = Math.abs(FF);
        vF < 1 ? (HF = new(wv())(10).pow(tW.getDigitCount(FF) - 1), oF = new(wv())(Math.floor(oF.div(HF).toNumber())).mul(HF)) : vF > 1 && (oF = new(wv())(Math.floor(FF)))
      } else 0 === FF ? oF = new(wv())(Math.floor((jF - 1) / 2)) : pF || (oF = new(wv())(Math.floor(FF)));
      var WF = Math.floor((jF - 1) / 2);
      return oW(HW((function(FF) {
        return oF.add(new(wv())(FF - WF).mul(HF)).toNumber()
      })), pW)(0, jF)
    }

    function sW(FF, jF, pF, HF) {
      var oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      if (!Number.isFinite((jF - FF) / (pF - 1))) return {
        step: new(wv())(0),
        tickMin: new(wv())(0),
        tickMax: new(wv())(0)
      };
      var vF, WF = iW(new(wv())(jF).sub(FF).div(pF - 1), HF, oF);
      vF = FF <= 0 && jF >= 0 ? new(wv())(0) : (vF = new(wv())(FF).add(jF).div(2)).sub(new(wv())(vF).mod(WF));
      var tF = Math.ceil(vF.sub(FF).div(WF).toNumber()),
        KF = Math.ceil(new(wv())(jF).sub(vF).div(WF).toNumber()),
        zF = tF + KF + 1;
      return zF > pF ? sW(FF, jF, pF, HF, oF + 1) : (zF < pF && (KF = jF > 0 ? KF + (pF - zF) : KF, tF = jF > 0 ? tF : tF + (pF - zF)), {
        step: WF,
        tickMin: vF.sub(new(wv())(tF).mul(WF)),
        tickMax: vF.add(new(wv())(KF).mul(WF))
      })
    }
    var ZW = WW((function(FF) {
        var jF = zW(FF, 2),
          pF = jF[0],
          HF = jF[1],
          oF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6,
          vF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          WF = Math.max(oF, 2),
          tF = zW(gW([pF, HF]), 2),
          KF = tF[0],
          zF = tF[1];
        if (KF === -1 / 0 || zF === 1 / 0) {
          var CF = zF === 1 / 0 ? [KF].concat(KW(pW(0, oF - 1).map((function() {
            return 1 / 0
          })))) : [].concat(KW(pW(0, oF - 1).map((function() {
            return -1 / 0
          }))), [zF]);
          return pF > HF ? vW(CF) : CF
        }
        if (KF === zF) return lW(KF, oF, vF);
        var qF = sW(KF, zF, WF, vF),
          gF = qF.step,
          iF = qF.tickMin,
          lF = qF.tickMax,
          sF = tW.rangeStep(iF, lF.add(new(wv())(.1).mul(gF)), gF);
        return pF > HF ? vW(sF) : sF
      })),
      yW = (WW((function(FF) {
        var jF = zW(FF, 2),
          pF = jF[0],
          HF = jF[1],
          oF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6,
          vF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          WF = Math.max(oF, 2),
          tF = zW(gW([pF, HF]), 2),
          KF = tF[0],
          zF = tF[1];
        if (KF === -1 / 0 || zF === 1 / 0) return [pF, HF];
        if (KF === zF) return lW(KF, oF, vF);
        var CF = iW(new(wv())(zF).sub(KF).div(WF - 1), vF, 0),
          qF = oW(HW((function(FF) {
            return new(wv())(KF).add(new(wv())(FF).mul(CF)).toNumber()
          })), pW)(0, WF).filter((function(FF) {
            return FF >= KF && FF <= zF
          }));
        return pF > HF ? vW(qF) : qF
      })), WW((function(FF, jF) {
        var pF = zW(FF, 2),
          HF = pF[0],
          oF = pF[1],
          vF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          WF = zW(gW([HF, oF]), 2),
          tF = WF[0],
          KF = WF[1];
        if (tF === -1 / 0 || KF === 1 / 0) return [HF, oF];
        if (tF === KF) return [tF];
        var zF = Math.max(jF, 2),
          CF = iW(new(wv())(KF).sub(tF).div(zF - 1), vF, 0),
          qF = [].concat(KW(tW.rangeStep(new(wv())(tF), new(wv())(KF).sub(new(wv())(.99).mul(CF)), CF)), [KF]);
        return HF > oF ? vW(qF) : qF
      }))),
      JW = pF(7476),
      RW = pF(6436),
      DW = pF(6723),
      hW = pF(7479);

    function bW(FF) {
      return bW = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, bW(FF)
    }

    function OW(FF) {
      return function(FF) {
        if (Array.isArray(FF)) return YW(FF)
      }(FF) || function(FF) {
        if ("undefined" !== typeof Symbol && null != FF[Symbol.iterator] || null != FF["@@iterator"]) return Array.from(FF)
      }(FF) || function(FF, jF) {
        if (!FF) return;
        if ("string" === typeof FF) return YW(FF, jF);
        var pF = Object.prototype.toString.call(FF).slice(8, -1);
        "Object" === pF && FF.constructor && (pF = FF.constructor.name);
        if ("Map" === pF || "Set" === pF) return Array.from(FF);
        if ("Arguments" === pF || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(pF)) return YW(FF, jF)
      }(FF) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function YW(FF, jF) {
      (null == jF || jF > FF.length) && (jF = FF.length);
      for (var pF = 0, HF = new Array(jF); pF < jF; pF++) HF[pF] = FF[pF];
      return HF
    }

    function XW(FF, jF) {
      var pF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var HF = Object.getOwnPropertySymbols(FF);
        jF && (HF = HF.filter((function(jF) {
          return Object.getOwnPropertyDescriptor(FF, jF).enumerable
        }))), pF.push.apply(pF, HF)
      }
      return pF
    }

    function QW(FF) {
      for (var jF = 1; jF < arguments.length; jF++) {
        var pF = null != arguments[jF] ? arguments[jF] : {};
        jF % 2 ? XW(Object(pF), !0).forEach((function(jF) {
          mW(FF, jF, pF[jF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(pF)) : XW(Object(pF)).forEach((function(jF) {
          Object.defineProperty(FF, jF, Object.getOwnPropertyDescriptor(pF, jF))
        }))
      }
      return FF
    }

    function mW(FF, jF, pF) {
      return (jF = function(FF) {
        var jF = function(FF, jF) {
          if ("object" != bW(FF) || !FF) return FF;
          var pF = FF[Symbol.toPrimitive];
          if (void 0 !== pF) {
            var HF = pF.call(FF, jF || "default");
            if ("object" != bW(HF)) return HF;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === jF ? String : Number)(FF)
        }(FF, "string");
        return "symbol" == bW(jF) ? jF : jF + ""
      }(jF)) in FF ? Object.defineProperty(FF, jF, {
        value: pF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[jF] = pF, FF
    }

    function IW(FF, jF, pF) {
      return mv()(FF) || mv()(jF) ? pF : (0, RW.z)(jF) ? fv()(FF, jF, pF) : Mv()(jF) ? jF(FF) : pF
    }

    function MW(FF, jF, pF, HF) {
      var oF = Vv()(FF, (function(FF) {
        return IW(FF, jF)
      }));
      if ("number" === pF) {
        var vF = oF.filter((function(FF) {
          return (0, RW.A)(FF) || parseFloat(FF)
        }));
        return vF.length ? [Xv()(vF), Ov()(vF)] : [1 / 0, -1 / 0]
      }
      return (HF ? oF.filter((function(FF) {
        return !mv()(FF)
      })) : oF).map((function(FF) {
        return (0, RW.z)(FF) || FF instanceof Date ? FF : ""
      }))
    }
    var TW = function(FF) {
        var jF, pF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          HF = arguments.length > 2 ? arguments[2] : void 0,
          oF = arguments.length > 3 ? arguments[3] : void 0,
          vF = -1,
          WF = null !== (jF = null === pF || void 0 === pF ? void 0 : pF.length) && void 0 !== jF ? jF : 0;
        if (WF <= 1) return 0;
        if (oF && "angleAxis" === oF.axisType && Math.abs(Math.abs(oF.range[1] - oF.range[0]) - 360) <= 1e-6)
          for (var tF = oF.range, KF = 0; KF < WF; KF++) {
            var zF = KF > 0 ? HF[KF - 1].coordinate : HF[WF - 1].coordinate,
              CF = HF[KF].coordinate,
              qF = KF >= WF - 1 ? HF[0].coordinate : HF[KF + 1].coordinate,
              gF = void 0;
            if ((0, RW.G)(CF - zF) !== (0, RW.G)(qF - CF)) {
              var iF = [];
              if ((0, RW.G)(qF - CF) === (0, RW.G)(tF[1] - tF[0])) {
                gF = qF;
                var lF = CF + tF[1] - tF[0];
                iF[0] = Math.min(lF, (lF + zF) / 2), iF[1] = Math.max(lF, (lF + zF) / 2)
              } else {
                gF = zF;
                var sF = qF + tF[1] - tF[0];
                iF[0] = Math.min(CF, (sF + CF) / 2), iF[1] = Math.max(CF, (sF + CF) / 2)
              }
              var ZF = [Math.min(CF, (gF + CF) / 2), Math.max(CF, (gF + CF) / 2)];
              if (FF > ZF[0] && FF <= ZF[1] || FF >= iF[0] && FF <= iF[1]) {
                vF = HF[KF].index;
                break
              }
            } else {
              var yF = Math.min(zF, qF),
                JF = Math.max(zF, qF);
              if (FF > (yF + CF) / 2 && FF <= (JF + CF) / 2) {
                vF = HF[KF].index;
                break
              }
            }
          } else
            for (var RF = 0; RF < WF; RF++)
              if (0 === RF && FF <= (pF[RF].coordinate + pF[RF + 1].coordinate) / 2 || RF > 0 && RF < WF - 1 && FF > (pF[RF].coordinate + pF[RF - 1].coordinate) / 2 && FF <= (pF[RF].coordinate + pF[RF + 1].coordinate) / 2 || RF === WF - 1 && FF > (pF[RF].coordinate + pF[RF - 1].coordinate) / 2) {
                vF = pF[RF].index;
                break
              } return vF
      },
      LW = function(FF) {
        var jF, pF, HF = FF.type.displayName,
          oF = null !== (jF = FF.type) && void 0 !== jF && jF.defaultProps ? QW(QW({}, FF.type.defaultProps), FF.props) : FF.props,
          vF = oF.stroke,
          WF = oF.fill;
        switch (HF) {
          case "Line":
            pF = vF;
            break;
          case "Area":
          case "Radar":
            pF = vF && "none" !== vF ? vF : WF;
            break;
          default:
            pF = WF
        }
        return pF
      },
      xW = function(FF) {
        var jF = FF.barSize,
          pF = FF.totalSize,
          HF = FF.stackGroups,
          oF = void 0 === HF ? {} : HF;
        if (!oF) return {};
        for (var vF = {}, WF = Object.keys(oF), tF = 0, KF = WF.length; tF < KF; tF++)
          for (var zF = oF[WF[tF]].stackGroups, CF = Object.keys(zF), qF = 0, gF = CF.length; qF < gF; qF++) {
            var iF = zF[CF[qF]],
              lF = iF.items,
              sF = iF.cateAxisId,
              ZF = lF.filter((function(FF) {
                return (0, DW.l)(FF.type).indexOf("Bar") >= 0
              }));
            if (ZF && ZF.length) {
              var yF = ZF[0].type.defaultProps,
                JF = void 0 !== yF ? QW(QW({}, yF), ZF[0].props) : ZF[0].props,
                RF = JF.barSize,
                DF = JF[sF];
              vF[DF] || (vF[DF] = []);
              var hF = mv()(RF) ? jF : RF;
              vF[DF].push({
                item: ZF[0],
                stackList: ZF.slice(1),
                barSize: mv()(hF) ? void 0 : (0, RW.r)(hF, pF, 0)
              })
            }
          }
        return vF
      },
      fW = function(FF) {
        var jF = FF.barGap,
          pF = FF.barCategoryGap,
          HF = FF.bandSize,
          oF = FF.sizeList,
          vF = void 0 === oF ? [] : oF,
          WF = FF.maxBarSize,
          tF = vF.length;
        if (tF < 1) return null;
        var KF, zF = (0, RW.r)(jF, HF, 0, !0),
          CF = [];
        if (vF[0].barSize === +vF[0].barSize) {
          var qF = !1,
            gF = HF / tF,
            iF = vF.reduce((function(FF, jF) {
              return FF + jF.barSize || 0
            }), 0);
          (iF += (tF - 1) * zF) >= HF && (iF -= (tF - 1) * zF, zF = 0), iF >= HF && gF > 0 && (qF = !0, iF = tF * (gF *= .9));
          var lF = {
            offset: ((HF - iF) / 2 | 0) - zF,
            size: 0
          };
          KF = vF.reduce((function(FF, jF) {
            var pF = {
                item: jF.item,
                position: {
                  offset: lF.offset + lF.size + zF,
                  size: qF ? gF : jF.barSize
                }
              },
              HF = [].concat(OW(FF), [pF]);
            return lF = HF[HF.length - 1].position, jF.stackList && jF.stackList.length && jF.stackList.forEach((function(FF) {
              HF.push({
                item: FF,
                position: lF
              })
            })), HF
          }), CF)
        } else {
          var sF = (0, RW.r)(pF, HF, 0, !0);
          HF - 2 * sF - (tF - 1) * zF <= 0 && (zF = 0);
          var ZF = (HF - 2 * sF - (tF - 1) * zF) / tF;
          ZF > 1 && (ZF >>= 0);
          var yF = WF === +WF ? Math.min(ZF, WF) : ZF;
          KF = vF.reduce((function(FF, jF, pF) {
            var HF = [].concat(OW(FF), [{
              item: jF.item,
              position: {
                offset: sF + (ZF + zF) * pF + (ZF - yF) / 2,
                size: yF
              }
            }]);
            return jF.stackList && jF.stackList.length && jF.stackList.forEach((function(FF) {
              HF.push({
                item: FF,
                position: HF[HF.length - 1].position
              })
            })), HF
          }), CF)
        }
        return KF
      },
      aW = function(FF, jF, pF, HF) {
        var oF = pF.children,
          vF = pF.width,
          WF = pF.margin,
          tF = vF - (WF.left || 0) - (WF.right || 0),
          KF = (0, hW.c)({
            children: oF,
            legendWidth: tF
          });
        if (KF) {
          var zF = HF || {},
            CF = zF.width,
            qF = zF.height,
            gF = KF.align,
            iF = KF.verticalAlign,
            lF = KF.layout;
          if (("vertical" === lF || "horizontal" === lF && "middle" === iF) && "center" !== gF && (0, RW.A)(FF[gF])) return QW(QW({}, FF), {}, mW({}, gF, FF[gF] + (CF || 0)));
          if (("horizontal" === lF || "vertical" === lF && "center" === gF) && "middle" !== iF && (0, RW.A)(FF[iF])) return QW(QW({}, FF), {}, mW({}, iF, FF[iF] + (qF || 0)))
        }
        return FF
      },
      VW = function(FF, jF, pF, HF, oF) {
        var vF = jF.props.children,
          WF = (0, DW.f)(vF, JW.e).filter((function(FF) {
            return function(FF, jF, pF) {
              return !!mv()(jF) || ("horizontal" === FF ? "yAxis" === jF : "vertical" === FF || "x" === pF ? "xAxis" === jF : "y" !== pF || "yAxis" === jF)
            }(HF, oF, FF.props.direction)
          }));
        if (WF && WF.length) {
          var tF = WF.map((function(FF) {
            return FF.props.dataKey
          }));
          return FF.reduce((function(FF, jF) {
            var HF = IW(jF, pF);
            if (mv()(HF)) return FF;
            var oF = Array.isArray(HF) ? [Xv()(HF), Ov()(HF)] : [HF, HF],
              vF = tF.reduce((function(FF, pF) {
                var HF = IW(jF, pF, 0),
                  vF = oF[0] - Math.abs(Array.isArray(HF) ? HF[0] : HF),
                  WF = oF[1] + Math.abs(Array.isArray(HF) ? HF[1] : HF);
                return [Math.min(vF, FF[0]), Math.max(WF, FF[1])]
              }), [1 / 0, -1 / 0]);
            return [Math.min(vF[0], FF[0]), Math.max(vF[1], FF[1])]
          }), [1 / 0, -1 / 0])
        }
        return null
      },
      EW = function(FF, jF, pF, HF, oF) {
        var vF = jF.map((function(jF) {
          return VW(FF, jF, pF, oF, HF)
        })).filter((function(FF) {
          return !mv()(FF)
        }));
        return vF && vF.length ? vF.reduce((function(FF, jF) {
          return [Math.min(FF[0], jF[0]), Math.max(FF[1], jF[1])]
        }), [1 / 0, -1 / 0]) : null
      },
      dW = function(FF, jF, pF, HF, oF) {
        var vF = jF.map((function(jF) {
          var vF = jF.props.dataKey;
          return "number" === pF && vF && VW(FF, jF, vF, HF) || MW(FF, vF, pF, oF)
        }));
        if ("number" === pF) return vF.reduce((function(FF, jF) {
          return [Math.min(FF[0], jF[0]), Math.max(FF[1], jF[1])]
        }), [1 / 0, -1 / 0]);
        var WF = {};
        return vF.reduce((function(FF, jF) {
          for (var pF = 0, HF = jF.length; pF < HF; pF++) WF[jF[pF]] || (WF[jF[pF]] = !0, FF.push(jF[pF]));
          return FF
        }), [])
      },
      nW = function(FF, jF) {
        return "horizontal" === FF && "xAxis" === jF || "vertical" === FF && "yAxis" === jF || "centric" === FF && "angleAxis" === jF || "radial" === FF && "radiusAxis" === jF
      },
      BW = function(FF, jF, pF, HF) {
        if (HF) return FF.map((function(FF) {
          return FF.coordinate
        }));
        var oF, vF, WF = FF.map((function(FF) {
          return FF.coordinate === jF && (oF = !0), FF.coordinate === pF && (vF = !0), FF.coordinate
        }));
        return oF || WF.push(jF), vF || WF.push(pF), WF
      },
      AW = function(FF, jF, pF) {
        if (!FF) return null;
        var HF = FF.scale,
          oF = FF.duplicateDomain,
          vF = FF.type,
          WF = FF.range,
          tF = "scaleBand" === FF.realScaleType ? HF.bandwidth() / 2 : 2,
          KF = (jF || pF) && "category" === vF && HF.bandwidth ? HF.bandwidth() / tF : 0;
        return KF = "angleAxis" === FF.axisType && (null === WF || void 0 === WF ? void 0 : WF.length) >= 2 ? 2 * (0, RW.G)(WF[0] - WF[1]) * KF : KF, jF && (FF.ticks || FF.niceTicks) ? (FF.ticks || FF.niceTicks).map((function(FF) {
          var jF = oF ? oF.indexOf(FF) : FF;
          return {
            coordinate: HF(jF) + KF,
            value: FF,
            offset: KF
          }
        })).filter((function(FF) {
          return !dv()(FF.coordinate)
        })) : FF.isCategorical && FF.categoricalDomain ? FF.categoricalDomain.map((function(FF, jF) {
          return {
            coordinate: HF(FF) + KF,
            value: FF,
            index: jF,
            offset: KF
          }
        })) : HF.ticks && !pF ? HF.ticks(FF.tickCount).map((function(FF) {
          return {
            coordinate: HF(FF) + KF,
            value: FF,
            offset: KF
          }
        })) : HF.domain().map((function(FF, jF) {
          return {
            coordinate: HF(FF) + KF,
            value: oF ? oF[FF] : FF,
            index: jF,
            offset: KF
          }
        }))
      },
      UW = new WeakMap,
      eW = function(FF, jF) {
        if ("function" !== typeof jF) return FF;
        UW.has(FF) || UW.set(FF, new WeakMap);
        var pF = UW.get(FF);
        if (pF.has(jF)) return pF.get(jF);
        var HF = function() {
          FF.apply(void 0, arguments), jF.apply(void 0, arguments)
        };
        return pF.set(jF, HF), HF
      },
      GW = function(FF, jF, pF) {
        var vF = FF.scale,
          WF = FF.type,
          tF = FF.layout,
          KF = FF.axisType;
        if ("auto" === vF) return "radial" === tF && "radiusAxis" === KF ? {
          scale: oF.e(),
          realScaleType: "band"
        } : "radial" === tF && "angleAxis" === KF ? {
          scale: cj(),
          realScaleType: "linear"
        } : "category" === WF && jF && (jF.indexOf("LineChart") >= 0 || jF.indexOf("AreaChart") >= 0 || jF.indexOf("ComposedChart") >= 0 && !pF) ? {
          scale: oF.g(),
          realScaleType: "point"
        } : "category" === WF ? {
          scale: oF.e(),
          realScaleType: "band"
        } : {
          scale: cj(),
          realScaleType: "linear"
        };
        if (Lv()(vF)) {
          var zF = "scale".concat(Bv()(vF));
          return {
            scale: (HF[zF] || oF.g)(),
            realScaleType: HF[zF] ? zF : "point"
          }
        }
        return Mv()(vF) ? {
          scale: vF
        } : {
          scale: oF.g(),
          realScaleType: "point"
        }
      },
      SW = 1e-4,
      wW = function(FF) {
        var jF = FF.domain();
        if (jF && !(jF.length <= 2)) {
          var pF = jF.length,
            HF = FF.range(),
            oF = Math.min(HF[0], HF[1]) - SW,
            vF = Math.max(HF[0], HF[1]) + SW,
            WF = FF(jF[0]),
            tF = FF(jF[pF - 1]);
          (WF < oF || WF > vF || tF < oF || tF > vF) && FF.domain([jF[0], jF[pF - 1]])
        }
      },
      cW = function(FF, jF) {
        if (!FF) return null;
        for (var pF = 0, HF = FF.length; pF < HF; pF++)
          if (FF[pF].item === jF) return FF[pF].position;
        return null
      },
      uW = function(FF, jF) {
        if (!jF || 2 !== jF.length || !(0, RW.A)(jF[0]) || !(0, RW.A)(jF[1])) return FF;
        var pF = Math.min(jF[0], jF[1]),
          HF = Math.max(jF[0], jF[1]),
          oF = [FF[0], FF[1]];
        return (!(0, RW.A)(FF[0]) || FF[0] < pF) && (oF[0] = pF), (!(0, RW.A)(FF[1]) || FF[1] > HF) && (oF[1] = HF), oF[0] > HF && (oF[0] = HF), oF[1] < pF && (oF[1] = pF), oF
      },
      rW = {
        sign: function(FF) {
          var jF = FF.length;
          if (!(jF <= 0))
            for (var pF = 0, HF = FF[0].length; pF < HF; ++pF)
              for (var oF = 0, vF = 0, WF = 0; WF < jF; ++WF) {
                var tF = dv()(FF[WF][pF][1]) ? FF[WF][pF][0] : FF[WF][pF][1];
                tF >= 0 ? (FF[WF][pF][0] = oF, FF[WF][pF][1] = oF + tF, oF = FF[WF][pF][1]) : (FF[WF][pF][0] = vF, FF[WF][pF][1] = vF + tF, vF = FF[WF][pF][1])
              }
        },
        expand: function(FF, jF) {
          if ((HF = FF.length) > 0) {
            for (var pF, HF, oF, vF = 0, WF = FF[0].length; vF < WF; ++vF) {
              for (oF = pF = 0; pF < HF; ++pF) oF += FF[pF][vF][1] || 0;
              if (oF)
                for (pF = 0; pF < HF; ++pF) FF[pF][vF][1] /= oF
            }
            Zv(FF, jF)
          }
        },
        none: Zv,
        silhouette: function(FF, jF) {
          if ((pF = FF.length) > 0) {
            for (var pF, HF = 0, oF = FF[jF[0]], vF = oF.length; HF < vF; ++HF) {
              for (var WF = 0, tF = 0; WF < pF; ++WF) tF += FF[WF][HF][1] || 0;
              oF[HF][1] += oF[HF][0] = -tF / 2
            }
            Zv(FF, jF)
          }
        },
        wiggle: function(FF, jF) {
          if ((oF = FF.length) > 0 && (HF = (pF = FF[jF[0]]).length) > 0) {
            for (var pF, HF, oF, vF = 0, WF = 1; WF < HF; ++WF) {
              for (var tF = 0, KF = 0, zF = 0; tF < oF; ++tF) {
                for (var CF = FF[jF[tF]], qF = CF[WF][1] || 0, gF = (qF - (CF[WF - 1][1] || 0)) / 2, iF = 0; iF < tF; ++iF) {
                  var lF = FF[jF[iF]];
                  gF += (lF[WF][1] || 0) - (lF[WF - 1][1] || 0)
                }
                KF += qF, zF += gF * qF
              }
              pF[WF - 1][1] += pF[WF - 1][0] = vF, KF && (vF -= zF / KF)
            }
            pF[WF - 1][1] += pF[WF - 1][0] = vF, Zv(FF, jF)
          }
        },
        positive: function(FF) {
          var jF = FF.length;
          if (!(jF <= 0))
            for (var pF = 0, HF = FF[0].length; pF < HF; ++pF)
              for (var oF = 0, vF = 0; vF < jF; ++vF) {
                var WF = dv()(FF[vF][pF][1]) ? FF[vF][pF][0] : FF[vF][pF][1];
                WF >= 0 ? (FF[vF][pF][0] = oF, FF[vF][pF][1] = oF + WF, oF = FF[vF][pF][1]) : (FF[vF][pF][0] = 0, FF[vF][pF][1] = 0)
              }
        }
      },
      kW = function(FF, jF, pF) {
        var HF = jF.map((function(FF) {
            return FF.props.dataKey
          })),
          oF = rW[pF],
          vF = function() {
            var FF = (0, Jv.d)([]),
              jF = Rv,
              pF = Zv,
              HF = Dv;

            function oF(oF) {
              var vF, WF, tF = Array.from(FF.apply(this, arguments), hv),
                KF = tF.length,
                zF = -1;
              for (const FF of oF)
                for (vF = 0, ++zF; vF < KF; ++vF)(tF[vF][zF] = [0, +HF(FF, tF[vF].key, zF, oF)]).data = FF;
              for (vF = 0, WF = (0, yv.b)(jF(tF)); vF < KF; ++vF) tF[WF[vF]].index = vF;
              return pF(tF, WF), tF
            }
            return oF.keys = function(jF) {
              return arguments.length ? (FF = "function" === typeof jF ? jF : (0, Jv.d)(Array.from(jF)), oF) : FF
            }, oF.value = function(FF) {
              return arguments.length ? (HF = "function" === typeof FF ? FF : (0, Jv.d)(+FF), oF) : HF
            }, oF.order = function(FF) {
              return arguments.length ? (jF = null == FF ? Rv : "function" === typeof FF ? FF : (0, Jv.d)(Array.from(FF)), oF) : jF
            }, oF.offset = function(FF) {
              return arguments.length ? (pF = null == FF ? Zv : FF, oF) : pF
            }, oF
          }().keys(HF).value((function(FF, jF) {
            return +IW(FF, jF, 0)
          })).order(Rv).offset(oF);
        return vF(FF)
      },
      PW = function(FF, jF, pF, HF, oF, vF) {
        if (!FF) return null;
        var WF = (vF ? jF.reverse() : jF).reduce((function(FF, jF) {
          var oF, vF = null !== (oF = jF.type) && void 0 !== oF && oF.defaultProps ? QW(QW({}, jF.type.defaultProps), jF.props) : jF.props,
            WF = vF.stackId;
          if (vF.hide) return FF;
          var tF = vF[pF],
            KF = FF[tF] || {
              hasStack: !1,
              stackGroups: {}
            };
          if ((0, RW.z)(WF)) {
            var zF = KF.stackGroups[WF] || {
              numericAxisId: pF,
              cateAxisId: HF,
              items: []
            };
            zF.items.push(jF), KF.hasStack = !0, KF.stackGroups[WF] = zF
          } else KF.stackGroups[(0, RW.J)("_stackId_")] = {
            numericAxisId: pF,
            cateAxisId: HF,
            items: [jF]
          };
          return QW(QW({}, FF), {}, mW({}, tF, KF))
        }), {});
        return Object.keys(WF).reduce((function(jF, vF) {
          var tF = WF[vF];
          if (tF.hasStack) {
            tF.stackGroups = Object.keys(tF.stackGroups).reduce((function(jF, vF) {
              var WF = tF.stackGroups[vF];
              return QW(QW({}, jF), {}, mW({}, vF, {
                numericAxisId: pF,
                cateAxisId: HF,
                items: WF.items,
                stackedData: kW(FF, WF.items, oF)
              }))
            }), {})
          }
          return QW(QW({}, jF), {}, mW({}, vF, tF))
        }), {})
      },
      NW = function(FF, jF) {
        var pF = jF.realScaleType,
          HF = jF.type,
          oF = jF.tickCount,
          vF = jF.originalDomain,
          WF = jF.allowDecimals,
          tF = pF || jF.scale;
        if ("auto" !== tF && "linear" !== tF) return null;
        if (oF && "number" === HF && vF && ("auto" === vF[0] || "auto" === vF[1])) {
          var KF = FF.domain();
          if (!KF.length) return null;
          var zF = ZW(KF, oF, WF);
          return FF.domain([Xv()(zF), Ov()(zF)]), {
            niceTicks: zF
          }
        }
        if (oF && "number" === HF) {
          var CF = FF.domain();
          return {
            niceTicks: yW(CF, oF, WF)
          }
        }
        return null
      };

    function Ft(FF) {
      var jF = FF.axis,
        pF = FF.ticks,
        HF = FF.bandSize,
        oF = FF.entry,
        vF = FF.index,
        WF = FF.dataKey;
      if ("category" === jF.type) {
        if (!jF.allowDuplicatedCategory && jF.dataKey && !mv()(oF[jF.dataKey])) {
          var tF = (0, RW.h)(pF, "value", oF[jF.dataKey]);
          if (tF) return tF.coordinate + HF / 2
        }
        return pF[vF] ? pF[vF].coordinate + HF / 2 : null
      }
      var KF = IW(oF, mv()(WF) ? jF.dataKey : WF);
      return mv()(KF) ? null : jF.scale(KF)
    }
    var jt = function(FF) {
        var jF = FF.axis,
          pF = FF.ticks,
          HF = FF.offset,
          oF = FF.bandSize,
          vF = FF.entry,
          WF = FF.index;
        if ("category" === jF.type) return pF[WF] ? pF[WF].coordinate + HF : null;
        var tF = IW(vF, jF.dataKey, jF.domain[WF]);
        return mv()(tF) ? null : jF.scale(tF) - oF / 2 + HF
      },
      pt = function(FF) {
        var jF = FF.numericAxis,
          pF = jF.scale.domain();
        if ("number" === jF.type) {
          var HF = Math.min(pF[0], pF[1]),
            oF = Math.max(pF[0], pF[1]);
          return HF <= 0 && oF >= 0 ? 0 : oF < 0 ? oF : HF
        }
        return pF[0]
      },
      Ht = function(FF, jF) {
        var pF, HF = (null !== (pF = FF.type) && void 0 !== pF && pF.defaultProps ? QW(QW({}, FF.type.defaultProps), FF.props) : FF.props).stackId;
        if ((0, RW.z)(HF)) {
          var oF = jF[HF];
          if (oF) {
            var vF = oF.items.indexOf(FF);
            return vF >= 0 ? oF.stackedData[vF] : null
          }
        }
        return null
      },
      ot = function(FF, jF, pF) {
        return Object.keys(FF).reduce((function(HF, oF) {
          var vF = FF[oF].stackedData.reduce((function(FF, HF) {
            var oF = HF.slice(jF, pF + 1).reduce((function(FF, jF) {
              return [Xv()(jF.concat([FF[0]]).filter(RW.A)), Ov()(jF.concat([FF[1]]).filter(RW.A))]
            }), [1 / 0, -1 / 0]);
            return [Math.min(FF[0], oF[0]), Math.max(FF[1], oF[1])]
          }), [1 / 0, -1 / 0]);
          return [Math.min(vF[0], HF[0]), Math.max(vF[1], HF[1])]
        }), [1 / 0, -1 / 0]).map((function(FF) {
          return FF === 1 / 0 || FF === -1 / 0 ? 0 : FF
        }))
      },
      vt = /^dataMin[\s]*-[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,
      Wt = /^dataMax[\s]*\+[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,
      tt = function(FF, jF, pF) {
        if (Mv()(FF)) return FF(jF, pF);
        if (!Array.isArray(FF)) return jF;
        var HF = [];
        if ((0, RW.A)(FF[0])) HF[0] = pF ? FF[0] : Math.min(FF[0], jF[0]);
        else if (vt.test(FF[0])) {
          var oF = +vt.exec(FF[0])[1];
          HF[0] = jF[0] - oF
        } else Mv()(FF[0]) ? HF[0] = FF[0](jF[0]) : HF[0] = jF[0];
        if ((0, RW.A)(FF[1])) HF[1] = pF ? FF[1] : Math.max(FF[1], jF[1]);
        else if (Wt.test(FF[1])) {
          var vF = +Wt.exec(FF[1])[1];
          HF[1] = jF[1] + vF
        } else Mv()(FF[1]) ? HF[1] = FF[1](jF[1]) : HF[1] = jF[1];
        return HF
      },
      Kt = function(FF, jF, pF) {
        if (FF && FF.scale && FF.scale.bandwidth) {
          var HF = FF.scale.bandwidth();
          if (!pF || HF > 0) return HF
        }
        if (FF && jF && jF.length >= 2) {
          for (var oF = Gv()(jF, (function(FF) {
              return FF.coordinate
            })), vF = 1 / 0, WF = 1, tF = oF.length; WF < tF; WF++) {
            var KF = oF[WF],
              zF = oF[WF - 1];
            vF = Math.min((KF.coordinate || 0) - (zF.coordinate || 0), vF)
          }
          return vF === 1 / 0 ? 0 : vF
        }
        return pF ? void 0 : 0
      },
      zt = function(FF, jF, pF) {
        return FF && FF.length ? Uv()(FF, fv()(pF, "type.defaultProps.domain")) ? jF : FF : jF
      },
      Ct = function(FF, jF) {
        var pF = FF.type.defaultProps ? QW(QW({}, FF.type.defaultProps), FF.props) : FF.props,
          HF = pF.dataKey,
          oF = pF.name,
          vF = pF.unit,
          WF = pF.formatter,
          tF = pF.tooltipType,
          KF = pF.chartType,
          zF = pF.hide;
        return QW(QW({}, (0, DW.b)(FF, !1)), {}, {
          dataKey: HF,
          unit: vF,
          formatter: WF,
          name: oF || HF,
          color: LW(FF),
          value: IW(jF, HF),
          type: tF,
          payload: jF,
          chartType: KF,
          hide: zF
        })
      }
  },
  7407: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => gF,
      e: () => qF
    });
    var HF = pF(7269);

    function oF(FF) {
      return oF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, oF(FF)
    }

    function vF(FF, jF) {
      var pF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var HF = Object.getOwnPropertySymbols(FF);
        jF && (HF = HF.filter((function(jF) {
          return Object.getOwnPropertyDescriptor(FF, jF).enumerable
        }))), pF.push.apply(pF, HF)
      }
      return pF
    }

    function WF(FF) {
      for (var jF = 1; jF < arguments.length; jF++) {
        var pF = null != arguments[jF] ? arguments[jF] : {};
        jF % 2 ? vF(Object(pF), !0).forEach((function(jF) {
          tF(FF, jF, pF[jF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(pF)) : vF(Object(pF)).forEach((function(jF) {
          Object.defineProperty(FF, jF, Object.getOwnPropertyDescriptor(pF, jF))
        }))
      }
      return FF
    }

    function tF(FF, jF, pF) {
      return (jF = function(FF) {
        var jF = function(FF, jF) {
          if ("object" != oF(FF) || !FF) return FF;
          var pF = FF[Symbol.toPrimitive];
          if (void 0 !== pF) {
            var HF = pF.call(FF, jF || "default");
            if ("object" != oF(HF)) return HF;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === jF ? String : Number)(FF)
        }(FF, "string");
        return "symbol" == oF(jF) ? jF : jF + ""
      }(jF)) in FF ? Object.defineProperty(FF, jF, {
        value: pF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[jF] = pF, FF
    }
    var KF = {
        widthCache: {},
        cacheCount: 0
      },
      zF = {
        position: "absolute",
        top: "-20000px",
        left: 0,
        padding: 0,
        margin: 0,
        border: "none",
        whiteSpace: "pre"
      },
      CF = "recharts_measurement_span";
    var qF = function(FF) {
        var jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (void 0 === FF || null === FF || HF.e.isSsr) return {
          width: 0,
          height: 0
        };
        var pF = function(FF) {
            var jF = WF({}, FF);
            return Object.keys(jF).forEach((function(FF) {
              jF[FF] || delete jF[FF]
            })), jF
          }(jF),
          oF = JSON.stringify({
            text: FF,
            copyStyle: pF
          });
        if (KF.widthCache[oF]) return KF.widthCache[oF];
        try {
          var vF = document.getElementById(CF);
          vF || ((vF = document.createElement("span")).setAttribute("id", CF), vF.setAttribute("aria-hidden", "true"), document.body.appendChild(vF));
          var tF = WF(WF({}, zF), pF);
          Object.assign(vF.style, tF), vF.textContent = "".concat(FF);
          var qF = vF.getBoundingClientRect(),
            gF = {
              width: qF.width,
              height: qF.height
            };
          return KF.widthCache[oF] = gF, ++KF.cacheCount > 2e3 && (KF.cacheCount = 0, KF.widthCache = {}), gF
        } catch (iF) {
          return {
            width: 0,
            height: 0
          }
        }
      },
      gF = function(FF) {
        return {
          top: FF.top + window.scrollY - document.documentElement.clientTop,
          left: FF.left + window.scrollX - document.documentElement.clientLeft
        }
      }
  },
  6436: (FF, jF, pF) => {
    pF.d(jF, {
      A: () => sF,
      E: () => lF,
      G: () => iF,
      J: () => RF,
      e: () => QF,
      h: () => YF,
      l: () => hF,
      o: () => XF,
      r: () => DF,
      s: () => bF,
      u: () => OF,
      w: () => ZF,
      z: () => yF
    });
    var HF = pF(6439),
      oF = pF.n(HF),
      vF = pF(6449),
      WF = pF.n(vF),
      tF = pF(6456),
      KF = pF.n(tF),
      zF = pF(6454),
      CF = pF.n(zF),
      qF = pF(6710),
      gF = pF.n(qF),
      iF = function(FF) {
        return 0 === FF ? 0 : FF > 0 ? 1 : -1
      },
      lF = function(FF) {
        return oF()(FF) && FF.indexOf("%") === FF.length - 1
      },
      sF = function(FF) {
        return CF()(FF) && !WF()(FF)
      },
      ZF = function(FF) {
        return gF()(FF)
      },
      yF = function(FF) {
        return sF(FF) || oF()(FF)
      },
      JF = 0,
      RF = function(FF) {
        var jF = ++JF;
        return "".concat(FF || "").concat(jF)
      },
      DF = function(FF, jF) {
        var pF, HF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          vF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (!sF(FF) && !oF()(FF)) return HF;
        if (lF(FF)) {
          var tF = FF.indexOf("%");
          pF = jF * parseFloat(FF.slice(0, tF)) / 100
        } else pF = +FF;
        return WF()(pF) && (pF = HF), vF && pF > jF && (pF = jF), pF
      },
      hF = function(FF) {
        if (!FF) return null;
        var jF = Object.keys(FF);
        return jF && jF.length ? FF[jF[0]] : null
      },
      bF = function(FF) {
        if (!Array.isArray(FF)) return !1;
        for (var jF = FF.length, pF = {}, HF = 0; HF < jF; HF++) {
          if (pF[FF[HF]]) return !0;
          pF[FF[HF]] = !0
        }
        return !1
      },
      OF = function(FF, jF) {
        return sF(FF) && sF(jF) ? function(pF) {
          return FF + pF * (jF - FF)
        } : function() {
          return jF
        }
      };

    function YF(FF, jF, pF) {
      return FF && FF.length ? FF.find((function(FF) {
        return FF && ("function" === typeof jF ? jF(FF) : KF()(FF, jF)) === pF
      })) : null
    }
    var XF = function(FF) {
        if (!FF || !FF.length) return null;
        for (var jF = FF.length, pF = 0, HF = 0, oF = 0, vF = 0, WF = 1 / 0, tF = -1 / 0, KF = 0, zF = 0, CF = 0; CF < jF; CF++) pF += KF = FF[CF].cx || 0, HF += zF = FF[CF].cy || 0, oF += KF * zF, vF += KF * KF, WF = Math.min(WF, KF), tF = Math.max(tF, KF);
        var qF = jF * vF !== pF * pF ? (jF * oF - pF * HF) / (jF * vF - pF * pF) : 0;
        return {
          xmin: WF,
          xmax: tF,
          a: qF,
          b: (HF - qF * pF) / jF
        }
      },
      QF = function(FF, jF) {
        return sF(FF) && sF(jF) ? FF - jF : oF()(FF) && oF()(jF) ? FF.localeCompare(jF) : FF instanceof Date && jF instanceof Date ? FF.getTime() - jF.getTime() : String(FF).localeCompare(String(jF))
      }
  },
  7269: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => HF
    });
    var HF = {
      isSsr: !("undefined" !== typeof window && window.document && window.document.createElement && window.setTimeout),
      get: function(FF) {
        return HF[FF]
      },
      set: function(FF, jF) {
        if ("string" === typeof FF) HF[FF] = jF;
        else {
          var pF = Object.keys(FF);
          pF && pF.length && pF.forEach((function(jF) {
            HF[jF] = FF[jF]
          }))
        }
      }
    }
  },
  7508: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => HF
    });
    var HF = function(FF, jF) {
      var pF = FF.alwaysShow,
        HF = FF.ifOverflow;
      return pF && (HF = "extendDomain"), HF === jF
    }
  },
  6718: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => HF
    });
    var HF = function(FF, jF) {
      for (var pF = arguments.length, HF = new Array(pF > 2 ? pF - 2 : 0), oF = 2; oF < pF; oF++) HF[oF - 2] = arguments[oF]
    }
  },
  7499: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => tF,
      e: () => gF,
      h: () => zF
    });
    pF(6710), pF(51), pF(6535);

    function HF(FF) {
      return HF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, HF(FF)
    }

    function oF(FF, jF) {
      var pF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var HF = Object.getOwnPropertySymbols(FF);
        jF && (HF = HF.filter((function(jF) {
          return Object.getOwnPropertyDescriptor(FF, jF).enumerable
        }))), pF.push.apply(pF, HF)
      }
      return pF
    }

    function vF(FF) {
      for (var jF = 1; jF < arguments.length; jF++) {
        var pF = null != arguments[jF] ? arguments[jF] : {};
        jF % 2 ? oF(Object(pF), !0).forEach((function(jF) {
          WF(FF, jF, pF[jF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(pF)) : oF(Object(pF)).forEach((function(jF) {
          Object.defineProperty(FF, jF, Object.getOwnPropertyDescriptor(pF, jF))
        }))
      }
      return FF
    }

    function WF(FF, jF, pF) {
      return (jF = function(FF) {
        var jF = function(FF, jF) {
          if ("object" != HF(FF) || !FF) return FF;
          var pF = FF[Symbol.toPrimitive];
          if (void 0 !== pF) {
            var oF = pF.call(FF, jF || "default");
            if ("object" != HF(oF)) return oF;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === jF ? String : Number)(FF)
        }(FF, "string");
        return "symbol" == HF(jF) ? jF : jF + ""
      }(jF)) in FF ? Object.defineProperty(FF, jF, {
        value: pF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[jF] = pF, FF
    }
    var tF = Math.PI / 180,
      KF = function(FF) {
        return 180 * FF / Math.PI
      },
      zF = function(FF, jF, pF, HF) {
        return {
          x: FF + Math.cos(-tF * HF) * pF,
          y: jF + Math.sin(-tF * HF) * pF
        }
      },
      CF = function(FF, jF) {
        var pF = FF.x,
          HF = FF.y,
          oF = jF.cx,
          vF = jF.cy,
          WF = function(FF, jF) {
            var pF = FF.x,
              HF = FF.y,
              oF = jF.x,
              vF = jF.y;
            return Math.sqrt(Math.pow(pF - oF, 2) + Math.pow(HF - vF, 2))
          }({
            x: pF,
            y: HF
          }, {
            x: oF,
            y: vF
          });
        if (WF <= 0) return {
          radius: WF
        };
        var tF = (pF - oF) / WF,
          zF = Math.acos(tF);
        return HF > vF && (zF = 2 * Math.PI - zF), {
          radius: WF,
          angle: KF(zF),
          angleInRadian: zF
        }
      },
      qF = function(FF, jF) {
        var pF = jF.startAngle,
          HF = jF.endAngle,
          oF = Math.floor(pF / 360),
          vF = Math.floor(HF / 360);
        return FF + 360 * Math.min(oF, vF)
      },
      gF = function(FF, jF) {
        var pF = FF.x,
          HF = FF.y,
          oF = CF({
            x: pF,
            y: HF
          }, jF),
          WF = oF.radius,
          tF = oF.angle,
          KF = jF.innerRadius,
          zF = jF.outerRadius;
        if (WF < KF || WF > zF) return !1;
        if (0 === WF) return !0;
        var gF, iF = function(FF) {
            var jF = FF.startAngle,
              pF = FF.endAngle,
              HF = Math.floor(jF / 360),
              oF = Math.floor(pF / 360),
              vF = Math.min(HF, oF);
            return {
              startAngle: jF - 360 * vF,
              endAngle: pF - 360 * vF
            }
          }(jF),
          lF = iF.startAngle,
          sF = iF.endAngle,
          ZF = tF;
        if (lF <= sF) {
          for (; ZF > sF;) ZF -= 360;
          for (; ZF < lF;) ZF += 360;
          gF = ZF >= lF && ZF <= sF
        } else {
          for (; ZF > lF;) ZF -= 360;
          for (; ZF < sF;) ZF += 360;
          gF = ZF >= sF && ZF <= lF
        }
        return gF ? vF(vF({}, jF), {}, {
          radius: WF,
          angle: qF(ZF, jF)
        }) : null
      }
  },
  6723: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => fF,
      f: () => mF,
      h: () => IF,
      l: () => OF,
      n: () => dF,
      o: () => xF,
      p: () => aF,
      r: () => nF,
      u: () => EF,
      w: () => MF
    });
    var HF = pF(6456),
      oF = pF.n(HF),
      vF = pF(6710),
      WF = pF.n(vF),
      tF = pF(6439),
      KF = pF.n(tF),
      zF = pF(6535),
      CF = pF.n(zF),
      qF = pF(6375),
      gF = pF.n(qF),
      iF = pF(51),
      lF = pF(6731),
      sF = pF(6436),
      ZF = pF(6748),
      yF = pF(6752),
      JF = ["children"],
      RF = ["children"];

    function DF(FF, jF) {
      if (null == FF) return {};
      var pF, HF, oF = function(FF, jF) {
        if (null == FF) return {};
        var pF = {};
        for (var HF in FF)
          if (Object.prototype.hasOwnProperty.call(FF, HF)) {
            if (jF.indexOf(HF) >= 0) continue;
            pF[HF] = FF[HF]
          } return pF
      }(FF, jF);
      if (Object.getOwnPropertySymbols) {
        var vF = Object.getOwnPropertySymbols(FF);
        for (HF = 0; HF < vF.length; HF++) pF = vF[HF], jF.indexOf(pF) >= 0 || Object.prototype.propertyIsEnumerable.call(FF, pF) && (oF[pF] = FF[pF])
      }
      return oF
    }

    function hF(FF) {
      return hF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, hF(FF)
    }
    var bF = {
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
      OF = function(FF) {
        return "string" === typeof FF ? FF : FF ? FF.displayName || FF.name || "Component" : ""
      },
      YF = null,
      XF = null,
      QF = function FF(jF) {
        if (jF === YF && Array.isArray(XF)) return XF;
        var pF = [];
        return iF.Children.forEach(jF, (function(jF) {
          WF()(jF) || ((0, lF.isFragment)(jF) ? pF = pF.concat(FF(jF.props.children)) : pF.push(jF))
        })), XF = pF, YF = jF, pF
      };

    function mF(FF, jF) {
      var pF = [],
        HF = [];
      return HF = Array.isArray(jF) ? jF.map((function(FF) {
        return OF(FF)
      })) : [OF(jF)], QF(FF).forEach((function(FF) {
        var jF = oF()(FF, "type.displayName") || oF()(FF, "type.name"); - 1 !== HF.indexOf(jF) && pF.push(FF)
      })), pF
    }

    function IF(FF, jF) {
      var pF = mF(FF, jF);
      return pF && pF[0]
    }
    var MF = function(FF) {
        if (!FF || !FF.props) return !1;
        var jF = FF.props,
          pF = jF.width,
          HF = jF.height;
        return !(!(0, sF.A)(pF) || pF <= 0 || !(0, sF.A)(HF) || HF <= 0)
      },
      TF = ["a", "altGlyph", "altGlyphDef", "altGlyphItem", "animate", "animateColor", "animateMotion", "animateTransform", "circle", "clipPath", "color-profile", "cursor", "defs", "desc", "ellipse", "feBlend", "feColormatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence", "filter", "font", "font-face", "font-face-format", "font-face-name", "font-face-url", "foreignObject", "g", "glyph", "glyphRef", "hkern", "image", "line", "lineGradient", "marker", "mask", "metadata", "missing-glyph", "mpath", "path", "pattern", "polygon", "polyline", "radialGradient", "rect", "script", "set", "stop", "style", "svg", "switch", "symbol", "text", "textPath", "title", "tref", "tspan", "use", "view", "vkern"],
      LF = function(FF) {
        return FF && FF.type && KF()(FF.type) && TF.indexOf(FF.type) >= 0
      },
      xF = function(FF) {
        return FF && "object" === hF(FF) && "clipDot" in FF
      },
      fF = function(FF, jF, pF) {
        if (!FF || "function" === typeof FF || "boolean" === typeof FF) return null;
        var HF = FF;
        if ((0, iF.isValidElement)(FF) && (HF = FF.props), !gF()(HF)) return null;
        var oF = {};
        return Object.keys(HF).forEach((function(FF) {
          var vF;
          (function(FF, jF, pF, HF) {
            var oF, vF = null !== (oF = null === yF.f || void 0 === yF.f ? void 0 : yF.f[HF]) && void 0 !== oF ? oF : [];
            return jF.startsWith("data-") || !CF()(FF) && (HF && vF.includes(jF) || yF.i.includes(jF)) || pF && yF.c.includes(jF)
          })(null === (vF = HF) || void 0 === vF ? void 0 : vF[FF], FF, jF, pF) && (oF[FF] = HF[FF])
        })), oF
      },
      aF = function FF(jF, pF) {
        if (jF === pF) return !0;
        var HF = iF.Children.count(jF);
        if (HF !== iF.Children.count(pF)) return !1;
        if (0 === HF) return !0;
        if (1 === HF) return VF(Array.isArray(jF) ? jF[0] : jF, Array.isArray(pF) ? pF[0] : pF);
        for (var oF = 0; oF < HF; oF++) {
          var vF = jF[oF],
            WF = pF[oF];
          if (Array.isArray(vF) || Array.isArray(WF)) {
            if (!FF(vF, WF)) return !1
          } else if (!VF(vF, WF)) return !1
        }
        return !0
      },
      VF = function(FF, jF) {
        if (WF()(FF) && WF()(jF)) return !0;
        if (!WF()(FF) && !WF()(jF)) {
          var pF = FF.props || {},
            HF = pF.children,
            oF = DF(pF, JF),
            vF = jF.props || {},
            tF = vF.children,
            KF = DF(vF, RF);
          return HF && tF ? (0, ZF.d)(oF, KF) && aF(HF, tF) : !HF && !tF && (0, ZF.d)(oF, KF)
        }
        return !1
      },
      EF = function(FF, jF) {
        var pF = [],
          HF = {};
        return QF(FF).forEach((function(FF, oF) {
          if (LF(FF)) pF.push(FF);
          else if (FF) {
            var vF = OF(FF.type),
              WF = jF[vF] || {},
              tF = WF.handler,
              KF = WF.once;
            if (tF && (!KF || !HF[vF])) {
              var zF = tF(FF, vF, oF);
              pF.push(zF), HF[vF] = !0
            }
          }
        })), pF
      },
      dF = function(FF) {
        var jF = FF && FF.type;
        return jF && bF[jF] ? bF[jF] : null
      },
      nF = function(FF, jF) {
        return QF(jF).indexOf(FF)
      }
  },
  6748: (FF, jF, pF) => {
    function HF(FF, jF) {
      for (var pF in FF)
        if ({}.hasOwnProperty.call(FF, pF) && (!{}.hasOwnProperty.call(jF, pF) || FF[pF] !== jF[pF])) return !1;
      for (var HF in jF)
        if ({}.hasOwnProperty.call(jF, HF) && !{}.hasOwnProperty.call(FF, HF)) return !1;
      return !0
    }
    pF.d(jF, {
      d: () => HF
    })
  },
  7479: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => CF
    });
    var HF = pF(7322),
      oF = pF(7416),
      vF = pF(6723);

    function WF(FF) {
      return WF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, WF(FF)
    }

    function tF(FF, jF) {
      var pF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var HF = Object.getOwnPropertySymbols(FF);
        jF && (HF = HF.filter((function(jF) {
          return Object.getOwnPropertyDescriptor(FF, jF).enumerable
        }))), pF.push.apply(pF, HF)
      }
      return pF
    }

    function KF(FF) {
      for (var jF = 1; jF < arguments.length; jF++) {
        var pF = null != arguments[jF] ? arguments[jF] : {};
        jF % 2 ? tF(Object(pF), !0).forEach((function(jF) {
          zF(FF, jF, pF[jF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(pF)) : tF(Object(pF)).forEach((function(jF) {
          Object.defineProperty(FF, jF, Object.getOwnPropertyDescriptor(pF, jF))
        }))
      }
      return FF
    }

    function zF(FF, jF, pF) {
      return (jF = function(FF) {
        var jF = function(FF, jF) {
          if ("object" != WF(FF) || !FF) return FF;
          var pF = FF[Symbol.toPrimitive];
          if (void 0 !== pF) {
            var HF = pF.call(FF, jF || "default");
            if ("object" != WF(HF)) return HF;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === jF ? String : Number)(FF)
        }(FF, "string");
        return "symbol" == WF(jF) ? jF : jF + ""
      }(jF)) in FF ? Object.defineProperty(FF, jF, {
        value: pF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[jF] = pF, FF
    }
    var CF = function(FF) {
      var jF = FF.children,
        pF = FF.formattedGraphicalItems,
        WF = FF.legendWidth,
        tF = FF.legendContent,
        zF = (0, vF.h)(jF, HF.c);
      if (!zF) return null;
      var CF, qF = HF.c.defaultProps,
        gF = void 0 !== qF ? KF(KF({}, qF), zF.props) : {};
      return CF = zF.props && zF.props.payload ? zF.props && zF.props.payload : "children" === tF ? (pF || []).reduce((function(FF, jF) {
        var pF = jF.item,
          HF = jF.props,
          oF = HF.sectors || HF.data || [];
        return FF.concat(oF.map((function(FF) {
          return {
            type: zF.props.iconType || pF.props.legendType,
            value: FF.name,
            color: FF.fill,
            payload: FF
          }
        })))
      }), []) : (pF || []).map((function(FF) {
        var jF = FF.item,
          pF = jF.type.defaultProps,
          HF = void 0 !== pF ? KF(KF({}, pF), jF.props) : {},
          vF = HF.dataKey,
          WF = HF.name,
          tF = HF.legendType;
        return {
          inactive: HF.hide,
          dataKey: vF,
          type: gF.iconType || tF || "square",
          color: (0, oF.P)(jF),
          value: WF || vF,
          payload: HF
        }
      })), KF(KF(KF({}, gF), HF.c.getWithHeight(zF, WF)), {}, {
        payload: CF,
        item: zF
      })
    }
  },
  7274: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => tF
    });
    var HF = pF(7279),
      oF = pF.n(HF),
      vF = pF(6535),
      WF = pF.n(vF);

    function tF(FF, jF, pF) {
      return !0 === jF ? oF()(FF, pF) : WF()(jF) ? oF()(FF, jF) : FF
    }
  },
  6752: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => CF,
      f: () => zF,
      i: () => tF,
      j: () => qF,
      n: () => gF
    });
    var HF = pF(51),
      oF = pF(6375),
      vF = pF.n(oF);

    function WF(FF) {
      return WF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, WF(FF)
    }
    var tF = ["aria-activedescendant", "aria-atomic", "aria-autocomplete", "aria-busy", "aria-checked", "aria-colcount", "aria-colindex", "aria-colspan", "aria-controls", "aria-current", "aria-describedby", "aria-details", "aria-disabled", "aria-errormessage", "aria-expanded", "aria-flowto", "aria-haspopup", "aria-hidden", "aria-invalid", "aria-keyshortcuts", "aria-label", "aria-labelledby", "aria-level", "aria-live", "aria-modal", "aria-multiline", "aria-multiselectable", "aria-orientation", "aria-owns", "aria-placeholder", "aria-posinset", "aria-pressed", "aria-readonly", "aria-relevant", "aria-required", "aria-roledescription", "aria-rowcount", "aria-rowindex", "aria-rowspan", "aria-selected", "aria-setsize", "aria-sort", "aria-valuemax", "aria-valuemin", "aria-valuenow", "aria-valuetext", "className", "color", "height", "id", "lang", "max", "media", "method", "min", "name", "style", "target", "width", "role", "tabIndex", "accentHeight", "accumulate", "additive", "alignmentBaseline", "allowReorder", "alphabetic", "amplitude", "arabicForm", "ascent", "attributeName", "attributeType", "autoReverse", "azimuth", "baseFrequency", "baselineShift", "baseProfile", "bbox", "Dq", "bias", "by", "calcMode", "capHeight", "clip", "clipPath", "clipPathUnits", "clipRule", "colorInterpolation", "colorInterpolationFilters", "colorProfile", "colorRendering", "contentScriptType", "contentStyleType", "cursor", "cx", "cy", "d", "decelerate", "descent", "diffuseConstant", "direction", "display", "divisor", "dominantBaseline", "dur", "dx", "dy", "edgeMode", "elevation", "enableBackground", "end", "exponent", "externalResourcesRequired", "fill", "fillOpacity", "fillRule", "filter", "filterRes", "filterUnits", "floodColor", "floodOpacity", "focusable", "fontFamily", "fontSize", "fontSizeAdjust", "fontStretch", "fontStyle", "fontVariant", "fontWeight", "format", "from", "fx", "fy", "g1", "g2", "glyphName", "glyphOrientationHorizontal", "glyphOrientationVertical", "glyphRef", "gradientTransform", "gradientUnits", "hanging", "horizAdvX", "horizOriginX", "href", "ideographic", "imageRendering", "in2", "in", "intercept", "k1", "k2", "k3", "k4", "k", "kernelMatrix", "kernelUnitLength", "kerning", "keyPoints", "keySplines", "keyTimes", "lengthAdjust", "letterSpacing", "lightingColor", "limitingConeAngle", "local", "markerEnd", "markerHeight", "markerMid", "markerStart", "markerUnits", "markerWidth", "mask", "maskContentUnits", "maskUnits", "mathematical", "mode", "numOctaves", "offset", "opacity", "operator", "order", "orient", "orientation", "origin", "overflow", "overlinePosition", "overlineThickness", "paintOrder", "panose1", "pathLength", "patternContentUnits", "patternTransform", "patternUnits", "pointerEvents", "pointsAtX", "pointsAtY", "pointsAtZ", "preserveAlpha", "preserveAspectRatio", "primitiveUnits", "r", "radius", "refX", "refY", "renderingIntent", "repeatCount", "repeatDur", "requiredExtensions", "requiredFeatures", "restart", "result", "rotate", "rx", "ry", "seed", "shapeRendering", "slope", "spacing", "specularConstant", "specularExponent", "speed", "spreadMethod", "startOffset", "stdDeviation", "stemh", "stemv", "stitchTiles", "stopColor", "stopOpacity", "strikethroughPosition", "strikethroughThickness", "string", "stroke", "strokeDasharray", "strokeDashoffset", "strokeLinecap", "strokeLinejoin", "strokeMiterlimit", "strokeOpacity", "strokeWidth", "surfaceScale", "systemLanguage", "tableValues", "targetX", "targetY", "textAnchor", "textDecoration", "textLength", "textRendering", "to", "transform", "u1", "u2", "underlinePosition", "underlineThickness", "unicode", "unicodeBidi", "unicodeRange", "unitsPerEm", "vAlphabetic", "values", "vectorEffect", "version", "vertAdvY", "vertOriginX", "vertOriginY", "vHanging", "vIdeographic", "viewTarget", "visibility", "vMathematical", "widths", "wordSpacing", "writingMode", "x1", "x2", "x", "xChannelSelector", "xHeight", "xlinkActuate", "xlinkArcrole", "xlinkHref", "xlinkRole", "xlinkShow", "xlinkTitle", "xlinkType", "xmlBase", "xmlLang", "xmlns", "xmlnsXlink", "xmlSpace", "y1", "y2", "y", "yChannelSelector", "z", "zoomAndPan", "ref", "key", "angle"],
      KF = ["points", "pathLength"],
      zF = {
        svg: ["viewBox", "children"],
        polygon: KF,
        polyline: KF
      },
      CF = ["dangerouslySetInnerHTML", "onCopy", "onCopyCapture", "onCut", "onCutCapture", "onPaste", "onPasteCapture", "onCompositionEnd", "onCompositionEndCapture", "onCompositionStart", "onCompositionStartCapture", "onCompositionUpdate", "onCompositionUpdateCapture", "onFocus", "onFocusCapture", "onBlur", "onBlurCapture", "onChange", "onChangeCapture", "onBeforeInput", "onBeforeInputCapture", "onInput", "onInputCapture", "onReset", "onResetCapture", "onSubmit", "onSubmitCapture", "onInvalid", "onInvalidCapture", "onLoad", "onLoadCapture", "onError", "onErrorCapture", "onKeyDown", "onKeyDownCapture", "onKeyPress", "onKeyPressCapture", "onKeyUp", "onKeyUpCapture", "onAbort", "onAbortCapture", "onCanPlay", "onCanPlayCapture", "onCanPlayThrough", "onCanPlayThroughCapture", "onDurationChange", "onDurationChangeCapture", "onEmptied", "onEmptiedCapture", "onEncrypted", "onEncryptedCapture", "onEnded", "onEndedCapture", "onLoadedData", "onLoadedDataCapture", "onLoadedMetadata", "onLoadedMetadataCapture", "onLoadStart", "onLoadStartCapture", "onPause", "onPauseCapture", "onPlay", "onPlayCapture", "onPlaying", "onPlayingCapture", "onProgress", "onProgressCapture", "onRateChange", "onRateChangeCapture", "onSeeked", "onSeekedCapture", "onSeeking", "onSeekingCapture", "onStalled", "onStalledCapture", "onSuspend", "onSuspendCapture", "onTimeUpdate", "onTimeUpdateCapture", "onVolumeChange", "onVolumeChangeCapture", "onWaiting", "onWaitingCapture", "onAuxClick", "onAuxClickCapture", "onClick", "onClickCapture", "onContextMenu", "onContextMenuCapture", "onDoubleClick", "onDoubleClickCapture", "onDrag", "onDragCapture", "onDragEnd", "onDragEndCapture", "onDragEnter", "onDragEnterCapture", "onDragExit", "onDragExitCapture", "onDragLeave", "onDragLeaveCapture", "onDragOver", "onDragOverCapture", "onDragStart", "onDragStartCapture", "onDrop", "onDropCapture", "onMouseDown", "onMouseDownCapture", "onMouseEnter", "onMouseLeave", "onMouseMove", "onMouseMoveCapture", "onMouseOut", "onMouseOutCapture", "onMouseOver", "onMouseOverCapture", "onMouseUp", "onMouseUpCapture", "onSelect", "onSelectCapture", "onTouchCancel", "onTouchCancelCapture", "onTouchEnd", "onTouchEndCapture", "onTouchMove", "onTouchMoveCapture", "onTouchStart", "onTouchStartCapture", "onPointerDown", "onPointerDownCapture", "onPointerMove", "onPointerMoveCapture", "onPointerUp", "onPointerUpCapture", "onPointerCancel", "onPointerCancelCapture", "onPointerEnter", "onPointerEnterCapture", "onPointerLeave", "onPointerLeaveCapture", "onPointerOver", "onPointerOverCapture", "onPointerOut", "onPointerOutCapture", "onGotPointerCapture", "onGotPointerCaptureCapture", "onLostPointerCapture", "onLostPointerCaptureCapture", "onScroll", "onScrollCapture", "onWheel", "onWheelCapture", "onAnimationStart", "onAnimationStartCapture", "onAnimationEnd", "onAnimationEndCapture", "onAnimationIteration", "onAnimationIterationCapture", "onTransitionEnd", "onTransitionEndCapture"],
      qF = function(FF, jF) {
        if (!FF || "function" === typeof FF || "boolean" === typeof FF) return null;
        var pF = FF;
        if ((0, HF.isValidElement)(FF) && (pF = FF.props), !vF()(pF)) return null;
        var oF = {};
        return Object.keys(pF).forEach((function(FF) {
          CF.includes(FF) && (oF[FF] = jF || function(jF) {
            return pF[FF](pF, jF)
          })
        })), oF
      },
      gF = function(FF, jF, pF) {
        if (!vF()(FF) || "object" !== WF(FF)) return null;
        var HF = null;
        return Object.keys(FF).forEach((function(oF) {
          var vF = FF[oF];
          CF.includes(oF) && "function" === typeof vF && (HF || (HF = {}), HF[oF] = function(FF, jF, pF) {
            return function(HF) {
              return FF(jF, pF, HF), null
            }
          }(vF, jF, pF))
        })), HF
      }
  },
  6739: (FF, jF) => {
    var pF, HF = Symbol.for("react.element"),
      oF = Symbol.for("react.portal"),
      vF = Symbol.for("react.fragment"),
      WF = Symbol.for("react.strict_mode"),
      tF = Symbol.for("react.profiler"),
      KF = Symbol.for("react.provider"),
      zF = Symbol.for("react.context"),
      CF = Symbol.for("react.server_context"),
      qF = Symbol.for("react.forward_ref"),
      gF = Symbol.for("react.suspense"),
      iF = Symbol.for("react.suspense_list"),
      lF = Symbol.for("react.memo"),
      sF = Symbol.for("react.lazy"),
      ZF = Symbol.for("react.offscreen");

    function yF(FF) {
      if ("object" === typeof FF && null !== FF) {
        var jF = FF.$$typeof;
        switch (jF) {
          case HF:
            switch (FF = FF.type) {
              case vF:
              case tF:
              case WF:
              case gF:
              case iF:
                return FF;
              default:
                switch (FF = FF && FF.$$typeof) {
                  case CF:
                  case zF:
                  case qF:
                  case sF:
                  case lF:
                  case KF:
                    return FF;
                  default:
                    return jF
                }
            }
          case oF:
            return jF
        }
      }
    }
    pF = Symbol.for("react.module.reference"), jF.isFragment = function(FF) {
      return yF(FF) === vF
    }
  },
  6731: (FF, jF, pF) => {
    FF.exports = pF(6739)
  },
  6358: (FF, jF, pF) => {
    function HF(FF) {
      var jF, pF, oF = "";
      if ("string" == typeof FF || "number" == typeof FF) oF += FF;
      else if ("object" == typeof FF)
        if (Array.isArray(FF)) {
          var vF = FF.length;
          for (jF = 0; jF < vF; jF++) FF[jF] && (pF = HF(FF[jF])) && (oF && (oF += " "), oF += pF)
        } else
          for (pF in FF) FF[pF] && (oF && (oF += " "), oF += pF);
      return oF
    }
    pF.d(jF, {
      e: () => oF
    });
    const oF = function() {
      for (var FF, jF, pF = 0, oF = "", vF = arguments.length; pF < vF; pF++)(FF = arguments[pF]) && (jF = HF(FF)) && (oF && (oF += " "), oF += jF);
      return oF
    }
  },
  7424: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => vF,
      g: () => tF
    });
    var HF = pF(7426),
      oF = pF(7430);

    function vF() {
      var FF, jF, pF = (0, oF.c)().unknown(void 0),
        WF = pF.domain,
        tF = pF.range,
        KF = 0,
        zF = 1,
        CF = !1,
        qF = 0,
        gF = 0,
        iF = .5;

      function lF() {
        var pF = WF().length,
          HF = zF < KF,
          oF = HF ? zF : KF,
          vF = HF ? KF : zF;
        FF = (vF - oF) / Math.max(1, pF - qF + 2 * gF), CF && (FF = Math.floor(FF)), oF += (vF - oF - FF * (pF - qF)) * iF, jF = FF * (1 - qF), CF && (oF = Math.round(oF), jF = Math.round(jF));
        var lF = function(FF, jF, pF) {
          FF = +FF, jF = +jF, pF = (oF = arguments.length) < 2 ? (jF = FF, FF = 0, 1) : oF < 3 ? 1 : +pF;
          for (var HF = -1, oF = 0 | Math.max(0, Math.ceil((jF - FF) / pF)), vF = new Array(oF); ++HF < oF;) vF[HF] = FF + HF * pF;
          return vF
        }(pF).map((function(jF) {
          return oF + FF * jF
        }));
        return tF(HF ? lF.reverse() : lF)
      }
      return delete pF.unknown, pF.domain = function(FF) {
        return arguments.length ? (WF(FF), lF()) : WF()
      }, pF.range = function(FF) {
        return arguments.length ? ([KF, zF] = FF, KF = +KF, zF = +zF, lF()) : [KF, zF]
      }, pF.rangeRound = function(FF) {
        return [KF, zF] = FF, KF = +KF, zF = +zF, CF = !0, lF()
      }, pF.bandwidth = function() {
        return jF
      }, pF.step = function() {
        return FF
      }, pF.round = function(FF) {
        return arguments.length ? (CF = !!FF, lF()) : CF
      }, pF.padding = function(FF) {
        return arguments.length ? (qF = Math.min(1, gF = +FF), lF()) : qF
      }, pF.paddingInner = function(FF) {
        return arguments.length ? (qF = Math.min(1, FF), lF()) : qF
      }, pF.paddingOuter = function(FF) {
        return arguments.length ? (gF = +FF, lF()) : gF
      }, pF.align = function(FF) {
        return arguments.length ? (iF = Math.max(0, Math.min(1, FF)), lF()) : iF
      }, pF.copy = function() {
        return vF(WF(), [KF, zF]).round(CF).paddingInner(qF).paddingOuter(gF).align(iF)
      }, HF.i.apply(lF(), arguments)
    }

    function WF(FF) {
      var jF = FF.copy;
      return FF.padding = FF.paddingOuter, delete FF.paddingInner, delete FF.paddingOuter, FF.copy = function() {
        return WF(jF())
      }, FF
    }

    function tF() {
      return WF(vF.apply(null, arguments).paddingInner(1))
    }
  },
  7426: (FF, jF, pF) => {
    function HF(FF, jF) {
      switch (arguments.length) {
        case 0:
          break;
        case 1:
          this.range(FF);
          break;
        default:
          this.range(jF).domain(FF)
      }
      return this
    }

    function oF(FF, jF) {
      switch (arguments.length) {
        case 0:
          break;
        case 1:
          "function" === typeof FF ? this.interpolator(FF) : this.range(FF);
          break;
        default:
          this.domain(FF), "function" === typeof jF ? this.interpolator(jF) : this.range(jF)
      }
      return this
    }
    pF.d(jF, {
      e: () => oF,
      i: () => HF
    })
  },
  7430: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => CF,
      d: () => zF
    });
    class HF extends Map {
      constructor(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tF;
        if (super(), Object.defineProperties(this, {
            _intern: {
              value: new Map
            },
            _key: {
              value: jF
            }
          }), null != FF)
          for (const [pF, HF] of FF) this.set(pF, HF)
      }
      get(FF) {
        return super.get(oF(this, FF))
      }
      has(FF) {
        return super.has(oF(this, FF))
      }
      set(FF, jF) {
        return super.set(vF(this, FF), jF)
      }
      delete(FF) {
        return super.delete(WF(this, FF))
      }
    }
    Set;

    function oF(FF, jF) {
      let {
        _intern: pF,
        _key: HF
      } = FF;
      const oF = HF(jF);
      return pF.has(oF) ? pF.get(oF) : jF
    }

    function vF(FF, jF) {
      let {
        _intern: pF,
        _key: HF
      } = FF;
      const oF = HF(jF);
      return pF.has(oF) ? pF.get(oF) : (pF.set(oF, jF), jF)
    }

    function WF(FF, jF) {
      let {
        _intern: pF,
        _key: HF
      } = FF;
      const oF = HF(jF);
      return pF.has(oF) && (jF = pF.get(oF), pF.delete(oF)), jF
    }

    function tF(FF) {
      return null !== FF && "object" === typeof FF ? FF.valueOf() : FF
    }
    var KF = pF(7426);
    const zF = Symbol("implicit");

    function CF() {
      var FF = new HF,
        jF = [],
        pF = [],
        oF = zF;

      function vF(HF) {
        let vF = FF.get(HF);
        if (void 0 === vF) {
          if (oF !== zF) return oF;
          FF.set(HF, vF = jF.push(HF) - 1)
        }
        return pF[vF % pF.length]
      }
      return vF.domain = function(pF) {
        if (!arguments.length) return jF.slice();
        jF = [], FF = new HF;
        for (const HF of pF) FF.has(HF) || FF.set(HF, jF.push(HF) - 1);
        return vF
      }, vF.range = function(FF) {
        return arguments.length ? (pF = Array.from(FF), vF) : pF.slice()
      }, vF.unknown = function(FF) {
        return arguments.length ? (oF = FF, vF) : oF
      }, vF.copy = function() {
        return CF(jF, pF).unknown(oF)
      }, KF.i.apply(vF, arguments), vF
    }
  },
  7488: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => HF
    });
    Array.prototype.slice;

    function HF(FF) {
      return "object" === typeof FF && "length" in FF ? FF : Array.from(FF)
    }
  },
  7380: (FF, jF, pF) => {
    function HF(FF) {
      return function() {
        return FF
      }
    }
    pF.d(jF, {
      d: () => HF
    })
  },
  7385: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => zF
    });
    const HF = Math.PI,
      oF = 2 * HF,
      vF = 1e-6,
      WF = oF - vF;

    function tF(FF) {
      this._ += FF[0];
      for (let jF = 1, pF = FF.length; jF < pF; ++jF) this._ += arguments[jF] + FF[jF]
    }
    class KF {
      constructor(FF) {
        this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == FF ? tF : function(FF) {
          let jF = Math.floor(FF);
          if (!(jF >= 0)) throw new Error(`invalid digits: ${FF}`);
          if (jF > 15) return tF;
          const pF = 10 ** jF;
          return function(FF) {
            this._ += FF[0];
            for (let jF = 1, HF = FF.length; jF < HF; ++jF) this._ += Math.round(arguments[jF] * pF) / pF + FF[jF]
          }
        }(FF)
      }
      moveTo(FF, jF) {
        this._append`M${this._x0=this._x1=+FF},${this._y0=this._y1=+jF}`
      }
      closePath() {
        null !== this._x1 && (this._x1 = this._x0, this._y1 = this._y0, this._append`Z`)
      }
      lineTo(FF, jF) {
        this._append`L${this._x1=+FF},${this._y1=+jF}`
      }
      quadraticCurveTo(FF, jF, pF, HF) {
        this._append`Q${+FF},${+jF},${this._x1=+pF},${this._y1=+HF}`
      }
      bezierCurveTo(FF, jF, pF, HF, oF, vF) {
        this._append`C${+FF},${+jF},${+pF},${+HF},${this._x1=+oF},${this._y1=+vF}`
      }
      arcTo(FF, jF, pF, oF, WF) {
        if (FF = +FF, jF = +jF, pF = +pF, oF = +oF, (WF = +WF) < 0) throw new Error(`negative radius: ${WF}`);
        let tF = this._x1,
          KF = this._y1,
          zF = pF - FF,
          CF = oF - jF,
          qF = tF - FF,
          gF = KF - jF,
          iF = qF * qF + gF * gF;
        if (null === this._x1) this._append`M${this._x1=FF},${this._y1=jF}`;
        else if (iF > vF)
          if (Math.abs(gF * zF - CF * qF) > vF && WF) {
            let lF = pF - tF,
              sF = oF - KF,
              ZF = zF * zF + CF * CF,
              yF = lF * lF + sF * sF,
              JF = Math.sqrt(ZF),
              RF = Math.sqrt(iF),
              DF = WF * Math.tan((HF - Math.acos((ZF + iF - yF) / (2 * JF * RF))) / 2),
              hF = DF / RF,
              bF = DF / JF;
            Math.abs(hF - 1) > vF && this._append`L${FF+hF*qF},${jF+hF*gF}`, this._append`A${WF},${WF},0,0,${+(gF*lF>qF*sF)},${this._x1=FF+bF*zF},${this._y1=jF+bF*CF}`
          } else this._append`L${this._x1=FF},${this._y1=jF}`;
        else;
      }
      arc(FF, jF, pF, tF, KF, zF) {
        if (FF = +FF, jF = +jF, zF = !!zF, (pF = +pF) < 0) throw new Error(`negative radius: ${pF}`);
        let CF = pF * Math.cos(tF),
          qF = pF * Math.sin(tF),
          gF = FF + CF,
          iF = jF + qF,
          lF = 1 ^ zF,
          sF = zF ? tF - KF : KF - tF;
        null === this._x1 ? this._append`M${gF},${iF}` : (Math.abs(this._x1 - gF) > vF || Math.abs(this._y1 - iF) > vF) && this._append`L${gF},${iF}`, pF && (sF < 0 && (sF = sF % oF + oF), sF > WF ? this._append`A${pF},${pF},0,1,${lF},${FF-CF},${jF-qF}A${pF},${pF},0,1,${lF},${this._x1=gF},${this._y1=iF}` : sF > vF && this._append`A${pF},${pF},0,${+(sF>=HF)},${lF},${this._x1=FF+pF*Math.cos(KF)},${this._y1=jF+pF*Math.sin(KF)}`)
      }
      rect(FF, jF, pF, HF) {
        this._append`M${this._x0=this._x1=+FF},${this._y0=this._y1=+jF}h${pF=+pF}v${+HF}h${-pF}Z`
      }
      toString() {
        return this._
      }
    }

    function zF(FF) {
      let jF = 3;
      return FF.digits = function(pF) {
        if (!arguments.length) return jF;
        if (null == pF) jF = null;
        else {
          const FF = Math.floor(pF);
          if (!(FF >= 0)) throw new RangeError(`invalid digits: ${pF}`);
          jF = FF
        }
        return FF
      }, () => new KF(jF)
    }
    KF.prototype
  },
  7241: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => vF
    });
    var HF = !0,
      oF = "Invariant failed";

    function vF(FF, jF) {
      if (!FF) {
        if (HF) throw new Error(oF);
        var pF = "function" === typeof jF ? jF() : jF,
          vF = pF ? "".concat(oF, ": ").concat(pF) : oF;
        throw new Error(vF)
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);